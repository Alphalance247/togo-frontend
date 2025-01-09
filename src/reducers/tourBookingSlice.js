import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedTours: [],
  totalAmount: 0,
  bookingComplete: false,
  ticketDetails: null,
  availableTours: [
    { id: 1, name: 'Bogobiri resort', price: 10000 },
    { id: 2, name: 'Nike Art Gallery', price: 30000 },
    { id: 3, name: 'Relegallery', price: 4000 },
    { id: 4, name: 'Shortlet -Hotel', price: 10000 },
    { id: 5, name: 'Pounded Yam & DrinksDrinks', price: 300 },
    { id: 6, name: 'Kubwa', price: 400 }
  ]
};

export const tourBookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    toggleTour: (state, action) => {
      const tourId = action.payload;
      const tourIndex = state.selectedTours.indexOf(tourId);
      
      if (tourIndex === -1) {
        state.selectedTours.push(tourId);
      } else {
        state.selectedTours.splice(tourIndex, 1);
      }
      
      // Recalculate total
      state.totalAmount = state.availableTours
        .filter(tour => state.selectedTours.includes(tour.id))
        .reduce((sum, tour) => sum + tour.price, 0);
    },
    completeBooking: (state, action) => {
      state.bookingComplete = true;
      state.ticketDetails = action.payload;
    },
    resetBooking: (state) => {
      return initialState;
    }
  }
});

export const { toggleTour, completeBooking, resetBooking } = tourBookingSlice.actions;

export default tourBookingSlice.reducer;

