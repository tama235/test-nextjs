import React from "react";
import Box from "../../components/Box";

import StaticServerComponent from "@/app/components/StaticServerComponent";
import Link from "next/link";
import StaticClientComponent from "@/app/components/StaticClientComponent";
import Image from "next/image";
import { cookies } from "next/headers";
import { logout } from "@/actions/logout";
import { notFound } from "next/navigation";

const StaticRenderingPage = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value ?? "なし";

  if (token !== "abc") notFound;

  return (
    <Box>
      <h1>Static Rendering Page</h1>
      <p>{token}</p>
      <StaticServerComponent text="Static Server ComponentへのProps" />
      <StaticClientComponent text="Static Client ComponentへのProps" />
      <Image src="/150x150.png" width={150} height={150} alt="サンプル画像" />
      <Link href="/practice/streaming-ssr" prefetch={true}>
        Go to Streaming SSR
      </Link>
      <Link href="/dynamic-rendering">Go to Rendering</Link>
      <Link href="intercepting-route">Go to Intercepting Route</Link>
      <form action={logout}>
        <button type="submit">Logout</button>
      </form>
    </Box>
  );
};

export default StaticRenderingPage;
