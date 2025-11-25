"use client";
import { getContract, Address } from "viem";
import { contractAbi } from "./abi";
import { ConnectWalletClient } from "./client";
import { useState } from "react";

export default function TokenComponent() {
  const [contractAddress, setContractAddress] = useState("");
  const [tokenId, setTokenId] = useState("");
  const walletClient = ConnectWalletClient();

  const setValue = (setter: any) => (evt: any) => setter(evt.target.value);

  async function buttonClick() {
    try {
      const checkedAddress = contractAddress as Address;
      const contract = getContract({
        address: checkedAddress,
        abi: contractAbi,
        client: walletClient,
      });

      console.log("Connected to Contract: ", contract);

      const symbol = await contract.read.symbol();
      const name = await contract.read.name();
      const token_id = BigInt(tokenId);

      const owner = await contract.read.ownerOf([token_id]);

      alert(`Symbol: ${symbol}\nName: ${name}\nOwner of token_id = ${token_id}: ${owner}`);

    } catch (err) {
      console.error(err);
      alert("Error: " + (err as any).message);
    }
  }

  return (
    <div className="card flex flex-col gap-4 p-4">
      <label>
        Address:
        <input
          placeholder="Smart Contract Instance"
          value={contractAddress}
          onChange={setValue(setContractAddress)}
          className="border px-2 py-1 ml-2"
        />
      </label>

      <label>
        Token Id:
        <input
          placeholder="1"
          value={tokenId}
          onChange={setValue(setTokenId)}
          className="border px-2 py-1 ml-2"
        />
      </label>

      <button
        className="px-8 py-2 rounded-md bg-blue-600 text-white"
        onClick={buttonClick}
      >
        Token Info
      </button>
    </div>
  );
}
