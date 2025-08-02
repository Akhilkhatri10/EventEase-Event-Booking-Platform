import Event from '../models/Event.js';
import { generateEventId } from '../utils/generateEventId.js';

export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.status(200).json(events);

  } catch (error) {
    console.error("Error fetching all events:", error.message);
    res.status(500).json({ message: "Failed to retrieve events" });
  }
};




export const createEvent = async (req, res) => {
  try {
    const { title, description, category, location, date, capacity } = req.body;
    const eventId = generateEventId(date);

    const event = await Event.create({
      title,
      description,
      category,
      location,
      date,
      capacity,
      attendees: [],
      eventId,
    });

    res.status(201).json(event);
  } catch (error) {
    console.error("Error creating event:", error.message);
    res.status(500).json({ message: "Failed to create event" });
  }
};





export const updateEvent = async (req, res) => {
  try {
    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    console.error("Error updating event:", error.message);
    res.status(500).json({ message: "Failed to update event" });
  }
};





export const deleteEvent = async (req, res) => {
  try {
    const deleted = await Event.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(204).end();
  } catch (error) {
    console.error("Error deleting event:", error.message);
    res.status(500).json({ message: "Failed to delete event" });
  }
};





export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("attendees", "name email");

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.status(200).json(event);

  } catch (error) {
    console.error('Error fetching event by ID:', error.message);

    // Check for invalid ObjectId format (like /event/123)
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid Event ID format" });
    }

    res.status(500).json({ message: 'Server Error' });
  }
};
