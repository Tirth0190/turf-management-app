import React from "react";
import "../styles/UserAnalytics.css";

// Simulated Chart Component
const SpendingTrendChart = () => (
  <div className="chart-box">
    <div className="chart-mock">[Spending Trend Chart Here]</div>
  </div>
);

const UserAnalytics = () => (
  <div className="analytics-main dark">
    <h2>Booking Analytics</h2>
    <div className="analytics-header">
      <div>
        Total Spend
        <br />
        <strong>$1,250</strong>
      </div>
      <div>
        Total Bookings
        <br />
        <strong>25</strong>
      </div>
      <div>
        Favorite Turf
        <br />
        <strong>Greenfield Arena</strong>
      </div>
    </div>
    <SpendingTrendChart />
    <div className="analytics-popularity">
      <h3>Turf Popularity</h3>
      <div className="donut-chart-mock">
        [Donut Chart: Greenfield/City Park/Hilltop]
      </div>
    </div>
    <div className="analytics-recent">
      <h3>Recent Bookings</h3>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Turf</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Oct 28, 2023</td>
            <td>18:00 - 19:00</td>
            <td>Greenfield Arena</td>
            <td>$50.00</td>
          </tr>
          <tr>
            <td>Oct 25, 2023</td>
            <td>20:00 - 21:00</td>
            <td>City Park Fields</td>
            <td>$45.00</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default UserAnalytics;
