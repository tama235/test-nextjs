import Image from "next/image";
import React from "react";

const ImagesPage = () => {
  return (
    <>
      <h1>Images Page</h1>
      <Image src="/150x150.png" width={150} height={150} alt="サンプル画像" />
      <div className="relative w-1/2 h-screen">
        <Image
          src="/150x150.png"
          fill
          objectFit="contain"
          sizes="50vw"
          alt="サンプル画像"
        />
      </div>
      <div className="relative w-1/2 h-screen">
        <Image
          src="/150x150.png"
          fill
          objectFit="cover"
          sizes="50vw"
          alt="サンプル画像"
        />
      </div>
      <div className="relative w-full lg:w-1/2 h-screen">
        <Image
          src="/150x150 -2.png"
          fill
          objectFit="cover"
          sizes="(max-width: 64rem) 100vw, 50vw"
          alt="サンプル画像"
        />
      </div>
      <Image
        src="/150x150-3.png"
        width={150}
        height={150}
        quality={100}
        alt="サンプル画像"
      />
      <Image
        src="/150x150-4.png"
        width={150}
        height={150}
        quality={25}
        alt="サンプル画像"
      />
      <Image
        src="/150x150-5.png"
        width={150}
        height={150}
        priority
        alt="サンプル画像"
      />
      <Image
        src="https://placehold.jp/3d4070/ffffff/150x150.png"
        width={150}
        height={150}
        alt="サンプル画像"
      />
    </>
  );
};

export default ImagesPage;
