# nlp_engine.py — Natural Language to SQL conversion engine

import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

# Initialize OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


def convert_nl_to_sql(question: str, schema: str) -> dict:
    """
    Convert natural language question to SQL query using OpenAI
    
    Args:
        question: User's natural language question
        schema: Database schema for context
    
    Returns:
        dict with sql query and explanation
    """
    try:
        system_prompt = f"""
        You are an expert SQL query generator for business analytics.
        
        DATABASE SCHEMA:
        {schema}
        
        RULES:
        1. Generate ONLY valid MySQL SELECT queries
        2. Never use DROP, DELETE, UPDATE, INSERT or ALTER
        3. Always use proper table and column names from schema
        4. Add LIMIT 100 if no limit specified
        5. Return ONLY the SQL query, nothing else
        6. Make queries efficient and readable
        """

        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Convert this to SQL: {question}"}
            ],
            temperature=0,
            max_tokens=500
        )

        sql_query = response.choices[0].message.content.strip()

        # Clean up the SQL query
        sql_query = sql_query.replace("```sql", "").replace("```", "").strip()

        # Safety check — block dangerous queries
        dangerous_keywords = ["DROP", "DELETE", "UPDATE", "INSERT", "ALTER", "TRUNCATE"]
        for keyword in dangerous_keywords:
            if keyword in sql_query.upper():
                return {
                    "success": False,
                    "sql": "",
                    "error": "Query contains unsafe operations"
                }

        return {
            "success": True,
            "sql": sql_query,
            "error": None
        }

    except Exception as e:
        return {
            "success": False,
            "sql": "",
            "error": f"NLP Engine Error: {str(e)}"
        }


def generate_query_suggestions(schema: str) -> list:
    """
    Generate sample query suggestions for users
    """
    suggestions = [
        "What is the total revenue by region?",
        "Show top 5 products by sales quantity",
        "Which category has the highest revenue this year?",
        "How many orders were placed last month?",
        "Show monthly revenue trend for last 6 months",
        "Which customers have spent the most?",
        "What is the average order value by category?",
        "Show products with low stock (less than 10)",
        "Which region has the most customers?",
        "Compare revenue between different product categories"
    ]
    return suggestions
