import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from "lucide-react";
import { Notification, NotificationType } from "@/contexts/NotificationContext";

interface NotificationToastProps {
  notification: Notification;
  onClose: (id: string) => void;
}

const typeConfig: Record<NotificationType, { icon: React.ReactNode; borderColor: string; bgColor: string; textColor: string }> = {
  success: {
    icon: <CheckCircle size={20} />,
    borderColor: "border-green-500",
    bgColor: "bg-green-500/10",
    textColor: "text-green-400",
  },
  error: {
    icon: <AlertCircle size={20} />,
    borderColor: "border-red-500",
    bgColor: "bg-red-500/10",
    textColor: "text-red-400",
  },
  warning: {
    icon: <AlertTriangle size={20} />,
    borderColor: "border-yellow-500",
    bgColor: "bg-yellow-500/10",
    textColor: "text-yellow-400",
  },
  info: {
    icon: <Info size={20} />,
    borderColor: "border-cyan-500",
    bgColor: "bg-cyan-500/10",
    textColor: "text-cyan-400",
  },
};

export function NotificationToast({ notification, onClose }: NotificationToastProps) {
  const config = typeConfig[notification.type];

  return (
    <div
      className={`
        fixed top-6 right-6 max-w-md
        border-2 ${config.borderColor} ${config.bgColor} rounded-lg p-4
        flex items-start gap-3 backdrop-blur-sm
        animate-in slide-in-from-top-2 fade-in duration-300
        font-mono text-sm
      `}
    >
      <div className={`flex-shrink-0 ${config.textColor} mt-0.5`}>
        {config.icon}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className={`font-semibold ${config.textColor}`}>
          {notification.title}
        </h3>
        {notification.message && (
          <p className="text-foreground/80 text-xs mt-1">
            {notification.message}
          </p>
        )}
      </div>

      <button
        onClick={() => onClose(notification.id)}
        className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
      >
        <X size={18} />
      </button>
    </div>
  );
}
