import "../styles/Register.scss";
import FormComponent from "../components/FormComponent";
import "../../shared/styles/button.scss";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { useNavigate } from "react-router";
import {Link} from 'react-router';
import Navbar from '../../shared/components/Navbar';

const Register = () => {
  const { handleRegister } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    await handleRegister({
      username,
      email,
      password,
    });

    navigate("/app");
  }

  return (
    <div>
      <Navbar />
      <main className="register-page">
        <div className="form-container">
          <h1>Register</h1>

          <form onSubmit={handleSubmit}>
            <FormComponent
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              name="username"
              placeholder="Enter your username"
            />

            <FormComponent
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              name="email"
              placeholder="Enter your email"
            />

            <FormComponent
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              name="password"
              placeholder="Enter your password"
            />

            <button type="submit">Register</button>

            <p className="auth-switch">
                Already have an account? <Link  style={{color:"red"}} to="/login">Login</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Register;