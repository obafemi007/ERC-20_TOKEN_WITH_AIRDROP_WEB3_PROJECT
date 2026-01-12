# Project 1 – ERC-20 Token with Airdrop

## Overview
This project implements an ERC-20 token and an airdrop contract that allows the owner to distribute tokens to multiple addresses in a single transaction. This approach significantly reduces gas costs compared to sending individual transfers.

## Contracts
### 1. TechCrushToken.sol
- ERC-20 compliant token
- Name: TechCrush Airdrop Token
- Symbol: TCT
- Total Supply: 1,000,000 TCT
- Decimals: 18
- Minted to the deployer (owner)

### 2. TokenAirdrop.sol
- Allows batch token distribution
- Accepts arrays of recipient addresses and token amounts
- Only callable by the contract owner
- Reverts if array lengths do not match

## Why Airdrop?
Sending tokens individually is expensive. With an airdrop, multiple transfers are bundled into **one transaction**, saving gas and improving efficiency.

## Deployment (Anvil)
1. Deploy `TechCrushToken`
2. Deploy `TokenAirdrop` with the token address
3. Call the `airdrop()` function as the owner

## Testing Checklist
- [x] Normal token transfers work
- [x] Airdrop works with 5 addresses
- [x] Fails when array lengths mismatch
- [x] Only owner can call airdrop

## Author
Techcrush Project – ERC-20 & Airdrop Smart Contract



## PROCESS AND TOOLS USED 

## Foundry

**Foundry is a blazing fast, portable and modular toolkit for Ethereum application development written in Rust.**


## Live Deployment (Sepolia)
- Token Contract: 0x...
- Airdrop Contract: 0x...
- Airdrop Tx: 0x...

## Tech Stack
- Solidity
- OpenZeppelin
- Foundry (Forge, Cast, Anvil)
- Sepolia Testnet

## Security Considerations
- Owner-only airdrop
- Input validation
- Revert protection
- Event logging

## Gas Optimizations
- immutable variables
- calldata arrays
- unchecked loops


Foundry consists of:

- **Forge**: Ethereum testing framework (like Truffle, Hardhat and DappTools).
- **Cast**: Swiss army knife for interacting with EVM smart contracts, sending transactions and getting chain data.
- **Anvil**: Local Ethereum node, akin to Ganache, Hardhat Network.
- **Chisel**: Fast, utilitarian, and verbose solidity REPL.

## Documentation

https://book.getfoundry.sh/

## USAGE

### Build

```shell
$ forge build
```

### Test

```shell
$ forge test
```

### Format

```shell
$ forge fmt
```

### Gas Snapshots

```shell
$ forge snapshot
```

### Anvil

```shell
$ anvil
```

### Deploy

```shell
$ forge script script/Counter.s.sol:CounterScript --rpc-url <your_rpc_url> --private-key <your_private_key>
```

### Cast

```shell
$ cast <subcommand>
```

### Help

```shell
$ forge --help
$ anvil --help
$ cast --help
```
