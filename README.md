# Homework 4 - DocumentNotary + NFTFactory

Notarizzazione upgradeable e factory NFT ERC721.

## Setup

```bash
npm install
cp .env.example .env
```

Compilare il .env con RPC url Sepolia e private key (wallet di test).

## Comandi

```bash
npm run compile
npm test
```

Deploy su Sepolia (serve ETH testnet):

```bash
npm run deploy:notary
npm run upgrade:notary
npm run deploy:factory
```

Gli indirizzi finiscono in deployments/ in locale.
