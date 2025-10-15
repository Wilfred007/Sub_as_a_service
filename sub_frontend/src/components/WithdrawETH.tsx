"use client";

import { useState } from "react";
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { formatEther, parseEther } from "viem";
import { subscriptionAbi, subscriptionAddress } from "@/lib/constants";

export default function WithdrawETH() {
  const { address } = useAccount();
  const [amount, setAmount] = useState("");

  // Read user balance from ethBalances mapping
  const { data: balance, } = useReadContract({
    address: subscriptionAddress,
    abi: subscriptionAbi,
    functionName: "ethBalances",
    args: [address],
  });

  // Prepare withdraw
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash });

  const handleWithdraw = async () => {
    if (!amount) return;
    writeContract({
      address: subscriptionAddress,
      abi: subscriptionAbi,
      functionName: "withdrawETH",
      args: [parseEther(amount)], // convert entered ETH to wei
    });
  };

  return (
    <div className="max-w-md p-6 rounded-2xl border shadow bg-white space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Withdraw Balance</h2>

      {/* Current Balance */}
      <div className="text-gray-700">
        <span className="font-medium">Your Balance: </span>
        {balance && typeof balance === 'bigint' ? `${formatEther(balance)} ETH` : "0.0 ETH"}
      </div>

      {/* Input */}
      <input
        type="text"
        placeholder="Enter amount in ETH"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full border rounded-lg p-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {/* Withdraw Button */}
      <button
        onClick={handleWithdraw}
        disabled={isPending || !amount}
        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition"
      >
        {isPending ? "Withdrawing..." : "Withdraw"}
      </button>

      {/* Status Messages */}
      {isLoading && <p className="text-sm text-gray-500">Transaction pending...</p>}
      {isSuccess && (
        <p className="text-sm text-green-600">
          Withdrawal successful! (Tx: {hash?.slice(0, 6)}…{hash?.slice(-4)})
        </p>
      )}
      {error && (
        <p className="text-sm text-red-600">
          Error: {(error as Error).message}
        </p>
      )}
    </div>
  );
}
