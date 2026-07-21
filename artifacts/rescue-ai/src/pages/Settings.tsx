import { useState, useEffect } from "react";
import { User, Phone, Moon, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { toast } = useToast();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("rescueai_theme");
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    } else {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    }

    const savedName = localStorage.getItem("rescueai_contact_name");
    const savedPhone = localStorage.getItem("rescueai_contact_phone");
    if (savedName) setContactName(savedName);
    if (savedPhone) setContactPhone(savedPhone);
  }, []);

  const handleThemeChange = (checked: boolean) => {
    const newTheme = checked ? "dark" : "light";
    setTheme(newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("rescueai_theme", newTheme);
  };

  const handleSaveContact = () => {
    localStorage.setItem("rescueai_contact_name", contactName);
    localStorage.setItem("rescueai_contact_phone", contactPhone);
    toast({ title: "Contacts Saved", description: "Emergency contacts updated successfully." });
  };

  return (
    <div className="max-w-3xl mx-auto py-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">Settings</h1>
        <p className="text-muted-foreground text-lg">Manage your app preferences and emergency contacts.</p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center"><User className="mr-2 h-5 w-5 text-primary" /> App Preferences</h2>
          <Card className="p-0 overflow-hidden border-border shadow-sm">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary rounded-lg"><Moon className="h-5 w-5" /></div>
                <div>
                  <h3 className="font-bold">Dark Mode</h3>
                  <p className="text-sm text-muted-foreground">Easier on the eyes in low-light situations.</p>
                </div>
              </div>
              <Switch checked={theme === "dark"} onCheckedChange={handleThemeChange} />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary rounded-lg"><Globe className="h-5 w-5" /></div>
                <div>
                  <h3 className="font-bold">Language</h3>
                  <p className="text-sm text-muted-foreground">Select your primary language.</p>
                </div>
              </div>
              <Select defaultValue="en">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English (US)</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center"><Phone className="mr-2 h-5 w-5 text-primary" /> Emergency Contact</h2>
          <Card className="p-6 border-border shadow-sm space-y-6">
            <p className="text-sm text-muted-foreground mb-4">This contact will be included in your generated SOS messages if configured.</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="contactName" className="font-bold">Contact Name</Label>
                <Input 
                  id="contactName" 
                  placeholder="e.g. Jane Doe" 
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="h-12 text-base"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactPhone" className="font-bold">Phone Number</Label>
                <Input 
                  id="contactPhone" 
                  placeholder="e.g. +1 555-0123" 
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="h-12 text-base"
                />
              </div>
            </div>
            
            <div className="flex justify-end pt-4">
              <Button onClick={handleSaveContact} className="font-bold h-12 px-8">Save Contact</Button>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
