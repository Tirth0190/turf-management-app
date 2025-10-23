import React from "react";
import "../styles/UserProfile.css";

const bookingHistory = [
  {
    date: "25 Oct 2023",
    time: "10:00 AM - 11:00 AM",
    turf: "Green Valley Pitch",
    status: "Completed",
  },
  {
    date: "15 Nov 2023",
    time: "02:00 PM - 03:00 PM",
    turf: "City Arena",
    status: "Completed",
  },
  {
    date: "05 Dec 2023",
    time: "06:00 PM - 07:00 PM",
    turf: "The Grand Stand",
    status: "Upcoming",
  },
];

const UserProfile = () => (
  <div className="profile-main">
    <div className="profile-card">
      <div className="profile-avatar"></div>
      <div className="profile-info">
        <div>
          <strong>Full Name:</strong> John Doe
        </div>
        <div>
          <strong>Email Address:</strong> john.doe@example.com
        </div>
        <div>
          <strong>Phone Number:</strong> +1 234 567 890
        </div>
        <div>
          <strong>Address:</strong> 123 Green Street, Meadowville
        </div>
      </div>
      <button className="btn profile-edit">Edit</button>
    </div>
    <div className="profile-history">
      <h3>Booking History Summary</h3>
      <div className="profile-hist-summary">
        <div>
          Total Bookings: <strong>12</strong>
        </div>
        <div>
          Upcoming Bookings: <strong>2</strong>
        </div>
      </div>
      <table className="profile-hist-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Turf Name</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookingHistory.map((b, i) => (
            <tr key={i}>
              <td>{b.date}</td>
              <td>{b.time}</td>
              <td>{b.turf}</td>
              <td
                className={
                  b.status === "Completed"
                    ? "status-completed"
                    : "status-upcoming"
                }
              >
                {b.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default UserProfile;
