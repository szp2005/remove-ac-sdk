import cjs from "./index.cjs";

export const {
  SDK_VERSION,
  USER_AGENT,
  VALID_SIZES,
  VALID_FORMATS,
  VALID_CHANNELS,
  VALID_TYPES,
  VALID_SHADOW_TYPES,
  MAX_COMBINED_UPLOAD_BYTES,
  parseImageDimensions,
  RemoveAcError,
  deriveSubIdempotencyKey,
  RemoveAcClient,
  removeBackgroundFromImageFile,
  removeBackgroundFromImageUrl,
  removeBackgroundFromImageBase64,
} = cjs;

export default cjs.RemoveAcClient;
