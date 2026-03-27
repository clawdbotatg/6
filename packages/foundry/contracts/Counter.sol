// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title Counter
 * @notice A simple counter that anyone can increment. Count starts at 0.
 */
contract Counter {
    uint256 public count;

    event Incremented(uint256 newCount);

    /**
     * @notice Increments the counter by 1.
     */
    function increment() external {
        count += 1;
        emit Incremented(count);
    }
}
