import { useState } from "react";
import { ethers } from "ethers";
import tokenAbi from "./abi/TechCrushToken.json";
import airdropAbi from "./abi/TokenAirdrop.json";

// --- DEPLOYED CONTRACT ADDRESSES (ANVIL)
const TOKEN_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const AIRDROP_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
const TOKEN_SYMBOL = "TCT"; // Added a symbol for better display

// --- Mock Components for Navigation ---

// Nav component
const Navbar = ({ activePage, setActivePage }) => (
  <nav style={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    padding: '1rem 2rem', 
    backgroundColor: '#282c34', 
    color: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  }}>
    <h1 style={{ margin: 0, fontSize: '1.5rem', color: '#61dafb' }}>TechCrush Token</h1>
    <div>
      {['Home', 'About Us', 'Contact'].map(page => (
        <button
          key={page}
          onClick={() => setActivePage(page)}
          style={{
            background: 'none',
            border: 'none',
            color: activePage === page ? '#61dafb' : 'white',
            fontWeight: activePage === page ? 'bold' : 'normal',
            cursor: 'pointer',
            marginLeft: '1.5rem',
            padding: '0.5rem',
            fontSize: '1rem',
          }}
        >
          {page}
        </button>
      ))}
    </div>
  </nav>
);

// About Us Page
const AboutUs = () => (
  <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
    <h2 style={{ color: '#282c34', borderBottom: '2px solid #61dafb', paddingBottom: '0.5rem' }}>🎯 About TechCrush Token (TCT)</h2>
    <p>The TechCrush Token ($TCT) is a custom ERC-20 token deployed on an EVM-compatible chain (currently Anvil for development). It serves as a proof-of-concept for secure token creation, deployment, and distribution mechanics, specifically focusing on large-scale airdrops.</p>
    <h3 style={{ color: '#282c34' }}>Technical Details:</h3>
    <ul>
      <li><strong>Standard:</strong> ERC-20 Compliant</li>
      <li><strong>Token Address:</strong> `{TOKEN_ADDRESS}`</li>
      <li><strong>Airdrop Contract Address:</strong> `{AIRDROP_ADDRESS}`</li>
      <li><strong>Purpose:</strong> Demonstrates secure multi-recipient token transfer using a dedicated Airdrop contract to minimize transaction costs and complexity for mass distribution events.</li>
    </ul>
  </div>
);

// Contact Page
const Contact = () => (
  <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
    <h2 style={{ color: '#282c34', borderBottom: '2px solid #61dafb', paddingBottom: '0.5rem' }}>📞 Get In Touch</h2>
    <p>If you have questions about the token implementation, smart contract security, or the airdrop mechanism, please reach out to the development team.</p>
    <h3 style={{ color: '#282c34' }}>Contact Details:</h3>
    <p>
      <strong>Email:</strong>  <a href="mailto:boypecky@gmail.com" style={{ color: '#3109e3' }}>TechCrush_WEB3_Cohort5_Group3_Project@dev.io</a>
    </p>
    <p>
      <strong> GitHub:</strong> <a href="#" style={{ color: '#0d5a34' }}>github.com/techcrush-dev</a> 
    </p>
    <p>
    <strong>Contact Address:</strong><a href="#" style={{ color: '#3109e3' }}> TechCrush Web3 Road,The Fifth Cohort Town,Group 3Suite, Four Members Floor, 050304 </a> 
    </p>
  </div>
);


// Home Page (Contains the core dApp logic)
const Home = ({ account, balance, status, connectWallet, fundAirdrop, runAirdrop }) => (
  <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
    <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
      <h2 style={{ color: '#282c34', fontSize: '2.5rem' }}>🚀  Group 3 TechCrush Capstone Project: ERC-20 Token $TCT with Airdrop </h2>
      <p style={{ fontSize: '1.1rem', color: '#555' }}>
        A living demonstration of a secure ERC-20 token and its sophisticated airdrop distribution system.
      </p>
      <hr style={{ border: '1px solid #eee', width: '50%' }}/>
    </header>

    {/* ERC20 Purpose & Plans Introduction */}
    <div style={{ 
      backgroundColor: '#e0f7fa', 
      padding: '1.5rem', 
      borderRadius: '8px', 
      marginBottom: '2rem', 
      borderLeft: '5px solid #00bcd4' 
    }}>
      <h3 style={{ marginTop: 0, color: '#00796b' }}>💡 ERC-20 Token With Airdrop -Purpose & Plans-</h3>
      <p>
        The $TCT token is designed to showcase  <strong>  secure, cost-effective, and transparent token distribution</strong>. 
        Our primary plan is to utilize the Airdrop mechanism for <strong>efficient mass distribution  </strong> to initial adopters and community members, drastically reducing individual transaction overhead 
        by bundling transfers into a single contract call.
      </p>
      <p>
        <strong><h2>Plans to Achieve:</h2></strong>
        <ul>
          <li><strong>Community Building:</strong> Distribute $TCT to reward early community participation.</li>
          <li><strong>Security Focus:</strong> Demonstrate best practices for token deployment and contract interaction.</li>
          <li><strong>Scalability:</strong> Prove the Airdrop contract's ability to handle hundreds of recipients simultaneously.</li>
        </ul>
      </p>
    </div>

    {/* Wallet Connection & DApp Interaction */}
    <div style={{ 
      backgroundColor: '#ffffff', 
      padding: '2rem', 
      borderRadius: '8px', 
      boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
    }}>
      <h3 style={{ color: '#282c34' }}>🔗 Connect and Interact</h3>
      {!account ? (
        <button 
          onClick={connectWallet}
          style={buttonStyle}
        >
          🔌 Connect MetaMask Wallet
        </button>
      ) : (
        <>
          <div style={{ marginBottom: '1.5rem', border: '1px solid #eee', padding: '1rem', borderRadius: '4px' }}>
            <p style={pStyle}><strong>Wallet:</strong> <span style={{ color: '#007bff' }}>{account}</span></p>
            <p style={pStyle}><strong>Balance:</strong> <span style={{ color: '#28a745', fontWeight: 'bold' }}>{balance} {TOKEN_SYMBOL}</span></p>
          </div>

          <h4 style={{ color: '#282c34' }}>Airdrop Operations:</h4>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <button 
              onClick={fundAirdrop}
              style={{ ...buttonStyle, backgroundColor: '#ffc107', borderColor: '#ffc107' }}
            >
              💰 Fund Airdrop Contract (100 {TOKEN_SYMBOL})
            </button>
            <button 
              onClick={runAirdrop}
              style={{ ...buttonStyle, backgroundColor: '#007bff', borderColor: '#007bff' }}
            >
              🚀 Run Airdrop (5 Recipients)
            </button>
          </div>

          {status && (
            <p style={{ 
              marginTop: '1.5rem', 
              padding: '0.75rem', 
              backgroundColor: status.includes('successful') ? '#d4edda' : status.includes('failed') ? '#f8d7da' : '#fff3cd', 
              color: status.includes('successful') ? '#155724' : status.includes('failed') ? '#721c24' : '#856404',
              borderRadius: '4px',
              border: '1px solid',
            }}>
              **Status:** {status}
            </p>
          )}
        </>
      )}
    </div>
  </div>
);

// Reusable Button Style
const buttonStyle = {
  padding: '10px 20px',
  borderRadius: '5px',
  border: '1px solid #007bff',
  backgroundColor: '#007bff',
  color: 'white',
  cursor: 'pointer',
  fontSize: '1rem',
  fontWeight: 'bold',
  transition: 'background-color 0.3s, border-color 0.3s',
};

// Reusable Paragraph Style
const pStyle = {
  margin: '0.5rem 0',
  fontSize: '1.05rem',
};


// --- MAIN APP COMPONENT ---

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState("0");
  const [status, setStatus] = useState("");

  // 🔌 CONNECT WALLET (Logic remains the same)
  async function connectWallet() {
    // ... (Your original connectWallet logic) ...
    if (!window.ethereum) {
        alert("Please install MetaMask");
        return;
    }

    try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();

        setAccount(address);

        const token = new ethers.Contract(
            TOKEN_ADDRESS,
            tokenAbi.abi,
            provider
        );

        const bal = await token.balanceOf(address);
        setBalance(ethers.formatUnits(bal, 18));
    } catch (error) {
        console.error("Wallet connection failed:", error);
        setStatus("Wallet connection failed.");
    }
  }

  // 💰 FUND AIRDROP CONTRACT (Logic remains the same)
  async function fundAirdrop() {
    // ... (Your original fundAirdrop logic) ...
    try {
        setStatus("Funding airdrop contract...");

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        const token = new ethers.Contract(
            TOKEN_ADDRESS,
            tokenAbi.abi,
            signer
        );

        const tx = await token.transfer(
            AIRDROP_ADDRESS,
            ethers.parseUnits("100", 18)
        );

        await tx.wait();
        setStatus("✅ Airdrop contract funded!");
    } catch (err) {
        console.error(err);
        setStatus("❌ Funding failed. Check console for details.");
    }
  }

  // 🚀 RUN AIRDROP (Logic remains the same)
  async function runAirdrop() {
    // ... (Your original runAirdrop logic) ...
    try {
        setStatus("Sending airdrop...");

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        const airdrop = new ethers.Contract(
            AIRDROP_ADDRESS,
            airdropAbi.abi,
            signer
        );

        // 5 RECIPIENTS & MATCHING AMOUNTS (as per original code)
        const recipients = [
            "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC",
            "0x90F79bf6EB2c4f870365E785982E1f101E93b906",
            "0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65",
            "0x9965507D1a55bcC2695C58ba16FB37d819B0A4dc",
            "0x976EA74026E726554dB657fA54763abd0C3a0aa9"
        ];

        const amounts = [
            ethers.parseUnits("10", 18),
            ethers.parseUnits("10", 18),
            ethers.parseUnits("10", 18),
            ethers.parseUnits("10", 18),
            ethers.parseUnits("10", 18)
        ];

        const tx = await airdrop.airdrop(recipients, amounts);
        await tx.wait();

        setStatus("🎉 Airdrop successful!");
    } catch (err) {
        console.error(err);
        setStatus("❌ Airdrop failed. Check console for details.");
    }
  }

  // Render the currently active page
  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return (
          <Home
            account={account}
            balance={balance}
            status={status}
            connectWallet={connectWallet}
            fundAirdrop={fundAirdrop}
            runAirdrop={runAirdrop}
          />
        );
      case 'About Us':
        return <AboutUs />;
      case 'Contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f7f9', fontFamily: 'Arial, sans-serif' }}>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
