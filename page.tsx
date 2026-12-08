const nav = [
  "Overview", "Forex", "Crypto", "Stocks", "Indices", "Commodities",
  "Trend Scanner", "Market Opportunities", "AI Analyst", "Economic Calendar",
  "Strategy Library", "Backtesting", "Risk Calculator", "Trading Journal",
  "Watchlists", "Settings",
];

const signals = [
  { label: "EXTREME SELL", cls: "bg-red-900 text-red-100" },
  { label: "SELL", cls: "bg-red-600 text-white" },
  { label: "WAIT", cls: "bg-amber-500 text-black" },
  { label: "BUY", cls: "bg-green-600 text-white" },
  { label: "EXTREME BUY", cls: "bg-green-400 text-black" },
];

const timeframes = ["1m", "3m", "5m", "15m", "30m", "1H", "2H", "4H", "D", "W", "M"];

function Empty({ text }: { text: string }) {
  return <p className="text-sm text-neutral-500">{text}</p>;
}

export default function Page() {
  return (
    <div className="flex h-screen flex-col bg-[#0b0d10] text-neutral-200">
      <header className="flex items-center justify-between border-b border-neutral-800 px-4 py-2">
        <span className="text-lg font-bold tracking-widest text-green-400">VANTAGE</span>
        <span className="text-xs text-neutral-500">Timezone: Africa/Kigali</span>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-52 shrink-0 overflow-y-auto border-r border-neutral-800 p-2 md:block">
          {nav.map((n) => (
            <div key={n} className="rounded px-3 py-2 text-sm text-neutral-400 hover:bg-neutral-800 hover:text-white">
              {n}
            </div>
          ))}
        </aside>

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-1 border-b border-neutral-800 p-2">
            {timeframes.map((t) => (
              <span key={t} className="rounded bg-neutral-900 px-2 py-1 text-xs text-neutral-400">{t}</span>
            ))}
          </div>
          <div className="flex flex-1 items-center justify-center p-6">
            <Empty text="Chart area. No market data source is connected yet." />
          </div>
          <div className="grid grid-cols-1 gap-px border-t border-neutral-800 bg-neutral-800 md:grid-cols-3">
            <section className="bg-[#0b0d10] p-3">
              <h2 className="mb-2 text-xs font-semibold uppercase text-neutral-400">Economic calendar</h2>
              <Empty text="No calendar provider connected." />
            </section>
            <section className="bg-[#0b0d10] p-3">
              <h2 className="mb-2 text-xs font-semibold uppercase text-neutral-400">News</h2>
              <Empty text="No news provider connected." />
            </section>
            <section className="bg-[#0b0d10] p-3">
              <h2 className="mb-2 text-xs font-semibold uppercase text-neutral-400">Alerts</h2>
              <Empty text="No alerts yet." />
            </section>
          </div>
        </main>

        <aside className="hidden w-72 shrink-0 overflow-y-auto border-l border-neutral-800 p-3 lg:block">
          <h2 className="mb-2 text-xs font-semibold uppercase text-neutral-400">Signal scale</h2>
          <div className="space-y-1">
            {signals.map((s) => (
              <div key={s.label} className={`rounded px-3 py-2 text-xs font-bold ${s.cls}`}>{s.label}</div>
            ))}
          </div>
          <p className="mt-4 text-xs text-neutral-500">
            Signals appear only when verified market data is connected. Educational analysis, not financial advice.
          </p>
        </aside>
      </div>
    </div>
  );
}
