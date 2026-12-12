import { SecuritySection } from "../_components/security-section";
import { TemplateChrome } from "../_components/template-chrome";

export default function SettingsSecurityPage() {
  return (
    <TemplateChrome active="security">
      <SecuritySection />
    </TemplateChrome>
  );
}
