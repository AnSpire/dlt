import { useState, useEffect } from "react";
import Block from "./Block";

function BlockExplorer({ provider }) {
  const [blockNumber, setBlockNumber] = useState(0);

  useEffect(() => {
    async function getBlockNumber() {
      try {
        const latestBlockNum = await provider.getBlockNumber();
        console.log("Latest block:", latestBlockNum);
        setBlockNumber(latestBlockNum);
      } catch (err) {
        console.error("Ошибка при получении номера блока:", err);
      }
    }

    getBlockNumber();

    // Обновляем каждые 10 секунд
    const interval = setInterval(getBlockNumber, 10000);
    return () => clearInterval(interval);
  }, [provider]);

  if (!blockNumber) return <div>Загрузка номеров блоков...</div>;

  return (
    <div className="container">
      <h1>Block Explorer</h1>
      <Block blocknum={blockNumber} provider={provider} />
      <Block blocknum={blockNumber - 1} provider={provider} />
      <Block blocknum={blockNumber - 2} provider={provider} />
    </div>
  );
}

export default BlockExplorer;
