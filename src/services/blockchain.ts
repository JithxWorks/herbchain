export async function computeEventHash(data: {
  batchId: string;
  eventType: string;
  timestamp: string;
  actorId: string;
  previousEventHash: string;
}): Promise<string> {
  const str = `${data.batchId}|${data.eventType}|${data.timestamp}|${data.actorId}|${data.previousEventHash}`;
  const encoder = new TextEncoder();
  const bytes = encoder.encode(str);

  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return '0x' + hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  } else {
    // Fallback hash generator
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return '0x' + Math.abs(hash).toString(16).padStart(64, 'a');
  }
}

export function truncateHash(hash: string, startChars = 6, endChars = 6): string {
  if (!hash || hash.length <= startChars + endChars) return hash;
  return `${hash.slice(0, startChars)}...${hash.slice(-endChars)}`;
}
