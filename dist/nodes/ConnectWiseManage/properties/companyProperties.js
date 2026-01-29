"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.companyProperties = void 0;
exports.companyProperties = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: ['company'],
            },
        },
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create a company',
                action: 'Create a company',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete a company',
                action: 'Delete a company',
            },
            {
                name: 'Get',
                value: 'get',
                description: 'Get a company by ID',
                action: 'Get a company',
            },
            {
                name: 'Get Many',
                value: 'getAll',
                description: 'Get many companies',
                action: 'Get many companies',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search companies',
                action: 'Search companies',
            },
            {
                name: 'Get by Phone Number',
                value: 'getByPhoneNumber',
                description: 'Find a company by its phone number',
                action: 'Get a company by phone number',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update a company',
                action: 'Update a company',
            },
        ],
        default: 'create',
    },
    {
        displayName: 'Company ID',
        name: 'companyId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['get', 'update', 'delete'],
            },
        },
        description: 'The ID of the company',
    },
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['create'],
            },
        },
        description: 'The name of the company',
    },
    {
        displayName: 'Conditions',
        name: 'conditions',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['search'],
            },
        },
        description: 'Search conditions to filter companies (e.g., name contains "Tech" or status/ID=1)',
        placeholder: 'name contains "Tech"',
    },
    {
        displayName: 'Phone Number',
        name: 'phoneNumber',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['getByPhoneNumber'],
            },
        },
        description: 'The phone number to search for',
    },
    {
        displayName: 'Return All',
        name: 'returnAll',
        type: 'boolean',
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['getAll', 'search'],
            },
        },
        default: false,
        description: 'Whether to return all results or only up to a given limit',
    },
    {
        displayName: 'Fields',
        name: 'fields',
        type: 'string',
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['get', 'getAll', 'search'],
            },
        },
        default: '',
        description: 'Comma-separated list of fields to return (e.g., ID,name,status). Leave empty to return all fields.',
        placeholder: 'id,name,status,phoneNumber',
    },
    {
        displayName: 'Limit',
        name: 'limit',
        type: 'number',
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['getAll', 'search'],
                returnAll: [false],
            },
        },
        typeOptions: {
            minValue: 1,
        },
        default: 100,
        description: 'Max number of results to return',
    },
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        placeholder: 'Add Field',
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['create', 'update'],
            },
        },
        default: {},
        options: [
            {
                displayName: 'Status',
                name: 'status',
                type: 'options',
                options: [
                    {
                        name: 'Active',
                        value: 'Active',
                    },
                    {
                        name: 'Inactive',
                        value: 'Inactive',
                    },
                ],
                default: 'Active',
                description: 'The status of the company',
            },
            {
                displayName: 'Phone Number',
                name: 'phoneNumber',
                type: 'string',
                default: '',
                description: 'The phone number of the company',
            },
            {
                displayName: 'Website',
                name: 'website',
                type: 'string',
                default: '',
                description: 'The website of the company',
            },
            {
                displayName: 'Address Line 1',
                name: 'addressLine1',
                type: 'string',
                default: '',
                description: 'The first line of the company address',
            },
            {
                displayName: 'Address Line 2',
                name: 'addressLine2',
                type: 'string',
                default: '',
                description: 'The second line of the company address',
            },
            {
                displayName: 'City',
                name: 'city',
                type: 'string',
                default: '',
                description: 'The city of the company address',
            },
            {
                displayName: 'State',
                name: 'state',
                type: 'string',
                default: '',
                description: 'The state of the company address',
            },
            {
                displayName: 'Zip',
                name: 'zip',
                type: 'string',
                default: '',
                description: 'The zip code of the company address',
            },
            {
                displayName: 'Country',
                name: 'country',
                type: 'string',
                default: '',
                description: 'The country of the company address',
            },
        ],
    },
];
//# sourceMappingURL=companyProperties.js.map