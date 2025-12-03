const { ethers } = require("hardhat");

async function main() {
 const HelloWorld = await ethers.getContractFactory("HelloWorld");

 // IMPORTANT : passer l&#39;argument du constructeur
 const hello = await HelloWorld.deploy("Bonjour Hardhat !!");

 console.log("Contrat déployé à :", await hello.getAddress());
}

main().catch((error) => {
 console.error(error);
 process.exitCode = 1;
});