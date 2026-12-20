import supplierMedia from "@/data/supplierMedia.server.json";

// Neutral, immutable image endpoint for the generated supplier catalogue.
// The public URL (/media/catalog/<file>) carries no supplier branding; the
// original Shopify CDN asset is resolved server-side from supplierMedia.server.json.
export const revalidate = false;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const key = (path || []).join("/");
  const source = Object.hasOwn(supplierMedia, key)
    ? (supplierMedia as Record<string, string>)[key]
    : undefined;
  if (!source || typeof source !== "string") {
    return new Response("Not Found", { status: 404 });
  }

  const upstream = await fetch(source, { cache: "force-cache" });
  if (!upstream.ok) {
    return new Response("Not Found", { status: 404 });
  }

  const body = await upstream.arrayBuffer();
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": upstream.headers.get("content-type") || "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
