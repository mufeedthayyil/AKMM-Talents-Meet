import Link from 'next/link';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="hidden border-r border-slate-200 bg-white/90 p-6 lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">ATMMS</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">Management</h2>
        </div>
        <nav className="mt-8 space-y-2 text-sm font-medium text-slate-600">
          <Link href="/dashboard" className="block rounded-xl px-4 py-3 hover:bg-slate-50">Dashboard</Link>
          <Link href="/dashboard/students" className="block rounded-xl px-4 py-3 hover:bg-slate-50">Students</Link>
          <Link href="/dashboard/teams" className="block rounded-xl px-4 py-3 hover:bg-slate-50">Teams</Link>
          <Link href="/dashboard/programmes" className="block rounded-xl px-4 py-3 hover:bg-slate-50">Programmes</Link>
          <Link href="/dashboard/results" className="block rounded-xl px-4 py-3 hover:bg-slate-50">Results</Link>
          <Link href="/dashboard/appeals" className="block rounded-xl px-4 py-3 hover:bg-slate-50">Appeals</Link>
          <Link href="/dashboard/documents" className="block rounded-xl px-4 py-3 hover:bg-slate-50">Documents</Link>
          <Link href="/dashboard/reports" className="block rounded-xl px-4 py-3 hover:bg-slate-50">Reports</Link>
          <Link href="/dashboard/settings" className="block rounded-xl px-4 py-3 hover:bg-slate-50">Settings</Link>
        </nav>
      </aside>
      <div className="lg:pl-72">{children}</div>
    </div>
  );
}
