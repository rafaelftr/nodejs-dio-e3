import { randomInt } from "node:crypto";

const PASSWORD_LENGTH = 16;
const PASSWORD_CHARACTERS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

export function generateRandomPassword() {
  return Array.from({ length: PASSWORD_LENGTH }, () =>
    PASSWORD_CHARACTERS[randomInt(PASSWORD_CHARACTERS.length)],
  ).join("");
}