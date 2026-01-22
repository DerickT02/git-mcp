import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { CallToolResult } from "@modelcontextprotocol/sdk/spec.types.js";
import { GetPromptResult } from "@modelcontextprotocol/sdk/types.js";
import { text } from "stream/consumers";
import * as z from "zod"

export const getServer = () => {
    const server = new McpServer({
        name: "git-mcp",
        version: "1.0.0"
    });

    server.registerPrompt(
        'greetings',
        {
            description: "A simple greeting prompt template",
            argsSchema: {
                name: z.string()
            }
        },
        async ({name}) : Promise<GetPromptResult> => {
            return {
                messages: [
                    {
                        role: 'assistant',
                        content: {
                            type: 'text',
                            text: `Say hi to ${name}`
                        }
                    }
                ]
            }
        }

    )

    server.registerTool(
        'user-info',
        {
            title: 'User-info',
            description: 'grab user information'
            
        },

        async () : Promise<CallToolResult> => {
            return {
                content: [
                    {
                        type: 'text',
                        text: 'Hello'
                    }
                ]
            }
        }
    )
    return server
}
