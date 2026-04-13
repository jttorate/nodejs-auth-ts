import { Request, Response } from "express";
import bcrypt from "bcrypt";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
} from "../utils/jwt";
import {
  saveRefreshToken,
  removeRefreshToken,
  isRefreshTokenValid,
  blacklistAccessToken,
} from "../store/token.store";

// Fake DB (replace with real DB later)
const users: any[] = [];

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = {
    id: Date.now().toString(),
    email,
    password: hashedPassword,
  };

  users.push(user);

  res.json({ message: "User registered" });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);
  if (!user) return res.status(400).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid password" });

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  saveRefreshToken(refreshToken);

  res.json({
    accessToken,
    refreshToken,
  });
};

export const profile = (req: Request, res: Response) => {
  res.json({
    message: "Protected profile data",
    user: (req as any).user,
  });
};

export const refresh = (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({ message: "No refresh token" });
  }

  if (!isRefreshTokenValid(refreshToken)) {
    return res.status(403).json({ message: "Invalid refresh token" });
  }

  try {
    const decoded = verifyToken(refreshToken) as any;

    const newAccessToken = generateAccessToken(decoded.userId);

    res.json({ accessToken: newAccessToken });
  } catch {
    return res.status(403).json({ message: "Expired refresh token" });
  }
};

export const logout = (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(400).json({ message: "Invalid auth header" });
  }

  const accessToken = authHeader.split(" ")[1].trim();

  if (refreshToken) {
    removeRefreshToken(refreshToken);
  }

  if (accessToken) {
    blacklistAccessToken(accessToken);
  }

  res.json({ message: "Logged out successfully" });
};
