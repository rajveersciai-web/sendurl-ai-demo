import pytest
from fastapi.testclient import TestClient
from backend.main import app, init_db
from backend.database import fetch_chunks_for_tenant

client = TestClient(app)

def setup_module(module):
    init_db()

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "connected"

def test_tenant_query_retrieval():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "sendurl_core",
        "query": "MCP server tool calls and Pydantic schemas"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "sendurl_core"
    assert "synthesized_answer" in data
    assert len(data["citations"]) > 0
    assert 0.0 <= data["semantic_score"] <= 1.0

def test_tenant_isolation():
    # Query for sendurl_core
    resp_core = client.post("/v1/retrieve", json={
        "tenant_id": "sendurl_core",
        "query": "Edge redirect resolution latency"
    })
    assert resp_core.status_code == 200
    data_core = resp_core.json()
    for cite in data_core["citations"]:
        # Verify citations pertain to sendurl_core chunks, not mcp_intelligence specific tools
        assert "Natural-Language MCP Tool Synthesis" not in cite["content"]

    # Query for mcp_intelligence
    resp_mcp = client.post("/v1/retrieve", json={
        "tenant_id": "mcp_intelligence",
        "query": "AI agent tool call synthesis"
    })
    assert resp_mcp.status_code == 200
    data_mcp = resp_mcp.json()
    assert data_mcp["resolved_tenant"] == "mcp_intelligence"
    assert len(data_mcp["citations"]) > 0

def test_pydantic_validation_error():
    # Missing query should fail validation (HTTP 422)
    response = client.post("/v1/retrieve", json={
        "tenant_id": "sendurl_core"
    })
    assert response.status_code == 422

def test_tenant_auto_fallback():
    # If tenant_id is omitted or empty, defaults to sendurl_core
    response = client.post("/v1/retrieve", json={
        "query": "cryptographic isolation"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "sendurl_core"

def test_vague_query_rewrite_retry_and_tenant_isolation():
    # Send a vague/indirect query that initial scoring (<0.25) will fail, triggering rewrite retry
    response = client.post("/v1/retrieve", json={
        "tenant_id": "sendurl_core",
        "query": "vague_indirect_test_query_xyz"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "sendurl_core"
    assert data["query_rewritten"] is True
    assert data["rewritten_query"] is not None
    assert len(data["citations"]) > 0
    
    # Verify strict tenant_id isolation (no cross-tenant leakage)
    for cite in data["citations"]:
        assert "mcp_intelligence" not in cite["content"].lower()
        assert "edge_routing" not in cite["content"].lower()

def test_vague_query_rewrite_retry_edge_routing():
    # Send vague query for edge_routing to verify query rewrite retry and recovery with tenant isolation
    response = client.post("/v1/retrieve", json={
        "tenant_id": "edge_routing",
        "query": "completely_obscure_query_999"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "edge_routing"
    assert data["query_rewritten"] is True
    assert data["rewritten_query"] is not None
    assert len(data["citations"]) > 0
    for cite in data["citations"]:
        assert "MCP Server tool calls" not in cite["content"]
        assert "AI agent tool synthesis" not in cite["content"]
