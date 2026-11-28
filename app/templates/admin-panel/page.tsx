export const dynamic = "force-static";

import { TemplateChrome } from "./_components/template-chrome";
import { DashboardView } from "./_views/dashboard";

export default function AdminPanelTemplate() {
  return (
    <TemplateChrome active="dashboard">
      <DashboardView />
    </TemplateChrome>
  );
}
