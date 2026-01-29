"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmilebackApi = void 0;
class SmilebackApi {
    constructor() {
        this.name = 'smilebackApi';
        this.displayName = 'Smileback API';
        this.documentationUrl = 'https://docs.connectwise.com/SmileBack/040/010/010';
        this.properties = [
            {
                displayName: 'API Base URL',
                name: 'baseUrl',
                type: 'string',
                default: 'https://app.smileback.io/api',
                description: 'The base URL of the Smileback API',
            },
            {
                displayName: 'Client ID',
                name: 'clientId',
                type: 'string',
                description: 'Obtain Client ID and Secret from https://app.smileback.io/account/api-credentials/',
                default: '',
                required: true,
            },
            {
                displayName: 'Client Secret',
                name: 'clientSecret',
                type: 'string',
                typeOptions: {
                    password: true,
                },
                default: '',
                required: true,
            },
            {
                displayName: 'Username',
                name: 'username',
                type: 'string',
                default: '',
                required: true,
            },
            {
                displayName: 'Password',
                name: 'password',
                type: 'string',
                typeOptions: {
                    password: true,
                },
                default: '',
                required: true,
            },
        ];
    }
}
exports.SmilebackApi = SmilebackApi;
//# sourceMappingURL=SmilebackApi.credentials.js.map