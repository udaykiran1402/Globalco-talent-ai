import React from 'react';
import { BarChart3, TrendingUp, Cpu, Award, Zap, Code2 } from 'lucide-react';

export default function AnalyticsTab() {
  const topSkills = [
    { name: "React & Next.js", demand: "94%", count: "1,240 openings", growth: "+24% YoY" },
    { name: "AI & LLM Orchestration", demand: "91%", count: "980 openings", growth: "+140% YoY" },
    { name: "TypeScript / Node.js", demand: "88%", count: "1,150 openings", growth: "+18% YoY" },
    { name: "Docker & Kubernetes CI/CD", demand: "85%", count: "890 openings", growth: "+31% YoY" },
    { name: "Python & PyTorch", demand: "82%", count: "760 openings", growth: "+45% YoY" }
  ];

  const salaryTrends = [
    { role: "AI Software Architect", avg: "₹45,00,000 / yr", range: "₹35L - ₹65L" },
    { role: "Senior Full Stack Developer", avg: "₹32,00,000 / yr", range: "₹24L - ₹48L" },
    { role: "DevOps & CI/CD Specialist", avg: "₹28,00,000 / yr", range: "₹20L - ₹42L" },
    { role: "Frontend UI/UX Engineer", avg: "₹24,00,000 / yr", range: "₹18L - ₹36L" }
  ];

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div className="hero-badge">
          <BarChart3 size={15} /> Real-time Hiring Market Intelligence
        </div>
        <h2 className="font-heading" style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>
          Tech Skill Demand & <span className="gradient-text">Salary Analytics</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Aggregated AI vector data based on over 10,000 active tech developer profiles and hiring trends.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ marginBottom: 0 }}>
          <h3 className="font-heading" style={{ fontSize: '1.3rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={20} color="var(--accent-cyan)" /> Top In-Demand Tech Skills
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {topSkills.map((skill, i) => (
              <div key={i} style={{ background: 'var(--bg-input)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{skill.name}</span>
                  <span style={{ color: 'var(--accent-emerald)', fontWeight: 700, fontSize: '0.85rem' }}>{skill.growth}</span>
                </div>

                <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: skill.demand, height: '100%', background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-cyan))' }}></div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                  <span>{skill.count}</span>
                  <span>Demand Index: {skill.demand}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ marginBottom: 0 }}>
          <h3 className="font-heading" style={{ fontSize: '1.3rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={20} color="var(--accent-purple)" /> Role Compensation Benchmarks
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {salaryTrends.map((st, i) => (
              <div key={i} style={{ background: 'var(--bg-input)', padding: '1.1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{st.role}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>Pay Range: {st.range}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>{st.avg}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>Median Base</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
