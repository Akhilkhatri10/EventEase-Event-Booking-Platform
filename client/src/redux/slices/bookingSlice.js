import { createSlice } from "@reduxjs/toolkit";

const bookingSlice = createSlice({
    name: "bookings",
    initialState: {
        loading: false,
        bookings: [], // All user bookings
        error: null,
    },
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        
        setBookings: (state, action) => {
            state.bookings = action.payload;
        },
        
        addBooking: (state, action) => {
            state.bookings.push(action.payload);
        },
        
        cancelBooking: (state, action) => {
            state.bookings = state.bookings.filter(
                (booking) => booking._id !== action.payload
            );
        },
        
        setBookingError: (state, action) => {
            state.error = action.payload;
        },
        
        bookEvent: (state, action) => {
            state.loading = true;
        },
        
        bookEventSuccess: (state, action) => {
            state.loading = false;
        },
        
        bookEventFailure: (state) => {
            state.loading = false;
        }

    },
});

export const {
    setLoading,
    setBookings,
    addBooking,
    cancelBooking,
    setBookingError,
} = bookingSlice.actions;

export default bookingSlice.reducer;
