"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectWiseManage = void 0;
const n8n_workflow_1 = require("n8n-workflow");
var Methods;
(function (Methods) {
    Methods["GET"] = "GET";
    Methods["POST"] = "POST";
    Methods["PATCH"] = "PATCH";
    Methods["DELETE"] = "DELETE";
})(Methods || (Methods = {}));
const resourceConfig = {
    ticket: {
        endpoint: 'service/tickets',
        primaryKey: 'ticketId',
        requiredCreateFields: ['summary'],
        specialOperations: {
            getNotes: {
                method: Methods.GET,
                endpoint: (id) => `service/tickets/${id}/allNotes`,
                getBody: (params) => {
                    const qs = {};
                    if (params.conditions) {
                        qs.conditions = params.conditions;
                    }
                    if (params.orderBy) {
                        qs.orderBy = params.orderBy;
                    }
                    return qs;
                },
            },
            addNote: {
                method: Methods.POST,
                endpoint: (id) => `service/tickets/${id}/notes`,
                getBody: (params) => ({
                    ticketId: params.ticketId,
                    text: params.noteText,
                    detailDescriptionFlag: params.detailDescription,
                    internalAnalysisFlag: params.internalAnalysis,
                    resolutionFlag: params.resolution,
                }),
            },
            getCustomField: {
                method: Methods.GET,
                endpoint: (id) => `service/tickets/${id}`,
            },
            updateCustomField: {
                method: Methods.PATCH,
                endpoint: (id) => `service/tickets/${id}`,
            },
            getCustomFields: {
                method: Methods.GET,
                endpoint: () => `system/userDefinedFields?conditions=screenId='sr100'&orderBy=id desc&fields=id,connectwiseid,caption,fieldTypeIdentifier`,
            },
            getConfigurations: {
                method: Methods.GET,
                endpoint: (id) => `service/tickets/${id}/configurations`,
            },
            listTypes: {
                method: Methods.GET,
                endpoint: (boardId) => `service/boards/${boardId}/types`,
                getBody: (params) => ({
                    fields: 'id,name',
                    conditions: 'inactiveFlag=false',
                    pageSize: 1000,
                }),
            },
            listSubtypes: {
                method: Methods.GET,
                endpoint: (boardId) => `service/boards/${boardId}/subtypes`,
                getBody: (params) => ({
                    fields: 'id,name,typeAssociationIds',
                    pageSize: 1000,
                }),
            },
            listDocuments: {
                method: Methods.GET,
                endpoint: (id) => `service/tickets/${id}/documents`,
                getBody: (params) => {
                    const qs = {};
                    if (params.conditions)
                        qs.conditions = params.conditions;
                    if (params.orderBy)
                        qs.orderBy = params.orderBy;
                    if (!params.returnAll) {
                        qs.page = params.page || 1;
                        qs.pageSize = params.limit || 100;
                    }
                    return qs;
                },
            },
        },
    },
    company: {
        endpoint: 'company/companies',
        primaryKey: 'companyId',
        requiredCreateFields: ['name'],
    },
    time: {
        endpoint: 'time/entries',
        primaryKey: 'timeEntryId',
        requiredCreateFields: ['timeStart'],
    },
    purchaseOrder: {
        endpoint: 'procurement/purchaseorders',
        primaryKey: 'purchaseOrderId',
        requiredCreateFields: ['vendorId'],
    },
    schedule: {
        endpoint: 'schedule/entries',
        primaryKey: 'scheduleId',
        requiredCreateFields: ['objectType', 'objectId'],
    },
    productCatalog: {
        endpoint: 'procurement/catalog',
        primaryKey: 'productId',
        requiredCreateFields: ['name'],
    },
    opportunity: {
        endpoint: 'sales/opportunities',
        primaryKey: 'opportunityId',
        requiredCreateFields: ['name'],
    },
    member: {
        endpoint: 'system/members',
        primaryKey: 'memberId',
        requiredCreateFields: ['identifier'],
    },
    project: {
        endpoint: 'project/projects',
        primaryKey: 'projectId',
        requiredCreateFields: ['name'],
    },
    projectTicket: {
        endpoint: 'project/tickets',
        primaryKey: 'projectTicketId',
        requiredCreateFields: ['summary'],
    },
    invoice: {
        endpoint: 'finance/invoices',
        primaryKey: 'invoiceId',
        requiredCreateFields: ['company'],
    },
    expense: {
        endpoint: 'expense/expenses',
        primaryKey: 'expenseId',
        requiredCreateFields: ['description'],
    },
    contact: {
        endpoint: 'company/contacts',
        primaryKey: 'contactId',
        requiredCreateFields: ['firstName', 'lastName'],
    },
    configuration: {
        endpoint: 'company/configurations',
        primaryKey: 'configurationId',
        requiredCreateFields: ['name'],
    },
    agreement: {
        endpoint: 'finance/agreements',
        primaryKey: 'agreementId',
        requiredCreateFields: ['name'],
    },
    activity: {
        endpoint: 'company/activities',
        primaryKey: 'activityId',
        requiredCreateFields: ['name'],
    },
    document: {
        endpoint: 'system/documents',
        primaryKey: 'documentId',
        requiredCreateFields: [],
        specialOperations: {
            downloadDocument: {
                method: Methods.GET,
                endpoint: (id) => `system/documents/${id}/download`,
            },
        },
    },
};
const properties_1 = require("./properties");
class ConnectWiseManage {
    constructor() {
        this.description = {
            displayName: 'ConnectWise Manage',
            name: 'connectWiseManage',
            icon: 'file:connectwise.svg',
            group: ['transform'],
            usableAsTool: true,
            version: 1,
            subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
            description: 'Consume ConnectWise Manage API',
            defaults: {
                name: 'ConnectWise Manage',
            },
            inputs: ["main"],
            outputs: ["main"],
            credentials: [
                {
                    name: 'connectWiseManageApi',
                    required: true,
                },
            ],
            properties: properties_1.properties,
        };
        this.methods = {
            loadOptions: {
                async getCustomFields() {
                    const options = [];
                    const credentials = await this.getCredentials('connectWiseManageApi');
                    try {
                        const response = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                            method: 'GET',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/system/userDefinedFields?conditions=screenId='sr100'&fields=id,connectwiseid,caption,fieldTypeIdentifier`,
                            json: true,
                        });
                        if (Array.isArray(response)) {
                            for (const field of response) {
                                if (field.id && field.caption) {
                                    const valueToUse = field.connectwiseid || field.id;
                                    options.push({
                                        name: `${field.caption} (${valueToUse})`,
                                        value: valueToUse.toString(),
                                    });
                                }
                            }
                        }
                        return options;
                    }
                    catch (error) {
                        console.error('Error loading custom fields:', error);
                        return [{ name: 'Error Loading Fields', value: '' }];
                    }
                },
                async getServiceBoards() {
                    const options = [];
                    const credentials = await this.getCredentials('connectWiseManageApi');
                    try {
                        const response = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                            method: 'GET',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/service/boards`,
                            json: true,
                            qs: {
                                pageSize: 1000,
                                conditions: 'inactiveFlag=false',
                                fields: 'id,name',
                                orderBy: 'name',
                            },
                        });
                        if (Array.isArray(response)) {
                            for (const board of response) {
                                if (board.id && board.name) {
                                    options.push({
                                        name: board.name,
                                        value: board.id.toString(),
                                    });
                                }
                            }
                        }
                        return options;
                    }
                    catch (error) {
                        console.error('Error loading service boards:', error);
                        return [{ name: 'Error Loading Boards', value: '' }];
                    }
                },
                async getBoardSubtypes() {
                    const options = [];
                    const credentials = await this.getCredentials('connectWiseManageApi');
                    try {
                        const boardId = this.getNodeParameter('additionalFields.board');
                        const typeIdString = this.getNodeParameter('additionalFields.type');
                        const typeId = typeIdString ? parseInt(typeIdString, 10) : null;
                        if (!boardId) {
                            return [{ name: 'Please Select a Board First', value: '' }];
                        }
                        const response = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                            method: 'GET',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/service/boards/${boardId}/subtypes`,
                            json: true,
                            qs: {
                                conditions: 'inactiveFlag=false',
                                pageSize: 1000,
                                orderBy: 'name',
                                fields: 'id,name,typeAssociationIds',
                            },
                        });
                        if (Array.isArray(response)) {
                            for (const subtype of response) {
                                if (subtype.id && subtype.name) {
                                    if (typeId !== null) {
                                        if (subtype.typeAssociationIds &&
                                            Array.isArray(subtype.typeAssociationIds) &&
                                            subtype.typeAssociationIds.includes(typeId)) {
                                            options.push({
                                                name: subtype.name,
                                                value: subtype.id.toString(),
                                            });
                                        }
                                    }
                                    else {
                                        options.push({
                                            name: subtype.name,
                                            value: subtype.id.toString(),
                                        });
                                    }
                                }
                            }
                        }
                        if (typeId !== null && options.length === 0) {
                            return [{ name: 'No Subtypes Found for Selected Type', value: '' }];
                        }
                        return options;
                    }
                    catch (error) {
                        console.error('Error loading board subtypes:', error);
                        return [{ name: 'Error Loading Subtypes', value: '' }];
                    }
                },
                async getBoardTypes() {
                    const options = [];
                    const credentials = await this.getCredentials('connectWiseManageApi');
                    try {
                        const boardId = this.getNodeParameter('additionalFields.board');
                        if (!boardId) {
                            return [{ name: 'Please Select a Board First', value: '' }];
                        }
                        const response = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                            method: 'GET',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            uri: `${credentials.siteUrl}/v4_6_release/apis/3.0/service/boards/${boardId}/types`,
                            json: true,
                            qs: {
                                conditions: 'inactiveFlag=false',
                                pageSize: 1000,
                                orderBy: 'name',
                                fields: 'id,name',
                            },
                        });
                        if (Array.isArray(response)) {
                            for (const type of response) {
                                if (type.id && type.name) {
                                    options.push({
                                        name: type.name,
                                        value: type.id.toString(),
                                    });
                                }
                            }
                        }
                        return options;
                    }
                    catch (error) {
                        console.error('Error loading board types:', error);
                        return [{ name: 'Error Loading Types', value: '' }];
                    }
                },
            },
        };
    }
    async execute() {
        var _a;
        const items = this.getInputData();
        const returnData = [];
        const node = this.getNode();
        const isSpecialOperation = (op) => [
            'getNotes',
            'addNote',
            'getCustomField',
            'updateCustomField',
            'getCustomFields',
            'getConfigurations',
            'listTypes',
            'listSubtypes',
            'listDocuments',
            'downloadDocument',
        ].includes(op);
        const isStandardOperation = (op) => [
            'create',
            'get',
            'getAll',
            'update',
            'delete',
            'search',
            'getByPhoneNumber',
            'getByContact',
        ].includes(op);
        try {
            const resource = this.getNodeParameter('resource', 0);
            const operation = this.getNodeParameter('operation', 0);
            const credentials = await this.getCredentials('connectWiseManageApi');
            if (!isSpecialOperation(operation) && !isStandardOperation(operation)) {
                throw new n8n_workflow_1.NodeOperationError(node, `Operation '${operation}' is not supported`);
            }
            const apiVersion = 'v4_6_release/apis/3.0';
            const baseUrl = `${credentials.siteUrl}/${apiVersion}`;
            const makeApiRequest = async (method, uri, body = {}, qs = {}) => {
                const options = {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    method,
                    uri,
                    json: true,
                    body: Object.keys(body).length > 0 ? body : undefined,
                    qs: Object.keys(qs).length > 0 ? qs : undefined,
                };
                console.debug('DEBUG: Making API request:', { options });
                try {
                    return await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', options);
                }
                catch (error) {
                    if (error.response && error.response.body) {
                        console.error('ConnectWise Error Response Body:', JSON.stringify(error.response.body, null, 2));
                    }
                    throw new n8n_workflow_1.NodeOperationError(node, error instanceof Error ? error.message : 'API request failed');
                }
            };
            for (let i = 0; i < items.length; i++) {
                try {
                    let responseData = null;
                    const currentResource = resourceConfig[resource];
                    if (!currentResource) {
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Resource '${resource}' is not supported`);
                    }
                    const validSpecialOp = isSpecialOperation(operation);
                    if (validSpecialOp) {
                        const specialOp = (_a = currentResource.specialOperations) === null || _a === void 0 ? void 0 : _a[operation];
                        if (!specialOp) {
                            console.error(`DEBUG: Entering !specialOp block. Resource='${resource}', Operation='${operation}'`);
                            throw new n8n_workflow_1.NodeOperationError(node, `Operation '${operation}' is not supported for resource '${resource}'`);
                        }
                        const id = !['getCustomFields', 'listTypes', 'listSubtypes'].includes(operation)
                            ? this.getNodeParameter(currentResource.primaryKey, i)
                            : undefined;
                        const uri = `${baseUrl}/${specialOp.endpoint(id)}`;
                        switch (operation) {
                            case 'getConfigurations': {
                                const params = {
                                    ticketId: this.getNodeParameter(currentResource.primaryKey, i),
                                };
                                const queryParams = (specialOp === null || specialOp === void 0 ? void 0 : specialOp.getBody) ? specialOp.getBody(params) : params;
                                responseData = await makeApiRequest(specialOp.method, uri, {}, queryParams);
                                break;
                            }
                            case 'listTypes': {
                                const boardIdParam = this.getNodeParameter('boardId', i);
                                if (!boardIdParam)
                                    throw new n8n_workflow_1.NodeOperationError(node, 'Board ID is required for listTypes operation');
                                const uriForTypes = `${baseUrl}/${specialOp.endpoint(boardIdParam)}`;
                                responseData = await makeApiRequest(specialOp.method, uriForTypes, {}, { conditions: 'inactiveFlag=false', pageSize: 1000, orderBy: 'name' });
                                break;
                            }
                            case 'listSubtypes': {
                                const boardIdParam = this.getNodeParameter('boardId', i);
                                const typeIdParam = this.getNodeParameter('typeId', i);
                                if (!boardIdParam)
                                    throw new n8n_workflow_1.NodeOperationError(node, 'Board ID is required for listSubtypes operation');
                                if (!typeIdParam)
                                    throw new n8n_workflow_1.NodeOperationError(node, 'Type ID is required for listSubtypes operation');
                                const uriForSubtypes = `${baseUrl}/${specialOp.endpoint(boardIdParam)}`;
                                const qs = specialOp.getBody ? specialOp.getBody({ typeId: typeIdParam }) : {};
                                const finalQs = {
                                    ...qs,
                                    conditions: `${qs.conditions ? qs.conditions + ' and ' : ''}inactiveFlag=false`,
                                    pageSize: 1000,
                                    orderBy: 'name',
                                };
                                const response = await makeApiRequest(specialOp.method, uriForSubtypes, {}, finalQs);
                                responseData = response.filter((subtype) => subtype.typeAssociationIds &&
                                    subtype.typeAssociationIds.includes(parseInt(typeIdParam, 10)));
                                responseData = responseData === null || responseData === void 0 ? void 0 : responseData.map((subtype) => {
                                    const { typeAssociationIds, ...rest } = subtype;
                                    return rest;
                                });
                                break;
                            }
                            case 'listDocuments': {
                                const params = {
                                    ticketId: this.getNodeParameter(currentResource.primaryKey, i),
                                    conditions: this.getNodeParameter('conditions', i, ''),
                                    orderBy: this.getNodeParameter('orderBy', i, ''),
                                    returnAll: this.getNodeParameter('returnAll', i, false),
                                    limit: this.getNodeParameter('limit', i, 100),
                                    page: this.getNodeParameter('page', i, 1),
                                };
                                const queryParams = (specialOp === null || specialOp === void 0 ? void 0 : specialOp.getBody) ? specialOp.getBody(params) : {};
                                responseData = await makeApiRequest(specialOp.method, uri, {}, queryParams);
                                break;
                            }
                            case 'downloadDocument': {
                                responseData = [];
                                const documentId = this.getNodeParameter(currentResource.primaryKey, i);
                                if (!documentId) {
                                    throw new n8n_workflow_1.NodeOperationError(node, 'Document ID parameter is missing or invalid for download operation.');
                                }
                                const downloadUri = `${baseUrl}/${specialOp.endpoint(documentId)}`;
                                const response = await this.helpers.requestWithAuthentication.call(this, 'connectWiseManageApi', {
                                    method: specialOp.method,
                                    uri: downloadUri,
                                    encoding: null,
                                    resolveWithFullResponse: true,
                                });
                                const contentDisposition = response.headers['content-disposition'];
                                let fileName = `document_${id}`;
                                if (contentDisposition) {
                                    const filenameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
                                    if (filenameMatch && filenameMatch[1]) {
                                        fileName = filenameMatch[1];
                                    }
                                }
                                const mimeType = response.headers['content-type'] || 'application/octet-stream';
                                const binaryData = await this.helpers.prepareBinaryData(response.body, fileName, mimeType);
                                returnData.push({
                                    json: { documentId: documentId, fileName: fileName, mimeType: mimeType },
                                    binary: { data: binaryData },
                                });
                                break;
                            }
                            case 'getNotes': {
                                const params = {};
                                const conditions = this.getNodeParameter('conditions', i, '');
                                const orderBy = this.getNodeParameter('orderBy', i, '');
                                if (conditions)
                                    params.conditions = conditions;
                                if (orderBy)
                                    params.orderBy = orderBy;
                                const queryParams = (specialOp === null || specialOp === void 0 ? void 0 : specialOp.getBody) ? specialOp.getBody(params) : params;
                                responseData = await makeApiRequest(specialOp.method, uri, {}, Object.keys(queryParams).length > 0 ? queryParams : undefined);
                                break;
                            }
                            case 'getCustomField':
                            case 'updateCustomField': {
                                const customFieldId = this.getNodeParameter('customFieldId', i);
                                const customFieldValue = operation === 'updateCustomField'
                                    ? this.getNodeParameter('customFieldValue', i)
                                    : '';
                                if (operation === 'updateCustomField') {
                                    const ticketData = (await makeApiRequest(Methods.GET, uri, {}, {}));
                                    if (!('customFields' in ticketData) || !Array.isArray(ticketData.customFields)) {
                                        throw new n8n_workflow_1.NodeOperationError(node, 'No custom fields found on ticket');
                                    }
                                    const customField = ticketData.customFields.find((field) => field.id.toString() === customFieldId ||
                                        (field.caption && field.caption.toString() === customFieldId));
                                    if (!customField) {
                                        throw new n8n_workflow_1.NodeOperationError(node, `Custom field with ID ${customFieldId} not found on ticket`);
                                    }
                                    responseData = await makeApiRequest(Methods.PATCH, uri, [
                                        {
                                            op: 'replace',
                                            path: '/customFields',
                                            value: {
                                                field: [
                                                    {
                                                        id: customFieldId,
                                                        value: customFieldValue,
                                                    },
                                                ],
                                            },
                                        },
                                    ]);
                                }
                                else {
                                    responseData = await makeApiRequest(Methods.GET, uri);
                                }
                                break;
                            }
                            case 'getCustomFields': {
                                responseData = await makeApiRequest(specialOp.method, uri);
                                break;
                            }
                            case 'addNote': {
                                const params = {
                                    ticketId: this.getNodeParameter(currentResource.primaryKey, i),
                                    noteText: this.getNodeParameter('noteText', i),
                                    detailDescription: this.getNodeParameter('detailDescription', i),
                                    internalAnalysis: this.getNodeParameter('internalAnalysis', i),
                                    resolution: this.getNodeParameter('resolution', i),
                                };
                                responseData = await makeApiRequest(specialOp.method, uri, specialOp.getBody ? specialOp.getBody(params) : params);
                                break;
                            }
                        }
                    }
                    if (responseData === null && operation !== 'downloadDocument') {
                        switch (operation) {
                            case 'create': {
                                const body = {};
                                for (const field of currentResource.requiredCreateFields) {
                                    body[field] = this.getNodeParameter(field, i);
                                }
                                const additionalFields = this.getNodeParameter('additionalFields', i);
                                Object.assign(body, additionalFields);
                                responseData = await makeApiRequest(Methods.POST, `${baseUrl}/${currentResource.endpoint}`, body);
                                break;
                            }
                            case 'get': {
                                const id = this.getNodeParameter(currentResource.primaryKey, i);
                                const fields = this.getNodeParameter('fields', i, '');
                                const qs = {};
                                if (fields) {
                                    qs.fields = fields;
                                }
                                responseData = await makeApiRequest(Methods.GET, `${baseUrl}/${currentResource.endpoint}/${id}`, {}, Object.keys(qs).length > 0 ? qs : undefined);
                                break;
                            }
                            case 'getByContact': {
                                const contactId = this.getNodeParameter('contactId', i);
                                const returnAll = this.getNodeParameter('returnAll', i);
                                const limit = this.getNodeParameter('limit', i, 100);
                                const fields = this.getNodeParameter('fields', i, '');
                                let page = 1;
                                const pageSize = returnAll ? 1000 : limit;
                                let allData = [];
                                const qs = {
                                    conditions: `contact/id=${contactId}`,
                                    pageSize,
                                    page,
                                };
                                if (fields) {
                                    qs.fields = fields;
                                }
                                let response = await makeApiRequest(Methods.GET, `${baseUrl}/${currentResource.endpoint}`, {}, qs);
                                if (Array.isArray(response)) {
                                    allData = [...response];
                                    while (returnAll && response.length === pageSize) {
                                        page++;
                                        qs.page = page;
                                        response = await makeApiRequest(Methods.GET, `${baseUrl}/${currentResource.endpoint}`, {}, qs);
                                        if (Array.isArray(response)) {
                                            allData.push(...response);
                                        }
                                    }
                                }
                                responseData = allData;
                                if (!returnAll && Array.isArray(responseData)) {
                                    responseData = responseData.slice(0, limit);
                                }
                                break;
                            }
                            case 'getAll': {
                                const returnAll = this.getNodeParameter('returnAll', i);
                                const limit = this.getNodeParameter('limit', i, 100);
                                const orderBy = this.getNodeParameter('orderBy', i);
                                const fields = this.getNodeParameter('fields', i, '');
                                let page = 1;
                                const pageSize = returnAll ? 1000 : limit;
                                let allData = [];
                                const qs = {
                                    pageSize,
                                    page,
                                    orderBy,
                                };
                                const searchConditions = this.getNodeParameter('conditions', i, '');
                                if (searchConditions) {
                                    qs.conditions = searchConditions;
                                }
                                if (fields) {
                                    qs.fields = fields;
                                }
                                if (resource === 'ticket') {
                                    const filters = this.getNodeParameter('filters', i, {});
                                    Object.assign(qs, filters);
                                }
                                let response = await makeApiRequest(Methods.GET, `${baseUrl}/${currentResource.endpoint}`, {}, qs);
                                if (Array.isArray(response)) {
                                    allData = [...response];
                                }
                                while (returnAll &&
                                    response &&
                                    Array.isArray(response) &&
                                    response.length === pageSize) {
                                    page++;
                                    qs.page = page;
                                    response = await makeApiRequest(Methods.GET, `${baseUrl}/${currentResource.endpoint}`, {}, qs);
                                    if (Array.isArray(response)) {
                                        allData.push(...response);
                                    }
                                }
                                responseData = allData;
                                if (!returnAll && Array.isArray(responseData)) {
                                    responseData = responseData.slice(0, limit);
                                }
                                break;
                            }
                            case 'update': {
                                const id = this.getNodeParameter(currentResource.primaryKey, i);
                                const additionalFields = this.getNodeParameter('additionalFields', i);
                                const patchOperations = [];
                                const referenceFields = new Set([
                                    'board',
                                    'type',
                                    'subType',
                                    'priority',
                                    'status',
                                    'company',
                                    'contact',
                                    'agreement',
                                ]);
                                for (const key in additionalFields) {
                                    if (!additionalFields.hasOwnProperty(key) ||
                                        additionalFields[key] === undefined ||
                                        additionalFields[key] === null ||
                                        additionalFields[key] === '') {
                                        continue;
                                    }
                                    let path = `/${key}`;
                                    let value = additionalFields[key];
                                    if (key === 'customFields' && (value === null || value === void 0 ? void 0 : value.field) && Array.isArray(value.field)) {
                                        for (const fieldEntry of value.field) {
                                            if (fieldEntry.id && 'value' in fieldEntry) {
                                                let cfValue = fieldEntry.value;
                                                if (cfValue === 'true')
                                                    cfValue = true;
                                                if (cfValue === 'false')
                                                    cfValue = false;
                                                patchOperations.push({
                                                    op: 'replace',
                                                    path: `/customFields`,
                                                    value: [{ id: fieldEntry.id, value: cfValue }],
                                                });
                                            }
                                        }
                                        continue;
                                    }
                                    if (referenceFields.has(key)) {
                                        value = Number(value);
                                        if ([
                                            'priority',
                                            'status',
                                            'type',
                                            'subType',
                                            'board',
                                            'company',
                                            'contact',
                                            'agreement',
                                        ].includes(key)) {
                                            if (key === 'subType') {
                                                path = '/subType/id';
                                            }
                                            else {
                                                path = `/${key}/id`;
                                            }
                                        }
                                        else {
                                        }
                                    }
                                    patchOperations.push({
                                        op: 'replace',
                                        path: path,
                                        value: value,
                                    });
                                }
                                responseData = await makeApiRequest(Methods.PATCH, `${baseUrl}/${currentResource.endpoint}/${id}`, patchOperations);
                                break;
                            }
                            case 'delete': {
                                const id = this.getNodeParameter(currentResource.primaryKey, i);
                                responseData = await makeApiRequest(Methods.DELETE, `${baseUrl}/${currentResource.endpoint}/${id}`);
                                break;
                            }
                            case 'search': {
                                const conditions = this.getNodeParameter('conditions', i);
                                const orderBy = this.getNodeParameter('orderBy', i);
                                const returnAll = this.getNodeParameter('returnAll', i);
                                const limit = returnAll ? undefined : this.getNodeParameter('limit', i);
                                const fields = this.getNodeParameter('fields', i, '');
                                let page = 1;
                                const pageSize = 1000;
                                let allData = [];
                                const qs = {
                                    conditions,
                                    orderBy,
                                    page,
                                    pageSize,
                                };
                                if (fields) {
                                    qs.fields = fields;
                                }
                                if (resource === 'ticket') {
                                    const filters = this.getNodeParameter('filters', i, {});
                                    Object.assign(qs, filters);
                                }
                                let response = await makeApiRequest(Methods.GET, `${baseUrl}/${currentResource.endpoint}`, {}, qs);
                                if (Array.isArray(response)) {
                                    allData = [...response];
                                }
                                while (returnAll &&
                                    response &&
                                    Array.isArray(response) &&
                                    response.length === pageSize) {
                                    page++;
                                    qs.page = page;
                                    response = await makeApiRequest(Methods.GET, `${baseUrl}/${currentResource.endpoint}`, {}, qs);
                                    if (Array.isArray(response)) {
                                        allData.push(...response);
                                    }
                                }
                                responseData = allData;
                                if (!returnAll && Array.isArray(responseData)) {
                                    responseData = responseData.slice(0, limit);
                                }
                                break;
                            }
                            case 'getByPhoneNumber': {
                                const phoneNumber = this.getNodeParameter('phoneNumber', i);
                                if (!phoneNumber) {
                                    throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Phone Number is required for getByPhoneNumber operation.', { itemIndex: i });
                                }
                                const contactsEndpoint = resourceConfig['contact'].endpoint;
                                const uri = `${credentials.siteUrl}/v4_6_release/apis/3.0/${contactsEndpoint}`;
                                const qs = {
                                    childConditions: `communicationItems/value like "%${phoneNumber}%" AND communicationItems/communicationType = 'Phone'`,
                                    fields: 'id,firstName,lastName,company',
                                    pageSize: 1,
                                };
                                const contactsResponse = await makeApiRequest(Methods.GET, uri, {}, qs);
                                if (Array.isArray(contactsResponse) && contactsResponse.length > 0) {
                                    const firstContact = contactsResponse[0];
                                    if (firstContact.company) {
                                        responseData = [firstContact.company];
                                    }
                                    else {
                                        responseData = [];
                                    }
                                }
                                else {
                                    responseData = [];
                                }
                                break;
                            }
                            default:
                                throw new n8n_workflow_1.NodeOperationError(node, `The Operation '${operation}' is not supported for resource '${resource}'`);
                        }
                    }
                    if (responseData !== null) {
                        if (operation === 'get' || !Array.isArray(responseData)) {
                            returnData.push({
                                json: responseData,
                                pairedItem: { item: i },
                            });
                        }
                        else {
                            returnData.push(...responseData.map((item) => ({
                                json: item,
                                pairedItem: { item: i },
                            })));
                        }
                    }
                }
                catch (error) {
                    if (this.continueOnFail()) {
                        returnData.push({
                            json: {
                                error: error instanceof Error ? error.message : JSON.stringify(error),
                            },
                            pairedItem: { item: i },
                        });
                        continue;
                    }
                    if (error instanceof n8n_workflow_1.NodeOperationError) {
                        error.context = { ...error.context, itemIndex: i };
                        throw error;
                    }
                    throw new n8n_workflow_1.NodeOperationError(node, error instanceof Error ? error.message : 'Unknown error occurred during item execution', { itemIndex: i });
                }
            }
            return [returnData];
        }
        catch (error) {
            if (error instanceof n8n_workflow_1.NodeOperationError) {
                throw error;
            }
            throw new n8n_workflow_1.NodeOperationError(node, error instanceof Error ? error.message : 'Unknown error occurred during node execution');
        }
    }
}
exports.ConnectWiseManage = ConnectWiseManage;
//# sourceMappingURL=ConnectWiseManage.node.js.map