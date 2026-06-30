// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";

contract DocumentNotary is Initializable, OwnableUpgradeable {
    mapping(bytes32 => uint256) public documents;
    uint8 public version;

    function initialize() public initializer {
        __Ownable_init(msg.sender);
        version = 1;
    }

    function notarize(bytes32 docHash) external {
        require(documents[docHash] == 0, "gia notarizzato");
        documents[docHash] = block.timestamp;
    }

    function getTimestamp(bytes32 docHash) external view returns (uint256) {
        return documents[docHash];
    }
}
