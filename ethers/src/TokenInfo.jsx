import { useState, useEffect } from "react";
import { ethers } from "ethers";

const tokenAddress = "0xEB2694d90Cb28bdFb793b290c3dA84484885B3B4";

const abi = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function totalSupply() view returns (uint256)",
  "function decimals() view returns (uint8)"
];

function TokenInfo({ provider }) {
  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [supply, setSupply] = useState("");
  const [decimals, setDecimals] = useState("");

  useEffect(() => {
    async function loadTokenData() {
      try {
        const contract = new ethers.Contract(tokenAddress, abi, provider);

        const n = await contract.name();
        const s = await contract.symbol();
        const d = await contract.decimals();
        const t = await contract.totalSupply();

        setName(n);
        setSymbol(s);
        setDecimals(d);
        setSupply(ethers.formatUnits(t, d));
      } catch (err) {
        console.error("Ошибка при чтении токена:", err);
      }
    }

    loadTokenData();
  }, [provider]);

  return (
    <div className="container">
      <h1>Token Info</h1>
      <p><b>Name:</b> {name}</p>
      <p><b>Symbol:</b> {symbol}</p>
      <p><b>Total Supply:</b> {supply}</p>
      <p><b>Decimals:</b> {decimals}</p>
    </div>
  );
}

export default TokenInfo;
