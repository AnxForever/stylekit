import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProfileView } from "./profile-view";
import {
  getProfile,
  initialPosts,
  postsByHandle,
  PROFILES,
  profileSlug,
} from "../../_data";

export const dynamic = "force-static";

export function generateStaticParams() {
  return PROFILES.map((profile) => ({ handle: profileSlug(profile.handle) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const profile = getProfile(handle);
  return profile
    ? {
        title: `${profile.name} (${profile.handle}) — Social Feed`,
        description: profile.bio,
      }
    : { title: "Profile not found — Social Feed" };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const profile = getProfile(handle);
  if (!profile) notFound();

  return (
    <ProfileView
      profile={profile}
      posts={postsByHandle(initialPosts, profile.handle)}
    />
  );
}
