import { createMcpExpressApp } from "@modelcontextprotocol/sdk/server/express.js";
import { getServer } from "./server/mcpServer.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import type { Request, Response } from "express";


const app = createMcpExpressApp()

app.get('/mcp', async (req: Request, res: Response) => {
    console.log('Received GET MCP request');
    res.writeHead(405).end(
        JSON.stringify({
            jsonrpc: '2.0',
            error: {
                code: -32_000,
                message: 'Method not allowed.'
            },
            id: null
        })
    );
});


app.post('/mcp', async (req: Request, res: Response) => {
    const server = getServer()
    try{
        //connect to the mcp server on post 
        const transport: StreamableHTTPServerTransport = new StreamableHTTPServerTransport({
            sessionIdGenerator: undefined,
            enableJsonResponse: true
        })
        await server.connect(transport)
        await transport.handleRequest(req, res, req.body)
        res.on('close', () => {
            transport.close()
            server.close()
        })
    }
    catch(err: any){
        console.log(err)
    }

})

app.listen(3000, () => {
    console.log("Hello server")
})