"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.expenseProperties = void 0;
exports.expenseProperties = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: ['expense'],
            },
        },
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create an expense',
                action: 'Create an expense',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete an expense',
                action: 'Delete an expense',
            },
            {
                name: 'Get',
                value: 'get',
                description: 'Get an expense by ID',
                action: 'Get an expense',
            },
            {
                name: 'Get Many',
                value: 'getAll',
                description: 'Get many expenses',
                action: 'Get many expenses',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search expenses',
                action: 'Search expenses',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update an expense',
                action: 'Update an expense',
            },
        ],
        default: 'create',
    },
    {
        displayName: 'Expense ID',
        name: 'expenseId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['expense'],
                operation: ['get', 'update', 'delete'],
            },
        },
        description: 'The ID of the expense',
    },
    {
        displayName: 'Description',
        name: 'description',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['expense'],
                operation: ['create'],
            },
        },
        description: 'The description of the expense',
    },
    {
        displayName: 'Conditions',
        name: 'conditions',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['expense'],
                operation: ['search'],
            },
        },
        description: 'Search conditions to filter expenses (e.g., company/ID=250 or amount > 100)',
        placeholder: 'member/identifier="jsmith"',
    },
    {
        displayName: 'Return All',
        name: 'returnAll',
        type: 'boolean',
        displayOptions: {
            show: {
                resource: ['expense'],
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
                resource: ['expense'],
                operation: ['get', 'getAll', 'search'],
            },
        },
        default: '',
        description: 'Comma-separated list of fields to return (e.g., ID,amount,date). Leave empty to return all fields.',
        placeholder: 'ID,amount,date,member,company',
    },
    {
        displayName: 'Limit',
        name: 'limit',
        type: 'number',
        displayOptions: {
            show: {
                resource: ['expense'],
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
                resource: ['expense'],
                operation: ['create', 'update'],
            },
        },
        default: {},
        options: [
            {
                displayName: 'Amount',
                name: 'amount',
                type: 'number',
                default: 0,
                description: 'The amount of the expense',
            },
            {
                displayName: 'Company ID',
                name: 'company',
                type: 'string',
                default: '',
                description: 'The company associated with this expense',
            },
            {
                displayName: 'Date',
                name: 'date',
                type: 'string',
                default: '',
                description: 'The date of the expense (YYYY-MM-DD)',
            },
            {
                displayName: 'Type',
                name: 'type',
                type: 'options',
                options: [
                    {
                        name: 'Billable',
                        value: 'Billable',
                    },
                    {
                        name: 'Non-Billable',
                        value: 'NonBillable',
                    },
                ],
                default: 'Billable',
            },
        ],
    },
];
//# sourceMappingURL=expenseProperties.js.map