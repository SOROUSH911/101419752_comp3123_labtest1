# COMP3123 Lab Test 1 - Test Results

## Summary
All three questions have been implemented and tested successfully. Each question is organized in its own folder as per the requirements.

## Project Structure
```
Labtest/
├── LAB_TEST_INSTRUCTIONS.md    # Markdown conversion of PDF instructions
├── TEST_RESULTS.md              # This file
├── question-1/
│   └── lowerCaseWords.js        # Question 1 implementation
├── question-2/
│   ├── callbacks.js             # Reference callbacks file
│   └── promises.js              # Question 2 implementation
└── question-3/
    ├── add.js                   # Create log files
    └── remove.js                # Remove log files
```

---

## Question 1: ES6 Features - lowerCaseWords

### Implementation
- Created a function `lowerCaseWords()` that returns a Promise
- Filters non-string elements from a mixed array
- Converts remaining strings to lowercase

### Test Input
```javascript
const mixedArray = ['PIZZA', 10, true, 25, false, 'Wings']
```

### Expected Output
```javascript
[ 'pizza', 'wings' ]
```

### Actual Output
```
[ 'pizza', 'wings' ]
```

✅ **PASSED** - Output matches expected result exactly

---

## Question 2: Promises

### Implementation
- Created `resolvedPromise()` - resolves after 500ms timeout
- Created `rejectedPromise()` - rejects with error after 500ms timeout
- Both promises are called separately and handle results appropriately

### Expected Output
```
{ message: 'delayed success!' }
{ error: 'error: delayed exception!' }
```

### Actual Output
```
{ message: 'delayed success!' }
{ error: 'error: delayed exception!' }
```

✅ **PASSED** - Both promises work correctly with proper timing

---

## Question 3: File Module

### Implementation
Two separate scripts as suggested in the instructions:
- `add.js` - Creates Logs directory and 10 log files
- `remove.js` - Removes all log files and the Logs directory

### Test 1: Create Log Files (add.js)

**Expected Output:**
```
log0.txt
log1.txt
log2.txt
log3.txt
log4.txt
log5.txt
log6.txt
log7.txt
log8.txt
log9.txt
```

**Actual Output:**
```
Logs directory created
log0.txt
log1.txt
log2.txt
log3.txt
log4.txt
log5.txt
log6.txt
log7.txt
log8.txt
log9.txt
```

✅ **PASSED** - All 10 log files created successfully

### Test 2: Remove Log Files (remove.js)

**Expected Output:**
```
delete files...log0.txt
delete files...log1.txt
delete files...log2.txt
delete files...log3.txt
delete files...log4.txt
delete files...log5.txt
delete files...log6.txt
delete files...log7.txt
delete files...log8.txt
delete files...log9.txt
```

**Actual Output:**
```
delete files...log0.txt
delete files...log1.txt
delete files...log2.txt
delete files...log3.txt
delete files...log4.txt
delete files...log5.txt
delete files...log6.txt
delete files...log7.txt
delete files...log8.txt
delete files...log9.txt
Logs directory removed
```

✅ **PASSED** - All files removed and directory deleted successfully

---

## How to Run

### Question 1
```bash
node question-1/lowerCaseWords.js
```

### Question 2
```bash
node question-2/promises.js
```

### Question 3
```bash
# Create log files
node question-3/add.js

# Remove log files
node question-3/remove.js
```

---

## Conclusion

All three questions have been implemented correctly and produce the expected output as specified in the lab test requirements. The code follows ES6 best practices and uses appropriate Node.js modules (fs, path) where required.
