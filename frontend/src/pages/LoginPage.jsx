function LoginPage() {
  return (
    <div>
      <h1>FitZone Login</h1>

      <form>
        <div>
          <label>Email:</label>
          <input type="email" placeholder="Enter email" />
        </div>

        <div>
          <label>Password:</label>
          <input type="password" placeholder="Enter password" />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginPage;
