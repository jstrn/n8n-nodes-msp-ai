"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Smileback = void 0;
const properties = __importStar(require("./properties"));
class Smileback {
    constructor() {
        this.description = {
            displayName: 'Smileback',
            name: 'smileback',
            icon: 'file:smileback.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["operation"]}}',
            description: 'Consume Smileback API using the OpenAPI schema',
            defaults: {
                name: 'Smileback',
            },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'smilebackApi',
                    required: true,
                },
            ],
            properties: [...properties.operations],
        };
    }
    async execute() {
        const items = this.getInputData();
        const credentials = (await this.getCredentials('smilebackApi'));
        const baseUrl = `${credentials.baseUrl}/v3`;
        const tokenResponse = await this.helpers.request({
            method: 'POST',
            url: `${credentials.baseUrl}/token/`,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            form: {
                grant_type: 'password',
                username: credentials.username,
                password: credentials.password,
                client_id: credentials.clientId,
                client_secret: credentials.clientSecret,
                scope: 'read read_recent',
            },
            json: true,
        });
        const accessToken = tokenResponse.access_token;
        const returnData = [];
        for (let i = 0; i < items.length; i++) {
            const resource = this.getNodeParameter('resource', i);
            const lastModifiedSince = this.getNodeParameter('lastModifiedSince', i, '');
            const limit = 100;
            const offset = 0;
            let endpoint = '';
            switch (resource) {
                case 'review':
                    endpoint = '/reviews';
                    break;
                case 'nps-response':
                    endpoint = '/nps-responses';
                    break;
                case 'prj-response':
                    endpoint = '/prj-responses';
                    break;
                case 'csat-agents':
                    endpoint = '/csat-agents';
                    break;
                case 'csat-boards':
                    endpoint = '/csat-boards';
                    break;
                case 'csat-companies':
                    endpoint = '/csat-companies';
                    break;
                case 'csat-contacts':
                    endpoint = '/csat-contacts';
                    break;
                case 'nps-campaigns':
                    endpoint = '/nps-campaigns';
                    break;
                case 'prj-surveys':
                    endpoint = '/prj-surveys';
                    break;
            }
            if (endpoint) {
                let currentUrl = `${baseUrl}${endpoint}?limit=${limit}&offset=${offset}`;
                if (lastModifiedSince) {
                    currentUrl += `&modified_since=${encodeURIComponent(lastModifiedSince)}`;
                }
                let hasNextPage = true;
                while (hasNextPage) {
                    console.log('Making API request to:', currentUrl);
                    const apiResponse = await this.helpers.request({
                        method: 'GET',
                        uri: currentUrl,
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                        },
                        json: true,
                    });
                    const results = apiResponse.results || [];
                    for (const result of results) {
                        returnData.push({ json: result });
                    }
                    if (apiResponse.next) {
                        currentUrl = apiResponse.next;
                        await new Promise((resolve) => setTimeout(resolve, 100));
                    }
                    else {
                        hasNextPage = false;
                    }
                }
            }
            else {
                returnData.push({ json: { message: 'Resource not supported', resource } });
            }
        }
        return [returnData];
    }
}
exports.Smileback = Smileback;
//# sourceMappingURL=Smileback.node.js.map