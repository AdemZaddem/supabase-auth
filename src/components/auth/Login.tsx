import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../lib/login";
import { useAuthStore } from "../../store/authStore";

const Login = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const { data, error } = await login(email, password);
    if (error) setError(error.message);
    else {
      setError(null);
      setPassword("");
      setEmail("");
      
      navigate("/tasks");
    }
    setIsLoading(false);
  };

  return (
    <div className="mt-30 max-w-[1200px] mx-auto flex flex-col gap-10">
      <div className="relative flex flex-col gap-3 w-fit">
        <h1 className="text-6xl">Login</h1>
        <div className="w-full h-0.5 bg-blue-400" />
      </div>
      <form onSubmit={handleSubmit} className="border border-gray-300 rounded-[12px] p-4 flex">
        <div className="w-1/2 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="email">Email: </label>
            <input
              type="email"
              className="px-3 py-2 border rounded-[999px] border-gray-300"
              placeholder="exemple@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="password">Password: </label>
            <input
              type="password"
              className="px-3 py-2 border rounded-[999px] border-gray-300"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <div className="flex gap-4">
            <button
              className="bg-blue-400 text-white rounded-[999px] px-4 cursor-pointer transition hover:bg-blue-400/90"
              type="submit"
              disabled={isLoading}
            >
              {isLoading?'Login in...':'Login'}
            </button>
            <Link
              to={"/signup"}
              type="submit"
              className="underline text-gray-500 hover:text-black transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
