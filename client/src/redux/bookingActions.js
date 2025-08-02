import axios from "axios";
import {
    setLoading,
    addBooking,
    setBookingError,
} from "./bookingSlice";

export const bookEvent = ({ eventId, seats }) => async (dispatch, getState) => {
    try {
        dispatch(setLoading(true));

        const { auth } = getState(); // assuming your token is in auth
        const config = {
            headers: {
                Authorization: `Bearer ${auth.user?.token}`,
            },
        };

        const { data } = await axios.post("/api/bookings", { event: eventId, seats }, config);

        dispatch(addBooking(data));

    } catch (error) {
        console.error("Booking failed:", error);
        dispatch(setBookingError(error.response?.data?.message || "Something went wrong"));
        
    } finally {
        dispatch(setLoading(false));
    }
};
