const UserCard = ({ userinfo }) => {
  const fullName = `${userinfo.name?.title || ""} ${userinfo.name?.first || ""} ${
    userinfo.name?.last || ""
  }`.trim();

  const city = userinfo.location?.city || "Unknown city";
  const country = userinfo.location?.country || "Unknown country";

  return (
    <article className="user-card">
      <div className="card-top">
        <img
          className="profile-image"
          src={userinfo.picture?.large}
          alt={fullName || "User profile"}
        />
        <span className="user-badge">{userinfo.nat || "NA"}</span>
      </div>

      <div className="card-body">
        <h2>{fullName || "Unknown User"}</h2>
        <p className="user-email">{userinfo.email || "No email available"}</p>

        <div className="info-list">
          <div>
            <span>Age</span>
            <strong>{userinfo.dob?.age || "N/A"}</strong>
          </div>
          <div>
            <span>Gender</span>
            <strong>{userinfo.gender || "N/A"}</strong>
          </div>
          <div>
            <span>Location</span>
            <strong>
              {city}, {country}
            </strong>
          </div>
          <div>
            <span>Phone</span>
            <strong>{userinfo.phone || "N/A"}</strong>
          </div>
        </div>
      </div>
    </article>
  );
};

export default UserCard;
