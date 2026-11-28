import { AppearanceSection } from "../_components/appearance-section";
import { TemplateChrome } from "../_components/template-chrome";

export default function SettingsAppearancePage() {
  return (
    <TemplateChrome active="appearance">
      <AppearanceSection />
    </TemplateChrome>
  );
}
