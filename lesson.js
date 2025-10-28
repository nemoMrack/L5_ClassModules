export default class Lesson {
_title = null; 
_duration = null; 
_isMandatory = null;
_deleted = false; 


#markAsReviewed() {
this._reviewed = true;
}


constructor(title = 'Без названия', duration = 45, isMandatory = false) {
this._title = title;
this._duration = Number(duration);
this._isMandatory = Boolean(isMandatory);
this._reviewed = false;
}


// Геттеры и сеттеры
get title() {
return this._title;
}
set title(v) {
if (this._deleted) throw new Error('Экземпляр удалён');
this._title = String(v);
}


get duration() {
return this._duration;
}
set duration(v) {
if (this._deleted) throw new Error('Экземпляр удалён');
const n = Number(v);
if (Number.isNaN(n) || n < 0) throw new Error('duration должен быть неотрицательным числом');
this._duration = n;
}


get isMandatory() {
return this._isMandatory;
}
set isMandatory(v) {
if (this._deleted) throw new Error('Экземпляр удалён');
this._isMandatory = Boolean(v);
}


show() {
if (this._deleted) {
console.log('Экземпляр удалён: ничего не показать');
return;
}


console.log('--- Урок ---');
console.log('title:', this._title);
console.log('duration (мин):', this._duration);
console.log('isMandatory:', this._isMandatory);
console.log('reviewed:', this._reviewed);
}


delete() {
this._title = undefined;
this._duration = undefined;
this._isMandatory = undefined;
this._reviewed = undefined;
}


copy() {
return this;
}


review() {
if (this._deleted) throw new Error('Экземпляр удалён');
this.#markAsReviewed();
}


static clone(instance) {
if (!(instance instanceof Lesson)) throw new Error('Аргумент должен быть экземпляром Lesson');
return new Lesson(instance.title, instance.duration, instance.isMandatory);
}
}