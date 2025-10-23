import React, { useState, useEffect } from "react";
import "../styles/TurfBooking.css";

const TurfBooking = () => {
  const [selectedDate] = useState(new Date(2024, 6, 5));
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  useEffect(() => {
    // Replace this with API call (fetch available slots)
    setSlots([
      { id: 1, time: "09:00 AM - 10:00 AM", status: "Available", price: 50 },
      { id: 2, time: "10:00 AM - 11:00 AM", status: "Available", price: 50 },
      { id: 3, time: "11:00 AM - 12:00 PM", status: "Booked", price: 50 },
    ]);
    setSelectedSlot(1);
  }, [selectedDate]);
  const handleBook = () => {
    alert("Booking confirmation (API logic here)");
  };
  return (
    <div className="booking-main">
      <h2>Book a Turf Slot</h2>
      <div className="booking-schedule">
        <div className="calendar">
          {/* Replace with a react-calendar for dynamic calendar later */}
          <div className="calendar-month">July 2024</div>
          <div className="calendar-days">
            {[...Array(31)].map((_, i) => (
              <span key={i} className={i === 4 ? "calendar-selected" : ""}>
                {i + 1}
              </span>
            ))}
          </div>
        </div>
        <div className="slots-list">
          <div>
            {slots.map((slot) => (
              <div
                key={slot.id}
                className={`slot-row ${
                  selectedSlot === slot.id ? "slot-selected" : ""
                } ${slot.status === "Booked" ? "slot-booked" : ""}`}
                onClick={() =>
                  slot.status !== "Booked" && setSelectedSlot(slot.id)
                }
              >
                <span>{slot.time}</span>
                <span>{slot.status}</span>
                <span>${slot.price}</span>
              </div>
            ))}
          </div>
          <div className="selected-info">
            {selectedSlot && (
              <>
                Selected Slot: {slots.find((s) => s.id === selectedSlot)?.time}
              </>
            )}
          </div>
          <button className="btn" disabled={!selectedSlot} onClick={handleBook}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default TurfBooking;
