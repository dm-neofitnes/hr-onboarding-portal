import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, HelpCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: faqs = [], isLoading } = trpc.faq.getAll.useQuery();

  // Group FAQs by category
  const faqsByCategory = useMemo(() => {
    const filtered = searchQuery
      ? faqs.filter(
          (faq) =>
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : faqs;

    const grouped = filtered.reduce((acc, faq) => {
      if (!acc[faq.category]) {
        acc[faq.category] = [];
      }
      acc[faq.category].push(faq);
      return acc;
    }, {} as Record<string, typeof faqs>);

    return grouped;
  }, [faqs, searchQuery]);

  const categories = Object.keys(faqsByCategory);
  const totalResults = Object.values(faqsByCategory).flat().length;

  if (isLoading) {
    return (
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="h-12 bg-muted rounded"></div>
            <div className="h-32 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">
            Find answers to common questions about onboarding, benefits, and company policies
          </p>
        </div>

        {/* Search Bar */}
        <Card className="border-2">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search FAQs... (e.g., 'WiFi password', 'benefits', 'time off')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>
            {searchQuery && (
              <p className="mt-3 text-sm text-muted-foreground">
                Found {totalResults} result{totalResults !== 1 ? "s" : ""} for "{searchQuery}"
              </p>
            )}
          </CardContent>
        </Card>

        {/* FAQ Categories */}
        {categories.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                No results found for "{searchQuery}". Try a different search term.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {categories.map((category) => (
              <div key={category} className="space-y-4">
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-sm px-3 py-1">
                    {category}
                  </Badge>
                  <h2 className="text-2xl font-semibold">{category}</h2>
                </div>

                <Accordion type="single" collapsible className="space-y-2">
                  {faqsByCategory[category].map((faq) => (
                    <AccordionItem
                      key={faq.id}
                      value={faq.id}
                      className="border rounded-lg px-6 bg-card"
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-4">
                        <span className="font-medium">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        )}

        {/* Contact Card */}
        <Card className="border-2 bg-primary/5">
          <CardHeader>
            <CardTitle>Still have questions?</CardTitle>
            <CardDescription>We're here to help!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="font-medium">For HR questions:</p>
              <p className="text-muted-foreground">
                Email{" "}
                <a href="mailto:hr@company.com" className="text-primary hover:underline">
                  hr@company.com
                </a>{" "}
                or message #hr-help on Slack
              </p>
            </div>
            <div>
              <p className="font-medium">For IT support:</p>
              <p className="text-muted-foreground">
                Email{" "}
                <a href="mailto:it-support@company.com" className="text-primary hover:underline">
                  it-support@company.com
                </a>{" "}
                or message #it-support on Slack
              </p>
            </div>
            <div>
              <p className="font-medium">For general questions:</p>
              <p className="text-muted-foreground">
                Your manager is your first point of contact for any questions during onboarding
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

