import crypto from 'node:crypto';

const ALGORITHM = 'aes-256-gcm';

function getSecretKey(): Buffer {
  const secretKey = process.env.SECRET_KEY;
  if (!secretKey) {
    throw new Error('Thiếu biến môi trường SECRET_KEY. Vui lòng kiểm tra file .env');
  }
  // Băm secretKey thành đúng 32 bytes chuẩn AES-256
  return crypto.createHash('sha256').update(secretKey).digest();
}

export function encryptData(plainText: string): string {
  if (!plainText) {
    throw new Error('Dữ liệu đầu vào để mã hóa không được để trống.');
  }
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGORITHM, getSecretKey(), iv);
  
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  // Ghép iv : authTag : dữ liệu mã hóa thành 1 chuỗi
  return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
}

export function decryptData(cipherText?: string): string {
  if (!cipherText) {
    throw new Error('Chuỗi mã hóa đầu vào bị rỗng hoặc undefined.');
  }

  const parts = cipherText.split(':');
  if (parts.length !== 3) {
    throw new Error('Định dạng chuỗi mã hóa không hợp lệ.');
  }

  const [ivHex, authTagHex, encryptedHex] = parts;
  const decipher = crypto.createDecipheriv(ALGORITHM, getSecretKey(), Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encryptedHex, 'hex')),
    decipher.final(),
  ]);

  return decrypted.toString('utf8');
}