function RecentActivity({ items }) {
  return (
    <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
      <h3 className="mb-4 text-lg font-semibold text-slate-800">Recent Activity</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <article key={item.id} className="rounded-xl border border-slate-200 bg-white/90 p-3">
            <p className="text-sm text-slate-700">
              <span className="font-semibold text-indigo-600">{item.actor}</span> {item.action}
            </p>
            <p className="mt-1 text-xs text-slate-400">{item.time}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default RecentActivity
