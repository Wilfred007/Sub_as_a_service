// "use client";

// import { useAccount, useEnsAvatar, useEnsName } from "wagmi";
// import { User } from "lucide-react"; // 👈 import user icon

// export default function EnsProfile() {
//   const { address } = useAccount();
//   const { data: name } = useEnsName({ address, chainId: 1 });
//   const { data: avatar } = useEnsAvatar({ name, chainId: 1 });

//   return (
//     <div className="max-w-sm rounded-2xl shadow-md p-4 bg-white border border-gray-200 flex items-center gap-4">
//       {avatar ? (
//         <img
//           src={avatar}
//           alt="ENS Avatar"
//           className="h-14 w-14 rounded-full border border-gray-300 shadow-sm"
//         />
//       ) : (
//         <div className="h-14 w-14 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white">
//           <User className="h-7 w-7" /> {/* 👈 fallback icon */}
//         </div>
//       )}

//       <div className="flex flex-col">
//         <span className="font-semibold text-lg text-gray-900">
//           {name ?? "Amazing Customer"}
//         </span>
//         <span className="text-sm text-gray-500 truncate max-w-[200px]">
//           {address}
//         </span>
//       </div>
//     </div>
//   );
// }


"use client"

import { useAccount, useEnsAvatar, useEnsName } from "wagmi"
import { User } from "lucide-react"
import Image from "next/image" // 👈 Import Next.js Image component

export default function EnsProfile() {
  const { address } = useAccount()
  const { data: name } = useEnsName({ address, chainId: 1 })
  const { data: avatar } = useEnsAvatar({ name, chainId: 1 })

  return (
    <div className="max-w-sm rounded-2xl shadow-md p-4 bg-white border border-gray-200 flex items-center gap-4">
      {avatar ? (
        <Image
          src={avatar}
          alt="ENS Avatar"
          width={56} // 👈 Set explicit width (14 * 4 for pixel density)
          height={56} // 👈 Set explicit height (14 * 4 for pixel density)
          className="rounded-full border border-gray-300 shadow-sm"
        />
      ) : (
        <div className="h-14 w-14 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white">
          <User className="h-7 w-7" />
        </div>
      )}

      <div className="flex flex-col">
        <span className="font-semibold text-lg text-gray-900">
          {name ?? "Amazing Customer"}
        </span>
        <span className="text-sm text-gray-500 truncate max-w-[200px]">
          {address}
        </span>
      </div>
    </div>
  )
}