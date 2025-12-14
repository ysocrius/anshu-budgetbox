# BudgetBox Backend

## Quick Start

### 1. Activate Virtual Environment
```bash
# Windows
.\venv\Scripts\Activate.ps1

# Linux/Mac
source venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Run Server
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 4. Test API
- Health Check: http://localhost:8000/health
- API Docs: http://localhost:8000/docs
- Budget Sync: POST http://localhost:8000/api/v1/budget/sync
- Get Latest: GET http://localhost:8000/api/v1/budget/latest

## Environment Variables
Copy `.env.example` to `.env` and configure:
- `DATABASE_URL`: PostgreSQL connection string (optional for demo)
- `DEMO_EMAIL`: Hardcoded demo email
- `DEMO_PASSWORD`: Hardcoded demo password
