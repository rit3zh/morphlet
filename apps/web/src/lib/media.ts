/** The one range a video player asks for: `bytes=0-1`, `bytes=500-` or `bytes=-500`. */
const RANGE = /^bytes=(\d*)-(\d*)$/;

interface IByteRange {
  start: number;
  end: number;
}

/** Reads a `Range` header. `null` means the file has no such bytes. */
function parseRange(header: string, size: number): IByteRange | null | undefined {
  const match = RANGE.exec(header.trim());
  if (!match || (!match[1] && !match[2])) {
    return undefined;
  }

  const [, from = '', to = ''] = match;
  const start = from ? Number(from) : Math.max(0, size - Number(to));
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  return start > end || start >= size ? null : { start, end };
}

/**
 * Serves a recording. Safari only plays a video whose server answers range requests, so when the
 * assets layer sends the whole file for one, cut the range out here. The files are small.
 */
async function serveMedia(request: Request, assets: Pick<Fetcher, 'fetch'>): Promise<Response> {
  const response = await assets.fetch(request);
  const header = request.headers.get('Range');
  if (!header || response.status !== 200) {
    const headers = new Headers(response.headers);
    headers.set('Accept-Ranges', 'bytes');
    return new Response(response.body, { status: response.status, headers });
  }

  const file = await response.arrayBuffer();
  const range = parseRange(header, file.byteLength);
  const headers = new Headers(response.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.delete('Content-Length');

  if (range === undefined) {
    return new Response(file, { headers });
  }
  if (range === null) {
    headers.set('Content-Range', `bytes */${file.byteLength}`);
    return new Response(null, { status: 416, headers });
  }

  headers.set('Content-Range', `bytes ${range.start}-${range.end}/${file.byteLength}`);
  return new Response(file.slice(range.start, range.end + 1), {
    status: 206,
    headers,
  });
}

export { parseRange, serveMedia };
