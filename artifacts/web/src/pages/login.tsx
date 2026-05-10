import { useAuth } from "@workspace/replit-auth-web";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Redirect } from "wouter";

export default function Login() {
  const { isAuthenticated, login, isLoading } = useAuth();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-muted/30">Loading...</div>;
  }

  if (isAuthenticated) {
    return <Redirect href="/" />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold mx-auto mb-6">
            Q
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome to QuoteKit</h1>
          <p className="text-muted-foreground mt-2">
            AI-powered proposals, e-signatures, and invoicing for modern freelancers.
          </p>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>Sign In</CardTitle>
            <CardDescription>Use your Replit account to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="lg" className="w-full" onClick={() => login()}>
              Continue with Replit
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
