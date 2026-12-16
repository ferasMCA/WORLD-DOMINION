
import { useState } from "react";
import {
  Globe2,
  Shield,
  Landmark,
  ChartNoAxesCombined,
  Users,
  Handshake,
  Newspaper,
  Settings,
  Play,
  ChevronRight,
  Activity
} from "lucide-react";

type Section =
  | "dashboard"
  | "economy"
  | "military"
  | "diplomacy"
  | "population"
  | "news";

const navigation = [
  { id: "dashboard", label: "الرئاسة", icon: Landmark },
  { id: "economy", label: "الاقتصاد", icon: ChartNoAxesCombined },
  { id: "military", label: "القوات المسلحة", icon: Shield },
  { id: "diplomacy", label: "الدبلوماسية", icon: Handshake },
  { id: "population", label: "السكان", icon: Users },
  { id: "news", label: "الأخبار العالمية", icon: Newspaper }
] as const;

function App() {
  const [section, setSection] = useState<Section>("dashboard");
  const [month, setMonth] = useState(1);
  const [year, setYear] = useState(2026);

  const advanceMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear((current) => current + 1);
    } else {
      setMonth((current) => current + 1);
    }
  };

  const currentSection =
    navigation.find((item) => item.id === section)?.label ?? "الرئاسة";

  return (
    <main className="game-shell">
      <aside className="sidebar">
        <div className="brand">
          <Globe2 size={34} />
          <div>
            <h1>WORLD DOMINION</h1>
            <span>GLOBAL SIMULATION</span>
          </div>
        </div>

        <div className="president-card">
          <div className="president-avatar">👤</div>
          <div>
            <strong>الرئيس</strong>
            <span>القائد الأعلى للدولة</span>
          </div>
        </div>

        <p className="menu-heading">مركز القيادة</p>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={
                  section === item.id ? "nav-item active" : "nav-item"
                }
                onClick={() => setSection(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                <ChevronRight size={15} />
              </button>
            );
          })}
        </nav>

        <button className="settings-button">
          <Settings size={18} />
          الإعدادات
        </button>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div>
            <span className="online-indicator" />
            نظام المحاكاة يعمل
          </div>

          <div className="date-display">
            {month}/{year}
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-section">
            <div>
              <span className="eyebrow">GLOBAL PRESIDENTIAL SYSTEM</span>
              <h2>{currentSection}</h2>
              <p>أنت المسؤول عن مستقبل دولتك ومكانتها في العالم.</p>
            </div>

            <button className="advance-button" onClick={advanceMonth}>
              <Play size={17} />
              الشهر التالي
            </button>
          </div>

          {section === "dashboard" ? (
            <>
              <div className="world-banner">
                <div>
                  <span>WORLD DOMINION</span>
                  <h2>العالم بين يديك</h2>
                  <p>
                    اتخذ القرارات، وأدر مواردك، وابنِ قوة دولتك
                    على الساحة الدولية.
                  </p>
                </div>
                <Globe2 size={100} strokeWidth={0.8} />
              </div>

              <h3 className="section-title">المؤشرات الوطنية</h3>

              <div className="statistics-grid">
                <div className="stat-card">
                  <ChartNoAxesCombined />
                  <span>الناتج المحلي</span>
                  <strong>0 $</strong>
                  <small>بانتظار اختيار الدولة</small>
                </div>

                <div className="stat-card">
                  <Users />
                  <span>عدد السكان</span>
                  <strong>0</strong>
                  <small>بانتظار اختيار الدولة</small>
                </div>

                <div className="stat-card">
                  <Activity />
                  <span>التضخم</span>
                  <strong>0%</strong>
                  <small>بانتظار اختيار الدولة</small>
                </div>

                <div className="stat-card">
                  <Shield />
                  <span>القوة العسكرية</span>
                  <strong>0</strong>
                  <small>بانتظار اختيار الدولة</small>
                </div>
              </div>

              <div className="bottom-grid">
                <div className="information-card">
                  <h3>مركز القرارات</h3>
                  <p>لم يتم اختيار دولة أو بدء المحاكاة بعد.</p>
                </div>

                <div className="information-card">
                  <h3>الأحداث العالمية</h3>
                  <p>ستظهر هنا الأخبار والتطورات الدولية.</p>
                </div>
              </div>
            </>
          ) : (
            <div className="information-card section-placeholder">
              <Globe2 size={42} />
              <h3>{currentSection}</h3>
              <p>
                هذا القسم جاهز لإضافة نظام المحاكاة الخاص به
                في المراحل القادمة.
              </p>
            </div>
          )}

          <footer>
            WORLD DOMINION © 2026 — GLOBAL STRATEGY SIMULATION
          </footer>
        </div>
      </section>
    </main>
  );
}

export default App;
