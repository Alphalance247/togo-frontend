
import React, { useState } from "react";
import {
  Layout,
  DriverOperationsCard,
  DriverEarningsCard,
  ListOfDrivers,
} from "./components";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { lookupDriverByPhone, addDriverToPartner } from "@/services/partner";

import { useSelector, useDispatch } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import { newNotification } from "@/reducers/notificationReducer";

import { FaSearch, FaUserPlus } from "react-icons/fa";

const DriverAnalytics = () => {
  const dispatch = useDispatch();
  const qc = useQueryClient();

  const { token } = useSelector((state) => state.user);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchResult, setSearchResult] = useState(null);
  const [searchError, setSearchError] = useState(null);

  // Store the phone number entered by the user
  const [phoneNumber, setPhoneNumber] = useState("");

  // Search driver using the entered phone number
  const handleSearchDriver = async (phone) => {
    setSearching(true);
    setSearchError(null);
    setSearchResult(null);

    try {
      const result = await lookupDriverByPhone(token, phone);

      if (!result?.driver) {
        throw new Error("No driver found with this phone number");
      }

      setSearchResult(result.driver);
      setPhoneNumber(phone);
    } catch (err) {
      setSearchError(err.message || "Driver lookup failed");
      setSearchResult(null);
    } finally {
      setSearching(false);
    }
  };

  // Add the searched driver to the partner account
  const handleAddDriver = async () => {
    if (!phoneNumber) {
      setSearchError("Driver phone number is required");
      return;
    }

    if (!searchResult) {
      setSearchError("Please search for a driver first");
      return;
    }

    setSearching(true);
    setSearchError(null);

    try {
      // Pass the phone number entered by the user
      await addDriverToPartner(token, phoneNumber);

      dispatch(
        newNotification({
          message: `Driver ${searchResult.name} added successfully`,
          type: "success",
        })
      );

      setSearchResult(null);
      setPhoneNumber("");
      setSearchOpen(false);

      qc.invalidateQueries({ queryKey: ["drivers"] });
    } catch (err) {
      setSearchError(err.message || "Failed to add driver");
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
                <h2 className="text-lg font-semibold">
                  Add Driver by Phone
                </h2>
              </div>

              <Button
                onClick={() => {
                  setSearchOpen(true);
                  setSearchResult(null);
                  setSearchError(null);
                  setPhoneNumber("");
                }}
                className="bg-gold-300 hover:bg-gold-400 text-[#1D1E1D] font-medium px-4 py-2 rounded-lg"
              >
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

                <p className="mb-1">
                  <strong>Name:</strong> {searchResult.name}
                </p>

                <p className="mb-1">
                  <strong>State:</strong> {searchResult.state || "N/A"}
                </p>

                <Button
                  onClick={handleAddDriver}
                  disabled={searching}
                  className="bg-gold-300 hover:bg-gold-400 text-[#1D1E1D] font-medium"
                >
                  {searching ? "Adding..." : "Add Driver"}
                </Button>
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

            <DialogDescription>
              Enter the driver's phone number to look up their information.
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              const phone = e.target.elements["phone"]?.value.trim();

              if (phone) {
                handleSearchDriver(phone);
                setSearchOpen(false);
              }
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="driver-phone">
                Driver Phone Number
              </Label>

              <Input
                id="driver-phone"
                name="phone"
                type="tel"
                placeholder="+234XXXXXXXXXX"
                required
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>

              <Button
                type="submit"
                disabled={searching}
                className="bg-gold-300 hover:bg-gold-400 text-[#1D1E1D] font-medium"
              >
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
