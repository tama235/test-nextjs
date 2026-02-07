import Box from "@/app/components/Box";
import DynamicServerDateFetch from "@/app/components/DynamicServerDataFetch";
import RequestMemoization from "@/app/components/RequestMemoization";
import React from "react";

const RequestMemoizationPage = () => {
  return (
    <Box>
      <h1>Request Memoization Page</h1>
      <DynamicServerDateFetch />
      <RequestMemoization />
    </Box>
  );
};

export default RequestMemoizationPage;
