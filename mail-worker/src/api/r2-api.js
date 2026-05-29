import r2Service from '../service/r2-service';
import app from '../hono/hono';
import BizError from '../error/biz-error';

app.get('/oss/*', async (c) => {
	const key = decodeURIComponent(c.req.path.split('/oss/')[1]);

	if (!key || key.includes('..') || key.startsWith('/')) {
		throw new BizError('Invalid path', 400);
	}

	const obj = await r2Service.getObj(c, key);

	if (!obj) {
		throw new BizError('Not found', 404);
	}

	return new Response(obj.body, {
		headers: {
			'Content-Type': obj.httpMetadata?.contentType || 'application/octet-stream',
			'Content-Disposition': obj.httpMetadata?.contentDisposition || null
		}
	});
});


