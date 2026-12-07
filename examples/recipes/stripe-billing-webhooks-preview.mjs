// Stripe Invoicing & Subscription OpenAPI -> MCP Tool Preview
import {previewMcpToolsFromOpenApi} from '../../src/schemaInspector.mjs';
console.log(JSON.stringify(previewMcpToolsFromOpenApi({
  "openapi": "3.0.3",
  "info": {
    "title": "Stripe Billing Subset API",
    "version": "2026.1"
  },
  "servers": [
    {
      "url": "https://api.stripe.com"
    }
  ],
  "paths": {
    "/v1/customers/{customerId}": {
      "get": {
        "operationId": "getStripeCustomer",
        "summary": "Retrieve customer billing profile and default payment source",
        "parameters": [
          {
            "name": "customerId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ]
      }
    },
    "/v1/invoices": {
      "get": {
        "operationId": "listOpenInvoices",
        "summary": "List unpaid or past-due invoices",
        "parameters": [
          {
            "name": "status",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string"
            }
          }
        ]
      }
    }
  }
}), null, 2));
