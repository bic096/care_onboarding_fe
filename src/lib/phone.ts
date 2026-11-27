import { getCountryCallingCode, validatePhoneNumberLength, type CountryCode } from "libphonenumber-js";

export type PhoneNumber = { country: CountryCode; number: string };
export const DEFAULT_PHONE_COUNTRY: CountryCode = "SD";
export const PHONE_NUMBER_ERROR = "Enter a valid phone number for the selected country.";

export function phoneDigits(raw: string): string {
  return raw.replace(/\D/g, "").slice(0, 15);
}

export function validPhone(phone: PhoneNumber): boolean {
  return /^\d+$/.test(phone.number) && validatePhoneNumberLength(phone.number, phone.country) === undefined;
}

export function phoneToInternational(phone: PhoneNumber): string {
  if (!validPhone(phone)) throw new Error(PHONE_NUMBER_ERROR);
  return `+${getCountryCallingCode(phone.country)}${phone.number}`;
}
