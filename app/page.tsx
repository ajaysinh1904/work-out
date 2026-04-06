
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-black dark:bg-black dark:text-zinc-50">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-base font-semibold tracking-tight">
          Work It Out
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-black/[.12] px-4 text-sm font-medium transition-colors hover:bg-black/[.04] dark:border-white/[.2] dark:hover:bg-white/[.06]"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-black/90 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-50/90"
          >
            Register
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6 pb-16 pt-10">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Build better habits.
              <br />
              Track your workouts.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Work It Out helps you log workouts, stay consistent, and improve
              over time. Create an account to get started.
            </p>

            {/* <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-black px-5 text-sm font-medium text-white transition-colors hover:bg-black/90 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-50/90"
              >
                Create account
              </Link>
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-black/[.12] px-5 text-sm font-medium transition-colors hover:bg-black/[.04] dark:border-white/[.2] dark:hover:bg-white/[.06]"
              >
                Sign in
              </Link>
            </div> */}
          </div>

          <div className="rounded-2xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-black">
            <div className="grid gap-4">
              <div className="rounded-xl border border-black/[.08] bg-zinc-50 p-4 dark:border-white/[.145] dark:bg-white/[.04]">
                <div className="text-sm font-medium">Today</div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Upper Body • 45 min
                </div>
              </div>
              <div className="rounded-xl border border-black/[.08] bg-zinc-50 p-4 dark:border-white/[.145] dark:bg-white/[.04]">
                <div className="text-sm font-medium">This week</div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  4 workouts logged
                </div>
              </div>
              <div className="rounded-xl border border-black/[.08] bg-zinc-50 p-4 dark:border-white/[.145] dark:bg-white/[.04]">
                <div className="text-sm font-medium">Consistency</div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Keep your streak going
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
