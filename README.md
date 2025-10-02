# COMP3123 Lab Test 1 - Submission

**Student Name:** [Your Name]
**Student ID:** [Your Student ID]
**Course:** COMP3123 - Full Stack Development I
**Submission Date:** October 2, 2025

## Project Structure

```
Labtest/
├── README.md                        # This file
├── LAB_TEST_INSTRUCTIONS.md         # Markdown version of PDF instructions
├── TEST_RESULTS.md                  # Detailed test results and verification
├── question-1/
│   └── lowerCaseWords.js            # Question 1: ES6 Features implementation
├── question-2/
│   ├── callbacks.js                 # Reference callbacks file from lab
│   └── promises.js                  # Question 2: Promises implementation
├── question-3/
│   ├── add.js                       # Create log files
│   └── remove.js                    # Remove log files
├── Question1_Output.png             # Screenshot of Question 1 output
├── Question2_Output.png             # Screenshot of Question 2 output
├── Question3_Add_Output.png         # Screenshot of Question 3 - Create files
└── Question3_Remove_Output.png      # Screenshot of Question 3 - Remove files
```

## How to Run

### Prerequisites
- Node.js installed on your system

### Question 1: ES6 Features
```bash
node question-1/lowerCaseWords.js
```
**Expected Output:** `[ 'pizza', 'wings' ]`

### Question 2: Promises
```bash
node question-2/promises.js
```
**Expected Output:**
```
{ message: 'delayed success!' }
{ error: 'error: delayed exception!' }
```

### Question 3: File Module

**Create Log Files:**
```bash
node question-3/add.js
```
**Expected Output:** Lists log0.txt through log9.txt

**Remove Log Files:**
```bash
node question-3/remove.js
```
**Expected Output:** Shows "delete files..." for each file and confirms directory removal

## Implementation Summary

### Question 1: lowerCaseWords Function
- Uses ES6 Promise
- Filters non-string elements from mixed array
- Converts remaining strings to lowercase
- Includes error handling

### Question 2: Promise Methods
- `resolvedPromise()` - resolves after 500ms
- `rejectedPromise()` - rejects after 500ms
- Both called separately with proper .then() and .catch() handling

### Question 3: File System Operations
- **add.js**: Creates Logs directory and 10 log files with content
- **remove.js**: Removes all log files and the Logs directory
- Uses Node.js `fs` and `path` modules
- Uses `process.cwd()` for directory paths

## Test Results

All three questions have been implemented and tested successfully. Screenshots of the output are included in the submission:

- ✅ Question 1: Correctly filters and lowercases strings
- ✅ Question 2: Both promises work with proper timing
- ✅ Question 3: Files created and removed as expected

See `TEST_RESULTS.md` for detailed verification of each question.

## Submission Contents

1. ✅ Source code for all three questions
2. ✅ README.md (this file)
3. ✅ Screenshots of all outputs (4 PNG files)
4. ✅ ZIP file of entire project
5. ✅ GitHub repository link (to be provided)

## GitHub Repository

Repository Name: `[studentid]_comp3123_labtest1`
Repository URL: [To be added after making repository public]

---

**Declaration:** I declare that this lab test submission is my own work and has been completed in accordance with the course policies.
