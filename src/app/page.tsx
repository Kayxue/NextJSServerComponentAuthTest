"use client";
import { useState } from "react";
import { useUser } from "@/components/UserProvider";

export default function Home() {
  const user = useUser();
  const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

  async function login() {
		const response = await fetch("/api/user/login", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ email, password }),
			credentials: "include",
		});
		const data = await response.json();
		console.log(data);
	}

  console.log(user)
  
  return (
    <>
			<p>{user && JSON.stringify(user)}</p>
			<input
				type="text"
				placeholder="email"
				onChange={(e) => setEmail(e.target.value)}
				value={email}
			/>
			<input
				type="password"
				placeholder="password"
				onChange={(e) => setPassword(e.target.value)}
				value={password}
			/>
			<button onClick={() => login()}>Login</button>
		</>
  );
}
