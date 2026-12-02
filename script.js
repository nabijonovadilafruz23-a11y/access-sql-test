const questions = [
{q:"Ma’lumotlar bazasi nima?",a:["Ma’lumotlarni tartibli saqlash va boshqarish tizimi","Faqat rasm chizish dasturi","Internet brauzeri","Matn muharriri"],correct:0,explain:"Ma’lumotlar bazasi ma’lumotlarni tartibli saqlash, izlash va boshqarishga xizmat qiladi."},
{q:"Microsoft Access qanday dastur?",a:["Grafik muharrir","Ma’lumotlar bazasini boshqarish tizimi","Operatsion tizim","Video montaj dasturi"],correct:1,explain:"Microsoft Access — ma’lumotlar bazasini yaratish va boshqarish uchun mo‘ljallangan MBBT."},
{q:"SQL qisqartmasi nimani anglatadi?",a:["Simple Question Language","Structured Query Language","System Quick Link","Standard Quality List"],correct:1,explain:"SQL — Structured Query Language, ya’ni tuzilgan so‘rovlar tili."},
{q:"Jadval (table) nima uchun ishlatiladi?",a:["Ma’lumotlarni satr va ustunlarda saqlash uchun","Faqat hisob-kitob qilish uchun","Internetga ulanish uchun","Fayllarni siqish uchun"],correct:0,explain:"Jadval ma’lumotlarni satrlar va ustunlar ko‘rinishida saqlaydi."},
{q:"Jadvaldagi ustun qanday ataladi?",a:["Yozuv (record)","Maydon (field)","So‘rov (query)","Forma (form)"],correct:1,explain:"Ustun maydon deb ataladi; u ma’lumotning turi yoki xususiyatini ifodalaydi."},
{q:"Jadvaldagi satr qanday ataladi?",a:["Maydon","Indeks","Yozuv (record)","Kalit"],correct:2,explain:"Satr yozuv deb ataladi va bitta obyekt haqidagi ma’lumotlarni jamlaydi."},
{q:"Birlamchi kalit (PRIMARY KEY) vazifasi nima?",a:["Jadval rangini belgilash","Har bir yozuvni yagona aniqlash","Jadvalni o‘chirish","Matnni tarjima qilish"],correct:1,explain:"PRIMARY KEY har bir yozuvni takrorlanmaydigan qiymat bilan aniqlaydi."},
{q:"SQL da jadvaldan ma’lumot olish uchun qaysi buyruq ishlatiladi?",a:["SELECT","DELETE","DROP","UPDATE"],correct:0,explain:"SELECT jadvaldan ma’lumotlarni tanlab olish uchun ishlatiladi."},
{q:"Yangi jadval yaratish buyrug‘i qaysi?",a:["INSERT TABLE","MAKE TABLE","CREATE TABLE","NEW TABLE"],correct:2,explain:"CREATE TABLE yangi jadval yaratadi."},
{q:"Jadvalga yangi yozuv qo‘shish uchun qaysi buyruq ishlatiladi?",a:["INSERT INTO","SELECT","ALTER","DROP"],correct:0,explain:"INSERT INTO jadvalga yangi yozuv qo‘shadi."},
{q:"Mavjud ma’lumotni o‘zgartirish buyrug‘i qaysi?",a:["CREATE","UPDATE","SELECT","INSERT"],correct:1,explain:"UPDATE jadvaldagi mavjud yozuvlarni o‘zgartiradi."},
{q:"Ma’lumotlarni shart asosida saralashda qaysi kalit so‘z ishlatiladi?",a:["WHERE","TABLE","INTO","VALUES"],correct:0,explain:"WHERE so‘rov natijasini berilgan shart bo‘yicha cheklaydi."},
{q:"Access dasturidagi forma (Form) nima uchun kerak?",a:["Ma’lumotlarni qulay kiritish va ko‘rish uchun","Faqat jadvalni o‘chirish uchun","SQL serverni yoqish uchun","Rasm tahrirlash uchun"],correct:0,explain:"Forma foydalanuvchiga ma’lumotlarni qulay kiritish va ko‘rish imkonini beradi."},
{q:"Access dasturidagi so‘rov (Query) nima qiladi?",a:["Ma’lumotlarni shart bo‘yicha tanlaydi va qayta ishlaydi","Kompyuterni o‘chiradi","Matn shriftini almashtiradi","Internet tezligini oshiradi"],correct:0,explain:"Query jadvaldagi kerakli ma’lumotlarni tanlash va qayta ishlash uchun ishlatiladi."},
{q:"SQL da jadvaldagi barcha yozuvlarni o‘chirish uchun qaysi buyruq ishlatilishi mumkin?",a:["SELECT *","DELETE FROM","CREATE TABLE","ORDER BY"],correct:1,explain:"DELETE FROM jadval yozuvlarini o‘chiradi. WHERE ishlatilmasa, barcha yozuvlar o‘chishi mumkin."}
];
const startCard=document.getElementById('start-card'),quizCard=document.getElementById('quiz-card'),resultCard=document.getElementById('result-card');
let index=0,selected=Array(questions.length).fill(null);
const letters=['A','B','C','D'];
function show(id){[startCard,quizCard,resultCard].forEach(x=>x.classList.add('hidden'));id.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});}
function render(){
 const q=questions[index];
 document.getElementById('current-number').textContent=String(index+1).padStart(2,'0');
 document.getElementById('progress-text').textContent=`${index+1} / ${questions.length}`;
 document.getElementById('progress-fill').style.width=`${((index+1)/questions.length)*100}%`;
 document.getElementById('question-text').textContent=q.q;
 document.getElementById('answers').innerHTML='';
 q.a.forEach((answer,i)=>{
  const btn=document.createElement('button');btn.className='answer'+(selected[index]===i?' selected':'');
  btn.innerHTML=`<span class="letter">${letters[i]}</span><span></span>`;btn.querySelector('span:last-child').textContent=answer;
  btn.addEventListener('click',()=>{selected[index]=i;render();});document.getElementById('answers').appendChild(btn);
 });
 document.getElementById('prev-btn').disabled=index===0;
 document.getElementById('next-btn').disabled=selected[index]===null;
 document.getElementById('next-btn').innerHTML=index===questions.length-1?'Natijani ko‘rish <span>✓</span>':'Keyingi savol <span>→</span>';
}
function finish(){
 let correct=0;questions.forEach((q,i)=>{if(selected[i]===q.correct)correct++;});
 const wrong=questions.length-correct,percent=Math.round(correct/questions.length*100);
 document.getElementById('score-percent').textContent=percent+'%';
 document.getElementById('score-circle').style.background=`conic-gradient(#6857e8 ${percent*3.6}deg,#eeeefa 0deg)`;
 document.getElementById('correct-count').textContent=correct;document.getElementById('wrong-count').textContent=wrong;
 document.getElementById('result-title').textContent=percent>=80?'Ajoyib natija!':percent>=60?'Yaxshi harakat!':'Yana bir bor urinib ko‘ring!';
 document.getElementById('result-message').textContent=`Siz ${questions.length} ta savoldan ${correct} tasiga to‘g‘ri javob berdingiz.`;
 document.getElementById('review').innerHTML='<h3>Javoblar tahlili</h3>'+questions.map((q,i)=>`<div class="review-item"><b>${i+1}. ${q.q}</b><br><span class="${selected[i]===q.correct?'good':'bad'}">${selected[i]===q.correct?'✓ To‘g‘ri':'✕ Noto‘g‘ri'} — To‘g‘ri javob: ${letters[q.correct]}. ${q.a[q.correct]}</span><br>${q.explain}</div>`).join('');
 show(resultCard);
}
document.getElementById('start-btn').onclick=()=>{index=0;selected.fill(null);show(quizCard);render();};
document.getElementById('prev-btn').onclick=()=>{if(index>0){index--;render();}};
document.getElementById('next-btn').onclick=()=>{if(selected[index]===null)return;if(index<questions.length-1){index++;render();}else finish();};
document.getElementById('restart-btn').onclick=()=>{index=0;selected.fill(null);show(quizCard);render();};
