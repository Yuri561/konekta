import { useEffect, useState, type FormEvent } from "react";
import { Eye, EyeOff, LockKeyhole, Mail, UserPlus, X } from "lucide-react";

export type AuthMode = "login" | "register";

interface AuthModalProps {
  mode: AuthMode | null;
  onModeChange: (mode: AuthMode | null) => void;
}

/** Frontend for a future authentication endpoint. No fictitious login success. */
export default function AuthModal({ mode, onModeChange }: AuthModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!mode) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onModeChange(null);
    }
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [mode, onModeChange]);

  if (!mode) return null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Modpas la dwe gen omwen 8 karaktè.");
      return;
    }
    const baseUrl = import.meta.env.VITE_API_URL;
    if (!baseUrl) {
      setError("Enskripsyon ak koneksyon ap aktive lè sèvis kont KONEKTA a pare. Ou kapab deja prepare pwofil biznis ou.");
      return;
    }
    setPending(true);
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const response = await fetch(`${baseUrl.replace(/\/$/, "")}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password, ...(mode === "register" ? { name } : {}) }),
      });
      if (!response.ok) throw new Error("Nou pa t kapab valide demann ou an. Verifye enfòmasyon yo.");
      onModeChange(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Gen yon pwoblèm rezo. Eseye ankò.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="auth-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onModeChange(null);
    }}>
      <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-heading">
        <button className="auth-close" aria-label="Fèmen" onClick={() => onModeChange(null)}><X size={21} /></button>
        <div className="auth-brand">K<span>ONEKTA</span></div>
        <h2 id="auth-heading">{mode === "login" ? "Byenveni ankò!" : "Vin fè pati KONEKTA"}</h2>
        <p>Konekte moun. Devlope biznis. Kreye opòtinite.</p>
        <div className="auth-tabs" role="tablist">
          <button role="tab" aria-selected={mode === "login"} className={mode === "login" ? "selected" : ""} onClick={() => { setError(""); onModeChange("login"); }}>Konekte</button>
          <button role="tab" aria-selected={mode === "register"} className={mode === "register" ? "selected" : ""} onClick={() => { setError(""); onModeChange("register"); }}>Enskri</button>
        </div>
        <form onSubmit={submit}>
          {mode === "register" && <label>Non konplè<input autoComplete="name" required minLength={2} value={name} onChange={(event) => setName(event.target.value)} placeholder="Non ou" /></label>}
          <label>Adrès imèl<div className="auth-input"><Mail size={18}/><input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ou@imel.com" /></div></label>
          <label>Modpas<div className="auth-input"><LockKeyhole size={18}/><input type={visible ? "text" : "password"} required autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Omwen 8 karaktè"/><button type="button" aria-label={visible ? "Kache modpas" : "Montre modpas"} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="auth-submit" disabled={pending} type="submit">{pending ? <span className="auth-spinner"/> : mode === "login" ? <LockKeyhole size={17}/> : <UserPlus size={17}/>} {pending ? "Ap verifye..." : mode === "login" ? "Konekte" : "Kreye kont mwen"}</button>
        </form>
        <p className="auth-note">Nou respekte vi prive ou. Pa pataje modpas ou ak pèsonn.</p>
      </section>
    </div>
  );
}
