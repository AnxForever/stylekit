import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MessageDetail } from "../../_components/message-detail";
import { TemplateChrome } from "../../_components/template-chrome";
import { EMAILS, getEmail } from "../../_data";

export function generateStaticParams() {
  return EMAILS.map((email) => ({ id: String(email.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const email = getEmail(id);

  return email
    ? { title: `${email.subject} — MailKit`, description: email.preview }
    : { title: "Message not found — MailKit" };
}

export default async function EmailMessagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const email = getEmail(id);
  if (!email) notFound();

  return (
    <TemplateChrome active={email.folder}>
      <MessageDetail email={email} />
    </TemplateChrome>
  );
}
