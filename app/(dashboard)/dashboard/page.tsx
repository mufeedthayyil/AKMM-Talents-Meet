export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6 lg:p-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">ATMMS Dashboard</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900">Welcome back</h1>
              <p className="mt-2 text-slate-600">Manage teams, students, programmes, assignments, results, and documents in one place.</p>
            </div>
            <div className="rounded-2xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">Role-based workspace ready</div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Students', value: '0' },
            { label: 'Teams', value: '4' },
            { label: 'Programmes', value: '0' },
            { label: 'Assignments', value: '0' }
          ].map((card) => (
            <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">{card.label}</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">{card.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Today’s schedule</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="rounded-2xl border border-slate-200 p-4">No scheduled items yet. Add programme sessions from the management modules.</div>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Quick actions</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <a className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white" href="/dashboard/students">Students</a>
              <a className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700" href="/dashboard/programmes">Programmes</a>
              <a className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700" href="/dashboard/results">Results</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
