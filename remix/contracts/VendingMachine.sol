pragma solidity ^0.8.0;

contract VendingMachine {
    uint private balance;
    address private owner;

    constructor() {
        owner = msg.sender;
        balance = 100; 
    }

    function getVendingMachineBalance() public view returns (uint) {
        return balance;
    }

    function purchase(uint amount) public payable {
        require(msg.value >= 1e9, "Not enough ETH sent");
        require(amount > 0, "Amount must be > 0");
        require(balance >= amount, "Not enough stock available");

        balance -= amount;
    }

    function refill(uint amount) public {
        require(msg.sender == owner, "Only owner can refill");
        require(amount > 0, "Amount must be > 0");
        balance += amount;
    }
}
