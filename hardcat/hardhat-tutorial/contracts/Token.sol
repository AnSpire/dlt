//SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;

contract Token {
    // Название и символ токена
    string public name = "My Hardhat Token";
    string public symbol = "MHT";

    // Количество токенов
    uint256 public totalSupply = 1000000;

    // Адрес владельца контракта
    address public owner;

    // Баланс каждого адреса
    mapping(address => uint256) public balances;

    // Событие для отслеживания переводов
    event Transfer(address indexed _from, address indexed _to, uint256 _value);

    constructor() {
        // Все токены получает создатель контракта
        owner = msg.sender;
        balances[msg.sender] = totalSupply;
    }

    // Перевод токенов другому адресу
    function transfer(address to, uint256 amount) external {
        require(balances[msg.sender] >= amount, "Not enough tokens");

        balances[msg.sender] -= amount;
        balances[to] += amount;

        emit Transfer(msg.sender, to, amount);
    }

    // Узнать баланс
    function balanceOf(address account) external view returns (uint256) {
        return balances[account];
    }
}
