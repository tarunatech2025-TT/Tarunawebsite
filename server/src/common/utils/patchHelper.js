import { AppError } from '../errors/AppError.js';

/**
 * Picks only defined keys from body that exist in allowedKeys,
 * ensuring partial PATCH requests never overwrite unedited columns.
 */
export function buildPartialPatch(body, allowedKeys) {
  const patch = {};
  for (const key of allowedKeys) {
    if (Object.prototype.hasOwnProperty.call(body, key) && body[key] !== undefined) {
      patch[key] = body[key];
    }
  }
  if (Object.keys(patch).length === 0) {
    throw new AppError('No valid fields provided to update', 400);
  }
  return patch;
}
