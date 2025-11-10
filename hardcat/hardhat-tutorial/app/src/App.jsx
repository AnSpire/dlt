import { useState } from "react";
import "./App.css";
import { ethers } from "ethers";

function App() {
  const [account, setAccount] = useState("");
  const [tokens, setTokens] = useState("no");
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);

  const provider = new ethers.providers.Web3Provider(window.ethereum);

  const ABI = [
    "function balanceOf(address owner) view returns (uint256)",
    "function decimals() view returns (uint8)",
    "function symbol() view returns (string)",
    "function transfer(address to, uint amount) returns (bool)",
    "event Transfer(address indexed from, address indexed to, uint amount)"
  ];

  const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  async function connectWallet() {
    try {
      const accounts = await provider.send("eth_requestAccounts", []);
      const current = accounts[0];
      setAccount(current);
      const signer = provider.getSigner();
      setSigner(signer);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
      setContract(contract);
      console.log("Wallet connected:", current);
    } catch (err) {
      console.error("Wallet connection error:", err);
    }
  }

  // --- UPDATE BALANCE ---
  async function updateAccount() {
    if (!contract || !account) return;
    const balance = await contract.balanceOf(account);
    setTokens(balance.toString());
  }

  // --- TRANSFER TOKENS ---
  async function transferToken() {
    const address = document.getElementById("address").value;
    const amount = document.getElementById("amount").value;

    if (!contract || !signer || !account)
      return alert("Сначала нажми Connect Wallet");

    try {
      const tx = await contract.transfer(address, amount);
      console.log("Transaction:", tx);
      await tx.wait();
      updateAccount();
      alert("Transfer completed");
    } catch (err) {
      console.error(err);
      alert("Ошибка перевода: " + err.message);
    }
  }

  return (
    <>
      <h1>Token vending machine</h1>

      <h3>Account: {account || "Not connected"}</h3>
      <h3>Balance: {tokens}</h3>

      <button onClick={connectWallet}>Connect Wallet</button>
      <button onClick={updateAccount}>Update Balance</button>

      <div>
        <label>
          Send to:
          <input type="text" id="address" placeholder="0x..." />
        </label>

        <label>
          Amount:
          <input type="text" id="amount" placeholder="100" />
        </label>

        <button onClick={transferToken}>Transfer</button>
      </div>
    </>
  );
}

export default App;
