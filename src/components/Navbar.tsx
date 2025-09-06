"use client";

import Link from "next/link";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import Cookies from "js-cookie";

export default function Navbar() {
  const token = Cookies.get("token");

  const handleLogout = () => {
    Cookies.remove("token");
    window.location.href = "/login";
  };

  return (
    <AppBar position="static" className="mb-6" style={{backgroundColor: "black", color: "white"}}>
      <Toolbar style={{flexDirection: "row", justifyContent: "space-between"}} >
        <Typography variant="h6" style={{display: "flex", alignItems: "center", justifyContent: "center"}}>
          <Link href="/blog" style={{textDecoration: "none", color: "white"}}>
            <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  strokeWidth="2"  strokeLinecap="round"  strokeLinejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-alien"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M11 17a2.5 2.5 0 0 0 2 0" /><path d="M12 3c-4.664 0 -7.396 2.331 -7.862 5.595a11.816 11.816 0 0 0 2 8.592a10.777 10.777 0 0 0 3.199 3.064c1.666 1 3.664 1 5.33 0a10.777 10.777 0 0 0 3.199 -3.064a11.89 11.89 0 0 0 2 -8.592c-.466 -3.265 -3.198 -5.595 -7.862 -5.595z" /><path d="M8 11l2 2" /><path d="M16 11l-2 2" /></svg>
          </Link>
        </Typography>
        <div style={{display: "flex", gap: "10px"}}>
          {!token ? (
            <>
              <Link href="/login">
                <Button color="inherit">Login</Button>
              </Link>
              <Link href="/register">
                <Button color="inherit">Register</Button>
              </Link>
            </>
          ) : (
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
}
