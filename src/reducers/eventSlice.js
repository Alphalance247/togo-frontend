import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  organiserName: '',
  eventName: '',
  email: '',
  phoneNumber: '',
  state: '',
  lga: '',
  eventType: '',
  estimatedAttendees: '',
  venueAddress: '',
  eventDate: '',
  eventBanner: null,
  isAllDay: false,
  selectedDays: [],
  startTime: '12:00',
  endTime: '12:00',
  currentScreen: 'second',
  firstStepCompleted: false
};

export const eventSlice = createSlice({
  name: 'event',
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
    },
    setScreen: (state, action) => {
      state.currentScreen = action.payload;
    },
    completeFirstStep: (state) => {
      state.firstStepCompleted = true;
    },
    resetForm: () => initialState,
    goBackToFirstStep: (state) => {
      state.currentScreen = 'first';
    }
  }
});

export const { updateField, setScreen, completeFirstStep, resetForm, goBackToFirstStep } = eventSlice.actions;

export const selectEventForm = (state) => state.event;
export const selectCurrentScreen = (state) => state.event.currentScreen;
export const selectFirstStepCompleted = (state) => state.event.firstStepCompleted;

export default eventSlice.reducer;

