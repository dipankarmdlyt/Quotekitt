import { useRoute } from "wouter";
import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useGetPublicProposal, useSignProposal } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { SignaturePad } from "@/components/signature-pad";
import { CheckCircle, Clock, FileText, PenLine } from "lucide-react";

const signSchema = z.object({
  signerName: z.string().min(1, "Name is required"),
  signerEmail: z.string().email("Valid email required"),
});

interface PricingTier {
  name: string;
  price: number;
  description: string;
  features: string[];
}

export default function PublicProposal() {
  const [, params] = useRoute("/p/:token");
  const token = params?.token ?? "";
  const { data: proposal, isLoading, error } = useGetPublicProposal(token, { query: { enabled: !!token } });
  const signProposal = useSignProposal();
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);
  const [signatureData, setSignatureData] = useState<string | null>(null);
  const [signed, setSigned] = useState(false);

  const form = useForm({
    resolver: zodResolver(signSchema),
    defaultValues: { signerName: "", signerEmail: "" },
  });

  const pricingTiers = (proposal?.pricingTiers as unknown as PricingTier[] | null) ?? [];
  const alreadySigned = !!proposal?.signedAt;

  const onSubmit = async (values: z.infer<typeof signSchema>) => {
    if (!selectedTier) {
      alert("Please select a pricing tier");
      return;
    }
    if (!signatureData) {
      alert("Please draw your signature");
      return;
    }
    await signProposal.mutateAsync({
      token,
      data: {
        signerName: values.signerName,
        signerEmail: values.signerEmail,
        signatureData,
        selectedTierName: selectedTier.name,
        selectedTierPrice: selectedTier.price,
      },
    });
    setSigned(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/30 p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <Skeleton className="h-12 w-2/3" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (error || !proposal) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Proposal not found</h1>
          <p className="text-muted-foreground mt-2">This link may have expired or is invalid</p>
        </div>
      </div>
    );
  }

  if (signed || alreadySigned) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="flex flex-col items-center py-12 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <h2 className="text-2xl font-bold">Proposal Signed</h2>
            <p className="text-muted-foreground mt-2">
              {alreadySigned && !signed
                ? `This proposal was signed on ${new Date(proposal.signedAt!).toLocaleDateString()}`
                : "Thank you! Your proposal has been signed and an invoice has been generated."}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold mx-auto mb-4">
            Q
          </div>
          <Badge variant="secondary" className="mb-3">QuoteKit Proposal</Badge>
          <h1 className="text-3xl font-bold">{proposal.title}</h1>
          {proposal.businessName && (
            <p className="text-muted-foreground mt-1">Prepared by {proposal.businessName}</p>
          )}
          {proposal.clientName && (
            <p className="text-muted-foreground">For {proposal.clientName}</p>
          )}
        </div>

        {proposal.aiScope && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" /> Project Scope
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{proposal.aiScope}</p>
            </CardContent>
          </Card>
        )}

        {proposal.aiTimeline && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" /> Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{proposal.aiTimeline}</p>
            </CardContent>
          </Card>
        )}

        {pricingTiers.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Select a Pricing Tier</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {pricingTiers.map((tier) => (
                <button
                  key={tier.name}
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className={`text-left rounded-xl border-2 p-4 transition-all ${
                    selectedTier?.name === tier.name
                      ? "border-primary ring-2 ring-primary/20 bg-primary/5"
                      : "border-border hover:border-primary/40"
                  }`}
                >
                  <p className="font-bold text-lg">{tier.name}</p>
                  <p className="text-2xl font-bold text-primary mt-1">${tier.price.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground mt-2 mb-3">{tier.description}</p>
                  <ul className="text-sm space-y-1">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          </div>
        )}

        {proposal.aiTerms && (
          <Card>
            <CardHeader><CardTitle>Terms &amp; Conditions</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-wrap text-muted-foreground">{proposal.aiTerms}</p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PenLine className="h-5 w-5" /> Sign &amp; Accept
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="signerName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Full Name</FormLabel>
                      <FormControl><Input placeholder="Jane Smith" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="signerEmail" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Email</FormLabel>
                      <FormControl><Input placeholder="jane@example.com" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Signature</label>
                  <SignaturePad
                    onSignatureChange={setSignatureData}
                    className="h-40 rounded-lg"
                  />
                </div>

                {!selectedTier && pricingTiers.length > 0 && (
                  <p className="text-sm text-destructive">Please select a pricing tier above</p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={signProposal.isPending || (!selectedTier && pricingTiers.length > 0) || !signatureData}
                >
                  {signProposal.isPending ? "Submitting..." : "Sign &amp; Accept Proposal"}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By signing, you agree to the terms and conditions outlined above and authorize the project to proceed.
                </p>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
