import { createSlice } from "@reduxjs/toolkit";

const eventSlice = createSlice({
    name: "events",
    initialState: {
        events: [],
        loading: false,
        error: null,
        filters: {
            category: "",
            location: "",
            dateRange: {
                from: null,
                to: null,
            },
        },
    },
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setEvents: (state, action) => {
            state.events = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
        addEvent: (state, action) => {
            state.events.push(action.payload);
        },
        updateEvent: (state, action) => {
            const index = state.events.findIndex((e) => e._id === action.payload._id);
            if (index !== -1) {
                state.events[index] = action.payload;
            }
        },
        deleteEvent: (state, action) => {
            state.events = state.events.filter((e) => e._id !== action.payload);
        },
        setFilters: (state, action) => {
            state.filters = action.payload;
        },
    },
});

export const {
    setLoading,
    setEvents,
    setError,
    addEvent,
    updateEvent,
    deleteEvent,
    setFilters,
} = eventSlice.actions;

export default eventSlice.reducer;
