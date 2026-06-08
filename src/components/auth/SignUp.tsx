import { useState } from "react";
import { Link } from "react-router-dom";
import { signUp } from "../../lib/signUp";
const SignUp = () => {
  const [username, setUsername] = useState<string>("");
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false)


  const handleSubmit = async(e:React.FormEvent<HTMLFormElement>) =>{
    e.preventDefault()
    setLoading(true)
    const {data,error} = await signUp(username,phone,email,password)
    if(error)setError(error.message)
    else{
      setError(null)
      setSuccess(true)
      setUsername('')
      setPhone('')
      setEmail('')
      setPassword('')
    }
    setLoading(false)
  }
  if (success) return (
  <div className="mt-30 max-w-[1200px] mx-auto">
    <h1 className="text-4xl">Check your email</h1>
    <p className="text-gray-500 mt-4">We sent a confirmation link to <strong>{email}</strong>. Click it to activate your account.</p>
  </div>
)
  return (
    <div className="mt-30 max-w-[1200px] mx-auto flex flex-col gap-10">
      <div className="relative flex flex-col gap-3 w-fit">
        <h1 className="text-6xl">Sign Up</h1>
        <div className="w-full h-0.5 bg-blue-400" />
      </div>
      <form onSubmit={handleSubmit} className="border border-gray-300 rounded-[12px] p-4 flex flex-col gap-6">
        <div className="w-1/2 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="username">Username: </label>
            <input
              type="text"
              className="px-3 py-2 border rounded-[999px] border-gray-300"
              placeholder="Adem Zaddem"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="phone">Phone: </label>
            <input
              maxLength={8}
              type="tel"
              className="px-3 py-2 border rounded-[999px] border-gray-300"
              placeholder="216+"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onKeyDown={(e) => {
                if (
                  !/[0-9+]/.test(e.key) &&
                  e.key !== "Backspace" &&
                  e.key !== "Delete"
                ) {
                  e.preventDefault();
                }
              }}
            />
          </div>
        </div>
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
        </div>
        {error && <p className="text-red-500">{error}</p>}
        <div className="flex gap-4">
          <button
            className="bg-blue-400 text-white rounded-[999px] px-4 cursor-pointer transition hover:bg-blue-400/90"
            type="submit"
          >
            Sign Up
          </button>
          <Link
            to={"/login"}
            type="submit"
            className="underline text-gray-500 hover:text-black transition"
          >
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
