# React Blockchain Application

A React-based blockchain explorer application with user authentication and real-time blockchain statistics features.

## Features

### Core Features
- **Block Explorer**: Browse and explore Ethereum blocks and transactions in real-time
- **Blockchain Statistics Dashboard**: Comprehensive real-time statistics about the Ethereum blockchain
- **User Authentication**: Sign up and login functionality with JWT tokens
- **User Profiles**: Manage user profiles and settings
- **Modern UI**: Beautiful gradient-based design with glassmorphism effects

### Blockchain Statistics Feature

A comprehensive dashboard displaying real-time blockchain statistics including:

- **Overview Metrics**
  - Total blocks count
  - Number of accounts
  - Blockchain sync status

- **Latest Block Information**
  - Block number
  - Block hash
  - Parent hash
  - Timestamp (formatted)
  - Transaction count
  - Gas used and gas limit
  - Miner address
  - Block difficulty

- **Network Information**
  - Network ID
  - Node version
  - Connection status

- **Features**
  - Auto-refresh every 10 seconds
  - Manual refresh button
  - Loading states with animated spinner
  - Error handling with retry functionality
  - Responsive design for mobile devices

## Project Structure

```
├── server/                 # Backend Node.js/Express server
│   ├── routes/
│   │   └── api/
│   │       ├── statistics.js    # Blockchain statistics API endpoint (NEW)
│   │       ├── users.js
│   │       ├── articles.js
│   │       └── profiles.js
│   ├── models/            # Mongoose models
│   ├── config/            # Configuration files
│   └── app.js             # Express app configuration
├── src/                   # React frontend
│   ├── components/
│   │   ├── BlockchainStats/      # New blockchain statistics component
│   │   │   ├── BlockchainStats.js
│   │   │   └── style.css
│   │   ├── BlockExplorer/
│   │   ├── Block/
│   │   ├── Dashboard/
│   │   └── Home/
│   ├── shared/            # Shared components (forms, buttons)
│   ├── services/          # API service functions
│   ├── reducers/          # Redux reducers
│   ├── store.js           # Redux store configuration
│   └── util/              # Utility functions
└── contracts/             # Solidity smart contracts
```

## API Endpoints

### Blockchain Statistics

#### GET `/api/statistics`
Returns comprehensive blockchain statistics.

**Response:**
```json
{
  "totalBlocks": 12345,
  "latestBlock": {
    "number": 12345,
    "hash": "0x...",
    "parentHash": "0x...",
    "timestamp": 1234567890,
    "transactionCount": 5,
    "gasUsed": "21000",
    "gasLimit": "8000000",
    "miner": "0x...",
    "difficulty": "2000000000000"
  },
  "accountCount": 10,
  "syncStatus": {
    "syncing": false
  }
}
```

#### GET `/api/statistics/network`
Returns network information.

**Response:**
```json
{
  "networkId": "1",
  "nodeVersion": "Geth/v1.15.9",
  "isListening": true
}
```

## Setup Instructions

### Prerequisites
- Node.js (v12 or higher)
- npm or yarn
- MongoDB (for user data)
- Internet connection (for public blockchain provider)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd test-mtng-active-workplaces-2
```

2. **Install root dependencies**
```bash
npm install
```

3. **Install server dependencies**
```bash
cd server
npm install
cd ..
```

### Configuration

1. **Environment Variables** (Optional)

Create a `.env` file in the server directory:
```
PORT=3001
MONGODB_URI=mongodb://localhost/conduit
WEB3_PROVIDER=https://eth.llamarpc.com
SECRET=your-secret-key-here
NODE_ENV=development
```

**Note:** The application uses a public Ethereum provider by default (`https://eth.llamarpc.com`), so no local blockchain node is required.

### Running the Application

1. **Start MongoDB** (if not running)
```bash
mongod
```

2. **Start the backend server**
```bash
cd server
npm start
```

3. **Start the frontend** (in a new terminal)
```bash
npm start
```

The React development server will start. Access the app at `http://localhost:3000`.

**Note**: The application now uses a public Web3 provider by default, so you don't need to run Geth locally. All components connect to Ethereum mainnet via the public provider.

## Usage

### Accessing Blockchain Statistics

1. Navigate to the Statistics page by:
   - Clicking the "Statistics" link in the navigation menu
   - Or directly visiting `http://localhost:3000/statistics`

2. The dashboard will automatically:
   - Fetch the latest blockchain statistics
   - Refresh every 10 seconds
   - Display loading states during fetch
   - Show error messages if the blockchain connection fails

3. Manual refresh is available via the "Refresh Statistics" button

### Block Explorer

- Navigate to `/explorer` to view the latest blocks
- Click on any block hash to view detailed block information
- Blocks are automatically polled every 5 seconds

## Recent Changes and Improvements

### New Features Added

1. **Blockchain Statistics API Endpoint** (`/api/statistics`)
   - Created new endpoint in `server/routes/api/statistics.js`
   - Returns total blocks, latest block info, account count, and sync status
   - Includes network information endpoint

2. **Blockchain Statistics React Component**
   - Created `src/components/BlockchainStats/BlockchainStats.js`
   - Beautiful UI with modern gradient design
   - Auto-refresh functionality
   - Loading and error states
   - Responsive design

3. **Public Web3 Provider Integration**
   - Updated all components to use public provider (`https://eth.llamarpc.com`)
   - No local Geth node required
   - Consistent provider across all components

4. **Modern UI Design**
   - Gradient background (purple theme)
   - Glassmorphism effects (frosted glass cards)
   - Smooth animations and transitions
   - Improved typography and spacing
   - Hover effects and interactive elements
   - Responsive mobile design

### Bug Fixes and Improvements

1. **Geth Command Compatibility**
   - **Issue**: Deprecated `--testnet` flag causing startup failure
   - **Fix**: Removed Geth from npm start script (using public provider instead)
   - **Issue**: Deprecated `--syncmode light` flag
   - **Fix**: Not needed with public provider
   - **Issue**: Deprecated `--rpc` flag
   - **Updated**: All components now use public HTTP provider

2. **Web3 Subscribe Error**
   - **Issue**: `web3.eth.subscribe is not a function` error in BlockExplorer
   - **Fix**: Removed subscription code and implemented polling mechanism
   - **Reason**: HTTP providers don't support subscriptions in web3 0.14.0
   - **Result**: BlockExplorer now polls for new blocks every 5 seconds

3. **Fetch Module Error**
   - **Issue**: `Module not found: Can't resolve 'dns'` error
   - **Fix**: Removed Node.js-specific `fetch` import from BlockchainStats component
   - **Reason**: Browser uses native fetch (polyfilled by whatwg-fetch)

4. **Web3 API Compatibility**
   - **Issue**: Raw JSON-RPC responses (`{"jsonrpc":"2.0","id":2,"result":"0x0"}`)
   - **Fix**: Converted all web3 calls to use callback-style (required for web3 0.14.0)
   - **Result**: Proper error handling and data processing

5. **BlockExplorer Component**
   - **Fix**: Converted synchronous web3 calls to async callbacks
   - **Fix**: Added proper interval cleanup on component unmount
   - **Fix**: Improved error handling for block fetching

6. **Block Component**
   - **Fix**: Converted synchronous `getBlock` to async callback
   - **Fix**: Improved error handling

7. **Web3 Provider Updates**
   - **Updated**: All frontend components to use public provider
   - **Updated**: Backend statistics API to use public provider
   - **Updated**: Truffle configuration for contract deployment
   - **Updated**: getWeb3 utility to use public provider as fallback

8. **Code Quality**
   - Removed all comments from code files
   - Cleaned up unused imports
   - Improved code structure and organization

9. **UI/UX Improvements**
   - Modern gradient design throughout
   - Smooth fade-in animations
   - Staggered card animations
   - Improved button styling with gradients
   - Better error message display
   - Enhanced mobile responsiveness

## Dependencies

### Backend
- `express`: Web framework
- `mongoose`: MongoDB ODM
- `passport`: Authentication middleware
- `jsonwebtoken`: JWT token generation
- `web3`: Ethereum JavaScript API
- `dotenv`: Environment variable management

### Frontend
- `react`: UI library
- `react-router-dom`: Routing
- `redux`: State management
- `web3`: Ethereum JavaScript API
- `whatwg-fetch`: Fetch API polyfill

## Development Notes

### Web3 Version
This project uses Web3.js version 0.14.0, which has some limitations:
- HTTP providers don't support subscriptions (use polling instead)
- Must use callback-style API calls, not promises
- Some newer APIs may not be available

### Blockchain Connection
The application connects to a public Ethereum provider (`https://eth.llamarpc.com`) by default. This means:
- No local Ethereum node (Geth) is required
- The application connects directly to Ethereum mainnet
- All components use the same public provider
- Real blockchain data is displayed

### Public Provider Options
You can change the provider by setting the `WEB3_PROVIDER` environment variable:
- `https://eth.llamarpc.com` (default)
- `https://ethereum.publicnode.com`
- `https://cloudflare-eth.com`
- `https://1rpc.io/eth`

## Troubleshooting

### Statistics page shows "Failed to fetch blockchain statistics"
- Check that the server is running on port 3001
- Verify internet connection (public provider requires network access)
- Check server console for Web3 connection errors
- Try a different public provider if needed (update `WEB3_PROVIDER` in `.env`)

### Block Explorer shows no blocks
- Check browser console for errors
- Verify the public provider is accessible
- Wait a few seconds for the initial data fetch
- Mainnet may have high block numbers - ensure the provider is working

### Server fails to start
- Verify MongoDB is running
- Check port 3001 is not in use
- Ensure all dependencies are installed (`npm install` in both root and server directories)
- Check for Node.js version compatibility

### "Module not found" errors
- Run `npm install` in the project root
- Run `npm install` in the `server` directory
- Clear `node_modules` and reinstall if issues persist

### Web3 connection issues
- Verify the public provider URL is accessible
- Check network connectivity
- Review server console logs for detailed error messages
- Try an alternative public provider

## Contributing

1. Follow the existing code style
2. Ensure all new features include error handling
3. Test with the public blockchain provider
4. Update this README for any new features
5. Maintain clean, comment-free code (per project standards)


