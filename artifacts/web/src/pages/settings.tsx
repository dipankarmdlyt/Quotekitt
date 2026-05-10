import { useAuth } from "@workspace/replit-auth-web";
import { Redirect } from "wouter";
import { useGetCurrentAuthUser } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { LogOut, User } from "lucide-react";

export default function Settings() {
  const { isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const { data: authData, isLoading } = useGetCurrentAuthUser();
  const user = authData?.user;

  if (authLoading) return <AppLayout><Skeleton className="h-8 w-48" /></AppLayout>;
  if (!isAuthenticated) return <Redirect href="/login" />;

  return (
    <AppLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" /> Account
            </CardTitle>
            <CardDescription>Your profile information from Replit</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading ? (
              <div className="flex items-center gap-4">
                <Skeleton className="w-16 h-16 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-56" />
                </div>
              </div>
            ) : user ? (
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={user.profileImageUrl ?? ""} />
                  <AvatarFallback className="text-xl">
                    {user.firstName?.[0] ?? user.email?.[0] ?? "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-xl font-semibold">
                    {[user.firstName, user.lastName].filter(Boolean).join(" ") || "Replit User"}
                  </p>
                  {user.email && <p className="text-muted-foreground">{user.email}</p>}
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">No profile data available</p>
            )}

            <Separator />

            <div>
              <p className="text-sm text-muted-foreground mb-4">
                Your account is managed through Replit. Profile information is updated automatically when you log in.
              </p>
              <Button variant="destructive" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
