/**
 * OpenAPI 3.0 -> Model Context Protocol (MCP) Tool Schema Inspector (Community Starter)
 *
 * Inspects OpenAPI 3.0 / Swagger paths and previews MCP tool names & JSON Schemas.
 * For the full standalone zero-dependency JSON-RPC 2.0 stdio/HTTP MCP Server code generator,
 * Bearer/API-Key auth runtime, path/query/body router, and automated test suite:
 * -> https://holok.gumroad.com/l/eakxjv (30% Early-Bird Code: LAUNCH30)
 */

export function previewMcpToolsFromOpenApi(openApiSpec) {
  const spec = typeof openApiSpec === 'string' ? JSON.parse(openApiSpec) : openApiSpec;
  const baseUrl = spec?.servers?.[0]?.url || 'https://api.example.com';
  const tools = [];

  for (const [routePath, methods] of Object.entries(spec?.paths || {})) {
    for (const [httpMethod, op] of Object.entries(methods || {})) {
      const m = httpMethod.toUpperCase();
      if (!['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(m)) continue;

      const rawName =
        op.operationId ||
        `${m.toLowerCase()}_${routePath.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '')}`;
      const name = rawName.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);

      const properties = {};
      const required = [];
      for (const param of op.parameters || []) {
        if (!param?.name) continue;
        properties[param.name] = {
          type: param.schema?.type || 'string',
          description: param.description || `${param.in} parameter ${param.name}`,
        };
        if (param.required) required.push(param.name);
      }

      tools.push({
        name,
        method: m,
        routePath,
        description: (op.summary || op.description || `${m} ${routePath}`).trim(),
        inputSchema: {
          type: 'object',
          properties,
          ...(required.length ? {required} : {}),
        },
      });
    }
  }

  return {
    title: spec?.info?.title || 'OpenAPI Service',
    version: spec?.info?.version || '1.0.0',
    baseUrl,
    toolCount: tools.length,
    tools,
  };
}
