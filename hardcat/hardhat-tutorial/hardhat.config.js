require("@nomicfoundation/hardhat-ethers");
require("@nomicfoundation/hardhat-ignition-ethers");

module.exports = {
  solidity: "0.8.0",
  networks: {
    hardhat: {
      chainId: 31337
    }
  }
};
