import { useAuth } from "@workspace/replit-auth-web";
import { Redirect, useRoute, Link } from "wouter";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  useGetClient,
  useUpdateClient,
  useListProposals,
  useListInvoices,
  getGetClientQueryKey,
} from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Building2, Mail, Phone, FileText, CreditCard, Edit, Save, X } from "lucide-react";

const updateSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
  company: z.string().optional(),
  phone: z.string().optional(),
  notes: z.string().optional(),
});

export default function ClientDetail() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [, params] = useRoute("/clients/:id");
  const [editing, setEditing] = useState(false);
  const id = Number(params?.id);
  const { data: client, isLoading } = useGetClient(id, { query: { enabled: !!id } });
  const { data: proposals } = useListProposals(undefined, { query: { enabled: !!id } });
  const { data: invoices } = useListInvoices(undefined, { query: { enabled: !!id } });
  const updateClient = useUpdateClient();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const clientProposals = proposals?.filter((p) => p.clientName === client?.name) ?? [];
  const clientInvoices = invoices?.filter((inv) => inv.clientName === client?.name) ?? [];

  const form = useForm({
    resolver: zodResolver(updateSchema),
    defaultValues: {
      name: client?.name ?? "",
      email: client?.email ?? "",
      company: client?.company ?? "",
      phone: client?.phone ?? "",
      notes: client?.notes ?? "",
    },
    values: {
      name: client?.name ?? "",
      email: client?.email ?? "",
      company: client?.company ?? "",
      phone: client?.phone ?? "",
      notes: client?.notes ?? "",
    },
  });

  if (authLoading) return <AppLayout><Skeleton className="h-8 w-full" /></AppLayout>;
  if (!isAuthenticated) return <Redirect href="/login" />;

  const onSubmit = async (values: z.infer<typeof updateSchema>) => {
    await updateClient.mutateAsync({ id, data: values });
    queryClient.invalidateQueries({ queryKey: getGetClientQueryKey(id) });
    toast({ title: "Client updated" });
    setEditing(false);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/clients">
            <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
          </Link>
          <div className="flex-1">
            {isLoading ? <Skeleton className="h-8 w-48" /> : (
              <h1 className="text-3xl font-bold tracking-tight">{client?.name}</h1>
            )}
          </div>
          {!editing && (
            <Button variant="outline" onClick={() => setEditing(true)}>
              <Edit className="h-4 w-4 mr-2" /> Edit
            </Button>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-1">
            {editing ? (
              <Card>
                <CardHeader><CardTitle>Edit Client</CardTitle></CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="company" render={({ field }) => (
                        <FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="notes" render={({ field }) => (
                        <FormItem><FormLabel>Notes</FormLabel><FormControl><Textarea rows={3} {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <div className="flex gap-2">
                        <Button type="submit" size="sm" disabled={form.formState.isSubmitting}>
                          <Save className="h-4 w-4 mr-1" /> Save
                        </Button>
                        <Button type="button" size="sm" variant="outline" onClick={() => setEditing(false)}>
                          <X className="h-4 w-4 mr-1" /> Cancel
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader><CardTitle>Contact Info</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {isLoading ? <Skeleton className="h-24 w-full" /> : (
                    <>
                      {client?.company && (
                        <div className="flex items-center gap-2 text-sm">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          <span>{client.company}</span>
                        </div>
                      )}
                      {client?.email && (
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <a href={`mailto:${client.email}`} className="hover:underline">{client.email}</a>
                        </div>
                      )}
                      {client?.phone && (
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{client.phone}</span>
                        </div>
                      )}
                      {client?.notes && (
                        <div className="mt-4 pt-4 border-t">
                          <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Notes</p>
                          <p className="text-sm">{client.notes}</p>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" /> Proposals ({clientProposals.length})
                </CardTitle>
                <Link href={`/proposals/new`}>
                  <Button size="sm" variant="outline">New Proposal</Button>
                </Link>
              </CardHeader>
              <CardContent>
                {clientProposals.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">No proposals for this client yet</p>
                ) : (
                  <div className="space-y-2">
                    {clientProposals.map((p) => (
                      <Link key={p.id} href={`/proposals/${p.id}`}>
                        <div className="flex items-center justify-between p-3 rounded-md hover:bg-muted cursor-pointer">
                          <span className="text-sm font-medium">{p.title}</span>
                          <div className="flex items-center gap-2">
                            {p.selectedTierPrice && <span className="text-sm">${p.selectedTierPrice.toLocaleString()}</span>}
                            <Badge variant={p.status === "signed" ? "outline" : p.status === "sent" ? "default" : "secondary"} className="text-xs">
                              {p.status}
                            </Badge>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" /> Invoices ({clientInvoices.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {clientInvoices.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">No invoices yet — they appear after a proposal is signed</p>
                ) : (
                  <div className="space-y-2">
                    {clientInvoices.map((inv) => (
                      <Link key={inv.id} href={`/invoices/${inv.id}`}>
                        <div className="flex items-center justify-between p-3 rounded-md hover:bg-muted cursor-pointer">
                          <span className="text-sm font-medium">{inv.invoiceNumber}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">${inv.amount.toLocaleString()}</span>
                            <Badge variant={inv.status === "paid" ? "outline" : "default"} className="text-xs">{inv.status}</Badge>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
