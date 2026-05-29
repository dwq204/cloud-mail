import resendService from '../service/resend-service';
import app from '../hono/hono';
import { Webhook } from 'svix';

app.post('/webhooks',async (c) => {
	try {
		const signingSecret = c.env.resend_webhook_secret;
		const body = await c.req.text();

		if (signingSecret) {
			const wh = new Webhook(signingSecret);
			const headers = {
				'svix-id': c.req.header('svix-id'),
				'svix-timestamp': c.req.header('svix-timestamp'),
				'svix-signature': c.req.header('svix-signature'),
			};
			wh.verify(body, headers);
		}

		const payload = JSON.parse(body);
		await resendService.webhooks(c, payload);
		return c.text('success', 200)
	} catch (e) {
		return  c.text(e.message, 500)
	}
})
