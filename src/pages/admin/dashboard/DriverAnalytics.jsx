import React, { useState } from "react";
import { Layout, DriverOperationsCard, DriverEarningsCard, ListOfDrivers } from "./components";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { lookupDriverByPhone } from "@/services/partner";
import { useSelector } from "react-redux";
import { newNotification } from "@/reducers/notificationReducer";
import { useDispatch } from "react-redux";
import { FaSearch, FaUserPlus } from "react-icons/fa";

const DriverAnalytics = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchResult, setSearchResult] = useState(null);
  const [searchError, setSearchError] = useState(null);

  const handleSearchDriver = async (phone) => {
    setSearching(true);
    setSearchError(null);
    setSearchResult(null);
    try {
      const result = await lookupDriverByPhone(token, phone);
      setSearchResult(result.driver);
    } catch (err) {
      setSearchError(err.message || "Driver lookup failed");
      setSearchResult(null);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div>
      <Layout
        pageTitle="Driver Analytics"
        pageSubtitle="Partner Driver Management"
      >
        <main>
          <div className="grid grid-cols-1 gap-4 mb-4 md:grid-cols-2">
            <DriverOperationsCard />
            <DriverEarningsCard />
          </div>

          <div className="bg-white rounded-[11px] p-6 mb-6 border border-gray-100">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <FaUserPlus className="text-gold-500" />
                <h2 className="text-lg font-semibold">Add Driver by Phone</h2>
              </div>
              <Button onClick={() => setSearchOpen(true)} className="flex items-center gap-2 bg-gold-300 hover:bg-gold-400 text-[#1D1E1D] font-medium px-4 py-2 rounded-lg">
                <FaSearch size={18} />
                Search Driver
              </Button>
            </div>
            {searchError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {searchError}
              </div>
            )}
            {searchResult && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm mb-4">
                <p className="font-semibold">Driver Found:</p>
                <p className="mb-1"><strong>Name:</strong> {searchResult.name}</p>
                <p className="mb-1"><strong>Vehicle:</strong> {searchResult.vehicle_type || "N/A"}</p>
                <p className="mb-0"><strong>Plate:</strong> {searchResult.plate_no || "N/A"}</p>
              </div>
            )}
          </div>

          <ListOfDrivers isPartnerView={true} />
        </main>
      </Layout>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Search Driver by Phone</DialogTitle>
            <DialogDescription>Enter the driver's phone number to look up their information.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => {
            e.preventDefault();
            const phoneInput = e.target.elements["phone"];
            if (phoneInput?.value) {
              handleSearchDriver(phoneInput.value);
              setSearchOpen(false);
              e.target.reset();
            }
          }} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="driver-phone">Driver Phone Number</Label>
              <Input id="driver-phone" name="phone" type="tel" placeholder="+234XXXXXXXXXX" required className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring" />
            </div>
            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
              <Button type="submit" disabled={searching} className="bg-gold-300 hover:bg-gold-400 text-[#1D1E1D] font-medium">
                {searching ? "Searching..." : "Search Driver"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DriverAnalytics;
