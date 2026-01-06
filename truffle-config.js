const Web3 = require('web3');

module.exports = {
  migrations_directory: "./migrations",
  networks: {
    development: {
      provider: () => new Web3.providers.HttpProvider('https://eth.llamarpc.com'),
      network_id: 1,
      gas: 3000000,
      gasPrice: 10000000000
    },
    testnet: {
      provider: () => new Web3.providers.HttpProvider('https://eth.llamarpc.com'),
      network_id: 1,
      gas: 3000000,
      gasPrice: 10000000000
    },
    mainnet: {
      provider: () => new Web3.providers.HttpProvider('https://eth.llamarpc.com'),
      network_id: 1,
      gas: 3000000,
      gasPrice: 10000000000
    }
  }
};
