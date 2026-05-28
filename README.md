# Safora Automation Project

## Overview

This project contains UI automation testing for the Safora website using Playwright.

## Website Under Test

https://safora.se/en/

## Tools & Technologies

* Playwright
* JavaScript
* Node.js
* GitHub

## Test Scenario Covered

* Navigate to Safora website
* Open Contact Us page
* Fill required form fields
* Submit the form
* Verify successful form submission

## Project Structure

```text
safora-automation/
 ├── tests/
 │    └── contactForm.spec.js
 ├── package.json
 ├── package-lock.json
 └── README.md
```

## How to Run the Project

### Install Dependencies

```bash
npm install
```

### Run Automation Test

```bash
npx playwright test
```

### Run Test in Browser Mode

```bash
npx playwright test --headed
```

### View HTML Report

```bash
npx playwright show-report
```

## Author

Fathima Shahama
