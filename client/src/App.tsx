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
import Survey2Home from "@/pages/Survey2Home";
import Survey2Dashboard from "@/pages/Survey2Dashboard";
import Survey2Success from "@/pages/Survey2Success";
import Survey2Login from "@/pages/Survey2Login";
import { Header } from "@/components/Header";

function ProtectedDashboard() {
  const token = sessionStorage.getItem("admin_token");
  if (!token) {
    return <Redirect to="/login" />;
  }
  return <Dashboard />;
}

function ProtectedDashboard2() {
  const token = sessionStorage.getItem("admin_token");
  if (!token) {
    return <Redirect to="/survey2/login" />;
  }
  return <Survey2Dashboard />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/dashboard" component={ProtectedDashboard} />
      <Route path="/success" component={Success} />
      <Route path="/survey2" component={Survey2Home} />
      <Route path="/survey2/login" component={Survey2Login} />
      <Route path="/survey2/dashboard" component={ProtectedDashboard2} />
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
