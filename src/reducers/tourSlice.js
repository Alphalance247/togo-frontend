import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  converging_point: '',
  experiences: {
    experiences: [
      { tour_experience: '', price: '' },
    ]
  },
  date: null,
  all_day: false,
  pick_day: { days: [] },
  start_time: '00:00',
  end_time: '12:00'
};

export const tourSlice = createSlice({
  name: 'tour',
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { field, value } = action.payload;
      console.log(field, value)
      state[field] = value;
    },
    updateExperiencePrice: (state, action) => {
      state.experiences.experiences[action.payload.index].price = action.payload.price;
    },
    updateExperienceLocation: (state, action) => {
      const { index, tour_experience } = action.payload;
      state.experiences.experiences[index].tour_experience = tour_experience;
    },
    addExperience: (state) => {
      state.experiences.experiences.push({ tour_experience: '', price: '' });
    },
    removeExperience: (state, action) => {
      state.experiences.experiences.splice(action.payload, 1);
    },
    toggleAllDay: (state, action) => {
      state.all_day = !state.all_day;
      state.pick_day.days = action.payload ? ['Monday', 'Tuesday',  'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday' ] : [];
    },
    toggleDay: (state, action) => {
      const day = action.payload;
      const index = state.pick_day.days.indexOf(day);
      if (index === -1) {
        state.pick_day.days.push(day);
      } else {
        state.pick_day.days.splice(index, 1);
      }
    },
    resetForm: () => initialState,
  }
});

export const {
  updateField,
  updateExperiencePrice,
  updateExperienceLocation,
  addExperience,
  removeExperience,
  toggleAllDay,
  toggleDay,
  resetForm
} = tourSlice.actions;

export default tourSlice.reducer;
