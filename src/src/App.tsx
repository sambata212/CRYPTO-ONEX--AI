import { useState } from "react";
import {
  Activity,
  BrainCircuit,
  Clock3,
  GraduationCap,
  ShieldCheck,
  LayoutDashboard,
  Menu,
  X,
  ArrowUpRight,
  Cpu,
  Database,
  Zap,
  Info
} from "lucide-react";

type Tab = "Overview" | "AI Brain" | "Time Machine" | "Learn" | "Risk Lab";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "AI Brain", icon: BrainCircuit },
  { name: "Time Machine", icon: Clock3 },
  { name: "Learn", icon: GraduationCap },
  { name: "Risk Lab", icon: ShieldCheck }
] as const;

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const pageInfo: Record<Tab, { title: string; subtitle: string }> = {
    Overview: {
      title: "Market Intelligence",
      subtitle: "Your crypto learning and research command center."
    },
    "AI Brain": {
      title: "AI Brain",
      subtitle: "Explore educational market-pattern analysis."
    },
    "Time Machine": {
      title: "Time Machine",
      subtitle: "Explore historical market scenarios."
    },
    Learn: {
      title: "Learn & Discover",
      subtitle: "Build your understanding of crypto markets."
    },
    "Risk Lab": {
      title: "Risk Lab",
      subtitle: "Understand uncertainty and market risk."
    }
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Cpu size={25} /></div>
          <div>
            <h2>CRYPTONEX<span> AI</span></h2>
            <small>INTELLIGENCE PLATFORM</small>
          </div>
          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${activeTab === item.name ? "active" : ""}`}
                onClick={() => {
                  setActiveTab(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {activeTab === item.name && <span className="active-dot" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-card">
            <div className="system-heading">
              <span className="live-dot" /> SYSTEM STATUS
            </div>
            <p>Interface operational</p>
            <small>Educational demo mode</small>
          </div>
          <p className="version">CRYPTONEX AI · V1.0</p>
        </div>
      </aside>

      {menuOpen && (
        <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />
      )}

      <main className="main-content">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(true)}>
            <Menu size={23} />
          </button>
          <div className="breadcrumb">
            WORKSPACE <span>/</span> {activeTab.toUpperCase()}
          </div>
          <div className="top-status">
            <span className="live-dot" /> DEMO MODE
          </div>
        </header>

        <section className="page-heading">
          <div>
            <div className="eyebrow"><Zap size={14} /> INTELLIGENCE OVERVIEW</div>
            <h1>{pageInfo[activeTab].title}</h1>
            <p>{pageInfo[activeTab].subtitle}</p>
          </div>
          <div className="date-chip">CRYPTO RESEARCH LAB</div>
        </section>

        {activeTab === "Overview" && (
          <>
            <section className="welcome-banner">
              <div className="banner-content">
                <div className="banner-tag">NEXT-GEN MARKET RESEARCH</div>
                <h2>Think Beyond<br /><span>Market Noise.</span></h2>
                <p>
                  Understand market behaviour with AI-inspired educational
                  analysis, historical scenarios and risk awareness.
                </p>
                <button className="primary-button" onClick={() => setActiveTab("AI Brain")}>
                  Explore AI Brain <ArrowUpRight size={17} />
                </button>
              </div>
              <div className="banner-visual">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="brain-circle"><BrainCircuit size={76} /></div>
                <div className="floating-chip chip-one">AI CORE</div>
                <div className="floating-chip chip-two">NEURAL LAB</div>
              </div>
            </section>

            <div className="section-title">
              <h3>Intelligence Modules</h3>
              <span>5 MODULES</span>
            </div>

            <section className="module-grid">
              <ModuleCard
                icon={<BrainCircuit />}
                title="AI Brain"
                description="Explore patterns and understand market behaviour."
                tag="ANALYSIS"
                onClick={() => setActiveTab("AI Brain")}
              />
              <ModuleCard
                icon={<Clock3 />}
                title="Time Machine"
                description="Explore historical market scenarios and events."
                tag="HISTORICAL"
                onClick={() => setActiveTab("Time Machine")}
              />
              <ModuleCard
                icon={<Database />}
                title="Data Intelligence"
                description="Learn how crypto market data is structured."
                tag="DATA"
                onClick={() => setActiveTab("Learn")}
              />
              <ModuleCard
                icon={<ShieldCheck />}
                title="Risk Lab"
                description="Understand volatility, uncertainty and risk."
                tag="EDUCATION"
                onClick={() => setActiveTab("Risk Lab")}
              />
            </section>

            <section className="info-panel">
              <Info size={19} />
              <div>
                <strong>Educational demo environment</strong>
                <p>
                  Dashboard indicators are illustrative placeholders, not live
                  market data or predictions. No buy/sell recommendations or
                  trading execution are provided.
                </p>
              </div>
            </section>
          </>
        )}

        {activeTab === "AI Brain" && (
          <section className="content-card">
            <div className="card-icon"><BrainCircuit size={30} /></div>
            <h2>AI Pattern Research Lab</h2>
            <p>
              Study how artificial intelligence can identify repeating
              structures in historical market data.
            </p>
            <div className="feature-list">
              <p>✦ Historical pattern exploration</p>
              <p>✦ Trend and volatility concepts</p>
              <p>✦ Model uncertainty education</p>
              <p>✦ Explainable analysis concepts</p>
            </div>
            <div className="notice">Demo module — analysis engine is not connected yet.</div>
          </section>
        )}

        {activeTab === "Time Machine" && (
          <section className="content-card">
            <div className="card-icon"><Clock3 size={30} /></div>
            <h2>Historical Scenario Explorer</h2>
            <p>
              Explore how past market events can help explain volatility,
              market cycles and changing conditions.
            </p>
            <div className="feature-list">
              <p>✦ Historical event comparisons</p>
              <p>✦ Market-cycle learning</p>
              <p>✦ Scenario-based research</p>
            </div>
            <div className="notice">Historical dataset connection coming soon.</div>
          </section>
        )}

        {activeTab === "Learn" && (
          <section className="content-card">
            <div className="card-icon"><GraduationCap size={30} /></div>
            <h2>Crypto Knowledge Center</h2>
            <p>Learn the foundations behind digital asset markets.</p>
            <div className="learning-grid">
              <div><strong>01</strong><h3>Blockchain</h3><p>How distributed ledgers work.</p></div>
              <div><strong>02</strong><h3>Market Data</h3><p>Understanding charts and volume.</p></div>
              <div><strong>03</strong><h3>Volatility</h3><p>Why market prices fluctuate.</p></div>
              <div><strong>04</strong><h3>AI Concepts</h3><p>How models analyse information.</p></div>
            </div>
          </section>
        )}

        {activeTab === "Risk Lab" && (
          <section className="content-card">
            <div className="card-icon"><ShieldCheck size={30} /></div>
            <h2>Risk Awareness Lab</h2>
            <p>
              Understand the concepts that make financial markets uncertain.
            </p>
            <div className="risk-row"><span>Market volatility</span><span>Price fluctuation</span></div>
            <div className="risk-row"><span>Liquidity risk</span><span>Trading activity</span></div>
            <div className="risk-row"><span>Model uncertainty</span><span>Prediction limitations</span></div>
            <div className="notice">Learning tool only. No personalised financial advice.</div>
          </section>
        )}

        <footer>
          <span>© 2026 CRYPTONEX AI</span>
          <span>BUILT FOR MARKET UNDERSTANDING</span>
        </footer>
      </main>
    </div>
  );
}

function ModuleCard({
  icon,
  title,
  description,
  tag,
  onClick
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
  onClick: () => void;
}) {
  return (
    <button className="module-card" onClick={onClick}>
      <div className="module-top">
        <div className="module-icon">{icon}</div>
        <ArrowUpRight size={18} className="module-arrow" />
      </div>
      <span className="module-tag">{tag}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </button>
  );
}

export default App;
