import TokenComponent from "./TokenComponent";
import TransactionComponent from "./TransactionComponent";
import WalletComponent from "./WalletComponent";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="flex flex-col items-center justify-center">
        <TokenComponent /> 
        <TransactionComponent />
      </div>
      <WalletComponent />
    </main>
  );
}
