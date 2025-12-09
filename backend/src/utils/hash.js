import bcrypt from 'bcryptjs';

export async function hashPassword(password_hash) {
  return bcrypt.hash(password_hash, 10);
}

export async function verifyPassword(password_hash, hash) {
  return bcrypt.compare(password_hash, hash);
}