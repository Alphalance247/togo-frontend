import { tourService } from '@/services/tour';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const fetchTours = createAsyncThunk(
  'booking/fetchTours',
  async (_, { rejectWithValue }) => {
    try {
      const response = await tourService.listTours();
      const bookedToursResponse = await tourService.bookedTours();
      const bookedToursCount = bookedToursResponse.data.length;
      console.log()
      return { toursList: response.data, bookedToursCount }
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchTourTicket = createAsyncThunk(
  'booking/fetchTourTicket',

  async (ref, { rejectWithValue }) => {
    try {
      const response = await tourService.tourTicketDetails(ref);
      const responseView = await tourService.viewTourTicket(ref);
      return {ticketDetails: response.data, ticketView: responseView.data};
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }

)

const initialState = {
  tours: [],
  selectedExperiences: [],
  totalAmount: 0,
  bookingComplete: false,
  ticketDetails: null,
  ticketView: null,
  bookedToursCount: 0,
  status: 'idle',
  error: null,
  ticketStatus: 'idle'
};

export const tourBookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    // selectTour: (state, action) => {
    //   state.selectedTourId = action.payload;
    //   state.viewMode = 'details';
    // },
    // backToList: (state) => {
    //   state.viewMode = 'list';
    //   state.selectedTourId = null;
    // },
    setName: (state, action) => {
      state.name = action.payload;
    },
    toggleExperience: (state, action) => {
      const { tourId, experienceIndex } = action.payload;
      const tour = state.tours.results.find(t => t.id === tourId);
      if (!tour) return;

      const experience = tour.experiences.experiences[experienceIndex];
      const existingIndex = state.selectedExperiences.findIndex(
        e => e.tourId === tourId && e.experience.tour_experience === experience.tour_experience
      );

      if (existingIndex !== -1) {
        state.selectedExperiences.splice(existingIndex, 1);
      } else {
        state.selectedExperiences.push({ tourId, experience });
      }

      state.totalAmount = state.selectedExperiences.reduce((sum, exp) => sum + exp.experience.price, 0);
    },
    resetBooking: (state) => {
      return initialState;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTours.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTours.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.tours = action.payload.toursList;
        state.bookedToursCount = action.payload.bookedToursCount
      })
      .addCase(fetchTours.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      }).addCase(fetchTourTicket.fulfilled, (state, action) => {
        state.ticketDetails = action.payload.ticketDetails;
        state.ticketView = action.payload.ticketView;
        state.ticketStatus = 'succeeded';
      }).addCase(fetchTourTicket.rejected, (state, action) => {
        state.error = action.payload;
        state.ticketStatus = 'failed';
      })
      .addCase(fetchTourTicket.pending, (state) => {
        state.ticketStatus = 'loading';
      });
  }
});

export const { selectTour, backToList, setName, toggleExperience, completeBooking, resetBooking } = tourBookingSlice.actions;

export default tourBookingSlice.reducer;