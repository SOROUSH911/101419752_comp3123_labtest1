// Question 2: Promises
// Create resolvedPromise and rejectedPromise methods

function resolvedPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      let success = {'message': 'delayed success!'};
      resolve(success);
    }, 500);
  });
}

function rejectedPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        throw new Error('error: delayed exception!');
      } catch (e) {
        reject(e);
      }
    }, 500);
  });
}

// Call both promises separately and handle results
resolvedPromise()
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.error(error);
  });

rejectedPromise()
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.log({error: error.message});
  });
