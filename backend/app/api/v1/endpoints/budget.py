"""
Budget API Endpoints
POST /budget/sync - Sync local budget to server
GET /budget/latest - Get latest budget from server
"""
from fastapi import APIRouter, HTTPException
from datetime import datetime
from app.schemas.budget import BudgetCreate, BudgetResponse, SyncResponse

router = APIRouter(prefix="/budget", tags=["budget"])

# In-memory storage (for demo purposes - replace with DB in production)
# Key: user_email, Value: budget data
budget_store = {}

DEMO_EMAIL = "hire-me@anshumat.org"


@router.post("/sync", response_model=SyncResponse)
async def sync_budget(budget: BudgetCreate):
    """
    Sync local budget data to server.
    Overwrites existing server data with incoming data.
    """
    try:
        # Store budget with timestamp
        budget_store[DEMO_EMAIL] = {
            **budget.model_dump(),
            "user_email": DEMO_EMAIL,
            "updated_at": datetime.now()
        }
        
        return SyncResponse(
            success=True,
            message="Budget synced successfully",
            timestamp=datetime.now()
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Sync failed: {str(e)}")


@router.get("/latest")
async def get_latest_budget():
    """
    Fetch the last saved budget from server.
    Returns the latest budget object or empty if none exists.
    """
    budget_data = budget_store.get(DEMO_EMAIL)
    
    if not budget_data:
        return {
            "message": "No budget found",
            "data": None
        }
    
    return {
        "message": "Budget retrieved successfully",
        "data": budget_data
    }
