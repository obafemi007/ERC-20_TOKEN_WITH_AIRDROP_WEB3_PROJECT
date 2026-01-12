// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "../src/TechCrushToken.sol";
import "../src/TokenAirdrop.sol";

contract AirdropTest is Test {

    TechCrushToken token;
    TokenAirdrop airdrop;

    address user1 = address(0x1);
    address user2 = address(0x2);
    address user3 = address(0x3);
    address user4 = address(0x4);
    address user5 = address(0x5);
    address attacker = address(0x6);

    // Using a readable alias for 10^18 (ether)
    uint256 constant ETHER = 1e18; 

    function setUp() public {
        //  The Token constructor likely requires an initial supply recipient.
        // We pass 'address(this)' (the test contract address) which will be the minter/owner.
        token = new TechCrushToken(address(this)); 
        airdrop = new TokenAirdrop(address(token));
        
        // Transfer 1000 ETHER worth of tokens from the owner (address(this))
        // to the Airdrop contract.
        token.transfer(address(airdrop), 1000 * ETHER);
    }

    function testNormalTransfer() public {
        token.transfer(user1, 100 * ETHER);
        assertEq(token.balanceOf(user1), 100 * ETHER);
    }

    function testAirdropFiveAddresses() public {
        //  Using dynamic arrays (address[] memory) and initialize them
        address[] memory recipients = new address[](5);
        uint256[] memory amounts = new uint256[](5);

        recipients[0] = user1;
        recipients[1] = user2;
        recipients[2] = user3;
        recipients[3] = user4;
        recipients[4] = user5;

        for (uint256 i = 0; i < 5; i++) {
            amounts[i] = 10 * ETHER;
        }

        airdrop.airdrop(recipients, amounts);

        for (uint256 i = 0; i < 5; i++) {
            assertEq(token.balanceOf(recipients[i]), 10 * ETHER);
        }
    }

    function testAirdropFailsWithMismatchedArrays() public {
        //  Using dynamic arrays with different sizes to test the contract logic
        address[] memory recipients = new address[](2);
        uint256[] memory amounts = new uint256[](1);

        recipients[0] = user1;
        recipients[1] = user2;
        amounts[0] = 10 * ETHER;

        vm.expectRevert("Array length mismatch");
        airdrop.airdrop(recipients, amounts);
    }

    function testOnlyOwnerCanAirdrop() public {
        //  Using dynamic arrays 
        address[] memory recipients = new address[](1);
        uint256[] memory amounts = new uint256[](1);

        recipients[0] = user1;
        amounts[0] = 10 * ETHER;

        // Using 'attacker' address to call the function
        vm.prank(attacker); 
        vm.expectRevert();
        airdrop.airdrop(recipients, amounts);
    }
}