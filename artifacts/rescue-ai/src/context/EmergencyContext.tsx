import { createContext, useContext, useState, ReactNode } from "react";
import { EmergencyAnalysis } from "@workspace/api-client-react";

interface EmergencyContextType {
  currentAnalysis: EmergencyAnalysis | null;
  setCurrentAnalysis: (analysis: EmergencyAnalysis | null) => void;
  clearAnalysis: () => void;
}

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export function EmergencyProvider({ children }: { children: ReactNode }) {
  const [currentAnalysis, setCurrentAnalysis] = useState<EmergencyAnalysis | null>(() => {
    try {
      const stored = localStorage.getItem("rescueai_current_analysis");
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return null;
  });

  const setAnalysis = (analysis: EmergencyAnalysis | null) => {
    setCurrentAnalysis(analysis);
    if (analysis) {
      localStorage.setItem("rescueai_current_analysis", JSON.stringify(analysis));
    } else {
      localStorage.removeItem("rescueai_current_analysis");
    }
  };

  const clearAnalysis = () => setAnalysis(null);

  return (
    <EmergencyContext.Provider value={{ currentAnalysis, setCurrentAnalysis: setAnalysis, clearAnalysis }}>
      {children}
    </EmergencyContext.Provider>
  );
}

export function useEmergency() {
  const context = useContext(EmergencyContext);
  if (context === undefined) {
    throw new Error("useEmergency must be used within an EmergencyProvider");
  }
  return context;
}
