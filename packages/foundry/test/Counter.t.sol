// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "../contracts/Counter.sol";

contract CounterTest is Test {
    Counter public counter;

    event Incremented(uint256 newCount);

    function setUp() public {
        counter = new Counter();
    }

    function test_InitialCountIsZero() public view {
        assertEq(counter.count(), 0, "Initial count should be 0");
    }

    function test_Increment() public {
        counter.increment();
        assertEq(counter.count(), 1, "Count should be 1 after increment");
    }

    function test_IncrementTwice() public {
        counter.increment();
        counter.increment();
        assertEq(counter.count(), 2, "Count should be 2 after two increments");
    }

    function test_IncrementEmitsEvent() public {
        vm.expectEmit(true, true, true, true);
        emit Incremented(1);
        counter.increment();
    }

    function test_IncrementEmitsCorrectValue() public {
        counter.increment();
        vm.expectEmit(true, true, true, true);
        emit Incremented(2);
        counter.increment();
    }

    function test_AnyoneCanIncrement() public {
        address alice = makeAddr("alice");
        address bob = makeAddr("bob");

        vm.prank(alice);
        counter.increment();
        assertEq(counter.count(), 1);

        vm.prank(bob);
        counter.increment();
        assertEq(counter.count(), 2);
    }

    function testFuzz_MultipleIncrements(uint8 n) public {
        for (uint8 i = 0; i < n; i++) {
            counter.increment();
        }
        assertEq(counter.count(), uint256(n));
    }
}
