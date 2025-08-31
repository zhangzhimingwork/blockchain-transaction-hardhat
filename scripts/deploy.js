const { ethers } = require('hardhat')

async function main() {
  // deploy contract
  const contractName = 'Storage'
  const contractFactory = await ethers.getContractFactory(contractName)
  const contract = await contractFactory.deploy()
  await contract.waitForDeployment()
  console.log('Deployed contract address', contract.target)

  // verify contract
  if (hre.network.config.chainId == 11155111 && process.env.ETHERSCAN_API_KEY) {
    console.log('Waiting for 6 confirmations')
    await contract.deploymentTransaction().wait(6)
    await verifyContract(contract.target)
  } else {
    console.log('verification skipped..')
  }
}

async function verifyContract(contractAddress, args) {
  await hre.run('verify:verify', {
    address: contractAddress,
    constructorArguments: args
  })
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
