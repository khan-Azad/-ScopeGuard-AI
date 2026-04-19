import CryptoJS from "crypto-js";

function getKey(): string | null {
  return process.env.CONTRACT_ENCRYPTION_KEY ?? null;
}

export function encryptContractText(plain: string): string | null {
  const key = getKey();
  if (!key) return null;
  return CryptoJS.AES.encrypt(plain, key).toString();
}

export function decryptContractText(cipher: string): string | null {
  const key = getKey();
  if (!key) return null;
  const bytes = CryptoJS.AES.decrypt(cipher, key);
  const text = bytes.toString(CryptoJS.enc.Utf8);
  return text || null;
}
