import { NotificationsSection } from "../_components/notifications-section";
import { TemplateChrome } from "../_components/template-chrome";

export default function SettingsNotificationsPage() {
  return (
    <TemplateChrome active="notifications">
      <NotificationsSection />
    </TemplateChrome>
  );
}
