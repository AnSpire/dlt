"use client";

import { useState } from "react";
import { parseGwei } from "viem";
import { ConnectWalletClient } from "./client";

export default function TransactionComponent() {
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");

  const setValue =
    (setter: any) => (evt: any) => setter(evt.target.value);

  async function handleClick() {
    try {
      const walletClient = ConnectWalletClient();
      const [address] = await walletClient.getAddresses();

      const hash = await walletClient.sendTransaction({
        account: address,
        to: recipient as `0x${string}`,
        value: parseGwei(amount),
      });


      alert(`Transaction successful.\nHash: ${hash}`);
    } catch (error: any) {
      alert(`Transaction failed: ${error.message || error}`);
    }
  }

  return (
    <div className="card flex flex-col gap-4 p-4">
      <label>
        Amount:
        <input
          placeholder="GWei"
          value={amount}
          onChange={setValue(setAmount)}
          className="border px-2 py-1 ml-2"
        />
      </label>

      <label>
        Recipient:
        <input
          placeholder="Address"
          value={recipient}
          onChange={setValue(setRecipient)}
          className="border px-2 py-1 ml-2"
        />
      </label>

      <button
        className="px-8 py-2 rounded-md bg-green-600 text-white"
        onClick={handleClick}
      >
        Send Transaction
      </button>
    </div>
  );
}
