import AppError from "./AppError";

export const normalizeMobileNumber = (mobileNumber: string): string => {
  const cleanedNumber = mobileNumber.replace(/[\s-]/g, "");

  if (/^07\d{8}$/.test(cleanedNumber)) {
    return `+94${cleanedNumber.substring(1)}`;
  }

  if (/^7\d{8}$/.test(cleanedNumber)) {
    return `+94${cleanedNumber}`;
  }

  const internationalNumber = cleanedNumber.startsWith("+")
    ? cleanedNumber.substring(1)
    : cleanedNumber;

  if (/^947\d{8}$/.test(internationalNumber)) {
    return `+${internationalNumber}`;
  }

  throw new AppError("Invalid Sri Lankan mobile number format", 400);
};