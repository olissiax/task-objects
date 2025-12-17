/*
  В функцию personUpdate() приходят данные в виде объекта, содержащую некую информацию о человеке.
  Если этот человек является женщиной (свойство gender содержит значение 'female'), то из этого объекта
  необходимо удалить свойство age, если оно есть.
  Если этот человек является мужчиной (свойство gender содержит значение 'male'), следует убедиться,
  что в этом объекте есть свойство income. Если его нет, необходимо его добавить
  и присвоить начальное значение 100000.
  Объект после манипуляций следует вернуть в качестве результата работы функции.
*/
export function personUpdate(data) {
  if (!data) return data;
  if (data.gender === 'female') {
    if ('age' in data) {
      delete data.age;
    }
  } else if (data.gender === 'male') {
    if (!('income' in data)) {
      data.income = 100000;
    }
  }
  return data;
}

/*
  В функцию objectFieldsList приходят три объекта с различными полями, список которых заранее неизвестен.
  Верните список названий этих полей в алфавитном порядке в виде массива строк.
*/
export function objectFieldsList(obj1, obj2, obj3) {
  const keysSet = new Set();
  [obj1, obj2, obj3].forEach(obj => {
    if (obj && typeof obj === 'object') {
      Object.keys(obj).forEach(key => keysSet.add(key));
    }
  });

  return Array.from(keysSet).sort();
}

/*
  Верните в результате работы функции массив с клонами объекта obj.
  При этом каждый клон должен дополнительно содержать поле id со своим порядковым номером в массиве.
  Количество клонов - count.
*/
export function objectClone(obj, count) {
  const result = [];
    
  for (let i = 0; i < count; i++) {
      // Создаем глубокую копию объекта
      const clone = JSON.parse(JSON.stringify(obj || {}));
      
      clone.id = i;
      
      result.push(clone);
  }
  
  return result;
}
