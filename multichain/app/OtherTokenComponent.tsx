"use client";

import { useState } from "react";
import { getContract, Address } from "viem";
import { erc20Abi } from "./erc20abi";
import { ConnectWalletClient } from "./client";

export default function OtherTokenComponent() {
  const [address, setAddress] = useState("");
  const [userAddress, setUserAddress] = useState("");

  const setValue = (fn: any) => (e: any) => fn(e.target.value);

  async function handleClick() {
    try {
      const walletClient = ConnectWalletClient();

      const contract = getContract({
        address: address as Address,
        abi: erc20Abi,
        client: walletClient,
      });

      const name = await contract.read.name();
      const symbol = await contract.read.symbol();
      const supply = await contract.read.totalSupply();
      const balance = await contract.read.balanceOf([userAddress as Address]);

      alert(
        `Name: ${name}\nSymbol: ${symbol}\nTotal supply: ${supply}\nUser balance: ${balance}`
      );
    } catch (err) {
      alert(`Ошибка: ${err}`);
    }
  }

  return (
    <div className="card">
      <h2 className="font-bold mb-2">ERC-20 Token Info</h2>

      <label>
        Contract Address:
        <input
          value={address}
          onChange={setValue(setAddress)}
          placeholder="ERC20 Address"
        />
      </label>

      <label>
        User Address:
        <input
          value={userAddress}
          onChange={setValue(setUserAddress)}
          placeholder="Wallet Address"
        />
      </label>

      <button
        onClick={handleClick}
        className="px-8 py-2 rounded-md mt-4 bg-purple-500 text-white"
      >
        Read Token
      </button>
    </div>
  );
}
