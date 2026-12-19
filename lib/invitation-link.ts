/** Keep URL handling independent of React so links can be tested directly. */
export const MAX_GUEST_NAME_LENGTH = 100;

export function normaliseGuestName(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
}

export function isValidGuestName(value: string): boolean {
  const name = normaliseGuestName(value);
  return name.length >= 2 && name.length <= MAX_GUEST_NAME_LENGTH;
}

export function readInvitationLink(search: string) {
  const params = new URLSearchParams(search);
  const isPersonalised = params.has("guest") || params.has("to");
  // Continue accepting older links that use ?to= rather than ?guest=.
  const name = normaliseGuestName(params.get("guest") ?? params.get("to") ?? "");
  return { isPersonalised, guestName: isValidGuestName(name) ? name : "" };
}

export function createInvitationLink(currentUrl: string, guestName: string): string {
  if (!isValidGuestName(guestName)) throw new Error("Enter a full name (2-100 characters).");
  const url = new URL(currentUrl);
  // Preserve the deployed domain and path, but discard tracking parameters and scroll anchors.
  url.search = "";
  url.hash = "";
  url.searchParams.set("guest", normaliseGuestName(guestName));
  return url.toString();
}
