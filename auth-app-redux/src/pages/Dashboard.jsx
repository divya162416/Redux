// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { logout, getUserInfo } from "../features/auth/authSlice";

// const Dashboard = () => {
//   const dispatch = useDispatch();
//   const { user, token } = useSelector((state) => state.auth);

//   useEffect(() => {
//     if (token && !user) {
//       dispatch(getUserInfo());
//     }
//   }, [token, user, dispatch]);

//   const handleLogout = () => {
//     dispatch(logout());
//   };

//   return (
//     <div className="dashboard">
//       <h1>Welcome {user?.name || "User"}!</h1>
//       <p>Email: {user?.email}</p>
//       <p>Contact: {user?.contactNumber}</p>
//       <p>Address: {user?.address}</p>

//       <button onClick={handleLogout}>Logout</button>
//     </div>
//   );
// };

// export default Dashboard;


import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout, getUserInfo } from "../features/auth/authSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(getUserInfo());
    }
  }, [token, user, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fdfbfb, #ebedee)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(10px)",
          borderRadius: "18px",
          padding: "32px 28px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          color: "#333",
          textAlign: "center",
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: "90px",
            height: "90px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #89f7fe, #66a6ff)",
            margin: "0 auto 15px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "34px",
            fontWeight: "bold",
            color: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          }}
        >
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>

        <h1
          style={{
            marginBottom: "5px",
            fontSize: "24px",
            fontWeight: "600",
            color: "#2d2d2d",
          }}
        >
          Welcome, {user?.name || "User"} 👋
        </h1>

        <p
          style={{
            fontSize: "14px",
            color: "#666",
            marginBottom: "25px",
          }}
        >
          Here is your profile information
        </p>

        {/* Info Cards */}
        <div
          style={{
            background: "#f7f9fc",
            padding: "12px 15px",
            borderRadius: "12px",
            marginBottom: "12px",
            textAlign: "left",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <strong>Email:</strong>
          <div style={{ fontSize: "14px", color: "#555" }}>
            {user?.email || "-"}
          </div>
        </div>

        <div
          style={{
            background: "#f7f9fc",
            padding: "12px 15px",
            borderRadius: "12px",
            marginBottom: "12px",
            textAlign: "left",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <strong>Contact:</strong>
          <div style={{ fontSize: "14px", color: "#555" }}>
            {user?.contactNumber || "-"}
          </div>
        </div>

        <div
          style={{
            background: "#f7f9fc",
            padding: "12px 15px",
            borderRadius: "12px",
            marginBottom: "20px",
            textAlign: "left",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <strong>Address:</strong>
          <div style={{ fontSize: "14px", color: "#555" }}>
            {user?.address || "-"}
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "30px",
            border: "none",
            background: "linear-gradient(135deg, #6a11cb, #2575fc)",
            color: "#fff",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 5px 12px rgba(0,0,0,0.2)",
          }}
          onMouseOver={(e) =>
            (e.target.style.background =
              "linear-gradient(135deg, #2575fc, #6a11cb)")
          }
          onMouseOut={(e) =>
            (e.target.style.background =
              "linear-gradient(135deg, #6a11cb, #2575fc)")
          }
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
