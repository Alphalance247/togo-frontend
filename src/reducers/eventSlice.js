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
  pick_day: { days: [] },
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
    togglePickDay: (state, action) => {
      const day = action.payload;
      if (state.pick_day.days.includes(day)) {
        state.pick_day.days = state.pick_day.days.filter((d) => d !== day);
      } else {
        state.pick_day.days.push(day);
      }
    },
    setSchedule: (state, action) => {
      state.schedule = action.payload;
    },
    setAllDays: (state, action) => {
      state.pick_day.days = action.payload ? ['Monday', 'Tuesday',  'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday' ] : [];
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

export const {
  updateField,
  setScreen,
  togglePickDay,
  setSchedule,
  setAllDays,
  completeFirstStep,
  resetForm,
  goBackToFirstStep
} = eventSlice.actions;

export const selectEventForm = (state) => state.event;
export const selectCurrentScreen = (state) => state.event.currentScreen;
export const selectFirstStepCompleted = (state) => state.event.firstStepCompleted;

export default eventSlice.reducer;

