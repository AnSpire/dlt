import React, { useState, useEffect } from "react";

function Block({ blocknum, provider }) {
  const [open, setOpen] = useState(false);
  const [block, setBlock] = useState(null);

  function toggle() {
    setOpen(!open);
  }

  useEffect(() => {
    async function getBlock() {
      try {
        const blockInfo = await provider.getBlock(blocknum);
        console.log("Block info:", blockInfo);
        setBlock(blockInfo);
      } catch (err) {
        console.error("Ошибка при получении блока:", err);
      }
    }

    if (!block && blocknum > 0) {
      getBlock();
    }
  }, [blocknum, provider, block]);

  return (
    <div>
      <hr />
      <button onClick={toggle}>Block #{blocknum}</button>
      {open && block && (
        <div style={{ marginLeft: "20px" }}>
          <p><b>Block hash:</b> {block.hash}</p>
          <p><b>Parent hash:</b> {block.parentHash}</p>
          <p><b>Transactions:</b> {block.transactions?.length}</p>
        </div>
      )}
    </div>
  );
}

export default Block;
