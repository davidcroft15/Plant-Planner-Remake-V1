import { NextRequest, NextResponse } from 'next/server';
import { getContent, updateContent } from '@/lib/content';
import { verifyToken } from '@/lib/auth';

async function authenticateRequest(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.substring(7);
  const decoded = verifyToken(token);
  
  if (!decoded || decoded.role !== 'admin') {
    return null;
  }

  return decoded;
}

export async function GET(request: NextRequest) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const content = await getContent();
    return NextResponse.json(content);
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const newContent = await request.json();
    
    // Basic validation
    if (!newContent || typeof newContent !== 'object') {
      return NextResponse.json(
        { error: 'Invalid content data' },
        { status: 400 }
      );
    }

    await updateContent(newContent);
    
    return NextResponse.json({ 
      message: 'Content updated successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error updating content:', error);
    return NextResponse.json(
      { error: 'Failed to update content' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { section, data } = await request.json();
    
    if (!section || !data) {
      return NextResponse.json(
        { error: 'Section and data are required' },
        { status: 400 }
      );
    }

    const currentContent = await getContent();
    
    // Update specific section
    const updatedContent = {
      ...currentContent,
      [section]: data
    };

    await updateContent(updatedContent);
    
    return NextResponse.json({ 
      message: `${section} section updated successfully`,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error updating content section:', error);
    return NextResponse.json(
      { error: 'Failed to update content section' },
      { status: 500 }
    );
  }
}