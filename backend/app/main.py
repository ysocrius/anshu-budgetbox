"""
BudgetBox Backend - FastAPI Application
Anshumat Foundation Selection Assignment
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.endpoints import budget

app = FastAPI(
    title="BudgetBox API",
    description="Offline-First Personal Budgeting App - Backend API",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(budget.router, prefix="/api/v1")

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "BudgetBox API is running",
        "foundation": "Anshumat Foundation",
        "mission": "Educate. Employ. Empower."
    }

@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {"status": "healthy", "service": "budgetbox-api"}
