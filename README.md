# NLQ-Analytics — Natural Language Query System for Business Data Analytics

Ask your business data questions in plain English.  
Get instant SQL results and visual insights — no SQL knowledge required.

## What It Does

- Converts natural language queries to SQL using OpenAI (GPT)
- Executes queries safely on a MySQL database
- Displays results in an interactive React dashboard (table + charts)
- Provides AI-powered query suggestions
- Keeps query history

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Backend    | Python 3.11, FastAPI, SQLAlchemy    |
| NLP        | OpenAI GPT-3.5-turbo                |
| Database   | MySQL 8                             |
| Frontend   | React 18, Chart.js (canvas)         |
| Tools      | Docker, Docker Compose              |

## Project Structure

```
├── backend/
│   ├── main.py           # FastAPI app & routes
│   ├── nlp_engine.py     # NL → SQL conversion
│   ├── db.py             # Database helpers
│   ├── models.py         # Pydantic models
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── components/
│   │       ├── QueryBox.jsx
│   │       ├── ResultTable.jsx
│   │       ├── Charts.jsx
│   │       ├── History.jsx
│   │       └── Suggestions.jsx
│   ├── package.json
│   └── Dockerfile
├── data/
│   └── sample_business.sql
├── docker-compose.yml
├── .env.example
└── README.md
```

## Quick Start (Local)

### 1. Clone & Setup

```bash
git clone https://github.com/nehaksharma11/Business-Data-Analytics-using-Python.git
cd Business-Data-Analytics-using-Python

cp .env.example .env
# Edit .env and add your real OPENAI_API_KEY
```

### 2. Option A — Run with Docker (Recommended)

```bash
# Make sure Docker is running
docker-compose up --build
```

- Frontend → http://localhost:3000  
- Backend API → http://localhost:8000  
- API Docs → http://localhost:8000/docs  

### 3. Option B — Run without Docker

**Database**
```bash
# Start MySQL and create the database
mysql -u root -p < data/sample_business.sql
```

**Backend**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend** (new terminal)
```bash
cd frontend
npm install
npm start
```

## Environment Variables

| Variable         | Description                          | Example |
|------------------|--------------------------------------|---------|
| `OPENAI_API_KEY` | Your OpenAI API key (required)       | `sk-...` |
| `DATABASE_URL`   | MySQL connection string              | `mysql+mysqlconnector://root:password@localhost:3306/business_db` |

## API Endpoints

| Method | Endpoint       | Description                    |
|--------|----------------|--------------------------------|
| GET    | `/`            | Health check                   |
| POST   | `/query`       | Convert NL → SQL & execute     |
| GET    | `/history`     | Get recent queries             |
| DELETE | `/history`     | Clear history                  |
| GET    | `/schema`      | Get database schema            |
| GET    | `/suggestions` | Get sample questions           |
| GET    | `/health`      | Simple health check            |

## Sample Questions You Can Ask

- What is the total revenue by region?
- Show top 5 products by sales quantity
- Which category has the highest revenue this year?
- How many orders were placed last month?
- Which customers have spent the most?
- Show products with low stock (less than 10)

## Public Deployment

### Frontend → Vercel
1. Push code to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Set Root Directory to `frontend`
4. Add environment variable if needed (or hardcode production API URL)

### Backend → Render / Railway
1. Create a new Web Service
2. Connect the GitHub repo
3. Set Root Directory to `backend`
4. Build Command: `pip install -r requirements.txt`
5. Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add environment variables: `OPENAI_API_KEY`, `DATABASE_URL`

### Database
Use Railway, PlanetScale, Aiven, or any free MySQL host. Update `DATABASE_URL` accordingly.

> **Important**: After deploying the backend, update the `API_URL` in `frontend/src/App.jsx` to your production backend URL before deploying the frontend.

## License

MIT
