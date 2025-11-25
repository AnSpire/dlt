"use client";

import { useState } from "react";
import { ConnectWalletClient, ConnectPublicClient } from "./client";

export default function WalletComponent() {
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<bigint>(BigInt(0));


  async function handleClick() {
    try {
      const walletClient = ConnectWalletClient();
      const publicClient = ConnectPublicClient();

      const [addr] = await walletClient.getAddresses();
      const bal = await publicClient.getBalance({ address: addr });

      setAddress(addr);
      setBalance(bal);
    } catch (error: any) {
      alert(`Failed: ${error.message || error}`);
    }
  }

  return (
    <div className="card flex flex-col gap-4 p-4">
      <Status address={address} balance={balance} />

      <button
        className="px-8 py-2 rounded-md flex items-center justify-center bg-blue-600 text-white"
        onClick={handleClick}
      >
        Connect Wallet
      </button>
    </div>
  );
}

function Status({
  address,
  balance,
}: {
  address: string | null;
  balance: bigint;
}) {
  if (!address) {
    return (
      <div className="flex items-center gap-3">
        <div className="border bg-red-600 border-red-600 rounded-full w-3 h-3" />
        <div>Disconnected</div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 w-full">
      <div className="border bg-green-500 border-green-500 rounded-full w-3 h-3" />
      <div className="text-sm">
        <b>{address}</b> <br />
        <b>Balance:</b> {balance.toString()} Wei
      </div>
    </div>
  );
}
