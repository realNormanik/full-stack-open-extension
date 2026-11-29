import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useUserStore from "../stores/userStore";
import useNotificationStore from "../stores/notificationStore";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const login = useUserStore((state) => state.login);
  const setNotification = useNotificationStore((state) => state.setNotification);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login({ username, password });
      navigate("/");
    } catch (error) {
      setNotification(error.message, "error");
    };
  };

  return (
    <form onSubmit={handleSubmit} className="panel form-stack w-full">
      <h2>log in to application</h2>
      <div className="form-group">
        <label htmlFor="login-username" className="form-label">
          username
        </label>
        <input
          id="login-username"
          className="form-input"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="login-password" className="form-label">
          password
        </label>
        <input
          id="login-password"
          className="form-input"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">
        login
      </button>
    </form>
  );
};

export default LoginForm;
