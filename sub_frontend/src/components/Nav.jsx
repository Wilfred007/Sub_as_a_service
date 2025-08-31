import React from "react";
import Link from "next/link"; // 👈 import Next.js Link
import ConnectButton from "@/hooks/CustomBtn";

const Nav = () => {
  return (
    <div className="flex justify-between items-center p-10">
      <div>
        <Link href="/" className="font-bold text-3xl hover:opacity-80 transition">
          Sub.
        </Link>
      </div>
      <div>
        <ConnectButton />
      </div>
    </div>
  );
};

export default Nav;
