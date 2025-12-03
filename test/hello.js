const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("HelloWorld contract", function () {
it("Should deploy and set the initial message", async function () {
const HelloWorld = await ethers.getContractFactory("HelloWorld");
const hello = await HelloWorld.deploy("hello Hardhat!");
 await hello.deployed();

 expect(await hello.message()).to.equal("Hello Hardhat!");

 await hello.setMessage("New Message");
expect(await hello.message()).to.equal("New Message");});
});