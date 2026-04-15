import DashboardNav from '@/components/dashboard/DashboardNav'
import GreetingBanner from '@/components/dashboard/GreetingBanner'
import ProfileCard from '@/components/dashboard/ProfileCard'
import CreditsCard from '@/components/dashboard/CreditsCard'
import QuickActionsCard from '@/components/dashboard/QuickActionsCard'
import PredictedRoleCard from '@/components/dashboard/PredictedRoleCard'
import SkillSnapshotCard from '@/components/dashboard/SkillSnapshotCard'
import SkillGapCard from '@/components/dashboard/SkillGapCard'
import ActivityCard from '@/components/dashboard/ActivityCard'
import SkillJourneyChart from '@/components/dashboard/SkillJourneyChart'

export default function DashboardPage() {
  return (
    <>
      <DashboardNav />
      <div className="max-w-[1120px] mx-auto px-5 pt-7 pb-12">
        <GreetingBanner />

        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 items-start">
          {/* ── Left Column ── */}
          <div className="flex flex-col gap-5">
            <ProfileCard />
            <CreditsCard />
            <QuickActionsCard />
          </div>

          {/* ── Right Column ── */}
          <div className="flex flex-col gap-5">
            <PredictedRoleCard />
            <SkillSnapshotCard />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <SkillGapCard />
              <ActivityCard />
            </div>
            <SkillJourneyChart />
          </div>
        </div>
      </div>
    </>
  )
}
