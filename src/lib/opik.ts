// eslint-disable-next-line @typescript-eslint/no-explicit-any
let opikClient: any = null;

export async function getOpikClient() {
  if (!opikClient) {
    try {
      const { Opik } = await import('opik');
      
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const config: any = {
        projectName: process.env.OPIK_PROJECT_NAME || 'ai-auditor',
        apiKey: process.env.OPIK_API_KEY,
        workspaceName: process.env.OPIK_WORKSPACE,
      };

      opikClient = new Opik(config);
      
      console.log('Opik client initialized successfully');
    } catch (error) {
      console.warn('Opik initialization failed, tracing will be disabled:', error);
      // Return a mock client that does nothing
      opikClient = {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
        trace: async (_params: any) => ({
          // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
          span: async (_spanParams: any) => ({
            end: async () => {},
          }),
          end: async () => {},
        }),
        log: async () => {},
      };
    }
  }
  
  return opikClient;
}

export interface TraceParams {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  input?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  output?: any;
  metadata?: Record<string, unknown>;
  tags?: string[];
}

export async function startTrace(params: TraceParams) {
  const client = await getOpikClient();
  return client.trace(params);
}

export async function logToOpik(params: {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  input?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  output?: any;
  metadata?: Record<string, unknown>;
  tags?: string[];
}) {
  const client = await getOpikClient();
  const trace = client.trace({
    name: params.name,
    input: params.input,
    output: params.output,
    metadata: params.metadata,
    tags: params.tags,
  });
  
  // End the trace immediately since it's a simple log operation
  trace.end();
}