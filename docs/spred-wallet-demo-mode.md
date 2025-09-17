# Spred Wallet Demo Mode

## Overview
The Spred Wallet now includes a demo mode that allows users to preview wallet functionality without being logged in. This feature provides a realistic preview of wallet features using sample data.

## Implementation Details

### How It Works
1. When the SpredWallet component loads, it checks if a user is authenticated
2. If no user is logged in, the wallet automatically switches to demo mode
3. In demo mode, sample financial data is displayed instead of real user data
4. All wallet features are accessible in demo mode, but actions show informative alerts

### Sample Data
In demo mode, the following financial data is displayed:
- Wallet Balance: ₦15,000.75
- Total Revenue: ₦8,500.50
- Total Expenditure: ₦3,200.25
- Token Balance: 1,250 tokens

### User Experience
- A prominent "DEMO MODE" banner appears at the top of the wallet screen
- All financial information is displayed as in a real account
- Action buttons (Deposit, Spred Coin, etc.) show alerts explaining the demo nature
- Transaction history is displayed normally
- Users can refresh the demo data using the pull-to-refresh gesture

### Code Implementation
The implementation adds a new state variable `isDemoMode` to track whether the wallet is in demo mode. When no user is authenticated, the wallet:
1. Sets `isDemoMode` to true
2. Populates `financialStats` with sample data
3. Renders a demo mode banner
4. Modifies button behavior to show demo alerts instead of performing real actions

### Key Features
- No authentication required to view wallet features
- Realistic financial data for demonstration purposes
- Clear visual indication of demo mode
- Informative alerts for all wallet actions
- Consistent UI/UX with real wallet functionality