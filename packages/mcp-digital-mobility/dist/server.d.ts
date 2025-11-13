interface MCPTool {
    name: string;
    description: string;
    inputSchema: any;
    handler: (input: any) => Promise<any>;
}
declare class MockServer {
    private tools;
    private name;
    private version;
    constructor(options: {
        name: string;
        version: string;
    });
    registerTool(tool: MCPTool): void;
    getTool(name: string): MCPTool | undefined;
    listen(): Promise<void>;
}
declare const server: MockServer;
export { server };
//# sourceMappingURL=server.d.ts.map