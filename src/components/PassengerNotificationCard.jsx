import messagesIcon from "@assets/messagesIcon.png"
import { Button } from "@/components/ui/button";



export default function NotificationCard({ onClose }) {
  return (
    <div className="w-full max-w-sm animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="flex items-center justify-between gap-3 rounded-lg bg-[#FFF9E8] px-4 py-3 shadow-sm">
        <messagesIcon className="h-5 w-5 text-neutral-800" />
        <span className="flex-1 text-sm font-medium text-neutral-800">
          New Message
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 rounded-full hover:bg-yellow-100"
          onClick={onClose}
          aria-label="Close notification"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
