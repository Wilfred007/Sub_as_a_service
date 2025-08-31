import { ethers } from "ethers";
import {
  subscriptionAddress,
  mockUSDTAddress,
  erc20Abi,
  subscriptionAbi
} from "./constants";

declare global {
  interface Window {
    ethereum?: any;
  }
}

export async function getProviderAndSigner() {
  if (!window.ethereum) throw new Error("No wallet detected");
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return { provider, signer };
}

export async function subscribeWithETH(planId: number, ethPrice: string) {
  const { signer } = await getProviderAndSigner();
  const contract = new ethers.Contract(subscriptionAddress, subscriptionAbi, signer);

  const tx = await contract.subscribeWithETH(planId, {
    value: ethers.parseEther(ethPrice)
  });
  await tx.wait();
  return tx.hash;
}

export async function subscribeWithUSDT(planId: number, usdtPrice: string) {
  const { signer } = await getProviderAndSigner();

  // Approve USDT
  const usdt = new ethers.Contract(mockUSDTAddress, erc20Abi, signer);
  const approveTx = await usdt.approve(subscriptionAddress, ethers.parseUnits(usdtPrice, 18));
  await approveTx.wait();

  // Subscribe
  const contract = new ethers.Contract(subscriptionAddress, subscriptionAbi, signer);
  const tx = await contract.subscribeWithUSDT(planId);
  await tx.wait();
  return tx.hash;
}

export async function getUserSubscription(user: string) {
  const { provider } = await getProviderAndSigner();
  const contract = new ethers.Contract(subscriptionAddress, subscriptionAbi, provider);

  const [planId, expiry] = await contract.getSubscription(user);
  return {
    planId: Number(planId),
    expiry: new Date(Number(expiry) * 1000).toLocaleString()
  };
}
