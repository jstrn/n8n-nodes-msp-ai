"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.documentProperties = void 0;
exports.documentProperties = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: ['document'],
            },
        },
        options: [
            {
                name: 'Download',
                value: 'downloadDocument',
                description: 'Download a document by its ID',
                action: 'Download a document',
            },
        ],
        default: 'downloadDocument',
    },
    {
        displayName: 'Document ID',
        name: 'documentId',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {
            show: {
                resource: ['document'],
                operation: ['downloadDocument'],
            },
        },
        description: 'The ID of the document to download',
    },
];
//# sourceMappingURL=documentProperties.js.map