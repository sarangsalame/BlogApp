"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { Button, TextField, Container, Typography, Link } from "@mui/material";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Login failed");
      return res.json();
    },
    onSuccess: (data) => {
      Cookies.set("token", data.token);
      toast.success("Login successful!");
      window.location.href = "/blog";
    },
    onError: () => toast.error("Invalid credentials"),
  });

  return (
    <Container style={{display: "flex", alignItems: "center", justifyContent: "center", height: "100vh"}}>
      <div className=" flex flex-col items-center justify-center space-y-4 w-full max-w-md">
      <Typography variant="h4"  style={{fontWeight: "bold", marginBottom: "10px"}}>Hello, Welcome Back</Typography>
      <Typography  style={{fontWeight: "light", marginBottom: "10px", color: "gray"}}>Welcome back! Please enter your details.</Typography>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if(email === "" || password === "") {
            toast.error("Please fill in all fields");
            return;
          }
          mutation.mutate();
        }}
        className="flex flex-col space-y-4 w-full "
      >
        <TextField
          label="Email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="new-email"
          style={{marginBottom: "30px", borderRadius: "10px", height: "40px"}}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          style={{marginBottom: "30px", borderRadius: "10px", height: "40px"}}
        />
        <Button type="submit" variant="contained" fullWidth disabled={mutation.isPending} style={{height: "50px", backgroundColor: 'black', color: 'white', borderRadius: "5px", marginBottom: "20px"}}>
          {mutation.isPending ? "Logging in..." : "Login"}
        </Button>

        <Typography style={{fontWeight: "light", marginBottom: "20px", color: "gray", textAlign: "center"}}>Don&apos;t have an account? <Link href="/register">Register</Link></Typography>
      </form>
      </div>
    </Container>
  );
}
