import { TemplateChrome } from "./_components/template-chrome";
import { OverviewView } from "./_components/overview-view";

export const dynamic = "force-static";

export default function WarmDashboardTemplate() {
  return (
    <TemplateChrome active="overview">
      <OverviewView />
    </TemplateChrome>
  );
}
