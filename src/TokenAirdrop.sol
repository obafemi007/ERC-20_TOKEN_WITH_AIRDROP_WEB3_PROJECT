// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract TokenAirdrop is Ownable {

    IERC20 public immutable token;

    // Event emitted for each airdrop transfer
    event Airdropped(address indexed recipient, uint256 amount);

    constructor(address _tokenAddress) Ownable(msg.sender) {
        token = IERC20(_tokenAddress);
    }

    function airdrop(
        address[] calldata recipients,
        uint256[] calldata amounts
    ) external onlyOwner {

        require(recipients.length == amounts.length, "Array length mismatch");

        uint256 length = recipients.length;

        for (uint256 i = 0; i < length; ) {
            token.transfer(recipients[i], amounts[i]);
            emit Airdropped(recipients[i], amounts[i]);

            unchecked {
                ++i;
            }
        }
    }
}
