// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/*
 IMPORTS
 These come from OpenZeppelin, a trusted smart contract library
*/
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/*
 ERC20 Token Contract
*/
contract TechCrushToken is ERC20, Ownable {

    /*
     Constructor runs ONCE when the contract is deployed.
     It requires an 'owner' address to be passed in.
    */
    constructor(address owner) 
        ERC20("TechCrush Airdrop Token", "TCT") 
        Ownable(owner) 
    {
        /*
         Mint 1,000,000 tokens to the deployer (msg.sender)
         ERC20 uses 18 decimals by default
        */
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }
}