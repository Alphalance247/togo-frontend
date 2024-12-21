import React, { useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../../hooks/redux';
import { updateField, resetForm, selectEventForm, goBackToFirstStep } from '../../../reducers/eventSlice';
import { eventService } from '@/services/events';

export default function StepTwo() {
  const dispatch = useAppDispatch();
  const formData = useAppSelector(selectEventForm);
  const daysOfWeek = [
    { key: 'S', value: 'Sunday' },
    { key: 'M', value: 'Monday' },
    { key: 'T', value: 'Tuesday' },
    { key: 'W', value: 'Wednesday' },
    { key: 'T', value: 'Thursday' },
    { key: 'F', value: 'Friday' },
    { key: 'S', value: 'Saturday' }
  ];
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleDayToggle = (day) => {
    const currentDays = formData.selectedDays;
    const newDays = currentDays.includes(day)
      ? currentDays.filter(d => d !== day)
      : [...currentDays, day];
    
    dispatch(updateField({ field: 'selectedDays', value: newDays }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
      dispatch(updateField({ field: 'eventBanner', value: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      
      // Append all form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== 'currentScreen' && key !== 'firstStepCompleted') {
          formDataToSend.append(key, value);
        }
      });

      const response = await eventService.registerEvent(formDataToSend);
      
      if (response.data.success) {
        alert('Event registered successfully!');
        dispatch(resetForm());
      }
    } catch (error) {
      alert('Failed to register event. Please try again.');
    }
  };

  const handleGoBack = () => {
    dispatch(goBackToFirstStep());
  };

  return (
    <div className="container min-h-screen px-4 py-8 mx-auto bg-white">
      <h1 className="mb-8 text-2xl font-bold">Complete To Book Ride For Event</h1>
      
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium">Event Venue Address</label>
          <input
            type="text"
            value={formData.venueAddress}
            onChange={(e) => dispatch(updateField({ 
              field: 'venueAddress', 
              value: e.target.value 
            }))}
            className="w-full px-4 py-3 bg-gray-100 rounded-lg"
            placeholder="Gwagalada"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Date Of Event</label>
          <input
            type="text"
            value={formData.eventDate}
            onChange={(e) => dispatch(updateField({ 
              field: 'eventDate', 
              value: e.target.value 
            }))}
            className="w-full px-4 py-3 bg-gray-100 rounded-lg"
            placeholder="River Bus stop"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Upload Event Banner</label>
          <div className="flex flex-col items-center justify-center h-64 bg-gray-100 rounded-lg cursor-pointer">
            <input
              type="file"
              onChange={handleImageUpload}
              className="hidden"
              id="banner-upload"
              accept="image/*"
            />
            <label htmlFor="banner-upload" className="flex flex-col items-center justify-center w-full h-full">
              {previewUrl ? (
                <img src={previewUrl} alt="Event Banner Preview" className="object-contain w-full h-full rounded-lg" />
              ) : (
                <div className="flex flex-col items-center">
                  <UploadCloud className="w-12 h-12 mb-2 text-gray-500" />
                  <span className="text-sm text-gray-500">Click to upload event banner</span>
                </div>
              )}
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Schedule</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isAllDay}
              onChange={(e) => dispatch(updateField({ 
                field: 'isAllDay', 
                value: e.target.checked 
              }))}
              className="sr-only peer"
            />
            <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-black peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
            <span className="ml-3 text-sm font-medium">All-Day</span>
          </label>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Pick a Day</label>
          <div className="flex justify-between">
            {daysOfWeek.map((day) => (
              <button
                key={day.value}
                type="button"
                onClick={() => handleDayToggle(day.value)}
                className={`h-10 w-10 rounded-full ${
                  formData.selectedDays.includes(day.value)
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-black'
                }`}
              >
                {day.key}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Set Start & End Time For Event</label>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center bg-gray-100 rounded-lg">
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => dispatch(updateField({ 
                  field: 'startTime', 
                  value: e.target.value 
                }))}
                className="w-full px-4 py-3 bg-transparent rounded-lg"
              />
              <span className="pr-4 text-sm">AM</span>
            </div>
            <div className="flex items-center bg-gray-100 rounded-lg">
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => dispatch(updateField({ 
                  field: 'endTime', 
                  value: e.target.value 
                }))}
                className="w-full px-4 py-3 bg-transparent rounded-lg"
              />
              <span className="pr-4 text-sm">PM</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleGoBack}
            className="w-full py-4 text-black transition-colors bg-white border border-black rounded-lg hover:bg-gray-100"
          >
            Go Back
          </button>
          <button
            type="submit"
            className="w-full py-4 text-white transition-colors bg-black rounded-lg hover:bg-black/90"
          >
            Book For Your Event
          </button>
        </div>
      </form>
    </div>
  );
}

