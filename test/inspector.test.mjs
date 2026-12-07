import test from 'node:test';
import assert from 'node:assert/strict';
import {previewMcpToolsFromOpenApi} from '../src/schemaInspector.mjs';

test('previewMcpToolsFromOpenApi extracts MCP-compliant tool definitions', () => {
  const res = previewMcpToolsFromOpenApi({
    openapi: '3.0.0',
    info: {title: 'Billing API', version: '2.0.0'},
    servers: [{url: 'https://billing.example.com'}],
    paths: {
      '/invoices/{id}': {
        get: {
          operationId: 'getInvoice',
          summary: 'Fetch invoice by ID',
          parameters: [{name: 'id', in: 'path', required: true, schema: {type: 'string'}}],
        },
      },
    },
  });

  assert.equal(res.toolCount, 1);
  assert.equal(res.tools[0].name, 'getInvoice');
  assert.deepEqual(res.tools[0].inputSchema.required, ['id']);
});
