import { NextRequest, NextResponse } from 'next/server';
import { yokaiSchema } from '@/shared/lib/schemas/yokai.schema';
import { updateYokaiStatus, getYokais } from '../../route';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  await new Promise(resolve => setTimeout(resolve, 1000));

  if (Math.random() < 0.3) {
    return NextResponse.json(
      { error: 'Capture failed: Spirit is too powerful!' },
      { status: 500 }
    );
  }

  const yokais = getYokais();
  const yokai = yokais.find(y => y.id === id);
  
  if (!yokai) {
    return NextResponse.json(
      { error: 'Yokai not found' },
      { status: 404 }
    );
  }

  const updatedYokai = updateYokaiStatus(id, 'Captured');

  if (!updatedYokai) {
    return NextResponse.json(
      { error: 'Failed to update yokai' },
      { status: 500 }
    );
  }

  const validatedYokai = yokaiSchema.parse(updatedYokai);

  return NextResponse.json(validatedYokai);
}