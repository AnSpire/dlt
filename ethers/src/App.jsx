import { useEffect, useState } from "react";
import { ethers } from "ethers";
import "./App.css";
import TokenInfo from "./TokenInfo";
import BalanceReader from "./BalanceReader";
import BlockExplorer from "./BlockExplorer";
import VendingMachine from "./VendingMachine";

function App() {
  const [provider, setProvider] = useState(null);
  const [network, setNetwork] = useState(null);

  useEffect(() => {
    async function init() {
      const providerUrl = "https://ethereum-sepolia-rpc.publicnode.com";
      const provider = new ethers.JsonRpcProvider(providerUrl);
      setProvider(provider);

      const net = await provider.getNetwork();
      setNetwork(net);
      console.log("Connected network:", net);
    }

    init();
  }, []);

  if (!provider) return <div>Loading provider...</div>;

  return (
    <div className="app-container">
      <h2>Network: {network?.name}</h2>

      <BalanceReader provider={provider} />

      <BlockExplorer provider={provider} />

      <VendingMachine provider={provider} />

      <TokenInfo provider={provider} />
    </div>
  );
}

export default App;
