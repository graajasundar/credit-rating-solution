from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Literal

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Applicant(BaseModel):
    name: str
    income: float
    creditHistory: float
    debt: float

class ScoreResult(BaseModel):
    score: int
    rating: Literal["Poor", "Fair", "Good", "Excellent"]

@app.post("/assess", response_model=ScoreResult)
def assess_credit(applicant: Applicant):
    income = applicant.income
    credit_history = applicant.creditHistory
    debt = applicant.debt

    score = min(850, max(300, (income / 1000) + (credit_history * 20) - (debt / 100)))
    score = round(score)

    if score > 750:
        rating = "Excellent"
    elif score > 650:
        rating = "Good"
    elif score > 550:
        rating = "Fair"
    else:
        rating = "Poor"

    return {"score": score, "rating": rating}
