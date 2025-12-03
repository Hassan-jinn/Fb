export interface Campaign {
  id: number;
  name: string;
  threadId: string;
  status: 'running' | 'stopped' | 'completed';
  interval: number;
  lastRun: string;
}

export interface ServerStats {
  cpu: number;
  ram: number;
  uptime: string;
  activeTokens: number;
}

export interface StoredFile {
  name: string;
  size: string;
  uploadedAt: string;
  contentPreview: string;
}