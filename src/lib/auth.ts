import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import { User } from '@/types';

const usersPath = path.join(process.cwd(), 'src/data/users.json');
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export async function getUsers(): Promise<User[]> {
  try {
    const fileContents = fs.readFileSync(usersPath, 'utf8');
    const data = JSON.parse(fileContents);
    return data.users;
  } catch (error) {
    console.error('Error reading users file:', error);
    return [];
  }
}

export async function validateUser(email: string, password: string): Promise<User | null> {
  const users = await getUsers();
  const user = users.find(u => u.email === email);
  
  if (!user) {
    return null;
  }

  const isValidPassword = await bcrypt.compare(password, user.password);
  return isValidPassword ? user : null;
}

export function generateToken(user: User): string {
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );
}

export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

// For creating admin password: password123
// console.log(await hashPassword('password123'));
// Result: $2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa