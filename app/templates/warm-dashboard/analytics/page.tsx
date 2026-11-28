import { AnalyticsView } from "../_components/analytics-view";
import { TemplateChrome } from "../_components/template-chrome";

export default function WarmDashboardAnalyticsPage() {
  return (
    <TemplateChrome active="analytics">
      <AnalyticsView />
    </TemplateChrome>
  );
}
