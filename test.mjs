#!/usr/bin/env node

/**
 * Test script for Renderer MCP Server
 * Tests all available tools to ensure they work correctly
 */

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let testsPassed = 0;
let testsFailed = 0;

function runTest(testName, request) {
    return new Promise((resolve, reject) => {
        console.log(`\n🧪 Testing: ${testName}...`);
        
        const serverPath = join(__dirname, 'build', 'index.js');
        const server = spawn('node', [serverPath]);
        
        let output = '';
        let errorOutput = '';
        
        server.stdout.on('data', (data) => {
            output += data.toString();
        });
        
        server.stderr.on('data', (data) => {
            errorOutput += data.toString();
        });
        
        server.stdin.write(JSON.stringify(request) + '\n');
        server.stdin.end();
        
        setTimeout(() => {
            server.kill();
            
            try {
                // Try to find JSON response
                const jsonMatch = output.match(/\{.*"result".*\}/);
                if (jsonMatch) {
                    const response = JSON.parse(jsonMatch[0]);
                    if (response.result) {
                        console.log(`✅ ${testName}: PASSED`);
                        testsPassed++;
                        resolve(response.result);
                    } else if (response.error) {
                        console.log(`❌ ${testName}: FAILED - ${response.error.message}`);
                        testsFailed++;
                        reject(response.error);
                    }
                } else {
                    console.log(`❌ ${testName}: FAILED - No valid response`);
                    testsFailed++;
                    reject(new Error('No valid response'));
                }
            } catch (error) {
                console.log(`❌ ${testName}: FAILED - ${error.message}`);
                testsFailed++;
                reject(error);
            }
        }, 2000);
    });
}

async function runAllTests() {
    console.log('🚀 Starting Renderer MCP Server Tests\n');
    console.log('=' .repeat(50));
    
    // Test 1: List Tools
    await runTest('List Tools', {
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/list'
    }).catch(() => {});
    
    // Test 2: Get Config Example
    await runTest('Get Config Example (home)', {
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/call',
        params: {
            name: 'get_config_example',
            arguments: { config_type: 'home' }
        }
    }).catch(() => {});
    
    // Test 3: Validate TOML
    await runTest('Validate TOML Config', {
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: {
            name: 'validate_toml_config',
            arguments: {
                config_content: '[profile]\nname = "Test User"\ntagline = "Developer"',
                config_type: 'home'
            }
        }
    }).catch(() => {});
    
    // Test 4: Search Features
    await runTest('Search Features (dark mode)', {
        jsonrpc: '2.0',
        id: 4,
        method: 'tools/call',
        params: {
            name: 'search_renderer_features',
            arguments: { feature: 'dark mode' }
        }
    }).catch(() => {});
    
    // Test 5: Get Setup Guide
    await runTest('Get Setup Guide (beginner)', {
        jsonrpc: '2.0',
        id: 5,
        method: 'tools/call',
        params: {
            name: 'get_setup_guide',
            arguments: { level: 'beginner' }
        }
    }).catch(() => {});
    
    // Test 6: Generate Template
    await runTest('Generate Starter Template', {
        jsonrpc: '2.0',
        id: 6,
        method: 'tools/call',
        params: {
            name: 'generate_starter_template',
            arguments: {
                name: 'Test User',
                github: 'testuser',
                include_projects: true
            }
        }
    }).catch(() => {});
    
    // Final Results
    console.log('\n' + '='.repeat(50));
    console.log('\n📊 Test Results:');
    console.log(`✅ Passed: ${testsPassed}`);
    console.log(`❌ Failed: ${testsFailed}`);
    console.log(`📈 Total: ${testsPassed + testsFailed}`);
    console.log(`🎯 Success Rate: ${((testsPassed / (testsPassed + testsFailed)) * 100).toFixed(1)}%`);
    
    if (testsFailed === 0) {
        console.log('\n🎉 All tests passed! Server is working correctly.');
        process.exit(0);
    } else {
        console.log('\n⚠️  Some tests failed. Please check the errors above.');
        process.exit(1);
    }
}

runAllTests().catch(error => {
    console.error('Test suite failed:', error);
    process.exit(1);
});
