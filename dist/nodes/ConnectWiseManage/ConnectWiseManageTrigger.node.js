"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectWiseManageTrigger = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class ConnectWiseManageTrigger {
    constructor() {
        this.description = {
            displayName: 'ConnectWise Manage Trigger',
            name: 'connectWiseManageTrigger',
            icon: 'file:connectwise.svg',
            group: ['trigger'],
            version: 1,
            description: 'Handle ConnectWise Manage events via webhooks',
            defaults: {
                name: 'ConnectWise Manage Trigger',
            },
            inputs: [],
            outputs: ["main"],
            credentials: [
                {
                    name: 'connectWiseManageApi',
                    required: true,
                },
            ],
            webhooks: [
                {
                    name: 'default',
                    httpMethod: 'POST',
                    responseMode: 'onReceived',
                    path: 'webhook',
                },
            ],
            properties: [
                {
                    displayName: 'Filter Notes',
                    name: 'filterNotes',
                    type: 'boolean',
                    default: false,
                    displayOptions: {
                        show: {
                            type: ['Ticket'],
                        },
                    },
                    description: 'Whether to filter ticket notes by type',
                },
                {
                    displayName: 'Note Types',
                    name: 'noteTypes',
                    type: 'multiOptions',
                    default: [],
                    displayOptions: {
                        show: {
                            type: ['Ticket'],
                            filterNotes: [true],
                        },
                    },
                    options: [
                        { name: 'Detail Description', value: 'detailDescription' },
                        { name: 'Internal Analysis', value: 'internalAnalysis' },
                        { name: 'Resolution', value: 'resolution' },
                    ],
                    description: 'Types of notes to include in the trigger',
                },
                {
                    displayName: 'Event Type',
                    name: 'type',
                    type: 'options',
                    options: [
                        { name: 'Activity', value: 'Activity' },
                        { name: 'Agreement', value: 'Agreement' },
                        { name: 'Company', value: 'Company' },
                        { name: 'Configuration', value: 'Configuration' },
                        { name: 'Contact', value: 'Contact' },
                        { name: 'Expense', value: 'Expense' },
                        { name: 'Invoice', value: 'Invoice' },
                        { name: 'Member', value: 'Member' },
                        { name: 'Opportunity', value: 'Opportunity' },
                        { name: 'Product Catalog', value: 'ProductCatalog' },
                        { name: 'Project', value: 'Project' },
                        { name: 'Purchase Order', value: 'PurchaseOrder' },
                        { name: 'Schedule', value: 'Schedule' },
                        { name: 'Service Ticket', value: 'Ticket' },
                        { name: 'Time', value: 'Time' },
                    ],
                    default: 'Ticket',
                    required: true,
                    description: 'The type of event to watch',
                },
                {
                    displayName: 'Level',
                    name: 'level',
                    type: 'options',
                    required: true,
                    displayOptions: {
                        show: {
                            type: ['Ticket'],
                        },
                    },
                    options: [
                        { name: 'Board', value: 'Board' },
                        { name: 'Owner', value: 'Owner' },
                    ],
                    default: 'Owner',
                    description: 'The level of the callback for Service Tickets',
                },
                {
                    displayName: 'Level',
                    name: 'level',
                    type: 'hidden',
                    default: 'Owner',
                    required: true,
                    displayOptions: {
                        hide: {
                            type: ['Ticket'],
                        },
                    },
                },
                {
                    displayName: 'Level Value Name or ID',
                    name: 'levelValue',
                    type: 'options',
                    typeOptions: {
                        loadOptionsMethod: 'getLevelValues',
                    },
                    displayOptions: {
                        show: {
                            type: ['Ticket'],
                            level: ['Board'],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
                },
                {
                    displayName: 'Active',
                    name: 'active',
                    type: 'boolean',
                    default: true,
                    description: 'Whether this webhook trigger is active',
                },
                {
                    displayName: 'Self-Suppressed',
                    name: 'isSelfSuppressed',
                    type: 'boolean',
                    default: true,
                    description: 'Whether to suppress notifications for changes made by this integration',
                },
            ],
        };
        this.methods = {
            loadOptions: {
                getLevelValues: async function () {
                    const options = [];
                    const level = this.getCurrentNodeParameter('level');
                    if (level === 'Board') {
                        try {
                            const credentials = await this.getCredentials('connectWiseManageApi');
                            const response = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                                method: Methods.GET,
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                                uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/service/boards?pageSize=1000&page=1`,
                                json: true,
                            });
                            if (Array.isArray(response)) {
                                for (const item of response) {
                                    if (item.name && item.id) {
                                        options.push({
                                            name: item.name,
                                            value: item.id.toString(),
                                        });
                                    }
                                }
                                console.log(`Found ${options.length} board options`);
                            }
                        }
                        catch (error) {
                            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
                            console.error('Error loading board options:', errorMessage);
                        }
                    }
                    return options;
                },
            },
        };
        this.webhookMethods = {
            default: {
                async checkExists() {
                    const webhookData = this.getWorkflowStaticData('node');
                    const webhookUrl = this.getNodeWebhookUrl('default');
                    const credentials = await this.getCredentials('connectWiseManageApi');
                    try {
                        const options = {
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            method: Methods.GET,
                            uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/callbacks?pageSize=1000&page=1`,
                            json: true,
                        };
                        const responseData = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', options);
                        for (const webhook of responseData) {
                            if (webhook.url === webhookUrl) {
                                webhookData.webhookId = webhook.id;
                                return true;
                            }
                        }
                        return false;
                    }
                    catch (error) {
                        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), `ConnectWise Trigger Error: ${errorMessage}`);
                    }
                },
                async create() {
                    var _a;
                    const webhookUrl = this.getNodeWebhookUrl('default');
                    const webhookData = this.getWorkflowStaticData('node');
                    const credentials = await this.getCredentials('connectWiseManageApi');
                    if (webhookUrl.toLowerCase().includes('test')) {
                        console.log('Test webhook detected - cleaning up all test webhooks');
                        const options = {
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            method: Methods.GET,
                            uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/callbacks?pageSize=1000&page=1&conditions=url like '%${webhookUrl}%'`,
                            json: true,
                        };
                        const existingWebhooks = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', options);
                        for (const webhook of existingWebhooks) {
                            if ((_a = webhook.url) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes('test')) {
                                console.log('Deleting test webhook:', webhook);
                                await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                                    method: Methods.DELETE,
                                    uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/callbacks/${webhook.id}`,
                                    json: true,
                                });
                                await new Promise((resolve) => setTimeout(resolve, 3000));
                            }
                        }
                    }
                    const type = this.getNodeParameter('type');
                    const level = this.getNodeParameter('level');
                    const cleanupExistingWebhooks = async (searchParams) => {
                        try {
                            const existingWebhooks = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                                method: Methods.GET,
                                uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/callbacks?pageSize=1000&page=1`,
                                json: true,
                            });
                            let deletedCount = 0;
                            for (const webhook of existingWebhooks) {
                                if (webhook.url === searchParams.url ||
                                    (webhook.type === searchParams.type &&
                                        webhook.objectId === searchParams.objectId) ||
                                    (webhook.type === searchParams.type &&
                                        webhook.level === 'Owner' &&
                                        searchParams.level === 'Owner')) {
                                    console.log('Found webhook to delete:', {
                                        id: webhook.id,
                                        url: webhook.url,
                                        type: webhook.type,
                                        level: webhook.level,
                                        objectId: webhook.objectId,
                                    });
                                    await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                                        method: Methods.DELETE,
                                        uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/callbacks/${webhook.id}`,
                                        json: true,
                                    });
                                    console.log('Successfully deleted webhook:', webhook.id);
                                    deletedCount++;
                                    await new Promise((resolve) => setTimeout(resolve, 3000));
                                }
                            }
                            console.log(`Cleaned up ${deletedCount} webhook(s)`);
                        }
                        catch (error) {
                            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
                            console.error('Error cleaning up webhooks:', errorMessage);
                            throw new n8n_workflow_1.NodeOperationError(this.getNode(), errorMessage);
                        }
                    };
                    await cleanupExistingWebhooks({
                        type,
                        level,
                        objectId: level === 'Owner' ? 1 : parseInt(this.getNodeParameter('levelValue'), 10),
                        url: webhookUrl,
                    });
                    const active = this.getNodeParameter('active');
                    const body = {
                        description: `n8n Webhook - ${type}`,
                        url: webhookUrl,
                        type,
                        level,
                        memberId: 0,
                        inactiveFlag: !active,
                        isSelfSuppressedFlag: this.getNodeParameter('isSelfSuppressed'),
                        objectId: level === 'Owner'
                            ? 1
                            : parseInt(this.getNodeParameter('levelValue'), 10),
                    };
                    console.log('Creating webhook with body:', body);
                    const options = {
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        method: Methods.POST,
                        uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/callbacks`,
                        body,
                        json: true,
                    };
                    const createWebhook = async (retryCount = 0) => {
                        var _a, _b, _c, _d, _e;
                        try {
                            const responseData = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', options);
                            console.log('Webhook created successfully:', responseData);
                            webhookData.webhookId = responseData.id;
                            return true;
                        }
                        catch (error) {
                            console.error('Error creating webhook:', error);
                            const cwError = error;
                            if (((_a = cwError.error) === null || _a === void 0 ? void 0 : _a.code) === 'InvalidObject' &&
                                ((_d = (_c = (_b = cwError.error) === null || _b === void 0 ? void 0 : _b.errors) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.code) === 'ObjectExists' &&
                                retryCount < 3) {
                                console.log(`Webhook exists, attempting cleanup (attempt ${retryCount + 1})`);
                                if (webhookUrl.toLowerCase().includes('test')) {
                                    const options = {
                                        headers: {
                                            'Content-Type': 'application/json',
                                        },
                                        method: Methods.GET,
                                        uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/callbacks?pageSize=1000&page=1`,
                                        json: true,
                                    };
                                    const existingWebhooks = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', options);
                                    for (const webhook of existingWebhooks) {
                                        if ((_e = webhook.url) === null || _e === void 0 ? void 0 : _e.toLowerCase().includes('test')) {
                                            console.log('Deleting test webhook:', webhook);
                                            await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                                                method: Methods.DELETE,
                                                uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/callbacks/${webhook.id}`,
                                                json: true,
                                            });
                                            await new Promise((resolve) => setTimeout(resolve, 3000));
                                        }
                                    }
                                }
                                await cleanupExistingWebhooks({
                                    type: body.type,
                                    level: body.level,
                                    objectId: body.objectId,
                                    url: body.url,
                                });
                                await new Promise((resolve) => setTimeout(resolve, (retryCount + 1) * 5000));
                                console.log('Retrying webhook creation after aggressive cleanup...');
                                return createWebhook(retryCount + 1);
                            }
                            if (retryCount >= 3) {
                                console.error('Exceeded maximum retry attempts');
                                throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Failed to create webhook after multiple cleanup attempts. Please try again.');
                            }
                            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
                            throw new n8n_workflow_1.NodeOperationError(this.getNode(), `ConnectWise Trigger Error: ${errorMessage}`);
                        }
                    };
                    return await createWebhook();
                },
                async delete() {
                    const webhookData = this.getWorkflowStaticData('node');
                    const credentials = await this.getCredentials('connectWiseManageApi');
                    if (!webhookData.webhookId) {
                        console.log('No webhook ID found to delete');
                        return true;
                    }
                    try {
                        console.log('Deleting webhook:', webhookData.webhookId);
                        await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                            method: Methods.DELETE,
                            uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/callbacks/${webhookData.webhookId}`,
                            json: true,
                        });
                        console.log('Successfully deleted webhook');
                        delete webhookData.webhookId;
                        return true;
                    }
                    catch (error) {
                        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
                        console.error('Error deleting webhook:', errorMessage);
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), `ConnectWise Trigger Error: ${errorMessage}`);
                    }
                },
            },
        };
    }
    async webhook() {
        const req = this.getRequestObject();
        const body = req.body;
        const nodeParameters = this.getNodeParameter('type');
        if (nodeParameters !== 'Ticket' || !body.type || body.type !== 'Ticket') {
            return {
                workflowData: [this.helpers.returnJsonArray(body)],
            };
        }
        const filterNotes = this.getNodeParameter('filterNotes', false);
        if (!filterNotes || !body.notes || !body.notes[0]) {
            return {
                workflowData: [this.helpers.returnJsonArray(body)],
            };
        }
        const selectedNoteTypes = this.getNodeParameter('noteTypes', []);
        if (selectedNoteTypes.length === 0) {
            return {
                workflowData: [this.helpers.returnJsonArray(body)],
            };
        }
        const note = body.notes[0];
        const matchesType = selectedNoteTypes.some((type) => note[type] === true);
        if (!matchesType) {
            return {
                workflowData: [],
            };
        }
        return {
            workflowData: [this.helpers.returnJsonArray(body)],
        };
    }
}
exports.ConnectWiseManageTrigger = ConnectWiseManageTrigger;
var Methods;
(function (Methods) {
    Methods["GET"] = "GET";
    Methods["POST"] = "POST";
    Methods["DELETE"] = "DELETE";
})(Methods || (Methods = {}));
//# sourceMappingURL=ConnectWiseManageTrigger.node.js.map