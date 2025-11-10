
const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("TokenDeploy", (m) => {
  // получаем первый аккаунт сети Hardhat
  const account0 = m.getAccount(0);

  // деплой контракта Token
  const token = m.contract("Token", [], { from: account0 });

  // возвращаем контракт наружу
  return { token };
});
