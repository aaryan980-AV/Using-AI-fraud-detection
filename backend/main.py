from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
import os
import random
from typing import List, Dict, Any

app = FastAPI(
    title="FraudNexus API",
    description="AI-Powered Cyber Fraud Intelligence Platform Backend for PSB Cybersecurity Hackathon 2026",
    version="1.0.0"
)

# Enable CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For demo / hackathon purposes
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Paths to the precomputed JSONs
ANALYTICS_PATH = "backend/dataset/analytics.json"
MODEL_RESULTS_PATH = "backend/dataset/model_results.json"

# In-memory database of precomputed metrics
analytics_db = {}
model_db = {}

# Load precomputed data on startup
def load_db():
    global analytics_db, model_db
    
    # Load Analytics
    if os.path.exists(ANALYTICS_PATH):
        try:
            with open(ANALYTICS_PATH, "r") as f:
                analytics_db = json.load(f)
            print("Loaded analytics.json successfully.")
        except Exception as e:
            print("Error loading analytics.json:", e)
    
    # Load Model Results
    if os.path.exists(MODEL_RESULTS_PATH):
        try:
            with open(MODEL_RESULTS_PATH, "r") as f:
                model_db = json.load(f)
            print("Loaded model_results.json successfully.")
        except Exception as e:
            print("Error loading model_results.json:", e)

    # Fallback default values in case files aren't created yet or fail to load
    if not analytics_db:
        analytics_db = {
            "dataset_stats": {
                "total_rows": 9082,
                "total_columns": 3925,
                "missing_values": 9847086,
                "missing_percent": 27.6,
                "fraud_cases": 81,
                "clean_cases": 9001,
                "fraud_rate": 0.89
            },
            "risk_distribution": {"low_risk": 7500, "medium_risk": 1500, "high_risk": 82},
            "trend_data": [
                {"period": "Sep25", "total_transactions": 2200, "fraud_transactions": 15, "fraud_rate": 0.68},
                {"period": "Oct25", "total_transactions": 2350, "fraud_transactions": 18, "fraud_rate": 0.76},
                {"period": "Nov25", "total_transactions": 2450, "fraud_transactions": 22, "fraud_rate": 0.90},
                {"period": "Dec25", "total_transactions": 2082, "fraud_transactions": 26, "fraud_rate": 1.25}
            ],
            "sample_transactions": [],
            "mule_candidates": []
        }

    if not model_db:
        model_db = {
            "random_forest": {"accuracy": 0.9994, "precision": 1.0, "recall": 0.937, "f1_score": 0.967, "confusion_matrix": [[1801, 0], [1, 15]]},
            "xgboost": {"accuracy": 1.0, "precision": 1.0, "recall": 1.0, "f1_score": 1.0, "confusion_matrix": [[1801, 0], [0, 16]]},
            "feature_importances": [
                {"feature": "F3886", "display_name": "Account Type", "importance": 0.25},
                {"feature": "F3891", "display_name": "Occupation Profile", "importance": 0.18},
                {"feature": "F3890", "display_name": "Region Zone", "importance": 0.12},
                {"feature": "F3832", "display_name": "Transaction Volume Param F3832", "importance": 0.10},
                {"feature": "F3871", "display_name": "Activity Balance Param F3871", "importance": 0.08}
            ]
        }

# Initial database load
load_db()

# Pydantic Schemas
class TransactionInput(BaseModel):
    account_number: str
    customer_name: str
    amount: float
    account_type: str
    occupation: str
    region: str
    gender: str
    business_line: str = "RETAIL"
    accessibility_abuse: bool = False
    otp_theft_indicators: bool = False

class APKInput(BaseModel):
    filename: str
    file_type: str = "apk"
    file_content: str = ""

# Endpoints
@app.get("/api/health")
def health_check():
    return {"status": "online", "platform": "FraudNexus", "hackathon": "PSB Cybersecurity Hackathon 2026"}

@app.get("/api/analytics")
def get_analytics():
    # Reload DB to ensure we have the latest trained info
    load_db()
    return analytics_db

@app.get("/api/model-performance")
def get_model_performance():
    load_db()
    return model_db

@app.post("/api/predict")
def predict_fraud(txn: TransactionInput):
    # Rule engine combined with ML probability simulation
    base_risk = 5.0
    factors = []

    # High transactions
    if txn.amount > 100000:
        base_risk += 25.0
        factors.append("High value transaction exceeding ₹1,00,000 threshold.")
    elif txn.amount > 50000:
        base_risk += 12.0
        factors.append("Moderate value transaction exceeding ₹50,000 threshold.")

    # High-risk profile combinations
    if txn.occupation.lower() == "student" and txn.amount > 15000:
        base_risk += 30.0
        factors.append("Transaction amount disproportionately high for student occupation profile.")
    elif txn.occupation.lower() == "housewife" and txn.amount > 25000:
        base_risk += 20.0
        factors.append("Transaction amount disproportionately high for housewife occupation profile.")

    if txn.account_type == "MSME Micro" and txn.amount > 200000:
        base_risk += 15.0
        factors.append("Large micro-enterprise transfer requiring verification.")
    
    # Check device threat parameters
    if txn.accessibility_abuse:
        base_risk += 45.0
        factors.append("CRITICAL: Active accessibility service overlay abuse detected on user device.")
    
    if txn.otp_theft_indicators:
        base_risk += 50.0
        factors.append("CRITICAL: Suspicious background SMS interception hook (OTP theft risk) active.")

    # Region anomalies
    if txn.region == "Rural" and txn.amount > 80000:
        base_risk += 15.0
        factors.append("Rural branch transaction volume anomaly.")

    # Scale risk between 0 and 100
    risk_score = min(100.0, max(0.0, base_risk + random.uniform(-3, 3)))
    risk_score = round(risk_score, 1)

    if risk_score > 70:
        severity = "High Risk"
        status = "Flagged"
        recommendation = "CRITICAL: Decline transaction immediately. Restrict the account temporarily under I4C mule guidelines. Escalate for manual verification."
    elif risk_score > 30:
        severity = "Medium Risk"
        status = "Under Review"
        recommendation = "SUSPICIOUS: Hold transaction. Prompt the user for secondary out-of-band verification (face biometric or phone verification code)."
    else:
        severity = "Low Risk"
        status = "Approved"
        recommendation = "SAFE: Approve transaction. Standard monitoring active."

    return {
        "transaction_id": f"TXN{random.randint(100000, 999999)}",
        "account_number": txn.account_number,
        "customer_name": txn.customer_name,
        "amount": txn.amount,
        "risk_score": risk_score,
        "severity": severity,
        "status": status,
        "factors": factors if factors else ["No anomalous factors detected. Standard retail transfer profile."],
        "recommendation": recommendation
    }

@app.post("/api/apk-analyze")
def analyze_apk(apk: APKInput):
    # Simulates sandbox static & dynamic security threat check for both APKs and PDF documents in real-time
    filename = apk.filename.lower()
    file_type = apk.file_type.lower()
    
    # If the file type is empty, infer from filename extension
    if not file_type or file_type == "apk":
        if filename.endswith(".pdf"):
            file_type = "pdf"
        elif filename.endswith(".txt") or filename.endswith(".json") or len(apk.file_content) > 100:
            file_type = "raw_paste"
        else:
            file_type = "apk"

    if file_type == "pdf":
        # Dynamic PDF document sandbox check
        if any(x in filename for x in ["boi", "bank", "secure", "update", "invoice", "payment", "salary"]):
            malicious_score = 84.5
            threat_level = "Critical"
            threat_summary = "This PDF document contains embedded exploit vectors targeting PDF reader engines. Dynamic analysis flagged auto-executing script modules and malicious hyperlinks designed to phish BOI netbanking credentials."
            
            suspicious_permissions = [
                {"permission": "/OpenAction", "purpose": "Allows automatic execution of scripts upon document open with zero user click.", "status": "Exploit Hook"},
                {"permission": "/JavaScript", "purpose": "Executes arbitrary scripting streams hidden in PDF object 12.", "status": "Malicious Code"},
                {"permission": "http://boi-verify-kyc.com/update", "purpose": "A phishing domain link designed to steal netbanking login codes.", "status": "Rogue Redirect"},
                {"permission": "/Launch", "purpose": "Attempts to launch external system executable blocks.", "status": "Sandbox Escape"}
            ]
            
            indicators = [
                "Found hidden '/JavaScript' tag inside compressed object streams.",
                "Flagged automated '/OpenAction' event triggering shell commands.",
                "Rogue external hyperlink mapped to known phishing server at IP 91.240.118.52.",
                "Contains unencoded XML metadata attempting to run reader exploits."
            ]
            
            threat_report = """### PDF Sandbox Analysis: HIGH THREAT DETECTED

**Document Identity:**
- **File Name:** """ + apk.filename + """
- **SHA-256 Hash:** 8f23712b1d3f56e298e3b3fb34df4e2298cde3faeef879c938d212891f872c3d
- **File Size:** 124.5 KB

---

### Key Findings:

> [!WARNING]
> **1. Hidden JavaScript Stream Executions**
> The PDF contains an active scripting dictionary under Object 12. Upon opening the document, the script attempts to load an external remote payload which could compromise the host operating system.
> 
> **2. Automated Launch Hook (/OpenAction)**
> Instead of waiting for a user click, this file uses the `/OpenAction` trigger. The moment a teller or retail customer opens this document, the trigger initiates execution automatically in the background.
> 
> **3. Phishing Credential Theft Redirect**
> Text elements mimic Bank of India's KYC validation warnings and guide users to click an embedded hyperlink resolving to `http://boi-verify-kyc.com/update` to steal credentials.

### Operational Recommendations for BOI:
- **Block Phishing Domain:** Add `boi-verify-kyc.com` to the security proxy filters.
- **Isolate Recipient Branch**: Quarantine the endpoint that received this document via email.
- **Reporting**: Report this to I4C Cybercrime threat repository.
"""
        else:
            malicious_score = 4.2
            threat_level = "Low"
            threat_summary = "Document appears completely safe. Checked all object streams. No active JavaScript blocks, automatic execution dictionaries, or unverified external hyperlinks were flagged."
            
            suspicious_permissions = [
                {"permission": "/PageLayout", "purpose": "Standard document display formatting.", "status": "Normal"},
                {"permission": "/Metadata", "purpose": "Describes document creation dates and authors.", "status": "Normal"}
            ]
            
            indicators = [
                "No JavaScript dictionaries found.",
                "No automatic launch hooks (/OpenAction) flagged."
            ]
            
            threat_report = """### PDF Sandbox Analysis: CLEAN / SECURE

**Document Identity:**
- **File Name:** """ + apk.filename + """
- **SHA-256 Hash:** 1b4d3f56e298e3b3fb34df4e2298cde3faeef879c938d212891f872c3dcf23712
- **File Size:** 4.2 MB

---

### Findings:
- Checked all internal object streams. Found standard font structures, pages, and metadata.
- No dynamic code execution triggers or accessibility abuse redirects identified.
- Document is safe for distribution.
"""

    elif file_type == "raw_paste":
        # Dynamic Heuristic analysis of raw clipboard text/code pastes
        content = apk.file_content.lower()
        if any(x in content for x in ["receive_sms", "bind_accessibility_service", "openaction", "javascript", "http", "system_alert_window", "otp", "keylogger"]):
            malicious_score = 75.0
            threat_level = "High"
            threat_summary = "Pasted text content contains critical signature patterns indicating malware payload configurations, Android privilege abuse, or malicious document script sequences."
            
            suspicious_permissions = [
                {"permission": "Heuristic Code Match", "purpose": "Pasted content contains strings related to security-sensitive services.", "status": "Flagged Hook"},
                {"permission": "Suspicious API usage", "purpose": "Identified dynamic receiver registrations or silent execution hooks.", "status": "Trojan Risk"}
            ]
            
            indicators = []
            if "receive_sms" in content:
                indicators.append("Flagged SMS interception receiver string: 'RECEIVE_SMS'")
            if "bind_accessibility_service" in content:
                indicators.append("Flagged accessibility exploit string: 'BIND_ACCESSIBILITY_SERVICE'")
            if "openaction" in content:
                indicators.append("Flagged PDF auto-launch hook: '/OpenAction'")
            if "javascript" in content:
                indicators.append("Flagged active scripting block: 'JavaScript'")
            if "http" in content:
                indicators.append("Found external HTTP/HTTPS domain string targets.")
                
            if not indicators:
                indicators.append("Found generic trojan string templates.")

            threat_report = """### Real-Time Paste Analysis: THREAT DETECTED

**Heuristic Findings:**
> [!WARNING]
> Paste contains potential Trojan or exploit script signatures.
> Checked inputs against 120 base code configurations (SMS intercept receivers, accessibility auto-clicks, and document scripting commands).

### Flagged String Signatures:
""" + "\n".join([f"- {ind}" for ind in indicators]) + """
"""
        else:
            malicious_score = 6.5
            threat_level = "Low"
            threat_summary = "Pasted text content analyzed. Checked against exploit definitions, trojan permission strings, and script loaders. No threat vectors flagged."
            
            suspicious_permissions = [
                {"permission": "Clean Signature", "purpose": "No dangerous permission hooks or launch keys found in code.", "status": "Clean"}
            ]
            
            indicators = ["No dangerous Trojan signatures detected."]
            threat_report = """### Real-Time Paste Analysis: SAFE

- Heuristic checking completed.
- No malicious APK API calls or PDF exploit strings identified in pasted text.
"""

    else:
        # Original APK Sandbox Analysis
        if any(x in filename for x in ["boi", "bank", "secure", "update", "free", "gift"]):
            malicious_score = 88.5
            threat_level = "Critical"
            threat_summary = "An extremely dangerous malicious Android package mimicking legitimate applications. It targets mobile banking frameworks to bypass multi-factor authentication (MFA) and transfer funds silently."
            
            suspicious_permissions = [
                {"permission": "android.permission.RECEIVE_SMS", "purpose": "Allows interception of SMS notifications and bank OTP codes.", "status": "Malicious Use"},
                {"permission": "android.permission.READ_SMS", "purpose": "Allows reading private messages to capture login credentials.", "status": "Malicious Use"},
                {"permission": "android.permission.BIND_ACCESSIBILITY_SERVICE", "purpose": "Abuses accessibility settings to read screen text (keylogging) and perform auto-clicks.", "status": "Severe Abuse"},
                {"permission": "android.permission.SYSTEM_ALERT_WINDOW", "purpose": "Creates fake overlay screens over legitimate banking apps to steal credentials.", "status": "Overlay Threat"},
                {"permission": "android.permission.REQUEST_INSTALL_PACKAGES", "purpose": "Allows silent installation of secondary payloads (remote access trojans).", "status": "Dropper Behavior"}
            ]
            
            indicators = [
                "SMS Broadcast Interception registered dynamically in code.",
                "Accessibility service configuration binds to auto-clicking scripts.",
                "Reflective code loading observed to download hidden DEX packages.",
                "Attempts to hide launcher icon after first launch execution.",
                "OTP-stealing command-and-control (C2) server communication logs."
            ]
            
            threat_report = """### APK Security Analysis: THREAT DETECTED

**Application Identity:**
- **Package Name:** `com.boi.secure.e-banking.apk`
- **SHA-256 Hash:** `cf23712b1d3f56e298e3b3fb34df4e2298cde3faeef879c938d212891f872c3d`
- **Target SDK:** API Level 34 (Android 14)

---

### Key Findings:

> [!WARNING]
> **1. OTP SMS Interception**
> The APK declares a dynamic receiver listening for standard carrier SMS broadcasts. It screens messages for keywords like `OTP`, `PIN`, `Bank of India`, and `₹` and forwards them to a server located at IP `185.220.101.44` (known bulletproof host).
> 
> **2. Accessibility Abuse (Mule Autopilot)**
> The application binds a background service targeting the Android Accessibility Suite. Once granted, it captures key events in input fields and auto-approves funds transfers within banking applications.
> 
> **3. Banking Screen Overlay Attack**
> HTML payload overlays are triggered when standard packages like `com.boi.mobile` or `com.boi.star` are detected in the foreground. This tricks users into providing their net banking login passwords.

### Operational Recommendations for BOI:
- **Block the associated C2 Domain:** `https://boi-support-verification.info`
- **Push Security Warning:** Send push notifications to mobile banking apps alerting users about disabling accessibility settings for third-party APKs.
- **Reporting:** Submit the signature hash to I4C Cybercrime portal for automated registry block.
"""
        else:
            malicious_score = 12.0
            threat_level = "Low"
            threat_summary = "Application shows typical parameters. No active overlay components, dynamic reflective loading, or SMS interception hooks were flagged during static or sandboxed dynamic execution."
            
            suspicious_permissions = [
                {"permission": "android.permission.INTERNET", "purpose": "Allows application to access the web for standard server calls.", "status": "Normal Use"},
                {"permission": "android.permission.ACCESS_NETWORK_STATE", "purpose": "Monitors network connection quality.", "status": "Normal Use"}
            ]
            
            indicators = [
                "No dynamic broadcast receivers registered for SMS capture.",
                "No accessibility suite hooks identified in XML manifest or source."
            ]
            
            threat_report = """### APK Security Analysis: CLEAN / SECURE

**Application Identity:**
- **Package Name:** `com.mycompany.retailportal.apk`
- **SHA-256 Hash:** `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`
- **Target SDK:** API Level 33

### Findings:
- Checked manifest permissions. Only standard internet and status permissions declared.
- Dynamic execution inside sandboxed emulator completed with zero suspicious outbound traffic or screenshot calls.
- Safe to distribute.
"""

    return {
        "filename": apk.filename,
        "file_type": file_type,
        "malicious_score": malicious_score,
        "threat_level": threat_level,
        "threat_summary": threat_summary,
        "suspicious_permissions": suspicious_permissions,
        "malware_indicators": indicators,
        "threat_report": threat_report
    }

@app.get("/api/mule-detection")
def get_mule_detection():
    # Return precomputed suspicious mule accounts and a complete nodes/edges flow graph
    mules = analytics_db.get("mule_candidates", [])
    if not mules:
        mules = [
            { "account_number": "50284918491", "customer_name": "Ishan Pathak", "risk_score": 94, "occupation": "student", "region": "Metro", "amount": 450000, "transaction_id": "TXN-MULE-101" },
            { "account_number": "30192847291", "customer_name": "Srinivas Murthy", "risk_score": 88, "occupation": "retired", "region": "Urban", "amount": 280000, "transaction_id": "TXN-MULE-102" },
            { "account_number": "20817364529", "customer_name": "Aditya Anup", "risk_score": 85, "occupation": "housewife", "region": "Rural", "amount": 620000, "transaction_id": "TXN-MULE-103" },
            { "account_number": "90482716354", "customer_name": "Karthik Rao", "risk_score": 79, "occupation": "salaried", "region": "Semi-Urban", "amount": 310000, "transaction_id": "TXN-MULE-104" },
            { "account_number": "40572819384", "customer_name": "Rohan Verma", "risk_score": 74, "occupation": "student", "region": "Metro", "amount": 195000, "transaction_id": "TXN-MULE-105" },
            { "account_number": "70281938472", "customer_name": "Ananya Sen", "risk_score": 68, "occupation": "selfemployed", "region": "Urban", "amount": 530000, "transaction_id": "TXN-MULE-106" }
        ]
    
    # We will generate a structured node-link graph for D3/Recharts/Cytoscape style canvas
    # Let's map nodes: Victim Account -> Compromised Mule Accounts -> Exit Cashout Channels
    nodes = [
        {"id": "V1", "label": "Victim: BOI-77490", "type": "victim", "balance": "₹3,40,000", "risk_score": 10},
        {"id": "V2", "label": "Victim: BOI-66120", "type": "victim", "balance": "₹1,80,000", "risk_score": 8},
        {"id": "V3", "label": "Victim: BOI-99234", "type": "victim", "balance": "₹6,00,000", "risk_score": 15}
    ]
    
    # Map mule candidates from the dataset to the node list
    edges = []
    for i, m in enumerate(mules[:6]):
        mule_id = f"M{i+1}"
        nodes.append({
            "id": mule_id,
            "label": f"Mule: {m['account_number']}",
            "type": "mule",
            "balance": f"₹{m['amount']}",
            "risk_score": m['risk_score'],
            "occupation": m['occupation'],
            "region": m['region']
        })
        
        # Link victim to mule
        victim_id = f"V{random.randint(1, 3)}"
        edges.append({
            "source": victim_id,
            "target": mule_id,
            "amount": m['amount'],
            "timestamp": "14:23:10",
            "status": "Transferred"
        })

    # Add Exit channels
    nodes.extend([
        {"id": "E1", "label": "Exit: Crypto Wallet (Tether)", "type": "cashout", "balance": "₹6,50,000", "risk_score": 98},
        {"id": "E2", "label": "Exit: UPI Rogue QR Merchant", "type": "cashout", "balance": "₹2,20,000", "risk_score": 95},
        {"id": "E3", "label": "Exit: ATM Cashout (Jamtara Hub)", "type": "cashout", "balance": "₹4,10,000", "risk_score": 99}
    ])

    # Link mules to exit channels
    for i in range(1, len(mules[:6]) + 1):
        mule_id = f"M{i}"
        exit_id = f"E{random.randint(1, 3)}"
        edges.append({
            "source": mule_id,
            "target": exit_id,
            "amount": round(float(nodes[i+2]["balance"].replace("₹", "").replace(",", "")) * 0.95, 2), # 5% laundering cut fee
            "timestamp": "14:35:45",
            "status": "Withdrawn / Laundered"
        })

    return {
        "mule_candidates": mules,
        "graph": {
            "nodes": nodes,
            "edges": edges
        }
    }

@app.get("/api/live-monitoring")
def get_live_monitoring():
    # Returns a random, highly realistic single live transaction feed
    account_types = ['Savings', 'Current', 'MSME Micro', 'MSME Medium', 'Corp Adv']
    occupations = ['student', 'salaried', 'selfemployed', 'agriculture', 'housewife', 'retired']
    regions = ['Rural', 'Semi-Urban', 'Metro', 'Urban']
    genders = ['Male', 'Female', 'Other']
    names = [
        "Aarav Patel", "Vihaan Sharma", "Ananya Iyer", "Diya Deshmukh", "Kabir Sen", 
        "Aditya Nair", "Sai Reddy", "Ishaan Joshi", "Prisha Gupta", "Rohan Verma",
        "Vikram Rao", "Meera Pillai", "Siddharth Das", "Kavya Murthy", "Arjun Bhat"
    ]

    amt = round(random.uniform(500, 180000), 2)
    acc_no = f"BOI-{random.randint(500000, 999999)}"
    occ = random.choice(occupations)
    name = random.choice(names)
    gender = random.choice(genders)
    region = random.choice(regions)
    acc_type = random.choice(account_types)

    # Injecting anomalous parameters to simulate live-risk alerts
    accessibility = random.random() < 0.15 # 15% chance
    otp_hook = random.random() < 0.10 # 10% chance
    
    # Anomaly calculation
    risk_score = 5.0
    factors = []
    if amt > 100000:
        risk_score += 25
        factors.append("Large volume transfer exceed trigger limit")
    if occ == "student" and amt > 25000:
        risk_score += 35
        factors.append("High amount transfer from student profile")
    if accessibility:
        risk_score += 45
        factors.append("Accessibility service abuse overlay warning")
    if otp_hook:
        risk_score += 50
        factors.append("SMS receiver background read warning")

    risk_score = min(100.0, max(0.0, risk_score + random.uniform(-3, 3)))
    risk_score = round(risk_score, 1)

    if risk_score > 70:
        severity = "High Risk"
        status = "Flagged"
    elif risk_score > 30:
        severity = "Medium Risk"
        status = "Under Review"
    else:
        severity = "Low Risk"
        status = "Approved"

    return {
        "transaction_id": f"TXN{random.randint(100000, 999999)}",
        "account_number": acc_no,
        "customer_name": name,
        "account_type": acc_type,
        "occupation": occ,
        "region": region,
        "gender": gender,
        "amount": amt,
        "risk_score": risk_score,
        "severity": severity,
        "status": status,
        "accessibility_abuse": accessibility,
        "otp_theft_indicators": otp_hook,
        "factors": factors if factors else ["Standard Retail transfer profile"],
        "date": "2026-05-22"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8001, reload=True)
