import { version } from "../../../package.json";

export const dynamic = "force-static";

export function GET() {
  const buildTime = Number(process.env.NEXT_PUBLIC_RELEASE_BUILD_TIME);
  return Response.json(
    { version, buildTime, builtAt: new Date(buildTime).toISOString() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
