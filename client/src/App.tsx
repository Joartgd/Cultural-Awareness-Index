import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SurveyProvider } from "@/lib/survey-store";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import Success from "@/pages/Success";
import Login from "@/pages/Login";
import Survey1Login from "@/pages/Survey1Login";
import Survey2Home from "@/pages/Survey2Home";
import Survey2Dashboard from "@/pages/Survey2Dashboard";
import Survey2Success from "@/pages/Survey2Success";
import Survey2Login from "@/pages/Survey2Login";
import { Header } from "@/components/Header";

function ProtectedRoute({ children, redirectTo, tokenKey = "admin_token" }: { children: React.ReactNode; redirectTo: string; tokenKey?: string }) {
  const token = sessionStorage.getItem(tokenKey);
  if (!token) {
    return <Redirect to={redirectTo} />;
  }
  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Survey2Home} />
      <Route path="/survey1">
        <ProtectedRoute redirectTo="/survey1/login" tokenKey="survey1_token">
          <Home />
        </ProtectedRoute>
      </Route>
      <Route path="/survey1/login" component={Survey1Login} />
      <Route path="/login" component={Login} />
      <Route path="/dashboard">
        <ProtectedRoute redirectTo="/login">
          <Dashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/success" component={Success} />
      <Route path="/survey2" component={Survey2Home} />
      <Route path="/survey2/login" component={Survey2Login} />
      <Route path="/survey2/dashboard">
        <ProtectedRoute redirectTo="/survey2/login">
          <Survey2Dashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/survey2/success" component={Survey2Success} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SurveyProvider>
          <div className="flex flex-col min-h-screen font-sans" dir="rtl">
            <Header />
            <Router />
            <Toaster />
          </div>
        </SurveyProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
