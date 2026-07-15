import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="mb-8 space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">ATMMS</p>
          <h1 className="text-3xl font-semibold text-slate-900">Sign in</h1>
          <p className="text-sm text-slate-600">Use your Supabase-authenticated account to continue.</p>
        </div>

        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
            <input className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-0 focus:border-brand-500" placeholder="name@college.edu" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
            <input type="password" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-0 focus:border-brand-500" placeholder="••••••••" />
          </div>
          <button className="w-full rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700">
            Continue
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          Need access? Contact an administrator.
        </div>
        <div className="mt-4 text-center text-sm">
          <Link href="/" className="font-medium text-brand-600">Return home</Link>
        </div>
      </div>
    </main>
  );
}
