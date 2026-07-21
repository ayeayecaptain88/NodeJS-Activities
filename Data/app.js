const students = require('./data');

console.log('Student List:');
students.forEach((student, index) => {
  console.log(`${index + 1}. ${student}`);
});
