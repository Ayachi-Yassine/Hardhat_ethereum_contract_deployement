# HelloWorld Hardhat

A simple smart contract project demonstrating Ethereum development with Hardhat, including contract deployment and testing.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Building & Testing](#building--testing)
- [Deployment](#deployment)
- [Usage](#usage)

## Prerequisites

- **Node.js** v20.x or higher ([Download](https://nodejs.org/en/download))
- **npm** or **yarn** package manager
- Basic knowledge of Solidity and Ethereum

## Installation

### 1. Clone or Create the Project

```bash
mkdir hello-hardhat
cd hello-hardhat
npm init -y
```

### 2. Install Dependencies

```bash
npm install --save-dev hardhat@2 ethers@6
npx hardhat
```

When prompted, select:
- Language: **JavaScript (CommonJS)**

### 3. Clean Up Generated Files

```bash
rm contracts/Lock.sol
rm scripts/deploy.js
```

## Project Structure

```
hello-hardhat/
├── contracts/
│   └── HelloWorld.sol          # Smart contract
├── scripts/
│   └── deploy.js               # Deployment script
├── test/
│   └── hello.js                # Test suite
├── hardhat.config.js           # Hardhat configuration
├── package.json                # Project dependencies
└── README.md                   # This file
```

## Configuration

### hardhat.config.js

```javascript
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.28",
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
```

### package.json Scripts

```json
{
  "scripts": {
    "compile": "hardhat compile",
    "test": "hardhat test",
    "deploy": "hardhat run scripts/deploy.js",
    "node": "hardhat node"
  }
}
```

> **Note:** Do not add `"type": "module"` in `package.json` when using Hardhat 2 with Node 20.

## Smart Contract

### HelloWorld.sol

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract HelloWorld {
    string public message;

    constructor(string memory _message) {
        message = _message;
    }

    function setMessage(string memory _newMessage) public {
        message = _newMessage;
    }
}
```

**Features:**
- `message`: Public state variable to store a message
- `constructor`: Initializes the contract with an initial message
- `setMessage()`: Updates the message

## Building & Testing

### Compile the Contract

```bash
npm run compile
```

This will:
- Download the Solidity compiler (v0.8.20)
- Compile all contracts
- Generate artifacts in the `artifacts/` directory

### Run Tests

```bash
npm run test
```

## Deployment

### Start a Local Hardhat Node

```bash
npm run node
```

This starts a local Ethereum network at `http://localhost:8545` with 20 pre-funded test accounts.

### Deploy the Contract

In a new terminal:

```bash
npm run deploy
```

This will deploy the `HelloWorld` contract to the local network.
http://127.0.0.1:8545

📤 Étape 6 : Script de déploiement

Créer :

scripts/deploy.js


Avec le contenu suivant :

const { ethers } = require("hardhat");

async function main() {
    const HelloWorld = await ethers.getContractFactory("HelloWorld");

    const hello = await HelloWorld.deploy("Bonjour Hardhat !!");

    console.log("Contrat déployé à :", await hello.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});

🚀 Étape 7 : Déployer le contrat

Dans un autre terminal (la blockchain locale doit tourner) :

npx hardhat run scripts/deploy.js --network localhost


Vous obtiendrez une adresse du type :

0x5FbDB2315678afecb367f032d93F642f64180aa3

🧪 Étape 8 : Test du contrat

Créer :

test/hello.js


Avec :

const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("HelloWorld contract", function () {
    it("Should deploy and set the initial message", async function () {
        const HelloWorld = await ethers.getContractFactory("HelloWorld");
        const hello = await HelloWorld.deploy("Hello Hardhat!");
        await hello.deployed();

        expect(await hello.message()).to.equal("Hello Hardhat!");

        await hello.setMessage("New Message");
        expect(await hello.message()).to.equal("New Message");
    });
});


Modifier package.json :

{
  "name": "hello-hardhat",
  "version": "1.0.0",
  "description": "HelloWorld Hardhat 2 project",
  "type": "commonjs",
  "scripts": {
    "compile": "npx hardhat compile",
    "test": "npx hardhat test"
  },
  "devDependencies": {
    "chai": "^4.3.7",
    "ethers": "^5.7.2",
    "hardhat": "^2.27.1",
    "@nomiclabs/hardhat-ethers": "^2.1.1"
  }
}

🖥️ Étape 9 : Interagir avec le contrat

Entrer dans la console Hardhat :

npx hardhat console --network localhost


Récupérer une instance du contrat :

const hello = await ethers.getContractAt(
  "HelloWorld",
  "ADRESSE_DU_CONTRAT"
);


Exemple :

0x5FbDB2315678afecb367f032d93F642f64180aa3

➤ Lire le message
await hello.message();

➤ Modifier le message
await hello.setMessage("Hello, Blockchain !");

➤ Vérifier
await hello.message();

✔️ Terminé

Ton contrat HelloWorld est :

Compilé

Déployé en local

Testé

Manipulable via la console