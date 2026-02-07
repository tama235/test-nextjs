"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export const refreshTodo = () => {
  revalidateTag("todo");
  redirect("/data-cache-1");
};
