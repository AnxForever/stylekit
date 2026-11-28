import { TemplateChrome } from "./_components/template-chrome";
import { AppearanceSection } from "./_components/appearance-section";
import { BillingSection } from "./_components/billing-section";
import { NotificationsSection } from "./_components/notifications-section";
import { ProfileSection } from "./_components/profile-section";
import { SecuritySection } from "./_components/security-section";

export const dynamic = "force-static";

export default function SettingsPageTemplate() {
  return (
    <TemplateChrome active="overview">
      <div className="space-y-6">
        <ProfileSection />
        <NotificationsSection />
        <AppearanceSection />
        <SecuritySection />
        <BillingSection />
      </div>
    </TemplateChrome>
  );
}
