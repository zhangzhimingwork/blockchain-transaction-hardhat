// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Storage {
    // 事件
    event ValueStored(
        address indexed user,
        uint256 oldValue,
        uint256 newValue,
        uint256 timestamp
    );

    // 状态变量
    uint256 private value;

    function setValue(uint256 newValue) external {
        uint256 oldValue = value;
        value = newValue;
        emit ValueStored(msg.sender, oldValue, newValue, block.timestamp);
    }

    function getValue() external view returns (uint256) {
        return value;
    }
}
