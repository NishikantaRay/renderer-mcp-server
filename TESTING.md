# Testing Renderer MCP Server

## Complete Testing Guide

### 1. Command Line Testing (Manual)

#### Test Individual Tools

**List all available tools:**
```bash
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | renderer-mcp
```

**Generate a starter template:**
```bash
echo '{
  "jsonrpc":"2.0",
  "id":2,
  "method":"tools/call",
  "params":{
    "name":"generate_starter_template",
    "arguments":{
      "name":"Test User",
      "github":"testuser",
      "include_projects":true
    }
  }
}' | renderer-mcp 2>/dev/null | jq '.result.content[0].text'
```

**Validate TOML configuration:**
```bash
echo '{
  "jsonrpc":"2.0",
  "id":3,
  "method":"tools/call",
  "params":{
    "name":"validate_toml_config",
    "arguments":{
      "config_content":"[profile]\nname = \"John Doe\"\ntagline = \"Developer\"",
      "config_type":"home"
    }
  }
}' | renderer-mcp 2>/dev/null | jq '.result.content[0].text'
```

**Get configuration example:**
```bash
echo '{
  "jsonrpc":"2.0",
  "id":4,
  "method":"tools/call",
  "params":{
    "name":"get_config_example",
    "arguments":{"config_type":"projects"}
  }
}' | renderer-mcp 2>/dev/null | jq -r '.result.content[0].text'
```

**Search for features:**
```bash
echo '{
  "jsonrpc":"2.0",
  "id":5,
  "method":"tools/call",
  "params":{
    "name":"search_renderer_features",
    "arguments":{"feature":"dark mode"}
  }
}' | renderer-mcp 2>/dev/null | jq -r '.result.content[0].text'
```

---

### 2. Claude Desktop (Full MCP Integration) ⭐ RECOMMENDED

#### Setup

1. **Install Claude Desktop:**
   - Download from: https://claude.ai/download
   - Available for macOS and Windows

2. **Configure MCP Server:**

   Edit config file:
   - **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

   Add this configuration:
   ```json
   {
     "mcpServers": {
       "renderer": {
         "command": "renderer-mcp",
         "env": {
           "GITHUB_TOKEN": "ghp_your_token_here_optional"
         }
       }
     }
   }
   ```

3. **Restart Claude Desktop**

#### Test with Natural Language

Once configured, simply ask Claude:

**Basic Tests:**
```
"List the available Renderer MCP tools"
"Generate a portfolio template for me"
"Show me an example projects.toml configuration"
"Validate this TOML: [profile]\nname = 'Test'"
```

**Advanced Tests:**
```
"How do I configure dark mode in Renderer?"
"Search for the @mentions feature"
"Give me a beginner setup guide"
"Show me example files from the Renderer repo"
```

**Real-World Workflow:**
```
"I'm creating a portfolio. Generate a starter template with my name John Doe, 
github username johndoe, and include projects and resume sections."

"Here's my home.toml config: [paste config]. Validate it and tell me if 
there are any errors."

"How do I add custom projects to my portfolio?"
```

---

### 3. MCP Inspector (Visual Testing Tool)

#### Install & Use

```bash
# Run the MCP Inspector
npx @modelcontextprotocol/inspector renderer-mcp
```

This opens a web UI where you can:
- See all available tools
- Test tool calls visually
- View request/response JSON
- Debug tool execution

**Perfect for:**
- Visual testing
- Understanding tool schemas
- Debugging responses
- Learning MCP protocol

---

### 4. VS Code Extension (Custom MCP Client)

#### Create a Simple Test Extension

```bash
cd ~/test-mcp-extension
npm init -y
npm install @modelcontextprotocol/sdk
```

**test-client.js:**
```javascript
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { spawn } from "child_process";

async function testMCPServer() {
  // Create client
  const client = new Client(
    { name: "test-client", version: "1.0.0" },
    { capabilities: {} }
  );

  // Connect to server
  const serverProcess = spawn("renderer-mcp");
  const transport = new StdioClientTransport(serverProcess);
  await client.connect(transport);

  // List tools
  console.log("📋 Available Tools:");
  const tools = await client.request(
    { method: "tools/list" },
    { timeout: 5000 }
  );
  console.log(tools);

  // Call a tool
  console.log("\n🔧 Testing generate_starter_template:");
  const result = await client.request({
    method: "tools/call",
    params: {
      name: "generate_starter_template",
      arguments: {
        name: "Test User",
        github: "testuser",
        include_projects: true
      }
    }
  });
  console.log(result);

  // Cleanup
  await client.close();
}

testMCPServer().catch(console.error);
```

**Run:**
```bash
node test-client.js
```

---

### 5. GitHub Copilot Testing (Indirect)

While GitHub Copilot doesn't support MCP natively yet, you can:

#### Use Copilot to Generate MCP Client Code

**In VS Code with Copilot enabled:**

```javascript
// Ask Copilot: "Create a function to call the Renderer MCP server"

// Copilot can help generate:
async function callRendererMCP(toolName, args) {
  const { spawn } = require('child_process');
  
  return new Promise((resolve, reject) => {
    const server = spawn('renderer-mcp');
    let output = '';
    
    server.stdout.on('data', (data) => {
      output += data.toString();
    });
    
    server.on('close', () => {
      try {
        const response = JSON.parse(output);
        resolve(response.result);
      } catch (error) {
        reject(error);
      }
    });
    
    const request = JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: toolName, arguments: args }
    });
    
    server.stdin.write(request + '\n');
    server.stdin.end();
  });
}

// Usage
callRendererMCP('get_config_example', { config_type: 'home' })
  .then(result => console.log(result))
  .catch(error => console.error(error));
```

---

### 6. Automated Testing Script

Create a comprehensive test script:

```bash
#!/bin/bash
# test-mcp-server.sh

echo "🧪 Testing Renderer MCP Server"
echo "================================"

# Test 1: Server starts
echo "\n1. Testing server startup..."
if command -v renderer-mcp &> /dev/null; then
    echo "✅ renderer-mcp command found"
else
    echo "❌ renderer-mcp not found"
    exit 1
fi

# Test 2: List tools
echo "\n2. Testing tools/list..."
RESULT=$(echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | renderer-mcp 2>/dev/null)
if echo "$RESULT" | grep -q '"result"'; then
    echo "✅ tools/list works"
else
    echo "❌ tools/list failed"
fi

# Test 3: Get config example
echo "\n3. Testing get_config_example..."
RESULT=$(echo '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"get_config_example","arguments":{"config_type":"home"}}}' | renderer-mcp 2>/dev/null)
if echo "$RESULT" | grep -q '"result"'; then
    echo "✅ get_config_example works"
else
    echo "❌ get_config_example failed"
fi

# Test 4: Validate TOML
echo "\n4. Testing validate_toml_config..."
RESULT=$(echo '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"validate_toml_config","arguments":{"config_content":"[profile]\nname=\"Test\"","config_type":"home"}}}' | renderer-mcp 2>/dev/null)
if echo "$RESULT" | grep -q '"result"'; then
    echo "✅ validate_toml_config works"
else
    echo "❌ validate_toml_config failed"
fi

# Test 5: Generate template
echo "\n5. Testing generate_starter_template..."
RESULT=$(echo '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"generate_starter_template","arguments":{"name":"Test User","github":"test"}}}' | renderer-mcp 2>/dev/null)
if echo "$RESULT" | grep -q '"result"'; then
    echo "✅ generate_starter_template works"
else
    echo "❌ generate_starter_template failed"
fi

echo "\n================================"
echo "✅ All tests completed!"
```

**Run tests:**
```bash
chmod +x test-mcp-server.sh
./test-mcp-server.sh
```

---

## 📊 Test Coverage Checklist

- [ ] Server starts without errors
- [ ] `tools/list` returns all 8 tools
- [ ] `get_config_example` works for all types
- [ ] `validate_toml_config` catches syntax errors
- [ ] `validate_toml_config` validates correct configs
- [ ] `generate_starter_template` creates valid output
- [ ] `search_renderer_features` finds features
- [ ] `get_setup_guide` returns guides
- [ ] GitHub API integration works
- [ ] Rate limiting is respected
- [ ] Error messages are clear
- [ ] Response times are acceptable

---

## 🎯 Recommended Testing Flow

1. **Manual CLI tests** (5 min) - Verify basic functionality
2. **MCP Inspector** (10 min) - Visual exploration and debugging
3. **Claude Desktop** (15 min) - Real-world usage testing
4. **Automated script** (2 min) - Regression testing

---

## 🐛 Common Issues & Solutions

### Issue: "command not found: renderer-mcp"
**Solution:**
```bash
npm link
# or
npm install -g .
```

### Issue: "GitHub API rate limit exceeded"
**Solution:**
```bash
# Add GitHub token to environment
export GITHUB_TOKEN="your_token_here"
# or configure in Claude Desktop config
```

### Issue: "No response from server"
**Solution:**
```bash
# Check if server starts
renderer-mcp <<< '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' 2>&1
# Look for startup messages and errors
```

---

## 📚 Additional Resources

- **MCP Inspector**: https://github.com/modelcontextprotocol/inspector
- **MCP SDK Docs**: https://github.com/modelcontextprotocol/sdk
- **Claude Desktop**: https://claude.ai/download
- **Renderer Docs**: https://github.com/NishikantaRay/renderer

---

**Happy Testing! 🚀**
