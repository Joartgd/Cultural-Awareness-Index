import { createContext, useContext, ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { SurveyResponse } from "@shared/schema";

interface SurveyContextType {
  responses: SurveyResponse[];
  isLoading: boolean;
  addResponse: (data: Omit<SurveyResponse, "id" | "timestamp">) => Promise<SurveyResponse>;
  exportToExcel: () => void;
  responseCount: number;
}

const SurveyContext = createContext<SurveyContextType | undefined>(undefined);

export function SurveyProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();

  const { data: responses = [], isLoading } = useQuery<SurveyResponse[]>({
    queryKey: ["/api/survey"],
    queryFn: async () => {
      const res = await fetch("/api/survey");
      if (!res.ok) throw new Error("Failed to fetch responses");
      return res.json();
    },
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
    window.open("/api/survey/export", "_blank");
  };

  return (
    <SurveyContext.Provider value={{ 
      responses, 
      isLoading, 
      addResponse, 
      exportToExcel, 
      responseCount: responses.length 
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
