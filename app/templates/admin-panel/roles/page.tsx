import { TemplateChrome } from "../_components/template-chrome";
import { RolesView } from "../_views/roles";

export default function AdminRolesPage() {
  return (
    <TemplateChrome active="roles">
      <RolesView />
    </TemplateChrome>
  );
}
