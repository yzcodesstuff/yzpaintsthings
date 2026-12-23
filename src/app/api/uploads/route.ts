
import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { verifyAdminRequest } from "@/lib/admin-auth";

export const runtime = "nodejs";

const allowed = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export async function POST(request: Request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json(
        { error: "Please sign in first." },
        { status: 401 }
      );
    }

    const { filename, contentType, size } = await request.json();

    if (
      !allowed.has(contentType) ||
      !Number.isFinite(size) ||
      size <= 0 ||
      size > 10 * 1024 * 1024
    ) {
      return NextResponse.json(
        { error: "Use a JPG, PNG or WebP image up to 10 MB." },
        { status: 400 }
      );
    }

    const accountId = process.env.R2_ACCOUNT_ID;
    const accessKeyId = process.env.R2_ACCESS_KEY_ID;
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
    const bucket = process.env.R2_BUCKET_NAME;
    const publicBase = process.env.R2_PUBLIC_BASE_URL;

    if (
      !accountId ||
      !accessKeyId ||
      !secretAccessKey ||
      !bucket ||
      !publicBase
    ) {
      return NextResponse.json(
        { error: "R2 is not configured. Check your Vercel environment variables." },
        { status: 500 }
      );
    }

    const ext =
      contentType === "image/jpeg"
        ? "jpg"
        : contentType.split("/")[1];

    const safeName = String(filename || "photo")
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .slice(0, 60);

    const key = `admin/${Date.now()}-${crypto.randomUUID()}-${safeName}.${ext}`;

    const client = new S3Client({
      region: "auto",
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType,
    });

    const uploadUrl = await getSignedUrl(client, command, {
      expiresIn: 300,
    });

    return NextResponse.json({
      uploadUrl,
      publicUrl: `${publicBase.replace(/\/$/, "")}/${key}`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Could not prepare upload." },
      { status: 500 }
    );
  }
}
