const refreshTokens = new Set<string>();
const blacklistedAccessTokens = new Set<string>();

export const saveRefreshToken = (token: string) => {
  refreshTokens.add(token);
};

export const removeRefreshToken = (token: string) => {
  refreshTokens.delete(token);
};

export const isRefreshTokenValid = (token: string) => {
  return refreshTokens.has(token);
};

export const blacklistAccessToken = (token: string) => {
  blacklistedAccessTokens.add(token);
};

export const isAccessTokenBlacklisted = (token: string) => {
  return blacklistedAccessTokens.has(token);
};
