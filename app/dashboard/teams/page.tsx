export default function TeamsPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6 lg:p-10">
      <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Teams</h1>
        <p className="mt-2 text-slate-600">The system is configured for the four required teams.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {['Aqua', 'Emerald', 'Ruby', 'Amber'].map((team) => (
            <div key={team} className="rounded-2xl border border-slate-200 p-5 shadow-sm">
              <p className="text-lg font-semibold text-slate-900">{team}</p>
              <p className="mt-2 text-sm text-slate-500">Total points: 0</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
