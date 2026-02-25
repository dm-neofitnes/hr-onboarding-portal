import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, DollarSign, Calendar, GraduationCap, Home, Dumbbell } from "lucide-react";

export default function Policies() {
  const benefits = [
    {
      icon: Heart,
      title: "Health Insurance",
      items: [
        { label: "Medical", value: "Blue Cross Blue Shield PPO" },
        { label: "Coverage", value: "Comprehensive medical, preventive care, hospitalization" },
        { label: "Employee Cost", value: "Company covers 80% of premium" },
        { label: "Deductible", value: "$1,000 individual / $2,000 family" },
      ],
      color: "bg-red-500/10 text-red-700",
    },
    {
      icon: Heart,
      title: "Dental & Vision",
      items: [
        { label: "Dental Provider", value: "Delta Dental" },
        { label: "Dental Coverage", value: "Preventive (100%), Basic (80%), Major (50%)" },
        { label: "Vision Provider", value: "VSP" },
        { label: "Vision Coverage", value: "Annual exam, frames/lenses every 12 months" },
      ],
      color: "bg-blue-500/10 text-blue-700",
    },
    {
      icon: DollarSign,
      title: "Retirement Plan",
      items: [
        { label: "Plan Type", value: "401(k)" },
        { label: "Company Match", value: "4% match (100% of first 4% contributed)" },
        { label: "Vesting", value: "Immediate" },
        { label: "Enrollment", value: "Available after 90 days" },
      ],
      color: "bg-green-500/10 text-green-700",
    },
    {
      icon: Calendar,
      title: "Paid Time Off",
      items: [
        { label: "Vacation", value: "15 days per year (increases with tenure)" },
        { label: "Sick Leave", value: "10 days per year" },
        { label: "Holidays", value: "12 company holidays" },
        { label: "Parental Leave", value: "12 weeks paid" },
      ],
      color: "bg-purple-500/10 text-purple-700",
    },
    {
      icon: GraduationCap,
      title: "Professional Development",
      items: [
        { label: "Learning Budget", value: "$1,500 annual budget" },
        { label: "Covers", value: "Courses, conferences, certifications, books" },
        { label: "Approval", value: "Submit through BambooHR with manager approval" },
      ],
      color: "bg-orange-500/10 text-orange-700",
    },
    {
      icon: Dumbbell,
      title: "Additional Perks",
      items: [
        { label: "Life Insurance", value: "1x annual salary (company-paid)" },
        { label: "Gym Membership", value: "50% reimbursement up to $50/month" },
        { label: "Remote Work Stipend", value: "$500 for home office setup" },
        { label: "EAP", value: "Free counseling and support services" },
      ],
      color: "bg-pink-500/10 text-pink-700",
    },
  ];

  const policies = [
    {
      title: "Work Schedule",
      content: [
        "Core hours: 10 AM - 4 PM",
        "Flexible hours: 8 AM - 6 PM",
        "Hybrid work: 2-3 days in office, 2-3 days remote",
        "Discuss your preferred schedule with your manager",
      ],
    },
    {
      title: "Time Off Requests",
      content: [
        "Submit PTO requests in BambooHR",
        "Discuss with manager first for extended time off",
        "Submit at least 2 weeks in advance when possible",
        "Approval depends on team coverage and business needs",
      ],
    },
    {
      title: "Company Holidays",
      content: [
        "New Year's Day",
        "MLK Jr. Day",
        "Presidents' Day",
        "Memorial Day",
        "Independence Day",
        "Labor Day",
        "Thanksgiving (2 days)",
        "Christmas (2 days)",
        "2 floating holidays",
      ],
    },
    {
      title: "Dress Code",
      content: [
        "Business casual environment",
        "Jeans and sneakers are fine for regular days",
        "Dress up for client meetings or presentations",
        "Be comfortable and professional",
      ],
    },
    {
      title: "Remote Work Policy",
      content: [
        "Hybrid work is supported and encouraged",
        "Most teams work 2-3 days in office",
        "Maintain regular communication with team",
        "Ensure reliable internet and workspace",
        "VPN required for accessing internal systems",
      ],
    },
  ];

  return (
    <div className="container py-12">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Benefits & Policies</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive benefits package and company policies to support your well-being
          </p>
        </div>

        {/* Benefits Overview */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Badge variant="default" className="text-base px-3 py-1">
              Benefits
            </Badge>
            <h2 className="text-3xl font-bold">Your Benefits Package</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${benefit.color} flex items-center justify-center mb-3`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <dl className="space-y-2">
                      {benefit.items.map((item, idx) => (
                        <div key={idx} className="text-sm">
                          <dt className="font-medium text-foreground">{item.label}</dt>
                          <dd className="text-muted-foreground">{item.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Company Policies */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="text-base px-3 py-1">
              Policies
            </Badge>
            <h2 className="text-3xl font-bold">Company Policies</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {policies.map((policy, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-xl">{policy.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {policy.content.map((item, idx) => (
                      <li key={idx} className="flex gap-2 text-muted-foreground">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Important Deadlines */}
        <Card className="border-2 bg-secondary/5">
          <CardHeader>
            <CardTitle className="text-2xl">Important Deadlines</CardTitle>
            <CardDescription>Don't miss these critical enrollment periods</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <Badge variant="destructive">30 Days</Badge>
              <div>
                <p className="font-medium">Benefits Enrollment</p>
                <p className="text-sm text-muted-foreground">
                  Must enroll in health, dental, and vision insurance within 30 days of start date
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="secondary">90 Days</Badge>
              <div>
                <p className="font-medium">401(k) Eligibility</p>
                <p className="text-sm text-muted-foreground">
                  Eligible to enroll in retirement plan after 90 days of employment
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline">Annual</Badge>
              <div>
                <p className="font-medium">Open Enrollment</p>
                <p className="text-sm text-muted-foreground">
                  Changes to benefits can only be made during annual open enrollment (November) or
                  after qualifying life events
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

