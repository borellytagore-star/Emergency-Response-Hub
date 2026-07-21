import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookOpen, ShieldAlert, HeartPulse, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function FirstAid() {
  return (
    <div className="max-w-3xl mx-auto py-8 animate-in fade-in duration-500">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">First Aid Guide</h1>
        <p className="text-muted-foreground text-lg">General knowledge for common critical situations.</p>
      </div>

      <div className="mb-8 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-xl flex gap-4">
        <ShieldAlert className="h-8 w-8 text-red-600 dark:text-red-500 shrink-0" />
        <div>
          <h3 className="font-bold text-red-800 dark:text-red-400 mb-1">Always Call 911 First</h3>
          <p className="text-red-700 dark:text-red-300 text-sm">
            In any life-threatening situation, your first step must always be to contact professional emergency services. Use this guide only while waiting for help to arrive.
          </p>
        </div>
      </div>

      <Card className="overflow-hidden border-border shadow-sm">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="cpr">
            <AccordionTrigger className="px-6 py-4 hover:bg-secondary/50 font-bold text-lg">
              <span className="flex items-center"><HeartPulse className="mr-3 h-5 w-5 text-primary" /> Hands-Only CPR</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 pt-2">
              <div className="space-y-4">
                <p className="font-medium text-foreground">For adults who collapse and are unresponsive and not breathing normally.</p>
                <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
                  <li><strong className="text-foreground">Check response:</strong> Tap shoulder and shout "Are you OK?"</li>
                  <li><strong className="text-foreground">Call 911:</strong> Put phone on speaker.</li>
                  <li><strong className="text-foreground">Position hands:</strong> Place heel of one hand in center of chest, place other hand on top and interlock fingers.</li>
                  <li><strong className="text-foreground">Push hard and fast:</strong> Push down at least 2 inches at a rate of 100 to 120 pushes a minute (beat of "Stayin' Alive").</li>
                  <li><strong className="text-foreground">Don't stop:</strong> Continue until help arrives or the person wakes up.</li>
                </ol>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="choking">
            <AccordionTrigger className="px-6 py-4 hover:bg-secondary/50 font-bold text-lg">
              <span className="flex items-center"><Activity className="mr-3 h-5 w-5 text-primary" /> Choking (Heimlich Maneuver)</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 pt-2">
              <div className="space-y-4">
                <p className="font-medium text-foreground">If they cannot breathe, cough, or speak.</p>
                <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
                  <li><strong className="text-foreground">Stand behind:</strong> Wrap your arms around their waist.</li>
                  <li><strong className="text-foreground">Form fist:</strong> Place the thumb side of your fist slightly above their navel.</li>
                  <li><strong className="text-foreground">Grasp fist:</strong> Grab your fist with your other hand.</li>
                  <li><strong className="text-foreground">Thrust:</strong> Press hard into the abdomen with a quick, upward thrust.</li>
                  <li><strong className="text-foreground">Repeat:</strong> Continue until the object is expelled.</li>
                </ol>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="bleeding">
            <AccordionTrigger className="px-6 py-4 hover:bg-secondary/50 font-bold text-lg">
              <span className="flex items-center"><BookOpen className="mr-3 h-5 w-5 text-primary" /> Severe Bleeding</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 pt-2">
              <div className="space-y-4">
                <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
                  <li><strong className="text-foreground">Find source:</strong> Find where the bleeding is coming from.</li>
                  <li><strong className="text-foreground">Cover wound:</strong> Place a clean cloth, towel, or shirt over it.</li>
                  <li><strong className="text-foreground">Apply pressure:</strong> Push down hard with both hands directly on top of the wound.</li>
                  <li><strong className="text-foreground">Maintain pressure:</strong> Do not remove the cloth to check. If it soaks through, add another cloth on top.</li>
                  <li><strong className="text-foreground">Tourniquet (Limbs only):</strong> If bleeding won't stop with pressure, apply a tourniquet 2-3 inches above the wound.</li>
                </ol>
              </div>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="burns">
            <AccordionTrigger className="px-6 py-4 hover:bg-secondary/50 font-bold text-lg">
              <span className="flex items-center"><ShieldAlert className="mr-3 h-5 w-5 text-primary" /> Major Burns</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 pt-2">
              <div className="space-y-4">
                <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
                  <li><strong className="text-foreground">Stop the burning:</strong> Remove person from the source. Smother flames.</li>
                  <li><strong className="text-foreground">Remove clothing/jewelry:</strong> Take off items near the burn immediately, unless stuck to the skin.</li>
                  <li><strong className="text-foreground">Cool the burn:</strong> Use cool (not ice cold) running water for 10-15 minutes. <span className="text-destructive font-bold">DO NOT use ice.</span></li>
                  <li><strong className="text-foreground">Cover loosely:</strong> Use a sterile, non-stick bandage or clean cloth.</li>
                </ol>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Card>
    </div>
  );
}
