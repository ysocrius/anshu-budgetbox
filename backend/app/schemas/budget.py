"""
Pydantic schemas for Budget API
"""
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class BudgetBase(BaseModel):
    """Base budget schema"""
    income: float = Field(..., gt=0, description="Monthly income")
    monthly_bills: float = Field(..., ge=0, description="Rent, EMI, utilities")
    food: float = Field(..., ge=0, description="Groceries + dining")
    transport: float = Field(..., ge=0, description="Fuel, cab, commute")
    subscriptions: float = Field(..., ge=0, description="OTT, SaaS, apps")
    miscellaneous: float = Field(..., ge=0, description="Other expenses")


class BudgetCreate(BudgetBase):
    """Schema for creating/updating budget"""
    pass


class BudgetResponse(BudgetBase):
    """Schema for budget response"""
    id: int
    user_email: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class SyncResponse(BaseModel):
    """Response for sync endpoint"""
    success: bool
    message: str
    timestamp: datetime
