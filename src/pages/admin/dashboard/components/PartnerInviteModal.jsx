// /* eslint-disable react/prop-types */
// import React, { useEffect, useState } from "react";
// import NaijaStates from "naija-state-local-government";
// import { useSelector } from "react-redux";
// import { ChevronDown } from "lucide-react";
// import { invitePartner } from "@/services/admin";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
//   DialogClose,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuCheckboxItem,
// } from "@/components/ui/dropdown-menu";
// import VehicleGroupSelect from "./VehicleGroupSelect";

// const MultiSelect = ({ label, placeholder, options, selected, onToggle }) => {
//   const count = selected.length;
//   return (
//     <div className="space-y-1.5">
//       <span className="text-sm font-medium">{label}</span>
//       <DropdownMenu>
//         <DropdownMenuTrigger asChild>
//           <button
//             type="button"
//             className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
//           >
//             <span className="truncate text-left">
//               {count ? `${count} selected` : placeholder}
//             </span>
//             <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
//           </button>
//         </DropdownMenuTrigger>
//         <DropdownMenuContent
//           align="start"
//           className="max-h-64 w-[--radix-dropdown-menu-trigger-width] overflow-y-auto"
//         >
//           <DropdownMenuLabel>{label}</DropdownMenuLabel>
//           <DropdownMenuSeparator />
//           {options.map((option) => (
//             <DropdownMenuCheckboxItem
//               key={option}
//               checked={selected.includes(option)}
//               onCheckedChange={() => onToggle(option)}
//             >
//               {option}
//             </DropdownMenuCheckboxItem>
//           ))}
//         </DropdownMenuContent>
//       </DropdownMenu>
//     </div>
//   );
// };

// const PartnerInviteModal = ({ open, onOpenChange }) => {
//   const { token } = useSelector((state) => state.user);
//   const [states, setStates] = useState([]);
//   const [email, setEmail] = useState("");
//   const [name, setName] = useState("");
//   const [alias, setAlias] = useState("");
//   const [selectedStates, setSelectedStates] = useState([]);
//   const [selectedVehicles, setSelectedVehicles] = useState([]);
//   const [selectedPartnerTypes, setSelectedPartnerTypes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [result, setResult] = useState(null);

//   useEffect(() => {
//     setStates(NaijaStates.states() || []);
//   }, []);

//   const reset = () => {
//     setEmail("");
//     setName("");
//     setAlias("");
//     setSelectedStates([]);
//     setSelectedVehicles([]);
//     setSelectedPartnerTypes([]);
//     setError("");
//     setResult(null);
//   };

//   const toggle = (list, setList, value) => {
//     setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
//   };

//   const toggleVehicleGroup = (group) => {
//     const allSelected = group.types.every((t) => selectedVehicles.includes(t));
//     setSelectedVehicles(
//       allSelected
//         ? selectedVehicles.filter((t) => !group.types.includes(t))
//         : [...new Set([...selectedVehicles, ...group.types])]
//     );
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!email.trim()) {
//       setError("Email address is required.");
//       return;
//     }
//     setLoading(true);
//     setError("");
//     setResult(null);
//     try {
//       const data = await invitePartner(token, {
//         email: email.trim(),
//         name: name.trim(),
//         alias: alias.trim(),
//         vehicle_types: selectedVehicles,
//         pickup_states: selectedStates,
//         partner_types: selectedPartnerTypes,
//       });
//       setResult(data);
//     } catch (err) {
//       setError(err.message || "Failed to invite partner");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Dialog
//       open={open}
//       onOpenChange={(next) => {
//         if (!next) reset();
//         onOpenChange(next);
//       }}
//     >
//       <DialogContent className="sm:max-w-lg">
//         <DialogHeader>
//           <DialogTitle>Invite a Partner</DialogTitle>
//           <DialogDescription>
//             Create a partner account with an access scope. Credentials are
//             emailed automatically to the invitee.
//           </DialogDescription>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="space-y-1.5">
//             <label htmlFor="Partner-email" className="text-sm font-medium">
//               Email address
//             </label>
//             <input
//               id="Partner-email"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Partner@example.com"
//               className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
//             />
//           </div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-1.5">
//               <label htmlFor="Partner-name" className="text-sm font-medium">
//                 Name
//               </label>
//               <input
//                 id="Partner-name"
//                 type="text"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="e.g. Lagos State Transport Authority"
//                 className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
//               />
//             </div>
//             <div className="space-y-1.5">
//               <label htmlFor="Partner-alias" className="text-sm font-medium">
//                 Alias
//               </label>
//               <input
//                 id="Partner-alias"
//                 type="text"
//                 value={alias}
//                 onChange={(e) => setAlias(e.target.value)}
//                 placeholder="e.g. LASTMA"
//                 className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
//               />
//             </div>
//           </div>

//           <MultiSelect
//             label="Partner types"
//             placeholder="Select partner types..."
//             options={["government", "transportation", "event_organiser", "tour_guide"]}
//             selected={selectedPartnerTypes}
//             onToggle={(value) => toggle(selectedPartnerTypes, setSelectedPartnerTypes, value)}
//           />

//           <MultiSelect
//             label="Allowed states"
//             placeholder="Select states..."
//             options={states}
//             selected={selectedStates}
//             onToggle={(value) => toggle(selectedStates, setSelectedStates, value)}
//           />

//           <VehicleGroupSelect
//             label="Allowed vehicle types"
//             selected={selectedVehicles}
//             onToggleGroup={toggleVehicleGroup}
//           />

//           {error && <p className="text-sm text-red-500">{error}</p>}

//           {result && (
//             <div className="rounded-md bg-green-50 p-3 text-sm text-green-800">
//               <p>{result.message}</p>
//               {result.raw_password && (
//                 <p className="mt-1 break-all">
//                   Generated password: <strong>{result.raw_password}</strong>
//                 </p>
//               )}
//             </div>
//           )}

//           <DialogFooter>
//             <DialogClose asChild>
//               <Button type="button" variant="outline">
//                 Cancel
//               </Button>
//             </DialogClose>
//             <Button type="submit" disabled={loading}>
//               {loading ? "Inviting..." : "Invite Partner"}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default PartnerInviteModal;

/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import NaijaStates from "naija-state-local-government";
import { useSelector, useDispatch } from "react-redux";
import { ChevronDown } from "lucide-react";
import { invitePartner } from "@/services/admin";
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
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import VehicleGroupSelect from "./VehicleGroupSelect";
import { newNotification } from "@/reducers/notificationReducer.js";

const MultiSelect = ({ label, placeholder, options, selected, onToggle }) => {
  const count = selected.length;
  
  return (
    <div className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
          >
            <span className="truncate text-left">
              {count ? `${count} selected` : placeholder}
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="max-h-64 w-[--radix-dropdown-menu-trigger-width] overflow-y-auto"
        >
          <DropdownMenuLabel>{label}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {options.map((option) => (
            <DropdownMenuCheckboxItem
              key={option}
              checked={selected.includes(option)}
              onCheckedChange={() => onToggle(option)}
            >
              {option}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

const PartnerInviteModal = ({ open, onOpenChange }) => {
  const { token } = useSelector((state) => state.user);
  const [states, setStates] = useState([]);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [alias, setAlias] = useState("");
  const [selectedStates, setSelectedStates] = useState([]);
  const [selectedVehicles, setSelectedVehicles] = useState([]);
  const [selectedPartnerTypes, setSelectedPartnerTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  
  useEffect(() => {
    setStates(NaijaStates.states() || []);
  }, []);

  const reset = () => {
    setEmail("");
    setName("");
    setAlias("");
    setSelectedStates([]);
    setSelectedVehicles([]);
    setSelectedPartnerTypes([]);
    setError("");
  };

  const toggle = (list, setList, value) => {
    setList(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    );
  };

  const toggleVehicleGroup = (group) => {
    const allSelected = group.types.every((t) => selectedVehicles.includes(t));

    setSelectedVehicles(
      allSelected
        ? selectedVehicles.filter((t) => !group.types.includes(t))
        : [...new Set([...selectedVehicles, ...group.types])],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await invitePartner(token, {
        email: email.trim(),
        name: name.trim(),
        alias: alias.trim(),
        vehicle_types: selectedVehicles,
        pickup_states: selectedStates,
        partner_types: selectedPartnerTypes,
      });

      // Show success notification
      dispatch(
        newNotification({
          message: "Partner invited successfully.",
          extraMessage: "",
          type: "success",
        }),
      );
      // Reset form and close modal
      reset();
      onOpenChange(false);
    } catch (err) {
      const message = err.message || "Failed to invite partner.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) reset();
        onOpenChange(next);
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Invite a Partner</DialogTitle>
          <DialogDescription>
            Create a partner account with an access scope. Credentials are
            emailed automatically to the invitee.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="Partner-email" className="text-sm font-medium">
              Email address
            </label>
            <input
              id="Partner-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Partner@example.com"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="Partner-name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="Partner-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Lagos State Transport Authority"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="Partner-alias" className="text-sm font-medium">
                Alias
              </label>
              <input
                id="Partner-alias"
                type="text"
                value={alias}
                onChange={(e) => setAlias(e.target.value)}
                placeholder="e.g. LASTMA"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>

          <MultiSelect
            label="Partner types"
            placeholder="Select partner types..."
            options={[
              "government",
              "transportation",
              "event_organiser",
              "tour_guide",
            ]}
            selected={selectedPartnerTypes}
            onToggle={(value) =>
              toggle(selectedPartnerTypes, setSelectedPartnerTypes, value)
            }
          />

          <MultiSelect
            label="Allowed states"
            placeholder="Select states..."
            options={states}
            selected={selectedStates}
            onToggle={(value) =>
              toggle(selectedStates, setSelectedStates, value)
            }
          />

          <VehicleGroupSelect
            label="Allowed vehicle types"
            selected={selectedVehicles}
            onToggleGroup={toggleVehicleGroup}
          />

          {error && <p className="text-sm text-red-500">{error}</p>}

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit" disabled={loading}>
              {loading ? "Inviting..." : "Invite Partner"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PartnerInviteModal;
