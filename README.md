# Tamil Transliteration System - Test Automation

## Overview

This project implements automated testing for the Tamil transliteration system available at [https://tamil.changathi.com/](https://tamil.changathi.com/) using Playwright.

The automation validates the accuracy of converting Thanglish (Tamil written in English) input into Tamil script output.

## Project Structure

```
Playwright/
│
├── tests/
│   ├── 01-positiveTests.js          # 24 positive test cases
│   └── 02-negativeTests.js          # 10 negative test cases
│
├── .gitignore                        # Git ignore rules
├── package-lock.json                 # Dependency lock file
├── package.json                      # Project dependencies
├── playwright.config.js              # Playwright configuration
├── README.md                         # This file
├── reporter.js                       # Custom test reporter
└── testReport.md                     # Automated test execution report
```

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

### Setup Steps

1. Clone or download this repository
2. Navigate to the project directory:

   ```powershell
   cd "Playwright"
   ```
3. Install dependencies:

   ```powershell
   npm install
   ```
4. Install Playwright browsers:

   ```powershell
   npx playwright install
   ```

## Running Tests

### Run All Tests

```powershell
npm test
```

**Expected output:**

```
========================================
   POSITIVE FUNCTIONAL TESTS
========================================

Pos_Fun_0001    PASS
Pos_Fun_0002    PASS
...

========================================
Total: 24 | Pass: 24 | Fail: 0
========================================

========================================
   NEGATIVE FUNCTIONAL TESTS
========================================

Neg_Fun_0001    FAIL
Neg_Fun_0002    FAIL
...

========================================
Total: 10 | Pass: 0 | Fail: 10
========================================

✓ All tests completed (0.9m)
```

✓ All tests completed (0.9m)

```

### Test Execution Time

- **Total Duration**: ~1 minute for all 34 tests
- **Optimized Performance**: Reuses browser page across tests
- **Fast & Reliable**: Balanced typing speed and conversion wait times

## Test Cases

### Positive Functional Tests (24 cases)

- Valid Thanglish inputs
- Grammatically correct sentences
- Expected to match expert-defined Tamil output
- Located in: `tests/01-positiveTests.js`

### Negative Functional Tests (10 cases)

- Invalid or ambiguous inputs
- Joined words without spaces
- Long paragraphs
- Special characters
- Empty inputs
- Located in: `tests/02-negativeTests.js`

## Output Report

After each test execution, results are automatically saved to `testReport.md` in the project root.

Each test result includes:

- **Test ID**: Unique identifier (e.g., Pos_Fun_0001)
- **Input**: Thanglish text provided to the system
- **Expert Output**: Expected Tamil transliteration
- **Output**: Actual Tamil transliteration from the system
- **Result**: PASS or FAIL based on exact match

## Validation Logic

```

IF (System Output == Expert Output)
    Result = PASS
ELSE
    Result = FAIL

```

## Test Automation Strategy

### Performance Optimizations

- **Single Browser Instance**: Reuses the same page for all tests (loads website only 2 times instead of 34)
- **Fast Typing**: 20ms delay between keystrokes to trigger real-time conversion
- **Optimized Waits**: 300ms wait after typing for conversion completion
- **Sequential Execution**: Tests run one at a time to ensure clean output file writing

### Testing Approach

- Uses `type()` method instead of `fill()` to trigger real-time conversion
- Implements realistic user typing behavior
- Captures output from the same input textarea after conversion
- Custom reporter for clean console output
- All 34 test results saved to Output.md even if tests fail

## Technologies Used

- **Playwright**: Browser automation framework (v1.40.0)
- **Node.js**: JavaScript runtime
- **JavaScript**: Programming language

## Assignment Context

This project is part of:

- **Course**: ITPM (IT Project Management)
- **Assignment**: Assignment 1 - Option 2
- **Focus**: Test automation for Tamil transliteration system

## Author

IT23764934 Keerthanan N

## License

This project is created for educational purposes as part of a university assignment.
```
