const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function Login() {
  const loginWithGitHub = () => {
    window.location.href = `${API_BASE_URL}/auth/github`;
  };

  return (
    <div className="card login-card">
      <h1>Welcome to Insighta Labs+</h1>
      <p>Secure profile intelligence for analysts and internal teams.</p>
      <button onClick={loginWithGitHub}>Continue with GitHub</button>
    </div>
  );
}