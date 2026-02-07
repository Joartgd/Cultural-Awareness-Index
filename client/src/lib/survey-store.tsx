import { createContext, useContext, ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { SurveyResponse } from "@shared/schema";

function getAdminToken(): string | null {
  return sessionStorage.getItem("admin_token");
}

interface SurveyContextType {
  responses: SurveyResponse[];
  isLoading: boolean;
  isAuthenticated: boolean;
  addResponse: (data: Omit<SurveyResponse, "id" | "timestamp">) => Promise<SurveyResponse>;
  exportToExcel: () => void;
  responseCount: number;
  logout: () => void;
}

const SurveyContext = createContext<SurveyContextType | undefined>(undefined);

export function SurveyProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const token = getAdminToken();
  const isAuthenticated = !!token;

  const { data: responses = [], isLoading } = useQuery<SurveyResponse[]>({
    queryKey: ["/api/survey"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) return [];
      const res = await fetch("/api/survey", {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        sessionStorage.removeItem("admin_token");
        return [];
      }
      if (!res.ok) throw new Error("Failed to fetch responses");
      return res.json();
    },
    enabled: isAuthenticated,
  });

  const mutation = useMutation({
    mutationFn: async (data: Omit<SurveyResponse, "id" | "timestamp">) => {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to submit survey");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/survey"] });
    },
  });

  const addResponse = async (data: Omit<SurveyResponse, "id" | "timestamp">) => {
    return mutation.mutateAsync(data);
  };

  const exportToExcel = () => {
    const adminToken = getAdminToken();
    if (!adminToken) return;
    window.open(`/api/survey/export?token=${adminToken}`, "_blank");
  };

  const logout = () => {
    sessionStorage.removeItem("admin_token");
    queryClient.invalidateQueries({ queryKey: ["/api/survey"] });
    window.location.href = "/";
  };

  return (
    <SurveyContext.Provider value={{
      responses,
      isLoading,
      isAuthenticated,
      addResponse,
      exportToExcel,
      responseCount: responses.length,
      logout,
    }}>
      {children}
    </SurveyContext.Provider>
  );
}

export function useSurvey() {
  const context = useContext(SurveyContext);
  if (!context) {
    throw new Error("useSurvey must be used within a SurveyProvider");
  }
  return context;
}
