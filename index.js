import LessonWithHomework from './lessonChild.js';


const lessons = [
new LessonWithHomework('Математика: Введение в производные', 90, true, true),
new LessonWithHomework('История: Эпоха Возрождения', 60, false, false),
];


lessons.forEach(l => l.show());