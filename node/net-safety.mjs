import cjs from "./net-safety.cjs";

export const {
  isPrivateIpv4Octets,
  isPrivateIpv4,
  parseIpv6Words,
  isPrivateIpv6,
  isDisallowedIpAddress,
  isDisallowedRemoteUrl,
  isFirstPartyRemoveAcHost,
  isAllowedDirectEndpointHost,
  resolveValidatedRemoteUrl,
  validateRemoteImageUrl,
  isLoopbackTestOrigin,
  validateHttpsEndpointUrl,
  validateDirectEndpointUrl,
  detectSupportedImageFormat,
  fetchPinnedResponseBytes,
  fetchSafeRemoteImageBytes,
  fetchWithoutRedirects,
} = cjs;
