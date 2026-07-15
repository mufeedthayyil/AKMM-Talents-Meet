import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-600 via-blue-600 to-slate-900 px-6 py-12 text-white">
      <div className="w-full max-w-5xl rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur md:p-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-100">AKMM Talents Meet Management System</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">A secure, modern platform for managing students, teams, programmes, results, and documents.</h1>
            <p className="max-w-2xl text-lg text-blue-100/90">
              Built with Next.js, TypeScript, Tailwind CSS, and Supabase for reliable Vercel deployment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/login" className="rounded-full bg-white px-6 py-3 font-semibold text-brand-700 transition hover:bg-blue-50">
                Sign in
              </Link>
              <Link href="/dashboard" className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                Open dashboard
              </Link>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-950/40 p-6">
            <h2 className="text-xl font-semibold">Included modules</h2>
            <ul className="mt-4 space-y-3 text-sm text-blue-50">
              <li>• Authentication and role-based access</li>
              <li>• Team and student management</li>
              <li>• Programme scheduling and assignments</li>
              <li>• Results, appeals, and leaderboards</li>
              <li>• Document uploads and ID card generation</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
