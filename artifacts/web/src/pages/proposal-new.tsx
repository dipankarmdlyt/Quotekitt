import { useAuth } from "@workspace/replit-auth-web";
import { Redirect, useLocation } from "wouter";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateProposal, useGenerateProposalContent, useListClients, getListProposalsQueryKey } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, Sparkles } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  clientName: z.string().optional(),
  clientEmail: z.string().email().optional().or(z.literal("")),
  clientId: z.number().optional(),
  projectDescription: z.string().min(10, "Please describe the project (at least 10 characters)"),
  industry: z.string().optional(),
  budget: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function ProposalNew() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [, navigate] = useLocation();
  const [isGenerating, setIsGenerating] = useState(false);
  const { data: clients } = useListClients();
  const createProposal = useCreateProposal();
  const generateContent = useGenerateProposalContent();
  const queryClient = useQueryClient();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      clientName: "",
      clientEmail: "",
      projectDescription: "",
      industry: "",
      budget: "",
    },
  });

  if (authLoading) return <AppLayout><Skeleton className="h-8 w-48" /></AppLayout>;
  if (!isAuthenticated) return <Redirect href="/login" />;

  const onSubmit = async (values: FormValues) => {
    setIsGenerating(true);
    try {
      const proposal = await createProposal.mutateAsync({
        data: {
          title: values.title,
          clientName: values.clientName || undefined,
          clientEmail: values.clientEmail || undefined,
          clientId: values.clientId,
          notes: undefined,
        },
      });

      await generateContent.mutateAsync({
        id: proposal.id,
        data: {
          projectDescription: values.projectDescription,
          clientName: values.clientName || undefined,
          industry: values.industry || undefined,
          budget: values.budget || undefined,
        },
      });

      queryClient.invalidateQueries({ queryKey: getListProposalsQueryKey() });
      navigate(`/proposals/${proposal.id}`);
    } catch (err) {
      setIsGenerating(false);
    }
  };

  if (isGenerating) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
          <div className="relative">
            <div className="w-20 h-20 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
            <Sparkles className="absolute inset-0 m-auto h-8 w-8 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Generating your proposal</h2>
            <p className="text-muted-foreground mt-2">Claude AI is writing your scope, timeline, and pricing tiers...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">New Proposal</h1>
          <p className="text-muted-foreground mt-1">Fill in the details and Claude AI will write the proposal</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Proposal Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Proposal Title</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Website Redesign for Acme Corp" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {clients && clients.length > 0 && (
                  <FormField
                    control={form.control}
                    name="clientId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Client (optional)</FormLabel>
                        <Select
                          onValueChange={(v) => {
                            const client = clients.find((c) => c.id === Number(v));
                            field.onChange(Number(v));
                            if (client) {
                              form.setValue("clientName", client.name);
                              form.setValue("clientEmail", client.email ?? "");
                            }
                          }}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose an existing client..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {clients.map((c) => (
                              <SelectItem key={c.id} value={String(c.id)}>{c.name}{c.company ? ` — ${c.company}` : ""}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="clientName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Client Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane Smith" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="clientEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Client Email</FormLabel>
                        <FormControl>
                          <Input placeholder="jane@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  AI Generation Details
                </CardTitle>
                <CardDescription>Tell Claude AI about the project to generate scope, timeline, and pricing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="projectDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe what you'll be building or delivering. The more detail you provide, the better the proposal."
                          rows={5}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="industry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Industry (optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Healthcare, E-commerce" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Budget Range (optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. $5,000–$10,000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? (
                <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Creating...</>
              ) : (
                <><Sparkles className="h-4 w-4 mr-2" />Generate with AI</>
              )}
            </Button>
          </form>
        </Form>
      </div>
    </AppLayout>
  );
}
