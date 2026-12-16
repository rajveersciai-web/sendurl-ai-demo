import React, { useState } from 'react';
import { TrendingUp, Shield, DollarSign, Activity } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  // Simulator state for SendURL ROI & Latency Economics
  const [monthlyClicksM, setMonthlyClicksM] = useState<number>(10); // 1M to 100M
  const [customDomains, setCustomDomains] = useState<number>(5); // 1 to 50
  const [abConversionLift, setAbConversionLift] = useState<number>(12); // 0% to 50%
  const [edgeCacheHitRate, setEdgeCacheHitRate] = useState<number>(94); // 70% to 99%

  // Calculations for SendURL Simulator
  const databaseLookupsSaved = monthlyClicksM * (edgeCacheHitRate / 100);
  const computeSavingsUSD = databaseLookupsSaved * 0.005; // $0.005 per 1k lookups saved estimate
  const conversionValueLift = (monthlyClicksM * 1000000 * (abConversionLift / 100) * 0.02) * 5; // Simulating conversion value
  const totalValueM = (computeSavingsUSD + conversionValueLift) / 1000000;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> SendURL Redirect Throughput, Latency Benchmarks & ROI Simulator
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Model projected conversion value, database compute savings, and edge latency performance against legacy link shorteners.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Intent Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Chart 1: Edge Resolution Latency Benchmarks (SendURL 14ms vs Legacy) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={16} color="#c084fc" /> Global Edge Latency Benchmarks (ms)
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Lower is Better
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            SendURL's 14ms cached resolution vs legacy shorteners and standard link tools.
          </p>
          
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px', padding: '1rem 0 0 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { name: 'Bitly', ms: 420, color: '#f43f5e' },
              { name: 'TinyURL', ms: 380, color: '#fbbf24' },
              { name: 'Short.io', ms: 120, color: '#38bdf8' },
              { name: 'Dub.co', ms: 85, color: '#34d399' },
              { name: 'SendURL', ms: 14, color: '#22d3ee' },
            ].map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '140px' }}>
                  <div
                    title={`${d.name}: ${d.ms}ms`}
                    style={{
                      width: '24px',
                      height: `${Math.max(8, (d.ms / 450) * 140)}px`,
                      background: d.name === 'SendURL' ? 'linear-gradient(180deg, #22d3ee, #0891b2)' : d.color,
                      borderRadius: '6px 6px 0 0',
                      boxShadow: d.name === 'SendURL' ? '0 0 15px rgba(34, 211, 238, 0.5)' : 'none',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{d.name}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#22d3ee' }}>
            <span>● 14ms Cached Resolution</span>
          </div>
        </div>

        {/* Chart 2: PostgreSQL / pgvector Click Telemetry Performance */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={16} color="#22d3ee" /> Query Optimizer & Click Rollup Scaling
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Indexed Performance
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Query response times (ms) across multi-dimensional click telemetry rollups (Country, Campaign, Device).
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
            {[
              { name: '10k Clicks', ms: 12, color: '#34d399' },
              { name: '1M Clicks', ms: 28, color: '#22d3ee' },
              { name: '10M Clicks', ms: 64, color: '#38bdf8' },
              { name: '100M Clicks', ms: 145, color: '#c084fc' },
              { name: '1B Clicks', ms: 320, color: '#fbbf24' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{item.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: item.color, fontWeight: 700 }}>
                    {item.ms}ms response
                  </span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{ width: `${Math.min(100, (item.ms / 350) * 100)}%`, height: '100%', background: item.color, borderRadius: '5px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Interactive Redirect Throughput & ROI Simulator */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={16} color="#fbbf24" /> Interactive Redirect ROI & Compute Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Live Value Model
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Adjust traffic and cache hit rates to model database savings and conversion lift.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Monthly Short-Link & QR Clicks (M)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#22d3ee' }}>{monthlyClicksM}M clicks</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={monthlyClicksM}
                onChange={(e) => setMonthlyClicksM(parseInt(e.target.value))}
                style={{ accentColor: '#22d3ee' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Custom Domains Managed</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#c084fc' }}>{customDomains} domains</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={customDomains}
                onChange={(e) => setCustomDomains(parseInt(e.target.value))}
                style={{ accentColor: '#c084fc' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>A/B Routing Conversion Lift (%)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#34d399' }}>{abConversionLift}% lift</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                value={abConversionLift}
                onChange={(e) => setAbConversionLift(parseInt(e.target.value))}
                style={{ accentColor: '#34d399' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Edge Cache Hit Rate (%)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#fbbf24' }}>{edgeCacheHitRate}% hit rate</span>
              </div>
              <input
                type="range"
                min="70"
                max="99"
                step="1"
                value={edgeCacheHitRate}
                onChange={(e) => setEdgeCacheHitRate(parseInt(e.target.value))}
                style={{ accentColor: '#fbbf24' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>DB LOOKUPS SAVED</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>{databaseLookupsSaved.toFixed(1)}M</div>
            </div>
            <div style={{ background: 'rgba(192, 132, 252, 0.08)', border: '1px solid rgba(192, 132, 252, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>COMPUTE SAVINGS</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#c084fc', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${(computeSavingsUSD / 1000).toFixed(1)}k</div>
            </div>
            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>EST. VALUE LIFT</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${totalValueM.toFixed(1)}M</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
