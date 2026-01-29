"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scheduleProperties = void 0;
exports.scheduleProperties = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: ['schedule'],
            },
        },
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create a schedule entry',
                action: 'Create a schedule entry',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete a schedule entry',
                action: 'Delete a schedule entry',
            },
            {
                name: 'Get',
                value: 'get',
                description: 'Get a schedule entry by ID',
                action: 'Get a schedule entry',
            },
            {
                name: 'Get Many',
                value: 'getAll',
                description: 'Get many schedule entries',
                action: 'Get many schedule entries',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search schedule entries',
                action: 'Search schedule entries',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update a schedule entry',
                action: 'Update a schedule entry',
            },
        ],
        default: 'create',
    },
    {
        displayName: 'Schedule ID',
        name: 'scheduleId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['schedule'],
                operation: ['get', 'update', 'delete'],
            },
        },
        description: 'The ID of the schedule entry',
    },
    {
        displayName: 'Object Type',
        name: 'objectType',
        type: 'options',
        options: [
            {
                name: 'Activity',
                value: 'Activity',
            },
            {
                name: 'Service Ticket',
                value: 'ServiceTicket',
            },
            {
                name: 'Project',
                value: 'Project',
            },
            {
                name: 'Sales',
                value: 'Sales',
            },
        ],
        default: 'Activity',
        required: true,
        displayOptions: {
            show: {
                resource: ['schedule'],
                operation: ['create'],
            },
        },
        description: 'The type of object to schedule',
    },
    {
        displayName: 'Object ID',
        name: 'objectId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['schedule'],
                operation: ['create'],
            },
        },
        description: 'The ID of the object to schedule',
    },
    {
        displayName: 'Conditions',
        name: 'conditions',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['schedule'],
                operation: ['search'],
            },
        },
        description: 'Search conditions to filter schedule entries (e.g., objectType="Activity" or member/identifier="jsmith")',
        placeholder: 'objectType="Ticket"',
    },
    {
        displayName: 'Return All',
        name: 'returnAll',
        type: 'boolean',
        displayOptions: {
            show: {
                resource: ['schedule'],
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
                resource: ['schedule'],
                operation: ['get', 'getAll', 'search'],
            },
        },
        default: '',
        description: 'Comma-separated list of fields to return (e.g., ID,name,dateStart). Leave empty to return all fields.',
        placeholder: 'id,name,dateStart,dateEnd,member',
    },
    {
        displayName: 'Limit',
        name: 'limit',
        type: 'number',
        displayOptions: {
            show: {
                resource: ['schedule'],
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
                resource: ['schedule'],
                operation: ['create', 'update'],
            },
        },
        default: {},
        options: [
            {
                displayName: 'End Date',
                name: 'endDate',
                type: 'string',
                default: '',
                description: 'Schedule end date (YYYY-MM-DD)',
            },
            {
                displayName: 'Member ID',
                name: 'member',
                type: 'string',
                default: '',
                description: 'The member assigned to this schedule entry',
            },
            {
                displayName: 'Start Date',
                name: 'startDate',
                type: 'string',
                default: '',
                description: 'Schedule start date (YYYY-MM-DD)',
            },
            {
                displayName: 'Status',
                name: 'status',
                type: 'options',
                options: [
                    {
                        name: 'Scheduled',
                        value: 'Scheduled',
                    },
                    {
                        name: 'Confirmed',
                        value: 'Confirmed',
                    },
                    {
                        name: 'Completed',
                        value: 'Completed',
                    },
                ],
                default: 'Scheduled',
            },
            {
                displayName: 'Type',
                name: 'type',
                type: 'options',
                options: [
                    {
                        name: 'General',
                        value: 'General',
                    },
                    {
                        name: 'Project',
                        value: 'Project',
                    },
                    {
                        name: 'Sales',
                        value: 'Sales',
                    },
                ],
                default: 'General',
            },
        ],
    },
];
//# sourceMappingURL=scheduleProperties.js.map