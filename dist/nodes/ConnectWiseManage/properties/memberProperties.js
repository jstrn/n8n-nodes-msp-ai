"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.memberProperties = void 0;
exports.memberProperties = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: ['member'],
            },
        },
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create a member',
                action: 'Create a member',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete a member',
                action: 'Delete a member',
            },
            {
                name: 'Get',
                value: 'get',
                description: 'Get a member by ID',
                action: 'Get a member',
            },
            {
                name: 'Get Many',
                value: 'getAll',
                description: 'Get many members',
                action: 'Get many members',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search members',
                action: 'Search members',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update a member',
                action: 'Update a member',
            },
        ],
        default: 'create',
    },
    {
        displayName: 'Member ID',
        name: 'memberId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['member'],
                operation: ['get', 'update', 'delete'],
            },
        },
        description: 'The ID of the member',
    },
    {
        displayName: 'Identifier',
        name: 'identifier',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['member'],
                operation: ['create'],
            },
        },
        description: 'The unique identifier/username of the member',
    },
    {
        displayName: 'Conditions',
        name: 'conditions',
        type: 'string',
        default: '',
        required: true,
        displayOptions: {
            show: {
                resource: ['member'],
                operation: ['search'],
            },
        },
        description: 'Search conditions to filter members (e.g., identifier="jsmith" or firstName contains "John")',
        placeholder: 'inactiveFlag=false',
    },
    {
        displayName: 'Return All',
        name: 'returnAll',
        type: 'boolean',
        displayOptions: {
            show: {
                resource: ['member'],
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
                resource: ['member'],
                operation: ['get', 'getAll', 'search'],
            },
        },
        default: '',
        description: 'Comma-separated list of fields to return (e.g., ID,identifier,firstName). Leave empty to return all fields.',
        placeholder: 'ID,identifier,firstName,lastName,email',
    },
    {
        displayName: 'Limit',
        name: 'limit',
        type: 'number',
        displayOptions: {
            show: {
                resource: ['member'],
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
                resource: ['member'],
                operation: ['create', 'update'],
            },
        },
        default: {},
        options: [
            {
                displayName: 'Email',
                name: 'email',
                type: 'string',
                default: '',
                placeholder: 'name@email.com',
                description: 'The email address of the member',
            },
            {
                displayName: 'First Name',
                name: 'firstName',
                type: 'string',
                default: '',
                description: 'The first name of the member',
            },
            {
                displayName: 'Last Name',
                name: 'lastName',
                type: 'string',
                default: '',
                description: 'The last name of the member',
            },
            {
                displayName: 'Phone Number',
                name: 'phoneNumber',
                type: 'string',
                default: '',
                description: 'The phone number of the member',
            },
            {
                displayName: 'Time Zone',
                name: 'timeZone',
                type: 'string',
                default: '',
                description: 'The time zone of the member',
            },
            {
                displayName: 'Title',
                name: 'title',
                type: 'string',
                default: '',
                description: 'The job title of the member',
            },
            {
                displayName: 'Work Role',
                name: 'workRole',
                type: 'string',
                default: '',
                description: 'The work role of the member',
            },
        ],
    },
];
//# sourceMappingURL=memberProperties.js.map