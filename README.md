# AI Trading Journal

## Project Overview

AI Trading Journal is a standalone application for managing and tracking daily trading activity. The core idea is to treat each trading day as its own dataset or table, with one row per trade and rich metadata attached to every trade, including screenshots and AI-generated notes.

The application will ultimately support AI assistance to extract structured trade data from screenshots and generate concise written summaries for each trade.

## Core Requirements

Each trade entry should capture at least the following fields:

- Trade # (ID / counter)
- Entry Price
- Stop Loss (SL)
- Take Profit (TP)
- Risk : Reward ratio
- Lot Size
- Pair / Symbol
- Direction (Buy/Sell)
- Screenshot of the trade (image upload support)
- AI Summary / Notes

Trades are organized by day. Each day has its own logical table or collection of trades, allowing users to review, filter, and analyze performance on a per-day basis.

## Planned Features

- Daily trading journal with per-day trade tables
- Manual entry and editing of all required trade fields
- Screenshot upload support for each trade
- AI-powered extraction of trade details from screenshots (entry, SL, TP, RR, lot size, pair, direction)
- AI-generated trade summaries (3–6 sentences) describing context and reasoning

## Future Integration Notes

The technology stack (language, framework, and database) has **not** been chosen yet. Future steps will include:

- Selecting the application form factor (desktop, web, or local app)
- Choosing a data storage mechanism (e.g., SQLite, local files/JSON, remote DB, etc.)
- Designing the data model for days and trades
- Implementing AI integrations for screenshot parsing and summary generation

Once the stack is selected, this README should be updated with:

- Setup instructions
- Installation and dependency management
- Commands for running, building, testing, and linting the project
- Any stack-specific notes (e.g., environment configuration, local development tips)
