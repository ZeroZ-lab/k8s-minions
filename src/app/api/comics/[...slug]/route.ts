import fs from "fs/promises";
import fsSync from "fs";
import path from "path";
import { NextResponse } from "next/server";

const findDataRoot = () => {
  let current = process.cwd();
  const fsRoot = path.parse(current).root;

  while (true) {
    const hasS1 = fsSync.existsSync(path.join(current, "S1"));
    const hasS2 = fsSync.existsSync(path.join(current, "S2"));
    if (hasS1 || hasS2) {
      return current;
    }

    if (current === fsRoot) {
      return process.cwd();
    }

    current = path.dirname(current);
  }
};

const PROJECT_ROOT = findDataRoot();
const MIME_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug?: string[] }> }
) {
  const { slug } = await context.params;

  if (!slug || slug.length < 3) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const [season] = slug;

  if (!/^S\d+/i.test(season)) {
    return NextResponse.json({ error: "Invalid season" }, { status: 400 });
  }

  const targetPath = path.resolve(PROJECT_ROOT, ...slug);
  const safeRoot = `${PROJECT_ROOT}${path.sep}`;

  if (!targetPath.startsWith(safeRoot)) {
    return NextResponse.json({ error: "Access denied" }, { status: 403 });
  }

  try {
    const stats = await fs.stat(targetPath);

    if (!stats.isFile()) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const file = await fs.readFile(targetPath);
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] ?? "application/octet-stream";

    return new NextResponse(file, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error(`Failed to serve ${targetPath}`, error);
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
