class Student {
  constructor(name, scores) {
    this.name = name;
    this.scores = scores;
  }

  getTotal() {
    let total = 0;

    for (let i = 0; i < this.scores.length; i++) {
      total += this.scores[i];
    }

    return total;
  }

  getAverage() {
    return this.getTotal() / this.scores.length;
  }

  getGrade() {
    const average = this.getAverage();

    if (average >= 90) {
      return "A";
    } else if (average >= 80) {
      return "B";
    } else if (average >= 70) {
      return "C";
    } else if (average >= 60) {
      return "D";
    } else {
      return "F";
    }
  }

  printReportCard() {
    console.log("================================");
    console.log("        STUDENT REPORT CARD      ");
    console.log("================================");
    console.log("Name    :", this.name);
    console.log("Scores  :", this.scores.join(", "));
    console.log("Total   :", this.getTotal());
    console.log("Average :", this.getAverage().toFixed(2));
    console.log("Grade   :", this.getGrade());
    console.log("================================");
  }
}

function isValidScore(score) {
  return !Number.isNaN(score) && score >= 0 && score <= 100;
}

function runSingleStudentMode(args) {
  const name = args[0];
  const scores = [];

  for (let i = 1; i < args.length; i++) {
    const score = Number(args[i]);

    if (!isValidScore(score)) {
      console.log("Error: Scores must be numbers between 0 and 100.");
      return;
    }

    scores.push(score);
  }

  const student = new Student(name, scores);
  student.printReportCard();
}

// Bonus multi-student mode
function runMultiStudentMode() {
  const fs = require("fs");

  if (!fs.existsSync("students.json")) {
    console.log("Error: students.json file not found.");
    return;
  }

  const data = fs.readFileSync("students.json", "utf8");
  const students = JSON.parse(data);

  for (let i = 0; i < students.length; i++) {
    const student = new Student(students[i].name, students[i].scores);
    student.printReportCard();
    console.log();
  }
}

const args = process.argv.slice(2);

if (args.length === 1 && args[0] === "--multi") {
  runMultiStudentMode();
} else {
  if (args.length < 2) {
    console.log('Usage: node reportCard.js "StudentName" score1 score2 score3');
    console.log('Bonus: node reportCard.js --multi');
  } else {
    runSingleStudentMode(args);
  }
}
