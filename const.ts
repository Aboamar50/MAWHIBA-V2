export const COOKIE_NAME = "mawhiba_session";
export const OAUTH_STATE_COOKIE = "mawhiba_oauth_state";
export const ONE_YEAR_MS = 1000 * 60 * 60 * 24 * 365;
export const UNAUTHED_ERR_MSG = "غير مصرح لك بالوصول، يرجى تسجيل الدخول.";

export function encodeOAuthState(payload: unknown): string {
  try {
    const json = JSON.stringify(payload ?? {});
    return btoa(unescape(encodeURIComponent(json)));
  } catch {
    return "";
  }
}