# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project purpose

This repository hosts **AI Trading Journal**, a standalone application for managing and tracking daily trading activity. The core concept is:

- Each **day** acts as its own logical dataset/table.
- Each **trade** within that day is a record with rich structured fields and an associated screenshot.
- AI assistance will later extract structured trade data from screenshots and generate short textual summaries.

Required trade fields:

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

## Repository layout

The project is currently scaffolded with:

- `src/` – core application code (empty scaffold; stack-agnostic for now).
- `docs/` – planning, architecture, and design notes.
- `design/` – UI/UX drafts and wireframes.

No application language, framework, or database has been selected yet. Future changes to the code layout should keep this high-level structure in mind.

## Commands

At this stage, **no build, run, lint, or test commands exist** because the technology stack has not been chosen.

Future Warp instances should:

- Detect the chosen stack by inspecting files such as `package.json`, `pyproject.toml`, `requirements.txt`, `Pipfile`, `Makefile`, `docker-compose.yml`, solution/project files, or framework-specific configs.
- Document here the canonical commands for:
  - Running the application in development.
  - Running the full test suite.
  - Running a single test or test file (framework-specific).
  - Linting/formatting the codebase.

Once the stack is selected and tooling is in place, keep this section up to date with the authoritative commands used by the project.

## Architecture and design notes

High-level architectural intent:

- Treat each **trading day** as a first-class entity containing a collection of **trades**.
- Ensure the data model cleanly separates day-level metadata (e.g., date, session notes, overall P&L) from per-trade fields (listed above).
- Design the system so that AI components (screenshot analysis and summary generation) can be added later without tightly coupling them to the core persistence and UI layers.

As the implementation evolves, update this section to reflect:

- The chosen application type (desktop, web, local app) and primary entrypoints.
- The storage mechanism (e.g., local files, SQLite, remote DB) and how days/trades are represented.
- Any notable modules or services that are used across multiple parts of the app (e.g., configuration, persistence, AI integration, screenshot handling).

Avoid listing every file; focus on the big-picture components and how they interact.
