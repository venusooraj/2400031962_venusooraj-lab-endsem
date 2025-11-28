import React, { useCallback, useState } from "react";
import EventCard from "./EventCard";

const EventList = () => {
  const [bookedEvents, setBookedEvents] = useState([]);

  // Memoized function → prevents recreation on every render
  const handleBookEvent = useCallback((eventId) => {
    console.log("Booking event:", eventId);
    setBookedEvents((prev) => [...prev, eventId]);
  }, []);

  const events = [
    { id: 1, name: "Tech Summit 2025" },
    { id: 2, name: "AI & ML Expo" },
    { id: 3, name: "Startup Conclave" }
  ];

  console.log("Parent Re-rendered");

  return (
    <div style={{ padding: 20 }}>
      <h2>Available Events</h2>

      {events.map((ev) => (
        <EventCard key={ev.id} event={ev} onBook={handleBookEvent} />
      ))}

      <h3 style={{ marginTop: "20px" }}>
        Booked Events: {bookedEvents.length ? bookedEvents.join(", ") : "None"}
      </h3>
    </div>
  );
};

export default EventList;
