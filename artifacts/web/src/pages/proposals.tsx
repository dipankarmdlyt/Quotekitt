import { useAuth } from "@workspace/replit-auth-web";
import { Redirect, Link } from "wouter";
import { useState } from "react";
import { useListProposals, useDeleteProposal } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, FileText, Trash2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListProposalsQueryKey } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const STATUS_COLORS: Record<string, string> = {
  draft: "secondary",
  sent: "default",
  signed: "outline",
};

export default function Proposals() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);
  const { data: proposals, isLoading } = useListProposals(statusFilter ? { status: statusFilter } : undefined);
  const deleteProposal = useDeleteProposal();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  if (authLoading) return <AppLayout><Skeleton className="h-8 w-48" /></AppLayout>;
  if (!isAuthenticated) return <Redirect href="/login" />;

  const handleDelete = async (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (!confirm("Delete this proposal?")) return;
    await deleteProposal.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListProposalsQueryKey() });
    toast({ title: "Proposal deleted" });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Proposals</h1>
            <p className="text-muted-foreground mt-1">Manage your client proposals</p>
          </div>
          <Link href="/proposals/new">
            <Button><Plus className="h-4 w-4 mr-2" />New Proposal</Button>
          </Link>
        </div>

        <div className="flex gap-2">
          {[undefined, "draft", "sent", "signed"].map((s) => (
            <Button
              key={String(s)}
              variant={statusFilter === s ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(s)}
            >
              {s ? s.charAt(0).toUpperCase() + s.slice(1) : "All"}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 w-full" />)}
          </div>
        ) : proposals?.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No proposals yet</h3>
              <p className="text-muted-foreground mb-6">Create your first AI-powered proposal in seconds</p>
              <Link href="/proposals/new">
                <Button><Plus className="h-4 w-4 mr-2" />Create Proposal</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {proposals?.map((p) => (
              <Link key={p.id} href={`/proposals/${p.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                      <div>
                        <p className="font-semibold">{p.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {p.clientName ?? "No client"} &bull; {new Date(p.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={STATUS_COLORS[p.status] as "default" | "secondary" | "outline"}>
                        {p.status}
                      </Badge>
                      {p.selectedTierPrice && (
                        <span className="text-sm font-medium">${p.selectedTierPrice.toLocaleString()}</span>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => handleDelete(p.id, e)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
