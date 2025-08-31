import { useState } from "react";
import { ethers } from "ethers";
import {
  subscriptionAbi,
  erc20Abi,
  subscriptionAddress,
  mockUSDTAddress,
} from "../lib/constants";

declare global {
  interface Window {
    ethereum?: any;
  }
}

export function useSubscribe() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  // 🔹 Helper: get signer
  const getSigner = async () => {
    if (!window.ethereum) throw new Error("MetaMask not found");
    const provider = new ethers.BrowserProvider(window.ethereum);
    return provider.getSigner();
  };

  /**
   * Subscribe with ETH
   */
  const subscribeWithETH = async (planId: number, ethAmount: string) => {
    try {
      setLoading(true);
      setError(null);
      setTxHash(null);

      const signer = await getSigner();
      const contract = new ethers.Contract(
        subscriptionAddress,
        subscriptionAbi,
        signer
      );

      const tx = await contract.subscribeWithETH(planId, {
        value: ethers.parseEther(ethAmount),
      });
      await tx.wait();

      setTxHash(tx.hash);
      return tx;
    } catch (err: any) {
      setError(err.message || "Transaction failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Subscribe with USDT
   */
  const subscribeWithUSDT = async (planId: number, usdtAmount: string) => {
    try {
      setLoading(true);
      setError(null);
      setTxHash(null);

      const signer = await getSigner();

      // USDT contract
      const usdt = new ethers.Contract(mockUSDTAddress, erc20Abi, signer);

      // Subscription contract
      const subscription = new ethers.Contract(
        subscriptionAddress,
        subscriptionAbi,
        signer
      );

      // Approve USDT
      const approveTx = await usdt.approve(
        subscriptionAddress,
        ethers.parseUnits(usdtAmount, 18) // Adjust decimals if USDT has 6
      );
      await approveTx.wait();

      // Subscribe
      const tx = await subscription.subscribeWithUSDT(planId);
      await tx.wait();

      setTxHash(tx.hash);
      return tx;
    } catch (err: any) {
      setError(err.message || "Transaction failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    subscribeWithETH,
    subscribeWithUSDT,
    loading,
    error,
    txHash,
  };
}
