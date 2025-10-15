"use client";

import { useBalance, useReadContract, useWriteContract } from "wagmi";
import { formatEther, formatUnits } from "viem";
import {
  subscriptionAddress,
  mockUSDTAddress,
  erc20Abi,
  subscriptionAbi,
} from "../lib/constants";

export default function AdminDashboard() {
  // ETH balance of contract
  const {
    data: ethBalance,
    isLoading: ethLoading,
    error: ethError,
  } = useBalance({
    address: subscriptionAddress as `0x${string}`,
  });

  // USDT balance of contract
  const {
    data: usdtBalance,
    isLoading: usdtLoading,
    error: usdtError,
  } = useReadContract({
    address: mockUSDTAddress as `0x${string}`,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [subscriptionAddress],
  });

  // Withdraw functions
  const { writeContract: withdrawETH } = useWriteContract();
  const { writeContract: withdrawUSDT } = useWriteContract();

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded-xl space-y-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {/* ETH Balance */}
      <div className="p-4 border rounded-lg">
        <h2 className="text-lg font-semibold">ETH Balance</h2>
        {ethLoading ? (
          <p>Loading...</p>
        ) : ethError ? (
          <p>Error fetching ETH balance</p>
        ) : (
          <p className="text-gray-700">
            {ethBalance ? formatEther(ethBalance.value) : "0"} ETH
          </p>
        )}
        <button
          onClick={() =>
            withdrawETH({
              address: subscriptionAddress as `0x${string}`,
              abi: subscriptionAbi,
              functionName: "withdrawETH",
              args: [ethBalance?.value ?? BigInt(0)],
            })
          }
          className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-lg"
        >
          Withdraw ETH
        </button>
      </div>

      {/* USDT Balance */}
      <div className="p-4 border rounded-lg">
        <h2 className="text-lg font-semibold">USDT Balance</h2>
        {usdtLoading ? (
          <p>Loading...</p>
        ) : usdtError ? (
          <p>Error fetching USDT balance</p>
        ) : (
          <p className="text-gray-700">
            {usdtBalance ? formatUnits(usdtBalance as bigint, 6) : "0"} USDT
          </p>
        )}
        <button
          onClick={() =>
            withdrawUSDT({
              address: subscriptionAddress as `0x${string}`,
              abi: subscriptionAbi,
              functionName: "withdrawUSDT",
            })
          }
          className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-lg"
        >
          Withdraw USDT
        </button>
      </div>
    </div>
  );
}
