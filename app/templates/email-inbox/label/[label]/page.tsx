import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FolderScreen } from "../../_components/folder-screen";
import { EMAIL_LABELS, emailsWithLabel, getEmailLabel } from "../../_data";

export function generateStaticParams() {
  return EMAIL_LABELS.map((label) => ({ label: label.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ label: string }>;
}): Promise<Metadata> {
  const { label } = await params;
  const labelEntry = getEmailLabel(label);

  return {
    title: `${labelEntry?.name ?? "Label"} — MailKit`,
    description: "Messages tagged with this label.",
  };
}

export default async function LabelPage({
  params,
}: {
  params: Promise<{ label: string }>;
}) {
  const { label } = await params;
  const labelEntry = getEmailLabel(label);
  if (!labelEntry) notFound();

  return (
    <FolderScreen
      active={labelEntry.routeKey}
      title={labelEntry.name}
      messages={emailsWithLabel(labelEntry.name)}
      emptyMessage={`No messages labeled ${labelEntry.name}.`}
    />
  );
}
