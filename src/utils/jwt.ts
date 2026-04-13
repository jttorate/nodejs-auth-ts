import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET as string;

export const generateAccessToken = (userId: string) => {
  return jwt.sign({ userId }, SECRET, { expiresIn: "1m" });
};

export const generateRefreshToken = (userId: string) => {
  return jwt.sign({ userId }, SECRET, { expiresIn: "1m" });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, SECRET);
};
