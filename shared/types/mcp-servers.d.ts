export interface MCPTool {
    name: string;
    description: string;
    inputSchema?: object;
    outputSchema?: object;
}
export interface MCPServer {
    name: string;
    version: string;
    description: string;
    tools: MCPTool[];
    configuration: object;
}
export interface EidasAuthServer extends MCPServer {
    tools: [
        {
            name: "verify_eidas_certificate";
            description: "Verifies an eIDAS certificate for authentication";
            inputSchema: {
                type: "object";
                properties: {
                    certificate: {
                        type: "string";
                        description: "The eIDAS certificate to verify";
                    };
                };
                required: ["certificate"];
            };
        },
        {
            name: "authenticate_user";
            description: "Authenticates a user with eIDAS";
            inputSchema: {
                type: "object";
                properties: {
                    certificate: {
                        type: "string";
                        description: "The user's eIDAS certificate";
                    };
                };
                required: ["certificate"];
            };
        }
    ];
}
export interface ComplianceCheckServer extends MCPServer {
    tools: [
        {
            name: "check_gdpr_compliance";
            description: "Checks GDPR compliance for data processing activities";
            inputSchema: {
                type: "object";
                properties: {
                    activity: {
                        type: "string";
                        description: "The data processing activity to check";
                    };
                    dataCategories: {
                        type: "array";
                        items: {
                            type: "string";
                        };
                    };
                };
                required: ["activity", "dataCategories"];
            };
        },
        {
            name: "validate_ai_act_compliance";
            description: "Validates compliance with the EU AI Act";
            inputSchema: {
                type: "object";
                properties: {
                    systemType: {
                        type: "string";
                        description: "The type of AI system";
                    };
                    riskLevel: {
                        type: "string";
                        description: "The risk level of the AI system";
                    };
                };
                required: ["systemType", "riskLevel"];
            };
        }
    ];
}
export interface DataSovereigntyServer extends MCPServer {
    tools: [
        {
            name: "check_data_residency";
            description: "Checks if data is stored in compliance with EU data residency requirements";
            inputSchema: {
                type: "object";
                properties: {
                    dataLocation: {
                        type: "string";
                        description: "The location where data is stored";
                    };
                };
                required: ["dataLocation"];
            };
        },
        {
            name: "verify_encryption";
            description: "Verifies that data is encrypted according to EU standards";
            inputSchema: {
                type: "object";
                properties: {
                    encryptionType: {
                        type: "string";
                        description: "The type of encryption used";
                    };
                    keyManagement: {
                        type: "string";
                        description: "The key management approach";
                    };
                };
                required: ["encryptionType", "keyManagement"];
            };
        }
    ];
}
//# sourceMappingURL=mcp-servers.d.ts.map