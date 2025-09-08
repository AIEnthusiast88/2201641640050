export function generateShortcode(existingCodes) {
  let code;
  do {
    code = Math.random().toString(36).substr(2, 6);
  } while (existingCodes.includes(code));
  return code;
}
