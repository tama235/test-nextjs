import React from "react";
import Box from "../../components/Box";
// import StaticServerDateFetch from "../../components/StaticServerDateFetch";
import ClientDateFetch from "../../components/ClientDateFetch";
import DynamicServerDateFetch from "@/app/components/DynamicServerDataFetch";

const DateFetchpage = () => {
  return (
    <Box>
      <h1>Data Fetch Page</h1>
      {/* <StaticServerDateFetch /> */}
      <DynamicServerDateFetch />
      <ClientDateFetch />
    </Box>
  );
};

export default DateFetchpage;
