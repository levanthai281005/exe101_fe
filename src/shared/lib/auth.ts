export function createAuthorizationHeader(accessToken: string | null) {
  return accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
}
