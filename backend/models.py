# models.py — Pydantic models for request/response

from pydantic import BaseModel
from typing import Optional, List, Any
from datetime import datetime


class QueryRequest(BaseModel):
    """Request model for natural language query"""
    question: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "question": "What is the total revenue by region?"
            }
        }


class QueryResponse(BaseModel):
    """Response model for query results"""
    success: bool
    question: str
    sql_query: str
    columns: List[str]
    rows: List[List[Any]]
    count: int
    error: Optional[str] = None
    timestamp: str


class HistoryItem(BaseModel):
    """Single history item"""
    id: int
    question: str
    sql_query: str
    success: bool
    count: int
    timestamp: str


class SchemaResponse(BaseModel):
    """Database schema response"""
    schema: str
    tables: List[str]


class SuggestionsResponse(BaseModel):
    """Query suggestions response"""
    suggestions: List[str]


class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    message: str
    version: str
