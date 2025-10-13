import { useState, useEffect } from "react";
import { ethers } from "ethers";

const vmContractAddress = "0x0D17C16BB7bD73Ef868cD452A1B10D069685249f";

const abi = [
  "function symbol() view returns (string)",
  "function getVendingMachineBalance() view returns (uint)",
  "function balanceOf(address addr) view returns (uint)",
  "function purchase(uint amount) payable"
];

function VendingMachine({ provider }) {
  const [writableContract, setWritableContract] = useState(null);
  const [address, setAddress] = useState("");
  const [symbol, setSymbol] = useState("");
  const [cupsInMachine, setCupsInMachine] = useState(0);
  const [purchaseCups, setPurchaseCups] = useState("");
  const [accountCups, setAccountCups] = useState(0);

  useEffect(() => {
    if (!symbol) {
      updateVendingMachineState();
    }
    if (writableContract) {
      updateAccountCups();
    }
  }, [symbol, writableContract]);

  const setValue = (setter) => (evt) => setter(evt.target.value);

  async function updateVendingMachineState() {
    try {
      const readOnlyContract = new ethers.Contract(vmContractAddress, abi, provider);
      console.log("Read-only contract:", readOnlyContract);

      const symbol = await readOnlyContract.symbol();
      setSymbol(symbol);

      const cups = await readOnlyContract.getVendingMachineBalance();
      setCupsInMachine(cups.toString());

      console.log("Symbol:", symbol, "Cups:", cups.toString());
    } catch (err) {
      console.error("Ошибка при чтении контракта:", err);
    }
  }

  async function connectWallet(evt) {
    evt.preventDefault();
    try {
      const walletProvider = new ethers.BrowserProvider(window.ethereum);
      const signer = await walletProvider.getSigner();
      const address = await signer.getAddress();

      setAddress(address);
      console.log("Wallet address:", address);

      const writable = new ethers.Contract(vmContractAddress, abi, signer);
      setWritableContract(writable);
      console.log("Writable contract:", writable);
    } catch (err) {
      alert("Ошибка подключения кошелька: " + err.message);
    }
  }

  async function updateAccountCups() {
    try {
      const accountCups = await writableContract.balanceOf(address);
      setAccountCups(accountCups.toString());
      console.log("Account cups:", accountCups.toString());
    } catch (err) {
      alert("Ошибка при чтении баланса аккаунта: " + err.message);
    }
  }

  async function purchaseCupcakes(evt) {
    evt.preventDefault();
    try {
      console.log("Отправка транзакции...");
      const tx = await writableContract.purchase(purchaseCups, {
        value: ethers.parseUnits(purchaseCups, "gwei"), 
      });
      await tx.wait();
      console.log("Транзакция подтверждена:", tx.hash);

      updateAccountCups();
      updateVendingMachineState();
    } catch (err) {
      alert("Ошибка при покупке: " + err.message);
    }
  }

  return (
    <div className="container">
      <h1>Vending Machine</h1>
      <div className="balance">
        TOTAL: {cupsInMachine} {symbol}
      </div>

      <form>
        <input
          type="submit"
          className="button"
          value="Connect Wallet"
          onClick={connectWallet}
        />
        <label>
          Purchase Cupcakes:
          <input
            placeholder="1, 2, 3..."
            value={purchaseCups}
            onChange={setValue(setPurchaseCups)}
          />
        </label>
        <input
          type="submit"
          className="button"
          value="Purchase"
          onClick={purchaseCupcakes}
          disabled={!writableContract}
        />
      </form>

      <div className="balance">
        YOU HAVE: {accountCups} {symbol}
      </div>
    </div>
  );
}

export default VendingMachine;
