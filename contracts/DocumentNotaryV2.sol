// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./DocumentNotary.sol";

contract DocumentNotaryV2 is DocumentNotary {
    mapping(bytes32 => address) public notarizedBy;

    function notarizeWithAuthor(bytes32 docHash) external {
        require(documents[docHash] == 0, "gia notarizzato");
        documents[docHash] = block.timestamp;
        notarizedBy[docHash] = msg.sender;
    }

    function setVersion(uint8 newVersion) external onlyOwner {
        version = newVersion;
    }
}
