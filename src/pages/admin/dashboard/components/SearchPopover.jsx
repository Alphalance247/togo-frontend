import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function SearchPopover({query, setQuery}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Search className="text-[#B1B1B1] w-7 h-7" />
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="">
          <div className="">
            <div className="grid grid-cols-4 items-center gap-2">
              <Label htmlFor="search" className="font-normal">Search</Label>
              <Input
                id="search"
                className="col-span-3 h-8"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
