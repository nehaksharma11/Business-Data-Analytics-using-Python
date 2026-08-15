# main.py — FastAPI application entry point

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
from typing import List
import json
import os

from models import (
    QueryRequest, QueryResponse, HistoryItem,
    SchemaResponse, SuggestionsResponse, HealthResponse
)
from nlp_engine import convert_nl_to_sql, generate_query_suggestions
from db import execute_query, get_database_schema

# Initialize FastAPI app
app = FastAPI(
    title="NLQ Analytics API",
    description="Natural Language Query System for Business Data Analytics",
    version="1.0.0"
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory query history (use database in production)
query_history = []
history_counter = 0


# ── ROUTES ──────────────────────────────────────────

@app.get("/", response_model=HealthResponse)
async def root():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        message="NLQ Analytics API is running!",
        version="1.0.0"
    )


@app.post("/query", response_model=QueryResponse)
async def process_query(request: QueryRequest):
    """
    Main endpoint — converts natural language to SQL and executes it
    
    Steps:
    1. Receive natural language question
    2. Get database schema
    3. Convert NL to SQL using OpenAI
    4. Execute SQL on database
    5. Return results
    """
    global history_counter

    if not request.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty")

    # Get database schema
    schema = get_database_schema()

    # Convert NL to SQL
    nl_result = convert_nl_to_sql(request.question, schema)

    if not nl_result["success"]:
        raise HTTPException(
            status_code=422,
            detail=f"Could not convert question to SQL: {nl_result['error']}"
        )

    sql_query = nl_result["sql"]

    # Execute SQL query
    db_result = execute_query(sql_query)

    # Build timestamp
    timestamp = datetime.now().isoformat()

    # Save to history
    history_counter += 1
    query_history.append({
        "id": history_counter,
        "question": request.question,
        "sql_query": sql_query,
        "success": db_result["success"],
        "count": db_result.get("count", 0),
        "timestamp": timestamp
    })

    # Keep only last 50 queries in history
    if len(query_history) > 50:
        query_history.pop(0)

    # Return response
    return QueryResponse(
        success=db_result["success"],
        question=request.question,
        sql_query=sql_query,
        columns=db_result.get("columns", []),
        rows=db_result.get("rows", []),
        count=db_result.get("count", 0),
        error=db_result.get("error"),
        timestamp=timestamp
    )


@app.get("/history", response_model=List[HistoryItem])
async def get_history():
    """Get recent query history"""
    return [HistoryItem(**item) for item in reversed(query_history)]


@app.delete("/history")
async def clear_history():
    """Clear query history"""
    global query_history, history_counter
    query_history = []
    history_counter = 0
    return {"message": "History cleared successfully"}


@app.get("/schema", response_model=SchemaResponse)
async def get_schema():
    """Get database schema"""
    schema = get_database_schema()
    tables = ["sales", "products", "customers", "orders"]
    return SchemaResponse(schema=schema, tables=tables)


@app.get("/suggestions", response_model=SuggestionsResponse)
async def get_suggestions():
    """Get query suggestions for users"""
    schema = get_database_schema()
    suggestions = generate_query_suggestions(schema)
    return SuggestionsResponse(suggestions=suggestions)


@app.get("/health")
async def health_check():
    """Simple health check"""
    return {"status": "ok", "timestamp": datetime.now().isoformat()}


# Run the app
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
