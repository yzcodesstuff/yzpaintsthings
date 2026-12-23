
import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "yz_admin_session";

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

function getSecret() {
  return process.env.ADMIN_SESSION_SECRET || "";
}

export function createAdminToken() {
  const secret = getSecret();

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }

  const expires = String(Date.now() + SESSION_DURATION);

  const signature = createHmac("sha256", secret)
    .update(expires)
    .digest("base64url");

  return `${expires}.${signature}`;
}

export function verifyAdminToken(token?: string) {
  const secret = getSecret();

  if (!secret || !token) return false;

  const [expires, signature] = token.split(".");

  if (!expires || !signature || Number(expires) <= Date.now()) {
    return false;
  }

  const expected = createHmac("sha256", secret)
    .update(expires)
    .digest("base64url");

  const suppliedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (suppliedBuffer.length !== expectedBuffer.length) return false;

  return timingSafeEqual(suppliedBuffer, expectedBuffer);
}

export function verifyAdminRequest(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";

  const match = cookieHeader.match(
    new RegExp(`(?:^|;\\s*)${ADMIN_COOKIE}=([^;]+)`)
  );

  return verifyAdminToken(match?.[1]);
}
