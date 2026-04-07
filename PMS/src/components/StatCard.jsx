import { createElement } from 'react'

function StatCard({ title, value, trend, icon, gradient }) {
  const iconNode = icon ? createElement(icon, { size: 18 }) : null

  return (
    <article
      className={[
        'group rounded-2xl border border-white/40 p-5 text-white shadow-xl transition-all duration-300 hover:scale-105',
        gradient,
      ].join(' ')}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/80">{title}</p>
          <h3 className="mt-2 text-3xl font-semibold">{value}</h3>
          <p className="mt-2 text-sm text-white/80">{trend}</p>
        </div>
        <span className="rounded-xl bg-white/20 p-3 transition-all duration-300 group-hover:rotate-6">
          {iconNode}
        </span>
      </div>
    </article>
  )
}

export default StatCard
