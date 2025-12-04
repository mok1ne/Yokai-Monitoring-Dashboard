import { NextResponse } from 'next/server';
import { yokaiSchema } from '@/shared/lib/schemas/yokai.schema';
import type { Yokai } from '@/shared/types/yokai.types';

let yokais: Yokai[] = [
  { id: '1', name: 'Kitsune', threatLevel: 'High', location: 'Shibuya', status: 'Active' },
  { id: '2', name: 'Tanuki', threatLevel: 'Low', location: 'Shinjuku', status: 'Active' },
  { id: '3', name: 'Tengu', threatLevel: 'Critical', location: 'Akihabara', status: 'Active' },
  { id: '4', name: 'Kappa', threatLevel: 'Medium', location: 'Asakusa', status: 'Active' },
  { id: '5', name: 'Oni', threatLevel: 'High', location: 'Roppongi', status: 'Active' },
  { id: '6', name: 'Yuki-onna', threatLevel: 'Medium', location: 'Ginza', status: 'Active' },
];

export async function GET() {
  try {
    const validatedYokais = yokais.map(yokai => yokaiSchema.parse(yokai));
    
    return NextResponse.json(validatedYokais);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch yokais' },
      { status: 500 }
    );
  }
}

export function getYokais() {
  return yokais;
}

export function updateYokaiStatus(id: string, status: 'Active' | 'Captured') {
  yokais = yokais.map(y => y.id === id ? { ...y, status } : y);
  return yokais.find(y => y.id === id);
}

export function updateYokaiThreatLevel(id: string, threatLevel: Yokai['threatLevel']) {
  yokais = yokais.map(y => y.id === id ? { ...y, threatLevel } : y);
}