// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract HelloWorld {
string public message;

// Le constructeur attend une chaîne de caractères
constructor(string memory _message) {
message = _message;
}

function setMessage(string memory _newMessage) public {
message = _newMessage;
}
}