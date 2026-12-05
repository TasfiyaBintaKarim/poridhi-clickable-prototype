/* Internal access gate + journey/funnel flow components.
   Appended to App.jsx via import so the section stays isolated and reversible. */
import React, { useState } from "react";
import {
  Users, Target, Activity, AlertTriangle, Lock, Megaphone,
  ArrowRight, ArrowLeft, MousePointerClick, FileText, Mail, CreditCard,
  Globe, Search, Sparkles, GraduationCap, BarChart3, Filter, Layers
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Access gate                                                        */
/* ------------------------------------------------------------------ */

export function InternalGate({ required, role, onSwitch, go }) {
  return (
    <div className="page-wrap">
      <div className="internal-gate">
        <div className="gate-icon"><Lock /></div>
        <div className="eyebrow">RESTRICTED AREA</div>
        <h1>Internal team access only</h1>
        <p>
          This workspace contains sales and marketing pipeline data. It is not
          visible to learners, individual subscribers or team members.
        </p>
        <div className="gate-requirement">
          <b>Required access</b>
          <span>{required} team role</span>
        </div>
        <div className="gate-actions">
          <button className="btn" onClick={() => onSwitch("sales")}>
            <Megaphone /> Continue as Sales
          </button>
          <button className="btn secondary" onClick={() => onSwitch("marketing")}>
            <BarChart3 /> Continue as Marketing
          </button>
        </div>
        <button className="text-button" onClick={() => go("home")}>
          <ArrowLeft size={14} /> Back to the public site
        </button>
        <small className="gate-note">
          Current role: <b>{role === "learner" ? "Learner / public" : role}</b>
        </small>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Journey & funnel flow                                              */
/* ------------------------------------------------------------------ */

const JOURNEY_STAGES = [
  {
    key: "awareness",
    title: "Awareness",
    subtitle: "Visitor discovers Poridhi",
    color: "blue",
    icon: Globe,
    channels: ["Blog / SEO", "Social", "Referral", "Events"],
    metrics: { Visitors: "12,800", Reach: "41,200", CTR: "3.4%" },
  },
  {
    key: "interest",
    title: "Interest",
    subtitle: "Evaluates tracks and courses",
    color: "violet",
    icon: MousePointerClick,
    channels: ["Track pages", "Course pages", "Labs catalogue"],
    metrics: { "Catalog views": "5,610", "Signups": "842", "Trials": "410" },
  },
  {
    key: "activation",
    title: "Activation",
    subtitle: "Starts first track or lab",
    color: "amber",
    icon: GraduationCap,
    channels: ["Free labs", "Assessments", "Roadmaps"],
    metrics: { "First lab": "312", "Track starts": "268", "Day 7 active": "151" },
  },
  {
    key: "conversion",
    title: "Conversion",
    subtitle: "Becomes a paid subscriber",
    color: "green",
    icon: CreditCard,
    channels: ["Pricing", "Checkout", "Sales-assisted"],
    metrics: { "Paid": "96", "ARPU": "৳3,100", "Churn 30d": "3.1%" },
  },
  {
    key: "retention",
    title: "Retention",
    subtitle: "Keeps learning and expanding",
    color: "violet",
    icon: Sparkles,
    channels: ["Learning streaks", "Certifications", "Referrals"],
    metrics: { "Active 90d": "74", "Referral %": "18%", "Expansion": "22" },
  },
];

const TRACKING_PIPELINE = [
  { label: "Ad impressions", detail: "Source of first touch" },
  { label: "Session / UTM capture", detail: "Campaign + cohort tags" },
  { label: "Signup event", detail: "Account created" },
  { label: "Activation event", detail: "First module completed" },
  { label: "Trial started", detail: "Lab or sandbox opened" },
  { label: "Checkout started", detail: "Plan selected" },
  { label: "Payment succeeded", detail: "Webhook confirmed" },
  { label: "Subscription active", detail: "Entitlements granted" },
  { label: "Expansion signal", detail: "Upgrade or add-on" },
  { label: "Retention event", detail: "Renewal + streak" },
];

const OWNERS = {
  sales: { label: "Sales team", icon: Users, accent: "blue" },
  marketing: { label: "Marketing team", icon: Megaphone, accent: "violet" },
};

export function JourneyFunnel({ role, go, notify, Metric, Button }) {
  const [activeStage, setActiveStage] = useState("interest");
  const [showPipeline, setShowPipeline] = useState(true);
  const owner = OWNERS[role] || OWNERS.sales;
  const OwnerIcon = owner.icon;
  const stage = JOURNEY_STAGES.find((s) => s.key === activeStage) || JOURNEY_STAGES[0];

  return (
    <div className="admin-layout">
      <aside className="dash-sidebar admin-sidebar">
        <div className="dash-user">
          <div className="user-avatar">{role === "marketing" ? "MK" : "SL"}</div>
          <div>
            <b>{owner.label}</b>
            <small>Internal workspace</small>
          </div>
        </div>
        <div className="sidebar-label">OPERATIONS</div>
        <button className="side-link" onClick={() => go("crm")}>
          <Target /> Sales CRM
        </button>
        <button className="side-link" onClick={() => go("marketing")}>
          <Megaphone /> Marketing
        </button>
        <button className="side-link active">
          <Layers /> Journey & funnel
        </button>
        <div className="sidebar-label">SHARED</div>
        <button className="side-link" onClick={() => notify("Campaign manager selected (demo).")}>
          <Filter /> Campaigns
        </button>
        <button className="side-link" onClick={() => notify("Content CMS selected (demo).")}>
          <FileText /> Content CMS
        </button>
        <button className="side-link" onClick={() => notify("Reports selected (demo).")}>
          <BarChart3 /> Reports
        </button>
      </aside>

      <div className="admin-main">
        <div className="dash-header">
          <div>
            <div className="eyebrow">INTERNAL · {owner.label.toUpperCase()}</div>
            <h1>Customer journey & sales funnel</h1>
            <p>
              End-to-end journey from first awareness to retained subscriber,
              with the tracking events that feed every stage.
            </p>
          </div>
          <div className="dash-head-actions">
            <button
              className={`icon-button ${showPipeline ? "active" : ""}`}
              onClick={() => setShowPipeline((v) => !v)}
              title="Toggle tracking pipeline"
            >
              <Activity />
            </button>
            <button
              className="btn"
              onClick={() => notify("Journey report exported (demo).")}
            >
              Export report
            </button>
          </div>
        </div>

        <div className="metric-grid">
          <Metric icon={Globe} label="Journey entrants" value="12,800" sub="Awareness stage" />
          <Metric icon={Users} label="Activated" value="312" sub="Completed first module" />
          <Metric icon={CreditCard} label="Converted" value="96" sub="Paid subscribers" />
          <Metric icon={Sparkles} label="Retained" value="74" sub="Active at 90 days" />
        </div>

        {/* ---------- Journey flow ---------- */}
        <div className="panel journey-panel">
          <div className="panel-head">
            <div>
              <h3>Journey flow</h3>
              <p>Select a stage to inspect its channels and tracked metrics.</p>
            </div>
            <span className={`owner-chip ${owner.accent}`}>
              <OwnerIcon /> {owner.label}
            </span>
          </div>

          <div className="journey-flow">
            {JOURNEY_STAGES.map((s, i) => {
              const Icon = s.icon;
              const on = s.key === activeStage;
              return (
                <div className="journey-step" key={s.key}>
                  <button
                    className={`journey-node ${s.color} ${on ? "active" : ""}`}
                    onClick={() => setActiveStage(s.key)}
                  >
                    <span className="journey-node-icon"><Icon /></span>
                    <b>{s.title}</b>
                    <small>{s.subtitle}</small>
                  </button>
                  {i < JOURNEY_STAGES.length - 1 && (
                    <div className={`journey-arrow ${on ? "active" : ""}`}>
                      <ArrowRight />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="journey-detail">
            <div className="journey-detail-head">
              <div>
                <div className="eyebrow">STAGE DETAIL</div>
                <h4>{stage.title}</h4>
                <p>{stage.subtitle}</p>
              </div>
              <span className={`stage-tag ${stage.color}`}>{stage.title}</span>
            </div>

            <div className="journey-columns">
              <div>
                <b className="detail-label">Channels</b>
                <div className="channel-list">
                  {stage.channels.map((c) => (
                    <div className="channel-item" key={c}>
                      <Search size={13} /> {c}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <b className="detail-label">Tracked metrics</b>
                <div className="stage-metrics">
                  {Object.entries(stage.metrics).map(([k, v]) => (
                    <div className="stage-metric" key={k}>
                      <span>{k}</span>
                      <b>{v}</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Cross-cutting tracking pipeline ---------- */}
        {showPipeline && (
          <div className="panel journey-panel">
            <div className="panel-head">
              <div>
                <h3>Cross-cutting tracking pipeline</h3>
                <p>
                  Every stage reads from the same event stream, so sales and
                  marketing always reconcile on one source of truth.
                </p>
              </div>
              <span className="owner-chip green">
                <Activity /> Shared events
              </span>
            </div>

            <div className="tracking-rail">
              {TRACKING_PIPELINE.map((t, i) => (
                <div className="tracking-node" key={t.label}>
                  <span className="tracking-dot">{i + 1}</span>
                  <b>{t.label}</b>
                  <small>{t.detail}</small>
                </div>
              ))}
            </div>

            <div className="pipeline-foot">
              <AlertTriangle size={15} />
              <span>
                Events are illustrative placeholders — no analytics pipeline or
                backend ingestion is connected in this prototype.
              </span>
            </div>
          </div>
        )}

        <div className="journey-footer-note">
          <Lock size={14} />
          <span>
            Internal page. Not linked from the public site, learner dashboard or
            team workspace.
          </span>
        </div>
      </div>
    </div>
  );
}
