pragma solidity ^0.8.0;

contract Owner {
    address private _owner;

    constructor() {
        _owner = msg.sender;
    }

    function getOwner() public view returns (address) {
        return _owner;
    }

    function changeOwner(address newOwner) public {
        require(msg.sender == _owner, "Only owner can change owner");
        require(newOwner != address(0), "New owner cannot be zero address");
        _owner = newOwner;
    }
}
