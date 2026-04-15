export default function GreetingBanner() {
  return (
    <div
      className="rounded-card px-8 py-7 text-white mb-6 flex items-center justify-between gap-5 relative overflow-hidden animate-[fadeUp_0.5s_ease_both] sm:flex-row flex-col sm:items-center items-start"
      style={{ background: 'linear-gradient(125deg,#2f4ac7 0%,#6040d4 55%,#9333ea 100%)' }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-[60px] -right-[60px] w-[260px] h-[260px] rounded-full bg-white/[.06] pointer-events-none" />
      <div className="absolute -bottom-[80px] left-[30%] w-[200px] h-[200px] rounded-full bg-white/[.04] pointer-events-none" />

      <div className="relative z-10">
        <h1 className="font-sora text-[22px] font-bold leading-snug">
          Hey there, <span className="opacity-85 font-normal">here&apos;s your</span>
          <br />
          Skill Snapshot! 🎯
        </h1>
        <p className="text-[13px] opacity-75 mt-1">
          Here&apos;s what YourSkills.ai understands about you
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-4 flex-shrink-0 sm:w-auto w-full">
        <div className="text-center">
          <div className="font-sora text-[28px] font-extrabold leading-none">82%</div>
          <div className="text-[11px] opacity-70 mt-1">Role Match</div>
        </div>
        <div className="w-px h-10 bg-white/20" />
        <div className="text-center">
          <div className="font-sora text-[28px] font-extrabold leading-none">68%</div>
          <div className="text-[11px] opacity-70 mt-1">Job Match</div>
        </div>
        <div className="w-px h-10 bg-white/20" />
        <div className="text-center">
          <div className="font-sora text-[28px] font-extrabold leading-none">72%</div>
          <div className="text-[11px] opacity-70 mt-1">Anchor Match</div>
        </div>
      </div>
    </div>
  )
}
