
/**
 * @typedef {Object} TokenConfig
 * @property {string} symbol
 * @property {number} decimals
 * @property {`0x${string}`} address
 */

/**
 * @typedef {Object} ChainConfig
 * @property {string} key
 * @property {number} chainId
 * @property {`0x${string}`} chainIdHex
 * @property {string} name
 * @property {string} rpcUrl
 * @property {string} explorer
 * @property {TokenConfig[]} tokens
 */


/** @type {ChainConfig[]} */
export const SUPP_Chains =
  [
    {
      "key": "ARB",
      "chainId": 42161,
      "chainIdHex": "0xa4b1",
      "name": "Arbitrum One",
      "rpcUrl": "https://arb1.arbitrum.io/rpc",
      "explorer": "https://arbiscan.io",
      "tokens": [
        {
          "name": "Tether USD",
          "symbol": "USDT",
          "decimals": 6,
          "address": "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9"
        },
        {
          "name": "USD Coin",
          "symbol": "USDC",
          "decimals": 6,
          "address": "0xaf88d065e77c8cC2239327C5EDb3A432268e5831"
        }
      ]
    },
    {
      "key": "OP",
      "chainId": 10,
      "chainIdHex": "0xa",
      "name": "Optimism",
      "rpcUrl": "https://mainnet.optimism.io",
      "explorer": "https://optimistic.etherscan.io",
      "tokens": [
        {
          "name": "Tether USD",
          "symbol": "USDT",
          "decimals": 6,
          "address": "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58"
        },
        {
          "name": "USD Coin",
          "symbol": "USDC",
          "decimals": 6,
          "address": "0x0b2C639c533813f4Aa9D7837CaF62653d097Ff85"
        }
      ]
    },
    {
      "key": "WORLD",
      "chainId": 480,
      "chainIdHex": "0x1e0",
      "name": "World Chain",
      "rpcUrl": "https://worldchain-mainnet.g.alchemy.com/public",
      "explorer": "https://worldscan.org",
      "tokens": [
        {
          "name": "World Coin",
          "symbol": "WORLD",
          "decimals": 18,
          "address": "0x2cFc85d8E48F8EAB294be644d9E25C3030863003"
        },
        {
          "name": "USD Coin",
          "symbol": "USDC",
          "decimals": 6,
          "address": "0x79A02482A880bCE3F13e09Da970dC34db4CD24d1"
        }
      ]
    },
    {
      "key": "RONIN",
      "chainId": 2020,
      "chainIdHex": "0x7e4",
      "name": "Ronin",
      "rpcUrl": "https://api.roninchain.com/rpc",
      "explorer": "https://explorer.roninchain.com",
      "tokens": [
        {
          "name": "USD Coin",
          "symbol": "USDC",
          "decimals": 6,
          "address": "0x0B7007c13325C48911F73A2daD5FA5dCBf808aDc"
        },
        {
          "name": "Wrapped Ronin",
          "symbol": "WRON",
          "decimals": 18,
          "address": "0xe514d9DEB7966c8BE0ca922de8a064264eA6bcd4"
        }
      ]
    },
    {
      "key": "CELO",
      "chainId": 42220,
      "chainIdHex": "0xa4ec",
      "name": "Celo",
      "rpcUrl": "https://celo.drpc.org",
      "explorer": "https://celoscan.io",
      "tokens": [
        {
          "name": "Tether USD",
          "symbol": "USDT",
          "decimals": 6,
          "address": "0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e"
        },
        {
          "name": "Mento Dollar",
          "symbol": "USDM",
          "decimals": 18,
          "address": "0x765DE816845861e75A25fCA122bb6898B8B1282a"
        }
      ]
    },
    {
      "key": "BNB",
      "chainId": 56,
      "chainIdHex": "0x38",
      "name": "BNB Smart Chain",
      "rpcUrl": "https://bsc-dataseed.bnbchain.org",
      "explorer": "https://bscscan.com",
      "tokens": [
        {
          "name": "BSC-USD",
          "symbol": "BSCUSD",
          "decimals": 18,
          "address": "0x55d398326f99059fF775485246999027B3197955"
        }
      ]
    },
    {
      "key": "POL",
      "chainId": 137,
      "chainIdHex": "0x89",
      "name": "Polygon",
      "rpcUrl": "https://polygon.drpc.org",
      "explorer": "https://polygonscan.com",
      "tokens": [
        {
          "name": "Tether USD",
          "symbol": "USDT",
          "decimals": 6,
          "address": "0xc2132D05D31c914a87C6611C10748AEb04B58e8F"
        }
      ]
    },
    {
      "key": "BASE",
      "chainId": 8453,
      "chainIdHex": "0x2105",
      "name": "Base",
      "rpcUrl": "https://mainnet.base.org",
      "explorer": "https://basescan.org",
      "tokens": [
        {
          "name": "USD Coin",
          "symbol": "USDC",
          "decimals": 6,
          "address": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
        },
        {
          "name": "EUR Coin",
          "symbol": "EURC",
          "decimals": 6,
          "address": "0x60a3E35Cc302bFA44Cb288Bc5a4F316Fdb1adb42"
        }
      ]
    },
    {
  key: "IMX",
  chainId: 13371,
  chainIdHex: "0x343b",
  name: "Immutable zkEVM",
  rpcUrl: "https://rpc.immutable.com",
  explorer: "https://explorer.immutable.com",
  tokens: [
    {
      name: "Immutable",
      symbol: "IMX",
      decimals: 18,
      address: "0x0000000000000000000000000000000000000000" // native gas token
    },
    {
      name: "USD Coin",
      symbol: "USDC",
      decimals: 6,
      address: "0x6de8aCC0D406837030CE4dd28e7c08C5a96a30d2" // bridged USDC on Immutable zkEVM
    }
  ]
}
  ];


export const TESTCHAINS = [{
  "key": "ARB_TEST",
  "chainId": 421614,
  "chainIdHex": "0x66eee",
  "name": "Arbitrum Sepolia",
  "rpcUrl": "https://sepolia-rollup.arbitrum.io/rpc",
  "explorer": "https://sepolia.arbiscan.io",
  "tokens": [
    {
      "name": "USD Coin",
      "symbol": "USDC",
      "decimals": 6,
      "address": "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d"
    }
  ]
},
{
  "key": "OP_TEST",
  "chainId": 11155420,
  "chainIdHex": "0xaa37dc",
  "name": "Optimism Sepolia",
  "rpcUrl": "https://sepolia.optimism.io",
  "explorer": "https://sepolia-optimism.etherscan.io",
  "tokens": [
    {
      "name": "USD Coin",
      "symbol": "USDC",
      "decimals": 6,
      "address": "0x5fd84259d66Cd46123540766Be93DFE6D43130D7"
    }
  ]
},
{
  "key": "POL_TEST",
  "chainId": 80002,
  "chainIdHex": "0x13882",
  "name": "Polygon Amoy",
  "rpcUrl": "https://polygon-amoy.drpc.org",
  "explorer": "https://amoy.polygonscan.com",
  "tokens": [
    {
      "name": "USD Coin",
      "symbol": "USDC",
      "decimals": 6,
      "address": "0x41E94Eb019C0762f9B4134ddD237FC13bFfA855C"
    }
  ]
},
{
  "key": "TEMPO_TEST",
  "chainId": 42431,
  "chainIdHex": "0xa5bf",
  "name": "Tempo Moderato",
  "rpcUrl": "https://rpc.moderato.tempo.xyz",
  "explorer": "https://scan.moderato.tempo.xyz",
  "tokens": [
    {
      "name": "oUSD",
      "symbol": "oUSD",
      "decimals": 6,
      "address": "0x20c0000000000000000000006a37da5c996874be"
    }
  ]
},
{
  "key": "CELO_TEST",
  "chainId": 11142220,
  "chainIdHex": "0xaa044c",
  "name": "Celo Sepolia",
  "rpcUrl": "https://forno.celo-sepolia.celo-testnet.org",
  "explorer": "https://celo-sepolia.blockscout.com",
  "tokens": [
    {
      "name": "USDC",
      "symbol": "USDC",
      "decimals": 6,
      "address": "0x01c5c0122039549ad1493b8220cabedd739bc44e"
    }
  ],
  "games": {
    
  }
},
{
  "key": "UNICHAIN_TEST",
  "chainId": 1301,
  "chainIdHex": "0x515",
  "name": "Unichain Sepolia",
  "rpcUrl": "https://sepolia.unichain.org",
  "explorer": "https://sepolia.uniscan.xyz",
  "tokens": [
    {
      "name": "USDC",
      "symbol": "USDC",
      "decimals": 6,
      "address": "0x31d0220469e10c4e71834a79b1f276d740d3768f"
    }
  ]
}
];

/** @type {ChainConfig} */
export const DEVCHAIN = {
  key: "OUSD",
  chainId: 31337,
  chainIdHex: '0x7a69',
  name: 'Local Devchain',
  rpcUrl: 'http://127.0.0.1:8545',
  explorer: '',
  tokens: [
    {
      address: '0xdc64a140aa3e981100a9beca4e685f962f0cf6c9',
      symbol: 'MockUSD',
      name: "Mock USD",
      decimals: 6
    }
  ]
};

export const TEST_PRIVATE_KEY_1 = "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d";
export const TEST_PRIVATE_KEY_2 = "0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a";
