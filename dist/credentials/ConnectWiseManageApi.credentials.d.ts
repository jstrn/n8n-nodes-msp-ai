import type { ICredentialDataDecryptedObject, ICredentialType, IHttpRequestOptions, INodeProperties, ICredentialTestRequest } from 'n8n-workflow';
export declare class ConnectWiseManageApi implements ICredentialType {
    name: string;
    displayName: string;
    documentationUrl: string;
    properties: INodeProperties[];
    authenticate(credentials: ICredentialDataDecryptedObject, requestOptions: IHttpRequestOptions): Promise<IHttpRequestOptions>;
    test: ICredentialTestRequest;
}
