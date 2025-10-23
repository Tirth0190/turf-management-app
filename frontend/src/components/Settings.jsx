import React, { useState } from "react";
import "../styles/Settings.css";

const Settings = () => {
  const [profilePublic, setProfilePublic] = useState(true);
  return (
    <div className="settings-main">
      <div className="settings-cards">
        <div>
          <h3>Notifications</h3>
          <div>
            <span>Email Notifications</span>
            <input type="checkbox" defaultChecked />
          </div>
          <div>
            <span>Push Notifications</span>
            <input type="checkbox" />
          </div>
          <div>
            <span>Notification Frequency</span>
            <select>
              <option>Daily</option>
              <option>Weekly</option>
            </select>
          </div>
        </div>
        <div>
          <h3>Privacy</h3>
          <div>
            <span>Profile Visibility</span>
            <input
              type="radio"
              checked={profilePublic}
              onChange={() => setProfilePublic(true)}
            />{" "}
            Public
            <input
              type="radio"
              checked={!profilePublic}
              onChange={() => setProfilePublic(false)}
            />{" "}
            Private
          </div>
          <div>
            <span>Data Sharing</span>
            <input type="checkbox" defaultChecked />
          </div>
        </div>
        <div>
          <h3>Account</h3>
          <div>
            <span>Username:</span>
            <input value="john.doe" readOnly />
          </div>
          <div>
            <span>Email Address:</span>
            <input value="john.doe@example.com" readOnly />
          </div>
          <div>
            <button>Change Password</button>
          </div>
          <div>
            <span>Linked Accounts:</span>
            Google <button>Disconnect</button> | Apple <button>Connect</button>
          </div>
        </div>
        <button className="btn save-settings">Save Changes</button>
      </div>
    </div>
  );
};

export default Settings;
