import { X } from "lucide-react"

import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import riderOrderCountIcon from "@assets/riderOrderCountIcon.png"

export default function RiderOrdersCount({orderCount}) {
  
  return (
    <Alert className="relative flex w-full items-center gap-6 bg-[#EBF8FC] p-4 pr-12 border-[2px] rounded-[16px] border-dotted border-[#A1DDF3]">
      <img src={riderOrderCountIcon} alt="" />
      <p className="text-xs sm:text-sm font-medium text-[#33B5E5]">You have {orderCount} available Order</p>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full p-0 hover:bg-blue-100"
      >
        <span className="sr-only">Dismiss notification</span>
      </Button>
    </Alert>
  )
}