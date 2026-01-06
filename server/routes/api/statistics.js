let router = require('express').Router();
let Web3 = require('web3');

const web3Provider = process.env.WEB3_PROVIDER || 'https://eth.llamarpc.com';
const web3 = new Web3(new Web3.providers.HttpProvider(web3Provider));

web3.eth.getBlockNumber((error, result) => {
  if (error) {
    console.error('Web3 connection error:', error);
  } else {
    console.log('Web3 connected successfully. Latest block:', result);
  }
});

router.get('/', function(req, res, next) {
  const getBlockNumber = new Promise((resolve, reject) => {
    web3.eth.getBlockNumber((error, result) => {
      if (error) {
        console.error('Error getting block number:', error);
        return reject(error);
      }
      console.log('Block number result:', result, 'Type:', typeof result);
      const blockNum = result ? (typeof result === 'string' ? parseInt(result, 16) : result) : 0;
      resolve(blockNum);
    });
  });

  const getLatestBlock = (blockNumber) => {
    return new Promise((resolve, reject) => {
      if (blockNumber === null || blockNumber === undefined || blockNumber < 0 || blockNumber === 0) {
        return resolve(null);
      }
      web3.eth.getBlock(blockNumber, true, (error, block) => {
        if (error) {
          console.error('Error getting block:', error);
          return reject(error);
        }
        console.log('Block result:', block ? 'Block found' : 'No block');
        resolve(block);
      });
    });
  };

  const getAccounts = new Promise((resolve) => {
    web3.eth.getAccounts((error, accounts) => {
      if (error) return resolve([]);
      resolve(accounts || []);
    });
  });

  const getSyncStatus = new Promise((resolve) => {
    web3.eth.isSyncing((error, syncing) => {
      if (error || syncing === false) {
        return resolve({ syncing: false });
      }
      resolve({ syncing: true, status: syncing });
    });
  });

  Promise.all([
    getBlockNumber,
    getBlockNumber.then(getLatestBlock),
    getAccounts,
    getSyncStatus
  ])
  .then(function(results) {
    console.log('All results:', results);
    const totalBlocks = results[0] || 0;
    const latestBlock = results[1];
    const accounts = results[2] || [];
    const syncStatus = results[3];

    console.log('Total blocks:', totalBlocks);
    console.log('Latest block:', latestBlock ? 'exists' : 'null');
    console.log('Accounts:', accounts.length);

    let blockInfo = null;
    if (latestBlock && latestBlock.number !== undefined) {
      blockInfo = {
        number: latestBlock.number,
        hash: latestBlock.hash,
        parentHash: latestBlock.parentHash,
        timestamp: latestBlock.timestamp,
        transactionCount: latestBlock.transactions ? latestBlock.transactions.length : 0,
        gasUsed: latestBlock.gasUsed ? latestBlock.gasUsed.toString() : '0',
        gasLimit: latestBlock.gasLimit ? latestBlock.gasLimit.toString() : '0',
        miner: latestBlock.miner || 'N/A',
        difficulty: latestBlock.difficulty ? latestBlock.difficulty.toString() : '0'
      };
    }

    const response = {
      totalBlocks: totalBlocks,
      latestBlock: blockInfo,
      accountCount: accounts.length,
      syncStatus: syncStatus
    };

    console.log('Sending response:', JSON.stringify(response).substring(0, 200));
    return res.json(response);
  })
  .catch(function(error) {
    console.error('Error fetching blockchain statistics:', error);
    return res.status(500).json({
      errors: {
        message: 'Failed to fetch blockchain statistics',
        error: process.env.NODE_ENV === 'production' ? {} : error.message
      }
    });
  });
});

router.get('/network', function(req, res, next) {
  const getNetworkId = new Promise((resolve) => {
    if (web3.version && web3.version.getNetwork) {
      web3.version.getNetwork((error, networkId) => {
        if (error) return resolve(null);
        resolve(networkId);
      });
    } else {
      resolve(null);
    }
  });

  const getNodeVersion = new Promise((resolve) => {
    if (web3.version && web3.version.getNode) {
      web3.version.getNode((error, version) => {
        if (error) return resolve(null);
        resolve(version);
      });
    } else {
      resolve(null);
    }
  });

  const checkConnection = new Promise((resolve) => {
    web3.eth.getBlockNumber((error) => {
      resolve(!error);
    });
  });

  Promise.all([getNetworkId, getNodeVersion, checkConnection])
  .then(function(results) {
    return res.json({
      networkId: results[0],
      nodeVersion: results[1],
      isListening: results[2]
    });
  })
  .catch(function(error) {
    console.error('Error fetching network info:', error);
    return res.json({
      networkId: null,
      nodeVersion: null,
      isListening: false
    });
  });
});

module.exports = router;

