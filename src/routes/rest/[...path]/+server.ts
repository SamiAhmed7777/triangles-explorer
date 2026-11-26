import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

/**
 * GET /rest/* — public read-only proxy for the documented REST endpoints.
 *
 * The explorer pages already read chain data from TRIANGLES_API_URL (the local
 * REST layer over the node). This route makes the documented READ endpoints
 * answer on this site's own domain, so the API documentation at /api is true
 * for https://blocks.cryptographic-triangles.org/rest/*.
 *
 * GET only, exact path whitelist: wallet endpoints, transaction broadcast
 * (tx/send, tx/decode), raw-hex formats and /rest/checkpoint are deliberately
 * NOT proxied — those require running your own Triangles daemon with -rest=1
 * (see /api).
 */

const API_BASE = (env.TRIANGLES_API_URL || 'http://127.0.0.1:3051').replace(/\/+$/, '');

// Exact whitelist of the read endpoints this explorer serves.
const READ_ENDPOINTS: RegExp[] = [
	/^chaininfo$/,
	/^mempool$/,
	/^supply$/,
	/^staking$/,
	/^mining$/,
	/^network$/,
	/^peers$/,
	/^difficulty$/,
	/^subsidy$/,
	/^estimatefee$/,
	/^block\/[0-9a-f]{64}$/,
	/^blockheader\/[0-9a-f]{64}$/,
	/^blockbyheight\/\d{1,8}$/,
	/^blockhashbyheight\/\d{1,8}$/,
	/^tx\/[0-9a-f]{64}$/,
	/^validate\/[A-Za-z0-9]{20,60}$/,
	/^address\/[A-Za-z0-9]{20,60}\/(balance|utxos|txids)$/
];

export const GET: RequestHandler = async ({ params, url }) => {
	const path = (params.path ?? '').replace(/^\/+/, '');

	if (!READ_ENDPOINTS.some((re) => re.test(path))) {
		return json(
			{ error: 'Not available on this explorer. Read endpoints only — see /api for the full list.' },
			{ status: 404 }
		);
	}

	// Forward only the documented query parameters.
	const search = new URLSearchParams(url.searchParams);
	const allowed = new Set(['start', 'end']);
	for (const key of [...search.keys()]) {
		if (!allowed.has(key)) search.delete(key);
	}
	const target = `${API_BASE}/rest/${path}${search.size ? `?${search}` : ''}`;

	try {
		const upstream = await fetch(target, {
			headers: { accept: 'application/json' },
			signal: AbortSignal.timeout(15_000)
		});
		const body = await upstream.text();
		return new Response(body, {
			status: upstream.status,
			headers: {
				'content-type': upstream.headers.get('content-type') ?? 'application/json',
				'cache-control': 'public, max-age=5'
			}
		});
	} catch {
		return json({ error: 'Upstream chain-data service unavailable' }, { status: 502 });
	}
};
