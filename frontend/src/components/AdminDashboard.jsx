import React from "react";
import "../styles/AdminDashboard.css";

const AdminDashboard = () => (
  <div className="admin-dashboard-main dark">
    <div className="admin-dashboard-header">
      <div>
        Today's Bookings
        <br />
        <strong>24</strong>
      </div>
      <div className="pending">
        Pending Approvals
        <br />
        <strong>5</strong>
      </div>
      <div>
        Active Users
        <br />
        <strong>1,200</strong>
      </div>
      <div>
        Turf Utilization
        <br />
        <strong>75%</strong>
      </div>
    </div>
    <div className="recent-bookings">
      <h3>Recent Bookings</h3>
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Turf</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Jane Cooper</td>
            <td>Main Field</td>
            <td>2024-07-28</td>
            <td>10:00 - 11:00 AM</td>
            <td className="green">Confirmed</td>
            <td>Details</td>
          </tr>
          <tr>
            <td>Cody Fisher</td>
            <td>Pitch A</td>
            <td>2024-07-29</td>
            <td>02:00 - 03:00 PM</td>
            <td className="yellow">Pending</td>
            <td>Approve / Details</td>
          </tr>
          <tr>
            <td>Robert Fox</td>
            <td>Training Ground</td>
            <td>2024-07-30</td>
            <td>05:00 - 06:30 PM</td>
            <td className="red">Canceled</td>
            <td>Details</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminDashboard;
