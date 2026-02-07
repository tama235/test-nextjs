import { refreshTodo } from "@/actions/refresh-todo";
import ActionWithActionState from "@/app/components/ActionWithActionState";
import ActionWithClient from "@/app/components/ActionWithClient";
import ActionWithServer from "@/app/components/ActionWithServer";
import Box from "@/app/components/Box";
import { ERROR_MESSAGES } from "@/constants";
import React from "react";

type PropsType = {
  searchParams: Promise<{
    errors: keyof typeof ERROR_MESSAGES | (keyof typeof ERROR_MESSAGES)[];
  }>;
};

const callServerActionPage = ({ searchParams }: PropsType) => {
  return (
    <Box>
      <h1>Call Server Action Page</h1>
      <ActionWithServer searchParams={searchParams} />
      <ActionWithClient />
      <ActionWithActionState />
      <form action={refreshTodo}>
        <button type="submit">Refresh Todo</button>
      </form>
    </Box>
  );
};

export default callServerActionPage;
