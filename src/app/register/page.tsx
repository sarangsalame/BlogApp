"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Container, Typography, TextField, Button, Link } from "@mui/material";
import Cookies from "js-cookie";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Registration failed");
      return res.json();
    },
    onSuccess: () => {
      toast.success("Registration successful! Please login.");
      window.location.href = "/login";
    },
    onError: () => toast.error("Registration failed"),
  });

  const registerMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) throw new Error("Registration failed");
      return res.json();
    },
    onSuccess: (data) => {
      Cookies.set("token", data.token);
      toast.success("Registration successful!");
      window.location.href = "/blog";
    },
    onError: () => toast.error("Registration failed"),
  });


  return (
    <Container style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>
      <div className=" flex flex-col items-center justify-center space-y-4 w-full max-w-md">
        <Typography variant="h4" style={{ fontWeight: "bold", marginBottom: "10px" }}>
          Register
        </Typography>
        <Typography style={{ fontWeight: "light", marginBottom: "20px", color: "gray" }}>Welcome! Please enter your details.</Typography>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email === "" || password === "") {
              toast.error("Please fill in all fields");
              return;
            }
            registerMutation.mutate();
          }}
          className="flex flex-col gap-4 w-full"
        >
          <TextField
            label="Name"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="new-name"
            style={{ marginBottom: "30px", borderRadius: "10px", height: "40px" }}
          />
          <TextField
            label="Email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="new-email"
            style={{ marginBottom: "30px", borderRadius: "10px", height: "40px" }}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            style={{ marginBottom: "30px", borderRadius: "10px", height: "40px" }}
          />
          <Button type="submit" variant="contained" fullWidth disabled={mutation.isPending} style={{ height: "50px", backgroundColor: 'black', color: 'white', borderRadius: "5px", marginBottom: "20px" }}>
            {mutation.isPending ? "Registering..." : "Register"}
          </Button>
          <Typography style={{ fontWeight: "light", marginBottom: "20px", color: "gray", textAlign: "center" }}>Already have an account? <Link href="/login">Login</Link></Typography>
        </form>
      </div>
    </Container>
  );
}
