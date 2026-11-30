import {
  ArrowRight,
  BrainCircuit,
  Check,
  Cloud,
  Code2,
  Database,
  FileImage,
  FileText,
  HardDrive,
  Image,
  Laptop,
  LockKeyhole,
  Network,
  Printer,
  Search,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

function VisualFrame({ kind, label, detail, children }) {
  return (
    <div className={`project-visual visual-${kind}`} aria-hidden="true">
      <div className="visual-grid" />
      <div className="visual-inner">
        <div className="visual-heading">
          <span className="visual-kicker">{label}</span>
          <span className="visual-detail">{detail}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function HandwritingOverview() {
  return (
    <VisualFrame kind="handwriting" label="MODEL EVALUATION" detail="FINAL-YEAR PROJECT">
      <div className="model-options">
        <div className="model-option"><span>Custom CNN</span><span className="model-state">Compared</span></div>
        <div className="model-option"><span>EfficientNetB0</span><span className="model-state">Compared</span></div>
        <div className="model-option selected"><span><Check size={12} />MobileNetV2</span><span className="model-state">Selected</span></div>
      </div>
      <div className="visual-flow" aria-label="Inference flow">
        <div className="flow-node"><FileImage size={16} /><span>Image</span></div>
        <ArrowRight size={14} className="flow-arrow" />
        <div className="flow-node"><Code2 size={16} /><span>FastAPI</span></div>
        <ArrowRight size={14} className="flow-arrow" />
        <div className="flow-node"><BrainCircuit size={16} /><span>Prediction</span></div>
      </div>
      <div className="visual-footline"><span>JSON label + confidence</span><strong>&lt; 3 sec end-to-end</strong></div>
    </VisualFrame>
  );
}

function RecipeOverview() {
  return (
    <VisualFrame kind="recipe" label="APPLICATION OVERVIEW" detail="MERN STACK">
      <div className="feature-grid">
        <div className="feature-tile"><Database size={17} /><span>Recipe CRUD</span></div>
        <div className="feature-tile"><Image size={17} /><span>Image uploads</span></div>
        <div className="feature-tile"><Search size={17} /><span>Search & filter</span></div>
        <div className="feature-tile"><FileText size={17} /><span>PDF reports</span></div>
      </div>
      <div className="stack-path">
        <span>React UI</span><ArrowRight size={13} /><span>Express API</span><ArrowRight size={13} /><span>MongoDB</span>
      </div>
      <div className="visual-footline"><span>REST API · MVC workflow</span><strong>Full-stack application</strong></div>
    </VisualFrame>
  );
}

function ServerOverview() {
  return (
    <VisualFrame kind="server" label="DEPLOYMENT OVERVIEW" detail="BIT64 WEBSITE">
      <div className="server-path">
        <div className="server-node"><Server size={17} /><span>Ubuntu 24.04</span></div>
        <ArrowRight size={14} className="flow-arrow" />
        <div className="server-node"><Workflow size={17} /><span>Nginx</span></div>
        <ArrowRight size={14} className="flow-arrow" />
        <div className="server-node"><Cloud size={17} /><span>Live site</span></div>
      </div>
      <div className="security-strip">
        <span><LockKeyhole size={13} />SSH hardening</span>
        <span><ShieldCheck size={13} />fail2ban</span>
        <span><Check size={13} />Let’s Encrypt SSL</span>
      </div>
      <div className="visual-footline"><span>VPS administration</span><strong>2025 – Present</strong></div>
    </VisualFrame>
  );
}

function SupportOverview() {
  return (
    <VisualFrame kind="support" label="IT OPERATIONS SNAPSHOT" detail="LEVEL 1 SUPPORT">
      <div className="support-grid">
        <div className="support-tile"><Laptop size={17} /><span>Windows PCs</span></div>
        <div className="support-tile"><Printer size={17} /><span>Printers</span></div>
        <div className="support-tile"><Network size={17} /><span>Network & Wi-Fi</span></div>
        <div className="support-tile"><HardDrive size={17} /><span>Oracle Simphony POS</span></div>
      </div>
      <div className="support-flow"><span>Identify issue</span><ArrowRight size={13} /><span>Troubleshoot</span><ArrowRight size={13} /><span>Resolve issue</span></div>
      <div className="visual-footline"><span>Staff & guest support</span><strong>Hotel operations</strong></div>
    </VisualFrame>
  );
}

function GenericOverview() {
  return (
    <VisualFrame kind="dashboard" label="TECHNICAL OVERVIEW" detail="PROJECT WORK">
      <div className="feature-grid">
        <div className="feature-tile"><Code2 size={17} /><span>Application layer</span></div>
        <div className="feature-tile"><Database size={17} /><span>Data layer</span></div>
        <div className="feature-tile"><Workflow size={17} /><span>Workflow</span></div>
        <div className="feature-tile"><ShieldCheck size={17} /><span>Validation</span></div>
      </div>
      <div className="visual-footline"><span>Implementation summary</span><strong>Project overview</strong></div>
    </VisualFrame>
  );
}

export default function ProjectVisual({ kind }) {
  if (kind === 'handwriting') return <HandwritingOverview />;
  if (kind === 'recipe') return <RecipeOverview />;
  if (kind === 'server') return <ServerOverview />;
  if (kind === 'support') return <SupportOverview />;
  return <GenericOverview />;
}
