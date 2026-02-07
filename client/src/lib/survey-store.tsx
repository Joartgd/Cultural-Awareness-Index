import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface SurveyData {
  id: string;
  timestamp: string;
  email: string;
  gender: string;
  age: string;
  region: string;
  knowledgeLevel: string;
  identityRepresentation: string;
  mostImportantHabit: string;
  understandingScore: number;
  coffeeReasonScore: number;
  educationScore: number;
  knowledgeSource: string;
  habitsDisappearing: string;
  newGenInterest: string;
  participatedInEvent: string;
  visualsAttractive: string;
  preferredVisualStyle: string;
  preferredCulturalElement: string;
  preservationMethod: string;
  visualContentOpinion: string;
  regionalStoriesInterest: string;
  transmissionImportance: string;
  touristClarity: string;
  touristConfusion: string;
  touristAttraction: string;
  touristExperienceReal: string;
  touristIntroductionMethod: string;
  touristVisualImportance: string;
  storyExperienceLink: string;
  newGenMissing: string;
  touristMustKnow: string;
}

interface SurveyContextType {
  responses: SurveyData[];
  addResponse: (data: Omit<SurveyData, "id" | "timestamp">) => void;
  exportToExcel: () => void;
}

const SurveyContext = createContext<SurveyContextType | undefined>(undefined);

export function SurveyProvider({ children }: { children: ReactNode }) {
  const [responses, setResponses] = useState<SurveyData[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("survey_responses");
    if (saved) {
      try {
        setResponses(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse responses", e);
      }
    }
  }, []);

  const addResponse = (data: Omit<SurveyData, "id" | "timestamp">) => {
    const newResponse = {
      ...data,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };
    
    const updated = [...responses, newResponse];
    setResponses(updated);
    localStorage.setItem("survey_responses", JSON.stringify(updated));
  };

  const exportToExcel = async () => {
    try {
      const XLSX = await import("xlsx");
      const worksheet = XLSX.utils.json_to_sheet(responses);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Responses");
      
      // Generate file name with date
      const date = new Date().toISOString().split('T')[0];
      XLSX.writeFile(workbook, `Saudi_Cultural_Index_${date}.xlsx`);
    } catch (error) {
      console.error("Export failed:", error);
      alert("حدث خطأ أثناء تصدير الملف");
    }
  };

  return (
    <SurveyContext.Provider value={{ responses, addResponse, exportToExcel }}>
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
