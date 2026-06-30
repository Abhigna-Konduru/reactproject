import { useRef, useState } from "react";
import "../styles/Account.css";

function Account() {
  const [profileImage, setProfileImage] = useState(
    "https://i.pravatar.cc/100?img=5"
  );

  const fileInputRef = useRef(null);

  const changeImage = (e) => {
    if (e.target.files[0]) {
      setProfileImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <div className="container">
      <div className="mobile-screen">

        <div className="account-header">
          <h2>Account Settings</h2>
        </div>

        <div className="profile-card">

          <div className="profile-image">
            <img src={profileImage} alt="Profile" />

            <button
              className="camera-btn"
              onClick={() => fileInputRef.current.click()}
            >
              📷
            </button>

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={changeImage}
              hidden
            />
          </div>

          <div className="profile-info">
            <h3>Marry Doe</h3>
            <p>Marry@gmail.com</p>
          </div>

        </div>

        <div className="description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam
        </div>

      </div>
    </div>
  );
}

export default Account;