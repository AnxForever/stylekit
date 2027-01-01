// Only these historical public origins participate in this migration. A
// signed URL, a third-party profile photo or a new versioned upload is opaque.
export const SUPABASE_ORIGIN = "https://ktconteogvofbwetnmlz.supabase.co";
const SUPABASE = SUPABASE_ORIGIN + "/storage/v1/object/public/";
export const MEDIA_BASE = "https://assets.anxforever.cn/";
const R2 = MEDIA_BASE;
const UUID = "[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}";
const AVATAR = new RegExp(`^avatars/${UUID}/avatar\\.(?:jpg|png|webp)$`, "i");
const NEW_AVATAR = new RegExp(`^avatars/${UUID}/avatar-${UUID}\\.webp$`, "i");
const RECEIPT = new RegExp(`^support-acknowledgments/acknowledgments/${UUID}\\.(?:jpg|png|webp)$`, "i");
const LOCAL = /^support\/(?:(?:receipts|acknowledgments|thank-you)\/[\w-]+\.(?:jpe?g|png|webp|gif)|(?:alipay|wechat)-qr\.png)$/;

export function legacyMediaSource(ref: string): string | null {
  if (/[\s\\%?#]/.test(ref)) return null;
  const key = ref.slice(ref.indexOf("/") + 1);
  if (ref.startsWith("supabase/") && (AVATAR.test(key) || RECEIPT.test(key))) return SUPABASE + key;
  if (ref.startsWith("r2/") && AVATAR.test(key)) return R2 + key;
  if (ref.startsWith("local/") && LOCAL.test(key)) return "/" + key;
  return null;
}

function avatarRef(value: string): string | null {
  const prefix = value.startsWith(SUPABASE) ? SUPABASE : value.startsWith(R2) ? R2 : null;
  if (!prefix) return null;
  const key = value.slice(prefix.length).replace(/\?v=\d{1,20}$/, "");
  if (!AVATAR.test(key)) return null;
  return (prefix === SUPABASE ? "supabase/" : "r2/") + key;
}

export function isManagedAvatarUrl(value: string): boolean {
  return !!avatarRef(value) || (value.startsWith(R2) && NEW_AVATAR.test(value.slice(R2.length)));
}

export function migratedAvatarSrc(value: string): string {
  const ref = avatarRef(value);
  return ref ? "/api/media/" + ref + (value.match(/\?v=\d{1,20}$/)?.[0] ?? "") : value;
}

export function supportImageSrc(value: string): string {
  if (value.startsWith(SUPABASE) && RECEIPT.test(value.slice(SUPABASE.length))) {
    return "/api/media/supabase/" + value.slice(SUPABASE.length);
  }
  if (value.startsWith("/") && LOCAL.test(value.slice(1))) return "/api/media/local" + value;
  return value;
}
