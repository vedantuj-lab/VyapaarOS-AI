import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HeartHandshake } from 'lucide-react';
import {
  CUSTOMERS,
  RELATIONSHIP_CATEGORIES,
  formatInr,
} from '../data/vyapaarData';

export const RelationshipRadarSection: React.FC = () => {
  const [selectedCatId, setSelectedCatId] = useState<
    'strong' | 'growing' | 'weak' | 'at_risk'
  >('strong');

  const activeCategory =
    RELATIONSHIP_CATEGORIES.find((c) => c.id === selectedCatId) ??
    RELATIONSHIP_CATEGORIES[0];

  const matchingCustomers = CUSTOMERS.filter((c) =>
    activeCategory.customerIds.includes(c.id)
  );

  const center = 190;
  const maxR = 132;
  const axisPoints = [
    { id: 'strong' as const, angleDeg: -90, label: 'Strong', dx: 0, dy: -16 },
    { id: 'growing' as const, angleDeg: 0, label: 'Growing', dx: 18, dy: 4 },
    { id: 'weak' as const, angleDeg: 90, label: 'Weak', dx: 0, dy: 22 },
    { id: 'at_risk' as const, angleDeg: 180, label: 'At Risk', dx: -18, dy: 4 },
  ];

  const polygonPoints = axisPoints
    .map((axis, idx) => {
      const cat = RELATIONSHIP_CATEGORIES[idx];
      const rad = (axis.angleDeg * Math.PI) / 180;
      const r = (cat.scoreValue / 100) * maxR;
      const x = center + r * Math.cos(rad);
      const y = center + r * Math.sin(rad);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <section className="border-b border-white/[0.08] py-20 lg:py-24 bg-[#071120]/90 relative">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#00D4FF] mb-2">
              Relationship Intelligence Radar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Dynamic Relationship Health Across Your Business
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#94A3B8]">
              Select any quadrant on the circular radar—Green Strong, Blue Growing, Amber Weak, or
              Red At-Risk—to inspect relationship health and AI COO execution playbooks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Circular Radar Chart */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-2">
              <span className="inline-flex items-center gap-2 font-semibold text-[#F8FAFC]">
                <HeartHandshake className="w-4 h-4 text-[#00D4FF]" />
                <span>Relationship Radar</span>
              </span>
              <span className="font-mono text-[#00D4FF] tabular-nums">
                84% Portfolio Health
              </span>
            </div>

            <div className="mx-auto w-full max-w-[380px]">
              <svg
                viewBox="0 0 380 380"
                className="w-full h-auto block"
                role="img"
                aria-label="Futuristic Circular Relationship Radar"
              >
                <defs>
                  <radialGradient id="relRadarPoly" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#00FF99" stopOpacity="0.1" />
                  </radialGradient>
                </defs>

                {[0.25, 0.5, 0.75, 1].map((scale) => (
                  <circle
                    key={scale}
                    cx={center}
                    cy={center}
                    r={maxR * scale}
                    fill="none"
                    stroke="rgba(248, 250, 252, 0.1)"
                    strokeWidth="1"
                  />
                ))}

                {/* Dynamic Rotating Radar Beam */}
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: `${center}px ${center}px` }}
                >
                  <line
                    x1={center}
                    y1={center}
                    x2={center}
                    y2={center - maxR}
                    stroke="#00D4FF"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                  />
                </motion.g>

                {axisPoints.map((axis) => {
                  const rad = (axis.angleDeg * Math.PI) / 180;
                  const x2 = center + maxR * Math.cos(rad);
                  const y2 = center + maxR * Math.sin(rad);
                  return (
                    <line
                      key={`axis-${axis.id}`}
                      x1={center}
                      y1={center}
                      x2={x2}
                      y2={y2}
                      stroke="rgba(248, 250, 252, 0.14)"
                      strokeWidth="1"
                    />
                  );
                })}

                <polygon
                  points={polygonPoints}
                  fill="url(#relRadarPoly)"
                  stroke="#00D4FF"
                  strokeWidth="2"
                />

                {axisPoints.map((axis, idx) => {
                  const cat = RELATIONSHIP_CATEGORIES[idx];
                  const rad = (axis.angleDeg * Math.PI) / 180;
                  const r = (cat.scoreValue / 100) * maxR;
                  const vx = center + r * Math.cos(rad);
                  const vy = center + r * Math.sin(rad);
                  const lx = center + (maxR + 22) * Math.cos(rad) + axis.dx;
                  const ly = center + (maxR + 22) * Math.sin(rad) + axis.dy;
                  const isActive = cat.id === selectedCatId;

                  return (
                    <g
                      key={cat.id}
                      onClick={() => setSelectedCatId(cat.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedCatId(cat.id);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={vx}
                          cy={vy}
                          r="13"
                          fill="none"
                          stroke={cat.accent}
                          strokeWidth="1.5"
                          strokeDasharray="3 2"
                        />
                      )}
                      <circle
                        cx={vx}
                        cy={vy}
                        r={isActive ? 7.5 : 5.5}
                        fill={cat.accent}
                      />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor={
                          axis.id === 'growing'
                            ? 'start'
                            : axis.id === 'at_risk'
                            ? 'end'
                            : 'middle'
                        }
                        fill={isActive ? '#F8FAFC' : '#94A3B8'}
                        fontSize="11.5"
                        fontWeight={isActive ? '700' : '500'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {axis.label} ({cat.count})
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2">
              {RELATIONSHIP_CATEGORIES.map((cat) => {
                const active = cat.id === selectedCatId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCatId(cat.id)}
                    className={`px-3 py-2 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F172A] border-white/30 text-[#F8FAFC]'
                        : 'bg-[#071120]/60 border-white/[0.07] text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <div className="font-semibold truncate">{cat.label}</div>
                    <div
                      className="font-mono text-[11px] mt-0.5 tabular-nums"
                      style={{ color: cat.accent }}
                    >
                      {cat.count} accounts · {cat.scoreValue} avg
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Category Breakdown & Accounts */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                <div>
                  <div
                    className="text-xs font-semibold"
                    style={{ color: activeCategory.accent }}
                  >
                    Relationship Tier · {activeCategory.count} Active Accounts
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F8FAFC] mt-1">
                    {activeCategory.label}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#94A3B8]">Category Index</div>
                  <div
                    className="font-mono text-2xl font-bold tabular-nums"
                    style={{ color: activeCategory.accent }}
                  >
                    {activeCategory.scoreValue}/100
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-[#071120] border border-white/[0.08] p-4">
                <div className="text-xs font-semibold text-[#A855F7] mb-1">
                  AI COO Relationship Playbook
                </div>
                <p className="text-sm text-[#E2E8F0]">
                  {activeCategory.strategy}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                {matchingCustomers.map((cust) => (
                  <div
                    key={cust.id}
                    className="rounded-xl bg-[#071120]/80 border border-white/[0.07] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#F8FAFC]">
                        {cust.name}
                      </div>
                      <div className="text-xs text-[#94A3B8] mt-0.5">
                        {cust.ownerName} · {cust.city} · {cust.recommendedNextMove}
                      </div>
                    </div>

                    <div className="flex items-center gap-5 shrink-0 font-mono text-xs tabular-nums">
                      <div className="text-right">
                        <div className="text-[#94A3B8]">Health</div>
                        <div
                          className="font-semibold"
                          style={{ color: activeCategory.accent }}
                        >
                          {cust.trustScore}/100
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[#94A3B8]">Outstanding</div>
                        <div className="text-[#F8FAFC] font-semibold">
                          {formatInr(cust.outstandingInr)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
