export default function ProfileCard() {
  return (
    <div className="bg-brand-surface rounded-card border border-brand-border shadow-card overflow-hidden animate-[fadeUp_0.5s_ease_0.05s_both]">
      {/* Card top — gradient header */}
      <div
        className="px-[22px] pt-6 pb-5 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#2f4ac7,#7950f2)' }}
      >
        <div className="absolute -top-[30px] -right-[30px] w-[120px] h-[120px] rounded-full bg-white/[.07] pointer-events-none" />

        {/* Avatar */}
        <div className="relative inline-block">
          <div className="w-[70px] h-[70px] rounded-full border-[3px] border-white/50 flex items-center justify-center text-[26px] font-bold text-brand-blue overflow-hidden bg-gradient-to-br from-[#c0cbf7] to-[#e0d6ff]">
            AS
          </div>
          <span className="absolute bottom-[3px] right-[3px] w-[13px] h-[13px] rounded-full bg-brand-green border-[2.5px] border-white" />
        </div>

        <div className="font-sora text-[18px] font-bold text-white mt-3">Anita Shen</div>
        <div className="text-[13px] text-white/75 mt-0.5">Software Engineer · Mid-Career Post</div>

        <div className="flex gap-1.5 mt-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-[9px] py-[3px] rounded-full bg-white/20 text-white border border-white/30">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Mid-Career Post
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-[9px] py-[3px] rounded-full border" style={{ background: 'rgba(64,192,87,.2)', color: '#6eed8f', borderColor: 'rgba(64,192,87,.3)' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Project Manager
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="px-[22px] py-[18px]">
        {/* Profile completion */}
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[12px] font-semibold text-brand-muted">Profile Completion</span>
          <span className="text-[12px] font-bold text-brand-blue">78%</span>
        </div>
        <div className="h-1.5 bg-[#eef1ff] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{ width: '78%', background: 'linear-gradient(90deg,#3b5bdb,#7950f2)' }}
          />
        </div>

        <div className="h-3.5" />

        {/* Match stats */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          {[
            { val: '82%', lbl: 'CV Match', color: '#3b5bdb' },
            { val: '68%', lbl: 'Job Match', color: '#40c057' },
            { val: '72%', lbl: 'Anchor Match', color: '#7950f2' },
          ].map(({ val, lbl, color }) => (
            <div key={lbl} className="text-center py-2.5 px-1.5 bg-brand-bg rounded-[10px] border border-brand-border">
              <div className="font-sora text-[17px] font-bold" style={{ color }}>{val}</div>
              <div className="text-[10px] text-brand-muted mt-0.5 font-medium">{lbl}</div>
            </div>
          ))}
        </div>

        {/* Why Anita */}
        <div className="text-[11px] font-bold text-brand-muted uppercase tracking-[.07em] mb-2.5">
          ⊕ Why Anita
        </div>
        <div className="grid grid-cols-3 gap-2.5 mb-3">
          {[
            { val: '+25%', lbl: 'Sprint Throughput', color: '#40c057' },
            { val: '−30%', lbl: 'Team Blockers', color: '#fa5252' },
            { val: '+40%', lbl: 'Team Retention', color: '#3b5bdb' },
          ].map(({ val, lbl, color }) => (
            <div key={lbl} className="text-center py-3 px-2 bg-brand-bg rounded-[10px] border border-brand-border">
              <div className="font-sora text-[20px] font-bold" style={{ color }}>{val}</div>
              <div className="text-[10px] text-brand-muted mt-0.5 leading-snug">{lbl}</div>
            </div>
          ))}
        </div>

        <div className="text-[12px] text-brand-muted leading-relaxed mt-3 px-3 py-2.5 bg-brand-bg rounded-[9px] border-l-[3px] border-brand-violet">
          Anita brings hands-on skill with Jira, system design, and stakeholder communication making
          her a go-to leader for fast-paced, high-impact delivery environments.
        </div>
      </div>
    </div>
  )
}
