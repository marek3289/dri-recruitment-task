// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title PropertyRegistry
/// @notice Stores a list of property IDs on-chain.
contract PropertyRegistry {
    string[] private propertyIds;

    event PropertyAdded(string id);

    constructor() {
        propertyIds.push("prop-1");
        propertyIds.push("prop-2");
        propertyIds.push("prop-3");
    }

    /// @notice Returns all stored property IDs.
    function getProperties() public view returns (string[] memory) {
        return propertyIds;
    }

    /// @notice Adds a new property ID to the registry.
    function addProperty(string memory id) public {
        propertyIds.push(id);
        emit PropertyAdded(id);
    }
}
