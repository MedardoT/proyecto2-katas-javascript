const exams = [
  { name: 'Yuyu Cabeza Crack', score: 5 },
  { name: 'Maria Aranda Jimenez', score: 1 },
  { name: 'Cristóbal Martínez Lorenzo', score: 6 },
  { name: 'Mercedez Regrera Brito', score: 7 },
  { name: 'Pamela Anderson', score: 3 },
  { name: 'Enrique Perez Lijó', score: 6 },
  { name: 'Pedro Benitez Pacheco', score: 8 },
  { name: 'Ayumi Hamasaki', score: 4 },
  { name: 'Robert Kiyosaki', score: 2 },
  { name: 'Keanu Reeves', score: 10 }
];

// 6.1 Suma total de notas de los exámenes
const totalScore = exams.reduce((acc, exam) => acc + exam.score, 0);
console.log('6.1 Suma total de notas:', totalScore);

// 6.2 Suma de notas de los alumnos aprobados (score >= 5)
const passedScoreSum = exams.reduce((acc, exam) => {
  return exam.score >= 5 ? acc + exam.score : acc;
}, 0);
console.log('6.2 Suma de notas aprobadas:', passedScoreSum);

// 6.3 Promedio/Media de las notas de todos los exámenes
const averageScore = exams.reduce((acc, exam) => acc + exam.score, 0) / exams.length;
console.log('6.3 Nota media global:', averageScore);