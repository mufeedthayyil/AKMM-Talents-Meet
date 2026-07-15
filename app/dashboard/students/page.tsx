export default function StudentsPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6 lg:p-10">
      <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">Students</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Student management</h1>
          </div>
          <button className="rounded-full bg-brand-600 px-5 py-3 font-semibold text-white">Import CSV</button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">UID</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Name</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Category</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Team</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-3">UID-001</td>
                <td className="px-4 py-3">Amina Yusuf</td>
                <td className="px-4 py-3">Junior</td>
                <td className="px-4 py-3">Aqua</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
