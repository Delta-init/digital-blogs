import { S3Client } from "@aws-sdk/client-s3";

const accountId = process.env.R2_ACCOUNT_ID;

export const R2_BUCKET = process.env.R2_BUCKET_NAME || "";

// Public base URL for served objects, e.g. https://pub-xxxx.r2.dev
// or a custom domain mapped to the bucket. No trailing slash.
export const R2_PUBLIC_BASE_URL = (
  process.env.R2_PUBLIC_BASE_URL || ""
).replace(/\/$/, "");

export const r2 = new S3Client({
  region: "auto",
  endpoint: accountId
    ? `https://${accountId}.r2.cloudflarestorage.com`
    : undefined,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
  },
});

export default r2;
