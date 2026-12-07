import {previewMcpToolsFromOpenApi} from '../src/schemaInspector.mjs';

const sampleSpec = {
  openapi: '3.0.3',
  info: {title: 'Warehouse & Order Fulfillment API', version: '1.2.0'},
  servers: [{url: 'https://api.warehouse-example.com'}],
  paths: {
    '/orders/{orderId}': {
      get: {
        operationId: 'getOrderStatus',
        summary: 'Retrieve real-time fulfillment and tracking status for an order',
        parameters: [
          {name: 'orderId', in: 'path', required: true, schema: {type: 'string'}},
        ],
      },
    },
    '/inventory/sku/{sku}': {
      get: {
        operationId: 'checkSkuStock',
        summary: 'Check available warehouse stock count by SKU',
        parameters: [
          {name: 'sku', in: 'path', required: true, schema: {type: 'string'}},
          {name: 'warehouse', in: 'query', required: false, schema: {type: 'string'}},
        ],
      },
    },
  },
};

const result = previewMcpToolsFromOpenApi(sampleSpec);
console.log(JSON.stringify(result, null, 2));
