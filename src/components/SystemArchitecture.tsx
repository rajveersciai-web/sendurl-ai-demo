import React from 'react';
import { Layers, Cpu, Shield, Zap, Activity } from 'lucide-react';

export const SystemArchitecture: React.FC = () => {
  return (
    <div className="architecture-page">
      <div className="arch-hero">
        <div className="badge" style={{ margin: '0 auto' }}>
          <Layers size={14} /> Telemetry & Infrastructure
        </div>
        <h2>SendURL System Architecture</h2>
        <p>
          Inspect our high-throughput multi-tenant request pipeline, sub-20ms edge routing nodes, and guardrailed MCP tool synthesis.
        </p>
      </div>

      <div className="pipeline-diagram glass-panel">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>
          <Activity size={18} color="#22d3ee" /> Multi-Tenant Edge & MCP Pipeline
        </h3>
        <div className="pipeline-steps">
          <div className="pipeline-node">
            <span className="pipeline-node-title">1. Edge Redirect Gateway</span>
            <span className="pipeline-node-sub">TLS 1.3 / Custom Domains</span>
          </div>
          <span className="pipeline-arrow">→</span>
          <div className="pipeline-node">
            <span className="pipeline-node-title">2. MCP Tool Audit</span>
            <span className="pipeline-node-sub">Pydantic Schema Guard</span>
          </div>
          <span className="pipeline-arrow">→</span>
          <div className="pipeline-node">
            <span className="pipeline-node-title">3. Neural Click Rollup</span>
            <span className="pipeline-node-sub">Indexed PostgreSQL Worker</span>
          </div>
          <span className="pipeline-arrow">→</span>
          <div className="pipeline-node">
            <span className="pipeline-node-title">4. Secure Analytics Dispatch</span>
            <span className="pipeline-node-sub">Zero-Trust Audit Log</span>
          </div>
        </div>
      </div>

      <div className="arch-grid">
        <div className="arch-card">
          <div className="arch-card-icon">
            <Cpu size={24} />
          </div>
          <h3>Multi-Tenant Domain Isolation</h3>
          <p>
            Cryptographic tenant partitions ensure zero data leakage across isolated custom domains and campaign telemetry spaces.
          </p>
          <div className="arch-metrics">
            <span className="metric-label">Isolation Integrity</span>
            <span className="metric-value">99.999%</span>
          </div>
        </div>

        <div className="arch-card">
          <div className="arch-card-icon">
            <Zap size={24} />
          </div>
          <h3>Sub-20ms Edge Routing</h3>
          <p>
            Optimized edge caching layers and in-memory contiguous indexes guarantee 14ms roundtrip redirect resolution.
          </p>
          <div className="arch-metrics">
            <span className="metric-label">Average Latency</span>
            <span className="metric-value">14.0 ms</span>
          </div>
        </div>

        <div className="arch-card">
          <div className="arch-card-icon">
            <Shield size={24} />
          </div>
          <h3>MCP Security Guardrails</h3>
          <p>
            Automated semantic safety gates and tool-call validation run synchronously to prevent broken physical QR assets and open loops.
          </p>
          <div className="arch-metrics">
            <span className="metric-label">Threats Blocked</span>
            <span className="metric-value">2,840 / hr</span>
          </div>
        </div>
      </div>
    </div>
  );
};
