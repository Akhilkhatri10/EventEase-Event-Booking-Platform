export const bookingLogger = (req, res, next) => {
    if (req.method === 'POST' && req.path.includes('/bookings')) {
        const timestamp = new Date().toISOString();
        const userId = req.user?.id || 'Anonymous';
        console.log(`[Booking Log] ${req.method} ${req.path} | User: ${userId} | Time: ${timestamp}`);
    }
    next();
};
