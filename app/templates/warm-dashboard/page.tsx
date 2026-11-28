import { TemplateChrome } from "./_components/template-chrome";
import { OverviewView } from "./_components/overview-view";


export default function WarmDashboardTemplate() {
  return (
    <TemplateChrome active="overview">
      <OverviewView />
    </TemplateChrome>
  );
}
