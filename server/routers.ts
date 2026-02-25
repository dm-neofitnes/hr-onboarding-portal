import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  onboarding: router({
    getSteps: publicProcedure.query(async () => {
      const { getAllOnboardingSteps } = await import("./db");
      return getAllOnboardingSteps();
    }),
    getProgress: protectedProcedure.query(async ({ ctx }) => {
      const { getUserProgress } = await import("./db");
      return getUserProgress(ctx.user.id);
    }),
    toggleStep: protectedProcedure
      .input((val: unknown) => {
        if (typeof val === "object" && val !== null && "stepId" in val && typeof val.stepId === "string") {
          return val as { stepId: string };
        }
        throw new Error("Invalid input: stepId must be a string");
      })
      .mutation(async ({ ctx, input }: { ctx: any; input: { stepId: string } }) => {
        const { toggleStepCompletion } = await import("./db");
        return toggleStepCompletion(ctx.user.id, input.stepId);
      }),
  }),

  faq: router({
    getAll: publicProcedure.query(async () => {
      const { getAllFAQs } = await import("./db");
      return getAllFAQs();
    }),
    search: publicProcedure
      .input((val: unknown) => {
        if (typeof val === "object" && val !== null && "query" in val && typeof val.query === "string") {
          return val as { query: string };
        }
        throw new Error("Invalid input: query must be a string");
      })
      .query(async ({ input }) => {
        const { searchFAQs } = await import("./db");
        return searchFAQs(input.query);
      }),
  }),

  chat: router({
    getHistory: protectedProcedure.query(async ({ ctx }) => {
      const { getChatHistory } = await import("./db");
      return getChatHistory(ctx.user.id);
    }),
    sendMessage: protectedProcedure
      .input((val: unknown) => {
        if (typeof val === "object" && val !== null && "content" in val && typeof val.content === "string") {
          return val as { content: string };
        }
        throw new Error("Invalid input: content must be a string");
      })
      .mutation(async ({ ctx, input }: { ctx: any; input: { content: string } }) => {
        const { saveChatMessage } = await import("./db");
        const { invokeLLM } = await import("./_core/llm");
        const { getChatHistory } = await import("./db");
        
        // Save user message
        await saveChatMessage(ctx.user.id, "user", input.content);
        
        // Get chat history for context
        const history = await getChatHistory(ctx.user.id, 10);
        
        // Build comprehensive context from onboarding data
        const onboardingContext = `You are a helpful HR onboarding assistant for new employees. You have access to the following information:

## WIFI & NETWORK ACCESS
- Primary Network: CompanyNet-Secure
- Password: Welcome2024!Secure
- Security Type: WPA3-Enterprise
- Password expires: Dec 31, 2024 (changes quarterly)
- Guest Network: CompanyNet-Guest (request password from IT)

## IT SETUP
- VPN: Cloudflare ZeroTrust (WARP Client)
- Download: https://1.1.1.1/
- Gmail: Primary communication tool, used for SSO
- Slack: company-team.slack.com
- Essential channels: #general, #it-support, #hr-help, #random

## BENEFITS & INSURANCE
- Health: Blue Cross Blue Shield PPO, company covers 80% premium
- Dental: Delta Dental, company covers 100% employee premium
- Vision: VSP, company covers 100% employee premium
- 401(k): 4% company match, immediate vesting, eligible after 90 days
- PTO: 15 vacation days, 10 sick days, 12 holidays, 12 weeks parental leave
- Benefits start: First day of month following start date
- Enrollment deadline: Within 30 days of start date

## COMPLIANCE TRAINING
- Platform: Vanta (https://app.aus.vanta.com/c/manus.ai/employee/onboarding)
- Deadline: Within first 7 days
- Modules: Information Security (30 min), Data Privacy (20 min), Code of Conduct (15 min), Workplace Safety (25 min)
- Pass rate: 80% required, unlimited retakes

## WORK POLICIES
- Core hours: 10 AM - 4 PM
- Flexible hours: 8 AM - 6 PM
- Hybrid work: 2-3 days in office, 2-3 days remote
- Dress code: Business casual, jeans and sneakers OK
- Payday: Bi-weekly on Fridays

## OFFICE & FACILITIES
- Free snacks, coffee, tea in break rooms
- Catered lunch on Wednesdays
- Dog-friendly office (register with facilities@company.com)
- Conference rooms: Book via Google Calendar
- Gym reimbursement: 50% up to $50/month

## CONTACT INFORMATION
- HR questions: hr@company.com or #hr-help on Slack
- IT support: it-support@company.com or #it-support on Slack
- Facilities: facilities@company.com
- Security incidents: security@company.com

## ONBOARDING TIMELINE
Day 1 (Critical):
- Set up Gmail account
- Connect to WiFi
- Install VPN
- Set up Slack

Day 2:
- Access HR systems (BambooHR)
- Complete personal information forms

Within 3 Days:
- Enroll in benefits
- Complete compliance training
- Set up development tools (technical roles)
- Schedule 1-on-1s with manager

Answer questions helpfully, professionally, and conversationally. Use the information above to provide accurate answers. If you don't know something specific or it's not in the context, direct them to the appropriate contact (HR, IT, or their manager).`;
        
        // Prepare messages for LLM
        const messages = [
          { role: "system" as const, content: onboardingContext },
          ...history.map(msg => ({
            role: msg.role as "user" | "assistant",
            content: msg.content
          })),
          { role: "user" as const, content: input.content }
        ];
        
        // Get AI response
        const response = await invokeLLM({ messages });
        const messageContent = response.choices[0]?.message?.content;
        const assistantMessage = typeof messageContent === 'string' ? messageContent : "I'm sorry, I couldn't process that request.";
        
        // Save assistant message
        const saved = await saveChatMessage(ctx.user.id, "assistant", assistantMessage);
        
        return saved;
      }),
  }),
});

export type AppRouter = typeof appRouter;
