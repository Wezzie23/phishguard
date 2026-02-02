# PhishGuard - Agent Instructions

## Goal
Build a dockerized phishing detection tool:
- Node.js email ingestor (IMAP + .eml demo mode)
- Python detector API returning score + reasons
- Flask UI for paste/upload + result page + history
- docker-compose to run everything
- Basic tests for rules

## Commands to support
- Run stack: docker compose up --build
- Python tests: pytest -q

## Rules
- No secrets in code; use .env and .env.example
- Keep detection rules modular (url_rules.py, text_rules.py, header_rules.py)
- Output deterministic results: same input => same score/reasons
- UI must escape content; never render raw HTML from emails
- Provide a README with setup + demo steps
