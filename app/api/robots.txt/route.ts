import { NextResponse } from "next/server"

export async function GET() {
  const baseUrl = process.env.SITE_URL || "https://yourdomain.com"

  const robots = `User-agent: *
Allow: /
Sitemap: ${baseUrl}/api/sitemap.xml
`

  return new NextResponse(robots, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "public, s-maxage=86400",
    },
  })
}
