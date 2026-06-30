// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./StudentNFT.sol";

contract NFTFactory is Ownable {
    address[] public deployedCollections;
    mapping(address => bool) public isCollection;
    uint256 public collectionCount;

    constructor() Ownable(msg.sender) {}

    function deployCollection(
        string memory name_,
        string memory symbol_,
        address newOwner
    ) external onlyOwner returns (address) {
        StudentNFT collection = new StudentNFT(name_, symbol_);
        collection.transferOwnership(newOwner);

        address addr = address(collection);
        deployedCollections.push(addr);
        isCollection[addr] = true;
        collectionCount += 1;

        return addr;
    }

    function getCollectionAt(uint256 index) external view returns (address) {
        return deployedCollections[index];
    }
}
