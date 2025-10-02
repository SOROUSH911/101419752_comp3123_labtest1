// Question 3: File Module - Remove Log Files
const fs = require('fs');
const path = require('path');

// Get the Logs directory path
const logsDir = path.join(process.cwd(), 'Logs');

// Check if Logs directory exists
if (fs.existsSync(logsDir)) {
  // Read all files in the Logs directory
  const files = fs.readdirSync(logsDir);

  // Remove each file and output the file name
  files.forEach(file => {
    const filePath = path.join(logsDir, file);
    console.log(`delete files...${file}`);
    fs.unlinkSync(filePath);
  });

  // Remove the Logs directory
  fs.rmdirSync(logsDir);
  console.log('Logs directory removed');
} else {
  console.log('Logs directory does not exist');
}
