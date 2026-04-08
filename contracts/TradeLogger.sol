// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TradeLogger {
    struct Trade {
        address trader;
        string asset;
        uint256 currentPrice;
        uint256 predictedPrice;
        string decision;
        uint256 timestamp;
    }

    Trade[] private trades;
    mapping(address => uint256[]) private userTradeIndexes;

    event TradeStored(
        address indexed trader,
        string asset,
        uint256 currentPrice,
        uint256 predictedPrice,
        string decision,
        uint256 timestamp
    );

    function storeTrade(
        string calldata asset,
        uint256 currentPrice,
        uint256 predictedPrice,
        string calldata decision
    ) external {
        require(bytes(asset).length > 0, "Asset is required");
        require(bytes(decision).length > 0, "Decision is required");

        Trade memory entry = Trade({
            trader: msg.sender,
            asset: asset,
            currentPrice: currentPrice,
            predictedPrice: predictedPrice,
            decision: decision,
            timestamp: block.timestamp
        });

        trades.push(entry);
        userTradeIndexes[msg.sender].push(trades.length - 1);

        emit TradeStored(
            msg.sender,
            asset,
            currentPrice,
            predictedPrice,
            decision,
            block.timestamp
        );
    }

    function getTradeCount() external view returns (uint256) {
        return trades.length;
    }

    function getAllTrades() external view returns (Trade[] memory) {
        return trades;
    }

    function getMyTrades() external view returns (Trade[] memory) {
        uint256[] memory indexes = userTradeIndexes[msg.sender];
        Trade[] memory list = new Trade[](indexes.length);

        for (uint256 i = 0; i < indexes.length; i++) {
            list[i] = trades[indexes[i]];
        }

        return list;
    }
}
