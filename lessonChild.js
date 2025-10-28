import Lesson from './lesson.js';


export default class LessonWithHomework extends Lesson {
_hasHomework = false; 


constructor(title, duration, isMandatory = false, hasHomework = false) {
super(title, duration, isMandatory);
this._hasHomework = Boolean(hasHomework);
}

get hasHomework() {
return this._hasHomework;
}
set hasHomework(v) {
if (this._deleted) throw new Error('Экземпляр удалён');
this._hasHomework = Boolean(v);
}


show() {
if (this._deleted) {
console.log('Экземпляр удалён: ничего не показать');
return;
}
console.log('--- Урок с домашним заданием ---');
console.log('title:', this._title);
console.log('duration (мин):', this._duration);
console.log('isMandatory:', this._isMandatory);
console.log('hasHomework:', this._hasHomework);
console.log('reviewed:', this._reviewed);
}


static clone(instance) {
if (!(instance instanceof LessonWithHomework)) throw new Error('Аргумент должен быть экземпляром LessonWithHomework');
return new LessonWithHomework(instance.title, instance.duration, instance.isMandatory, instance.hasHomework);
}
}