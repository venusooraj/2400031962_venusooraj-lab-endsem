import React from "react";

// React.memo prevents unnecessary re-renders
const EventCard = React.memo(({ event, onBook }) => {
  console.log("Rendering Child:", event.name);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "5px",
      }}
    >
      <h3>{event.name}</h3>
      <button onClick={() => onBook(event.id)}>Book Event</button>
    </div>
  );
});

export default EventCard;
