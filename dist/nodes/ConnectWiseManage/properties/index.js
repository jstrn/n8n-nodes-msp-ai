"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.properties = void 0;
const activityProperties_1 = require("./activityProperties");
const agreementProperties_1 = require("./agreementProperties");
const companyProperties_1 = require("./companyProperties");
const configurationProperties_1 = require("./configurationProperties");
const contactProperties_1 = require("./contactProperties");
const expenseProperties_1 = require("./expenseProperties");
const invoiceProperties_1 = require("./invoiceProperties");
const memberProperties_1 = require("./memberProperties");
const opportunityProperties_1 = require("./opportunityProperties");
const productCatalogProperties_1 = require("./productCatalogProperties");
const projectProperties_1 = require("./projectProperties");
const projectTicketProperties_1 = require("./projectTicketProperties");
const purchaseOrderProperties_1 = require("./purchaseOrderProperties");
const scheduleProperties_1 = require("./scheduleProperties");
const ticketProperties_1 = require("./ticketProperties");
const timeProperties_1 = require("./timeProperties");
const documentProperties_1 = require("./documentProperties");
const resourceProperty = {
    displayName: 'Resource',
    name: 'resource',
    type: 'options',
    noDataExpression: true,
    options: [
        {
            name: 'Activity',
            value: 'activity',
        },
        {
            name: 'Agreement',
            value: 'agreement',
        },
        {
            name: 'Company',
            value: 'company',
        },
        {
            name: 'Configuration',
            value: 'configuration',
        },
        {
            name: 'Contact',
            value: 'contact',
        },
        {
            name: 'Document',
            value: 'document',
        },
        {
            name: 'Expense',
            value: 'expense',
        },
        {
            name: 'Invoice',
            value: 'invoice',
        },
        {
            name: 'Member',
            value: 'member',
        },
        {
            name: 'Opportunity',
            value: 'opportunity',
        },
        {
            name: 'Product Catalog',
            value: 'productCatalog',
        },
        {
            name: 'Project',
            value: 'project',
        },
        {
            name: 'Project Ticket',
            value: 'projectTicket',
        },
        {
            name: 'Purchase Order',
            value: 'purchaseOrder',
        },
        {
            name: 'Schedule',
            value: 'schedule',
        },
        {
            name: 'Service Ticket',
            value: 'ticket',
        },
        {
            name: 'Time',
            value: 'time',
        },
    ],
    default: 'ticket',
};
const orderByProperty = {
    displayName: 'Order By',
    name: 'orderBy',
    type: 'string',
    displayOptions: {
        show: {
            operation: ['getAll', 'search', 'searchByPhone', 'getNotes', 'listDocuments'],
        },
    },
    default: '',
    description: 'Field to order results by (e.g. "ID desc")',
};
const pageProperty = {
    displayName: 'Page Number',
    name: 'page',
    type: 'number',
    displayOptions: {
        show: {
            operation: ['getAll'],
        },
    },
    typeOptions: {
        minValue: 1,
    },
    default: 1,
    description: 'Page number to retrieve (starts at 1)',
};
const pageSizeProperty = {
    displayName: 'Page Size',
    name: 'pageSize',
    type: 'number',
    displayOptions: {
        show: {
            operation: ['getAll'],
        },
    },
    typeOptions: {
        minValue: 1,
        maxValue: 1000,
    },
    default: 100,
    description: 'Number of results to return per page',
};
exports.properties = [
    resourceProperty,
    orderByProperty,
    pageProperty,
    pageSizeProperty,
    ...activityProperties_1.activityProperties,
    ...agreementProperties_1.agreementProperties,
    ...companyProperties_1.companyProperties,
    ...configurationProperties_1.configurationProperties,
    ...contactProperties_1.contactProperties,
    ...expenseProperties_1.expenseProperties,
    ...invoiceProperties_1.invoiceProperties,
    ...memberProperties_1.memberProperties,
    ...opportunityProperties_1.opportunityProperties,
    ...productCatalogProperties_1.productCatalogProperties,
    ...projectProperties_1.projectProperties,
    ...projectTicketProperties_1.projectTicketProperties,
    ...purchaseOrderProperties_1.purchaseOrderProperties,
    ...scheduleProperties_1.scheduleProperties,
    ...ticketProperties_1.ticketProperties,
    ...timeProperties_1.timeProperties,
    ...documentProperties_1.documentProperties,
];
//# sourceMappingURL=index.js.map