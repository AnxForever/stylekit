import { TemplateChrome } from "../_components/template-chrome";
import { SettingsView } from "../_views/settings";

export default function AdminSettingsPage() {
  return (
    <TemplateChrome active="settings">
      <SettingsView />
    </TemplateChrome>
  );
}
