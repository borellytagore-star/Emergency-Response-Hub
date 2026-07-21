import { useState, useEffect } from "react";
import { useGenerateSos } from "@workspace/api-client-react";
import { useEmergency } from "@/context/EmergencyContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ShieldAlert, Phone, Share2, Copy, AlertTriangle, Navigation } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Sos() {
  const { currentAnalysis } = useEmergency();
  const { toast } = useToast();
  const [position, setPosition] = useState<GeolocationPosition | null>(null);
  const [geoStatus, setGeoStatus] = useState<"locating" | "found" | "error">("locating");
  
  const generateSosMut = useGenerateSos();

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition(pos);
          setGeoStatus("found");
        },
        () => setGeoStatus("error"),
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setGeoStatus("error");
    }
  }, []);

  useEffect(() => {
    // Generate SOS only when location is settled (found or error)
    if (geoStatus !== "locating") {
      generateSosMut.mutate({
        data: {
          emergencyType: currentAnalysis?.emergencyType || "Unknown Emergency",
          latitude: position?.coords.latitude,
          longitude: position?.coords.longitude,
          additionalInfo: currentAnalysis?.category
        }
      });
    }
  }, [geoStatus, position, currentAnalysis]);

  const sosMessage = generateSosMut.data?.message || "Generating SOS message...";

  const handleCopy = () => {
    navigator.clipboard.writeText(sosMessage);
    toast({ title: "Copied to clipboard", description: "You can now paste this message." });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "EMERGENCY SOS",
          text: sosMessage
        });
      } catch (e) {
        console.error("Error sharing", e);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-10">
        <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10 text-destructive mb-6 ring-8 ring-destructive/5 animate-pulse">
          <ShieldAlert className="h-10 w-10" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-3">SOS Center</h1>
        <p className="text-lg text-muted-foreground">Share your exact status and location instantly.</p>
      </div>

      <Card className="p-6 md:p-8 border-2 border-border shadow-lg bg-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg flex items-center text-destructive">
            <AlertTriangle className="mr-2 h-5 w-5" /> Auto-Generated Message
          </h3>
          {geoStatus === "locating" && <span className="text-sm font-medium text-muted-foreground animate-pulse">Getting GPS...</span>}
          {geoStatus === "found" && <span className="text-sm font-bold text-green-600 flex items-center"><Navigation className="w-4 h-4 mr-1" /> GPS Attached</span>}
        </div>
        
        <Textarea 
          readOnly 
          value={sosMessage} 
          className="min-h-[160px] text-lg font-medium p-4 bg-secondary/30 resize-none border-border mb-6 focus-visible:ring-0"
        />

        <div className="grid grid-cols-2 gap-4">
          <Button size="lg" variant="secondary" className="h-14 font-bold text-lg" onClick={handleCopy}>
            <Copy className="mr-2 h-5 w-5" /> Copy Text
          </Button>
          <Button size="lg" variant="secondary" className="h-14 font-bold text-lg" onClick={handleShare}>
            <Share2 className="mr-2 h-5 w-5" /> Share
          </Button>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground font-medium mb-4">If the situation is critical, do not wait.</p>
          <a href="tel:911" className="flex items-center justify-center w-full h-16 rounded-xl bg-destructive hover:bg-destructive/90 transition-colors text-white font-black text-2xl shadow-xl hover:scale-[1.02] active:scale-95 duration-200">
            <Phone className="mr-3 h-7 w-7" /> CALL 911
          </a>
        </div>
      </Card>
    </div>
  );
}
