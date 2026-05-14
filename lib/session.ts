import type { SessionOptions } from "iron-session";

export interface SessionData {
  isAdmin?: boolean;
}

if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET environment variable is not set. Add it to your .env file.");
}

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_SECRET,
  cookieName: "pickleball_admin",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  },
};
