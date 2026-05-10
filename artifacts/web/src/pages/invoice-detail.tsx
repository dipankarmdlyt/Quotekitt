import { useAuth } from "@workspace/replit-auth-web";
import { Redirect, useRoute, Link } from "wouter";
import { useGetInvoice, useUpdateInvoice, getGetInvoiceQueryKey, getListInvoicesQueryKey } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, CheckCircle, CreditCard, FileText, Calendar } from "lucide-react";

export default function InvoiceDetail() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [, params] = useRoute("/invoices/:id");
  const id = Number(params?.id);
  const { data: invoice, isLoading } = useGetInvoice(id, { query: { enabled: !!id } });
  const updateInvoice = useUpdateInvoice();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  if (authLoading) return <AppLayout><Skeleton className="h-8 w-full" /></AppLayout>;
  if (!isAuthenticated) return <Redirect href="/login" />;

  const handleMarkPaid = async () => {
    if (!confirm("Mark this invoice as paid?")) return;
    await updateInvoice.mutateAsync({
      id,
      data: { status: "paid", paidAt: new Date().toISOString() },
    });
    queryClient.invalidateQueries({ queryKey: getGetInvoiceQueryKey(id) });
    queryClient.invalidateQueries({ queryKey: getListInvoicesQueryKey() });
    toast({ title: "Invoice marked as paid" });
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <Link href="/invoices">
            <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
          </Link>
          <div className="flex-1">
            {isLoading ? <Skeleton className="h-8 w-48" /> : (
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight">{invoice?.invoiceNumber}</h1>
                <Badge variant={invoice?.status === "paid" ? "outline" : "default"}>{invoice?.status}</Badge>
              </div>
            )}
          </div>
          {invoice?.status === "pending" && (
            <Button onClick={handleMarkPaid} disabled={updateInvoice.isPending}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark as Paid
            </Button>
          )}
        </div>

        {isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : invoice ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" /> Invoice Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">Client</p>
                  <p className="font-semibold mt-1">{invoice.clientName}</p>
                  {invoice.clientEmail && <p className="text-sm text-muted-foreground">{invoice.clientEmail}</p>}
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">Amount</p>
                  <p className="text-3xl font-bold mt-1">${invoice.amount.toLocaleString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Proposal</p>
                    <p className="text-sm font-medium">{invoice.proposalTitle}</p>
                  </div>
                </div>
                {invoice.dueDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Due Date</p>
                      <p className="text-sm font-medium">{new Date(invoice.dueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}
              </div>

              {invoice.paidAt && (
                <div className="flex items-center gap-2 p-3 bg-green-50 rounded-md border border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <p className="text-sm text-green-800">Paid on {new Date(invoice.paidAt).toLocaleDateString()}</p>
                </div>
              )}

              {invoice.notes && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Notes</p>
                  <p className="text-sm">{invoice.notes}</p>
                </div>
              )}

              <div className="text-xs text-muted-foreground">
                Created {new Date(invoice.createdAt).toLocaleDateString()}
              </div>
            </CardContent>
          </Card>
        ) : (
          <p className="text-muted-foreground">Invoice not found</p>
        )}
      </div>
    </AppLayout>
  );
}
