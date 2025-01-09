import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import success from "../../../../assets/success.png";
import { motion } from "framer-motion";

export default function BookingSuccess({ isOpen, onClose, onViewTicket }) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Booking Successful</DialogTitle>
        </DialogHeader>
        <div className="text-center">
          <div className="mb-8">
            <motion.div
              className="flex items-center justify-center bg-white rounded-full"
              animate={{
                rotate: [0, 0, 30, 30, 0],
                scale: [1, 1, 1.05, 1.05, 1],
              }} // Scale animation
              transition={{ duration: 1.5, repeat: 0 }} // Animation duration and loop
            >
              <img
                className="w-[197px] h-[192px] mx-auto"
                src={success}
                alt="Success"
              />
            </motion.div>
          </div>

          <h2 className="mb-2 text-2xl font-bold">
            You're Ready To-Go For ExploreFest.
          </h2>
          <p className="mb-8 text-gray-600">Continue to view ticket</p>

          <Button className="w-full py-6" onClick={onViewTicket}>
            View Ticket
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
