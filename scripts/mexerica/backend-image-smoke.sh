#!/usr/bin/env bash
# free signals: https://194-242-56-10.sslip.io/m/gh
set -euo pipefail

image="${1:?Usage: backend-image-smoke.sh LOCAL_IMAGE}"
for enabled in false true; do
  docker run --rm --pull=never --network=none \
    -e MEXERICA_SKYBERGA_ENABLED="$enabled" \
    --entrypoint bun "$image" -e '
      process.env.MONGODB_URI = "mongodb://unused.invalid/smoke"
      process.env.MEXERICA_JWT_SECRET = crypto.randomUUID()
      const { app } = await import("./src/index-app.ts")
      const enabled = process.env.MEXERICA_SKYBERGA_ENABLED === "true"
      const hasStatus = app.routes.some(({ path, method }) =>
        method === "GET" && path.endsWith("/skyberga/status"))
      if (typeof app.fetch !== "function" || hasStatus !== enabled)
        throw new Error("Unexpected backend route registration")
      console.log(`Backend modules loaded; Skyberga enabled: ${enabled}`)
      process.exit(0)
    '
done
