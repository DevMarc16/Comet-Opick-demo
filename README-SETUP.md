# AI Smart Contract Auditor with Comet Opik

## Overview
This is an AI-powered smart contract security auditor that uses Claude AI to analyze Solidity contracts for vulnerabilities and security issues. All LLM interactions are traced and monitored using Comet Opik for observability and evaluation.

## Features
- 🔍 Detects 15+ types of security vulnerabilities
- 🤖 Powered by Claude 3.5 Sonnet
- 📊 Real-time tracing with Comet Opik
- 🎯 Severity classification (Critical/High/Medium/Low/Info)
- 💡 Actionable recommendations for fixes
- 📈 Summary statistics and overall risk assessment

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory:

```env
# Anthropic API Configuration
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Comet Opik Configuration
OPIK_API_KEY=your_opik_api_key_here
OPIK_PROJECT_NAME=smart-contract-auditor
OPIK_WORKSPACE_NAME=your_workspace_name

# Optional: Set to 'true' to use local Opik instance
OPIK_USE_LOCAL=false
```

### 3. Get API Keys

#### Anthropic API Key
1. Visit [Anthropic Console](https://console.anthropic.com/)
2. Create an account or sign in
3. Navigate to API Keys section
4. Create a new API key

#### Comet Opik API Key
1. Visit [Comet.com](https://www.comet.com/)
2. Sign up for a free account
3. Go to your workspace settings
4. Navigate to API Keys or visit: https://comet.com/opik/your-workspace-name/get-started
5. Copy your API key

### 4. Run the Application
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Paste Contract Code**: Copy and paste your Solidity smart contract code into the text area
2. **Click Audit**: Press the "Audit Smart Contract" button
3. **Review Results**: Examine the detected vulnerabilities, their severity, and recommendations
4. **Monitor in Opik**: Visit your Opik dashboard to see traces and analytics

## Vulnerability Detection

The auditor checks for:
- Reentrancy vulnerabilities
- Integer overflow/underflow
- Access control issues
- Front-running vulnerabilities
- Timestamp dependence
- Gas limit issues
- DoS vulnerabilities
- Delegate call vulnerabilities
- Unchecked external calls
- Storage collision
- Uninitialized storage pointers
- Floating pragma
- Outdated compiler versions
- Missing event emissions
- Centralization risks

## Opik Integration Features

- **Trace Tracking**: Every audit request is traced from start to finish
- **Span Monitoring**: Individual Claude API calls are tracked as spans
- **Token Usage**: Monitors input/output token consumption
- **Performance Metrics**: Tracks response times and latency
- **Error Logging**: Captures and categorizes errors
- **Tagging**: Organizes traces by severity and status
- **Evaluation Ready**: Data structured for ML evaluation pipelines

## Development

### Project Structure
```
src/
├── app/
│   ├── api/
│   │   └── audit/
│   │       └── route.ts      # API endpoint for contract analysis
│   ├── page.tsx              # Main UI component
│   └── layout.tsx            # App layout
└── lib/
    └── opik.ts               # Opik client wrapper
```

### Testing with Sample Contract

Here's a vulnerable contract for testing:

```solidity
pragma solidity ^0.8.0;

contract VulnerableBank {
    mapping(address => uint) public balances;
    
    function deposit() public payable {
        balances[msg.sender] += msg.value;
    }
    
    function withdraw(uint _amount) public {
        require(balances[msg.sender] >= _amount);
        
        (bool sent, ) = msg.sender.call{value: _amount}("");
        require(sent, "Failed to send Ether");
        
        balances[msg.sender] -= _amount;
    }
}
```

This contract has a critical reentrancy vulnerability that the auditor should detect.

## Troubleshooting

### API Key Issues
- Ensure your `.env.local` file is in the root directory
- Verify API keys are correct and have proper permissions
- Check that environment variables are loaded (restart dev server)

### Opik Connection
- If using local Opik, ensure it's running on the correct port
- Check network connectivity to Comet cloud services
- Verify workspace and project names match your Opik configuration

## License
MIT