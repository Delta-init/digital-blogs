import { type NextRequest, NextResponse } from "next/server"
import { randomUUID } from "node:crypto"
import { PutObjectCommand } from "@aws-sdk/client-s3"
import { r2, R2_BUCKET, R2_PUBLIC_BASE_URL } from "@/lib/r2"

export const runtime = "nodejs"

function extensionFor(file: File): string {
  const fromName = file.name?.split(".").pop()?.toLowerCase()
  if (fromName && /^[a-z0-9]{1,5}$/.test(fromName)) return fromName
  const fromType = file.type?.split("/").pop()?.toLowerCase()
  return fromType && /^[a-z0-9]{1,5}$/.test(fromType) ? fromType : "bin"
}

export async function POST(request: NextRequest) {
  try {
    const isAdmin = request.cookies.get("admin_auth")
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!R2_BUCKET || !R2_PUBLIC_BASE_URL) {
      return NextResponse.json(
        { error: "R2 storage is not configured" },
        { status: 500 },
      )
    }

    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const key = `blog/${randomUUID()}.${extensionFor(file)}`

    await r2.send(
      new PutObjectCommand({
        Bucket: R2_BUCKET,
        Key: key,
        Body: buffer,
        ContentType: file.type || "application/octet-stream",
      }),
    )

    const url = `${R2_PUBLIC_BASE_URL}/${key}`

    // Keep `secure_url` for response-shape compatibility with the existing client.
    return NextResponse.json({ secure_url: url, url, key })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Failed to upload image" }, { status: 500 })
  }
}
