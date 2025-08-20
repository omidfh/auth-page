export function validateIranianPhone(phone: string): boolean {
  const iranianPhoneRegex = /^09\d{9}$/;
  return iranianPhoneRegex.test(phone);
}
