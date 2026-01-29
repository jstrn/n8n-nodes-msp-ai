"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.purchaseOrderProperties = void 0;
exports.purchaseOrderProperties = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: ['purchaseOrder'],
            },
        },
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create a purchase order',
                action: 'Create a purchase order',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete a purchase order',
                action: 'Delete a purchase order',
            },
            {
                name: 'Get',
                value: 'get',
                description: 'Get a purchase order by ID',
                action: 'Get a purchase order',
            },
            {
                name: 'Get Many',
                value: 'getAll',
                description: 'Get many purchase orders',
                action: 'Get many purchase orders',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search purchase orders',
                action: 'Search purchase orders',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update a purchase order',
                action: 'Update a purchase order',
            },
        ],
        default: 'create',
    },
    {
        displayName: 'Purchase Order ID',
        name: 'purchaseOrderId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['purchaseOrder'],
                operation: ['get', 'update', 'delete'],
            },
        },
        description: 'The ID of the purchase order',
    },
    {
        displayName: 'Vendor ID',
        name: 'vendorId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['purchaseOrder'],
                operation: ['create'],
            },
        },
        description: 'The ID of the vendor for the purchase order',
    },
    {
        displayName: 'Conditions',
        name: 'conditions',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['purchaseOrder'],
                operation: ['search'],
            },
        },
        description: 'Search conditions to filter purchase orders (e.g., vendor/ID=123 or status="Open")',
        placeholder: 'status="Open"',
    },
    {
        displayName: 'Return All',
        name: 'returnAll',
        type: 'boolean',
        displayOptions: {
            show: {
                resource: ['purchaseOrder'],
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
                resource: ['purchaseOrder'],
                operation: ['get', 'getAll', 'search'],
            },
        },
        default: '',
        description: 'Comma-separated list of fields to return (e.g., ID,poNumber,status). Leave empty to return all fields.',
        placeholder: 'ID,poNumber,status,vendor,total',
    },
    {
        displayName: 'Limit',
        name: 'limit',
        type: 'number',
        displayOptions: {
            show: {
                resource: ['purchaseOrder'],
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
                resource: ['purchaseOrder'],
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
                description: 'Purchase order date (YYYY-MM-DD)',
            },
            {
                displayName: 'Notes',
                name: 'notes',
                type: 'string',
                default: '',
                description: 'Additional notes for the purchase order',
            },
            {
                displayName: 'Shipping Cost',
                name: 'shippingCost',
                type: 'number',
                default: 0,
                description: 'Shipping cost amount',
            },
            {
                displayName: 'Shipping Date',
                name: 'shippingDate',
                type: 'string',
                default: '',
                description: 'Expected shipping date (YYYY-MM-DD)',
            },
            {
                displayName: 'Status',
                name: 'status',
                type: 'options',
                options: [
                    {
                        name: 'Draft',
                        value: 'Draft',
                    },
                    {
                        name: 'Open',
                        value: 'Open',
                    },
                    {
                        name: 'Closed',
                        value: 'Closed',
                    },
                    {
                        name: 'Cancelled',
                        value: 'Cancelled',
                    },
                ],
                default: 'Draft',
            },
            {
                displayName: 'Tax Rate',
                name: 'taxRate',
                type: 'number',
                default: 0,
                typeOptions: {
                    minValue: 0,
                    maxValue: 100,
                },
                description: 'Tax rate percentage (0-100)',
            },
        ],
    },
];
//# sourceMappingURL=purchaseOrderProperties.js.map