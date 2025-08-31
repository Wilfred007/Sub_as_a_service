
// // "use client";

// // import { useEffect, useState } from "react";
// // import {
// //   useReadContract,
// //   useReadContracts,
// //   useWriteContract,
// //   useWaitForTransactionReceipt,
// // } from "wagmi";
// // import { subscriptionAddress, subscriptionAbi, mockUSDTAddress, erc20Abi } from "../lib/constants";
// // import { formatEther, parseEther } from "viem";

// // export default function PlansList() {
// //   const [plans, setPlans] = useState<any[]>([]);
// //   const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
// //   const [paymentMethod, setPaymentMethod] = useState<"eth" | "usdt">("eth");
// //   const [isApproving, setIsApproving] = useState(false);

// //   // 1. Fetch active plan IDs
// //   const {
// //     data: activePlanIds,
// //     isLoading: loadingIds,
// //     error: idsError,
// //   } = useReadContract({
// //     address: subscriptionAddress as `0x${string}`,
// //     abi: subscriptionAbi,
// //     functionName: "getActivePlans",
// //   });

// //   // 2. Fetch all plan details
// //   const {
// //     data: planDetails,
// //     isLoading: loadingPlans,
// //     error: plansError,
// //   } = useReadContracts({
// //     contracts:
// //       activePlanIds && (activePlanIds as bigint[]).length > 0
// //         ? (activePlanIds as bigint[]).map((id) => ({
// //             address: subscriptionAddress as `0x${string}`,
// //             abi: subscriptionAbi,
// //             functionName: "getPlan",
// //             args: [id],
// //           }))
// //         : [],
// //   });

// //   // 3. Prepare state
// //   useEffect(() => {
// //     if (!planDetails) return;

// //     const results = planDetails.map((res, i) => {
// //       if (!res.result) return null;
// //       const [name, ethPrice, usdtPrice, interval, active] = res.result as any;

// //       return {
// //         id: Number((activePlanIds as bigint[])[i]),
// //         name,
// //         ethPrice, // Keep as BigInt (wei)
// //         usdtPrice, // Keep as BigInt (USDT with 6 decimals)
// //         interval: Number(interval),
// //         active,
// //       };
// //     });

// //     setPlans(results.filter((p) => p !== null));
// //   }, [planDetails, activePlanIds]);

// //   // 4. Wagmi: writeContract
// //   const { writeContract, data: txHash, error: writeError } = useWriteContract();

// //   // 5. Track transaction status
// //   const { isLoading: txLoading, isSuccess: txSuccess } =
// //     useWaitForTransactionReceipt({
// //       hash: txHash,
// //     });

// //   // 6. Handle subscribe
// //   const handleSubscribe = async (plan: any) => {
// //     setSelectedPlan(plan.id);

// //     if (paymentMethod === "usdt") {
// //       // Step 1: Approve USDT spending
// //       setIsApproving(true);
// //       try {
// //         await writeContract({
// //           address: mockUSDTAddress as `0x${string}`,
// //           abi: erc20Abi,
// //           functionName: "approve",
// //           args: [subscriptionAddress, plan.usdtPrice],
// //         });
// //       } catch (error) {
// //         setIsApproving(false);
// //         return;
// //       }
// //       setIsApproving(false);
// //     }

// //     // Step 2: Call subscribeETH or subscribeUSDT
// //     writeContract({
// //       address: subscriptionAddress as `0x${string}`,
// //       abi: subscriptionAbi,
// //       functionName: paymentMethod === "eth" ? "subscribeETH" : "subscribeUSDT",
// //       args: [BigInt(plan.id)],
// //       value: paymentMethod === "eth" ? plan.ethPrice : BigInt(0),
// //     });
// //   };

// //   // 7. Render states
// //   if (loadingIds || loadingPlans) return <p>⏳ Loading plans...</p>;
// //   if (idsError) return <p className="text-red-500">❌ {idsError.message}</p>;
// //   if (plansError) return <p className="text-red-500">❌ {plansError.message}</p>;
// //   if (!plans.length) return <p>No active plans available</p>;

// //   return (
// //     <div className="grid gap-4 md:grid-cols-2">
// //       {plans.map((plan) => (
// //         <div key={plan.id} className="p-4 rounded-xl shadow bg-white border">
// //           <h2 className="text-xl font-bold">📌 {plan.name}</h2>
// //           <p>ETH Price: {formatEther(plan.ethPrice)} ETH</p>
// //           <p>USDT Price: {Number(plan.usdtPrice) / 1e6} USDT</p>
// //           <p>Duration: {plan.interval / 86400} days</p>
// //           <p>Status: {plan.active ? "✅ Active" : "❌ Inactive"}</p>

// //           <div className="mt-3 flex gap-2">
// //             <select
// //               className="border p-1 rounded"
// //               value={paymentMethod}
// //               onChange={(e) => setPaymentMethod(e.target.value as "eth" | "usdt")}
// //             >
// //               <option value="eth">Pay with ETH</option>
// //               <option value="usdt">Pay with USDT</option>
// //             </select>

// //             <button
// //               onClick={() => handleSubscribe(plan)}
// //               disabled={(txLoading || isApproving) && selectedPlan === plan.id}
// //               className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 disabled:opacity-50"
// //             >
// //               {(txLoading || isApproving) && selectedPlan === plan.id
// //                 ? isApproving
// //                   ? "⏳ Approving USDT..."
// //                   : "⏳ Subscribing..."
// //                 : "Subscribe"}
// //             </button>
// //           </div>

// //           {selectedPlan === plan.id && txSuccess && (
// //             <p className="text-green-600 mt-2">✅ Subscribed successfully!</p>
// //           )}
// //           {selectedPlan === plan.id && writeError && (
// //             <p className="text-red-500 mt-2">❌ {writeError.message}</p>
// //           )}
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }
// "use client"

// import { useEffect, useState } from "react"
// import { useReadContract, useReadContracts, useWriteContract, useWaitForTransactionReceipt } from "wagmi"
// import { subscriptionAddress, subscriptionAbi, mockUSDTAddress, erc20Abi } from "../lib/constants"
// import { formatEther } from "viem"
// import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Badge } from "@/components/ui/badge"
// import { Loader2, Clock, Coins, Zap, CheckCircle, AlertCircle, LayoutDashboard } from "lucide-react"
// import { useRouter } from "next/navigation"

// export default function PlansList() {
//   const router = useRouter()
//   const [plans, setPlans] = useState<any[]>([])
//   const [selectedPlan, setSelectedPlan] = useState<number | null>(null)
//   const [paymentMethod, setPaymentMethod] = useState<"eth" | "usdt">("eth")
//   const [isApproving, setIsApproving] = useState(false)

//   const {
//     data: activePlanIds,
//     isLoading: loadingIds,
//     error: idsError,
//   } = useReadContract({
//     address: subscriptionAddress as `0x${string}`,
//     abi: subscriptionAbi,
//     functionName: "getActivePlans",
//   })

//   const {
//     data: planDetails,
//     isLoading: loadingPlans,
//     error: plansError,
//   } = useReadContracts({
//     contracts:
//       activePlanIds && (activePlanIds as bigint[]).length > 0
//         ? (activePlanIds as bigint[]).map((id) => ({
//             address: subscriptionAddress as `0x${string}`,
//             abi: subscriptionAbi,
//             functionName: "getPlan",
//             args: [id],
//           }))
//         : [],
//   })

//   useEffect(() => {
//     if (!planDetails) return

//     const results = planDetails.map((res, i) => {
//       if (!res.result) return null
//       const [name, ethPrice, usdtPrice, interval, active] = res.result as any

//       return {
//         id: Number((activePlanIds as bigint[])[i]),
//         name,
//         ethPrice, // Keep as BigInt (wei)
//         usdtPrice, // Keep as BigInt (USDT with 6 decimals)
//         interval: Number(interval),
//         active,
//       }
//     })

//     setPlans(results.filter((p) => p !== null))
//   }, [planDetails, activePlanIds])

//   const { writeContract, data: txHash, error: writeError } = useWriteContract()

//   const { isLoading: txLoading, isSuccess: txSuccess } = useWaitForTransactionReceipt({
//     hash: txHash,
//   })

//   const handleSubscribe = async (plan: any) => {
//     setSelectedPlan(plan.id)

//     if (paymentMethod === "usdt") {
//       setIsApproving(true)
//       try {
//         await writeContract({
//           address: mockUSDTAddress as `0x${string}`,
//           abi: erc20Abi,
//           functionName: "approve",
//           args: [subscriptionAddress, plan.usdtPrice],
//         })
//       } catch (error) {
//         setIsApproving(false)
//         return
//       }
//       setIsApproving(false)
//     }

//     writeContract({
//       address: subscriptionAddress as `0x${string}`,
//       abi: subscriptionAbi,
//       functionName: paymentMethod === "eth" ? "subscribeETH" : "subscribeUSDT",
//       args: [BigInt(plan.id)],
//       value: paymentMethod === "eth" ? plan.ethPrice : BigInt(0),
//     })
//   }

//   if (loadingIds || loadingPlans) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center space-y-4">
//           <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
//           <p className="text-muted-foreground">Loading subscription plans...</p>
//         </div>
//       </div>
//     )
//   }

//   if (idsError || plansError) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center space-y-4">
//           <AlertCircle className="h-8 w-8 mx-auto text-destructive" />
//           <p className="text-destructive font-medium">
//             Error loading plans: {idsError?.message || plansError?.message}
//           </p>
//         </div>
//       </div>
//     )
//   }

//   if (!plans.length) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center space-y-4">
//           <Coins className="h-8 w-8 mx-auto text-muted-foreground" />
//           <p className="text-muted-foreground">No active subscription plans available</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="text-center mb-12">
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex-1" />
//           <div className="flex-1">
//             <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Choose Your Subscription Plan</h1>
//             <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
//               Select the perfect plan for your needs. Pay with ETH or USDT and enjoy seamless Web3 integration.
//             </p>
//           </div>
//           <div className="flex-1 flex justify-end">
//             <Button onClick={() => router.push("/dashboard")} variant="outline" className="flex items-center gap-2">
//               <LayoutDashboard className="h-4 w-4" />
//               Dashboard
//             </Button>
//           </div>
//         </div>
//       </div>

//       <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
//         {plans.map((plan) => (
//           <Card
//             key={plan.id}
//             className="relative overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
//           >
//             <CardHeader className="pb-4">
//               <div className="flex items-center justify-between">
//                 <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
//                   <Zap className="h-5 w-5 text-primary" />
//                   {plan.name}
//                 </CardTitle>
//                 <Badge variant={plan.active ? "default" : "secondary"} className="ml-2">
//                   {plan.active ? <CheckCircle className="h-3 w-3 mr-1" /> : <AlertCircle className="h-3 w-3 mr-1" />}
//                   {plan.active ? "Active" : "Inactive"}
//                 </Badge>
//               </div>
//             </CardHeader>

//             <CardContent className="space-y-6">
//               <div className="space-y-3">
//                 <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
//                   <div className="flex items-center gap-2">
//                     <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
//                       <span className="text-xs font-bold text-white">Ξ</span>
//                     </div>
//                     <span className="text-sm font-medium">ETH Price</span>
//                   </div>
//                   <span className="font-bold text-lg">{formatEther(plan.ethPrice)} ETH</span>
//                 </div>

//                 <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
//                   <div className="flex items-center gap-2">
//                     <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
//                       <span className="text-xs font-bold text-white">$</span>
//                     </div>
//                     <span className="text-sm font-medium">USDT Price</span>
//                   </div>
//                   <span className="font-bold text-lg">{Number(plan.usdtPrice) / 1e6} USDT</span>
//                 </div>

//                 <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
//                   <div className="flex items-center gap-2">
//                     <Clock className="h-5 w-5 text-primary" />
//                     <span className="text-sm font-medium">Duration</span>
//                   </div>
//                   <span className="font-bold text-lg">{plan.interval / 86400} days</span>
//                 </div>
//               </div>
//             </CardContent>

//             <CardFooter className="flex flex-col gap-4 pt-6">
//               <div className="w-full">
//                 <label className="text-sm font-medium text-foreground mb-2 block">Payment Method</label>
//                 <Select value={paymentMethod} onValueChange={(value: "eth" | "usdt") => setPaymentMethod(value)}>
//                   <SelectTrigger className="w-full">
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="eth">
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
//                           <span className="text-xs font-bold text-white">Ξ</span>
//                         </div>
//                         Pay with ETH
//                       </div>
//                     </SelectItem>
//                     <SelectItem value="usdt">
//                       <div className="flex items-center gap-2">
//                         <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
//                           <span className="text-xs font-bold text-white">$</span>
//                         </div>
//                         Pay with USDT
//                       </div>
//                     </SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <Button
//                 onClick={() => handleSubscribe(plan)}
//                 disabled={(txLoading || isApproving) && selectedPlan === plan.id}
//                 className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground bg-blue-600 text-white"
//                 size="lg"
//               >
//                 {(txLoading || isApproving) && selectedPlan === plan.id ? (
//                   <>
//                     <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//                     {isApproving ? "Approving USDT..." : "Subscribing..."}
//                   </>
//                 ) : (
//                   <>
//                     <Zap className="h-4 w-4 mr-2" />
//                     Subscribe Now
//                   </>
//                 )}
//               </Button>

//               {selectedPlan === plan.id && txSuccess && (
//                 <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg w-full">
//                   <CheckCircle className="h-4 w-4" />
//                   Subscription successful!
//                 </div>
//               )}
//               {selectedPlan === plan.id && writeError && (
//                 <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg w-full">
//                   <AlertCircle className="h-4 w-4" />
//                   {writeError.message}
//                 </div>
//               )}
//             </CardFooter>
//           </Card>
//         ))}
//       </div>
//     </div>
//   )
// }

"use client"

import { useEffect, useState } from "react"
import {
  useReadContract,
  useReadContracts,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi"
import {
  subscriptionAddress,
  subscriptionAbi,
  mockUSDTAddress,
  erc20Abi,
} from "../lib/constants"
import { formatEther } from "viem"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Loader2,
  Clock,
  Coins,
  Zap,
  CheckCircle,
  AlertCircle,
  LayoutDashboard,
} from "lucide-react"
import { useRouter } from "next/navigation"

/* ------------------- Child Card Component ------------------- */
function PlanCard({ plan }: { plan: any }) {
  const [paymentMethod, setPaymentMethod] = useState<"eth" | "usdt">("eth")
  const [isApproving, setIsApproving] = useState(false)
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined)

  const { writeContract, error: writeError } = useWriteContract()
  const { isLoading: txLoading, isSuccess: txSuccess } =
    useWaitForTransactionReceipt({
      hash: txHash,
    })

  const handleSubscribe = async () => {
    if (paymentMethod === "usdt") {
      setIsApproving(true)
      try {
        const approveTx = await writeContract({
          address: mockUSDTAddress as `0x${string}`,
          abi: erc20Abi,
          functionName: "approve",
          args: [subscriptionAddress, plan.usdtPrice],
        })
        setTxHash(approveTx as `0x${string}`)
      } catch (error) {
        setIsApproving(false)
        return
      }
      setIsApproving(false)
    }

    try {
      const subTx = await writeContract({
        address: subscriptionAddress as `0x${string}`,
        abi: subscriptionAbi,
        functionName: paymentMethod === "eth" ? "subscribeETH" : "subscribeUSDT",
        args: [BigInt(plan.id)],
        value: paymentMethod === "eth" ? plan.ethPrice : BigInt(0),
      })
      setTxHash(subTx as `0x${string}`)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Card className="relative overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            {plan.name}
          </CardTitle>
          <Badge
            variant={plan.active ? "default" : "secondary"}
            className="ml-2"
          >
            {plan.active ? (
              <CheckCircle className="h-3 w-3 mr-1" />
            ) : (
              <AlertCircle className="h-3 w-3 mr-1" />
            )}
            {plan.active ? "Active" : "Inactive"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">Ξ</span>
              </div>
              <span className="text-sm font-medium">ETH Price</span>
            </div>
            <span className="font-bold text-lg">
              {formatEther(plan.ethPrice)} ETH
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">$</span>
              </div>
              <span className="text-sm font-medium">USDT Price</span>
            </div>
            <span className="font-bold text-lg">
              {Number(plan.usdtPrice) / 1e6} USDT
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Duration</span>
            </div>
            <span className="font-bold text-lg">
              {plan.interval / 86400} days
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-4 pt-6">
        <div className="w-full">
          <label className="text-sm font-medium text-foreground mb-2 block">
            Payment Method
          </label>
          <Select
            value={paymentMethod}
            onValueChange={(value: "eth" | "usdt") => setPaymentMethod(value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="eth">Pay with ETH</SelectItem>
              <SelectItem value="usdt">Pay with USDT</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={handleSubscribe}
          disabled={txLoading || isApproving}
          className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground bg-blue-600 text-white"
          size="lg"
        >
          {txLoading || isApproving ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              {isApproving ? "Approving USDT..." : "Subscribing..."}
            </>
          ) : (
            <>
              <Zap className="h-4 w-4 mr-2" />
              Subscribe Now
            </>
          )}
        </Button>

        {txSuccess && (
          <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg w-full">
            <CheckCircle className="h-4 w-4" />
            Subscription successful!
          </div>
        )}
        {writeError && (
          <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg w-full">
            <AlertCircle className="h-4 w-4" />
            {writeError.message}
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

/* ------------------- Parent List Component ------------------- */
export default function PlansList() {
  const router = useRouter()
  const [plans, setPlans] = useState<any[]>([])

  const {
    data: activePlanIds,
    isLoading: loadingIds,
    error: idsError,
  } = useReadContract({
    address: subscriptionAddress as `0x${string}`,
    abi: subscriptionAbi,
    functionName: "getActivePlans",
  })

  const {
    data: planDetails,
    isLoading: loadingPlans,
    error: plansError,
  } = useReadContracts({
    contracts:
      activePlanIds && (activePlanIds as bigint[]).length > 0
        ? (activePlanIds as bigint[]).map((id) => ({
            address: subscriptionAddress as `0x${string}`,
            abi: subscriptionAbi,
            functionName: "getPlan",
            args: [id],
          }))
        : [],
  })

  useEffect(() => {
    if (!planDetails) return

    const results = planDetails.map((res, i) => {
      if (!res.result) return null
      const [name, ethPrice, usdtPrice, interval, active] = res.result as any
      return {
        id: Number((activePlanIds as bigint[])[i]),
        name,
        ethPrice,
        usdtPrice,
        interval: Number(interval),
        active,
      }
    })

    setPlans(results.filter((p) => p !== null))
  }, [planDetails, activePlanIds])

  if (loadingIds || loadingPlans) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
      </div>
    )
  }

  if (idsError || plansError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <AlertCircle className="h-8 w-8 mx-auto text-destructive" />
        <p>Error loading plans</p>
      </div>
    )
  }

  if (!plans.length) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Coins className="h-8 w-8 mx-auto text-muted-foreground" />
        <p>No active subscription plans available</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-bold">Choose Your Subscription Plan</h1>
        <Button
          onClick={() => router.push("/dashboard")}
          variant="outline"
          className="flex items-center gap-2"
        >
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </Button>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </div>
  )
}
