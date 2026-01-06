import React, { Component } from 'react';
import './style.css';

class BlockchainStats extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      error: null,
      stats: null,
      networkInfo: null
    };
  }

  componentDidMount() {
    this.fetchStatistics();
    this.refreshInterval = setInterval(() => {
      this.fetchStatistics();
    }, 10000);
  }

  componentWillUnmount() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }

  fetchStatistics = () => {
    this.setState({ loading: true, error: null });

    Promise.all([
      fetch('http://localhost:3001/api/statistics'),
      fetch('http://localhost:3001/api/statistics/network').catch(() => null)
    ])
    .then(([statsResponse, networkResponse]) => {
      if (!statsResponse.ok) {
        throw new Error(`HTTP error! status: ${statsResponse.status}`);
      }
      return Promise.all([
        statsResponse.json(),
        networkResponse ? networkResponse.json() : null
      ]);
    })
    .then(([stats, networkInfo]) => {
      this.setState({
        loading: false,
        stats: stats,
        networkInfo: networkInfo,
        error: null
      });
    })
    .catch((error) => {
      console.error('Error fetching blockchain statistics:', error);
      this.setState({
        loading: false,
        error: error.message || 'Failed to fetch blockchain statistics',
        stats: null,
        networkInfo: null
      });
    });
  }

  formatTimestamp = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleString();
  }

  formatNumber = (num) => {
    if (num === null || num === undefined) return 'N/A';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  formatGas = (gas) => {
    if (!gas) return '0';
    return this.formatNumber(gas);
  }

  render() {
    const { loading, error, stats, networkInfo } = this.state;

    if (loading && !stats) {
      return (
        <div className="BlockchainStats">
          <div className="app-header">
            <h2>Blockchain Statistics</h2>
            <div className="loader">
              <svg width="48" height="48" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" version="1.1">
                <path d="M 150,0 a 150,150 0 0,1 106.066,256.066 l -35.355,-35.355 a -100,-100 0 0,0 -70.711,-170.711 z" fill="#76f19a">
                  <animateTransform attributeName="transform" attributeType="XML" type="rotate" from="0 150 150" to="360 150 150" begin="0s" dur=".5s" fill="freeze" repeatCount="indefinite"></animateTransform>
                </path>
              </svg>
              <h3>Loading blockchain statistics...</h3>
            </div>
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="BlockchainStats">
          <div className="app-header">
            <h2>Blockchain Statistics</h2>
            <div className="error-container">
              <div className="error-message">
                <h3>Error Loading Statistics</h3>
                <p>{error}</p>
                <button onClick={this.fetchStatistics} className="retry-button">
                  Retry
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="BlockchainStats">
        <div className="app-header">
          <h2>Blockchain Statistics</h2>
          
          {stats && (
            <div className="stats-container">
              <div className="stats-section">
                <h3>Overview</h3>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-label">Total Blocks</div>
                    <div className="stat-value">{this.formatNumber(stats.totalBlocks)}</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label">Accounts</div>
                    <div className="stat-value">{this.formatNumber(stats.accountCount)}</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label">Sync Status</div>
                    <div className="stat-value">
                      {stats.syncStatus.syncing ? 'Syncing...' : 'Synced'}
                    </div>
                  </div>
                </div>
              </div>

              {stats.latestBlock && (
                <div className="stats-section">
                  <h3>Latest Block (#{this.formatNumber(stats.latestBlock.number)})</h3>
                  <div className="block-details">
                    <div className="detail-row">
                      <span className="detail-label">Hash:</span>
                      <span className="detail-value hash">{stats.latestBlock.hash}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Parent Hash:</span>
                      <span className="detail-value hash">{stats.latestBlock.parentHash}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Timestamp:</span>
                      <span className="detail-value">{this.formatTimestamp(stats.latestBlock.timestamp)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Transactions:</span>
                      <span className="detail-value">{this.formatNumber(stats.latestBlock.transactionCount)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Gas Used:</span>
                      <span className="detail-value">{this.formatGas(stats.latestBlock.gasUsed)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Gas Limit:</span>
                      <span className="detail-value">{this.formatGas(stats.latestBlock.gasLimit)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Miner:</span>
                      <span className="detail-value hash">{stats.latestBlock.miner}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Difficulty:</span>
                      <span className="detail-value">{this.formatNumber(stats.latestBlock.difficulty)}</span>
                    </div>
                  </div>
                </div>
              )}

              {networkInfo && (
                <div className="stats-section">
                  <h3>Network Information</h3>
                  <div className="block-details">
                    <div className="detail-row">
                      <span className="detail-label">Network ID:</span>
                      <span className="detail-value">{networkInfo.networkId || 'N/A'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Node Version:</span>
                      <span className="detail-value">{networkInfo.nodeVersion || 'N/A'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Status:</span>
                      <span className="detail-value">
                        {networkInfo.isListening ? 'Connected' : 'Disconnected'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="refresh-section">
                <button onClick={this.fetchStatistics} className="refresh-button" disabled={loading}>
                  {loading ? 'Refreshing...' : 'Refresh Statistics'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default BlockchainStats;






