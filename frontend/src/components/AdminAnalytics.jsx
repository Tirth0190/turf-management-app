import React from "react";
import "../styles/AdminAnalytics.css";

const AdminAnalytics = () => (
  <div className="admin-analytics-main">
    <h2>Analytics Overview</h2>
    <div className="admin-analytics-header">
      <div>
        Total Revenue
        <br />
        <strong>$12,450</strong>
      </div>
      <div>
        Total Bookings
        <br />
        <strong>860</strong>
      </div>
      <div>
        Avg. Booking Duration
        <br />
        <strong>1.5 Hours</strong>
      </div>
      <div>
        Active Users
        <br />
        <strong>250</strong>
      </div>
    </div>
    <div className="admin-analytics-charts">
      <div className="admin-analytics-trendchart">
        [Revenue Trend Graph Placeholder]
      </div>
      <div className="admin-analytics-bookingbars">[Booking Bar Graph]</div>
    </div>
    <div className="admin-recent-bookings">
      <h3>Recent Bookings</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Turf</th>
            <th>Date</th>
            <th>Time</th>
            <th>Revenue</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>BK-00123</td>
            <td>John Doe</td>
            <td>Alpha Turf</td>
            <td>2023-10-27</td>
            <td>18:00 - 19:00</td>
            <td>$50.00</td>
          </tr>
          <tr>
            <td>BK-00122</td>
            <td>Jane Smith</td>
            <td>Beta Field</td>
            <td>2023-10-26</td>
            <td>10:00 - 11:30</td>
            <td>$75.00</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminAnalytics;
