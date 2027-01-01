import { PutObjectCommand } from "@aws-sdk/client-s3";
import { afterEach, expect, it, vi } from "vitest";
import { putR2Object } from "./r2";

const send = vi.hoisted(() => vi.fn());
vi.mock("@aws-sdk/client-s3", async (importOriginal) => ({
  ...await importOriginal<typeof import("@aws-sdk/client-s3")>(),
  S3Client: class { send = send; },
}));

afterEach(() => {
  vi.unstubAllEnvs();
  send.mockReset();
});

it("uses conditional writes on request and never retries a collision as an overwrite", async () => {
  vi.stubEnv("R2_ACCOUNT_ID", "mock-account");
  vi.stubEnv("R2_ACCESS_KEY_ID", "mock-id");
  vi.stubEnv("R2_SECRET_ACCESS_KEY", "mock-credential");
  vi.stubEnv("R2_BUCKET", "test-bucket");
  vi.stubEnv("R2_PUBLIC_BASE_URL", "https://cdn.example/");
  const options = {
    key: "avatars/user-1/avatar-test.webp",
    body: Buffer.from("test"),
    contentType: "image/webp",
    cacheControl: "public, max-age=31536000",
  };
  send.mockRejectedValueOnce(new Error("PreconditionFailed"));
  await expect(putR2Object({ ...options, onlyIfAbsent: true })).rejects.toThrow("PreconditionFailed");
  expect(send).toHaveBeenCalledTimes(1);
  expect(send.mock.calls[0][0]).toBeInstanceOf(PutObjectCommand);
  expect(send.mock.calls[0][0].input).toMatchObject({
    Bucket: "test-bucket", Key: options.key, IfNoneMatch: "*",
  });

  await expect(putR2Object(options)).resolves.toBe("https://cdn.example/" + options.key);
  expect(send.mock.calls[1][0].input).not.toHaveProperty("IfNoneMatch");
});
