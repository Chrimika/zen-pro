"use client";
import { useState, useEffect, useRef } from "react";

const COLORS = {
  blue: "#185FA5", blueLight: "#E6F1FB", blueMid: "#378ADD",
  teal: "#0F6E56", tealLight: "#E1F5EE", tealMid: "#1D9E75",
  amber: "#854F0B", amberLight: "#FAEEDA", amberMid: "#EF9F27",
  red: "#A32D2D", redLight: "#FCEBEB", redMid: "#E24B4A",
  green: "#3B6D11", greenLight: "#EAF3DE", greenMid: "#639922",
  purple: "#534AB7", purpleLight: "#EEEDFE", purpleMid: "#7F77DD",
  gray: "#5F5E5A", grayLight: "#F1EFE8", grayMid: "#888780",
  coral: "#993C1D", coralLight: "#FAECE7", coralMid: "#D85A30",
};

const STATUS_CONFIG = {
  "Idée / Conception": { color: COLORS.gray, bg: COLORS.grayLight },
  "En montage": { color: COLORS.purple, bg: COLORS.purpleLight },
  "Soumis / En attente": { color: COLORS.amber, bg: COLORS.amberLight },
  "Approuvé / Financé": { color: COLORS.blue, bg: COLORS.blueLight },
  "En cours": { color: COLORS.teal, bg: COLORS.tealLight },
  "En pause": { color: COLORS.coral, bg: COLORS.coralLight },
  "Clôturé / Terminé": { color: COLORS.green, bg: COLORS.greenLight },
  "Rejeté / Abandonné": { color: COLORS.red, bg: COLORS.redLight },
};

const ROLES = ["Super-Administrateur", "Administrateur", "Utilisateur avec permissions", "Utilisateur standard"];

const INIT_PROJECTS = [
  { id: 1, title: "Étude de cohorte VIH/SIDA – Districts Nord", acronym: "COVI-N", status: "En cours", theme: "VIH/SIDA", type: "Cohorte", budget: 450000, bailleur: "Fonds Mondial", start: "2025-03-01", end: "2026-12-31", protocol: "PROT-2025-001", ethic: "CE-2025-047", team: [1, 2, 3], resources: [1, 2], offline: true, zone: "Région Nord, Districts A, B, C", description: "Suivi longitudinal de 500 patients sous traitement ARV dans les districts nord.", phases: [{ id: 1, name: "Phase 1 : Collecte", start: "2025-03-01", end: "2025-08-31", status: "Clôturé / Terminé", activities: [{ id: 1, name: "Recrutement participants", type: "terrain", start: "2025-03-01", end: "2025-04-30", responsible: 1, status: "Terminé" }, { id: 2, name: "Enquêtes terrain", type: "terrain", start: "2025-04-01", end: "2025-08-31", responsible: 2, status: "Terminé" }] }, { id: 2, name: "Phase 2 : Analyses labo", start: "2025-06-01", end: "2026-03-31", status: "En cours", activities: [{ id: 3, name: "Traitement échantillons", type: "laboratoire", start: "2025-06-01", end: "2025-12-31", responsible: 3, status: "En cours" }, { id: 4, name: "Analyses biologiques", type: "laboratoire", start: "2025-09-01", end: "2026-03-31", responsible: 3, status: "Planifiée" }] }, { id: 3, name: "Phase 3 : Rédaction", start: "2026-04-01", end: "2026-12-31", status: "Planifiée", activities: [{ id: 5, name: "Analyse statistique", type: "données", start: "2026-04-01", end: "2026-07-31", responsible: 2, status: "Planifiée" }, { id: 6, name: "Rapport final", type: "rédaction", start: "2026-08-01", end: "2026-12-31", responsible: 1, status: "Planifiée" }] }] },
  { id: 2, title: "Essai clinique paludisme – Zones rurales", acronym: "MALRUR", status: "Approuvé / Financé", theme: "Paludisme", type: "Essai clinique", budget: 820000, bailleur: "Wellcome Trust", start: "2026-01-15", end: "2027-06-30", protocol: "PROT-2025-089", ethic: "CE-2025-112", team: [1, 4, 5], resources: [1, 3], offline: true, zone: "Zones rurales – Régions Sud et Est", description: "Test d'efficacité d'un nouveau traitement antipaludéen chez les enfants de 2-10 ans.", phases: [{ id: 4, name: "Phase 1 : Préparation", start: "2026-01-15", end: "2026-04-30", status: "En cours", activities: [{ id: 7, name: "Formation équipes", type: "admin", start: "2026-01-15", end: "2026-02-28", responsible: 1, status: "En cours" }, { id: 8, name: "Installation sites", type: "terrain", start: "2026-02-01", end: "2026-04-30", responsible: 4, status: "Planifiée" }] }] },
  { id: 3, title: "Surveillance épidémiologique tuberculose", acronym: "EPISURV-TB", status: "En montage", theme: "Tuberculose", type: "Étude transversale", budget: 210000, bailleur: "Union Européenne", start: null, end: null, protocol: "PROT-2026-003", ethic: null, team: [2, 5], resources: [], offline: false, zone: "Niveau national", description: "Évaluation de la prévalence de la tuberculose résistante aux antibiotiques.", phases: [] },
  { id: 4, title: "Enquête nutritionnelle enfants 0-5 ans", acronym: "NUTRI-05", status: "Clôturé / Terminé", theme: "Nutrition", type: "Étude transversale", budget: 95000, bailleur: "UNICEF", start: "2024-01-01", end: "2024-12-31", protocol: "PROT-2024-017", ethic: "CE-2024-031", team: [3, 4], resources: [2], offline: false, zone: "Régions Ouest et Centre", description: "Évaluation de l'état nutritionnel des enfants de moins de 5 ans.", phases: [] },
];

const INIT_PERSONNEL = [
  { id: 1, name: "Dr. Aminata Koné", role: "Coordinatrice Scientifique", specialty: "Épidémiologie", contract: "CDI", affectations: [{ project: 1, pct: 40, role: "Responsable principal" }, { project: 2, pct: 30, role: "Co-investigateur" }], cv: true, available: true },
  { id: 2, name: "M. Ibrahima Diallo", role: "Biostatisticien", specialty: "Biostatistiques", contract: "CDD", affectations: [{ project: 1, pct: 60, role: "Analyste" }, { project: 3, pct: 20, role: "Consultant" }], cv: true, available: true },
  { id: 3, name: "Mme. Fatou Sarr", role: "Biologiste", specialty: "Biologie moléculaire", contract: "CDI", affectations: [{ project: 1, pct: 80, role: "Responsable labo" }, { project: 4, pct: 20, role: "Analyste" }], cv: false, available: true },
  { id: 4, name: "Dr. Oumar Traoré", role: "Médecin chercheur", specialty: "Paludologie", contract: "CDI", affectations: [{ project: 2, pct: 70, role: "Investigateur principal" }, { project: 4, pct: 30, role: "Co-investigateur" }], cv: true, available: true },
  { id: 5, name: "Mme. Mariama Bah", role: "Data Manager", specialty: "Gestion des données", contract: "CDD", affectations: [{ project: 2, pct: 50, role: "Gestionnaire données" }, { project: 3, pct: 30, role: "Data manager" }], cv: true, available: false },
];

const INIT_RESOURCES = [
  { id: 1, name: "Pick-up 4x4 Toyota", category: "Véhicules", ref: "VEH-001", state: "bon état", location: "Garage central", exclusive: true, projects: [1, 2], maintenance: [] },
  { id: 2, name: "Microscope Olympus CX43", category: "Équipements de laboratoire", ref: "LAB-012", state: "bon état", location: "Labo parasitologie", exclusive: false, projects: [1, 4], maintenance: [] },
  { id: 3, name: "Thermocycleur PCR Applied", category: "Équipements de laboratoire", ref: "LAB-007", state: "en maintenance", location: "Labo biologie moléculaire", exclusive: false, projects: [2], maintenance: [{ date: "2026-03-15", note: "Calibration annuelle" }] },
  { id: 4, name: "Salle de réunion A", category: "Espaces administratifs", ref: "SAL-001", state: "bon état", location: "Bâtiment principal", exclusive: false, projects: [], maintenance: [] },
];

const CURRENT_USER = { id: 0, name: "Dr. Aminata Koné", role: "Super-Administrateur" };

const ACT_COLORS = { terrain: COLORS.teal, laboratoire: COLORS.blue, données: COLORS.purple, admin: COLORS.gray, rédaction: COLORS.amber };

function Badge({ status }: { status: string }) {
  const cfg = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] || { color: COLORS.gray, bg: COLORS.grayLight };
  return <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 99, background: cfg.bg, color: cfg.color, whiteSpace: "nowrap" }}>{status}</span>;
}

function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const initials = name.split(" ").filter((w: string) => w.match(/[A-ZÀ-Ú]/)).slice(0, 2).map((w: string) => w[0]).join("");
  const colors = [COLORS.blue, COLORS.teal, COLORS.purple, COLORS.coral, COLORS.amber];
  const c = colors[name.charCodeAt(0) % colors.length];
  return <div style={{ width: size, height: size, borderRadius: "50%", background: c + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.36, fontWeight: 500, color: c, flexShrink: 0 }}>{initials}</div>;
}

function OccupationBar({ pct }: { pct: number }) {
  const over = pct > 100;
  return <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{ flex: 1, height: 6, background: "var(--color-border-tertiary)", borderRadius: 3, overflow: "hidden" }}>
      <div style={{ width: `${Math.min(pct, 100)}%`, height: "100%", background: over ? COLORS.red : pct > 80 ? COLORS.amber : COLORS.teal, borderRadius: 3 }} />
    </div>
    <span style={{ fontSize: 12, fontWeight: 500, color: over ? COLORS.red : "var(--color-text-secondary)", minWidth: 36 }}>{pct}%</span>
  </div>;
}

function GanttChart({ project }: { project: any }) {
  const phases = project.phases || [];
  if (!phases.length) return <p style={{ color: "var(--color-text-secondary)", fontSize: 14 }}>Aucune phase planifiée pour ce projet.</p>;

  const allDates = phases.flatMap((p: any) => [p.start, p.end].filter(Boolean));
  const minDate = new Date(Math.min(...allDates.map((d: any) => new Date(d).getTime())));
  const maxDate = new Date(Math.max(...allDates.map((d: any) => new Date(d).getTime())));
  const totalDays = (maxDate.getTime() - minDate.getTime()) / 86400000 || 1;

  const pct = (d: string) => ((new Date(d).getTime() - minDate.getTime()) / 86400000 / totalDays) * 100;
  const width = (s: string, e: string) => Math.max(1, ((new Date(e).getTime() - new Date(s).getTime()) / 86400000 / totalDays) * 100);

  const months = [];
  let cur = new Date(minDate.getFullYear(), minDate.getMonth(), 1);
  while (cur <= maxDate) {
    months.push({ label: cur.toLocaleDateString("fr-FR", { month: "short", year: "2-digit" }), pct: pct(cur.toISOString().slice(0, 10)) });
    cur = new Date(cur.getFullYear(), cur.getMonth() + 1, 1);
  }

  return <div style={{ overflowX: "auto" }}>
    <div style={{ minWidth: 600 }}>
      <div style={{ display: "flex", borderBottom: "0.5px solid var(--color-border-tertiary)", paddingBottom: 8, marginBottom: 16, position: "relative", height: 20 }}>
        <div style={{ width: 180, flexShrink: 0 }} />
        <div style={{ flex: 1, position: "relative" }}>
          {months.map((m, i) => <span key={i} style={{ position: "absolute", left: m.pct + "%", fontSize: 11, color: "var(--color-text-secondary)", transform: "translateX(-50%)" }}>{m.label}</span>)}
        </div>
      </div>
      {phases.map((phase: any) => <div key={phase.id} style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <div style={{ width: 180, flexShrink: 0 }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{phase.name}</span>
            <div style={{ marginTop: 2 }}><Badge status={phase.status} /></div>
          </div>
          <div style={{ flex: 1, position: "relative", height: 22 }}>
            {phase.start && phase.end && <div style={{ position: "absolute", left: pct(phase.start) + "%", width: width(phase.start, phase.end) + "%", height: 22, background: COLORS.blueLight, border: `1.5px solid ${COLORS.blue}`, borderRadius: 4, display: "flex", alignItems: "center", paddingLeft: 6 }}>
              <span style={{ fontSize: 11, color: COLORS.blue, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden" }}>{phase.name.split(":")[0]}</span>
            </div>}
          </div>
        </div>
        {phase.activities?.map((act: any) => <div key={act.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, paddingLeft: 12 }}>
          <div style={{ width: 168, flexShrink: 0 }}>
            <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{act.name}</span>
          </div>
          <div style={{ flex: 1, position: "relative", height: 16 }}>
            {act.start && act.end && <div title={`${act.start} → ${act.end}`} style={{ position: "absolute", left: pct(act.start) + "%", width: width(act.start, act.end) + "%", height: 16, background: ((ACT_COLORS as Record<string, string>)[act.type] || COLORS.gray) + "33", border: `1px solid ${(ACT_COLORS as Record<string, string>)[act.type] || COLORS.gray}`, borderRadius: 3 }} />}
          </div>
        </div>)}
      </div>)}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
        {Object.entries(ACT_COLORS).map(([k, v]) => <div key={k} style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, background: v + "44", border: `1px solid ${v}` }} />
          <span style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{k}</span>
        </div>)}
      </div>
    </div>
  </div>;
}

function AIAssistant({ context, onClose }: { context: string; onClose: () => void }) {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);
    try {
      const systemPrompt = `Tu es l'assistant IA intégré à ZenPro, une application de gestion de projets de recherche en santé. Tu aides les utilisateurs à analyser leurs projets, rédiger des résumés, identifier des risques, suggérer des planifications et répondre à des questions sur la gestion de la recherche scientifique. Réponds toujours en français, de manière concise et professionnelle.

Contexte actuel de l'utilisateur :
${context}`;

      const history = [...messages, { role: "user", content: userMsg }].map(m => ({ role: m.role, content: m.content }));

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system: systemPrompt, messages: history })
      });
      const data = await res.json();
      const reply = data.content?.find((b: any) => b.type === "text")?.text || "Désolé, je n'ai pas pu générer une réponse.";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Erreur de connexion à l'assistant IA." }]);
    }
    setLoading(false);
  };

  return <div style={{ position: "fixed", bottom: 24, right: 24, width: 360, background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-secondary)", borderRadius: 16, boxShadow: "0 4px 24px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", zIndex: 1000, maxHeight: 480 }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: COLORS.purpleLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 14 }}>✦</span>
        </div>
        <span style={{ fontWeight: 500, fontSize: 14 }}>Assistant ZenPro IA</span>
      </div>
      <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "var(--color-text-secondary)" }}>×</button>
    </div>
    <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10, minHeight: 200, maxHeight: 300 }}>
      {messages.length === 0 && <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0 }}>Bonjour ! Je peux vous aider à analyser vos projets, identifier des risques, rédiger des résumés ou répondre à vos questions sur la recherche en santé.</p>}
      {messages.map((m, i) => <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
        <div style={{ maxWidth: "85%", padding: "8px 12px", borderRadius: m.role === "user" ? "12px 12px 4px 12px" : "12px 12px 12px 4px", background: m.role === "user" ? COLORS.blue : "var(--color-background-secondary)", color: m.role === "user" ? "#fff" : "var(--color-text-primary)", fontSize: 13, lineHeight: 1.5 }}>
          {m.content}
        </div>
      </div>)}
      {loading && <div style={{ display: "flex", gap: 4, padding: "8px 12px" }}>
        {[0, 1, 2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.blue, animation: `bounce 0.8s ${i * 0.2}s infinite` }} />)}
      </div>}
      <div ref={bottomRef} />
    </div>
    <div style={{ padding: 12, borderTop: "0.5px solid var(--color-border-tertiary)", display: "flex", gap: 8 }}>
      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Posez votre question..." style={{ flex: 1, fontSize: 13, padding: "8px 12px" }} />
      <button onClick={send} style={{ padding: "8px 14px", fontSize: 13, background: COLORS.blue, color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>↗</button>
    </div>
  </div>;
}

export default function ZenPro() {
  const [view, setView] = useState("dashboard");
  const [projects, setProjects] = useState(INIT_PROJECTS);
  const [personnel, setPersonnel] = useState(INIT_PERSONNEL);
  const [resources, setResources] = useState(INIT_RESOURCES);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [selectedPerson, setSelectedPerson] = useState<any>(null);
  const [selectedResource, setSelectedResource] = useState<any>(null);
  const [projectTab, setProjectTab] = useState("general");
  const [online, setOnline] = useState(true);
  const [pendingSync, setPendingSync] = useState(2);
  const [lastSync, setLastSync] = useState("aujourd'hui à 14h32");
  const [showAI, setShowAI] = useState(false);
  const [filterStatus, setFilterStatus] = useState("Tous");
  const [filterTheme, setFilterTheme] = useState("Tous");
  const [searchPersonnel, setSearchPersonnel] = useState("");
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProject, setNewProject] = useState({ title: "", acronym: "", theme: "", type: "", status: "En montage", budget: "", bailleur: "", description: "" });

  const isAdmin = CURRENT_USER.role === "Super-Administrateur" || CURRENT_USER.role === "Administrateur";
  const canEdit = isAdmin || CURRENT_USER.role === "Utilisateur avec permissions";

  const totalOccupation = (p: { affectations: { pct: number }[] }) => p.affectations.reduce((s, a) => s + a.pct, 0);

  const statuses = ["Tous", ...Object.keys(STATUS_CONFIG)];
  const themes = ["Tous", ...new Set(projects.map(p => p.theme))];

  const filteredProjects = projects.filter(p =>
    (filterStatus === "Tous" || p.status === filterStatus) &&
    (filterTheme === "Tous" || p.theme === filterTheme)
  );

  const activeProjects = projects.filter(p => p.status === "En cours").length;
  const totalBudget = projects.filter(p => ["En cours", "Approuvé / Financé"].includes(p.status)).reduce((s, p) => s + (p.budget || 0), 0);
  const offlineProjects = projects.filter(p => p.offline).length;
  const overloaded = personnel.filter(p => totalOccupation(p) > 100).length;

  const handleSync = () => { setOnline(true); setPendingSync(0); setLastSync("aujourd'hui à " + new Date().getHours() + "h" + String(new Date().getMinutes()).padStart(2, "0")); };

  const handleAddProject = () => {
    if (!newProject.title || !newProject.acronym) return;
    const p = { ...newProject, id: Date.now(), budget: Number(newProject.budget) || 0, team: [], resources: [], offline: false, phases: [], start: null, end: null, protocol: "", ethic: null, zone: "" };
    setProjects(prev => [...prev, p]);
    setShowNewProject(false);
    setNewProject({ title: "", acronym: "", theme: "", type: "", status: "En montage", budget: "", bailleur: "", description: "" });
  };

  const getAIContext = () => {
    if (selectedProject) return `Vue actuelle : Fiche projet "${selectedProject.title}" (${selectedProject.acronym}). Statut: ${selectedProject.status}. Budget: ${selectedProject.budget?.toLocaleString("fr-FR")} FCFA. Bailleur: ${selectedProject.bailleur}. Équipe: ${selectedProject.team.map((id: any) => personnel.find(p => p.id === id)?.name).join(", ")}.`;
    if (selectedPerson) return `Vue actuelle : Fiche personnel de ${selectedPerson.name}. Rôle: ${selectedPerson.role}. Occupation totale: ${totalOccupation(selectedPerson)}%.`;
    return `Vue actuelle : Tableau de bord ZenPro. ${activeProjects} projets actifs. Budget total actif: ${totalBudget.toLocaleString("fr-FR")} FCFA. ${personnel.length} membres du personnel. ${overloaded} personnes en surcharge.`;
  };

  const navItems = [
    { id: "dashboard", label: "Tableau de bord", icon: "▦" },
    { id: "projects", label: "Projets", icon: "◈" },
    { id: "personnel", label: "Personnel", icon: "◉" },
    { id: "resources", label: "Ressources", icon: "◆" },
    { id: "admin", label: "Administration", icon: "⚙" },
  ];

  const styles = {
    app: { display: "flex", height: "100vh", overflow: "hidden", fontFamily: "var(--font-sans)", background: "var(--color-background-tertiary)" },
    sidebar: { width: 220, background: "var(--color-background-primary)", borderRight: "0.5px solid var(--color-border-tertiary)", display: "flex", flexDirection: "column" as const, flexShrink: 0 },
    main: { flex: 1, overflowY: "auto" as const, display: "flex", flexDirection: "column" as const },
    header: { background: "var(--color-background-primary)", borderBottom: "0.5px solid var(--color-border-tertiary)", padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 },
    content: { padding: 24, flex: 1 },
    card: { background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "16px 20px", marginBottom: 16 },
    statCard: { background: "var(--color-background-secondary)", borderRadius: 8, padding: "12px 16px", flex: 1 },
    navItem: (active: boolean) => ({ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", borderRadius: 8, margin: "2px 8px", background: active ? COLORS.blueLight : "transparent", color: active ? COLORS.blue : "var(--color-text-secondary)", fontSize: 14, fontWeight: active ? 500 : 400, transition: "all 0.15s" }),
    tab: (active: boolean) => ({ padding: "8px 16px", fontSize: 13, fontWeight: active ? 500 : 400, color: active ? COLORS.blue : "var(--color-text-secondary)", borderBottom: active ? `2px solid ${COLORS.blue}` : "2px solid transparent", cursor: "pointer", background: "none", border: "none" }),
    btn: { padding: "8px 16px", fontSize: 13, background: COLORS.blue, color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 500 },
    btnSecondary: { padding: "8px 16px", fontSize: 13, background: "var(--color-background-secondary)", color: "var(--color-text-primary)", border: "0.5px solid var(--color-border-secondary)", borderRadius: 8, cursor: "pointer" },
    input: { padding: "8px 12px", fontSize: 13, borderRadius: 8, border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-primary)", color: "var(--color-text-primary)", width: "100%" },
    label: { fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 4, display: "block" },
    grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
    grid4: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 },
  };

  const renderDashboard = () => <div>
    <div style={styles.grid4}>
      {[
        { label: "Projets actifs", value: activeProjects, color: COLORS.teal },
        { label: "Budget total actif", value: (totalBudget / 1000).toFixed(0) + "k FCFA", color: COLORS.blue },
        { label: "Personnel", value: personnel.length + " membres", color: COLORS.purple },
        { label: "Surcharges", value: overloaded, color: overloaded > 0 ? COLORS.red : COLORS.green },
      ].map((s, i) => <div key={i} style={styles.statCard}>
        <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "0 0 4px" }}>{s.label}</p>
        <p style={{ fontSize: 22, fontWeight: 500, color: s.color, margin: 0 }}>{s.value}</p>
      </div>)}
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 16 }}>
      <div style={styles.card}>
        <h3 style={{ fontSize: 14, fontWeight: 500, margin: "0 0 16px" }}>Projets par statut</h3>
        {Object.entries(STATUS_CONFIG).map(([status, cfg]) => {
          const count = projects.filter(p => p.status === status).length;
          return count > 0 ? <div key={status} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: cfg.color, flexShrink: 0 }} />
            <span style={{ fontSize: 13, flex: 1, color: "var(--color-text-primary)" }}>{status}</span>
            <div style={{ width: 80, height: 6, background: "var(--color-border-tertiary)", borderRadius: 3, overflow: "hidden" }}>
              <div style={{ width: `${(count / projects.length) * 100}%`, height: "100%", background: cfg.color, borderRadius: 3 }} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 500, minWidth: 20, textAlign: "right" }}>{count}</span>
          </div> : null;
        })}
      </div>

      <div style={styles.card}>
        <h3 style={{ fontSize: 14, fontWeight: 500, margin: "0 0 16px" }}>Occupation du personnel</h3>
        {personnel.map(p => {
          const occ = totalOccupation(p);
          return <div key={p.id} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 13 }}>{p.name.split(" ").slice(-1)[0]}, {p.name.split(" ")[0]}</span>
              {!p.available && <span style={{ fontSize: 11, background: COLORS.coralLight, color: COLORS.coral, padding: "1px 6px", borderRadius: 99 }}>Indisponible</span>}
            </div>
            <OccupationBar pct={occ} />
          </div>;
        })}
      </div>
    </div>

    <div style={styles.card}>
      <h3 style={{ fontSize: 14, fontWeight: 500, margin: "0 0 16px" }}>Projets récents</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
            {["Acronyme", "Titre", "Thématique", "Bailleur", "Statut", "Hors ligne"].map(h => <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, fontSize: 12, color: "var(--color-text-secondary)" }}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {projects.slice(0, 4).map(p => <tr key={p.id} onClick={() => { setSelectedProject(p); setView("projects"); setProjectTab("general"); }} style={{ borderBottom: "0.5px solid var(--color-border-tertiary)", cursor: "pointer" }}>
            <td style={{ padding: "10px 10px" }}><span style={{ fontWeight: 500, color: COLORS.blue }}>{p.acronym}</span></td>
            <td style={{ padding: "10px 10px" }}>{p.title}</td>
            <td style={{ padding: "10px 10px", color: "var(--color-text-secondary)" }}>{p.theme}</td>
            <td style={{ padding: "10px 10px", color: "var(--color-text-secondary)" }}>{p.bailleur}</td>
            <td style={{ padding: "10px 10px" }}><Badge status={p.status} /></td>
            <td style={{ padding: "10px 10px", textAlign: "center" }}>{p.offline ? "✓" : ""}</td>
          </tr>)}
        </tbody>
      </table>
    </div>
  </div>;

  const renderProjects = () => {
    if (selectedProject) return renderProjectDetail();
    return <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ ...styles.input, width: 180 }}>
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={filterTheme} onChange={e => setFilterTheme(e.target.value)} style={{ ...styles.input, width: 150 }}>
          {themes.map(t => <option key={t}>{t}</option>)}
        </select>
        <div style={{ flex: 1 }} />
        {canEdit && <button style={styles.btn} onClick={() => setShowNewProject(true)}>+ Nouveau projet</button>}
      </div>

      {showNewProject && <div style={{ ...styles.card, border: `1px solid ${COLORS.blue}`, marginBottom: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 500, margin: "0 0 16px" }}>Nouveau projet</h3>
        <div style={styles.grid2}>
          {[["Titre complet *", "title", "text"], ["Acronyme *", "acronym", "text"], ["Thématique", "theme", "text"], ["Type d'étude", "type", "text"], ["Bailleur", "bailleur", "text"], ["Budget (FCFA)", "budget", "number"]].map(([l, k, t]) => <div key={k}>
            <label style={styles.label}>{l}</label>
            <input type={t} style={styles.input} value={newProject[k as keyof typeof newProject]} onChange={e => setNewProject(p => ({ ...p, [k]: e.target.value }))} />
          </div>)}
          <div>
            <label style={styles.label}>Statut initial</label>
            <select style={styles.input} value={newProject.status} onChange={e => setNewProject(p => ({ ...p, status: e.target.value }))}>
              {Object.keys(STATUS_CONFIG).map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label style={styles.label}>Description</label>
            <input style={styles.input} value={newProject.description} onChange={e => setNewProject(p => ({ ...p, description: e.target.value }))} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button style={styles.btn} onClick={handleAddProject}>Créer le projet</button>
          <button style={styles.btnSecondary} onClick={() => setShowNewProject(false)}>Annuler</button>
        </div>
      </div>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {filteredProjects.map(p => <div key={p.id} onClick={() => { setSelectedProject(p); setProjectTab("general"); }} style={{ ...styles.card, cursor: "pointer", margin: 0, transition: "all 0.15s" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <span style={{ fontWeight: 500, color: COLORS.blue, fontSize: 15 }}>{p.acronym}</span>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              {p.offline && <span title="Disponible hors ligne" style={{ fontSize: 11, background: COLORS.tealLight, color: COLORS.teal, padding: "1px 6px", borderRadius: 99 }}>hors ligne</span>}
              <Badge status={p.status} />
            </div>
          </div>
          <p style={{ fontSize: 13, margin: "0 0 8px", color: "var(--color-text-primary)", fontWeight: 400 }}>{p.title}</p>
          <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "0 0 12px" }}>{p.theme} · {p.bailleur}</p>
          {p.budget > 0 && <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0 }}>{p.budget.toLocaleString("fr-FR")} FCFA</p>}
          {p.team.length > 0 && <div style={{ display: "flex", gap: 4, marginTop: 10 }}>
            {p.team.slice(0, 3).map(id => { const per = personnel.find(x => x.id === id); return per ? <Avatar key={id} name={per.name} size={26} /> : null; })}
            {p.team.length > 3 && <div style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--color-background-secondary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "var(--color-text-secondary)" }}>+{p.team.length - 3}</div>}
          </div>}
        </div>)}
      </div>
    </div>;
  };

  const renderProjectDetail = () => {
    const p = selectedProject;
    const tabs = ["general", "financement", "équipe", "ressources", "gantt", "journal"];
    return <div>
      <button onClick={() => setSelectedProject(null)} style={{ ...styles.btnSecondary, marginBottom: 16, fontSize: 13 }}>← Retour aux projets</button>
      <div style={styles.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <span style={{ fontSize: 22, fontWeight: 500, color: COLORS.blue }}>{p.acronym}</span>
              <Badge status={p.status} />
              {p.offline && <span style={{ fontSize: 11, background: COLORS.tealLight, color: COLORS.teal, padding: "2px 8px", borderRadius: 99 }}>● disponible hors ligne</span>}
            </div>
            <p style={{ fontSize: 15, color: "var(--color-text-primary)", margin: 0 }}>{p.title}</p>
          </div>
          {canEdit && <div style={{ display: "flex", gap: 8 }}>
            {!p.offline && <button style={styles.btnSecondary} onClick={() => setProjects(prev => prev.map(x => x.id === p.id ? { ...x, offline: true } : x))} title="Télécharger pour usage hors ligne">↓ hors ligne</button>}
            <button style={styles.btn} onClick={() => setShowAI(true)}>✦ Analyser avec IA</button>
          </div>}
        </div>

        <div style={{ display: "flex", gap: 0, borderBottom: "0.5px solid var(--color-border-tertiary)", marginBottom: 20, overflowX: "auto" }}>
          {tabs.map(t => <button key={t} onClick={() => setProjectTab(t)} style={styles.tab(projectTab === t)}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>)}
        </div>

        {projectTab === "general" && <div>
          <p style={{ fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>{p.description}</p>
          <div style={styles.grid2}>
            {[["Thématique", p.theme], ["Type d'étude", p.type], ["Zone géographique", p.zone], ["N° protocole", p.protocol], ["Approbation éthique", p.ethic || "En attente"], ["Statut", p.status]].map(([l, v]) => v ? <div key={l}>
              <label style={styles.label}>{l}</label>
              <p style={{ margin: 0, fontSize: 14 }}>{v}</p>
            </div> : null)}
          </div>
        </div>}

        {projectTab === "financement" && <div>
          <div style={styles.grid2}>
            {[["Bailleur de fonds", p.bailleur], ["Budget total", p.budget ? p.budget.toLocaleString("fr-FR") + " FCFA" : "—"], ["Date de début", p.start || "Non définie"], ["Date de fin prévue", p.end || "Non définie"]].map(([l, v]) => <div key={l}>
              <label style={styles.label}>{l}</label>
              <p style={{ margin: 0, fontSize: 14, fontWeight: l === "Budget total" ? 500 : 400 }}>{v || "—"}</p>
            </div>)}
          </div>
        </div>}

        {projectTab === "équipe" && <div>
          {p.team.map((id: any) => {
            const per = personnel.find(x => x.id === id);
            if (!per) return null;
            const aff = per.affectations.find(a => a.project === p.id);
            return <div key={id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
              <Avatar name={per.name} />
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 500, fontSize: 14 }}>{per.name}</p>
                <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>{per.role} · {aff?.role}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 500 }}>{aff?.pct}%</p>
                <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-secondary)" }}>du temps</p>
              </div>
            </div>;
          })}
          {p.team.length === 0 && <p style={{ color: "var(--color-text-secondary)", fontSize: 14 }}>Aucun membre affecté.</p>}
        </div>}

        {projectTab === "ressources" && <div>
          {p.resources.map((id: any) => {
            const r = resources.find(x => x.id === id);
            if (!r) return null;
            const stateCfg = r.state === "bon état" ? { color: COLORS.green, bg: COLORS.greenLight } : r.state === "en maintenance" ? { color: COLORS.amber, bg: COLORS.amberLight } : { color: COLORS.red, bg: COLORS.redLight };
            return <div key={id} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "0.5px solid var(--color-border-tertiary)", alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 500, fontSize: 14 }}>{r.name}</p>
                <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>{r.category} · {r.ref}</p>
              </div>
              <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 99, background: stateCfg.bg, color: stateCfg.color }}>{r.state}</span>
            </div>;
          })}
          {p.resources.length === 0 && <p style={{ color: "var(--color-text-secondary)", fontSize: 14 }}>Aucune ressource affectée.</p>}
        </div>}

        {projectTab === "gantt" && <GanttChart project={p} />}

        {projectTab === "journal" && <div>
          <div style={{ borderLeft: `2px solid ${COLORS.blue}`, paddingLeft: 16 }}>
            {[{ date: "2026-03-28", author: "Dr. Aminata Koné", text: "Réunion de suivi mensuel tenue. Avancement conforme au planning. Prochaine étape : finalisation des analyses biologiques." }, { date: "2026-02-15", author: "Mme. Fatou Sarr", text: "Réception des 200 derniers échantillons du district C. Début du traitement prévu semaine prochaine." }, { date: "2026-01-10", author: "Dr. Aminata Koné", text: "Rapport semestriel soumis au bailleur. En attente du retour de leur part." }].map((e, i) => <div key={i} style={{ marginBottom: 20 }}>
              <p style={{ margin: "0 0 4px", fontSize: 12, color: "var(--color-text-secondary)" }}>{e.date} · {e.author}</p>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>{e.text}</p>
            </div>)}
          </div>
          <button style={styles.btnSecondary} onClick={() => setShowAI(true)}>+ Ajouter une entrée avec IA ✦</button>
        </div>}
      </div>
    </div>;
  };

  const renderPersonnel = () => {
    if (selectedPerson) {
      const p = selectedPerson;
      const occ = totalOccupation(p);
      return <div>
        <button onClick={() => setSelectedPerson(null)} style={{ ...styles.btnSecondary, marginBottom: 16 }}>← Retour au personnel</button>
        <div style={styles.card}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap" }}>
            <Avatar name={p.name} size={56} />
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 500 }}>{p.name}</h2>
              <p style={{ margin: "0 0 4px", color: "var(--color-text-secondary)", fontSize: 14 }}>{p.role} · {p.specialty}</p>
              <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>{p.contract} {!p.available && "· Indisponible"}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ margin: "0 0 4px", fontSize: 12, color: "var(--color-text-secondary)" }}>Occupation totale</p>
              <p style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 500, color: occ > 100 ? COLORS.red : occ > 80 ? COLORS.amber : COLORS.teal }}>{occ}%</p>
              <OccupationBar pct={occ} />
            </div>
          </div>
          <h3 style={{ fontSize: 14, fontWeight: 500, margin: "0 0 12px" }}>Affectations aux projets</h3>
          {p.affectations.map((a: any, i: number) => {
            const proj = projects.find(x => x.id === a.project);
            return proj ? <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "0.5px solid var(--color-border-tertiary)", alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 500, fontSize: 14 }}>{proj.acronym} – {proj.title}</p>
                <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>{a.role}</p>
              </div>
              <Badge status={proj.status} />
              <span style={{ fontWeight: 500, fontSize: 14, minWidth: 40, textAlign: "right" }}>{a.pct}%</span>
            </div> : null;
          })}
          <div style={{ marginTop: 20, padding: 16, background: "var(--color-background-secondary)", borderRadius: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p style={{ margin: "0 0 2px", fontWeight: 500, fontSize: 14 }}>Curriculum Vitae</p>
                <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>{p.cv ? "CV disponible" : "CV non uploadé"}</p>
              </div>
              {p.cv && isAdmin ? <button style={styles.btn}>↓ Télécharger CV</button> : <button style={styles.btnSecondary}>↑ Uploader mon CV</button>}
            </div>
          </div>
        </div>
      </div>;
    }

    const filtered = personnel.filter(p => p.name.toLowerCase().includes(searchPersonnel.toLowerCase()) || p.role.toLowerCase().includes(searchPersonnel.toLowerCase()));

    return <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, alignItems: "center" }}>
        <input placeholder="Rechercher..." value={searchPersonnel} onChange={e => setSearchPersonnel(e.target.value)} style={{ ...styles.input, width: 240 }} />
        <div style={{ flex: 1 }} />
        {isAdmin && <button style={styles.btn}>+ Nouveau membre</button>}
      </div>
      <div style={styles.card}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
              {["Nom", "Fonction", "Spécialité", "Contrat", "Occupation", "Projets", "CV", "Statut"].map(h => <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 500, fontSize: 12, color: "var(--color-text-secondary)" }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => {
              const occ = totalOccupation(p);
              return <tr key={p.id} onClick={() => setSelectedPerson(p)} style={{ borderBottom: "0.5px solid var(--color-border-tertiary)", cursor: "pointer" }}>
                <td style={{ padding: "12px 12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar name={p.name} size={30} />
                    <span style={{ fontWeight: 500 }}>{p.name}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 12px", color: "var(--color-text-secondary)" }}>{p.role}</td>
                <td style={{ padding: "12px 12px", color: "var(--color-text-secondary)" }}>{p.specialty}</td>
                <td style={{ padding: "12px 12px" }}>{p.contract}</td>
                <td style={{ padding: "12px 12px", minWidth: 120 }}><OccupationBar pct={occ} /></td>
                <td style={{ padding: "12px 12px", textAlign: "center" }}>{p.affectations.length}</td>
                <td style={{ padding: "12px 12px" }}>
                  {isAdmin ? (p.cv ? <span style={{ color: COLORS.green, fontSize: 12 }}>✓ Disponible</span> : <span style={{ color: COLORS.red, fontSize: 12 }}>✗ Manquant</span>) : <span style={{ color: "var(--color-text-secondary)", fontSize: 12 }}>—</span>}
                </td>
                <td style={{ padding: "12px 12px" }}>
                  {p.available ? <span style={{ color: COLORS.green, fontSize: 12 }}>Disponible</span> : <span style={{ color: COLORS.amber, fontSize: 12 }}>Indisponible</span>}
                </td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
    </div>;
  };

  const renderResources = () => {
    if (selectedResource) {
      const r = selectedResource;
      return <div>
        <button onClick={() => setSelectedResource(null)} style={{ ...styles.btnSecondary, marginBottom: 16 }}>← Retour aux ressources</button>
        <div style={styles.card}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            <div>
              <h2 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 500 }}>{r.name}</h2>
              <p style={{ margin: 0, color: "var(--color-text-secondary)", fontSize: 14 }}>{r.category} · Réf. {r.ref}</p>
            </div>
            <span style={{ fontSize: 12, padding: "4px 12px", borderRadius: 99, background: r.state === "bon état" ? COLORS.greenLight : r.state === "en maintenance" ? COLORS.amberLight : COLORS.redLight, color: r.state === "bon état" ? COLORS.green : r.state === "en maintenance" ? COLORS.amber : COLORS.red, alignSelf: "flex-start" }}>{r.state}</span>
          </div>
          <div style={styles.grid2}>
            <div><label style={styles.label}>Localisation</label><p style={{ margin: 0, fontSize: 14 }}>{r.location}</p></div>
            <div><label style={styles.label}>Type d'affectation</label><p style={{ margin: 0, fontSize: 14 }}>{r.exclusive ? "Exclusive (1 projet)" : "Partageable"}</p></div>
          </div>
          <h3 style={{ fontSize: 14, fontWeight: 500, margin: "20px 0 12px" }}>Projets actifs</h3>
          {r.projects.map((id: any) => {
            const proj = projects.find(x => x.id === id);
            return proj ? <div key={id} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "0.5px solid var(--color-border-tertiary)", alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 500, fontSize: 14 }}>{proj.acronym}</p>
                <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>{proj.title}</p>
              </div>
              <Badge status={proj.status} />
            </div> : null;
          })}
          {r.projects.length === 0 && <p style={{ color: "var(--color-text-secondary)", fontSize: 14 }}>Aucun projet actif.</p>}
          {r.maintenance.length > 0 && <>
            <h3 style={{ fontSize: 14, fontWeight: 500, margin: "20px 0 12px" }}>Carnet de maintenance</h3>
            {r.maintenance.map((m: any, i: number) => <div key={i} style={{ padding: "8px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
              <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>{m.date}</p>
              <p style={{ margin: 0, fontSize: 13 }}>{m.note}</p>
            </div>)}
          </>}
        </div>
      </div>;
    }

    const cats = ["Tous", ...new Set(resources.map(r => r.category))];
    return <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        {cats.map(c => <button key={c} onClick={() => { }} style={{ ...styles.btnSecondary, fontSize: 12 }}>{c}</button>)}
        <div style={{ flex: 1 }} />
        {canEdit && <button style={styles.btn}>+ Nouvelle ressource</button>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
        {resources.map(r => {
          const stateCfg = r.state === "bon état" ? { color: COLORS.green, bg: COLORS.greenLight } : r.state === "en maintenance" ? { color: COLORS.amber, bg: COLORS.amberLight } : { color: COLORS.red, bg: COLORS.redLight };
          return <div key={r.id} onClick={() => setSelectedResource(r)} style={{ ...styles.card, cursor: "pointer", margin: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{r.category}</span>
              <span style={{ fontSize: 11, padding: "1px 6px", borderRadius: 99, background: stateCfg.bg, color: stateCfg.color }}>{r.state}</span>
            </div>
            <p style={{ margin: "0 0 4px", fontWeight: 500, fontSize: 14 }}>{r.name}</p>
            <p style={{ margin: "0 0 12px", fontSize: 12, color: "var(--color-text-secondary)" }}>Réf. {r.ref} · {r.location}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{r.projects.length} projet(s)</span>
              <span style={{ fontSize: 12, color: r.exclusive ? COLORS.amber : COLORS.teal }}>{r.exclusive ? "Exclusive" : "Partageable"}</span>
            </div>
          </div>;
        })}
      </div>
    </div>;
  };

  const renderAdmin = () => <div>
    <div style={styles.grid2}>
      <div style={styles.card}>
        <h3 style={{ fontSize: 14, fontWeight: 500, margin: "0 0 16px" }}>Gestion des utilisateurs</h3>
        {[
          { name: "Dr. Aminata Koné", role: "Super-Administrateur", active: true },
          { name: "M. Ibrahima Diallo", role: "Administrateur", active: true },
          { name: "Mme. Fatou Sarr", role: "Utilisateur avec permissions", active: true },
          { name: "Dr. Oumar Traoré", role: "Utilisateur standard", active: true },
          { name: "Mme. Mariama Bah", role: "Utilisateur standard", active: false },
        ].map((u, i) => <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
          <Avatar name={u.name} size={32} />
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 500 }}>{u.name}</p>
            <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-secondary)" }}>{u.role}</p>
          </div>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: u.active ? COLORS.teal : COLORS.gray }} />
        </div>)}
        {isAdmin && <button style={{ ...styles.btn, marginTop: 16 }}>+ Créer un compte</button>}
      </div>

      <div style={styles.card}>
        <h3 style={{ fontSize: 14, fontWeight: 500, margin: "0 0 16px" }}>Journal de synchronisation</h3>
        {[
          { date: "2026-04-02 14:32", user: "Dr. Koné", action: "Sync auto – 3 modif. envoyées, 1 reçue", ok: true },
          { date: "2026-04-01 09:15", user: "M. Diallo", action: "Sync auto – 5 modif. envoyées", ok: true },
          { date: "2026-03-30 17:44", user: "Mme. Sarr", action: "Conflit détecté – champ 'statut' projet COVI-N", ok: false },
          { date: "2026-03-30 17:45", user: "Dr. Koné", action: "Conflit résolu manuellement par admin", ok: true },
        ].map((e, i) => <div key={i} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: "0.5px solid var(--color-border-tertiary)", alignItems: "flex-start" }}>
          <span style={{ fontSize: 14, flexShrink: 0 }}>{e.ok ? "✓" : "⚠"}</span>
          <div>
            <p style={{ margin: 0, fontSize: 13 }}>{e.action}</p>
            <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-secondary)" }}>{e.date} · {e.user}</p>
          </div>
        </div>)}
      </div>
    </div>

    <div style={styles.card}>
      <h3 style={{ fontSize: 14, fontWeight: 500, margin: "0 0 16px" }}>Permissions spécifiques</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
            {["Permission", "Description", "Utilisateurs assignés"].map(h => <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontWeight: 500, fontSize: 12, color: "var(--color-text-secondary)" }}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {[
            ["Gestionnaire des véhicules", "Affecter véhicules, maintenance", "M. Diallo"],
            ["Gestionnaire RH", "Affecter personnel aux projets", "Mme. Sarr"],
            ["Responsable de projet", "Modifier projets COVI-N, MALRUR", "Dr. Traoré"],
            ["Gestionnaire des données", "Saisir indicateurs et résultats", "Mme. Bah"],
          ].map(([p, d, u], i) => <tr key={i} style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
            <td style={{ padding: "10px 12px", fontWeight: 500 }}>{p}</td>
            <td style={{ padding: "10px 12px", color: "var(--color-text-secondary)" }}>{d}</td>
            <td style={{ padding: "10px 12px" }}>{u}</td>
          </tr>)}
        </tbody>
      </table>
    </div>
  </div>;

  const pageTitle = {
    dashboard: "Tableau de bord", projects: selectedProject ? selectedProject.acronym : "Projets",
    personnel: selectedPerson ? selectedPerson.name : "Personnel",
    resources: selectedResource ? selectedResource.name : "Ressources", admin: "Administration"
  };

  return <div style={styles.app}>
    <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)} } * { box-sizing: border-box; } button { font-family: var(--font-sans); } input, select, textarea { font-family: var(--font-sans); }`}</style>

    <div style={styles.sidebar}>
      <div style={{ padding: "20px 16px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: COLORS.blue, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Z</span>
          </div>
          <span style={{ fontWeight: 500, fontSize: 16 }}>ZenPro</span>
        </div>
        <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: "4px 0 0" }}>Centre de Recherche en Santé</p>
      </div>

      <nav style={{ flex: 1, padding: "8px 0" }}>
        {navItems.map(item => <div key={item.id} onClick={() => { setView(item.id); setSelectedProject(null); setSelectedPerson(null); setSelectedResource(null); }} style={styles.navItem(view === item.id)}>
          <span style={{ fontSize: 14 }}>{item.icon}</span>
          <span>{item.label}</span>
          {item.id === "projects" && <span style={{ marginLeft: "auto", fontSize: 11, background: COLORS.blueLight, color: COLORS.blue, padding: "1px 7px", borderRadius: 99 }}>{projects.length}</span>}
        </div>)}
      </nav>

      <div style={{ padding: 12, borderTop: "0.5px solid var(--color-border-tertiary)" }}>
        <div style={{ padding: "10px 12px", borderRadius: 8, background: online ? COLORS.tealLight : COLORS.amberLight, marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: online ? COLORS.teal : COLORS.amber }} />
            <span style={{ fontSize: 12, fontWeight: 500, color: online ? COLORS.teal : COLORS.amber }}>{online ? "En ligne" : "Hors ligne"}</span>
          </div>
          {pendingSync > 0 && <p style={{ margin: "0 0 4px", fontSize: 11, color: COLORS.amber }}>{pendingSync} modif. à synchroniser</p>}
          <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-secondary)" }}>Sync : {lastSync}</p>
        </div>
        {pendingSync > 0 && <button onClick={handleSync} style={{ ...styles.btnSecondary, width: "100%", fontSize: 12, marginBottom: 8 }}>↺ Synchroniser</button>}
        <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 0" }}>
          <Avatar name={CURRENT_USER.name} size={28} />
          <div style={{ flex: 1, overflow: "hidden" }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{CURRENT_USER.name}</p>
            <p style={{ margin: 0, fontSize: 10, color: "var(--color-text-secondary)" }}>Super-Admin</p>
          </div>
        </div>
      </div>
    </div>

    <div style={styles.main}>
      <div style={styles.header}>
        <h1 style={{ margin: 0, fontSize: 18, fontWeight: 500 }}>{pageTitle[view as keyof typeof pageTitle]}</h1>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {offlineProjects > 0 && <span style={{ fontSize: 12, background: COLORS.tealLight, color: COLORS.teal, padding: "4px 10px", borderRadius: 99 }}>{offlineProjects} projets hors ligne</span>}
          <button onClick={() => setShowAI(v => !v)} style={{ ...styles.btnSecondary, display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
            <span style={{ color: COLORS.purple }}>✦</span> Assistant IA
          </button>
        </div>
      </div>

      <div style={styles.content}>
        {view === "dashboard" && renderDashboard()}
        {view === "projects" && renderProjects()}
        {view === "personnel" && renderPersonnel()}
        {view === "resources" && renderResources()}
        {view === "admin" && renderAdmin()}
      </div>
    </div>

    {showAI && <AIAssistant context={getAIContext()} onClose={() => setShowAI(false)} />}
  </div>;
}