// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { loginUser } from "../features/auth/authSlice";

// const Login = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await dispatch(loginUser(formData)).unwrap();
//       navigate("/dashboard");
//     } catch (err) {
//       console.error("Login API full error:", err);
//       console.error("Response data:", err.response);
//       setError(
//         err.response?.data?.msg ||
//         JSON.stringify(err.response?.data) ||
//         err.message ||
//         "Login failed!"
//       );
//     }


//   };

//   return (
//     <div className="auth-container">
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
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

//         {error && <p className="error">{error}</p>}
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../features/auth/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(loginUser(formData)).unwrap();
      navigate("/dashboard");
    } catch (err) {
      console.error("Login API full error:", err);
      console.error("Response data:", err.response);
      setError(
        err.response?.data?.msg ||
          JSON.stringify(err.response?.data) ||
          err.message ||
          "Login failed!"
      );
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
          maxWidth: "380px",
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
          Welcome Back 👋
        </h2>
        <p
          style={{
            fontSize: "14px",
            color: "#777",
            marginBottom: "25px",
          }}
        >
          Login to your account
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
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

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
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
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
