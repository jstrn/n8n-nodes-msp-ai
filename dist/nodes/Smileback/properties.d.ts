export declare const operations: ({
    displayName: string;
    name: string;
    type: "options";
    options: {
        name: string;
        value: string;
    }[];
    default: string;
    noDataExpression?: undefined;
    description?: undefined;
} | {
    displayName: string;
    name: string;
    type: "options";
    noDataExpression: boolean;
    options: {
        name: string;
        value: string;
    }[];
    default: string;
    description?: undefined;
} | {
    displayName: string;
    name: string;
    type: "dateTime";
    default: string;
    description: string;
    options?: undefined;
    noDataExpression?: undefined;
})[];
