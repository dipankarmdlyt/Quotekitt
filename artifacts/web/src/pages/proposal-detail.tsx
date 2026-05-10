import { useAuth } from "@workspace/replit-auth-web";
import { Redirect, useRoute, Link } from "wouter";
import { useGetProposal, useSendProposal, useDeleteProposal, getListProposalsQueryKey, getGetProposalQueryKey } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Send, Copy, CheckCircle, ArrowLeft, Clock, FileText } from "lucide-react";
import { useLocation } from "wouter";

interface PricingTier {
  name: string;
  price: number;
  description: string;
  features: string[];
}

export default function ProposalDetail() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [, params] = useRoute("/proposals/:id");
  const [, navigate] = useLocation();
  const id = Number(params?.id);
  const { data: proposal, isLoading } = useGetProposal(id, { query: { enabled: !!id } });
  const sendProposal = useSendProposal();
  const deleteProposal = useDeleteProposal();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  if (authLoading) return <AppLayout><Skeleton className="h-8 w-full" /></AppLayout>;
  if (!isAuthenticated) return <Redirect href="/login" />;

  const handleSend = async () => {
    if (!proposal) return;
    await sendProposal.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getGetProposalQueryKey(id) });
    queryClient.invalidateQueries({ queryKey: getListProposalsQueryKey() });
    toast({ title: "Proposal sent", description: "The public link is now active" });
  };

  const handleCopyLink = () => {
    if (!proposal?.publicToken) return;
    const link = `${window.location.origin}/p/${proposal.publicToken}`;
    navigator.clipboard.writeText(link);
    toast({ title: "Link copied to clipboard" });
  };

  const handleDelete = async () => {
    if (!confirm("Delete this proposal? This cannot be undone.")) return;
    await deleteProposal.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListProposalsQueryKey() });
    navigate("/proposals");
  };

  const pricingTiers = (proposal?.pricingTiers as unknown as PricingTier[] | null) ?? [];

  const statusColor = proposal?.status === "signed" ? "outline" : proposal?.status === "sent" ? "default" : "secondary";

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/proposals">
            <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
          </Link>
          <div className="flex-1">
            {isLoading ? (
              <Skeleton className="h-8 w-64" />
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-bold tracking-tight">{proposal?.title}</h1>
                  <Badge variant={statusColor as "default" | "secondary" | "outline"}>{proposal?.status}</Badge>
                </div>
                <p className="text-muted-foreground mt-1">
                  {proposal?.clientName ?? "No client"} {proposal?.clientEmail ? `(${proposal.clientEmail})` : ""}
                </p>
              </>
            )}
          </div>

          {!isLoading && proposal && (
            <div className="flex items-center gap-2">
              {proposal.status === "draft" && (
                <Button onClick={handleSend} disabled={sendProposal.isPending}>
                  <Send className="h-4 w-4 mr-2" />
                  {sendProposal.isPending ? "Sending..." : "Send to Client"}
                </Button>
              )}
              {(proposal.status === "sent" || proposal.status === "signed") && proposal.publicToken && (
                <Button variant="outline" onClick={handleCopyLink}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Public Link
                </Button>
              )}
              <Button variant="destructive" size="sm" onClick={handleDelete}>Delete</Button>
            </div>
          )}
        </div>

        {proposal?.status === "sent" && proposal.publicToken && (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="py-4 flex items-center gap-3">
              <Send className="h-5 w-5 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">Proposal sent — awaiting client signature</p>
                <p className="text-xs text-muted-foreground font-mono mt-1">
                  {window.location.origin}/p/{proposal.publicToken}
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={handleCopyLink}>
                <Copy className="h-3 w-3 mr-1" /> Copy
              </Button>
            </CardContent>
          </Card>
        )}

        {proposal?.status === "signed" && (
          <Card className="border-green-500/20 bg-green-50">
            <CardContent className="py-4 flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm font-medium text-green-800">
                  Signed by {proposal.signedByName} on {proposal.signedAt ? new Date(proposal.signedAt).toLocaleDateString() : ""}
                </p>
                {proposal.selectedTierName && (
                  <p className="text-xs text-green-700 mt-0.5">
                    Selected: {proposal.selectedTierName} — ${proposal.selectedTierPrice?.toLocaleString()}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        ) : proposal?.aiScope ? (
          <div className="space-y-6">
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

            {pricingTiers.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Pricing Tiers</h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {pricingTiers.map((tier) => (
                    <Card key={tier.name} className={proposal.selectedTierName === tier.name ? "border-primary ring-2 ring-primary/20" : ""}>
                      <CardHeader>
                        <CardTitle className="text-lg">{tier.name}</CardTitle>
                        <CardDescription>${tier.price.toLocaleString()}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-3">{tier.description}</p>
                        <ul className="text-sm space-y-1.5">
                          {tier.features.map((f, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            <Card>
              <CardHeader><CardTitle>Terms &amp; Conditions</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{proposal.aiTerms}</p>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No AI content generated yet.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
