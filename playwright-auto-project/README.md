# City Services Portal – Playwright Automation

## Project overview

This project contains automated end-to-end tests for the City Services Portal using Playwright and TypeScript.

## Prerequisites

- Node.js
- npm
- Git
- A running City Services Portal application

## Installation

Open a terminal in the project root directory and install the dependencies:

```bash
npm install
```

Install the Playwright browsers:

```bash
npx playwright install
```

## Environment configuration

Create a `.env` file by copying `.env.example`.

Windows:

```cmd
copy .env.example .env
```

Update the `.env` file with the application URL and valid test user credentials.

Do not commit the `.env` file to Git.

## Running the application

Start the City Services Portal in a separate terminal using its startup command.

Make sure the application is available at:

http://localhost:5173

## Running the tests

Always execute Playwright commands from the project root directory, not from the `tests` folder.

### Run all tests

npx playwright test

### Run login tests

npx playwright test tests/Login.spec.ts

### Run tests in Chromium

npx playwright test --project=chromium

### Run tests in Firefox

npx playwright test --project=firefox

### Run tests in Microsoft Edge

npx playwright test --project="Microsoft Edge"

Microsoft Edge must be installed.

### Run tests in headed mode

npx playwright test --headed

### List all available tests

npx playwright test --list

## TypeScript type checking

npm run typecheck

## View the HTML test report

npx playwright show-report

## Project structure

playwright-auto-project/
├── tests/
│   └── Login.spec.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md

## Technologies

- TypeScript
- Playwright
- Node.js
- npm
- dotenv

## Troubleshooting

**Cannot navigate to invalid URL**

Verify that the base URL is configured correctly and that Playwright is loading the configuration file.

**No tests found**

Make sure you are running the command from the project root and that test files use the `.spec.ts` or `.test.ts` extension.

**Connection refused**

Make sure the City Services Portal application is running.

**Configuration file does not exist**

Navigate to the project root directory before running Playwright commands.
