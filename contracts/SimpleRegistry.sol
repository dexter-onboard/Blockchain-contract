// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

/**
 * @title SimpleRegistry
 * @notice Minimal registry that emits events for the backend event-listener / indexer.
 */
contract SimpleRegistry {
    mapping(address => string) private _values;
    uint256 public entryCount;

    event ValueSet(address indexed account, string value, uint256 indexed entryId, uint256 timestamp);
    event ValueCleared(address indexed account, uint256 timestamp);

    function setValue(string calldata value) external {
        require(bytes(value).length > 0, "Empty value");
        _values[msg.sender] = value;
        entryCount += 1;
        emit ValueSet(msg.sender, value, entryCount, block.timestamp);
    }

    function clearValue() external {
        require(bytes(_values[msg.sender]).length > 0, "No value");
        delete _values[msg.sender];
        emit ValueCleared(msg.sender, block.timestamp);
    }

    function getValue(address account) external view returns (string memory) {
        return _values[account];
    }
}
