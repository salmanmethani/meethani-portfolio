export const accessCookieName = "case_access";

// The cookie holds a hash of the password, so changing the password signs everyone out.
export async function accessToken(password: string): Promise<string> {
  const data = new TextEncoder().encode(`meethani-case-studies:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
