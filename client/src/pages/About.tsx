import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Lightbulb, Users, Shield, TrendingUp, Scale } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description:
        "We put our customers at the heart of everything we do. Their success is our success, and we're committed to delivering exceptional value and support.",
      color: "text-red-500",
    },
    {
      icon: Lightbulb,
      title: "Innovation & Creativity",
      description:
        "We encourage bold thinking and creative problem-solving. Don't be afraid to challenge the status quo or propose new ideas.",
      color: "text-yellow-500",
    },
    {
      icon: Users,
      title: "Collaboration & Teamwork",
      description:
        "We believe that diverse perspectives make us stronger. We work together, support each other, and celebrate collective wins.",
      color: "text-blue-500",
    },
    {
      icon: Shield,
      title: "Integrity & Transparency",
      description:
        "We operate with honesty and openness. We do the right thing, even when it's difficult, and we communicate clearly and truthfully.",
      color: "text-green-500",
    },
    {
      icon: TrendingUp,
      title: "Continuous Learning",
      description:
        "We're committed to growth—both as individuals and as an organization. We embrace challenges as opportunities to learn and improve.",
      color: "text-purple-500",
    },
    {
      icon: Scale,
      title: "Work-Life Balance",
      description:
        "We value your well-being and understand that life exists outside of work. We support flexible working arrangements and encourage you to take time for yourself.",
      color: "text-orange-500",
    },
  ];

  return (
    <div className="container py-12">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">About Us</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn about our company values and what makes us a great place to work
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="border-2 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-2xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-lg">
            <p className="leading-relaxed">
              We believe in collaboration, mutual support, and celebrating each other's successes.
              You're joining a community where your voice matters, fresh perspectives are valued,
              and we're all here to support each other's growth and success.
            </p>
          </CardContent>
        </Card>

        {/* Company Values */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg bg-muted ${value.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{value.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* What to Expect */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">What to Expect in Your First Weeks</CardTitle>
            <CardDescription>Here's what you can look forward to as you settle in</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-medium">You're joining a community</p>
                  <p className="text-muted-foreground">
                    We believe in collaboration, mutual support, and celebrating each other's
                    successes. Don't hesitate to reach out to anyone on the team.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-medium">We're here to support you</p>
                  <p className="text-muted-foreground">
                    Your success is our success. Whether you need help navigating systems,
                    understanding processes, or just want to grab coffee with a colleague, we're all
                    here for you.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-medium">Take your time to settle in</p>
                  <p className="text-muted-foreground">
                    The first few weeks can feel overwhelming, and that's completely normal. Focus
                    on learning, asking questions, and building relationships.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-medium">Your voice matters</p>
                  <p className="text-muted-foreground">
                    We value fresh perspectives and new ideas. As you get to know our work, please
                    share your thoughts and suggestions.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

