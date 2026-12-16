import sqlite3
import json
import os
from typing import List, Dict, Any, Optional

DB_PATH = os.path.join(os.path.dirname(__file__), "spatial_studio.db")

def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db() -> None:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS knowledge_chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tenant_id TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            embedding TEXT,
            metadata TEXT
        )
    """)
    conn.commit()
    
    # Check chunk count; if less than 15, re-seed with both lever and legacy chunks
    cursor.execute("SELECT COUNT(*) as count FROM knowledge_chunks")
    row = cursor.fetchone()
    if not row or row["count"] < 15:
        cursor.execute("DELETE FROM knowledge_chunks")
        seed_chunks = [
            # SendURL Core Chunks
            (
                "sendurl_core",
                "Sub-20ms Edge Redirect & Print-QR Integrity",
                "SendURL's Edge Redirect engine achieves sub-20ms resolution (14ms cached) for snu.to and custom domains. It features dynamic print QR destination verification to prevent broken links in physical marketing and uses an in-memory contiguous cache for high-throughput performance.",
                json.dumps([0.18, 0.89, 0.35, 0.76]),
                json.dumps({"category": "edge_routing", "latency_cached": "14ms"})
            ),
            (
                "sendurl_core",
                "Guardrailed MCP Server & REST API for AI Agents",
                "SendURL provides a native MCP (Model Context Protocol) server for Claude, ChatGPT, and custom AI agents. It audits tool calls like create_short_link and update_qr_target with strict Pydantic JSON schemas and a 0.25 semantic safety gate to prevent redirect loops.",
                json.dumps([0.24, 0.82, 0.42, 0.69]),
                json.dumps({"category": "mcp", "safety_gate": 0.25})
            ),
            (
                "sendurl_core",
                "High-Volume Click Analytics & Query Optimizer",
                "Analyzes multi-dimensional click telemetry (country, device, browser, campaign UTM) using indexed PostgreSQL/pgvector rollup patterns. Designed for sub-second query performance at millions of clicks for enterprise scale.",
                json.dumps([0.20, 0.86, 0.38, 0.72]),
                json.dumps({"category": "analytics", "db_engine": "PostgreSQL"})
            ),
            (
                "sendurl_core",
                "Multi-Tenant Domain Isolation & Security",
                "Architecture ensures cryptographic isolation for custom domains and tenant data. Zero-trust audit trails track all link modifications and API access, ensuring enterprise-grade security and compliance.",
                json.dumps([0.22, 0.84, 0.40, 0.70]),
                json.dumps({"category": "security", "isolation": "cryptographic"})
            ),
            (
                "edge_routing",
                "UTM & A/B Split-Traffic Optimization",
                "SendURL automates UTM parameter injection and A/B split-traffic routing at the edge. Users can model projected conversion lift and database compute savings via real-time telemetry-driven traffic shaping.",
                json.dumps([0.31, 0.64, 0.82, 0.46]),
                json.dumps({"category": "optimization", "routing": "A/B split"})
            ),
            (
                "edge_routing",
                "Mobile App Deep-Link Routing Integrity",
                "Universal Link and App Intent support ensures seamless mobile transitions. The integrity engine verifies deep-link destinations dynamically, reducing app-install friction and increasing conversion ROI.",
                json.dumps([0.29, 0.67, 0.79, 0.48]),
                json.dumps({"category": "mobile", "feature": "deep-linking"})
            ),
            (
                "edge_routing",
                "Print QR Destination Lifecycle Management",
                "Ensures physical QR codes never point to dead links. Destinations can be updated instantly via the MCP server or REST API without reprinting, with automatic 404-prevention guardrails.",
                json.dumps([0.33, 0.61, 0.85, 0.44]),
                json.dumps({"category": "qr", "lifecycle": "dynamic"})
            ),
            (
                "edge_routing",
                "Edge Cache Hit Rate & Compute ROI",
                "Achieving a 98% edge cache hit rate reduces database cold lookups from 420ms to 14ms, significantly cutting cloud compute costs and improving global link resolution latency.",
                json.dumps([0.27, 0.68, 0.78, 0.50]),
                json.dumps({"category": "roi", "cache_hit_target": "98%"})
            ),
            (
                "mcp_intelligence",
                "Natural-Language MCP Tool Synthesis",
                "AI agents use natural language to call SendURL tools like query_click_analytics and configure_ab_test. A bounded 1-step query rewrite loop ensures agents never create broken physical assets.",
                json.dumps([0.78, 0.23, 0.58, 0.92]),
                json.dumps({"category": "mcp", "tools": ["query_analytics", "config_ab_test"]})
            ),
            (
                "mcp_intelligence",
                "Semantic Safety Policy & Confidence Gate",
                "All AI-driven link modifications pass through a 0.25 semantic confidence gate. This prevents open redirect loops and ensures all destinations are verified against global security blacklists.",
                json.dumps([0.74, 0.25, 0.60, 0.88]),
                json.dumps({"category": "safety", "gate_threshold": 0.25})
            ),
            (
                "mcp_intelligence",
                "Benchmark: SendURL vs Legacy Shorteners",
                "SendURL (14ms edge latency) outperforms legacy tools like Bitly and TinyURL, providing native AI agent tooling and sub-20ms resolution that standard link tools cannot match.",
                json.dumps([0.76, 0.21, 0.55, 0.90]),
                json.dumps({"category": "benchmark", "latency_sendurl": "14ms"})
            ),
            (
                "mcp_intelligence",
                "PostgreSQL Query Rollup Patterns",
                "Optimized pgvector and indexing strategies enable millions of daily clicks to be analyzed across dimensions like referrer, campaign, and device without performance degradation.",
                json.dumps([0.80, 0.20, 0.62, 0.94]),
                json.dumps({"category": "database", "optimizer": "pgvector"})
            ),
            # Legacy Tenants for test compatibility
            (
                "agentpress",
                "Vector Knowledge Index v4",
                "Primary embedding space for tenant telemetry, autonomous agent orchestration, and behavioral analytics across distributed nodes.",
                json.dumps([0.15, 0.88, 0.32, 0.74]),
                json.dumps({"category": "telemetry", "version": "4.2"})
            ),
            (
                "timple_ai",
                "Timple Neural Synthesizer",
                "Advanced spatial AI agent framework for predictive workflow automation and real-time visualization dashboards.",
                json.dumps([0.31, 0.62, 0.84, 0.45]),
                json.dumps({"category": "ai_core", "framework": "Timple-v3"})
            ),
            (
                "irukadark",
                "Irukadark Low-Latency Grid",
                "Ultra-fast edge computing mesh engineered to achieve sub-100ms micro-task execution across distributed geographic zones.",
                json.dumps([0.76, 0.21, 0.55, 0.90]),
                json.dumps({"category": "edge", "latency_target_ms": 100})
            )
        ]
        
        cursor.executemany("""
            INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
            VALUES (?, ?, ?, ?, ?)
        """, seed_chunks)
        conn.commit()
    conn.close()

def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    # Enforce strict row-level tenant isolation: WHERE tenant_id = ?
    cursor.execute("""
        SELECT id, tenant_id, title, content, embedding, metadata
        FROM knowledge_chunks
        WHERE tenant_id = ?
    """, (tenant_id.lower().strip(),))
    rows = cursor.fetchall()
    conn.close()
    
    results = []
    for r in rows:
        emb = []
        try:
            if r["embedding"]:
                emb = json.loads(r["embedding"])
        except Exception:
            emb = []
            
        meta = {}
        try:
            if r["metadata"]:
                meta = json.loads(r["metadata"])
        except Exception:
            meta = {}
            
        results.append({
            "chunk_id": r["id"],
            "tenant_id": r["tenant_id"],
            "title": r["title"],
            "content": r["content"],
            "embedding": emb,
            "metadata": meta
        })
    return results
