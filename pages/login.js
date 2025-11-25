import "../styles/login.css";

export default function Login() {
  return (
    <div className="container">
      <h1 className="titulo">JaveTinder</h1>

      <form className="form">
        <input type="text" placeholder="Username" required />
        <input type="password" placeholder="Password" required />

        <button type="submit" className="btn">LOG-IN</button>

        <p className="register-text">
          Don't have an account? Click here to{" "}
          <a href="/register">Register</a>
        </p>
      </form>

      <p className="footer">By Juan Manuel & Isabella</p>
    </div>
  );
}
