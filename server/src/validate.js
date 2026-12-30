export function validateQuiz(b){
 if(!b.title?.trim())throw Error("Укажите название квиза");
 if(!Array.isArray(b.questions)||!b.questions.length||b.questions.length>50)throw Error("Добавьте от 1 до 50 вопросов");
 b.questions.forEach((q,i)=>{
  if(!q.text?.trim())throw Error(`Вопрос ${i+1}: заполните текст`);
  if(!Array.isArray(q.options)||q.options.length<2||q.options.length>6||q.options.some(x=>!String(x).trim()))throw Error(`Вопрос ${i+1}: нужно 2–6 вариантов`);
  if(!Array.isArray(q.correctIndices)||!q.correctIndices.length||q.correctIndices.some(x=>!Number.isInteger(x)||x<0||x>=q.options.length))throw Error(`Вопрос ${i+1}: отметьте правильный ответ`);
  if(q.imageUrl){let u;try{u=new URL(q.imageUrl)}catch{}if(!u||!['http:','https:'].includes(u.protocol))throw Error(`Вопрос ${i+1}: некорректная ссылка на изображение`)}
  q.timeLimit=Math.max(5,Math.min(180,Number(q.timeLimit)||20));q.points=Math.max(10,Math.min(1000,Number(q.points)||100));
 });
}
