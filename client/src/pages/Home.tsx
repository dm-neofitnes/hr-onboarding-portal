import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { CheckCircle2, Clock, ExternalLink, Sparkles } from "lucide-react";
import { useMemo } from "react";

export default function Home() {
  const { user, isAuthenticated, loading } = useAuth();
  const { data: steps = [], isLoading: stepsLoading } = trpc.onboarding.getSteps.useQuery();
  const { data: progress = [] } = trpc.onboarding.getProgress.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const utils = trpc.useUtils();
  const toggleMutation = trpc.onboarding.toggleStep.useMutation({
    onSuccess: () => {
      utils.onboarding.getProgress.invalidate();
    },
  });

  // Calculate progress percentage
  const progressPercentage = useMemo(() => {
    if (steps.length === 0) return 0;
    const completedCount = progress.filter(p => p.completed).length;
    return Math.round((completedCount / steps.length) * 100);
  }, [steps, progress]);

  // Group steps by deadline
  const stepsByDeadline = useMemo(() => {
    const day1 = steps.filter(s => s.deadline === "Day 1");
    const day2 = steps.filter(s => s.deadline === "Day 2");
    const day3 = steps.filter(s => s.deadline === "Day 3" || s.deadline === "Within 3 days");
    return { day1, day2, day3 };
  }, [steps]);

  const isStepCompleted = (stepId: string) => {
    return progress.some(p => p.stepId === stepId && p.completed);
  };

  const handleToggleStep = (stepId: string) => {
    if (!isAuthenticated) return;
    toggleMutation.mutate({ stepId });
  };

  if (loading || stepsLoading) {
    return (
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
            <div className="h-32 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container py-20">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Welcome to Your Onboarding Journey</h1>
          <p className="text-lg text-muted-foreground">
            We're excited to have you join our team! Sign in to access your personalized onboarding
            checklist, track your progress, and get answers to all your questions.
          </p>
          <Button size="lg" asChild>
            <a href={getLoginUrl()}>Sign In to Get Started</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Welcome Section */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            Welcome, {user?.name || "New Team Member"}! 🎉
          </h1>
          <p className="text-lg text-muted-foreground">
            We're thrilled to have you join us on this exciting journey. Your skills, experience,
            and unique perspective will be invaluable as we work together to achieve our goals.
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Your Onboarding Progress</CardTitle>
                <CardDescription className="mt-2">
                  Complete all steps within the first 3 days to get fully set up
                </CardDescription>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary">{progressPercentage}%</div>
                <div className="text-sm text-muted-foreground">Complete</div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={progressPercentage} className="h-3" />
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {progress.filter(p => p.completed).length} of {steps.length} steps completed
              </span>
              {progressPercentage === 100 && (
                <Badge variant="default" className="gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  All Done!
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Day 1 Steps */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Badge variant="destructive" className="text-base px-3 py-1">
              <Clock className="w-4 h-4 mr-1" />
              Day 1 - Critical
            </Badge>
            <h2 className="text-2xl font-semibold">First Day Essentials</h2>
          </div>
          <div className="grid gap-4">
            {stepsByDeadline.day1.map((step) => {
              const completed = isStepCompleted(step.id);
              return (
                <Card
                  key={step.id}
                  className={`transition-all ${completed ? "bg-accent/5 border-accent" : ""}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Checkbox
                        checked={completed}
                        onCheckedChange={() => handleToggleStep(step.id)}
                        className="mt-1"
                      />
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold text-lg flex items-center gap-2">
                              <span className="text-primary">Step {step.stepNumber}:</span>
                              {step.title}
                            </h3>
                            <p className="text-muted-foreground mt-1">{step.description}</p>
                          </div>
                          {completed && (
                            <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                          )}
                        </div>
                        {step.link && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={step.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-3 h-3 mr-2" />
                              Open Link
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Day 2 Steps */}
        {stepsByDeadline.day2.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="text-base px-3 py-1">
                <Clock className="w-4 h-4 mr-1" />
                Day 2
              </Badge>
              <h2 className="text-2xl font-semibold">Second Day Tasks</h2>
            </div>
            <div className="grid gap-4">
              {stepsByDeadline.day2.map((step) => {
                const completed = isStepCompleted(step.id);
                return (
                  <Card
                    key={step.id}
                    className={`transition-all ${completed ? "bg-accent/5 border-accent" : ""}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Checkbox
                          checked={completed}
                          onCheckedChange={() => handleToggleStep(step.id)}
                          className="mt-1"
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-semibold text-lg flex items-center gap-2">
                                <span className="text-primary">Step {step.stepNumber}:</span>
                                {step.title}
                              </h3>
                              <p className="text-muted-foreground mt-1">{step.description}</p>
                            </div>
                            {completed && (
                              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                            )}
                          </div>
                          {step.link && (
                            <Button variant="outline" size="sm" asChild>
                              <a href={step.link} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-3 h-3 mr-2" />
                                Open Link
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Day 3 / Within 3 Days Steps */}
        {stepsByDeadline.day3.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-base px-3 py-1">
                <Clock className="w-4 h-4 mr-1" />
                Within 3 Days
              </Badge>
              <h2 className="text-2xl font-semibold">Complete by End of Day 3</h2>
            </div>
            <div className="grid gap-4">
              {stepsByDeadline.day3.map((step) => {
                const completed = isStepCompleted(step.id);
                return (
                  <Card
                    key={step.id}
                    className={`transition-all ${completed ? "bg-accent/5 border-accent" : ""}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Checkbox
                          checked={completed}
                          onCheckedChange={() => handleToggleStep(step.id)}
                          className="mt-1"
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-semibold text-lg flex items-center gap-2">
                                <span className="text-primary">Step {step.stepNumber}:</span>
                                {step.title}
                              </h3>
                              <p className="text-muted-foreground mt-1">{step.description}</p>
                            </div>
                            {completed && (
                              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                            )}
                          </div>
                          {step.link && (
                            <Button variant="outline" size="sm" asChild>
                              <a href={step.link} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-3 h-3 mr-2" />
                                Open Link
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

