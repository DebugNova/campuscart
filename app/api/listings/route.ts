import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const college = searchParams.get('college') || 'all';
  const category = searchParams.get('category') || 'all';
  const q = searchParams.get('q') || '';

  return NextResponse.json({
    success: true,
    meta: {
      college,
      category,
      query: q,
      timestamp: new Date().toISOString()
    }
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, price, category_id, condition, location, seller_id, college_id } = body;

    // Strict backend validation
    if (!title || title.trim().length < 3) {
      return NextResponse.json(
        { success: false, error: 'Product title must be at least 3 characters long.' },
        { status: 400 }
      );
    }

    if (typeof price !== 'number' || price <= 0) {
      return NextResponse.json(
        { success: false, error: 'Price must be a positive number in INR (₹).' },
        { status: 400 }
      );
    }

    if (!category_id || !condition || !location) {
      return NextResponse.json(
        { success: false, error: 'Category, condition, and campus location are required.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Listing validated and ready for indexing.',
      listing: {
        ...body,
        id: `listing_srv_${Date.now()}`,
        status: 'active',
        created_at: new Date().toISOString()
      }
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Invalid request payload';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
