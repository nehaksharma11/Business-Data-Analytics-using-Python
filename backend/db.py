# db.py — Database connection and query execution

from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv
import pandas as pd

load_dotenv()

# Database URL from environment variable
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "mysql+mysqlconnector://root:password@localhost:3306/business_db"
)

# Create engine
engine = create_engine(DATABASE_URL, echo=False)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    """Get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def execute_query(sql: str) -> dict:
    """
    Execute SQL query safely and return results as dict
    Returns: {columns: [], rows: [], count: int}
    """
    try:
        with engine.connect() as conn:
            result = conn.execute(text(sql))
            columns = list(result.keys())
            rows = [list(row) for row in result.fetchall()]
            return {
                "success": True,
                "columns": columns,
                "rows": rows,
                "count": len(rows)
            }
    except Exception as e:
        return {
            "success": False,
            "error": str(e),
            "columns": [],
            "rows": [],
            "count": 0
        }


def get_database_schema() -> str:
    """
    Get database schema to send to OpenAI for context
    Returns schema as a string
    """
    schema = """
    DATABASE: business_db
    
    TABLE: sales
    Columns: id (INT), product_name (VARCHAR), category (VARCHAR),
             revenue (DECIMAL), quantity (INT), sale_date (DATE), 
             region (VARCHAR), customer_id (INT)
    
    TABLE: products  
    Columns: id (INT), name (VARCHAR), category (VARCHAR),
             price (DECIMAL), stock (INT), supplier (VARCHAR)
    
    TABLE: customers
    Columns: id (INT), name (VARCHAR), email (VARCHAR),
             city (VARCHAR), country (VARCHAR), joined_date (DATE)
    
    TABLE: orders
    Columns: id (INT), customer_id (INT), product_id (INT),
             quantity (INT), total_amount (DECIMAL), 
             order_date (DATE), status (VARCHAR)
    """
    return schema
