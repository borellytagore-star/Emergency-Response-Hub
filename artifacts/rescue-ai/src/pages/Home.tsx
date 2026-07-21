import { Link } from "wouter";
import { ShieldAlert, Activity, HeartPulse, MapPin, PhoneCall, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { useGetEmergencyStats } from "@workspace/api-client-react";

export default function Home() {
  const { data: stats } = useGetEmergencyStats();
  
  const totalLives = stats?.totalEmergencies || 52405;
  const avgConfidence = stats?.avgConfidence ? `${(stats.avgConfidence * 100).toFixed(1)}%` : "95.4%";
  
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-border sticky top-0 bg-background/80 backdrop-blur z-50">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <ShieldAlert className="h-6 w-6" strokeWidth={2.5} />
          RescueAI
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-foreground transition-colors">How it works</a>
          <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
        </nav>
        <Link href="/dashboard" className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
          Open App
        </Link>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32 px-6 lg:px-8">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-8">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              Live Emergency Response Active
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              When every second <br/>
              <span className="text-primary">determines survival.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              RescueAI is a field medic in your pocket. Using advanced AI to analyze text, voice, and images, it provides instant, life-saving first aid instructions before the ambulance arrives.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard" className="inline-flex h-14 items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:scale-105 w-full sm:w-auto">
                <ShieldAlert className="mr-2 h-5 w-5" />
                Start Emergency
              </Link>
              <Link href="/dashboard" className="inline-flex h-14 items-center justify-center rounded-lg border border-input bg-background px-8 text-base font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground w-full sm:w-auto">
                Explore Demo <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-border bg-muted/50 py-12 px-6">
          <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-black text-primary">{totalLives.toLocaleString()}</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Emergencies Handled</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-black">{avgConfidence}</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">AI Accuracy</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-black">2.4s</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Avg Response Time</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-black">100+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Emergency Types</span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">A complete toolkit for the critical window</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">The first 5 minutes of an emergency dictate the outcome. RescueAI equips you with professional-grade guidance instantly.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Activity className="h-8 w-8 text-primary" />}
              title="Instant AI Analysis"
              description="Speak, type, or snap a photo of the emergency. Our AI instantly categorizes the severity and provides actionable steps."
            />
            <FeatureCard 
              icon={<HeartPulse className="h-8 w-8 text-primary" />}
              title="Guided First Aid"
              description="Step-by-step, distraction-free instructions. Know exactly what to do—and critically, what NOT to do."
            />
            <FeatureCard 
              icon={<MapPin className="h-8 w-8 text-primary" />}
              title="Nearby Assistance"
              description="Instantly locate the nearest trauma centers, police stations, and fire departments on an interactive map."
            />
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 px-6 lg:px-8 bg-card border-y border-border">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">How It Works</h2>
            <div className="space-y-12">
              <Step 
                number="01" 
                title="Input the situation" 
                description="Use your voice, type a description, or take a picture. RescueAI operates with whatever you can manage in the moment."
                icon={<PhoneCall className="h-6 w-6" />}
              />
              <Step 
                number="02" 
                title="AI Triage & Analysis" 
                description="Within milliseconds, our models assess the risk level, identify the core issue, and flag immediate dangers to avoid."
                icon={<Clock className="h-6 w-6" />}
              />
              <Step 
                number="03" 
                title="Execute & Survive" 
                description="Follow the large, clear action steps. Generate an automated SOS with your GPS coordinates and call emergency services."
                icon={<ShieldCheck className="h-6 w-6" />}
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Don't wait for an emergency.</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">Familiarize yourself with the interface now, so you're ready when the worst happens.</p>
          <Link href="/dashboard" className="inline-flex h-14 items-center justify-center rounded-lg bg-primary px-10 text-lg font-bold text-primary-foreground shadow-xl transition-all hover:bg-primary/90 hover:scale-105">
            Launch RescueAI Now
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-bold text-xl opacity-70">
            <ShieldAlert className="h-6 w-6" /> RescueAI
          </div>
          <p className="text-sm text-muted-foreground text-center md:text-left max-w-md">
            Disclaimer: RescueAI is a supportive tool and does not replace professional medical advice. Always call local emergency services immediately.
          </p>
          <div className="flex gap-4 text-sm font-medium">
            <Link href="/dashboard" className="hover:text-primary">Dashboard</Link>
            <span className="text-border">|</span>
            <Link href="/settings" className="hover:text-primary">Settings</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
      <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

function Step({ number, title, description, icon }: { number: string, title: string, description: string, icon: React.ReactNode }) {
  return (
    <div className="flex gap-6 md:gap-8 items-start">
      <div className="flex flex-col items-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary text-primary font-black text-xl border-2 border-primary/20">
          {number}
        </div>
        <div className="h-full w-px bg-border my-2"></div>
      </div>
      <div className="pt-2 pb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="text-primary">{icon}</div>
          <h3 className="text-2xl font-bold">{title}</h3>
        </div>
        <p className="text-lg text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
