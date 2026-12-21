export interface RemoteOptions {
  /** Override for testing or self-hosting. */
  readonly baseUrl?: string;
  /**
   * Per-request budget. Deliberately short: a tool call that hangs is worse
   * than one that answers from a slightly older snapshot.
   */
  readonly timeoutMs?: number;
  /** Set false to skip the network entirely. */
  readonly live?: boolean;
  readonly cacheTtlMs?: number;
}
