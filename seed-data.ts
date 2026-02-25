import { getDb } from "./server/db";
import { onboardingSteps, faqs } from "./drizzle/schema";

async function seedData() {
  const db = await getDb();
  if (!db) {
    console.error("Database not available");
    return;
  }

  // Seed onboarding steps
  const steps = [
    {
      id: "step_1",
      stepNumber: "1",
      title: "Set Up Your Gmail Account",
      description: "Your company email is your primary communication tool and the foundation for accessing all other systems",
      deadline: "Day 1",
      category: "IT Setup",
      link: "https://gmail.com"
    },
    {
      id: "step_2",
      stepNumber: "2",
      title: "Connect to Company WiFi",
      description: "Network: CompanyNet-Secure | Password: Welcome2024!Secure",
      deadline: "Day 1",
      category: "IT Setup",
      link: null
    },
    {
      id: "step_3",
      stepNumber: "3",
      title: "Install VPN/ZeroTrust Access",
      description: "Secure remote access using Cloudflare WARP Client",
      deadline: "Day 1",
      category: "IT Setup",
      link: "https://1.1.1.1/"
    },
    {
      id: "step_4",
      stepNumber: "4",
      title: "Set Up Slack Communication",
      description: "Join company workspace and essential channels",
      deadline: "Day 1",
      category: "Communication",
      link: "https://company-team.slack.com"
    },
    {
      id: "step_5",
      stepNumber: "5",
      title: "Access HR Systems",
      description: "Complete personal information and paperwork in BambooHR",
      deadline: "Day 2",
      category: "HR",
      link: "https://company.bamboohr.com"
    },
    {
      id: "step_6",
      stepNumber: "6",
      title: "Enroll in Benefits & Insurance",
      description: "Select health, dental, vision plans - Must complete within 30 days",
      deadline: "Within 3 days",
      category: "HR",
      link: "https://company.bamboohr.com/benefits"
    },
    {
      id: "step_7",
      stepNumber: "7",
      title: "Complete Compliance Training",
      description: "Required security, privacy, and compliance certifications in Vanta",
      deadline: "Within 3 days",
      category: "Training",
      link: "https://app.aus.vanta.com/c/manus.ai/employee/onboarding"
    },
    {
      id: "step_8",
      stepNumber: "8",
      title: "Set Up Development Tools",
      description: "Access GitHub, development environments (Technical roles only)",
      deadline: "Day 3",
      category: "Technical",
      link: "https://github.com/company-org"
    },
    {
      id: "step_9",
      stepNumber: "9",
      title: "Schedule Your 1-on-1s",
      description: "Set up regular check-ins with your manager and team",
      deadline: "Within 3 days",
      category: "Team",
      link: null
    }
  ];

  console.log("Seeding onboarding steps...");
  for (const step of steps) {
    await db.insert(onboardingSteps).values(step).onDuplicateKeyUpdate({ set: { id: step.id } });
  }

  // Seed FAQs
  const faqData = [
    {
      id: "faq_1",
      category: "General",
      question: "Who do I contact if I have questions during onboarding?",
      answer: "Your manager is your first point of contact. For technical issues, reach out to IT via #it-support on Slack or it-support@company.com. For HR questions, contact hr@company.com or use #hr-help on Slack."
    },
    {
      id: "faq_2",
      category: "General",
      question: "What are the office hours?",
      answer: "Core hours are 10 AM - 4 PM. Most teams work flexible hours between 8 AM - 6 PM. Discuss your preferred schedule with your manager."
    },
    {
      id: "faq_3",
      category: "General",
      question: "Is remote work allowed?",
      answer: "Yes! We support hybrid work. Most teams work 2-3 days in office and 2-3 days remote. Your manager will discuss your team's specific arrangement."
    },
    {
      id: "faq_4",
      category: "IT & Systems",
      question: "What's the WiFi password?",
      answer: "Primary network: CompanyNet-Secure / Password: Welcome2024!Secure (changes quarterly, expires Dec 31, 2024). Guest network password available from IT or Office Manager."
    },
    {
      id: "faq_5",
      category: "IT & Systems",
      question: "What if I forget my password?",
      answer: "For Gmail/Google Workspace, use the 'Forgot Password' link. For other systems, contact IT via #it-support. Most systems use SSO with your Gmail, so resetting your Gmail password helps with most access issues."
    },
    {
      id: "faq_6",
      category: "IT & Systems",
      question: "Can I use my personal laptop?",
      answer: "Company laptops are provided for all employees. Personal devices can connect to guest WiFi but cannot access internal systems due to security policies."
    },
    {
      id: "faq_7",
      category: "HR & Benefits",
      question: "When do my benefits start?",
      answer: "Benefits begin on the first day of the month following your start date. For example, if you start on March 15, benefits begin April 1."
    },
    {
      id: "faq_8",
      category: "HR & Benefits",
      question: "How do I request time off?",
      answer: "Submit PTO requests in BambooHR. Discuss with your manager first, especially for extended time off. Requests should be submitted at least 2 weeks in advance when possible."
    },
    {
      id: "faq_9",
      category: "HR & Benefits",
      question: "What holidays does the company observe?",
      answer: "New Year's Day, MLK Jr. Day, Presidents' Day, Memorial Day, Independence Day, Labor Day, Thanksgiving (2 days), Christmas (2 days), and 2 floating holidays."
    },
    {
      id: "faq_10",
      category: "HR & Benefits",
      question: "How does the 401(k) match work?",
      answer: "Company matches 100% of your contributions up to 4% of your salary. For example, if you contribute 4%, the company adds another 4%. Match is immediate (fully vested)."
    },
    {
      id: "faq_11",
      category: "Payroll",
      question: "When is payday?",
      answer: "Employees are paid bi-weekly on Fridays. If Friday is a holiday, payment is processed the business day before."
    },
    {
      id: "faq_12",
      category: "Office & Facilities",
      question: "Is food provided?",
      answer: "Yes! Free snacks, coffee, and tea in break rooms. Catered lunch on Wednesdays. Full kitchen available for your own meals."
    },
    {
      id: "faq_13",
      category: "Office & Facilities",
      question: "Can I bring my pet to work?",
      answer: "We're a dog-friendly office! Dogs must be well-behaved, leashed, and up-to-date on vaccinations. Register your dog with facilities@company.com."
    },
    {
      id: "faq_14",
      category: "Office & Facilities",
      question: "How do I book a conference room?",
      answer: "Use Google Calendar to check availability and book rooms. Rooms are named after cities (Tokyo, Paris, London, etc.)."
    }
  ];

  console.log("Seeding FAQs...");
  for (const faq of faqData) {
    await db.insert(faqs).values(faq).onDuplicateKeyUpdate({ set: { id: faq.id } });
  }

  console.log("Seed data completed successfully!");
}

seedData().catch(console.error);
