import { useEffect, useState } from "react";
import { Download, Smartphone } from "lucide-react";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallAppButton({ className = "install-button" }: { className?: string }) {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [instructions, setInstructions] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    function ready(event: Event) {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    }
    function done() { setInstalled(true); setPromptEvent(null); }
    window.addEventListener("beforeinstallprompt", ready);
    window.addEventListener("appinstalled", done);
    setInstalled(window.matchMedia("(display-mode: standalone)").matches);
    return () => {
      window.removeEventListener("beforeinstallprompt", ready);
      window.removeEventListener("appinstalled", done);
    };
  }, []);

  if (installed) return null;

  async function install() {
    if (!promptEvent) { setInstructions((value) => !value); return; }
    await promptEvent.prompt();
    await promptEvent.userChoice;
    setPromptEvent(null);
  }

  return (
    <span className="pwa-install-wrap">
      <button className={className} onClick={install}><Download size={16}/> Enstale App la</button>
      {instructions && <div className="pwa-help" role="status"><Smartphone size={20}/><span>Sou iPhone: Safari → Pataje → Add to Home Screen. Sou Android/Chrome: meni navigatè a → Install app.</span><button aria-label="Fèmen enstriksyon" onClick={() => setInstructions(false)}>×</button></div>}
    </span>
  );
}
