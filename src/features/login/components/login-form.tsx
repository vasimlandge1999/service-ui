"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { User, Key } from "lucide-react";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Dummy validation
    if (username === "admin" && password === "admin") {
      localStorage.setItem("loggedIn", "true");
      router.push("/dashboard");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <Card className="p-10 w-full max-w-md shadow-2xl rounded-xl border border-gray-200">
        <h1 className="text-3xl font-bold mb-8 text-center text-blue-700">
          Login
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Username */}
          <div className="flex items-center gap-3 border rounded-lg px-4 py-2 hover:border-blue-500 focus-within:border-blue-500 transition">
            <User size={20} className="text-gray-400" />
            <Input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border-none focus:ring-0 focus:border-none bg-transparent text-gray-800"
            />
          </div>

          {/* Password */}
          <div className="flex items-center gap-3 border rounded-lg px-4 py-2 hover:border-blue-500 focus-within:border-blue-500 transition">
            <Key size={20} className="text-gray-400" />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-none focus:ring-0 focus:border-none bg-transparent text-gray-800"
            />
          </div>

          {/* Error */}
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {/* Login Button */}
          <Button
            type="submit"
            variant="default"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Login
          </Button>
        </form>

        {/* Optional Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Forgot password? <span className="text-blue-600 hover:underline cursor-pointer">Reset here</span>
        </p>
      </Card>
    </div>
  );
};

export default LoginForm;
