export type NotificationType = "reminder" | "deadline" | "award" | "report";

export type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  href?: string;
  createdAt: string;
  read: boolean;
};
