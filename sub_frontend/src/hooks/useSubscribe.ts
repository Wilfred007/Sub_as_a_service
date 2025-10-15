
import { useState } from "react";
import { ethers } from "ethers";
import {
  subscriptionAbi,
  erc20Abi,
  subscriptionAddress,
  mockUSDTAddress,
} from "../lib/constants";

// Define the type for the Ethereum provider
interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  // Add other properties/methods as needed
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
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
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Transaction failed";
      setError(errorMessage);
      throw new Error(errorMessage);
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
        ethers.parseUnits(usdtAmount, 6) // USDT typically uses 6 decimals
      );
      await approveTx.wait();

      // Subscribe
      const tx = await subscription.subscribeWithUSDT(planId);
      await tx.wait();

      setTxHash(tx.hash);
      return tx;
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Transaction failed";
      setError(errorMessage);
      throw new Error(errorMessage);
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