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
import { Header } from "@/components/Header";

function ProtectedDashboard() {
  const token = sessionStorage.getItem("admin_token");
  if (!token) {
    return <Redirect to="/login" />;
  }
  return <Dashboard />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/dashboard" component={ProtectedDashboard} />
      <Route path="/success" component={Success} />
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
