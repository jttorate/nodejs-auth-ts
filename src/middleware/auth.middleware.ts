import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { isAccessTokenBlacklisted } from "../store/token.store";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Invalid auth header" });
  }

  const token = header.split(" ")[1].trim();

  if (isAccessTokenBlacklisted(token)) {
    return res.status(401).json({ message: "Token revoked" });
  }

  try {
    const decoded = verifyToken(token);
    (req as any).user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid access token" });
  }
};
