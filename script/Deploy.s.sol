// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "forge-std/console2.sol";

import "../src/TechCrushToken.sol";
import "../src/TokenAirdrop.sol";

contract DeployScript is Script {
    address[] public recipients = [
        address(0x70997970C51812dc3a01088E2D6cF4d2aC3Adf83),
        address(0x3C44CdDdb6a900fa2B585475550f72564a37F2e2),
        address(0x90F79Bf6eb2C4f870365e78569C2B06fCdDECE87),
        address(0x14dC79964da2C08b23698B3D3cc7Ca32193d9955),
        address(0x23618e81E3f5cdF7f54C3d65f7FBc0aBf5B21E8f)
    ];

    uint256[] public amounts = [
        100 ether,
        200 ether,
        300 ether,
        300 ether,
        300 ether
    ];

    uint256 public constant TOTAL_AIRDROP_AMOUNT = 1200 ether;

    function run() external {
        // 🔒 Safety check
        require(
            recipients.length == amounts.length,
            "Recipients and amounts length mismatch"
        );

        vm.startBroadcast();

        console2.log("Starting deployment...");

        // 1️⃣ Deploy Token
        TechCrushToken token = new TechCrushToken(msg.sender);
        console2.log("Token deployed at:", address(token));

        // 2️⃣ Deploy Airdrop
        TokenAirdrop airdrop = new TokenAirdrop(address(token));
        console2.log(" Airdrop deployed at:", address(airdrop));

        // 3️⃣ Check balances before funding
        console2.log(
            "Deployer token balance:",
            token.balanceOf(msg.sender)
        );

        // 4️⃣ Fund airdrop contract
        token.transfer(address(airdrop), TOTAL_AIRDROP_AMOUNT);
        console2.log(
            "Airdrop funded with:",
            TOTAL_AIRDROP_AMOUNT / 1 ether,
            "TCT"
        );

        console2.log(
            "Airdrop contract balance:",
            token.balanceOf(address(airdrop))
        );

        // 5️⃣ Execute airdrop
        airdrop.airdrop(recipients, amounts);
        console2.log(" Airdrop executed successfully");

        vm.stopBroadcast();

        console2.log("Script completed");
    }
}
