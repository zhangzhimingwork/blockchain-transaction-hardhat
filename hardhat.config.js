require('@nomicfoundation/hardhat-toolbox')
require('dotenv').config()

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: '0.8.28',
  settings: {
    optimizer: {
      enabled: true,
      runs: 200
    }
  },
  defaultNetwork: 'localhost',
  networks: {
    localhost: {
      url: process.env.HARDHAT_JSON_RPC_URL
    },
    sepolia: {
      chainId: 11155111,
      url: process.env.SEPOLIA_JSON_RPC_URL,
      accounts: [process.env.SEPOLIA_ACCOUNT_PRIVATE_KEY]
    }
  },
  etherscan: {
    apiKey: {
      sepolia: process.env.ETHERSCAN_API_KEY
    },
    blockscout: {
      enabled: false
    }
  }
}
