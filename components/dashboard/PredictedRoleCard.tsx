import ConfidenceRing from './ConfidenceRing'

const ROLE_TAGS = ['Analytics', 'Data & BI', 'Mid-Senior', 'Remote-friendly']

export default function PredictedRoleCard() {
  return (
    <div
      className="rounded-card p-6 text-white relative overflow-hidden border-0 animate-[fadeUp_0.5s_ease_0.1s_both]"
      style={{
        background: 'linear-gradient(135deg,#1e3a8a 0%,#3730a3 50%,#5b21b6 100%)',
        boxShadow: '0 8px 32px rgba(59,91,219,.25)',
      }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/[.05] pointer-events-none" />
      <div className="absolute -bottom-12 left-2.5 w-36 h-36 rounded-full bg-white/[.04] pointer-events-none" />

      <div className="relative z-10 flex items-start justify-between mb-5">
        <div>
          <div className="text-[11px] font-semibold opacity-65 uppercase tracking-[.08em]">
            ⊕ Predicted Role
          </div>
          <div className="font-sora text-[26px] font-extrabold mt-1.5 leading-tight">
            Data Analyst
          </div>
          <div className="text-[11px] opacity-55 mt-1.5">Last updated · Mar 15, 2026</div>
        </div>

        <ConfidenceRing percentage={82} />
      </div>

      <div className="relative z-10 flex flex-wrap gap-1.5 mb-4">
        {ROLE_TAGS.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-medium px-2.5 py-[3px] rounded-full border text-white/85"
            style={{ background: 'rgba(255,255,255,.12)', borderColor: 'rgba(255,255,255,.15)' }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
