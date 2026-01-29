"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectWiseManageApi = void 0;
class ConnectWiseManageApi {
    constructor() {
        this.name = 'connectWiseManageApi';
        this.displayName = 'ConnectWise Manage API';
        this.documentationUrl = 'https://developer.connectwise.com/Products/Manage/REST';
        this.properties = [
            {
                displayName: 'Site URL',
                name: 'siteUrl',
                type: 'options',
                options: [
                    {
                        name: 'Australia (api-au.myconnectwise.net)',
                        value: 'https://api-au.myconnectwise.net',
                    },
                    {
                        name: 'Europe (api-eu.myconnectwise.net)',
                        value: 'https://api-eu.myconnectwise.net',
                    },
                    {
                        name: 'North America (api-na.myconnectwise.net)',
                        value: 'https://api-na.myconnectwise.net',
                    },
                    {
                        name: 'Staging (api-staging.connectwisedev.com)',
                        value: 'https://api-staging.connectwisedev.com',
                    },
                ],
                default: 'https://api-na.myconnectwise.net',
                description: 'The URL of your ConnectWise Manage instance',
            },
            {
                displayName: 'Client ID',
                name: 'clientId',
                type: 'string',
                default: '',
                description: 'The Client ID (GUID) assigned to your integration',
                required: true,
            },
            {
                displayName: 'Company ID',
                name: 'companyId',
                type: 'string',
                default: '',
                description: 'The Company ID used to access the API',
                required: true,
            },
            {
                displayName: 'Public Key',
                name: 'publicKey',
                type: 'string',
                default: '',
                typeOptions: {
                    password: true,
                },
                description: 'The Public Key for API authentication',
                required: true,
            },
            {
                displayName: 'Private Key',
                name: 'privateKey',
                type: 'string',
                default: '',
                typeOptions: {
                    password: true,
                },
                description: 'The Private Key for API authentication',
                required: true,
            },
        ];
        this.test = {
            request: {
                baseURL: '={{$credentials.siteUrl}}',
                url: '/v4_6_release/apis/3.0/company/companies',
                method: 'GET',
            },
        };
    }
    async authenticate(credentials, requestOptions) {
        const base64Auth = Buffer.from(`${credentials.companyId}+${credentials.publicKey}:${credentials.privateKey}`).toString('base64');
        requestOptions.headers = {
            ...requestOptions.headers,
            clientId: credentials.clientId,
            Authorization: `Basic ${base64Auth}`,
        };
        return requestOptions;
    }
}
exports.ConnectWiseManageApi = ConnectWiseManageApi;
//# sourceMappingURL=ConnectWiseManageApi.credentials.js.map