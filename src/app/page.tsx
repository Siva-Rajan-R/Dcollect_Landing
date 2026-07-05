import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
              D
            </div>
            <span className="text-xl font-semibold tracking-tight">DCollect</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <Link href="#features" className="hover:text-slate-900 transition-colors">Features</Link>
            <Link href="#use-cases" className="hover:text-slate-900 transition-colors">Use Cases</Link>
            <Link href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="http://localhost:5173/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Log in
            </Link>
            <Link 
              href="http://localhost:5173/register" 
              className="inline-flex h-9 items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-slate-800 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-40">
          <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-slate-900 mb-6 leading-[1.1]">
              The database that works the way you do.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Build custom CRM, forms, and workflows in minutes. A premium no-code platform designed for scale, flexibility, and speed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="http://localhost:5173/register" 
                className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-md bg-blue-600 px-8 text-base font-medium text-white shadow hover:bg-blue-700 transition-colors"
              >
                Start building for free
              </Link>
              <Link 
                href="#demo" 
                className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-md border border-slate-200 bg-white px-8 text-base font-medium text-slate-900 shadow-sm hover:bg-slate-50 transition-colors"
              >
                Book a demo
              </Link>
            </div>
          </div>
          
          {/* Hero Image / Mockup */}
          <div className="mt-16 md:mt-24 container mx-auto px-4 md:px-8 relative">
            <div className="rounded-2xl border border-slate-200/60 bg-white/50 p-2 md:p-4 shadow-2xl backdrop-blur-sm max-w-6xl mx-auto">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 aspect-[16/9] flex items-center justify-center">
                <p className="text-slate-400 font-medium">Dashboard Interface Preview</p>
              </div>
            </div>
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-blue-500/20 blur-[120px] rounded-full -z-10 pointer-events-none" />
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-slate-50 border-t border-slate-100">
          <div className="container mx-auto px-4 md:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                Everything you need to run your business
              </h2>
              <p className="text-slate-600 text-lg">
                Stop juggling between spreadsheets, form builders, and CRMs. DCollect brings it all together.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { title: "Dynamic Form Builder", desc: "Drag and drop 30+ field types to create perfectly tailored forms for any use case." },
                { title: "Powerful Data Grids", desc: "View, filter, sort, and manage your records with blazing fast Airtable-like tables." },
                { title: "Role-Based Access", desc: "Granular permissions ensure the right people have access to the right data." },
                { title: "Unlimited Storage", desc: "Securely upload and store files, images, and documents alongside your records." },
                { title: "Custom Workspaces", desc: "Keep your projects organized with completely isolated and customizable workspaces." },
                { title: "Enterprise Security", desc: "Built with security-first architecture including robust JWT authentication and audit logs." }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-600 text-white font-bold text-xs">
              D
            </div>
            <span className="font-semibold text-slate-900">DCollect</span>
          </div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} DCollect Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
