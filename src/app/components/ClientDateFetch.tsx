"use client";

import React, { useEffect, useState } from "react";
import Box from "./Box";

type Todo = {
  id: number;
  todo: string;
};

const ClientDateFetch = () => {
  const [todo, setTodo] = useState<Todo | null>(null);
  useEffect(() => {
    fetch("https://dummyjson.com/todos/random")
      .then((res) => res.json())
      .then(setTodo);
  }, []);

  if (todo === null) return <Box>Client Data Fetch Loading...</Box>;
  return (
    <Box>
      <h2>Client Date Fetch</h2>
      <dl>
        <dt>ID</dt>
        <dd>{todo.id}</dd>
        <dt>Todo</dt>
        <dd>{todo.todo}</dd>
      </dl>
    </Box>
  );
};

export default ClientDateFetch;
