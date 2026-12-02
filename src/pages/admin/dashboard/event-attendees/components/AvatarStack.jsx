import avatar1 from "@assets/message-profile-pic-1.png";
import avatar2 from "@assets/message-profile-pic-2.png";
import avatar3 from "@assets/message-profile-pic-3.png";
import avatar4 from "@assets/message-profile-pic-4.png";
import avatar5 from "@assets/message-profile-pic-5.png";
import { cn } from "@/lib/utils";

const AVATARS = [avatar1, avatar2, avatar3, avatar4, avatar5];

function AvatarStack({ count = 5, size = "sm", className }) {
  const sizeClass = size === "md" ? "w-6 h-6" : "w-4 h-4";
  const overlapClass = size === "md" ? "-space-x-2" : "-space-x-1.5";

  return (
    <div className={cn("flex items-center", overlapClass, className)}>
      {AVATARS.slice(0, count).map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt=""
          aria-hidden="true"
          className={cn(
            "rounded-full border border-stone-900 object-cover bg-white",
            sizeClass
          )}
        />
      ))}
    </div>
  );
}

export default AvatarStack;
