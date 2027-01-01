import {
  DeleteObjectsCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
  type ListObjectsV2CommandOutput,
} from "@aws-sdk/client-s3";
import type { Readable } from "node:stream";

export interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  publicBaseUrl: string;
}

let client: S3Client | null = null;

export function getR2Config(): R2Config | null {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucket = process.env.R2_BUCKET?.trim();
  const publicBaseUrl = process.env.R2_PUBLIC_BASE_URL?.trim().replace(/\/+$/, "");

  if (!accountId || !accessKeyId || !secretAccessKey || !bucket || !publicBaseUrl) {
    return null;
  }

  return { accountId, accessKeyId, secretAccessKey, bucket, publicBaseUrl };
}

export function isR2StorageConfigured(): boolean {
  return getR2Config() !== null;
}

export function getR2Client(): S3Client {
  const config = getR2Config();
  if (!config) {
    throw new Error("R2 storage is not configured.");
  }

  if (!client) {
    client = new S3Client({
      region: "auto",
      endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
      },
    });
  }

  return client;
}

export function getR2ObjectKey(bucket: string, key: string): string {
  return `${bucket}/${key}`.replace(/^\/+/, "");
}

export function getR2PublicUrl(key: string): string {
  const config = getR2Config();
  if (!config) {
    throw new Error("R2 storage is not configured.");
  }

  const encodedKey = key
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${config.publicBaseUrl}/${encodedKey}`;
}

export async function putR2Object(options: {
  key: string;
  body: Buffer | Uint8Array | Readable;
  contentType: string;
  cacheControl: string;
  onlyIfAbsent?: boolean;
}): Promise<string> {
  const config = getR2Config();
  if (!config) {
    throw new Error("R2 storage is not configured.");
  }

  await getR2Client().send(
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: options.key,
      Body: options.body,
      ContentType: options.contentType,
      CacheControl: options.cacheControl,
      ...(options.onlyIfAbsent ? { IfNoneMatch: "*" } : {}),
    })
  );

  return getR2PublicUrl(options.key);
}

export async function deleteR2Objects(keys: string[]): Promise<void> {
  const config = getR2Config();
  if (!config) {
    throw new Error("R2 storage is not configured.");
  }
  if (keys.length === 0) return;

  for (let index = 0; index < keys.length; index += 1000) {
    const batch = keys.slice(index, index + 1000);
    const result = await getR2Client().send(
      new DeleteObjectsCommand({
        Bucket: config.bucket,
        Delete: { Objects: batch.map((Key) => ({ Key })) },
      })
    );

    if (result.Errors && result.Errors.length > 0) {
      throw new Error(`R2 object deletion failed: ${result.Errors.map((item) => item.Key).join(", ")}`);
    }
  }
}

export async function listR2ObjectKeys(prefix: string): Promise<string[]> {
  const config = getR2Config();
  if (!config) {
    throw new Error("R2 storage is not configured.");
  }

  const keys: string[] = [];
  let continuationToken: string | undefined;

  do {
    const result: ListObjectsV2CommandOutput = await getR2Client().send(
      new ListObjectsV2Command({
        Bucket: config.bucket,
        Prefix: prefix,
        ContinuationToken: continuationToken,
      })
    );
    keys.push(...(result.Contents ?? []).flatMap((item) => (item.Key ? [item.Key] : [])));
    continuationToken = result.IsTruncated ? result.NextContinuationToken : undefined;
  } while (continuationToken);

  return keys;
}
