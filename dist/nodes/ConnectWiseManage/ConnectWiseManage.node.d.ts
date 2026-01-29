import { IExecuteFunctions, ILoadOptionsFunctions, INodeExecutionData, INodePropertyOptions, INodeType, INodeTypeDescription } from 'n8n-workflow';
export type StandardOperation = 'create' | 'get' | 'getAll' | 'update' | 'delete' | 'search' | 'getByPhoneNumber' | 'getByContact';
export type SpecialOperation = 'getNotes' | 'addNote' | 'getCustomField' | 'updateCustomField' | 'getCustomFields' | 'getConfigurations' | 'listTypes' | 'listSubtypes' | 'listDocuments' | 'downloadDocument';
export declare class ConnectWiseManage implements INodeType {
    description: INodeTypeDescription;
    methods: {
        loadOptions: {
            getCustomFields(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getServiceBoards(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getBoardSubtypes(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getBoardTypes(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
        };
    };
    execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]>;
}
