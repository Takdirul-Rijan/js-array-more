const numbers = [1, 2, 5, 4, 6];
const tournament_runs = [[], []];
const exam_marks = [
  [98, 87, 65, 75, 60],
  [54, 97, 84, 78, 90],
  [68, 91, 77, 86, 93],
  [55, 76, 89, 72, 77],
];

// console.log(exam_marks[0][0]);
exam_marks[0][1] = 66;
exam_marks[1].pop();
exam_marks[1].push(44);
console.log(exam_marks);

const first_class_marks = exam_marks[0];
console.log(first_class_marks[0]);

for (const mark of exam_marks) {
  console.log(mark);
}
