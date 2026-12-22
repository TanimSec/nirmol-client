export interface Notification {
  id: string;
  title: string;
  message: string;
  requestId?: string;
  readAt: string | null;
  createdAt: string;
}
