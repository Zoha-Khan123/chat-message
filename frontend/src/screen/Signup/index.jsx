import React from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { useCookies } from "react-cookie";
import { Mail, Lock, User } from "lucide-react";
import { postReq } from "../../api/axios";

const Signup = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [cookies, setCookie] = useCookies(["user"]);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await postReq(`/user/signup`, userData, {
        headers: { "Content-Type": "application/json" },
      });
      console.log("signup", res);
      toast.success(res.message);
      setCookie("user", res.data.token);
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center bg-[url('/background-image-03.jpg')] bg-cover bg-center w-full h-screen bg-yellow gap-4 p-4">
      <form
        onSubmit={handleSignup}
        className="w-full relative md:w-[50%] space-y-4 text-dark-gray bg-white flex flex-col items-center justify-center max-w-[400px] p-12 rounded-xl"
      >
        {/* Stylish CHAT Bubble */}
        <div className=" absolute -top-20 left-1/2 -translate-x-1/2">
          <div className="flex justify-center items-center bg-yellow text-white font-bold text-xl h-[100px] w-[100px] rounded-full">
            CHAT
            {/* Triangle pointer */}
            <div className="absolute right-0 -bottom-1.5 -translate-x-8 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[10px] border-l-transparent border-r-transparent border-t-yellow"></div>
          </div>
        </div>

        <h2 className="text-4xl">Signup</h2>

        <div className="flex items-center rounded-full w-full p-3 gap-4 bg-light-gray hover:ring-2 hover:ring-yellow transition">
          <User className="w-5 h-5" />
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={userData.name}
            onChange={handleChange}
            className="borde-none outline-none"
          />
        </div>

        <div className="flex items-center rounded-full w-full p-3 gap-4 bg-light-gray hover:ring-2 hover:ring-yellow transition">
          <Mail className="w-5 h-5" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={userData.email}
            onChange={handleChange}
            className="borde-none outline-none"
          />
        </div>
        <div className="flex items-center rounded-full w-full p-3 gap-4 bg-light-gray hover:ring-2 hover:ring-yellow transition">
          <Lock className="w-5 h-5" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={userData.password}
            onChange={handleChange}
            className="borde-none outline-none"
          />
        </div>

        <button className="bg-yellow hover:scale-105 cursor-pointer transition-transform duration-300 rounded-full w-full text-center text-white p-3">
          Signup
        </button>

        <p className="text-[12px] sm:text-sm">
          Already have an account{" "}
          <Link
            to="/login"
            className="underline text-yellow hover:text-dark-gray"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
