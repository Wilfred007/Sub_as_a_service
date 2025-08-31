import { useState } from "react";
import { ethers } from "ethers";
import { subscriptionAbi, subscriptionAddress } from "@/lib/constants";


declare global {
  interface Window {
    ethereum?: any;
  }
}

export function useAdmin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [planId, setPlanId] = useState<number | null>(null);

  const getSigner = async () => {
    if (!window.ethereum) throw new Error("MetaMask not found");
    const provider = new ethers.BrowserProvider(window.ethereum);
    return provider.getSigner();
  };

  const createPlan = async (name: string, priceETH: string, priceUSDT: string, duration: number) => {
    try {
      setLoading(true);
      setError(null);
      setTxHash(null);

      const signer = await getSigner();
      const contract = new ethers.Contract(subscriptionAddress, subscriptionAbi, signer);

      const tx = await contract.createPlan(
        ethers.parseEther(priceETH),
        ethers.parseUnits(priceUSDT, 6), // adjust decimals
        duration
      );

      const receipt = await tx.wait();
      setTxHash(tx.hash);

      // try to extract PlanCreated event
      const event = receipt.logs?.find((log: any) => log.fragment?.name === "PlanCreated");
      if (event) setPlanId(Number(event.args?.planId));

      return { tx, planId: event?.args?.planId };
    } catch (err: any) {
      setError(err.message || "Transaction failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    createPlan,
    loading,
    error,
    txHash,
    planId,
  };
}
