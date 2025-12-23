# backend/main.py
from fastapi import FastAPI, BackgroundTasks, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import boto3

app = FastAPI(title="PredAIoT Dashboard API")

# Allow the frontend to communicate with this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # React App URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---
class AlertRequest(BaseModel):
    customer_id: int
    alert_type: str
    message: str

# --- Mock Database (In real production, this connects to RDS) ---
customers_db = {
    1: {"email": "al.shams.invest@gmail.com", "company": "Al Shams Invest"}
}
alerts_db = []

# --- Helper: Send Email (AWS SES) ---
def send_email_notification(to_email: str, subject: str, body: str):
    print(f"--- SIMULATING EMAIL TO {to_email} ---")
    print(f"Subject: {subject}")
    print(f"Body: {body}")
    print("----------------------------------------")
    # In production, uncomment the following:
    # ses = boto3.client('ses', region_name='us-east-1')
    # ses.send_email(Source='alerts@predaiot.com', Destination={'ToAddresses': [to_email]}, ...)

# --- Endpoints ---

@app.post("/trigger-alert")
async def trigger_alert(alert: AlertRequest, background_tasks: BackgroundTasks):
    # 1. Find Customer
    customer = customers_db.get(alert.customer_id)
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    # 2. Store Alert
    new_alert = {
        "id": len(alerts_db) + 1,
        "type": alert.alert_type,
        "message": alert.message,
        "timestamp": datetime.now().isoformat(),
        "status": "New"
    }
    alerts_db.append(new_alert)

    # 3. Send Email in Background
    subject = f"ACTION REQUIRED: {alert.alert_type}"
    background_tasks.add_task(send_email_notification, customer['email'], subject, alert.message)

    return {"status": "Alert sent and logged", "email_sent_to": customer['email']}

@app.get("/dashboard/metrics")
async def get_metrics():
    # Returns 'Before vs After' data based on the 24.57% improvement case study [cite: 716]
    return [
        {"day": "Mon", "Baseline": 100, "Optimized": 124},
        {"day": "Tue", "Baseline": 105, "Optimized": 130},
        {"day": "Wed", "Baseline": 98,  "Optimized": 122},
        {"day": "Thu", "Baseline": 110, "Optimized": 138},
        {"day": "Fri", "Baseline": 102, "Optimized": 128},
    ]

@app.get("/dashboard/alerts")
async def get_alerts():
    return alerts_db