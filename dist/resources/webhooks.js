import { BaseResource } from './base';
export class WebhooksResource extends BaseResource {
    async list(filters) {
        return this.requestGet('/webhooks', filters);
    }
    async get(webhookId) {
        return this.requestGet(`/webhooks/${webhookId}`);
    }
    async create(data) {
        return this.requestPost('/webhooks', data);
    }
    async update(webhookId, data) {
        return this.requestPatch(`/webhooks/${webhookId}`, data);
    }
    async delete(webhookId) {
        return this.requestDelete(`/webhooks/${webhookId}`);
    }
    async test(webhookId) {
        return this.requestPost(`/webhooks/${webhookId}/test`, {});
    }
    async getLogs(webhookId, filters) {
        return this.requestGet(`/webhooks/${webhookId}/logs`, filters);
    }
    verifySignature(payload, signature, secret) {
        const crypto = require('crypto');
        const expectedSignature = crypto
            .createHmac('sha256', secret)
            .update(payload)
            .digest('hex');
        return signature === `sha256=${expectedSignature}`;
    }
}
//# sourceMappingURL=webhooks.js.map