import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name_of_organiser: '',
  name_of_event: '',
  email: '',
  phone_number: '',
  state: '',
  lga: '',
  event_type: '',
  estimated_number_of_attendees: '',
  event_venue_address: '',
  date_of_event: null,
  schedule: false,
  pick_a_day: [],
  start_time: '00:00',
  end_time: '12:00',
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

