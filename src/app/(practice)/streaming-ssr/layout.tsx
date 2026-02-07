import Box from "@/app/components/Box";
import React, { ReactNode } from "react";

type PropsType = {
  children: ReactNode;
};

const StreamingSsrLayout = ({ children }: PropsType) => {
  return (
    <Box>
      <span>Streaming SSR Layout</span>
      {children}
    </Box>
  );
};

export default StreamingSsrLayout;
