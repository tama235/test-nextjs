import { login } from "@/actions/login";
import Box from "@/app/components/Box";
import React from "react";

const LoginPage = () => {
  return (
    <Box>
      <h1>Login Page</h1>
      <form action={login}>
        <button type="submit">Login</button>
      </form>
    </Box>
  );
};

export default LoginPage;
