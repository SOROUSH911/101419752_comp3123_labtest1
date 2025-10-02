// Question 1: ES6 Features
// Function that takes a mixed array and returns a promise
// that filters non-strings and converts remaining strings to lowercase

function lowerCaseWords(mixedArray) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(mixedArray)) {
      reject('Input must be an array');
      return;
    }

    try {
      // Filter only string elements and convert them to lowercase
      const result = mixedArray
        .filter(element => typeof element === 'string')
        .map(str => str.toLowerCase());

      resolve(result);
    } catch (error) {
      reject(error);
    }
  });
}

// Test the function
const mixedArray = ['PIZZA', 10, true, 25, false, 'Wings'];

lowerCaseWords(mixedArray)
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.error('Error:', error);
  });
