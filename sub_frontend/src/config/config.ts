import { cookieStorage, createStorage } from '@wagmi/core'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { mainnet, arbitrum, liskSepolia, baseSepolia } from '@reown/appkit/networks'

// Get projectId from https://dashboard.reown.com
export const projectId = '063f422ddff0c9d394003a18c32cde48'

if (!projectId) {
  throw new Error('Project ID is not defined')
}

export const networks = [mainnet, arbitrum, liskSepolia, baseSepolia]

// Contract addresses for different networks
export const contractAddresses = {
  [liskSepolia.id]: {
    streamlinedSubscription: '0xeE2b82D56f7824919433008f5D3116aC42d2874C', // Your old Lisk deployment
    mockUSDT: '0x87B549E2C302843B19e6B12bE96bC5654d6C3CDA'
  },
  [baseSepolia.id]: {
    streamlinedSubscription: '0x255B48a52E35d2FEdB2C2F2FB094Db2e2Ad9296F', // Your new Base deployment
    mockUSDT: '0x734B1987Eb1D7cDC631D890CBa456aa8c8A085Ff'
  }
}

//Set up the Wagmi Adapter (Config)
export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage
  }),
  ssr: true,
  projectId,
  networks
})

export const config = wagmiAdapter.wagmiConfig