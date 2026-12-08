export interface GordonRequest {
  method?: string;
  url?: string;
  body: any;
}

export interface GordonResponse {
  statusCode: number;
  setHeader(name: string, value: string): void;
  writeHead(statusCode: number, headers?: Record<string, string>): this;
  end(body?: string): this;
}

export type GordonHandler = (
  request: GordonRequest,
  response: GordonResponse
) => void;

export type GordonMiddleware = (
  request: GordonRequest,
  response: GordonResponse,
  next: () => void
) => void;

export interface GordonApp {
  get(path: string, handler: GordonHandler): GordonApp;
  post(path: string, handler: GordonHandler): GordonApp;
  put(path: string, handler: GordonHandler): GordonApp;
  delete(path: string, handler: GordonHandler): GordonApp;
  use(middleware: GordonMiddleware): GordonApp;
  listen(port: number, callback?: () => void): unknown;
}

export declare function createApp(): GordonApp;
export declare function sendJson(
  response: GordonResponse,
  statusCode: number,
  body: unknown
): void;
