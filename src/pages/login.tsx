import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../hooks/auth";
import { showErrorToast, showSuccessToast } from "../utility/toastHelper";

export default function LoginPage() {
  const {setUser}= useAuth()
  const [identifier, setIdentifier] = useState(""); 
  const [password, setPassword] = useState("");
  const [errMsg, setErrorMsg]= useState("")

  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try{
        if(identifier && password){
        const res = await api.get(`/user?name=${identifier}&password=${password}`);
        const user = res.data[0]
        console.log("user", user)
        setUser(user);
        showSuccessToast("Login berhasil!");
        navigate("/")
        } else {
            showErrorToast("Username / password kosong");
        }
    } catch (error: any) {
      const msg = error.response?.data?.message || "Login gagal";
      setErrorMsg(msg)
      showErrorToast(msg);
    }
    }
    


  return (
    <div className="min-h-screen flex items-center justify-center gap-20">
    <div className="fixed inset-0 bg-linear-to-r from-red-600 via-orange-200 to-red-200 -z-10"></div>
      <div className="w-full max-w-md rounded-2xl shadow-xl relative p-10 bg-white/30 backdrop-blur-md border border-white/20">
        <div className="flex flex-col items-center">
            <h1 className=" text-5xl font-bold text-red-600 mb-4 text-center">DataGo</h1>
            <h2 className=" text-2xl text-black text-center mb-3 font-semibold">Login to Data Go</h2>
        </div>
        <form onSubmit={handleLogin} className=" p-6">
          <div className="mb-4">
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="userName *"
              required
              className="w-full px-4 py-2 bg-transparent text-black placeholder:text-gray-500 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
              style={{ borderRadius: "8px 8px 8px 8px" }}
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password *"
              required
              className="w-full px-4 py-2 bg-transparent text-black placeholder:text-gray-500 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
              style={{ borderRadius: "8px 8px 8px 8px" }}
            />
          </div>

          <div className="flex justify-end mb-6">
            <a href="#" className="text-sm text-gray-400 hover:text-green-500">
              Forgot password?
            </a>
          </div>
          {errMsg && <p className="text-red-600">{errMsg}</p>}
          <button
            type="submit"
            className="w-full bg-red-600! hover:bg-red-300! text-white py-2 rounded-full! font-semibold"
          >
            Login
          </button>

          <p className="mt-6 text-center text-sm text-black">
            Don’t have an account yet?{" "}
            <Link to="/register" className="text-red-500 hover:underline">
              Create account
            </Link>
          </p>
        </form>
      </div>
      <div className="w-full hidden md:flex flex-col items-center max-w-md border-l-2 border-orange-300 relative p-17 ">
        <img src="/Logo.png" alt="" className="h-60"/>
        <h1 className=" text-5xl font-bold text-red-600 mb-4 text-center">DataGo</h1>
        <h2 className=" text-2xl font-bold text-black mb-4 text-center">Data Provider Terbaikmu</h2>
      </div>
    </div>
  );
}