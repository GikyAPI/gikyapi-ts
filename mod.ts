/**
 * Zero-dependency universal TypeScript SDK for Giky API (https://gikyapi.com/).
 * Runs natively in Deno, Node.js 18+, Bun, Cloudflare Workers, and browsers.
 *
 * @module
 */

export const DEFAULT_BASE_URL = "https://gikyapi.com";
const TERMINAL = new Set(["succeeded", "completed", "failed", "canceled", "cancelled"]);

/** Client configuration options for {@link GikyClient}. */
export interface GikyClientOptions {
  /** Bearer API key from https://gikyapi.com/ */
  apiKey?: string;
  /** Override base URL (default: https://gikyapi.com) */
  baseUrl?: string;
  /** Optional custom fetch implementation */
  fetchImpl?: typeof fetch;
  /** Request timeout in milliseconds (default: 30000) */
  timeoutMs?: number;
}

/** Input payload for POST /v1/tasks. */
export interface CreateTaskOptions {
  /** Model slug from GET /api/catalog (e.g. "seedance-2-0-fast", "nano-banana-3") */
  model: string;
  /** Optional operation (e.g. "text-to-video", "image-to-video", "text-to-image") */
  operation?: string;
  /** Model-specific input parameters */
  input?: Record<string, unknown>;
  /** Optional HTTPS webhook URL */
  webhookUrl?: string;
  /** Stable idempotency key for safe retries */
  idempotencyKey?: string;
}

/** Polling configuration for {@link GikyClient.waitForTask}. */
export interface WaitOptions {
  /** Poll interval in milliseconds (default: 2000) */
  pollIntervalMs?: number;
  /** Overall timeout in milliseconds (default: 300000) */
  timeoutMs?: number;
}

/** Error returned by Giky API requests. */
export class GikyApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly body: unknown;

  constructor(message: string, opts: { status?: number; code?: string; body?: unknown } = {}) {
    super(message);
    this.name = "GikyApiError";
    this.status = opts.status ?? 0;
    this.code = opts.code ?? "api_error";
    this.body = opts.body ?? null;
  }
}

/** Official zero-dependency universal TypeScript client for Giky API. */
export class GikyClient {
  readonly apiKey: string;
  readonly baseUrl: string;
  readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch;

  constructor(options: GikyClientOptions = {}) {
    this.apiKey = options.apiKey ?? "";
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.fetchImpl = options.fetchImpl ?? globalThis.fetch;
    this.timeoutMs = options.timeoutMs ?? 30000;
  }

  private async request(
    method: string,
    path: string,
    opts: { body?: unknown; auth?: boolean; idempotencyKey?: string } = {},
  ): Promise<Record<string, unknown>> {
    const headers: Record<string, string> = {
      Accept: "application/json",
      "User-Agent": "gikyapi-ts/1.0.0",
    };
    if (opts.auth !== false) {
      if (!this.apiKey) {
        throw new GikyApiError("Missing Giky API key.", { status: 401, code: "missing_api_key" });
      }
      headers["Authorization"] = `Bearer ${this.apiKey}`;
    }
    if (opts.idempotencyKey) headers["Idempotency-Key"] = opts.idempotencyKey;
    let payload: string | undefined;
    if (opts.body !== undefined) {
      headers["Content-Type"] = "application/json";
      payload = JSON.stringify(opts.body);
    }
    const res = await this.fetchImpl(`${this.baseUrl}${path}`, { method, headers, body: payload });
    const text = await res.text();
    const data = text ? JSON.parse(text) : {};
    if (!res.ok) {
      throw new GikyApiError(String(data?.error?.message ?? data?.message ?? `HTTP ${res.status}`), {
        status: res.status,
        code: String(data?.error?.code ?? `http_${res.status}`),
        body: data,
      });
    }
    return data as Record<string, unknown>;
  }

  /** Browse live public catalog (no API key required). */
  async listModels(filter: { kind?: string; query?: string } = {}): Promise<Record<string, unknown>[]> {
    const data = await this.request("GET", "/api/catalog", { auth: false });
    let models = Array.isArray(data.models) ? (data.models as Record<string, unknown>[]) : [];
    if (filter.kind) {
      const k = filter.kind.toLowerCase();
      models = models.filter((m) => String(m.kind ?? "").toLowerCase() === k);
    }
    if (filter.query) {
      const q = filter.query.toLowerCase();
      models = models.filter((m) => `${m.slug ?? ""} ${m.name ?? ""}`.toLowerCase().includes(q));
    }
    return models;
  }

  /** Read prepaid account balance in USD and credits. */
  getBalance(): Promise<Record<string, unknown>> {
    return this.request("GET", "/v1/balance");
  }

  /** Submit an async generation task via POST /v1/tasks. */
  createTask(options: CreateTaskOptions): Promise<Record<string, unknown>> {
    const body: Record<string, unknown> = { model: options.model, input: options.input ?? {} };
    if (options.operation) body.operation = options.operation;
    if (options.webhookUrl) body.webhook_url = options.webhookUrl;
    return this.request("POST", "/v1/tasks", {
      body,
      idempotencyKey: options.idempotencyKey ?? crypto.randomUUID(),
    });
  }

  /** Poll task state via GET /v1/tasks/{taskId}. */
  getTask(taskId: string): Promise<Record<string, unknown>> {
    return this.request("GET", `/v1/tasks/${encodeURIComponent(taskId)}`);
  }

  /** Cancel a running task via POST /v1/tasks/{taskId}/cancel. */
  cancelTask(taskId: string): Promise<Record<string, unknown>> {
    return this.request("POST", `/v1/tasks/${encodeURIComponent(taskId)}/cancel`);
  }

  /** Poll until the task reaches a terminal state. */
  async waitForTask(taskId: string, options: WaitOptions = {}): Promise<Record<string, unknown>> {
    const pollMs = options.pollIntervalMs ?? 2000;
    const deadline = Date.now() + (options.timeoutMs ?? 300000);
    while (true) {
      const task = await this.getTask(taskId);
      const status = String(task.status ?? "").toLowerCase();
      if (TERMINAL.has(status)) return task;
      if (Date.now() >= deadline) {
        throw new GikyApiError(`Timed out waiting for task ${taskId}`, { status: 408, code: "timeout", body: task });
      }
      await new Promise((r) => setTimeout(r, pollMs));
    }
  }
}
