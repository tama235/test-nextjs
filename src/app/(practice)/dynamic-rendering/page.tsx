import React from "react";
import Box from "../../components/Box";
import DynamicServerComponent from "@/app/components/DynamicServerComponent";
import StaticServerComponent from "@/app/components/StaticClientComponent";
import Link from "next/link";

const DynamicRenderingPage = () => {
  return (
    <Box>
      <h1>DynamicRenderingPage</h1>
      <DynamicServerComponent text="Dynamic Server ComponentへのProps" />
      <StaticServerComponent text="Static Client ComponentへのProps" />
      <Link href="/static-rendering">Go to Static Rendering</Link>
    </Box>
  );
};

export default DynamicRenderingPage;
