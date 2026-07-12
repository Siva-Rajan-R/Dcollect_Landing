"use client"

import { useState } from "react"
import Link from "next/link"

interface FormField {
  id: string
  label: string
  type: string
  placeholder: string
}

export default function LandingPage() {
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Interactive Showcase States
  const [activeTab, setActiveTab] = useState<"forms" | "qrcodes" | "cards">("forms")
  
  // 1. Form Builder State
  const [formFields, setFormFields] = useState<FormField[]>([
    { id: "1", label: "Full Name", type: "text", placeholder: "John Doe" },
    { id: "2", label: "Email Address", type: "email", placeholder: "john@example.com" },
  ])
  const [newFieldLabel, setNewFieldLabel] = useState("")
  const [newFieldType, setNewFieldType] = useState("text")
  const [submittedForm, setSubmittedForm] = useState(false)
  const [formSubmissions, setFormSubmissions] = useState<Record<string, string>[]>([])
  const [currentSubmission, setCurrentSubmission] = useState<Record<string, string>>({})

  // 2. QR Code State
  const [qrName, setQrName] = useState("Asset Tag #4029")
  const [qrTarget, setQrTarget] = useState("https://dcollect.io/assets/macbook-pro-16")
  const [qrStyle, setQrStyle] = useState("gradient-indigo")
  const [qrGenerated, setQrGenerated] = useState(true)
  const [scansCount, setScansCount] = useState(148)

  // 3. Digital Business Card State
  const [cardFirstName, setCardFirstName] = useState("Alexander")
  const [cardLastName, setCardLastName] = useState("Wright")
  const [cardTitle, setCardTitle] = useState("Principal Solutions Architect")
  const [cardCompany, setCardCompany] = useState("Synthetix Labs")
  const [cardEmail, setCardEmail] = useState("alexander@synthetix.io")
  const [cardPhone, setCardPhone] = useState("+1 (555) 019-2831")
  const [cardTheme, setCardTheme] = useState("bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 border-indigo-500/30")

  // Pricing State
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("yearly")

  // FAQ Accordion State
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  // Interactive Form functions
  const addFormField = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newFieldLabel.trim()) return
    const id = Date.now().toString()
    let placeholder = "Enter details..."
    if (newFieldType === "email") placeholder = "name@company.com"
    if (newFieldType === "number") placeholder = "0"
    
    setFormFields([...formFields, { id, label: newFieldLabel.trim(), type: newFieldType, placeholder }])
    setNewFieldLabel("")
  }

  const removeFormField = (id: string) => {
    setFormFields(formFields.filter(f => f.id !== id))
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmissions([currentSubmission, ...formSubmissions])
    setSubmittedForm(true)
    setTimeout(() => {
      setSubmittedForm(false)
      setCurrentSubmission({})
    }, 3000)
  }

  const handleInputChange = (fieldLabel: string, value: string) => {
    setCurrentSubmission({ ...currentSubmission, [fieldLabel]: value })
  }

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white grid-bg">
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-extrabold text-lg shadow-lg shadow-indigo-500/20">
              D
            </div>
            <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              DCollect
            </span>
          </div>
          
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#playground" className="hover:text-white transition-colors">Playground</Link>
            <Link href="#use-cases" className="hover:text-white transition-colors">Solutions</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="#faq" className="hover:text-white transition-colors">FAQ</Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="http://localhost:5173/login" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link 
              href="http://localhost:5173/register" 
              className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:from-blue-500 hover:to-indigo-500 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-900 bg-slate-950 px-4 py-6 space-y-4">
            <nav className="flex flex-col space-y-3 text-base font-medium text-slate-400">
              <Link href="#features" onClick={() => setMobileMenuOpen(false)} className="hover:text-white transition-colors">Features</Link>
              <Link href="#playground" onClick={() => setMobileMenuOpen(false)} className="hover:text-white transition-colors">Playground</Link>
              <Link href="#use-cases" onClick={() => setMobileMenuOpen(false)} className="hover:text-white transition-colors">Solutions</Link>
              <Link href="#pricing" onClick={() => setMobileMenuOpen(false)} className="hover:text-white transition-colors">Pricing</Link>
              <Link href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-white transition-colors">FAQ</Link>
            </nav>
            <div className="pt-4 border-t border-slate-900 flex flex-col gap-3">
              <Link 
                href="http://localhost:5173/login" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-10 items-center justify-center rounded-lg border border-slate-800 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
              >
                Sign In
              </Link>
              <Link 
                href="http://localhost:5173/register" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-sm font-semibold text-white shadow-md transition-all"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-20 pb-28 lg:pt-32 lg:pb-36">
          {/* Radial Gradient Glows */}
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-indigo-500/10 blur-[130px] rounded-full pointer-events-none" />

          <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-5xl">
            {/* Tagline Announcement */}
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/30 px-3.5 py-1 text-xs md:text-sm font-medium text-indigo-300 mb-8 backdrop-blur-sm animate-pulse-slow">
              <span className="flex h-2 w-2 rounded-full bg-indigo-400"></span>
              <span>Next-Gen Platform for Workspace Operations</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-8 leading-[1.1] max-w-4xl mx-auto">
              The Workspace for <br/>
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Forms, QR Codes & Cards
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Design dynamic forms, track assets via customizable QR codes, deploy NFC-enabled digital business cards, and sync data instantly in custom-isolated team workspaces.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
              <Link 
                href="http://localhost:5173/register" 
                className="w-full sm:w-auto inline-flex h-13 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 text-base font-bold text-white shadow-lg shadow-indigo-500/20 hover:from-blue-500 hover:to-indigo-500 hover:scale-[1.03] active:scale-[0.97] transition-all"
              >
                Launch Your Workspace
              </Link>
              <Link 
                href="#playground" 
                className="w-full sm:w-auto inline-flex h-13 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/50 px-8 text-base font-semibold text-slate-200 shadow-sm hover:bg-slate-900 hover:text-white transition-colors"
              >
                Try the Live Demo
              </Link>
            </div>

            {/* Premium Workspace Dashboard Mockup */}
            <div className="mt-16 md:mt-24 relative max-w-5xl mx-auto">
              <div className="relative rounded-2xl border border-slate-800/80 bg-slate-900/40 p-2 md:p-3 shadow-[0_0_50px_rgba(99,102,241,0.15)] backdrop-blur-md animate-float">
                
                {/* Window header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-slate-900/70 rounded-t-xl">
                  <div className="flex items-center gap-2">
                    <span className="h-3.5 w-3.5 rounded-full bg-rose-500/80 block"></span>
                    <span className="h-3.5 w-3.5 rounded-full bg-amber-500/80 block"></span>
                    <span className="h-3.5 w-3.5 rounded-full bg-emerald-500/80 block"></span>
                    <span className="text-xs text-slate-500 ml-4 font-mono select-none">dcollect-dashboard.io</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-950/60 px-3 py-1 rounded-md border border-slate-800/50">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Live System Connected</span>
                  </div>
                </div>

                {/* Dashboard body mockup */}
                <div className="grid grid-cols-1 md:grid-cols-4 bg-slate-950/80 rounded-b-xl overflow-hidden text-left aspect-[16/10] md:aspect-[16/9.5]">
                  {/* Left Sidebar Mock */}
                  <div className="hidden md:flex flex-col border-r border-slate-900 p-4 space-y-6">
                    <div className="flex items-center gap-2.5 px-2">
                      <div className="h-6 w-6 rounded bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center text-xs">D</div>
                      <span className="font-bold text-sm">Synthetix Labs</span>
                    </div>

                    <div className="space-y-1.5">
                      {[
                        { label: "Dashboard", icon: "📊", active: true },
                        { label: "Forms & Surveys", icon: "📝" },
                        { label: "Smart QR Codes", icon: "🔳" },
                        { label: "Smart Business Cards", icon: "📇" },
                        { label: "Asset Inventories", icon: "📦" },
                        { label: "Workspace Members", icon: "👥" },
                        { label: "Settings", icon: "⚙️" },
                      ].map((item, i) => (
                        <div 
                          key={i} 
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                            item.active 
                              ? "bg-indigo-600/10 text-indigo-400 border border-indigo-500/20" 
                              : "text-slate-500 hover:text-slate-200 hover:bg-slate-900/40"
                          }`}
                        >
                          <span>{item.icon}</span>
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Main Grid Content Area */}
                  <div className="col-span-1 md:col-span-3 p-4 md:p-6 overflow-y-auto space-y-6">
                    {/* Header line */}
                    <div className="flex justify-between items-center pb-4 border-b border-slate-900">
                      <div>
                        <h3 className="text-lg font-bold text-white">Operations Overview</h3>
                        <p className="text-xs text-slate-500">Real-time telemetry and activity data</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-slate-300">Last 30 Days</span>
                      </div>
                    </div>

                    {/* Stats boxes */}
                    <div className="grid grid-cols-3 gap-3 md:gap-4">
                      {[
                        { label: "Active Forms", count: "12", change: "+4 this week", color: "text-blue-400" },
                        { label: "QR Code Scans", count: "4,829", change: "+12.4% MoM", color: "text-emerald-400" },
                        { label: "Cards Active", count: "37", change: "100% online", color: "text-indigo-400" },
                      ].map((stat, i) => (
                        <div key={i} className="bg-slate-900/60 border border-slate-900 p-3.5 rounded-xl">
                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">{stat.label}</span>
                          <span className="text-xl md:text-2xl font-black text-white block mb-0.5">{stat.count}</span>
                          <span className={`text-[10px] ${stat.color} font-medium`}>{stat.change}</span>
                        </div>
                      ))}
                    </div>

                    {/* Interactive element simulation preview */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Active Submissions */}
                      <div className="bg-slate-900/40 border border-slate-900/80 rounded-xl p-4">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Recent Form Submissions</h4>
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                        </div>
                        <div className="space-y-2">
                          {[
                            { title: "Hardware Request", user: "Sarah Jenkins", time: "2 min ago" },
                            { title: "Incident Report", user: "Michael Chen", time: "18 min ago" },
                            { title: "Guest Access Log", user: "Visitor #802", time: "1 hr ago" },
                          ].map((sub, i) => (
                            <div key={i} className="flex justify-between items-center text-xs bg-slate-950/50 p-2.5 rounded-lg border border-slate-900/50">
                              <div>
                                <span className="font-semibold text-slate-200 block">{sub.title}</span>
                                <span className="text-[10px] text-slate-500">by {sub.user}</span>
                              </div>
                              <span className="text-[10px] text-slate-500">{sub.time}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* QR Scans Map Simulation */}
                      <div className="bg-slate-900/40 border border-slate-900/80 rounded-xl p-4 flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Scan Demographics</h4>
                          <span className="text-[10px] text-indigo-400 font-semibold">Live Feed</span>
                        </div>
                        
                        <div className="flex-1 flex flex-col justify-center space-y-2">
                          {[
                            { region: "North America", scans: 2940, pct: "61%" },
                            { region: "European Union", scans: 1210, pct: "25%" },
                            { region: "Asia Pacific", scans: 679, pct: "14%" },
                          ].map((reg, i) => (
                            <div key={i} className="space-y-1">
                              <div className="flex justify-between text-xs font-medium">
                                <span className="text-slate-400">{reg.region}</span>
                                <span className="text-slate-300">{reg.pct} ({reg.scans})</span>
                              </div>
                              <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${
                                    i === 0 ? "bg-indigo-500" : i === 1 ? "bg-blue-500" : "bg-purple-500"
                                  }`}
                                  style={{ width: reg.pct }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Blur elements behind dashboard */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105%] h-[105%] bg-gradient-to-r from-blue-500/5 via-indigo-500/10 to-purple-500/5 blur-[80px] -z-10 rounded-2xl pointer-events-none" />
            </div>
          </div>
        </section>

        {/* Feature Deep Dive */}
        <section id="features" className="py-24 bg-slate-950/60 border-t border-slate-900 relative">
          <div className="container mx-auto px-4 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest block mb-3">Enterprise-Grade Features</span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Engineered for speed, scale & ease
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Replace fragmented subscriptions. Get no-code forms, trackable secure QR codes, and smart digital identity cards under a unified operations console.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  title: "Dynamic Form Constructor",
                  desc: "Assemble drag-and-drop fields, setup dynamic rules, and embed public submittable forms instantly. Built-in validation rules included.",
                  icon: (
                    <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  ),
                  tag: "No-Code"
                },
                {
                  title: "Dynamic Smart QR Codes",
                  desc: "Generate tracking QR codes linked to asset routes, forms, or custom pages. Redirect the destination link remotely anytime without replacing printed codes.",
                  icon: (
                    <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                  ),
                  tag: "Smart Track"
                },
                {
                  title: "Smart Contactless Cards",
                  desc: "Manage NFC business cards, customer loyalty cards, or team member access badges. Updates sync wirelessly; users scan to add to contacts instantly.",
                  icon: (
                    <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  ),
                  tag: "Contactless"
                },
                {
                  title: "Asset & Inventory Vaults",
                  desc: "Keep records of company hardware, tools, or physical inventory. Sync items directly to QR trackers or check-out logs seamlessly.",
                  icon: (
                    <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  ),
                  tag: "Sync Ready"
                },
                {
                  title: "Isolated Custom Workspaces",
                  desc: "Group assets, cards, and forms into dedicated department workspaces. Restrict access with granular admin/editor/viewer roles.",
                  icon: (
                    <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  ),
                  tag: "Multi-tenant"
                },
                {
                  title: "Built-In Automation & Tasks",
                  desc: "Set tasks based on form submissions, trigger status notifications, or assign team follow-ups automatically within the platform.",
                  icon: (
                    <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 00-2 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  ),
                  tag: "Automation"
                }
              ].map((feat, i) => (
                <div key={i} className="glass-card p-8 rounded-2xl border border-slate-900 text-left flex flex-col justify-between">
                  <div>
                    <div className="h-12 w-12 rounded-xl bg-slate-900 flex items-center justify-center mb-6 border border-slate-800 shadow-inner">
                      {feat.icon}
                    </div>
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-2">{feat.tag}</span>
                    <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{feat.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {feat.desc}
                    </p>
                  </div>
                  <Link href="http://localhost:5173/register" className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-indigo-400 transition-colors mt-auto">
                    <span>Configure Workspace</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Playground Showcase */}
        <section id="playground" className="py-24 bg-slate-950 border-t border-slate-900 relative">
          <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-blue-500/5 blur-[130px] rounded-full pointer-events-none" />
          
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest block mb-3">Live Playground</span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Interact with DCollect
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Experience the editor interface right now. Choose a tool below to modify settings and preview output instantly.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center p-1 rounded-xl bg-slate-900/60 border border-slate-900 max-w-md mx-auto mb-12">
              <button 
                onClick={() => setActiveTab("forms")}
                className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === "forms" 
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                📝 Form Builder
              </button>
              <button 
                onClick={() => setActiveTab("qrcodes")}
                className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === "qrcodes" 
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🔳 QR Generator
              </button>
              <button 
                onClick={() => setActiveTab("cards")}
                className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === "cards" 
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                📇 Card Designer
              </button>
            </div>

            {/* Tab Contents */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-900/20 border border-slate-900 p-4 md:p-8 rounded-2xl backdrop-blur-sm max-w-5xl mx-auto">
              
              {/* Tab 1: Form Builder */}
              {activeTab === "forms" && (
                <>
                  {/* Left panel: Form editor controls */}
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">Add Form Field</h3>
                      <p className="text-xs text-slate-500">Configure parameters for custom inputs</p>
                    </div>
                    
                    <form onSubmit={addFormField} className="space-y-4">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Field Label</label>
                        <input 
                          type="text" 
                          value={newFieldLabel}
                          onChange={(e) => setNewFieldLabel(e.target.value)}
                          placeholder="e.g. Company Name, Phone"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                      </div>
                      
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Input Type</label>
                        <select 
                          value={newFieldType}
                          onChange={(e) => setNewFieldType(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        >
                          <option value="text">Text Input</option>
                          <option value="email">Email Input</option>
                          <option value="number">Number Input</option>
                        </select>
                      </div>

                      <button 
                        type="submit"
                        className="w-full h-9 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                      >
                        <span>➕ Add to Form</span>
                      </button>
                    </form>

                    <div className="pt-4 border-t border-slate-900">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-3">Form Fields</label>
                      <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                        {formFields.map((field) => (
                          <div key={field.id} className="flex justify-between items-center bg-slate-950 border border-slate-900 p-2.5 rounded-lg text-xs">
                            <div className="flex items-center gap-2">
                              <span className="text-slate-500 font-bold font-mono">::</span>
                              <span className="text-slate-200 font-medium">{field.label}</span>
                              <span className="text-[9px] bg-slate-900 border border-slate-800 text-slate-500 px-1.5 py-0.5 rounded uppercase font-bold">{field.type}</span>
                            </div>
                            <button 
                              onClick={() => removeFormField(field.id)}
                              className="text-slate-600 hover:text-rose-400 transition-colors"
                            >
                              ❌
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right panel: Form live preview */}
                  <div className="lg:col-span-7 bg-slate-950/60 border border-slate-900/60 rounded-xl p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-6 pb-3 border-b border-slate-900">
                        <div>
                          <h4 className="text-sm font-bold text-slate-200">Customer Feedback survey</h4>
                          <span className="text-[10px] text-slate-500">Live preview (Submittable)</span>
                        </div>
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      </div>

                      {submittedForm ? (
                        <div className="py-12 text-center space-y-3">
                          <div className="h-12 w-12 rounded-full bg-emerald-950/50 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-xl animate-bounce">
                            ✓
                          </div>
                          <h5 className="text-sm font-bold text-white">Record Submitted Successfully</h5>
                          <p className="text-xs text-slate-500 max-w-xs mx-auto">This submission mock response was captured and logs automatically in the DCollect backend database.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleFormSubmit} className="space-y-4">
                          {formFields.map((field) => (
                            <div key={field.id} className="space-y-1.5">
                              <label className="text-[11px] font-bold text-slate-400 tracking-wide block">{field.label}</label>
                              <input 
                                type={field.type}
                                placeholder={field.placeholder}
                                value={currentSubmission[field.label] || ""}
                                onChange={(e) => handleInputChange(field.label, e.target.value)}
                                required
                                className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-700 focus:outline-none focus:border-indigo-600 transition-colors"
                              />
                            </div>
                          ))}
                          
                          <button 
                            type="submit"
                            className="w-full h-10 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-600/20"
                          >
                            Submit Record
                          </button>
                        </form>
                      )}
                    </div>

                    <div className="pt-4 mt-6 border-t border-slate-900 flex justify-between items-center text-[10px] text-slate-600">
                      <span>Powered by DCollect Forms Engine</span>
                      <span className="font-mono">SECURE HTTPS</span>
                    </div>
                  </div>
                </>
              )}

              {/* Tab 2: Smart QR Code */}
              {activeTab === "qrcodes" && (
                <>
                  {/* Left panel: QR editor controls */}
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">QR Code Settings</h3>
                      <p className="text-xs text-slate-500">Configure redirect route targets</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Asset Tracker Name</label>
                        <input 
                          type="text" 
                          value={qrName}
                          onChange={(e) => setQrName(e.target.value)}
                          placeholder="e.g. MacBook Pro 16"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Redirect URL</label>
                        <input 
                          type="text" 
                          value={qrTarget}
                          onChange={(e) => setQrTarget(e.target.value)}
                          placeholder="https://example.com/target"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Theme Preset</label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: "gradient-indigo", label: "Indigo" },
                            { id: "gradient-emerald", label: "Emerald" },
                            { id: "classic-dark", label: "Classic" }
                          ].map((theme) => (
                            <button
                              key={theme.id}
                              onClick={() => setQrStyle(theme.id)}
                              className={`py-2 text-[10px] font-bold rounded-lg border transition-all ${
                                qrStyle === theme.id 
                                  ? "bg-slate-800 border-indigo-500 text-white" 
                                  : "bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300"
                              }`}
                            >
                              {theme.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2">
                        <button 
                          onClick={() => {
                            setQrGenerated(false)
                            setTimeout(() => {
                              setQrGenerated(true)
                              setScansCount(scansCount + 1)
                            }, 500)
                          }}
                          className="w-full h-9 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-xs font-bold hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md shadow-indigo-600/10"
                        >
                          Update QR Link Target
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right panel: QR live preview */}
                  <div className="lg:col-span-7 bg-slate-950/60 border border-slate-900/60 rounded-xl p-6 flex flex-col items-center justify-between">
                    <div className="w-full flex justify-between items-center mb-6 pb-3 border-b border-slate-900">
                      <div>
                        <h4 className="text-sm font-bold text-slate-200">Asset Label Badge</h4>
                        <span className="text-[10px] text-slate-500">Auto-generated vector asset tag</span>
                      </div>
                      <span className="text-[10px] font-bold bg-indigo-950 text-indigo-400 border border-indigo-950 px-2 py-0.5 rounded">DYNAMIC REDIRECT</span>
                    </div>

                    {!qrGenerated ? (
                      <div className="h-44 w-44 flex items-center justify-center">
                        <span className="h-6 w-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></span>
                      </div>
                    ) : (
                      <div className="flex flex-col md:flex-row items-center gap-6 py-4">
                        {/* Custom SVG QR Code */}
                        <div className={`p-4 rounded-xl border ${
                          qrStyle === "gradient-indigo" 
                            ? "bg-gradient-to-tr from-slate-900 to-indigo-950/50 border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.1)]" 
                            : qrStyle === "gradient-emerald"
                            ? "bg-gradient-to-tr from-slate-900 to-emerald-950/50 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                            : "bg-slate-950 border-slate-800"
                        }`}>
                          <svg className="w-36 h-36" viewBox="0 0 100 100" fill="currentColor">
                            {/* Position Detection Outer Top-Left */}
                            <path d="M 0 0 h 30 v 30 h -30 z M 10 10 h 10 v 10 h -10 z" className={qrStyle === "gradient-indigo" ? "text-indigo-400" : qrStyle === "gradient-emerald" ? "text-emerald-400" : "text-white"} />
                            {/* Position Detection Outer Top-Right */}
                            <path d="M 70 0 h 30 v 30 h -30 z M 80 10 h 10 v 10 h -10 z" className={qrStyle === "gradient-indigo" ? "text-indigo-400" : qrStyle === "gradient-emerald" ? "text-emerald-400" : "text-white"} />
                            {/* Position Detection Outer Bottom-Left */}
                            <path d="M 0 70 h 30 v 30 h -30 z M 10 80 h 10 v 10 h -10 z" className={qrStyle === "gradient-indigo" ? "text-indigo-400" : qrStyle === "gradient-emerald" ? "text-emerald-400" : "text-white"} />
                            
                            {/* Mock QR data bits */}
                            <path d="M 40 0 h 10 v 10 h -10 z M 50 10 h 10 v 10 h -10 z M 40 20 h 10 v 10 h -10 z M 60 20 h 10 v 10 h -10 z" className="text-slate-500" />
                            <path d="M 30 40 h 10 v 10 h -10 z M 50 40 h 10 v 10 h -10 z M 80 40 h 10 v 10 h -10 z M 90 50 h 10 v 10 h -10 z" className="text-slate-500" />
                            <path d="M 0 50 h 10 v 10 h -10 z M 20 50 h 10 v 10 h -10 z M 40 60 h 10 v 10 h -10 z M 70 60 h 10 v 10 h -10 z" className="text-slate-500" />
                            <path d="M 50 80 h 10 v 10 h -10 z M 60 70 h 10 v 10 h -10 z M 80 80 h 10 v 10 h -10 z M 90 90 h 10 v 10 h -10 z" className="text-slate-500" />
                          </svg>
                        </div>

                        <div className="space-y-3 text-left">
                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Asset Identity</span>
                            <h5 className="text-sm font-bold text-white leading-tight">{qrName}</h5>
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Redirect Target</span>
                            <span className="text-xs text-indigo-400 font-mono block break-all max-w-[200px] overflow-hidden truncate">{qrTarget}</span>
                          </div>
                          <div className="flex gap-4">
                            <div>
                              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Analytics</span>
                              <span className="text-xs font-bold text-white">{scansCount} scans</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Status</span>
                              <span className="text-xs font-bold text-emerald-400">Active</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="w-full flex items-center justify-between border-t border-slate-900 pt-4 text-[10px] text-slate-600">
                      <span>DCollect Redirect Service v2</span>
                      <span className="font-mono">HTTPS Target Status: 200 OK</span>
                    </div>
                  </div>
                </>
              )}

              {/* Tab 3: Digital Business Card */}
              {activeTab === "cards" && (
                <>
                  {/* Left panel: Card editor controls */}
                  <div className="lg:col-span-5 space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">Card Metadata</h3>
                      <p className="text-xs text-slate-500">Edit business card profile data</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">First Name</label>
                        <input 
                          type="text" 
                          value={cardFirstName}
                          onChange={(e) => setCardFirstName(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Last Name</label>
                        <input 
                          type="text" 
                          value={cardLastName}
                          onChange={(e) => setCardLastName(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Job Title</label>
                      <input 
                        type="text" 
                        value={cardTitle}
                        onChange={(e) => setCardTitle(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Company</label>
                      <input 
                        type="text" 
                        value={cardCompany}
                        onChange={(e) => setCardCompany(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Email</label>
                      <input 
                        type="email" 
                        value={cardEmail}
                        onChange={(e) => setCardEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Phone</label>
                      <input 
                        type="text" 
                        value={cardPhone}
                        onChange={(e) => setCardPhone(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Card Accent Gradient</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { theme: "bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 border-indigo-500/30", label: "Royal Indigo" },
                          { theme: "bg-gradient-to-tr from-slate-900 via-emerald-950 to-slate-900 border-emerald-500/30", label: "Emerald Mint" },
                          { theme: "bg-gradient-to-tr from-slate-900 via-amber-950 to-slate-900 border-amber-500/30", label: "Sunset Gold" },
                        ].map((item, i) => (
                          <button
                            key={i}
                            onClick={() => setCardTheme(item.theme)}
                            className={`py-1.5 text-[9px] font-bold rounded-lg border transition-all ${
                              cardTheme === item.theme 
                                ? "border-white/50 text-white" 
                                : "border-slate-900 text-slate-500 hover:text-slate-300"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right panel: Card live preview */}
                  <div className="lg:col-span-7 bg-slate-950/60 border border-slate-900/60 rounded-xl p-4 md:p-6 flex flex-col justify-between items-center">
                    <div className="w-full flex justify-between items-center mb-6 pb-3 border-b border-slate-900">
                      <div>
                        <h4 className="text-sm font-bold text-slate-200">Contactless VCard Profile</h4>
                        <span className="text-[10px] text-slate-500">Live preview (Mobile Layout mockup)</span>
                      </div>
                      <span className="text-[10px] font-bold bg-purple-950 text-purple-400 border border-purple-950 px-2 py-0.5 rounded">NFC ENABLED</span>
                    </div>

                    {/* Business Card Render */}
                    <div className={`w-full max-w-sm rounded-xl p-5 md:p-6 border shadow-2xl relative overflow-hidden transition-all ${cardTheme}`}>
                      
                      {/* Logo and NFC Icon */}
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-1.5">
                          <div className="h-5 w-5 bg-white text-slate-950 font-black flex items-center justify-center text-[10px] rounded">D</div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">DCollect Card</span>
                        </div>
                        
                        {/* Wave NFC Icon */}
                        <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M12 20a8 8 0 0 0 8-8V8M8 12a4 4 0 0 1 4-4" />
                          <circle cx="12" cy="12" r="1" />
                        </svg>
                      </div>

                      {/* User metadata */}
                      <div className="space-y-4">
                        <div>
                          <h5 className="text-lg font-black text-white leading-tight">
                            {cardFirstName || "First"} {cardLastName || "Last"}
                          </h5>
                          <span className="text-xs text-indigo-400 font-medium">{cardTitle || "Title"}</span>
                        </div>

                        <div className="text-[10px] text-slate-400 font-medium">
                          {cardCompany && <div className="flex items-center gap-1.5 mb-1"><span className="text-slate-600">🏢</span> <span>{cardCompany}</span></div>}
                          {cardEmail && <div className="flex items-center gap-1.5 mb-1"><span className="text-slate-600">✉</span> <span>{cardEmail}</span></div>}
                          {cardPhone && <div className="flex items-center gap-1.5"><span className="text-slate-600">📞</span> <span>{cardPhone}</span></div>}
                        </div>
                      </div>

                      {/* Card chip design element */}
                      <div className="absolute right-6 bottom-6 opacity-10">
                        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 100 100">
                          <rect width="100" height="100" rx="10" />
                        </svg>
                      </div>
                    </div>

                    <div className="w-full flex items-center justify-between border-t border-slate-900 pt-4 text-[10px] text-slate-600">
                      <span>DCollect NFC Chip Protocol v4</span>
                      <span className="font-mono">Ready to write to NFC Tag</span>
                    </div>
                  </div>
                </>
              )}

            </div>
          </div>
        </section>

        {/* Use Cases Toggles */}
        <section id="use-cases" className="py-24 bg-slate-950/60 border-t border-slate-900 relative">
          <div className="container mx-auto px-4 md:px-8 max-w-5xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest block mb-3">Industries & Use Cases</span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Tailored for every industry
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                See how different departments and business types scale their operation workflow with DCollect.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "IT Equipment & Assets",
                  desc: "Print smart QR stickers and paste them onto hardware. Staff scan to log repair actions, report damages, or update ownership state instantly inside the workspace database.",
                  tags: ["Hardware Logs", "Equipment Tracking", "Quick Audits"]
                },
                {
                  title: "Events & Digital Networking",
                  desc: "Equip event coordinators and members with NFC-enabled smart cards. Guests tap the card on their phones to view digital contact business profiles and register via lead capture forms.",
                  tags: ["Lead Capture", "Event Check-Ins", "Instant VCard"]
                },
                {
                  title: "Field Operations & Inspections",
                  desc: "Generate offline-ready forms linked to site QR codes. Inspectors scan code, fill custom inspection forms on location, and sync data back to team records dynamically.",
                  tags: ["Construction Logs", "Facility Audits", "Custom Reports"]
                },
                {
                  title: "Retail & Customer Engagement",
                  desc: "Configure QR cards placed on counters or shipments. Direct consumers to customer feedback forms, product registrations, or support tickets with smart URL analytics tracking.",
                  tags: ["Loyalty Badges", "Support Tickets", "Telemetry"]
                }
              ].map((item, i) => (
                <div key={i} className="glass-card p-8 rounded-2xl border border-slate-900 text-left flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {item.tags.map((tag, j) => (
                      <span key={j} className="text-[10px] font-bold bg-slate-900 border border-slate-800 text-indigo-400 px-2.5 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Calculator */}
        <section id="pricing" className="py-24 bg-slate-950 border-t border-slate-900 relative">
          <div className="container mx-auto px-4 md:px-8 max-w-5xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest block mb-3">Transparent Pricing</span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Simple, transparent plans
              </h2>
              <p className="text-slate-400 text-base leading-relaxed mb-8">
                Choose a plan tailored to your team scale. Save up to 20% when billing annually.
              </p>

              {/* Billing Cycle Selector Toggle */}
              <div className="inline-flex items-center p-1 rounded-xl bg-slate-900/60 border border-slate-900">
                <button
                  onClick={() => setBillingPeriod("monthly")}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                    billingPeriod === "monthly" 
                      ? "bg-slate-800 text-white" 
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  Monthly billing
                </button>
                <button
                  onClick={() => setBillingPeriod("yearly")}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                    billingPeriod === "yearly" 
                      ? "bg-slate-800 text-white" 
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <span>Yearly billing</span>
                  <span className="text-[9px] bg-indigo-950 text-indigo-400 border border-indigo-900 px-1.5 py-0.5 rounded font-black uppercase">Save 20%</span>
                </button>
              </div>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid md:grid-cols-3 gap-8 items-stretch">
              {[
                {
                  name: "Developer Free",
                  desc: "Ideal for testing workflows and hobby projects",
                  priceMonthly: 0,
                  priceYearly: 0,
                  features: [
                    "1 Active isolated workspace",
                    "3 Custom forms & 100 entries/mo",
                    "5 Trackable QR code redirect targets",
                    "2 Custom digital business cards",
                    "50MB Shared document storage",
                    "Standard community support"
                  ],
                  actionText: "Get Started Free",
                  actionLink: "http://localhost:5173/register",
                  popular: false
                },
                {
                  name: "Pro Team",
                  desc: "Perfect for fast-growing groups & operational scale",
                  priceMonthly: 29,
                  priceYearly: 23,
                  features: [
                    "Unlimited isolated workspaces",
                    "Unlimited forms & submissions",
                    "Unlimited QR code redirect targets",
                    "Up to 25 active digital business cards",
                    "10GB Premium cloud document storage",
                    "Real-time QR scan tracking analytics",
                    "Priority developer support"
                  ],
                  actionText: "Start 14-Day Free Trial",
                  actionLink: "http://localhost:5173/register",
                  popular: true
                },
                {
                  name: "Enterprise",
                  desc: "For large companies requiring custom access control",
                  priceMonthly: 99,
                  priceYearly: 79,
                  features: [
                    "Everything in Pro Team plan",
                    "Unlimited digital business cards",
                    "Dedicated asset backup nodes",
                    "SSO & SAML authentication integration",
                    "API access tokens & custom webhook triggers",
                    "99.9% SLA uptime guarantee",
                    "Dedicated account manager support"
                  ],
                  actionText: "Contact Sales",
                  actionLink: "http://localhost:5173/register",
                  popular: false
                }
              ].map((tier, i) => (
                <div 
                  key={i} 
                  className={`glass-card p-8 rounded-2xl border text-left flex flex-col justify-between relative ${
                    tier.popular 
                      ? "border-indigo-500 bg-slate-900/50 shadow-[0_0_40px_rgba(99,102,241,0.15)] md:scale-[1.03]" 
                      : "border-slate-900 bg-slate-900/20"
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-400">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-white mb-1.5">{tier.name}</h3>
                      <p className="text-xs text-slate-500 leading-normal">{tier.desc}</p>
                    </div>

                    <div className="mb-6 flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-white">$</span>
                      <span className="text-5xl font-black text-white tracking-tight">
                        {billingPeriod === "yearly" ? tier.priceYearly : tier.priceMonthly}
                      </span>
                      <span className="text-slate-500 text-xs">/month</span>
                    </div>

                    <div className="space-y-3.5 border-t border-slate-900 pt-6 mb-8">
                      {tier.features.map((feature, j) => (
                        <div key={j} className="flex items-start gap-2.5 text-xs text-slate-400">
                          <span className="text-emerald-400 font-bold">✓</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link 
                    href={tier.actionLink} 
                    className={`w-full h-11 inline-flex items-center justify-center rounded-xl text-xs font-bold transition-all ${
                      tier.popular 
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-indigo-600/10" 
                        : "bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800"
                    }`}
                  >
                    {tier.actionText}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Accordion FAQ */}
        <section id="faq" className="py-24 bg-slate-950/60 border-t border-slate-900 relative">
          <div className="container mx-auto px-4 md:px-8 max-w-4xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest block mb-3">FAQ</span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Find quick answers to common inquiries about DCollect workspace operations.
              </p>
            </div>

            <div className="space-y-4 max-w-3xl mx-auto">
              {[
                {
                  q: "What is DCollect and what operations does it support?",
                  a: "DCollect is an all-in-one operations database. It lets you create custom data collection forms, generate smart QR tags (with editable target links for equipment/inventory tracking), and manage digital NFC-enabled business cards in collaborative team workspaces."
                },
                {
                  q: "How do dynamic QR code redirects work?",
                  a: "Once you print or publish a QR code, you can update its target URL from the DCollect dashboard at any time. When users scan the physical QR, they are dynamically redirected to the updated route. This saves you from reprinting tags when assets move or forms change."
                },
                {
                  q: "Are the digital business cards NFC compatible?",
                  a: "Yes! Any standard NFC card or tag can be programmed with your DCollect card URL. When a phone is tapped against the NFC card, the browser opens your custom business profile instantly, allowing the recipient to click to download a VCard file containing all your contact parameters."
                },
                {
                  q: "What are isolated workspaces?",
                  a: "Workspaces allow complete isolation of your operations. If you run multiple projects or department assets, you can create separate workspaces for each. You can then invite members and set access control parameters (Admin, Editor, Viewer) specific to each workspace."
                },
                {
                  q: "Can I upgrade, downgrade or cancel my plan anytime?",
                  a: "Yes. All upgrades and downgrades are prorated immediately. You can cancel your subscription at any time, which will downgrade your team workspace parameters back to the free tier level at the end of the current billing cycle."
                }
              ].map((item, i) => (
                <div key={i} className="bg-slate-900/25 border border-slate-900 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full px-6 py-4 flex justify-between items-center text-left text-sm font-bold text-white hover:bg-slate-900/30 transition-colors focus:outline-none"
                  >
                    <span>{item.q}</span>
                    <span className={`text-xs text-indigo-400 font-bold transition-transform ${expandedFaq === i ? "rotate-180" : ""}`}>
                      ▼
                    </span>
                  </button>
                  {expandedFaq === i && (
                    <div className="px-6 pb-5 pt-1 text-slate-400 text-xs leading-relaxed border-t border-slate-900 bg-slate-950/20">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-blue-600/10 to-indigo-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

          <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl relative z-10">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-6">
              Ready to streamline your business?
            </h2>
            <p className="text-slate-400 text-base max-w-xl mx-auto mb-10 leading-relaxed">
              Join teams who use DCollect to handle assets, collect feedback, share business profiles, and automate task boards.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm mx-auto">
              <Link 
                href="http://localhost:5173/register" 
                className="w-full h-12 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/20 hover:from-blue-500 hover:to-indigo-500 hover:scale-[1.03] transition-all"
              >
                Get Started For Free
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-16">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 text-left">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-extrabold text-xs">D</div>
                <span className="font-bold text-white text-sm">DCollect</span>
              </div>
              <p className="text-xs text-slate-500 leading-normal max-w-xs">
                The operations database managing your physical and digital workflows with forms, QR routing, and NFC card keys.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Products</h4>
              <ul className="space-y-2 text-xs text-slate-500 font-medium">
                <li><Link href="#playground" className="hover:text-slate-300">Form Construction</Link></li>
                <li><Link href="#playground" className="hover:text-slate-300">Dynamic QR Routing</Link></li>
                <li><Link href="#playground" className="hover:text-slate-300">Contactless VCards</Link></li>
                <li><Link href="http://localhost:5173/register" className="hover:text-slate-300">Team Workspaces</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Solutions</h4>
              <ul className="space-y-2 text-xs text-slate-500 font-medium">
                <li><Link href="#use-cases" className="hover:text-slate-300">Hardware & Equipment</Link></li>
                <li><Link href="#use-cases" className="hover:text-slate-300">Exhibitions & Events</Link></li>
                <li><Link href="#use-cases" className="hover:text-slate-300">Field Inspections</Link></li>
                <li><Link href="#use-cases" className="hover:text-slate-300">Loyalty Programs</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Security</h4>
              <ul className="space-y-2 text-xs text-slate-500 font-medium">
                <li><Link href="http://localhost:5173/register" className="hover:text-slate-300">Isolated Storage</Link></li>
                <li><Link href="http://localhost:5173/register" className="hover:text-slate-300">Granular Roles</Link></li>
                <li><Link href="http://localhost:5173/register" className="hover:text-slate-300">Access Tokens</Link></li>
                <li><Link href="http://localhost:5173/register" className="hover:text-slate-300">SLA & Security Audit</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600">
            <p>© {new Date().getFullYear()} DCollect Inc. All rights reserved.</p>
            <div className="flex gap-6 font-medium">
              <Link href="http://localhost:5173/register" className="hover:text-slate-400">Terms of Service</Link>
              <Link href="http://localhost:5173/register" className="hover:text-slate-400">Privacy Policy</Link>
              <Link href="http://localhost:5173/register" className="hover:text-slate-400">Security Center</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
