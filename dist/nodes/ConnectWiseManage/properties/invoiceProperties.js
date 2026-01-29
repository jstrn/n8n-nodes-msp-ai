"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invoiceProperties = void 0;
exports.invoiceProperties = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: ['invoice'],
            },
        },
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create an invoice',
                action: 'Create an invoice',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete an invoice',
                action: 'Delete an invoice',
            },
            {
                name: 'Get',
                value: 'get',
                description: 'Get an invoice by ID',
                action: 'Get an invoice',
            },
            {
                name: 'Get Many',
                value: 'getAll',
                description: 'Get many invoices',
                action: 'Get many invoices',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search invoices',
                action: 'Search invoices',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update an invoice',
                action: 'Update an invoice',
            },
        ],
        default: 'create',
    },
    {
        displayName: 'Invoice ID',
        name: 'invoiceId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['invoice'],
                operation: ['get', 'update', 'delete'],
            },
        },
        description: 'The ID of the invoice',
    },
    {
        displayName: 'Company ID',
        name: 'company',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['invoice'],
                operation: ['create'],
            },
        },
        description: 'The company ID associated with this invoice',
    },
    {
        displayName: 'Conditions',
        name: 'conditions',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['invoice'],
                operation: ['search'],
            },
        },
        description: 'Search conditions to filter invoices (e.g., company/ID=250 or status="Sent")',
        placeholder: 'status="Sent"',
    },
    {
        displayName: 'Return All',
        name: 'returnAll',
        type: 'boolean',
        displayOptions: {
            show: {
                resource: ['invoice'],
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
                resource: ['invoice'],
                operation: ['get', 'getAll', 'search'],
            },
        },
        default: '',
        description: 'Comma-separated list of fields to return (e.g., ID,invoiceNumber,status). Leave empty to return all fields.',
        placeholder: 'ID,invoiceNumber,status,total,company',
    },
    {
        displayName: 'Limit',
        name: 'limit',
        type: 'number',
        displayOptions: {
            show: {
                resource: ['invoice'],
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
                resource: ['invoice'],
                operation: ['create', 'update'],
            },
        },
        default: {},
        options: [
            {
                displayName: 'Date',
                name: 'date',
                type: 'string',
                default: '',
                description: 'Invoice date (YYYY-MM-DD)',
            },
            {
                displayName: 'Due Date',
                name: 'dueDate',
                type: 'string',
                default: '',
                description: 'Invoice due date (YYYY-MM-DD)',
            },
            {
                displayName: 'Reference',
                name: 'reference',
                type: 'string',
                default: '',
                description: 'Invoice reference number',
            },
            {
                displayName: 'Status',
                name: 'status',
                type: 'options',
                options: [
                    {
                        name: 'Open',
                        value: 'Open',
                    },
                    {
                        name: 'Paid',
                        value: 'Paid',
                    },
                    {
                        name: 'Void',
                        value: 'Void',
                    },
                ],
                default: 'Open',
            },
            {
                displayName: 'Type',
                name: 'type',
                type: 'options',
                options: [
                    {
                        name: 'Standard',
                        value: 'Standard',
                    },
                    {
                        name: 'Progress',
                        value: 'Progress',
                    },
                    {
                        name: 'Credit',
                        value: 'Credit',
                    },
                ],
                default: 'Standard',
            },
        ],
    },
];
//# sourceMappingURL=invoiceProperties.js.map