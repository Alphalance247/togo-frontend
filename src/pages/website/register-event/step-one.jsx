import React from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { useAppSelector, useAppDispatch } from "../../../hooks/redux";
import {
  updateField,
  setScreen,
  completeFirstStep,
  selectEventForm,
} from "../../../reducers/eventSlice";
import { useStateAndLga } from "../../../hooks/useStateAndLga";
import { newNotification } from "../../../reducers/notificationReducer.js";import { Link } from "react-router-dom";
5

export default function StepOne() {
  const dispatch = useAppDispatch();
  const formData = useAppSelector(selectEventForm);

  const { states, LGAs, selectedState, setSelectedState } = useStateAndLga();

  const validateForm = () => {
    const requiredFields = [
      "name_of_organiser",
      "name_of_event",
      "email",
      "phone_number",
      "state",
      "lga",
      "event_type",
      "estimated_number_of_attendees",
    ];
    return requiredFields.every((field) => formData[field]?.trim() !== "");
  };

  const handleContinue = (e) => {
    e.preventDefault();
    if (validateForm()) {
      dispatch(completeFirstStep());
      dispatch(setScreen("second"));
    } else {
      dispatch(
        newNotification({
          message: "Form Incomplete",
          extraMessage: "Please fill in all required fields before continuing.",
          type: "error",
        })
      );
    }
  };

  return (
    <div className="container min-h-screen px-4 py-8 mx-auto bg-white">
      <Link
        to="/togo-events"
        className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </Link>
      <h1 className="mb-8 text-2xl font-bold">Register Your Events Now</h1>

      <form className="space-y-6" onSubmit={handleContinue}>
        <div className="space-y-2">
          <label className="text-sm font-medium">Name Of Organiser</label>
          <input
            type="text"
            value={formData.name_of_organiser}
            onChange={(e) =>
              dispatch(
                updateField({
                  field: "name_of_organiser",
                  value: e.target.value,
                })
              )
            }
            className="w-full px-4 py-3 bg-gray-100 rounded-lg"
            placeholder="Organiser's Name"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Name Of Event</label>
          <input
            type="text"
            value={formData.name_of_event}
            onChange={(e) =>
              dispatch(
                updateField({
                  field: "name_of_event",
                  value: e.target.value,
                })
              )
            }
            className="w-full px-4 py-3 bg-gray-100 rounded-lg"
            placeholder="Event Name"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              dispatch(
                updateField({
                  field: "email",
                  value: e.target.value,
                })
              )
            }
            className="w-full px-4 py-3 bg-gray-100 rounded-lg"
            placeholder="example@mail.com"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Phone Number</label>
          <div className="flex">
            <div className="flex items-center px-3 py-3 bg-gray-100 rounded-l-lg">
              <img
                src="https://flagcdn.com/w20/ng.png"
                alt="Nigeria"
                className="w-6 h-4 mr-2"
              />
              <span>+234</span>
            </div>
            <input
              type="tel"
              value={formData.phone_number}
              onChange={(e) =>
                dispatch(
                  updateField({
                    field: "phone_number",
                    value: e.target.value,
                  })
                )
              }
              className="w-full px-4 py-3 bg-gray-100 rounded-r-lg"
              placeholder="813 987 6543"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">State</label>
            <div className="relative">
              <select
                value={selectedState}
                onChange={(e) => {
                  const state = e.target.value;
                  setSelectedState(state);
                  dispatch(updateField({ field: 'state', value: state }));
                }}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg appearance-none"
                required
              >
                <option value="">Select state</option>
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute w-4 h-4 text-gray-500 -translate-y-1/2 right-3 top-1/2" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">LGA</label>
            <div className="relative">
              <select
                value={formData.lga}
                onChange={(e) =>
                  dispatch(updateField({ field: "lga", value: e.target.value }))
                }
                className="w-full px-4 py-3 bg-gray-100 rounded-lg appearance-none"
                required
                disabled={!selectedState}
              >
                <option value="">Select LGA</option>
                {LGAs.map((lga) => (
                  <option key={lga} value={lga}>
                    {lga}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute w-4 h-4 text-gray-500 -translate-y-1/2 right-3 top-1/2" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Event Type</label>
          <input
            type="text"
            value={formData.event_type}
            onChange={(e) =>
              dispatch(
                updateField({
                  field: "event_type",
                  value: e.target.value,
                })
              )
            }
            className="w-full px-4 py-3 bg-gray-100 rounded-lg"
            placeholder="Enter Event Type"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            Estimated Number Of Attendees
          </label>
          <input
            type="number"
            value={formData.estimated_number_of_attendees}
            onChange={(e) =>
              dispatch(
                updateField({
                  field: "estimated_number_of_attendees",
                  value: e.target.value,
                })
              )
            }
            className="w-full px-4 py-3 bg-gray-100 rounded-lg"
            placeholder="Enter number of attendees"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 text-white transition-colors bg-black rounded-lg hover:bg-black/90"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
