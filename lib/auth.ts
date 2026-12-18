import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "@/lib/prisma";

function getAuthSecret(): string {
  if (process.env.BETTER_AUTH_SECRET) {
    return process.env.BETTER_AUTH_SECRET;
  }
  // Placeholder so `next build` can collect page data without env vars in CI.
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return "build-phase-placeholder-secret-min-32-chars";
  }
  return "development-secret-minimum-32-characters-long";
}

export const auth = betterAuth({
  secret: getAuthSecret(),
  database: prismaAdapter(prisma, {
    provider: "mysql"
  }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true
  }
});
