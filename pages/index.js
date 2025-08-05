import { useState } from 'react';

export default function Home() {
  const [privateKey, setPrivateKey] = useState('');
  const [rpcUrl, setRpcUrl] = useState('');
  const [amount, setAmount] = useState('');
  const [wallets, setWallets] = useState('');
  const [chainId, setChainId] = useState('8453');
  const [log, setLog] = useState('');
  const [balance, setBalance] = useState('');

  const handleDisperse = async () => {
    setLog('Processing...');
    const response = await fetch('/api/disperse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ privateKey, rpcUrl, amount, wallets, chainId })
    });

    if (!response.ok) {
      const errorText = await response.text();
      setLog('API Error: ' + errorText);
      return;
    }

    const data = await response.json();
    setLog(data.message);
  };

  const checkBalance = async () => {
    const response = await fetch('/api/balance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ privateKey, rpcUrl })
    });

    const data = await response.json();
    setBalance(data.balance);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Multi-Chain Token Disperse</h1>
      <textarea placeholder="Wallet Addresses (one per line)" rows="10" cols="50" value={wallets} onChange={(e) => setWallets(e.target.value)} />
      <br />
      <input type="text" placeholder="RPC URL" value={rpcUrl} onChange={(e) => setRpcUrl(e.target.value)} />
      <br />
      <input type="text" placeholder="Private Key" value={privateKey} onChange={(e) => setPrivateKey(e.target.value)} />
      <br />
      <input type="text" placeholder="Amount in Native Token" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <br />
      <select value={chainId} onChange={(e) => setChainId(e.target.value)}>
        <option value="8453">Base Mainnet</option>
        <option value="1">Ethereum Mainnet</option>
        <option value="137">Polygon</option>
        <option value="10">Optimism</option>
        <option value="42161">Arbitrum</option>
        <option value="7777777">Zora Mainnet</option>
        <option value="56">BNB Chain</option>
      </select>
      <br />
      <button onClick={handleDisperse}>Disperse</button>
      <button onClick={checkBalance}>Check Balance</button>
      <pre>Balance: {balance} ETH</pre>
      <pre>{log}</pre>
    </div>
  );
}