import fs from 'fs';
import path from 'path';
import { Content } from '@/types';

const contentPath = path.join(process.cwd(), 'src/data/content.json');

export async function getContent(): Promise<Content> {
  try {
    const fileContents = fs.readFileSync(contentPath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    console.error('Error reading content file:', error);
    throw new Error('Failed to load content');
  }
}

export async function updateContent(newContent: Content): Promise<void> {
  try {
    fs.writeFileSync(contentPath, JSON.stringify(newContent, null, 2));
  } catch (error) {
    console.error('Error writing content file:', error);
    throw new Error('Failed to update content');
  }
}

export async function getPageContent(page: keyof Content) {
  const content = await getContent();
  return content[page];
}