import { useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { useEmergency } from "@/context/EmergencyContext";
import { useSaveHistory } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, AlertCircle, HeartPulse, XCircle, ShieldAlert, Activity, MapPin, Clock } from "lucide-react";

export default function Analyze() {
  const { currentAnalysis } = useEmergency();
  const [, setLocation] = useLocation();
  const saveHistoryMut = useSaveHistory();
  const hasSaved = useRef(false);

  useEffect(() => {
    if (!currentAnalysis) {
      setLocation("/dashboard");
      return;
    }

    if (!hasSaved.current) {
      hasSaved.current = true;
      saveHistoryMut.mutate({
        data: {
          emergencyType: currentAnalysis.emergencyType,
          severity: currentAnalysis.severity,
          confidence: currentAnalysis.confidence,
          category: currentAnalysis.category,
          firstAid: currentAnalysis.firstAid,
          avoid: currentAnalysis.avoid,
          sosMessage: currentAnalysis.sosMessage,
        }
      });
    }
  }, [currentAnalysis, setLocation, saveHistoryMut]);

  if (!currentAnalysis) return null;

  const severityColors: Record<string, string> = {
    Low: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
    Medium: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800",
    High: "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800",
    Critical: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800",
  };

  const severityColor = severityColors[currentAnalysis.severity] || severityColors.Medium;

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex items-center mb-6">
        <Link href="/dashboard" className="mr-4 p-2 rounded-full hover:bg-secondary transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Analysis Result</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main Status Column */}
        <div className="md:col-span-1 space-y-6">
          <div className={`p-6 rounded-2xl border text-center flex flex-col items-center justify-center min-h-[200px] ${severityColor}`}>
            <AlertCircle className="h-12 w-12 mb-3" strokeWidth={2.5} />
            <span className="text-sm font-bold uppercase tracking-wider opacity-80 mb-1">Severity</span>
            <span className="text-4xl font-black">{currentAnalysis.severity}</span>
          </div>

          <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg mb-4 flex items-center"><Activity className="mr-2 h-5 w-5 text-primary" /> Risk Meter</h3>
            <div className="flex items-center justify-between text-sm font-medium mb-2">
              <span>0</span>
              <span className="text-primary font-bold">{currentAnalysis.riskLevel}/100</span>
              <span>100</span>
            </div>
            <Progress value={currentAnalysis.riskLevel} className="h-3 bg-secondary" indicatorColor={currentAnalysis.riskLevel > 70 ? "bg-destructive" : "bg-primary"} />
            <div className="mt-4 pt-4 border-t border-border flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Confidence</span>
              <span className="font-bold">{(currentAnalysis.confidence * 100).toFixed(0)}%</span>
            </div>
          </div>
          
          <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg mb-3 flex items-center"><Clock className="mr-2 h-5 w-5 text-muted-foreground" /> Actions</h3>
            <p className="font-medium text-destructive mb-3">{currentAnalysis.recommendedAction}</p>
            <p className="text-sm text-muted-foreground">Estimated Response: <span className="font-bold text-foreground">{currentAnalysis.estimatedResponseTime}</span></p>
          </div>
        </div>

        {/* Details Column */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-card border border-border p-6 md:p-8 rounded-2xl shadow-sm">
            <div className="mb-8 border-b border-border pb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                {currentAnalysis.category}
              </span>
              <h2 className="text-3xl font-extrabold text-primary">{currentAnalysis.emergencyType}</h2>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold flex items-center mb-4 text-foreground">
                <HeartPulse className="mr-2 h-6 w-6 text-green-500" /> Immediate Steps
              </h3>
              <ul className="space-y-4">
                {currentAnalysis.firstAid.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30 border border-border/50">
                    <span className="flex items-center justify-center shrink-0 w-8 h-8 rounded-full bg-foreground text-background font-bold text-sm">
                      {idx + 1}
                    </span>
                    <span className="text-lg font-medium pt-1 leading-snug">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {currentAnalysis.avoid && currentAnalysis.avoid.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-bold flex items-center mb-4 text-destructive">
                  <XCircle className="mr-2 h-6 w-6" /> What NOT to do
                </h3>
                <ul className="space-y-3">
                  {currentAnalysis.avoid.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 text-destructive border border-destructive/20 font-medium">
                      <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {currentAnalysis.warningSigns && currentAnalysis.warningSigns.length > 0 && (
              <div className="mb-8 p-4 rounded-xl border border-orange-200 bg-orange-50 dark:bg-orange-950/20 dark:border-orange-900/50">
                <h3 className="text-lg font-bold flex items-center mb-2 text-orange-700 dark:text-orange-400">
                  <AlertCircle className="mr-2 h-5 w-5" /> Warning Signs to Watch
                </h3>
                <ul className="list-disc pl-6 space-y-1 text-orange-800 dark:text-orange-300 font-medium">
                  {currentAnalysis.warningSigns.map((sign, idx) => (
                    <li key={idx}>{sign}</li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
              <Button size="lg" className="flex-1 font-bold text-lg h-14" onClick={() => setLocation("/sos")}>
                Generate SOS
              </Button>
              <Button size="lg" variant="outline" className="flex-1 font-bold text-lg h-14" onClick={() => setLocation("/nearby")}>
                <MapPin className="mr-2 h-5 w-5" /> Find Hospital
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
