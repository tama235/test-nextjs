import Box from "@/app/components/Box";
import DelayServerDateFetch from "@/app/components/DelayServerDateFetch";
import React from "react";

const StreamingSsrPage = () => {
  //throw new Error("Streaming SSR Page Error");
  return (
    <Box>
      <h1>Streaming SSR Page</h1>
      {/* <Suspense fallback={<div>Loading...</div>}> */}
      <DelayServerDateFetch />
      {/* </Suspense> */}
    </Box>
  );
};

export default StreamingSsrPage;
