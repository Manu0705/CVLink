import Button from "../components/Button";

export default function Login() {
  return (
    <div className="container">
      <div className="card auth-card">
        <h1>Login / Signup</h1>
        <p>Access your optimized resumes and LinkedIn enhancements</p>

        <input
          type="email"
          placeholder="Email"
          className="input"
        />

        <input
          type="password"
          placeholder="Password"
          className="input"
        />

        <div className="auth-actions">
          <Button>Login</Button>
          <Button variant="outline">Create Account</Button>
        </div>
      </div>
    </div>
  );
}
