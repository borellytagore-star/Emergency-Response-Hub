import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { useAnalyzeText, useAnalyzeImage, useAnalyzeVoice } from "@workspace/api-client-react";
import { useEmergency } from "@/context/EmergencyContext";
import { useSpeechRecognition } from "@/hooks/use-speech";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mic, Type, Image as ImageIcon, Send, StopCircle, UploadCloud, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"text" | "voice" | "image">("text");
  const [textInput, setTextInput] = useState("");
  const [, setLocation] = useLocation();
  const { setCurrentAnalysis } = useEmergency();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { isListening, transcript, error: speechError, startListening, stopListening, setTranscript } = useSpeechRecognition();

  const analyzeTextMut = useAnalyzeText();
  const analyzeVoiceMut = useAnalyzeVoice();
  const analyzeImageMut = useAnalyzeImage();

  const isPending = analyzeTextMut.isPending || analyzeVoiceMut.isPending || analyzeImageMut.isPending;

  const handleAnalysisSuccess = (data: any) => {
    setCurrentAnalysis(data);
    setLocation("/analyze");
  };

  const handleTextSubmit = () => {
    if (!textInput.trim()) return;
    analyzeTextMut.mutate({ data: { description: textInput } }, {
      onSuccess: handleAnalysisSuccess,
      onError: () => toast({ title: "Analysis failed", description: "Please try again.", variant: "destructive" })
    });
  };

  const handleVoiceSubmit = () => {
    if (!transcript.trim()) return;
    analyzeVoiceMut.mutate({ data: { transcript } }, {
      onSuccess: handleAnalysisSuccess,
      onError: () => toast({ title: "Analysis failed", description: "Please try again.", variant: "destructive" })
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (!result) return;
      
      const [header, base64] = result.split(',');
      const mimeType = header.split(':')[1].split(';')[0];
      
      analyzeImageMut.mutate({ data: { imageData: base64, mimeType } }, {
        onSuccess: handleAnalysisSuccess,
        onError: () => toast({ title: "Analysis failed", description: "Please try again.", variant: "destructive" })
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Emergency Dashboard</h1>
          <p className="text-muted-foreground text-lg">Describe the situation to receive immediate guidance.</p>
        </div>
        <Button variant="destructive" size="lg" className="font-bold text-lg h-14 md:w-auto w-full shadow-lg" onClick={() => setLocation("/sos")}>
          <AlertTriangle className="mr-2 h-6 w-6" /> Quick SOS
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6">
        <TabButton active={activeTab === "text"} icon={<Type />} label="Text" onClick={() => setActiveTab("text")} />
        <TabButton active={activeTab === "voice"} icon={<Mic />} label="Voice" onClick={() => setActiveTab("voice")} />
        <TabButton active={activeTab === "image"} icon={<ImageIcon />} label="Image" onClick={() => setActiveTab("image")} />
      </div>

      <Card className="p-1 border-2 border-border shadow-md bg-card/50 backdrop-blur">
        {activeTab === "text" && (
          <div className="p-4 flex flex-col gap-4">
            <Textarea 
              placeholder="Describe the emergency... (e.g. 'My friend is choking and cannot breathe')" 
              className="min-h-[200px] text-lg resize-none border-0 focus-visible:ring-0 bg-transparent p-2"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              disabled={isPending}
            />
            <div className="flex justify-end pt-2 border-t border-border/50">
              <Button size="lg" onClick={handleTextSubmit} disabled={!textInput.trim() || isPending} className="font-bold w-full sm:w-auto h-12">
                {isPending ? "Analyzing..." : "Analyze Emergency"} <Send className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        )}

        {activeTab === "voice" && (
          <div className="p-8 flex flex-col items-center justify-center min-h-[300px] gap-6 text-center">
            {speechError && <div className="text-destructive font-medium mb-4">{speechError}</div>}
            
            <div className={`relative flex items-center justify-center h-32 w-32 rounded-full transition-all ${isListening ? 'bg-primary/20 scale-110' : 'bg-secondary'}`}>
              {isListening && <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping opacity-75"></div>}
              <Button 
                variant={isListening ? "destructive" : "default"}
                size="icon" 
                className="h-20 w-20 rounded-full shadow-xl"
                onClick={isListening ? stopListening : startListening}
                disabled={isPending}
              >
                {isListening ? <StopCircle className="h-10 w-10" /> : <Mic className="h-10 w-10" />}
              </Button>
            </div>
            
            <div className="max-w-md w-full">
              <h3 className="text-xl font-bold mb-2">{isListening ? "Listening..." : "Tap to Speak"}</h3>
              <p className="text-muted-foreground min-h-[3rem] italic">
                {transcript || (isListening ? "" : "Ensure a quiet environment if possible.")}
              </p>
            </div>

            {transcript && !isListening && (
              <Button size="lg" onClick={handleVoiceSubmit} disabled={isPending} className="font-bold w-full sm:w-auto h-12 mt-4">
                {isPending ? "Analyzing..." : "Analyze Voice"} <Send className="ml-2 h-5 w-5" />
              </Button>
            )}
          </div>
        )}

        {activeTab === "image" && (
          <div className="p-8 flex flex-col items-center justify-center min-h-[300px] gap-6 text-center border-2 border-dashed border-border m-2 rounded-xl bg-secondary/30">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
              <UploadCloud className="h-10 w-10" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Upload a Photo</h3>
              <p className="text-muted-foreground mb-6 max-w-sm">Take a clear picture of the injury or situation to get visual AI triage.</p>
              
              <input 
                type="file" 
                accept="image/jpeg, image/png, image/webp" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleImageUpload}
              />
              <Button size="lg" onClick={() => fileInputRef.current?.click()} disabled={isPending} className="font-bold h-12">
                {isPending ? "Analyzing Image..." : "Select Image"} <ImageIcon className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        )}
      </Card>
      
      <div className="mt-8">
        <h3 className="text-lg font-bold mb-4 flex items-center"><AlertTriangle className="mr-2 h-5 w-5 text-amber-500" /> Emergency Tips</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <TipCard title="Stay Calm" desc="Take a deep breath. Panic narrows your focus and slows response." />
          <TipCard title="Check Surroundings" desc="Ensure the area is safe for you before helping others." />
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center justify-center gap-2 py-4 rounded-t-lg font-bold transition-all border-b-4 ${active ? 'bg-card border-primary text-primary shadow-sm' : 'bg-secondary/50 border-transparent text-muted-foreground hover:bg-secondary'}`}
    >
      <div className="[&>svg]:h-5 [&>svg]:w-5">{icon}</div>
      {label}
    </button>
  );
}

function TipCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="bg-secondary/50 border border-border p-4 rounded-xl">
      <h4 className="font-bold mb-1">{title}</h4>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
