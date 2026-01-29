"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmilebackTrigger = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const dayjs_1 = __importDefault(require("dayjs"));
const utc_1 = __importDefault(require("dayjs/plugin/utc"));
dayjs_1.default.extend(utc_1.default);
class SmilebackTrigger {
    constructor() {
        this.description = {
            displayName: 'SmileBack Trigger',
            name: 'smilebackTrigger',
            icon: 'file:smileback.svg',
            polling: true,
            group: ['trigger'],
            version: 1,
            description: 'Triggers when new SmileBack reviews are received.',
            defaults: {
                name: 'SmileBack Trigger',
            },
            inputs: [],
            outputs: ["main"],
            credentials: [
                {
                    name: 'smilebackApi',
                    required: true,
                },
            ],
            properties: [
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    options: [
                        {
                            name: 'Review',
                            value: 'review',
                        },
                    ],
                    default: 'review',
                    noDataExpression: true,
                    required: true,
                },
                {
                    displayName: 'Include Unrated',
                    name: 'includeUnrated',
                    type: 'boolean',
                    default: false,
                    description: 'Whether to include unrated reviews',
                },
            ],
        };
    }
    async poll() {
        let responseData = [];
        try {
            const parameters = {
                includeUnrated: this.getNodeParameter('includeUnrated', 1),
                resource: this.getNodeParameter('resource', 0),
            };
            const staticData = this.getWorkflowStaticData('node');
            const now = (0, dayjs_1.default)().utc().format();
            const lastTimestamp = staticData.lastTimestamp || now;
            const qs = {};
            if (lastTimestamp) {
                qs.modified_since = new Date(lastTimestamp).toISOString();
            }
            if (parameters.includeUnrated) {
                qs.include_unrated = 'true';
            }
            const credentials = await this.getCredentials('smilebackApi');
            const requiredCredFields = {
                baseUrl: credentials.baseUrl,
                username: credentials.username,
                password: credentials.password,
                clientId: credentials.clientId,
                clientSecret: credentials.clientSecret,
            };
            for (const [field, value] of Object.entries(requiredCredFields)) {
                if (!value) {
                    throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Missing required credential: ${field}`);
                }
            }
            const tokenResponse = await this.helpers.request({
                method: 'POST',
                url: `${requiredCredFields.baseUrl}/token/`,
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                form: {
                    grant_type: 'password',
                    username: requiredCredFields.username,
                    password: requiredCredFields.password,
                    client_id: requiredCredFields.clientId,
                    client_secret: requiredCredFields.clientSecret,
                },
                json: true,
            });
            if (!tokenResponse.access_token) {
                console.log('Token response:', tokenResponse);
                throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Failed to obtain access token. Check credentials.');
            }
            const accessToken = tokenResponse.access_token;
            console.log('[SMILEBACK]', 'Making API request to:', `${requiredCredFields.baseUrl}/v3/reviews/`, qs);
            const apiResponse = await this.helpers.request({
                url: `${requiredCredFields.baseUrl}/v3/reviews/`,
                method: 'GET',
                qs,
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
                json: true,
            });
            if (!apiResponse) {
                console.log('Empty API response');
                throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Empty API response received');
            }
            if (!Array.isArray(apiResponse.results)) {
                console.log('Invalid API response structure:', apiResponse);
                throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Invalid API response format. Expected "results" array.');
            }
            responseData = apiResponse.results.map((review) => {
                const requiredFields = ['rating', 'last_modified'];
                for (const field of requiredFields) {
                    if (!(field in review)) {
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Missing required field "${field}" in review data`);
                    }
                }
                return review;
            });
            console.log('[SMILEBACK]', `Received ${responseData.length} reviews`);
            staticData.lastTimestamp = now;
            console.log('[SMILEBACK]', 'Latest timestamp saved:', now);
            return [responseData.map((item) => ({ json: item }))];
        }
        catch (error) {
            console.log('Error details:', error);
            if (error instanceof n8n_workflow_1.NodeOperationError) {
                throw error;
            }
            if (error instanceof Error) {
                throw new n8n_workflow_1.NodeOperationError(this.getNode(), `SmileBack Trigger Error: ${error.message}`);
            }
            throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Unknown error occurred');
        }
    }
}
exports.SmilebackTrigger = SmilebackTrigger;
//# sourceMappingURL=SmilebackTrigger.node.js.map