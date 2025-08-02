import dayjs from 'dayjs';

export function getEventStatus(date) {
    const today = dayjs();
    const eventDate = dayjs(date);
    if (eventDate.isSame(today, 'day')) return 'Ongoing';
    if (eventDate.isBefore(today)) return 'Completed';
    return 'Upcoming';
}