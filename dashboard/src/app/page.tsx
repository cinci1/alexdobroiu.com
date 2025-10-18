import { ProjectsOverview } from "@/components/ProjectsOverview";
import { KPICards } from "@/components/KPICards";
import { ActivityFeed } from "@/components/ActivityFeed";

export default function Home() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl md:text-3xl font-semibold">Overview</h1>
      <KPICards />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <ProjectsOverview />
        </div>
        <div className="xl:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
