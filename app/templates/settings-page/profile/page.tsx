import { ProfileSection } from "../_components/profile-section";
import { TemplateChrome } from "../_components/template-chrome";

export default function SettingsProfilePage() {
  return (
    <TemplateChrome active="profile">
      <ProfileSection />
    </TemplateChrome>
  );
}
