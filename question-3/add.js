// Question 3: File Module - Create Log Files
const fs = require('fs');
const path = require('path');

// Get the Logs directory path
const logsDir = path.join(process.cwd(), 'Logs');

// Create Logs directory if it doesn't exist
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
  console.log('Logs directory created');
}

// Change the current process to the new Logs directory
process.chdir(logsDir);

// Create 10 log files and write some text into each file
for (let i = 0; i < 10; i++) {
  const fileName = `log${i}.txt`;
  const filePath = path.join(logsDir, fileName);

  // Write some text to the file
  fs.writeFileSync(filePath, `This is log file number ${i}\nCreated at: ${new Date().toISOString()}`);

  // Output the file name to console
  console.log(fileName);
}
