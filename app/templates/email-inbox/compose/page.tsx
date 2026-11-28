import type { Metadata } from "next";

import { ComposeForm } from "../_components/compose-form";
import { TemplateChrome } from "../_components/template-chrome";

export const metadata: Metadata = {
  title: "Compose — MailKit",
  description: "Write a new message with recipient, subject, and body fields.",
};

export default function ComposePage() {
  return (
    <TemplateChrome active="compose">
      <ComposeForm />
    </TemplateChrome>
  );
}
