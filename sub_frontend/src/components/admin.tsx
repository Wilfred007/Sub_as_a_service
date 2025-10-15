
// // "use client";

// // import { useState } from "react";
// // import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
// // import { parseEther, parseUnits } from "viem"; 
// // import { subscriptionAbi, subscriptionAddress } from "../lib/constants";
// // // import { ConnectButton } from "@rainbow-me/rainbowkit";
// // import styles from '../styles/Home.module.css';


// // const getDurationInSeconds = (
// //   duration: string,
// //   unit: "seconds" | "minutes" | "hours" | "days" = "seconds"
// // ) => {
// //   const num = Number(duration);
// //   switch (unit) {
// //     case "minutes":
// //       return num * 60;
// //     case "hours":
// //       return num * 3600;
// //     case "days":
// //       return num * 86400;
// //     default:
// //       return num;
// //   }
// // };

// // const COMMON_DURATIONS = [
// //   { label: "30 Days", value: 2592000 },
// //   { label: "90 Days", value: 7776000 },
// //   { label: "1 Year", value: 31536000 },
// // ];

// // export default function Home() {
// //   const [planName, setPlanName] = useState("");
// //   const [priceETH, setPriceETH] = useState("");
// //   const [priceUSDT, setPriceUSDT] = useState("");
// //   const [duration, setDuration] = useState("");
// //   const [durationUnit, setDurationUnit] = useState<"seconds" | "minutes" | "hours" | "days">("days");
// //   const [errors, setErrors] = useState<Record<string, string>>({});
// //   const [txHash, setTxHash] = useState<`0x${string}` | undefined>();

// //   const actualDurationInSeconds = duration
// //     ? getDurationInSeconds(duration, durationUnit)
// //     : 0;

// //   const validateForm = () => {
// //     const newErrors: Record<string, string> = {};
// //     if (!planName.trim()) newErrors.planName = "Plan name is required";
// //     else if (planName.trim().length < 2)
// //       newErrors.planName = "Plan name must be at least 2 characters";

// //     if (!priceETH || Number(priceETH) <= 0) newErrors.priceETH = "ETH price must be greater than 0";
// //     if (!priceUSDT || Number(priceUSDT) <= 0) newErrors.priceUSDT = "USDT price must be greater than 0";
// //     if (!duration || Number(duration) <= 0) newErrors.duration = "Duration must be greater than 0";

// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const { writeContract, isPending, error: writeError } = useWriteContract();
// //   const { isLoading: txLoading, isSuccess } = useWaitForTransactionReceipt({
// //     hash: txHash,
// //   });

// //   const handleSubmit = (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (!validateForm()) return;
// //     try {
// //       const hash = writeContract({
// //         address: subscriptionAddress,
// //         abi: subscriptionAbi,
// //         functionName: "createPlan",
// //         args: [
// //           planName.trim(),
// //           parseEther(priceETH),
// //           parseUnits(priceUSDT, 6),
// //           actualDurationInSeconds,
// //         ],
// //       });
// //       setTxHash(hash as `0x${string}`);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   const handleQuickDuration = (seconds: number) => {
// //     setDuration((seconds / 86400).toString());
// //     setDurationUnit("days");
// //   };

// //   const resetForm = () => {
// //     setPlanName("");
// //     setPriceETH("");
// //     setPriceUSDT("");
// //     setDuration("");
// //     setDurationUnit("days");
// //     setErrors({});
// //     setTxHash(undefined);
// //   };

// //   const formatDurationPreview = () => {
// //     if (!duration) return "";
// //     const seconds = actualDurationInSeconds;
// //     const days = Math.floor(seconds / 86400);
// //     const hours = Math.floor((seconds % 86400) / 3600);
// //     const minutes = Math.floor((seconds % 3600) / 60);

// //     if (days > 0) return `${days} days, ${hours} hours`;
// //     if (hours > 0) return `${hours} hours, ${minutes} minutes`;
// //     return `${minutes} minutes`;
// //   };

// //   return (
// //     <div className="container">
// //       <main className="main">
// //         <div className="card">
// //           <h1 className="title">Create Subscription Plan</h1>
// //           {/* <ConnectButton /> */}

// //           <form onSubmit={handleSubmit} className="form">
// //             {/* Plan Name */}
// //             <div className="form-group">
// //               <label>Plan Name *</label>
// //               <input
// //                 type="text"
// //                 value={planName}
// //                 onChange={(e) => setPlanName(e.target.value)}
// //                 placeholder="e.g., Basic, Pro, Premium"
// //               />
// //               {errors.planName && <p className="error">{errors.planName}</p>}
// //             </div>

// //             {/* ETH Price */}
// //             <div className="form-group">
// //               <label>ETH Price *</label>
// //               <input
// //                 type="number"
// //                 step="0.001"
// //                 value={priceETH}
// //                 onChange={(e) => setPriceETH(e.target.value)}
// //                 placeholder="0.01"
// //               />
// //               {errors.priceETH && <p className="error">{errors.priceETH}</p>}
// //             </div>

// //             {/* USDT Price */}
// //             <div className="form-group">
// //               <label>USDT Price *</label>
// //               <input
// //                 type="number"
// //                 step="0.01"
// //                 value={priceUSDT}
// //                 onChange={(e) => setPriceUSDT(e.target.value)}
// //                 placeholder="10.00"
// //               />
// //               {errors.priceUSDT && <p className="error">{errors.priceUSDT}</p>}
// //             </div>

// //             {/* Duration */}
// //             <div className="form-group">
// //               <label>Duration *</label>
// //               <div style={{ display: "flex", gap: "0.5rem" }}>
// //                 <input
// //                   type="number"
// //                   value={duration}
// //                   onChange={(e) => setDuration(e.target.value)}
// //                   placeholder="30"
// //                   style={{ flex: 1 }}
// //                 />
// //                 <select
// //                   value={durationUnit}
// //                   onChange={(e) => setDurationUnit(e.target.value as any)}
// //                 >
// //                   <option value="seconds">Seconds</option>
// //                   <option value="minutes">Minutes</option>
// //                   <option value="hours">Hours</option>
// //                   <option value="days">Days</option>
// //                 </select>
// //               </div>
// //               {duration && (
// //                 <p className="description">
// //                   Duration: {formatDurationPreview()} (
// //                   {actualDurationInSeconds.toLocaleString()} seconds)
// //                 </p>
// //               )}
// //               <div className="grid">
// //                 {COMMON_DURATIONS.map((dur) => (
// //                   <button
// //                     key={dur.label}
// //                     type="button"
// //                     onClick={() => handleQuickDuration(dur.value)}
// //                     className="card"
// //                     style={{ maxWidth: "120px", padding: "0.5rem", fontSize: "0.85rem" }}
// //                   >
// //                     {dur.label}
// //                   </button>
// //                 ))}
// //               </div>
// //               {errors.duration && <p className="error">{errors.duration}</p>}
// //             </div>

// //             {/* Buttons */}
// //             <div className="grid">
// //               <button type="submit" disabled={isPending || txLoading}>
// //                 {isPending ? "Preparing..." : txLoading ? "Creating..." : "Create Plan"}
// //               </button>
// //               <button type="button" onClick={resetForm} disabled={isPending || txLoading}>
// //                 Reset
// //               </button>
// //             </div>
// //           </form>

// //           {/* Status Messages */}
// //           <div className="description" style={{ marginTop: "1rem" }}>
// //             {writeError && (
// //               <div className="error">
// //                 <p>Transaction Error</p>
// //                 <p>{writeError.message}</p>
// //               </div>
// //             )}

// //             {isSuccess && (
// //               <div className="success">
// //                 <p>✅ Plan Created Successfully!</p>
// //                 <p>Transaction: {txHash}</p>
// //                 <button onClick={resetForm}>Create another plan</button>
// //               </div>
// //             )}

// //             {(isPending || txLoading) && (
// //               <div className="loading">
// //                 <p>
// //                   {isPending ? "⏳ Preparing transaction..." : "⏳ Transaction in progress..."}
// //                 </p>
// //                 {txHash && <p>Transaction: {txHash}</p>}
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // }

// "use client"

// import type React from "react"

// import { useState } from "react"
// import { useWriteContract, useWaitForTransactionReceipt } from "wagmi"
// import { parseEther, parseUnits } from "viem"
// import { subscriptionAbi, subscriptionAddress } from "../lib/constants"
// import { Button } from "./ui/button"
// import { Input } from "./ui/input"
// import { Label } from "./ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
// import { Badge } from "./ui/badge"
// import { AlertCircle, CheckCircle2, Clock, Loader2 } from "lucide-react"
// import Link from "next/link"

// const getDurationInSeconds = (duration: string, unit: "seconds" | "minutes" | "hours" | "days" = "seconds") => {
//   const num = Number(duration)
//   switch (unit) {
//     case "minutes":
//       return num * 60
//     case "hours":
//       return num * 3600
//     case "days":
//       return num * 86400
//     default:
//       return num
//   }
// }

// const COMMON_DURATIONS = [
//   { label: "30 Days", value: 2592000 },
//   { label: "90 Days", value: 7776000 },
//   { label: "1 Year", value: 31536000 },
// ]

// export default function SubscriptionPlanCreator() {
//   const [planName, setPlanName] = useState("")
//   const [priceETH, setPriceETH] = useState("")
//   const [priceUSDT, setPriceUSDT] = useState("")
//   const [duration, setDuration] = useState("")
//   const [durationUnit, setDurationUnit] = useState<"seconds" | "minutes" | "hours" | "days">("days")
//   const [errors, setErrors] = useState<Record<string, string>>({})
//   const [txHash, setTxHash] = useState<`0x${string}` | undefined>()

//   const actualDurationInSeconds = duration ? getDurationInSeconds(duration, durationUnit) : 0

//   const validateForm = () => {
//     const newErrors: Record<string, string> = {}
//     if (!planName.trim()) newErrors.planName = "Plan name is required"
//     else if (planName.trim().length < 2) newErrors.planName = "Plan name must be at least 2 characters"

//     if (!priceETH || Number(priceETH) <= 0) newErrors.priceETH = "ETH price must be greater than 0"
//     if (!priceUSDT || Number(priceUSDT) <= 0) newErrors.priceUSDT = "USDT price must be greater than 0"
//     if (!duration || Number(duration) <= 0) newErrors.duration = "Duration must be greater than 0"

//     setErrors(newErrors)
//     return Object.keys(newErrors).length === 0
//   }

//   const { writeContract, isPending, error: writeError } = useWriteContract()
//   const { isLoading: txLoading, isSuccess } = useWaitForTransactionReceipt({
//     hash: txHash,
//   })

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!validateForm()) return
//     try {
//       const hash = writeContract({
//         address: subscriptionAddress,
//         abi: subscriptionAbi,
//         functionName: "createPlan",
//         args: [planName.trim(), parseEther(priceETH), parseUnits(priceUSDT, 6), actualDurationInSeconds],
//       })
//       setTxHash(hash as `0x${string}`)
//     } catch (err) {
//       console.error(err)
//     }
//   }

//   const handleQuickDuration = (seconds: number) => {
//     setDuration((seconds / 86400).toString())
//     setDurationUnit("days")
//   }

//   const resetForm = () => {
//     setPlanName("")
//     setPriceETH("")
//     setPriceUSDT("")
//     setDuration("")
//     setDurationUnit("days")
//     setErrors({})
//     setTxHash(undefined)
//   }

//   const formatDurationPreview = () => {
//     if (!duration) return ""
//     const seconds = actualDurationInSeconds
//     const days = Math.floor(seconds / 86400)
//     const hours = Math.floor((seconds % 86400) / 3600)
//     const minutes = Math.floor((seconds % 3600) / 60)

//     if (days > 0) return `${days} days, ${hours} hours`
//     if (hours > 0) return `${hours} hours, ${minutes} minutes`
//     return `${minutes} minutes`
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
//       <div className="mx-auto max-w-2xl">
//         <div className="flex justify-end">
//         <Link href='/AdminDashboard' className="text-blue-600 font-bold">Admin Dashboard</Link>
//         </div>
//         <div className="text-center mb-8">
//           <div className="flex ">
//           <h1 className="text-4xl font-bold text-slate-900 mb-2">Create Subscription Plan</h1>
//           </div>
//           <p className="text-slate-600 text-lg">Set up your Web3 subscription offering</p>
//         </div>

//         <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
//           <CardHeader className="pb-6">
//             <CardTitle className="text-2xl text-slate-800">Plan Configuration</CardTitle>
//             <CardDescription className="text-slate-600">
//               Configure your subscription plan details and pricing
//             </CardDescription>
//           </CardHeader>

//           <CardContent className="space-y-6">
//             <form onSubmit={handleSubmit} className="space-y-6">
//               {/* Plan Name */}
//               <div className="space-y-2">
//                 <Label htmlFor="planName" className="text-sm font-medium text-slate-700">
//                   Plan Name *
//                 </Label>
//                 <Input
//                   id="planName"
//                   type="text"
//                   value={planName}
//                   onChange={(e) => setPlanName(e.target.value)}
//                   placeholder="e.g., Basic, Pro, Premium"
//                   className={`h-11 ${errors.planName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
//                 />
//                 {errors.planName && (
//                   <div className="flex items-center gap-2 text-red-600 text-sm">
//                     <AlertCircle className="h-4 w-4" />
//                     {errors.planName}
//                   </div>
//                 )}
//               </div>

//               {/* Pricing Section */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {/* ETH Price */}
//                 <div className="space-y-2">
//                   <Label htmlFor="priceETH" className="text-sm font-medium text-slate-700">
//                     ETH Price *
//                   </Label>
//                   <div className="relative">
//                     <Input
//                       id="priceETH"
//                       type="number"
//                       step="0.001"
//                       value={priceETH}
//                       onChange={(e) => setPriceETH(e.target.value)}
//                       placeholder="0.01"
//                       className={`h-11 pr-12 ${errors.priceETH ? "border-red-500 focus-visible:ring-red-500" : ""}`}
//                     />
//                     <Badge variant="secondary" className="absolute right-3 top-1/2 -translate-y-1/2 text-xs">
//                       ETH
//                     </Badge>
//                   </div>
//                   {errors.priceETH && (
//                     <div className="flex items-center gap-2 text-red-600 text-sm">
//                       <AlertCircle className="h-4 w-4" />
//                       {errors.priceETH}
//                     </div>
//                   )}
//                 </div>

//                 {/* USDT Price */}
//                 <div className="space-y-2">
//                   <Label htmlFor="priceUSDT" className="text-sm font-medium text-slate-700">
//                     USDT Price *
//                   </Label>
//                   <div className="relative">
//                     <Input
//                       id="priceUSDT"
//                       type="number"
//                       step="0.01"
//                       value={priceUSDT}
//                       onChange={(e) => setPriceUSDT(e.target.value)}
//                       placeholder="10.00"
//                       className={`h-11 pr-16 ${errors.priceUSDT ? "border-red-500 focus-visible:ring-red-500" : ""}`}
//                     />
//                     <Badge variant="secondary" className="absolute right-3 top-1/2 -translate-y-1/2 text-xs">
//                       USDT
//                     </Badge>
//                   </div>
//                   {errors.priceUSDT && (
//                     <div className="flex items-center gap-2 text-red-600 text-sm">
//                       <AlertCircle className="h-4 w-4" />
//                       {errors.priceUSDT}
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Duration Section */}
//               <div className="space-y-4">
//                 <Label className="text-sm font-medium text-slate-700">Duration *</Label>

//                 <div className="flex gap-3">
//                   <Input
//                     type="number"
//                     value={duration}
//                     onChange={(e) => setDuration(e.target.value)}
//                     placeholder="30"
//                     className={`h-11 flex-1 ${errors.duration ? "border-red-500 focus-visible:ring-red-500" : ""}`}
//                   />
//                   <Select value={durationUnit} onValueChange={(value: any) => setDurationUnit(value)}>
//                     <SelectTrigger className="w-32 h-11">
//                       <SelectValue />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="seconds">Seconds</SelectItem>
//                       <SelectItem value="minutes">Minutes</SelectItem>
//                       <SelectItem value="hours">Hours</SelectItem>
//                       <SelectItem value="days">Days</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {duration && (
//                   <div className="flex items-center gap-2 text-slate-600 text-sm bg-slate-50 p-3 rounded-lg">
//                     <Clock className="h-4 w-4" />
//                     <span>
//                       Duration: {formatDurationPreview()} ({actualDurationInSeconds.toLocaleString()} seconds)
//                     </span>
//                   </div>
//                 )}

//                 {/* Quick Duration Buttons */}
//                 <div className="space-y-2">
//                   <Label className="text-xs font-medium text-slate-600">Quick Select</Label>
//                   <div className="flex flex-wrap gap-2">
//                     {COMMON_DURATIONS.map((dur) => (
//                       <Button
//                         key={dur.label}
//                         type="button"
//                         variant="outline"
//                         size="sm"
//                         onClick={() => handleQuickDuration(dur.value)}
//                         className="h-8 text-xs"
//                       >
//                         {dur.label}
//                       </Button>
//                     ))}
//                   </div>
//                 </div>

//                 {errors.duration && (
//                   <div className="flex items-center gap-2 text-red-600 text-sm">
//                     <AlertCircle className="h-4 w-4" />
//                     {errors.duration}
//                   </div>
//                 )}
//               </div>

//               {/* Action Buttons */}
//               <div className="flex gap-3 pt-4">
//                 <Button type="submit" disabled={isPending || txLoading} className="flex-1 h-12 text-base font-medium bg-blue-500 text-white">
//                   {isPending || txLoading ? (
//                     <>
//                       <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                       {isPending ? "Preparing..." : "Creating..."}
//                     </>
//                   ) : (
//                     "Create Plan"
//                   )}
//                 </Button>
//                 <Button
//                   type="button"
//                   variant="outline"
//                   onClick={resetForm}
//                   disabled={isPending || txLoading}
//                   className="h-12 px-6 bg-transparent"
//                 >
//                   Reset
//                 </Button>
//               </div>
//             </form>

//             {/* Status Messages */}
//             {writeError && (
//               <Card className="border-red-200 bg-red-50">
//                 <CardContent className="pt-4">
//                   <div className="flex items-start gap-3">
//                     <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
//                     <div>
//                       <h4 className="font-medium text-red-900">Transaction Error</h4>
//                       <p className="text-sm text-red-700 mt-1">{writeError.message}</p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             )}

//             {isSuccess && (
//               <Card className="border-green-200 bg-green-50">
//                 <CardContent className="pt-4">
//                   <div className="flex items-start gap-3">
//                     <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
//                     <div className="flex-1">
//                       <h4 className="font-medium text-green-900">Plan Created Successfully!</h4>
//                       <p className="text-sm text-green-700 mt-1 font-mono break-all">Transaction: {txHash}</p>
//                       <Button
//                         onClick={resetForm}
//                         variant="outline"
//                         size="sm"
//                         className="mt-3 border-green-300 text-green-700 hover:bg-green-100 bg-transparent"
//                       >
//                         Create Another Plan
//                       </Button>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             )}

//             {(isPending || txLoading) && (
//               <Card className="border-blue-200 bg-blue-50">
//                 <CardContent className="pt-4">
//                   <div className="flex items-center gap-3">
//                     <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
//                     <div>
//                       <p className="font-medium text-blue-900">
//                         {isPending ? "Preparing transaction..." : "Transaction in progress..."}
//                       </p>
//                       {txHash && (
//                         <p className="text-sm text-blue-700 mt-1 font-mono break-all">Transaction: {txHash}</p>
//                       )}
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             )}
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }


"use client"

import type React from "react"
import { useState } from "react"
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi"
import { parseEther, parseUnits } from "viem"
import { subscriptionAbi, subscriptionAddress } from "../lib/constants"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { AlertCircle, CheckCircle2, Clock, Loader2 } from "lucide-react"
import Link from "next/link"

const getDurationInSeconds = (duration: string, unit: "seconds" | "minutes" | "hours" | "days" = "seconds") => {
  const num = Number(duration)
  switch (unit) {
    case "minutes":
      return num * 60
    case "hours":
      return num * 3600
    case "days":
      return num * 86400
    default:
      return num
  }
}

const COMMON_DURATIONS = [
  { label: "30 Days", value: 2592000 },
  { label: "90 Days", value: 7776000 },
  { label: "1 Year", value: 31536000 },
]

export default function SubscriptionPlanCreator() {
  const [planName, setPlanName] = useState("")
  const [priceETH, setPriceETH] = useState("")
  const [priceUSDT, setPriceUSDT] = useState("")
  const [duration, setDuration] = useState("")
  const [durationUnit, setDurationUnit] = useState<"seconds" | "minutes" | "hours" | "days">("days")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>()

  const actualDurationInSeconds = duration ? getDurationInSeconds(duration, durationUnit) : 0

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!planName.trim()) newErrors.planName = "Plan name is required"
    else if (planName.trim().length < 2) newErrors.planName = "Plan name must be at least 2 characters"

    if (!priceETH || Number(priceETH) <= 0) newErrors.priceETH = "ETH price must be greater than 0"
    if (!priceUSDT || Number(priceUSDT) <= 0) newErrors.priceUSDT = "USDT price must be greater than 0"
    if (!duration || Number(duration) <= 0) newErrors.duration = "Duration must be greater than 0"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const { writeContract, isPending, error: writeError } = useWriteContract()
  const { isLoading: txLoading, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      writeContract({
        address: subscriptionAddress,
        abi: subscriptionAbi,
        functionName: "createPlan",
        args: [planName.trim(), parseEther(priceETH), parseUnits(priceUSDT, 6), actualDurationInSeconds],
      })
    } catch (err) {
      console.error(err)
    }
  }

  const handleQuickDuration = (seconds: number) => {
    setDuration((seconds / 86400).toString())
    setDurationUnit("days")
  }

  const resetForm = () => {
    setPlanName("")
    setPriceETH("")
    setPriceUSDT("")
    setDuration("")
    setDurationUnit("days")
    setErrors({})
    setTxHash(undefined)
  }

  const formatDurationPreview = () => {
    if (!duration) return ""
    const seconds = actualDurationInSeconds
    const days = Math.floor(seconds / 86400)
    const hours = Math.floor((seconds % 86400) / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)

    if (days > 0) return `${days} days, ${hours} hours`
    if (hours > 0) return `${hours} hours, ${minutes} minutes`
    return `${minutes} minutes`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="mx-auto max-w-2xl">
        <div className="flex justify-end">
          <Link href="/AdminDashboard" className="text-blue-600 font-bold">
            Admin Dashboard
          </Link>
        </div>
        <div className="text-center mb-8">
          <div className="flex">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Create Subscription Plan</h1>
          </div>
          <p className="text-slate-600 text-lg">Set up your Web3 subscription offering</p>
        </div>

        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-6">
            <CardTitle className="text-2xl text-slate-800">Plan Configuration</CardTitle>
            <CardDescription className="text-slate-600">
              Configure your subscription plan details and pricing
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Plan Name */}
              <div className="space-y-2">
                <Label htmlFor="planName" className="text-sm font-medium text-slate-700">
                  Plan Name *
                </Label>
                <Input
                  id="planName"
                  type="text"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  placeholder="e.g., Basic, Pro, Premium"
                  className={`h-11 ${errors.planName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                />
                {errors.planName && (
                  <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4" />
                    {errors.planName}
                  </div>
                )}
              </div>

              {/* Pricing Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* ETH Price */}
                <div className="space-y-2">
                  <Label htmlFor="priceETH" className="text-sm font-medium text-slate-700">
                    ETH Price *
                  </Label>
                  <div className="relative">
                    <Input
                      id="priceETH"
                      type="number"
                      step="0.001"
                      value={priceETH}
                      onChange={(e) => setPriceETH(e.target.value)}
                      placeholder="0.01"
                      className={`h-11 pr-12 ${errors.priceETH ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                    />
                    <Badge variant="secondary" className="absolute right-3 top-1/2 -translate-y-1/2 text-xs">
                      ETH
                    </Badge>
                  </div>
                  {errors.priceETH && (
                    <div className="flex items-center gap-2 text-red-600 text-sm">
                      <AlertCircle className="h-4 w-4" />
                      {errors.priceETH}
                    </div>
                  )}
                </div>

                {/* USDT Price */}
                <div className="space-y-2">
                  <Label htmlFor="priceUSDT" className="text-sm font-medium text-slate-700">
                    USDT Price *
                  </Label>
                  <div className="relative">
                    <Input
                      id="priceUSDT"
                      type="number"
                      step="0.01"
                      value={priceUSDT}
                      onChange={(e) => setPriceUSDT(e.target.value)}
                      placeholder="10.00"
                      className={`h-11 pr-16 ${errors.priceUSDT ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                    />
                    <Badge variant="secondary" className="absolute right-3 top-1/2 -translate-y-1/2 text-xs">
                      USDT
                    </Badge>
                  </div>
                  {errors.priceUSDT && (
                    <div className="flex items-center gap-2 text-red-600 text-sm">
                      <AlertCircle className="h-4 w-4" />
                      {errors.priceUSDT}
                    </div>
                  )}
                </div>
              </div>

              {/* Duration Section */}
              <div className="space-y-4">
                <Label className="text-sm font-medium text-slate-700">Duration *</Label>

                <div className="flex gap-3">
                  <Input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="30"
                    className={`h-11 flex-1 ${errors.duration ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                  />
                  <Select
                    value={durationUnit}
                    onValueChange={(value: "seconds" | "minutes" | "hours" | "days") => setDurationUnit(value)}
                  >
                    <SelectTrigger className="w-32 h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="seconds">Seconds</SelectItem>
                      <SelectItem value="minutes">Minutes</SelectItem>
                      <SelectItem value="hours">Hours</SelectItem>
                      <SelectItem value="days">Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {duration && (
                  <div className="flex items-center gap-2 text-slate-600 text-sm bg-slate-50 p-3 rounded-lg">
                    <Clock className="h-4 w-4" />
                    <span>
                      Duration: {formatDurationPreview()} ({actualDurationInSeconds.toLocaleString()} seconds)
                    </span>
                  </div>
                )}

                {/* Quick Duration Buttons */}
                <div className="space-y-2">
                  <Label className="text-xs font-medium text-slate-600">Quick Select</Label>
                  <div className="flex flex-wrap gap-2">
                    {COMMON_DURATIONS.map((dur) => (
                      <Button
                        key={dur.label}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuickDuration(dur.value)}
                        className="h-8 text-xs"
                      >
                        {dur.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {errors.duration && (
                  <div className=" personally-identifiable-information flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4" />
                    {errors.duration}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={isPending || txLoading}
                  className="flex-1 h-12 text-base font-medium bg-blue-500 text-white"
                >
                  {isPending || txLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {isPending ? "Preparing..." : "Creating..."}
                    </>
                  ) : (
                    "Create Plan"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  disabled={isPending || txLoading}
                  className="h-12 px-6 bg-transparent"
                >
                  Reset
                </Button>
              </div>
            </form>

            {/* Status Messages */}
            {writeError && (
              <Card className="border-red-200 bg-red-50">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-red-900">Transaction Error</h4>
                      <p className="text-sm text-red-700 mt-1">{writeError.message}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {isSuccess && (
              <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-medium text-green-900">Plan Created Successfully!</h4>
                      <p className="text-sm text-green-700 mt-1 font-mono break-all">Transaction: {txHash}</p>
                      <Button
                        onClick={resetForm}
                        variant="outline"
                        size="sm"
                        className="mt-3 border-green-300 text-green-700 hover:bg-green-100 bg-transparent"
                      >
                        Create Another Plan
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {(isPending || txLoading) && (
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="pt-4">
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                    <div>
                      <p className="font-medium text-blue-900">
                        {isPending ? "Preparing transaction..." : "Transaction in progress..."}
                      </p>
                      {txHash && (
                        <p className="text-sm text-blue-700 mt-1 font-mono break-all">Transaction: {txHash}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}