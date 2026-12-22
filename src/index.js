// Everything on the site is a static file. Only the teasers pass through here,
// because Safari and iPhones refuse to play video without byte-range support,
// which Cloudflare's static file hosting doesn't provide by itself.
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 200) return response;

    const headers = new Headers(response.headers);
    headers.set('Accept-Ranges', 'bytes');

    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') ?? '');
    const wantsPart = request.method === 'GET' && range && (range[1] || range[2]) && !request.headers.has('If-Range');
    if (!wantsPart) return new Response(response.body, { headers });

    const file = await response.arrayBuffer();
    const size = file.byteLength;
    // "bytes=-500" means the last 500 bytes
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;

    headers.delete('Content-Length');
    if (start > end) {
      headers.set('Content-Range', 'bytes */' + size);
      return new Response(null, { status: 416, headers });
    }
    headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    return new Response(file.slice(start, end + 1), { status: 206, headers });
  },
};
