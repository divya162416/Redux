// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { registerUser } from "../features/auth/authSlice";

// const Register = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     contactNumber: "",
//     address: ""
//   });

//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await dispatch(registerUser(formData)).unwrap();
//       navigate("/login");
//     } catch (err) {
//       setError(err.response?.data?.msg || "Registration failed!");
//     }
//   };

//   return (
//     <div className="auth-container">
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="text"
//           name="contactNumber"
//           placeholder="Contact Number"
//           value={formData.contactNumber}
//           onChange={handleChange}
//         />

//         <input
//           type="text"
//           name="address"
//           placeholder="Address"
//           value={formData.address}
//           onChange={handleChange}
//         />

//         {error && <p className="error">{error}</p>}
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// };

// export default Register;

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../features/auth/authSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(registerUser(formData)).unwrap();
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed!");
    }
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
          background: "#ffffff",
          borderRadius: "18px",
          padding: "32px 28px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          color: "#333",
          textAlign: "center",
        }}
      >
        {/* Heading */}
        <h2
          style={{
            marginBottom: "6px",
            fontSize: "26px",
            fontWeight: "600",
            color: "#2d2d2d",
          }}
        >
          Create Account ✨
        </h2>
        <p
          style={{
            fontSize: "14px",
            color: "#777",
            marginBottom: "22px",
          }}
        >
          Register to get started
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "12px 15px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              outline: "none",
              marginBottom: "12px",
              fontSize: "14px",
              background: "#f9fafb",
            }}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "12px 15px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              outline: "none",
              marginBottom: "12px",
              fontSize: "14px",
              background: "#f9fafb",
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "12px 15px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              outline: "none",
              marginBottom: "12px",
              fontSize: "14px",
              background: "#f9fafb",
            }}
          />

          <input
            type="text"
            name="contactNumber"
            placeholder="Contact Number"
            value={formData.contactNumber}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px 15px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              outline: "none",
              marginBottom: "12px",
              fontSize: "14px",
              background: "#f9fafb",
            }}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px 15px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              outline: "none",
              marginBottom: "15px",
              fontSize: "14px",
              background: "#f9fafb",
            }}
          />

          {/* Error */}
          {error && (
            <p
              style={{
                background: "#ffe5e5",
                color: "#d8000c",
                padding: "8px 10px",
                borderRadius: "8px",
                fontSize: "13px",
                marginBottom: "12px",
              }}
            >
              {error}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "30px",
              border: "none",
              background: "linear-gradient(135deg, #89f7fe, #66a6ff)",
              color: "#fff",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "0.3s",
              boxShadow: "0 5px 12px rgba(0,0,0,0.15)",
            }}
            onMouseOver={(e) =>
              (e.target.style.background =
                "linear-gradient(135deg, #66a6ff, #89f7fe)")
            }
            onMouseOut={(e) =>
              (e.target.style.background =
                "linear-gradient(135deg, #89f7fe, #66a6ff)")
            }
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
