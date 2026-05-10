import { useAuth } from "@workspace/replit-auth-web";
import { Redirect, Link } from "wouter";
import { useState } from "react";
import { useListInvoices } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CreditCard } from "lucide-react";

export default function Invoices() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);
  const { data: invoices, isLoading } = useListInvoices(statusFilter ? { status: statusFilter } : undefined);

  if (authLoading) return <AppLayout><Skeleton className="h-8 w-48" /></AppLayout>;
  if (!isAuthenticated) return <Redirect href="/login" />;

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
          <p className="text-muted-foreground mt-1">Automatically generated when proposals are signed</p>
        </div>

        <div className="flex gap-2">
          {[undefined, "pending", "paid"].map((s) => (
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
        ) : invoices?.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <CreditCard className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No invoices yet</h3>
              <p className="text-muted-foreground">Invoices are generated automatically when a client signs a proposal</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {invoices?.map((inv) => (
              <Link key={inv.id} href={`/invoices/${inv.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        <CreditCard className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold">{inv.invoiceNumber}</p>
                        <p className="text-sm text-muted-foreground">
                          {inv.clientName} &bull; {inv.proposalTitle}
                        </p>
                        {inv.dueDate && (
                          <p className="text-xs text-muted-foreground">
                            Due {new Date(inv.dueDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold">${inv.amount.toLocaleString()}</span>
                      <Badge variant={inv.status === "paid" ? "outline" : "default"}>{inv.status}</Badge>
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
