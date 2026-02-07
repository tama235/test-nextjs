import Box from "@/app/components/Box";
import ClientBoundary from "@/app/components/ClientBoundary";
import StaticServerDateFetch from "@/app/components/StaticServerDateFetch";
import React from "react";

const CompositionPatternPage = () => {
  return (
    <Box>
      <h1>Composition Pattern Page</h1>
      <ClientBoundary>
        <StaticServerDateFetch />
      </ClientBoundary>
    </Box>
  );
};

export default CompositionPatternPage;
