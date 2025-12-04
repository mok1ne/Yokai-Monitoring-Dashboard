import { NextRequest } from 'next/server';
import { updateYokaiThreatLevel } from '../yokai/route';

const threatLevels = ['Low', 'Medium', 'High', 'Critical'] as const;

export async function GET(request: NextRequest) {
  const encoder = new TextEncoder();

  const customReadable = new ReadableStream({
    start(controller) {
      const interval = setInterval(() => {
        const randomId = String(Math.floor(Math.random() * 6) + 1);
        const randomThreatLevel = threatLevels[Math.floor(Math.random() * threatLevels.length)];

        updateYokaiThreatLevel(randomId, randomThreatLevel);

        const data = {
          id: randomId,
          threatLevel: randomThreatLevel,
          timestamp: Date.now(),
        };

        const message = `data: ${JSON.stringify(data)}\n\n`;
        controller.enqueue(encoder.encode(message));
      }, 5000);

      request.signal.addEventListener('abort', () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new Response(customReadable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}