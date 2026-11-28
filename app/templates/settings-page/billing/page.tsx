import { BillingSection } from "../_components/billing-section";
import { TemplateChrome } from "../_components/template-chrome";

export default function SettingsBillingPage() {
  return (
    <TemplateChrome active="billing">
      <BillingSection />
    </TemplateChrome>
  );
}
