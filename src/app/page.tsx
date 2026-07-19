import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#1F2B24] text-[#F1EFE7]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@500&display=swap');
        @keyframes shiftly-swap-left {
          0% { transform: translate(0, 0) rotate(0deg); }
          100% { transform: translate(0, 92px) rotate(-2deg); }
        }
        @keyframes shiftly-swap-right {
          0% { transform: translate(0, 92px) rotate(2deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        @keyframes shiftly-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        @keyframes shiftly-rise {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .shiftly-font-display { font-family: 'Space Grotesk', sans-serif; }
        .shiftly-font-mono { font-family: 'IBM Plex Mono', monospace; }
        .shiftly-swap-left { animation: shiftly-swap-left 0.9s cubic-bezier(.2,.8,.2,1) 0.4s both; }
        .shiftly-swap-right { animation: shiftly-swap-right 0.9s cubic-bezier(.2,.8,.2,1) 0.4s both; }
        .shiftly-pulse { animation: shiftly-pulse 1.8s ease-in-out infinite; }
        .shiftly-rise-1 { animation: shiftly-rise 0.6s ease-out 0.1s both; }
        .shiftly-rise-2 { animation: shiftly-rise 0.6s ease-out 0.25s both; }
        .shiftly-rise-3 { animation: shiftly-rise 0.6s ease-out 0.4s both; }
        @media (prefers-reduced-motion: reduce) {
          .shiftly-swap-left, .shiftly-swap-right, .shiftly-pulse,
          .shiftly-rise-1, .shiftly-rise-2, .shiftly-rise-3 { animation: none !important; }
        }
      `}</style>

      <header className="border-b border-[#F1EFE7]/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <p className="shiftly-font-display text-lg font-semibold tracking-tight">Shiftly</p>
          <nav className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-[#F1EFE7]/70 transition hover:text-[#F1EFE7]">Log in</Link>
            <Link href="/login" className="rounded-md bg-[#F2B134] px-4 py-2 text-sm font-medium text-[#1F2B24] transition hover:brightness-105">Get started</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-16 sm:pt-24">
        <div className="grid gap-16 sm:grid-cols-2 sm:items-center">
          <div className="shiftly-rise-1">
            <p className="shiftly-font-mono text-xs uppercase tracking-[0.2em] text-[#8FA396]">Team scheduling</p>
            <h1 className="shiftly-font-display mt-4 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem]">
              Stop texting the group chat every time someone needs Tuesday off.
            </h1>
            <p className="mt-5 text-[15px] leading-relaxed text-[#F1EFE7]/70">
              Shiftly puts the schedule, the swap requests, and the approvals in one place, so your team always knows who is working, and handing off a shift takes one tap instead of a group chat thread.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/login" className="rounded-md bg-[#F2B134] px-5 py-3 text-sm font-medium text-[#1F2B24] transition hover:brightness-105">Get started free</Link>
              <a href="#how-it-works" className="text-sm text-[#F1EFE7]/70 underline decoration-[#F1EFE7]/30 underline-offset-4 transition hover:text-[#F1EFE7]">See how it works</a>
            </div>
          </div>

          <div className="shiftly-rise-2 relative h-[260px]">
            <div className="absolute inset-0 rounded-lg border border-[#F1EFE7]/10 bg-[#26332C] p-5">
              <p className="shiftly-font-mono text-[11px] uppercase tracking-[0.15em] text-[#8FA396]">Saturday, Jul 25</p>
              <div className="shiftly-swap-left absolute left-5 right-5 top-14 rounded-md border border-[#F1EFE7]/10 bg-[#1F2B24] p-3 shadow-lg">
                <div className="flex items-center justify-between">
                  <p className="shiftly-font-display text-sm font-medium">Hemanth, Barista</p>
                  <span className="shiftly-pulse shiftly-font-mono rounded bg-[#E8604C]/20 px-2 py-0.5 text-[10px] text-[#E8604C]">OPEN</span>
                </div>
                <p className="shiftly-font-mono mt-1 text-xs text-[#8FA396]">09:00 AM to 05:00 PM</p>
              </div>
              <div className="shiftly-swap-right absolute left-5 right-5 rounded-md border border-[#F1EFE7]/10 bg-[#1F2B24] p-3 shadow-lg" style={{ top: '150px' }}>
                <div className="flex items-center justify-between">
                  <p className="shiftly-font-display text-sm font-medium">Second Tester, Barista</p>
                  <span className="shiftly-font-mono rounded bg-[#F2B134]/20 px-2 py-0.5 text-[10px] text-[#F2B134]">CLAIMED</span>
                </div>
                <p className="shiftly-font-mono mt-1 text-xs text-[#8FA396]">09:00 AM to 05:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <section id="how-it-works" className="mt-32 scroll-mt-20">
          <p className="shiftly-font-mono text-xs uppercase tracking-[0.2em] text-[#8FA396]">How it works</p>
          <div className="mt-8 grid gap-10 sm:grid-cols-3">
            <div className="shiftly-rise-1">
              <p className="shiftly-font-mono text-sm text-[#F2B134]">01</p>
              <p className="shiftly-font-display mt-3 text-lg font-medium">Build the week</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F1EFE7]/65">Managers drop shifts onto the calendar and assign them to staff in seconds.</p>
            </div>
            <div className="shiftly-rise-2">
              <p className="shiftly-font-mono text-sm text-[#F2B134]">02</p>
              <p className="shiftly-font-display mt-3 text-lg font-medium">Staff request a swap</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F1EFE7]/65">Cannot make a shift? Open it up with one tap. Teammates get notified instantly.</p>
            </div>
            <div className="shiftly-rise-3">
              <p className="shiftly-font-mono text-sm text-[#F2B134]">03</p>
              <p className="shiftly-font-display mt-3 text-lg font-medium">Manager approves</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F1EFE7]/65">One click confirms the swap and updates the schedule for everyone, automatically.</p>
            </div>
          </div>
        </section>

        <section className="mt-24 border-t border-[#F1EFE7]/10 pt-10">
          <p className="shiftly-font-mono text-xs uppercase tracking-[0.2em] text-[#8FA396]">Built for shift-based teams</p>
          <p className="mt-3 max-w-md text-sm text-[#F1EFE7]/65">Cafes, retail floors, clinics, restaurants, anywhere the schedule changes faster than a spreadsheet can keep up.</p>
        </section>
      </main>

      <footer className="border-t border-[#F1EFE7]/10 px-6 py-8">
        <p className="mx-auto max-w-5xl shiftly-font-mono text-xs text-[#F1EFE7]/40">Shiftly</p>
      </footer>
    </div>
  )
}