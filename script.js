const QUESTIONS = [{"id":"q8","topicId":1,"srcTopic":"Общая физиология возбудимых тканей","text":"Не относится к возбудимым тканям:","options":["соединительная ткань","гладкие мышцы","нервы","железы"],"correctIndex":0,"difficulty":0,"system":"excitable"},{"id":"q21","topicId":1,"srcTopic":"Общая физиология возбудимых тканей","text":"Для свойств живой системы характерна:","options":["лабильность;","электрогенез;","раздражимость;","ионная асимметрия."],"correctIndex":2,"difficulty":1,"system":"excitable"},{"id":"q33","topicId":1,"srcTopic":"Общая физиология возбудимых тканей","text":"Потенциал покоя:","options":["быстрое изменение мембранного потенциала;","устойчивая разность потенциалов между наружной и внутренней поверхностями мембраны;","разность потенциалов между соседними клетками в состоянии покоя;","медленные колебания мембранного потенциала."],"correctIndex":1,"difficulty":2,"system":"excitable"},{"id":"q44","topicId":1,"srcTopic":"Общая физиология возбудимых тканей","text":"Механизм потенциала покоя связан с:","options":["изменчивостью мембраны;","возбудимостью;","полупроницаемостью;","электрической асимметрией."],"correctIndex":2,"difficulty":1,"system":"excitable"},{"id":"q42","topicId":1,"srcTopic":"Общая физиология возбудимых тканей","text":"Не относится к показателям возбудимости:","options":["порог раздражения;","полезное время;","лабильность;","вид раздражения."],"correctIndex":3,"difficulty":1,"system":"excitable"},{"id":"q7","topicId":1,"srcTopic":"Общая физиология возбудимых тканей","text":"Физические свойства мышц:","options":["эластичность;","возбудимость;","склонность к регенерации;","проводимость;"],"correctIndex":0,"difficulty":0,"system":"excitable"},{"id":"q75","topicId":2,"srcTopic":"Физиология крови","text":"Гемолиз не происходит:","options":["под действием гипертонического раствора NaCl","под действием химических веществ","при встряхивании крови","под действием гемагглютинации"],"correctIndex":0,"difficulty":1,"system":"blood"},{"id":"q123","topicId":2,"srcTopic":"Физиология крови","text":"Количество красных кровяных клеток:","options":["у мужчин и женщин 4,0–9,0 × 10⁹/л;","у мужчин 5,0–6,0, у женщин 3,9–4,7 × 10¹²/л;","у мужчин и женщин 180–320 × 10⁹/л;","у мужчин 4,5–5,0, у женщин 4,0–4,5 × 10¹²/л."],"correctIndex":1,"difficulty":2,"system":"blood"},{"id":"q126","topicId":2,"srcTopic":"Физиология крови","text":"Уменьшение числа лейкоцитов:","options":["лейкоцитоз;","лейкопения;","лейкоцитурия;","лейкоз."],"correctIndex":1,"difficulty":0,"system":"blood"},{"id":"q118","topicId":2,"srcTopic":"Физиология крови","text":"Какой вид гемоглобина отсутствует у человека?","options":["примитивный;","фетальный;","взрослых;","животный."],"correctIndex":3,"difficulty":1,"system":"blood"},{"id":"q100","topicId":2,"srcTopic":"Физиология крови","text":"Белки плазмы крови не выполняют функцию:","options":["защитную;","трофическую;","транспорт газов;","пластическую."],"correctIndex":2,"difficulty":1,"system":"blood"},{"id":"q120","topicId":2,"srcTopic":"Физиология крови","text":"Для определения СОЭ используется:","options":["гемометр Сали;","камера Горяева;","аппарат Панченкова;","фотоэлектроколориметр (ФЭК)."],"correctIndex":2,"difficulty":1,"system":"blood"},{"id":"q197","topicId":3,"srcTopic":"Физиология кровообращения","text":"Расширению сосудов работающего органа не способствует:","options":["гипероксия","углекислый газ","АДФ","молочная кислота"],"correctIndex":0,"difficulty":2,"system":"circulation"},{"id":"q191","topicId":3,"srcTopic":"Физиология кровообращения","text":"Положительный инотропный эффект не наблюдается под действием:","options":["ионов K","ионов Ca","адреналина","глюкагона"],"correctIndex":0,"difficulty":2,"system":"circulation"},{"id":"q165","topicId":3,"srcTopic":"Физиология кровообращения","text":"Силы, не обеспечивающие движение крови в венах:","options":["клапаны вен;","сокращение скелетных мышц;","тонус стенки вен;","присасывающее действие грудной клетки;"],"correctIndex":0,"difficulty":2,"system":"circulation"},{"id":"q135","topicId":3,"srcTopic":"Физиология кровообращения","text":"Вены, по которым течёт артериальная кровь:","options":["лёгочные;","полые;","воротная;","почечные;"],"correctIndex":0,"difficulty":1,"system":"circulation"},{"id":"q174","topicId":3,"srcTopic":"Физиология кровообращения","text":"Непрерывность кровотока в сосудах обеспечивается:","options":["эластичностью сосудов;","ритмичной работой сердца;","энергией, выбрасываемой сердцем;","возвратом крови из вен к сердцу;"],"correctIndex":0,"difficulty":3,"system":"circulation"},{"id":"q140","topicId":3,"srcTopic":"Физиология кровообращения","text":"Природа автоматии сердца:","options":["миогенная;","нейрогенная;","гуморальная;","нейрогуморальная;"],"correctIndex":0,"difficulty":0,"system":"circulation"},{"id":"q209","topicId":4,"srcTopic":"Физиология дыхания","text":"CO2 в крови транспортируется в основном в виде:","options":["бикарбонатов калия и натрия;","оксигемоглобина;","метгемоглобина;","свободно растворённого состояния;"],"correctIndex":0,"difficulty":2,"system":"respiration"},{"id":"q220","topicId":4,"srcTopic":"Физиология дыхания","text":"Сурфактант:","options":["вырабатывается пневмоцитами II типа;","покрывает альвеолы снаружи;","повышает поверхностное натяжение альвеол;","состоит из белков;"],"correctIndex":0,"difficulty":0,"system":"respiration"},{"id":"q208","topicId":4,"srcTopic":"Физиология дыхания","text":"Причина, по которой альвеолы лёгких не слипаются при дыхании:","options":["наличие сурфактанта;","остаточный воздух;","тонус мышц бронхов;","эластическая тяга;"],"correctIndex":0,"difficulty":3,"system":"respiration"},{"id":"q230","topicId":4,"srcTopic":"Физиология дыхания","text":"На высоте 2,5–5 км:","options":["возникает гипоксия;","АД снижается;","ЧСС уменьшается;","вентиляция лёгких уменьшается;"],"correctIndex":0,"difficulty":0,"system":"respiration"},{"id":"q202","topicId":4,"srcTopic":"Физиология дыхания","text":"При повреждении продолговатого мозга дыхание:","options":["останавливается;","становится редким и глубоким;","выдох затрудняется;","не изменяется;"],"correctIndex":0,"difficulty":2,"system":"respiration"},{"id":"q228","topicId":4,"srcTopic":"Физиология дыхания","text":"Альвеолярный воздух:","options":["является внутренней средой организма;","состав зависит от вдоха и выдоха;","содержит 16% O₂ и 4,5% CO₂;","состоит из остаточного воздуха и резервного объёма вдоха;"],"correctIndex":0,"difficulty":1,"system":"respiration"},{"id":"q300","topicId":5,"srcTopic":"Обмен веществ и энергии. Терморегуляция","text":"В регуляции температуры тела участвуют:","options":["всё перечисленное верно;","надпочечники – адреналин;","гормоны щитовидной железы;","каудальная часть гипоталамуса;"],"correctIndex":0,"difficulty":2,"system":"digestion"},{"id":"q278","topicId":5,"srcTopic":"Физиология пищеварения","text":"Первый русский учёный, удостоенный Нобелевской премии за работы по пищеварению:","options":["И.П. Павлов;","В.А. Басов;","А.М. Уголев;","Р. Гейденгайн."],"correctIndex":0,"difficulty":3,"system":"digestion"},{"id":"q264","topicId":5,"srcTopic":"Физиология пищеварения","text":"В кишечном соке отсутствует:","options":["пепсин","эрепсин","липаза","энтерокиназа"],"correctIndex":0,"difficulty":0,"system":"digestion"},{"id":"q288","topicId":5,"srcTopic":"Физиология пищеварения","text":"Функции полости рта, не связанные с пищеварением:","options":["депо пищи;","гидролиз белков;","участие в акте дыхания;","формирование пищевого комка."],"correctIndex":2,"difficulty":2,"system":"digestion"},{"id":"q270","topicId":5,"srcTopic":"Физиология пищеварения","text":"Особенности мембранного пищеварения:","options":["ферменты фиксированы;","ферменты не фиксированы;","большое количество пищеварительных соков;","начальный этап пищеварения."],"correctIndex":0,"difficulty":2,"system":"digestion"},{"id":"q282","topicId":5,"srcTopic":"Физиология пищеварения","text":"Активно всасываются:","options":["аминокислоты;","вода;","растительная клетчатка;","органические кислоты."],"correctIndex":0,"difficulty":0,"system":"digestion"},{"id":"q335","topicId":6,"srcTopic":"Физиология выделения","text":"За счёт чего осуществляется концентрирование и разведение мочи в петле Генле:","options":["реабсорбция натрия в нисходящем и воды в восходящем колене петли;","реабсорбция глюкозы и аминокислот;","реабсорбция воды в нисходящем колене петли и натрия в восходящем колене;","секреция воды и мочевины в обоих коленах петли."],"correctIndex":2,"difficulty":3,"system":"excretion"},{"id":"q337","topicId":6,"srcTopic":"Физиология выделения","text":"Противоточная система в нефронах:","options":["в проксимальных канальцах и петле Генле;","в петле Генле, собирательных трубках и окружающих их сосудах;","в дистальных канальцах нефронов;","в проксимальных канальцах нефронов."],"correctIndex":1,"difficulty":3,"system":"excretion"},{"id":"q360","topicId":6,"srcTopic":"Физиология выделения","text":"Выделение (экскреция) – это:","options":["выработка пищеварительных соков железами ЖКТ;","выведение продуктов обмена и токсических веществ;","процесс, ускоряющий гидролиз пищи в ЖКТ;","всасывание биологически активных веществ из ЖКТ в кровь."],"correctIndex":1,"difficulty":3,"system":"excretion"},{"id":"q345","topicId":6,"srcTopic":"Физиология выделения","text":"Где в почках происходит процесс факультативной реабсорбции:","options":["в проксимальных канальцах нефрона;","на участке перехода из крови в почечные канальцы;","на участке перехода из крови в петлю Генле;","в дистальных канальцах нефрона."],"correctIndex":3,"difficulty":3,"system":"excretion"},{"id":"q353","topicId":6,"srcTopic":"Физиология выделения","text":"Если скорость образования первичной мочи равна 125 мл/мин, то сколько ультрафильтрата образуется за сутки:","options":["180 л;","180 мл;","1,5 л;","125 л."],"correctIndex":0,"difficulty":3,"system":"excretion"},{"id":"q363","topicId":7,"srcTopic":"Физиология эндокринной системы","text":"Гормон, вырабатываемый в передней доле гипофиза:","options":["соматотропин;","меланотропин;","АДГ;","окситоцин;"],"correctIndex":0,"difficulty":1,"system":"endocrine"},{"id":"q384","topicId":7,"srcTopic":"Физиология эндокринной системы","text":"Не свойственно железам внутренней секреции:","options":["иннервация соматическими нервами","отсутствие выводных протоков","небольшие размеры","высокая степень кровоснабжения"],"correctIndex":0,"difficulty":2,"system":"endocrine"},{"id":"q371","topicId":7,"srcTopic":"Физиология эндокринной системы","text":"Снижение содержания кальция в крови стимулирует выработку гормона:","options":["паратгормон;","кальцитонин;","тироксин;","альдостерон;"],"correctIndex":0,"difficulty":3,"system":"endocrine"},{"id":"q378","topicId":7,"srcTopic":"Физиология эндокринной системы","text":"Адреналин:","options":["усиливает гликогенолиз;","является аналогом инсулина;","усиливает синтез гликогена;","ослабляет сокращения сердца;"],"correctIndex":0,"difficulty":0,"system":"endocrine"},{"id":"q370","topicId":7,"srcTopic":"Физиология эндокринной системы","text":"При гиперфункции щитовидной железы развивается:","options":["базедова болезнь;","эндемический зоб;","кретинизм;","микседема;"],"correctIndex":0,"difficulty":2,"system":"endocrine"},{"id":"q471","topicId":8,"srcTopic":"Высшая нервная деятельность","text":"Укажите биологическое значение бодрствования:","options":["Активность мозга повышается","Активность нейронов снижается","Активность отдельных вегетативных функций снижается","Пассивный физиологический процесс"],"correctIndex":0,"difficulty":3,"system":"cns"},{"id":"q493","topicId":8,"srcTopic":"Высшая нервная деятельность","text":"Тип ВНД характеризуется:","options":["всё перечисленное верно;","уравновешенностью нервных процессов;","прочностью выработанных условных рефлексов;","силой нервных процессов."],"correctIndex":0,"difficulty":1,"system":"cns"},{"id":"q404","topicId":8,"srcTopic":"Физиология центральной нервной системы","text":"Обратная афферентация – это ...:","options":["передача в ЦНС информации о результате;","поток импульсов из ЦНС;","межорганная афферентная связь;","передача в ЦНС информации от рецепторов по афферентным путям;"],"correctIndex":0,"difficulty":2,"system":"cns"},{"id":"q474","topicId":8,"srcTopic":"Высшая нервная деятельность","text":"Вид условных рефлексов по характеру ответа:","options":["Вазомоторные","Дыхательные","Пищеварительные","Выделительные"],"correctIndex":0,"difficulty":1,"system":"cns"},{"id":"q389","topicId":8,"srcTopic":"Физиология центральной нервной системы","text":"Рефлекс «Что такое?»:","options":["ориентировочный;","приобретённый;","не наблюдается у анэнцефалов;","не угасает при повторении раздражителя;"],"correctIndex":0,"difficulty":0,"system":"cns"},{"id":"q461","topicId":9,"srcTopic":"Физиология сенсорных систем","text":"Не относится к светопреломляющим средам глаза:","options":["зрачок","роговица","стекловидное тело","влага передней камеры глаза"],"correctIndex":0,"difficulty":2,"system":"sensory"},{"id":"q439","topicId":9,"srcTopic":"Физиология сенсорных систем","text":"Поле зрения в норме:","options":["имеет значение для восприятия глубины пространства;","одинаково для разных цветов;","идеально совпадает для двух глаз;","для бесцветных предметов наименьшее;"],"correctIndex":0,"difficulty":1,"system":"sensory"},{"id":"q445","topicId":9,"srcTopic":"Физиология сенсорных систем","text":"При старческой дальнозоркости:","options":["используются двояковыпуклые линзы;","хрусталик мутнеет;","используются двояковогнутые линзы;","ближняя точка ясного видения приближается к глазу;"],"correctIndex":0,"difficulty":2,"system":"sensory"},{"id":"q443","topicId":9,"srcTopic":"Физиология сенсорных систем","text":"К зрительному анализатору относятся:","options":["нейроны зрительных бугров;","височная часть коры;","нейроны спинного мозга;","нейроны продолговатого мозга;"],"correctIndex":0,"difficulty":2,"system":"sensory"},{"id":"q421","topicId":9,"srcTopic":"Физиология сенсорных систем","text":"В сумерках:","options":["при дефиците витамина A – куриная слепота;","светочувствительность низкая;","преобладает центральное зрение;","функционируют колбочки;"],"correctIndex":0,"difficulty":0,"system":"sensory"}];
(function(){
'use strict';

var TOPIC_DEFS = [
  {id:1,name:'Возбудимые ткани',desc:'Мембранные потенциалы, возбуждение, синапсы и мышечное сокращение.',icon:'01'},
  {id:2,name:'Система крови',desc:'Эритроциты, лейкоциты, гемостаз, группы крови и буферные системы.',icon:'02'},
  {id:3,name:'Кровообращение',desc:'Сердце, сосуды, давление, микроциркуляция и регуляция кровотока.',icon:'03'},
  {id:4,name:'Дыхание',desc:'Вентиляция, газообмен, транспорт газов и дыхательная регуляция.',icon:'04'},
  {id:5,name:'Пищеварение и обмен веществ',desc:'Желудочно-кишечный тракт, ферменты, обмен энергии и терморегуляция.',icon:'05'},
  {id:6,name:'Выделение',desc:'Почки, фильтрация, реабсорбция, секреция и осморегуляция.',icon:'06'},
  {id:7,name:'Эндокринная система',desc:'Гормоны, гипофиз, щитовидная железа, надпочечники и регуляция.',icon:'07'},
  {id:8,name:'ЦНС и ВНД',desc:'Нейроны, рефлексы, торможение, условные рефлексы и поведение.',icon:'08'},
  {id:9,name:'Анализаторы',desc:'Зрение, слух, вкус, обоняние и соматосенсорные системы.',icon:'09'}
];

var ADJACENT_TOPICS = {
  1:[1,8],
  2:[2,3],
  3:[3,4,2],
  4:[4,3],
  5:[5,6],
  6:[6,5,8],
  7:[7,8],
  8:[8,9,7,1],
  9:[9,8]
};

var RANK_LABELS = {
  SS:'Безупречно',
  S:'Почти идеал',
  A:'Хорошо',
  B:'Средне',
  C:'На грани',
  D:'Не прошел'
};

var DIFF_LABELS = ['Уровень 1 / 4','Уровень 2 / 4','Уровень 3 / 4','Уровень 4 / 4'];

var STORE_KEY = 'physio50.demo.v1';

var QUOTES = [
  {text:'Наблюдение — основа медицины. Учитесь видеть, а не только запоминать.',author:'И. П. Павлов'},
  {text:'Человек есть часть природы и подчинён её законам. Физиология — язык этих законов.',author:'И. М. Сеченов'},
  {text:'Врач, не знающий устройства тела, похож на картографа без карты.',author:'Гиппократ'},
  {text:'Мозг — не сосуд, который нужно наполнить, а огонь, который нужно зажечь.',author:'Плутарх'},
  {text:'Кто хорошо диагностирует, тот хорошо лечит. Но диагностика начинается с физиологии.',author:'Уильям Ослер'},
  {text:'Жизнь — это непрерывное приспособление к условиям существования.',author:'И. П. Павлов'},
  {text:'Мы — звёздная пыль, которая научилась думать о себе. Берегите этот огонь.',author:'Карл Саган'},
  {text:'Воля — это умение выбирать между желанием сейчас и результатом потом.',author:'Аристотель'},
  {text:'Нет ничего практичнее хорошей теории. Особенно если это теория организма.',author:'Ричард Фейнман'},
  {text:'Мы отвечаем за тех, кто становится нам близок. Медицина — форма этой ответственности.',author:'Антуан де Сент-Экзюпери'},
  {text:'Сердце имеет свои законы, которые ум не всегда способен объяснить.',author:'Фёдор Достоевский'},
  {text:'Тот, кто имеет зачем жить, вынесет почти любое как.',author:'Фридрих Ницше'},
  {text:'Пока мы откладываем жизнь, она проходит. Начните с одного вопроса.',author:'Сенека'},
  {text:'Учиться и не размышлять — бесполезно. Размышлять и не учиться — опасно.',author:'Конфуций'},
  {text:'Изучай сначала науку, потом практику. Наблюдение без знания ослепляет.',author:'Леонардо да Винчи'},
  {text:'В жизни нет ничего, чего нужно бояться. Есть только то, что нужно понять.',author:'Мария Кюри'},
  {text:'Мозг создаёт нас, но мы можем создавать его будущее своими решениями.',author:'Оливер Сакс'},
  {text:'Между стимулом и ответом есть пространство выбора. В нём и живёт воля.',author:'Виктор Франкл'},
  {text:'Медицина — не только наука, но и искусство наблюдать человека целиком.',author:'Парацельс'}
];

function qs(selector,root){ return (root || document).querySelector(selector); }
function qsa(selector,root){ return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }
function clamp(value,min,max){ return Math.min(max,Math.max(min,value)); }
function pad2(value){ return value < 10 ? '0' + value : '' + value; }
function easeOutCubic(t){ return 1 - Math.pow(1 - t,3); }
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g,function(ch){
    if(ch === '&') return '&amp;';
    if(ch === '<') return '&lt;';
    if(ch === '>') return '&gt;';
    if(ch === '"') return '&quot;';
    return '&#39;';
  });
}
function cryptoRand(){
  if(window.crypto && window.crypto.getRandomValues){
    var buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    return buf[0] / 4294967296;
  }
  return Math.random();
}
function shuffleArray(source){
  var arr = source.slice();
  for(var i = arr.length - 1;i > 0;i--){
    var j = Math.floor(cryptoRand() * (i + 1));
    var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}
function formatClock(ms){
  var total = Math.max(0,Math.floor(ms / 1000));
  var h = Math.floor(total / 3600);
  var m = Math.floor((total % 3600) / 60);
  var s = total % 60;
  if(h > 0) return h + ':' + pad2(m) + ':' + pad2(s);
  return pad2(m) + ':' + pad2(s);
}
function formatLong(ms){
  var total = Math.max(0,Math.round(ms / 1000));
  var h = Math.floor(total / 3600);
  var m = Math.floor((total % 3600) / 60);
  var s = total % 60;
  if(h > 0) return h + ' ч ' + m + ' мин';
  if(m > 0) return m + ' мин ' + s + ' сек';
  return s + ' сек';
}
function formatDate(iso){
  try{
    var d = new Date(iso);
    if(isNaN(d.getTime())) return '';
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + '.' + d.getFullYear() + ', ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }catch(err){ return ''; }
}

var byId = Object.create(null);
QUESTIONS.forEach(function(q){ byId[q.id] = q; });

function defaultState(){
  return {
    version:1,
    meta:{},
    marked:[],
    records:{
      test:{rank:null,pct:0,timeMs:0,maxStreak:0,series:0,correct:0,total:0},
      marathon:{rank:null,pct:0,timeMs:0,maxStreak:0,series:0,correct:0,total:0}
    },
    history:[],
    settings:{marathonCount:100},
    unseenQueue:[],
    lastRunIds:[],
    runSeries:0
  };
}

function validRank(rank){
  return rank === 'SS' || rank === 'S' || rank === 'A' || rank === 'B' || rank === 'C' || rank === 'D';
}

function mergeRecord(base,saved){
  var out = {
    rank: saved && validRank(saved.rank) ? saved.rank : null,
    pct: saved ? clamp(Number(saved.pct) || 0,0,100) : 0,
    timeMs: saved ? Math.max(0,Number(saved.timeMs) || 0) : 0,
    maxStreak: saved ? Math.max(0,Number(saved.maxStreak) || 0) : 0,
    series: saved ? Math.max(0,Number(saved.series) || 0) : 0,
    correct: saved ? Math.max(0,Number(saved.correct) || 0) : 0,
    total: saved ? Math.max(0,Number(saved.total) || 0) : 0
  };
  return out;
}

function loadState(){
  var base = defaultState();
  var saved = null;
  try{
    var raw = localStorage.getItem(STORE_KEY);
    if(raw) saved = JSON.parse(raw);
  }catch(err){ saved = null; }
  if(!saved || typeof saved !== 'object') return base;
  var out = base;
  if(saved.meta && typeof saved.meta === 'object') out.meta = saved.meta;
  if(Array.isArray(saved.marked)){
    var seen = Object.create(null);
    out.marked = saved.marked.filter(function(id){
      if(typeof id !== 'string' || !byId[id] || seen[id]) return false;
      seen[id] = true;
      return true;
    });
  }
  if(saved.records && typeof saved.records === 'object'){
    out.records.test = mergeRecord(base.records.test,saved.records.test);
    out.records.marathon = mergeRecord(base.records.marathon,saved.records.marathon);
  }
  if(Array.isArray(saved.history)){
    out.history = saved.history.filter(function(entry){
      return entry && typeof entry === 'object' && typeof entry.rank === 'string';
    }).slice(0,40);
  }
  if(saved.settings && typeof saved.settings === 'object'){
    out.settings.marathonCount = clamp(Math.round(Number(saved.settings.marathonCount) || 100),50,500);
  }
  if(Array.isArray(saved.unseenQueue)){
    out.unseenQueue = saved.unseenQueue.filter(function(id){ return typeof id === 'string' && !!byId[id]; });
  }
  if(Array.isArray(saved.lastRunIds)){
    out.lastRunIds = saved.lastRunIds.filter(function(id){ return typeof id === 'string' && !!byId[id]; }).slice(0,500);
  }
  out.runSeries = Math.max(0,Math.round(Number(saved.runSeries) || 0));
  return out;
}

var state = loadState();
var appState = {screen:'menu',recordTab:'test',resultTab:'summary',previewTopic:1,modalOpen:false,paneTimer:0,recordTimer:0,startToken:0,loaderTimer:0,quotePending:false};
var nav = {depth:0};
var session = null;
var lastSessionInfo = null;
var lastSummary = null;
var marathonCount = state.settings.marathonCount;
var rafId = null;
var toastTimer = 0;
var modalState = null;
var lastFocused = null;
var quoteIndex = 0;


var space = null;
var prefersReducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

function persist(){
  try{
    localStorage.setItem(STORE_KEY,JSON.stringify(state));
  }catch(err){
    /* Storage can be disabled for file:// in some browsers. The app keeps working in memory. */
  }
}

function metaFor(id){
  var m = state.meta[id];
  if(!m || typeof m !== 'object'){
    m = {seenCount:0,lastCorrectIndex:null,avgResponseTimeMs:0,errorCount:0,correctCount:0,answeredCount:0};
    state.meta[id] = m;
  }
  if(typeof m.seenCount !== 'number') m.seenCount = 0;
  if(typeof m.errorCount !== 'number') m.errorCount = 0;
  if(typeof m.correctCount !== 'number') m.correctCount = 0;
  if(typeof m.answeredCount !== 'number') m.answeredCount = 0;
  if(typeof m.avgResponseTimeMs !== 'number') m.avgResponseTimeMs = 0;
  if(typeof m.lastCorrectIndex !== 'number') m.lastCorrectIndex = null;
  return m;
}

function topicQuestions(topicId){
  return QUESTIONS.filter(function(q){ return q.topicId === topicId; });
}

function topicStats(topicId){
  var list = topicQuestions(topicId);
  var correct = 0;
  var attempts = 0;
  var answered = 0;
  var masterySum = 0;
  for(var i = 0;i < list.length;i++){
    var m = state.meta[list[i].id];
    if(!m) continue;
    var c = Number(m.correctCount) || 0;
    var e = Number(m.errorCount) || 0;
    correct += c;
    attempts += c + e;
    if(c + e > 0){
      answered++;
      masterySum += (c / (c + e));
    }
  }
  return {
    total:list.length,
    correct:correct,
    attempts:attempts,
    answered:answered,
    pct:list.length > 0 ? Math.round((masterySum / list.length) * 100) : 0
  };
}

function topicName(topicId){
  var t = TOPIC_DEFS.filter(function(x){ return x.id === topicId; })[0];
  return t ? t.name : 'Физиология';
}

/* Переход между экранами всегда мгновенный: плавный scroll-behavior здесь
   прокручивал бы фон и создавал ощущение «уехавшей» страницы. */
function scrollToTop(){
  var sr = qs('#scrollRoot');
  if(sr && sr.scrollTop > 0) sr.scrollTop = 0;
  if(window.scrollY > 0) window.scrollTo(0,0);
}

function setScreen(name){
  appState.screen = name;
  qsa('.screen').forEach(function(section){
    section.classList.toggle('is-active',section.getAttribute('data-screen') === name);
  });
  document.body.setAttribute('data-screen',name);
  scrollToTop();
}

/* ---------- навигация и системная кнопка «назад» ---------- */
function historyPush(name){
  var depth = nav.depth + 1;
  try{
    history.pushState({physio:name,depth:depth},'');
    nav.depth = depth;
  }catch(err){
    /* file:// и приватный режим могут запрещать History API — приложение работает как обычно. */
  }
}

function historyReplace(name){
  try{ history.replaceState({physio:name,depth:nav.depth},''); }catch(err){}
}

function initHistory(){
  try{ if('scrollRestoration' in history) history.scrollRestoration = 'manual'; }catch(err){}
  try{
    history.replaceState({physio:'menu',depth:0},'');
    // Буферная запись: системный свайп/кнопка «назад» остаётся внутри приложения.
    history.pushState({physio:'menu',depth:0},'');
  }catch(err){}
  nav.depth = 0;
  window.addEventListener('popstate',handlePopState);
}

function handlePopState(event){
  var st = event.state || {};
  if(session && session.active){
    historyPush('quiz');
    setScreen('quiz');
    return;
  }
  if(session && !session.active && appState.screen === 'quiz'){
    historyPush('quiz');
    return;
  }
  if(appState.modalOpen) closeModal(false);
  var target = st.physio;
  if(!target || target === 'quiz') target = 'menu';
  navigate(target,{fromHistory:true});
}

function goBack(fallback){
  var target = fallback || 'menu';
  nav.depth = target === 'menu' ? 0 : Math.max(0, nav.depth - 1);
  historyReplace(target);
  navigate(target,{fromHistory:true});
}

function goHome(){
  try{ history.replaceState({physio:'menu',depth:0},''); }catch(err){}
  nav.depth = 0;
  try{ history.pushState({physio:'menu',depth:0},''); }catch(err){}
  navigate('menu',{fromHistory:true});
}

function navigate(name,opts){
  opts = opts || {};
  if(!opts.fromHistory){
    if(opts.replace) historyReplace(name);
    else historyPush(name);
  }
  if(name === 'menu'){
    state.runSeries = 0;
    persist();
    setScreen('menu');
    renderMenu();
    if(appState.quotePending){
      appState.quotePending = false;
      rotateQuote();
    }
    return;
  }
  if(name === 'marathon'){
    syncMarathonUI(false);
  }
  if(name === 'topics'){
    renderTopics();
  }
  if(name === 'topic'){
    renderTopicPreview();
  }
  if(name === 'marked'){
    renderMarked();
  }
  if(name === 'history'){
    renderHistory();
  }
  setScreen(name);
}

function showToast(text){
  var toast = qs('#toast');
  if(!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  if(toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){
    toast.classList.remove('show');
    toastTimer = 0;
  },2200);
}

var LOADER_DELAY = 620;
var QUESTION_MS = 30000;
var TIMER_CIRC = 119.38;
function showLoader(title,sub){
  var el = qs('#loader');
  if(!el) return;
  var t = qs('#loaderTitle');
  var s = qs('#loaderSub');
  if(t) t.textContent = title || 'Загрузка';
  if(s) s.textContent = sub || '';
  if(appState.loaderTimer){
    clearTimeout(appState.loaderTimer);
    appState.loaderTimer = 0;
  }
  el.hidden = false;
  el.classList.remove('is-out');
}
function hideLoader(){
  var el = qs('#loader');
  if(!el || el.hidden) return;
  el.classList.add('is-out');
  if(appState.loaderTimer) clearTimeout(appState.loaderTimer);
  appState.loaderTimer = setTimeout(function(){
    appState.loaderTimer = 0;
    el.hidden = true;
    el.classList.remove('is-out');
  },280);
}

function animateNumber(el,target,options){
  if(!el) return;
  options = options || {};
  var duration = typeof options.duration === 'number' ? options.duration : 720;
  var suffix = options.suffix || '';
  var from = Number(el.getAttribute('data-value'));
  if(!isFinite(from)){
    from = Number(String(el.textContent).replace(/[^\d.-]/g,'')) || 0;
  }
  if(el._numRaf) cancelAnimationFrame(el._numRaf);
  if(el._numTimer){ clearTimeout(el._numTimer); el._numTimer = 0; }
  var token = (el._numToken || 0) + 1;
  el._numToken = token;
  el.setAttribute('data-value',String(target));
  if(duration <= 0){
    el.textContent = String(target) + suffix;
    el._numRaf = 0;
    return;
  }
  var start = performance.now();
  function step(now){
    var p = clamp((now - start) / duration,0,1);
    var value = from + (target - from) * easeOutCubic(p);
    el.textContent = String(Math.round(value)) + suffix;
    if(p < 1){
      el._numRaf = requestAnimationFrame(step);
    }else{
      el.textContent = String(target) + suffix;
      el._numRaf = 0;
    }
  }
  el._numRaf = requestAnimationFrame(step);
  el._numTimer = setTimeout(function(){
    el._numTimer = 0;
    if(el._numToken !== token) return;
    if(Number(el.getAttribute('data-value')) !== target) return;
    el.textContent = String(target) + suffix;
    el._numRaf = 0;
  },duration + 80);
}

function openModal(options){
  var modal = qs('#modal');
  if(!modal) return;
  modalState = options || {};
  lastFocused = document.activeElement;
  var title = qs('#modalTitle');
  var body = qs('#modalBody');
  var confirm = qs('#modalConfirm');
  var cancel = qs('#modalCancel');
  var mark = qs('#modalMark');
  title.textContent = modalState.title || 'Подтверждение';
  body.innerHTML = modalState.html || ('<p>' + escapeHTML(modalState.message || '') + '</p>');
  confirm.textContent = modalState.confirmText || 'ОК';
  cancel.textContent = modalState.cancelText || 'Отмена';
  cancel.hidden = !!modalState.hideCancel;
  confirm.className = 'btn ' + (modalState.danger ? 'btn-danger' : 'btn-primary');
  mark.textContent = modalState.danger ? '!' : 'i';
  mark.classList.toggle('is-info',!modalState.danger);
  modal.hidden = false;
  appState.modalOpen = true;
  document.body.classList.add('modal-open');
  requestAnimationFrame(function(){ confirm.focus(); });
}

function closeModal(restoreFocus){
  var modal = qs('#modal');
  if(!modal || modal.hidden) return;
  modal.hidden = true;
  appState.modalOpen = false;
  modalState = null;
  document.body.classList.remove('modal-open');
  if(restoreFocus && lastFocused && lastFocused.focus){
    try{ lastFocused.focus(); }catch(err){}
  }
  lastFocused = null;
}

function confirmModal(){
  var callback = modalState && modalState.onConfirm;
  closeModal(false);
  if(typeof callback === 'function') callback();
}

function initQuotes(){
  renderQuote(quoteIndex);
}

/* Цитата меняется только после завершённого теста и возврата в главное меню. */
function rotateQuote(){
  if(!QUOTES.length) return;
  quoteIndex = (quoteIndex + 1) % QUOTES.length;
  renderQuote(quoteIndex);
}

function renderQuote(index){
  var q = QUOTES[index % QUOTES.length];
  var text = qs('#quoteText');
  var author = qs('#quoteAuthor');
  if(text) text.textContent = q.text;
  if(author) author.textContent = q.author;
}

/* Звуковые эффекты убраны: тренажёр полностью бесшумный. */
function playSound(){}

/* ---------- procedural deep space ---------- */
function makeStarSprite(innerColor,outerColor){
  var size = 48;
  var c = document.createElement('canvas');
  c.width = size; c.height = size;
  var g = c.getContext('2d');
  var grad = g.createRadialGradient(size / 2,size / 2,0,size / 2,size / 2,size / 2);
  grad.addColorStop(0,'rgba(255,255,255,1)');
  grad.addColorStop(0.12,innerColor);
  grad.addColorStop(0.36,outerColor);
  grad.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0,0,size,size);
  return c;
}

function makeNebula(c1,c2,c3){
  var size = 512;
  var c = document.createElement('canvas');
  c.width = size; c.height = size;
  var g = c.getContext('2d');
  var grad = g.createRadialGradient(size / 2,size / 2,0,size / 2,size / 2,size / 2);
  grad.addColorStop(0,c1);
  grad.addColorStop(0.3,c2);
  grad.addColorStop(0.62,c3);
  grad.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0,0,size,size);
  var blobs = [
    [0.31,0.36,0.24,'rgba(130,84,255,.36)'],
    [0.66,0.55,0.28,'rgba(40,180,210,.22)'],
    [0.47,0.72,0.18,'rgba(230,90,180,.18)'],
    [0.58,0.27,0.16,'rgba(255,196,120,.14)']
  ];
  for(var i = 0;i < blobs.length;i++){
    var b = blobs[i];
    var bx = size * b[0], by = size * b[1], br = size * b[2];
    var bg = g.createRadialGradient(bx,by,0,bx,by,br);
    bg.addColorStop(0,b[3]);
    bg.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle = bg;
    g.fillRect(bx - br,by - br,br * 2,br * 2);
  }
  return c;
}


function makeGalaxySprite(w,h){
  var size = Math.ceil(Math.min(2900,Math.max(w,h) * 1.55));
  var c = document.createElement('canvas');
  c.width = size; c.height = size;
  var g = c.getContext('2d');
  var cx = size / 2, cy = size / 2;
  var angle = -0.58;
  var ca = Math.cos(angle), sa = Math.sin(angle);

  g.save();
  g.translate(cx,cy);
  g.rotate(angle);
  g.scale(1,0.26);
  var rg = g.createRadialGradient(0,0,0,0,0,size * 0.46);
  rg.addColorStop(0,'rgba(212,196,255,.34)');
  rg.addColorStop(0.28,'rgba(138,122,255,.22)');
  rg.addColorStop(0.62,'rgba(74,132,226,.08)');
  rg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle = rg;
  g.beginPath(); g.arc(0,0,size * 0.46,0,Math.PI * 2); g.fill();

  var clouds = [
    [0.2,0.02,0.15,'rgba(255,118,214,.18)'],
    [-0.16,-0.03,0.19,'rgba(78,224,255,.15)'],
    [0.03,0.05,0.09,'rgba(255,206,132,.20)'],
    [0.34,-0.02,0.1,'rgba(150,120,255,.16)']
  ];
  for(var ci = 0;ci < clouds.length;ci++){
    var cl = clouds[ci];
    var gx = size * cl[0], gy = size * cl[1], gr = size * cl[2];
    var gg = g.createRadialGradient(gx,gy,0,gx,gy,gr);
    gg.addColorStop(0,cl[3]);
    gg.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle = gg;
    g.beginPath(); g.arc(gx,gy,gr,0,Math.PI * 2); g.fill();
  }
  g.restore();

  /* тёмные пылевые полосы вдоль диска — глубина и объём */
  g.save();
  g.translate(cx,cy);
  g.rotate(angle);
  for(var d = 0; d < 3; d++){
    var laneY = (d - 1) * size * 0.026 + (Math.random() - 0.5) * size * 0.008;
    var laneR = size * (0.29 + Math.random() * 0.1);
    var laneX = (Math.random() - 0.5) * size * 0.1;
    g.fillStyle = 'rgba(3,5,14,' + (0.2 + Math.random() * 0.16).toFixed(2) + ')';
    g.beginPath(); g.ellipse(laneX,laneY,laneR,size * 0.01,0,0,Math.PI * 2); g.fill();
  }
  g.restore();

  var palette = ['rgba(255,255,255,','rgba(198,220,255,','rgba(178,240,255,','rgba(255,206,240,','rgba(255,232,190,'];
  var count = Math.round(size * 1.05);
  for(var i = 0;i < count;i++){
    var along = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    var across = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    var lx = along * size * 0.46;
    var ly = across * size * 0.075;
    var px = cx + lx * ca - ly * sa;
    var py = cy + lx * sa + ly * ca;
    var pr = 0.45 + Math.random() * 1.1;
    var pa = 0.1 + Math.random() * 0.34;
    g.fillStyle = palette[(Math.random() * palette.length) | 0] + pa.toFixed(3) + ')';
    g.fillRect(px,py,pr,pr);
  }
  var bright = Math.max(6,Math.round(size * 0.006));
  for(var j = 0;j < bright;j++){
    var a2 = (Math.random() * 2 - 1);
    var b2 = (Math.random() * 2 - 1) * 0.5;
    var lx2 = a2 * size * 0.44, ly2 = b2 * size * 0.075;
    var x2 = cx + lx2 * ca - ly2 * sa;
    var y2 = cy + lx2 * sa + ly2 * ca;
    var rr = 1.1 + Math.random() * 1.5;
    var col = palette[(Math.random() * palette.length) | 0];
    var bg2 = g.createRadialGradient(x2,y2,0,x2,y2,rr * 2.2);
    bg2.addColorStop(0,col + '0.4)');
    bg2.addColorStop(1,col + '0)');
    g.fillStyle = bg2;
    g.beginPath(); g.arc(x2,y2,rr * 2.2,0,Math.PI * 2); g.fill();
  }

  /* ядро: мягкое свечение и звёздный блик */
  g.save();
  g.translate(cx,cy);
  g.rotate(angle);
  var core = g.createRadialGradient(0,0,0,0,0,size * 0.11);
  core.addColorStop(0,'rgba(255,252,244,.42)');
  core.addColorStop(0.22,'rgba(238,222,255,.22)');
  core.addColorStop(0.6,'rgba(178,150,255,.09)');
  core.addColorStop(1,'rgba(120,110,255,0)');
  g.fillStyle = core;
  g.beginPath(); g.arc(0,0,size * 0.11,0,Math.PI * 2); g.fill();
  var flareH = g.createLinearGradient(-size * 0.24,0,size * 0.24,0);
  flareH.addColorStop(0,'rgba(255,255,255,0)');
  flareH.addColorStop(0.5,'rgba(255,248,232,.19)');
  flareH.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle = flareH;
  g.fillRect(-size * 0.24,-size * 0.0022,size * 0.48,size * 0.0044);
  g.rotate(Math.PI / 2);
  var flareV = g.createLinearGradient(-size * 0.14,0,size * 0.14,0);
  flareV.addColorStop(0,'rgba(255,255,255,0)');
  flareV.addColorStop(0.5,'rgba(240,236,255,.11)');
  flareV.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle = flareV;
  g.fillRect(-size * 0.14,-size * 0.0016,size * 0.28,size * 0.0032);
  g.restore();
  return c;
}

function initSpace(){
  var canvas = qs('#space');
  var staticCanvas = qs('#spaceStatic');
  if(!canvas || !staticCanvas) return;
  var ctx = canvas.getContext('2d',{alpha:true});
  var staticCtx = staticCanvas.getContext('2d',{alpha:true});
  if(!ctx || !staticCtx) return;
  var sprites = {
    far:makeStarSprite('rgba(168,192,255,.95)','rgba(90,120,230,.36)'),
    mid:makeStarSprite('rgba(208,226,255,.98)','rgba(110,170,255,.42)'),
    near:makeStarSprite('rgba(255,255,255,1)','rgba(180,220,255,.5)'),
    violet:makeNebula('rgba(126,84,255,.34)','rgba(96,66,220,.17)','rgba(60,30,140,.045)'),
    teal:makeNebula('rgba(50,215,205,.22)','rgba(40,150,210,.12)','rgba(30,70,160,.03)'),
    rose:makeNebula('rgba(236,96,190,.24)','rgba(160,60,200,.12)','rgba(90,30,150,.03)')
  };
  var tints = [
    makeStarSprite('rgba(255,255,255,1)','rgba(178,205,255,.5)'),
    makeStarSprite('rgba(205,250,255,1)','rgba(90,200,255,.45)'),
    makeStarSprite('rgba(255,215,245,1)','rgba(235,130,215,.4)'),
    makeStarSprite('rgba(255,238,205,1)','rgba(255,190,120,.4)')
  ];
  space = {
    canvas:canvas,
    ctx:ctx,
    staticCanvas:staticCanvas,
    staticCtx:staticCtx,
    w:0,h:0,dpr:1,
    layers:[],
    dust:[],
    sprites:sprites,
    tints:tints,
    galaxy:null,
    galaxyKey:0,
    last:0,
    resizeTimer:0
  };
  resizeSpace();
  // Ресайз меняет только размеры полотна, но не пересоздаёт звёздное небо:
  // мобильные браузеры дёргают innerHeight при скрытии адресной строки, и раньше
  // это заставляло фон «перескакивать» во время прокрутки.
  window.addEventListener('resize',function(){
    if(!space) return;
    if(space.resizeTimer) clearTimeout(space.resizeTimer);
    space.resizeTimer = setTimeout(function(){
      space.resizeTimer = 0;
      resizeSpace();
    },180);
  },{passive:true});
  rafId = requestAnimationFrame(frame);
  // rAF замирает в фоновой вкладке — отсчёт всё равно идёт от performance.now().
  setInterval(function(){
    updateQuizTimer(performance.now());
  },250);
}

function resizeSpace(){
  if(!space) return;
  var w = Math.max(1,window.innerWidth);
  var h = Math.max(1,window.innerHeight);
  var coarse = !!(window.matchMedia && window.matchMedia('(hover:none)').matches);
  var compact = coarse || w < 900;
  // на телефонах рендерим в 1.5x — картинка та же, нагрузка ниже почти вдвое
  var dpr = Math.min(compact ? 1.5 : 2,window.devicePixelRatio || 1);
  // Изменения только по высоте — это адресная строка или экранная клавиатура,
  // а не настоящий ресайз. Фон в этот момент пересобирать нельзя.
  if(space.w && dpr === space.dpr && Math.abs(w - space.w) < 24 && Math.abs(h - space.h) < 90){
    return;
  }
  var first = !space.w;
  var oldW = space.w || w;
  var oldH = space.h || h;
  space.w = w; space.h = h; space.dpr = dpr;
  var canvases = [space.staticCanvas,space.canvas];
  for(var ci = 0;ci < canvases.length;ci++){
    var cv = canvases[ci];
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
  }
  space.ctx.setTransform(dpr,0,0,dpr,0,0);
  space.staticCtx.setTransform(dpr,0,0,dpr,0,0);
  if(first){
    space.layers = compact
      ? [
          createStarLayer(120,0.55,6,12,'far',0.42,1.25),
          createStarLayer(65,1.2,16,28,'mid',0.64,2.05),
          createStarLayer(28,2.15,34,58,'near',0.88,2.85)
        ]
      : [
          createStarLayer(180,0.55,6,12,'far',0.44,1.25),
          createStarLayer(96,1.25,16,28,'mid',0.68,2.05),
          createStarLayer(42,2.2,34,58,'near',0.92,2.85)
        ];
    space.dust = [];
    var dustCount = compact ? 18 : 34;
    for(var i = 0;i < dustCount;i++){
      space.dust.push({
        x:Math.random() * w,
        y:Math.random() * h,
        vx:(Math.random() - 0.5) * 5,
        vy:4 + Math.random() * 10,
        r:0.45 + Math.random() * 1.1,
        alpha:0.08 + Math.random() * 0.18
      });
    }
  }else{
    var sx = w / oldW, sy = h / oldH;
    for(var li = 0;li < space.layers.length;li++){
      var stars = space.layers[li].stars;
      for(var si = 0;si < stars.length;si++){
        stars[si].x *= sx;
        stars[si].y *= sy;
      }
    }
    for(var di = 0;di < space.dust.length;di++){
      space.dust[di].x *= sx;
      space.dust[di].y *= sy;
    }
  }
  var gkey = Math.round(Math.max(w,h) / 96);
  if(!space.galaxy || space.galaxyKey !== gkey){
    space.galaxy = makeGalaxySprite(w,h);
    space.galaxyKey = gkey;
  }
  renderStaticSpace();
}

function renderStaticSpace(){
  if(!space) return;
  var ctx = space.staticCtx;
  var w = space.w, h = space.h;
  ctx.setTransform(space.dpr,0,0,space.dpr,0,0);
  ctx.clearRect(0,0,w,h);
  var size = Math.max(w,h) * 1.02;
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = 0.44;
  ctx.drawImage(space.sprites.violet,w * 0.16 - size / 2,h * 0.24 - size / 2,size,size);
  ctx.globalAlpha = 0.33;
  ctx.drawImage(space.sprites.teal,w * 0.84 - size / 2,h * 0.74 - size / 2,size,size);
  var size3 = size * 0.78;
  ctx.globalAlpha = 0.21;
  ctx.drawImage(space.sprites.rose,w * 0.56 - size3 / 2,h * 0.46 - size3 / 2,size3,size3);
  if(space.galaxy){
    var gs = Math.max(w,h) * 1.15;
    ctx.save();
    ctx.translate(w / 2,h / 2);
    ctx.rotate(-0.055);
    ctx.globalAlpha = 0.82;
    ctx.drawImage(space.galaxy,-gs / 2,-gs / 2,gs,gs);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
}

function pickStarTint(){
  var r = Math.random();
  if(r < 0.66) return 0;
  if(r < 0.79) return 1;
  if(r < 0.9) return 2;
  return 3;
}

function createStarLayer(count,radius,speedMin,speedMax,spriteName,alpha,glowScale){
  var stars = [];
  for(var i = 0;i < count;i++){
    stars.push({
      x:Math.random() * space.w,
      y:Math.random() * space.h,
      r:radius * (0.55 + Math.random() * 0.75),
      vy:speedMin + Math.random() * (speedMax - speedMin),
      vx:(Math.random() - 0.5) * 7,
      phase:Math.random() * Math.PI * 2,
      twinkle:0.55 + Math.random() * 1.35,
      tint:pickStarTint()
    });
  }
  return {stars:stars,alpha:alpha,sprite:space.sprites[spriteName],glowScale:glowScale};
}

function drawSpace(now,dt){
  if(!space) return;
  var ctx = space.ctx;
  var w = space.w, h = space.h;
  var t = now / 1000;
  var speedScale = prefersReducedMotion ? 0.22 : 1;
  ctx.clearRect(0,0,w,h);
  ctx.globalCompositeOperation = 'lighter';
  for(var l = 0;l < space.layers.length;l++){
    var layer = space.layers[l];
    var stars = layer.stars;
    for(var i = 0;i < stars.length;i++){
      var s = stars[i];
      s.y += s.vy * speedScale * dt / 1000;
      s.x += s.vx * speedScale * dt / 1000;
      if(s.y > h + 12){ s.y = -12; s.x = Math.random() * w; }
      if(s.x > w + 12){ s.x = -12; }
      if(s.x < -12){ s.x = w + 12; }
      var tw = 0.72 + 0.28 * Math.sin(t * s.twinkle + s.phase);
      var glow = s.r * layer.glowScale;
      ctx.globalAlpha = layer.alpha * tw;
      ctx.drawImage(space.tints[s.tint] || layer.sprite,s.x - glow,s.y - glow,glow * 2,glow * 2);
    }
  }

  ctx.globalCompositeOperation = 'lighter';
  for(var d = 0;d < space.dust.length;d++){
    var p = space.dust[d];
    p.y += p.vy * speedScale * dt / 1000;
    p.x += p.vx * speedScale * dt / 1000;
    if(p.y > h + 4){ p.y = -4; p.x = Math.random() * w; }
    if(p.x > w + 4) p.x = -4;
    if(p.x < -4) p.x = w + 4;
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = 'rgba(210,225,255,1)';
    ctx.fillRect(p.x,p.y,p.r,p.r);
  }

  if(!space.meteors) space.meteors = [];
  if(space.meteors.length < 2 && Math.random() < dt / 9000){
    space.meteors.push({
      x: w * (0.08 + Math.random() * 0.84),
      y: h * Math.random() * 0.3,
      vx: 320 + Math.random() * 260,
      vy: 120 + Math.random() * 90,
      life: 0,
      ttl: 0.9 + Math.random() * 0.5,
      hue: ['150,230,255','255,168,236','255,214,150'][Math.floor(Math.random() * 3)],
      tint: 1 + Math.floor(Math.random() * 3)
    });
  }
  for(var mi = space.meteors.length - 1; mi >= 0; mi--){
    var mt = space.meteors[mi];
    mt.life += dt / 1000;
    var k = mt.life / mt.ttl;
    if(k >= 1){
      space.meteors.splice(mi,1);
      continue;
    }
    var mx = mt.x + mt.vx * mt.life;
    var my = mt.y + mt.vy * mt.life;
    var tailX = mx - mt.vx * 0.17;
    var tailY = my - mt.vy * 0.17;
    var fade = Math.sin(Math.PI * k);
    var mg = ctx.createLinearGradient(mx,my,tailX,tailY);
    mg.addColorStop(0,'rgba(255,255,255,' + (0.85 * fade).toFixed(3) + ')');
    mg.addColorStop(0.38,'rgba(' + mt.hue + ',' + (0.42 * fade).toFixed(3) + ')');
    mg.addColorStop(1,'rgba(' + mt.hue + ',0)');
    ctx.globalAlpha = 1;
    ctx.strokeStyle = mg;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(mx,my);
    ctx.lineTo(tailX,tailY);
    ctx.stroke();
    ctx.globalAlpha = 0.55 * fade;
    ctx.drawImage(space.tints[mt.tint] || space.sprites.teal,mx - 18,my - 18,36,36);
  }

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
}

function frame(now){
  rafId = requestAnimationFrame(frame);
  if(!space) return;
  var dt = space.last ? Math.min(64,now - space.last) : 16;
  space.last = now;
  drawSpace(now,dt);
  updateQuizTimer(now);
}

function pluralQuestions(n){
  var abs = Math.abs(n) % 100;
  var last = abs % 10;
  if(abs > 10 && abs < 20) return n + ' вопросов';
  if(last === 1) return n + ' вопрос';
  if(last >= 2 && last <= 4) return n + ' вопроса';
  return n + ' вопросов';
}

function renderMenu(){
  updateMarkedBadge();
  renderRecords();
}

function updateMarkedBadge(){
  var badge = qs('#markedBadge');
  if(badge) badge.textContent = String(state.marked.length);
  var wrap = badge ? badge.parentElement : null;
  if(wrap){
    wrap.setAttribute('aria-label','Сохранено вопросов: ' + state.marked.length);
  }
}

function renderRecords(){
  var panel = qs('#recordPanel');
  if(!panel) return;
  var isTest = appState.recordTab === 'test';
  panel.classList.remove('tab-out');
  qsa('.seg-btn').forEach(function(btn){
    var active = btn.getAttribute('data-tab') === appState.recordTab;
    btn.classList.toggle('is-active',active);
    btn.setAttribute('aria-selected',active ? 'true' : 'false');
    btn.setAttribute('tabindex',active ? '0' : '-1');
  });
  var r = isTest ? state.records.test : state.records.marathon;
  if(!r || !r.rank){
    panel.innerHTML =
      '<div class="record-empty">' +
        '<div><strong>' + (isTest ? 'Обычный тест ещё не пройден' : 'Марафон ещё не пройден') + '</strong>' +
        '<p>' + (isTest
          ? 'Соберите 25 ответов, удержите серию огоньков и поставьте первый личный рекорд.'
          : 'Выберите дистанцию от 50 до 500 вопросов и проверьте выносливость на длинной серии.') + '</p></div>' +
        '<span class="record-empty-mark" aria-hidden="true">◇</span>' +
      '</div>';
    return;
  }
  var rankClass = 'rank-' + r.rank;
  var seriesHTML = '';
  if(isTest && r.rank === 'SS' && r.series > 0){
    seriesHTML = '<span class="record-series">× ' + r.series + ' <small>серия SS</small></span>';
  }
  var caption = isTest
    ? (r.rank === 'SS' ? 'Идеальные прохождения подряд без выхода в меню' : 'Лучший результат по серии, проценту и времени')
    : 'Лучший результат по проценту и времени';
  var thirdLabel = isTest ? 'Лучший тест' : 'Дистанция';
  var thirdValue = isTest
    ? ((r.correct || 0) + ' / ' + (r.total || 0))
    : (pluralQuestions(r.total || 0));
  panel.innerHTML =
    '<div class="record-main">' +
      '<div class="rank-badge ' + rankClass + '">' + r.rank + '</div>' +
      '<div class="record-summary">' +
        '<span class="record-label">Лучший ранг</span>' +
        '<strong><span>' + r.rank + '</span>' + seriesHTML + '</strong>' +
        '<span class="record-caption">' + caption + '</span>' +
      '</div>' +
      '<div class="record-score"><strong id="recPct" data-value="0">0%</strong><span>точность</span></div>' +
    '</div>' +
    '<div class="record-stats">' +
      '<div class="record-stat"><span>Лучшее время</span><strong>' + formatLong(r.timeMs) + '</strong></div>' +
      '<div class="record-stat"><span>Макс. серия огоньков</span><strong>🔥 × ' + (r.maxStreak || 0) + '</strong></div>' +
      '<div class="record-stat"><span>' + thirdLabel + '</span><strong>' + thirdValue + '</strong></div>' +
    '</div>';
  animateNumber(qs('#recPct'),r.pct,{suffix:'%'});
}

function renderTopics(){
  var grid = qs('#topicGrid');
  if(!grid) return;
  var html = '';
  TOPIC_DEFS.forEach(function(t){
    var stats = topicStats(t.id);
    var touch = stats.attempts > 0 ? ('Затронуто ' + stats.answered + ' из ' + stats.total) : 'Нет ответов';
    html +=
      '<button class="topic-card" type="button" data-action="topic-preview" data-topic="' + t.id + '">' +
        '<span class="topic-top"><span class="topic-index">' + t.icon + '</span><span class="topic-count">' + pluralQuestions(stats.total) + '</span></span>' +
        '<span class="topic-name">' + escapeHTML(t.name) + '</span>' +
        '<span class="topic-desc">' + escapeHTML(t.desc) + '</span>' +
        '<span class="topic-meter"><i data-topic-bar="' + t.id + '"></i></span>' +
        '<span class="topic-foot"><strong data-topic-pct="' + t.id + '" data-value="0">0%</strong><span>' + escapeHTML(touch) + '</span></span>' +
      '</button>';
  });
  grid.innerHTML = html;
  requestAnimationFrame(function(){
    TOPIC_DEFS.forEach(function(t){
      var stats = topicStats(t.id);
      var bar = qs('[data-topic-bar="' + t.id + '"]',grid);
      var pct = qs('[data-topic-pct="' + t.id + '"]',grid);
      if(bar) bar.style.width = stats.pct + '%';
      animateNumber(pct,stats.pct,{suffix:'%',duration:850});
    });
  });
}

function openTopic(topicId){
  appState.previewTopic = topicId;
  navigate('topic');
}

function renderTopicPreview(){
  var t = TOPIC_DEFS.filter(function(x){ return x.id === appState.previewTopic; })[0];
  if(!t) return;
  var stats = topicStats(t.id);
  var count = qs('#topicPreviewCount');
  var title = qs('#topicPreviewTitle');
  var desc = qs('#topicPreviewDesc');
  var meta = qs('#topicPreviewMeta');
  var index = qs('#topicPreviewIndex');
  var pct = qs('#topicPreviewPct');
  var bar = qs('#topicPreviewBar');
  if(index) index.textContent = t.icon;
  if(count) count.textContent = pluralQuestions(stats.total) + ' · раздел ' + t.id + ' из 9';
  if(title) title.textContent = t.name;
  if(desc) desc.textContent = t.desc;
  if(meta){
    meta.textContent = stats.attempts > 0
      ? ('Верно ' + stats.correct + ' из ' + stats.attempts + ' ответов · затронуто ' + stats.answered + ' вопросов')
      : 'Ответов пока нет — начните тест по теме';
  }
  if(pct){
    pct.setAttribute('data-value','0');
    pct.textContent = '0';
    requestAnimationFrame(function(){ animateNumber(pct,stats.pct,{duration:850}); });
  }
  if(bar){
    bar.style.width = '0%';
    requestAnimationFrame(function(){ bar.style.width = stats.pct + '%'; });
  }
}

function renderMarked(){
  var list = qs('#markedList');
  if(!list) return;
  var items = state.marked.map(function(id){ return byId[id]; }).filter(Boolean);
  var count = qs('#markedCount');
  if(count) animateNumber(count,items.length,{duration:450});
  var start = qs('#markedStart');
  var clear = qs('#markedClear');
  if(start) start.disabled = items.length === 0;
  if(clear) clear.disabled = items.length === 0;
  updateMarkedBadge();
  if(!items.length){
    list.innerHTML =
      '<div class="marked-empty">' +
        '<div class="empty-icon" aria-hidden="true">☆</div>' +
        '<h3>Пока пусто</h3>' +
        '<p>Во время теста нажмите «Отметить вопрос» — формулировка сохранится здесь без вариантов ответа. Список хранится на этом устройстве, пока вы его не очистите.</p>' +
      '</div>';
    return;
  }
  var html = '';
  items.forEach(function(q,index){
    html +=
      '<div class="marked-item">' +
        '<span class="marked-num">' + (index + 1) + '</span>' +
        '<div class="marked-copy"><span class="marked-topic">' + escapeHTML(topicName(q.topicId)) + '</span><p>' + escapeHTML(q.text) + '</p></div>' +
        '<button class="marked-remove" type="button" data-action="unmark" data-id="' + q.id + '" aria-label="Убрать вопрос из отмеченных" title="Убрать из отмеченных">×</button>' +
      '</div>';
  });
  list.innerHTML = html;
}

function toggleMarked(){
  if(!session || !session.current) return;
  var id = session.current.q.id;
  var idx = state.marked.indexOf(id);
  if(idx >= 0){
    state.marked.splice(idx,1);
    showToast('Вопрос убран из отмеченных');
  }else{
    state.marked.push(id);
    showToast('Вопрос сохранён — '+ pluralQuestions(state.marked.length) + ' в банке');
  }
  persist();
  updateMarkedBadge();
  renderMarkButton();
  playSound('click');
}

function renderMarkButton(){
  var btn = qs('#markBtn');
  if(!btn || !session || !session.current) return;
  var marked = state.marked.indexOf(session.current.q.id) >= 0;
  btn.classList.toggle('is-marked',marked);
  btn.setAttribute('aria-pressed',marked ? 'true' : 'false');
  btn.setAttribute('aria-label',marked ? 'Снять отметку с вопроса' : 'Отметить вопрос');
  var star = qs('.mark-star',btn);
  var label = qs('.mark-label',btn);
  if(star) star.textContent = marked ? '★' : '☆';
  if(label) label.textContent = marked ? 'Отмечен' : 'Отметить вопрос';
}

function renderHistory(){
  var list = qs('#historyList');
  var totalEl = qs('#historyTotal');
  var clear = qs('#historyClear');
  if(!list) return;
  var entries = state.history.slice();
  if(totalEl) animateNumber(totalEl,entries.length,{duration:420});
  if(clear) clear.disabled = entries.length === 0;
  if(!entries.length){
    list.innerHTML =
      '<div class="history-empty">' +
        '<strong>Архив пока пуст</strong>' +
        'Каждая завершённая сессия появится здесь: ранг, счёт, процент, время и цветовая полоса «прошёл / не прошёл».' +
      '</div>';
    return;
  }
  var html = '';
  entries.forEach(function(entry){
    var errors = Math.max(0,(entry.total || 0) - (entry.correct || 0));
    html +=
      '<div class="history-item">' +
        '<span class="history-rank rank-' + entry.rank + '">' + entry.rank + '</span>' +
        '<div class="history-main"><strong>' + escapeHTML(entry.title || 'Тест') + '</strong>' +
          '<span>' + escapeHTML(formatDate(entry.date)) + ' · ' + formatLong(entry.timeMs) + ' · ошибок: ' + errors + ' · 🔥 ×' + (entry.maxStreak || 0) + '</span></div>' +
        '<div class="hist-score"><strong>' + entry.correct + ' / ' + entry.total + '</strong><span>' + entry.pct + '%</span></div>' +
        '<i class="hist-bar hist-' + entry.rank + '" aria-hidden="true"></i>' +
      '</div>';
  });
  list.innerHTML = html;
}

function mistakesMarkup(summary){
  var mistakes = summary && summary.mistakes ? summary.mistakes : [];
  var letters = ['A','B','C','D'];
  if(!mistakes.length){
    return {
      lead:'Ошибок нет — идеальная сессия, разбирать нечего.',
      html:'<div class="review-empty">Все ответы верные. Можно повышать темп: на вопрос даётся 30 секунд.</div>'
    };
  }
  var html = '';
  mistakes.forEach(function(m){
    var q = byId[m.id];
    if(!q) return;
    var opts = m.options && m.options.length ? m.options : q.options;
    var meta = m.timedOut
      ? ('Время вышло · Верно: ' + letters[m.correctIndex])
      : ('Ваш ответ: ' + (letters[m.chosenIndex] || '—') + ' · Верно: ' + letters[m.correctIndex]);
    html +=
      '<article class="review-item">' +
        '<div class="review-head">' +
          '<span class="review-tag">' + escapeHTML(topicName(q.topicId)) + '</span>' +
          '<span class="review-meta">' + meta + '</span>' +
        '</div>' +
        '<h3>' + escapeHTML(q.text) + '</h3>' +
        '<div class="review-options">';
    opts.forEach(function(opt,i){
      var cls = i === m.correctIndex ? ' is-correct' : (i === m.chosenIndex ? ' is-wrong' : '');
      html += '<div class="review-option' + cls + '"><span>' + letters[i] + '</span><span class="review-opt-text">' + escapeHTML(opt) + '</span></div>';
    });
    html += '</div></article>';
  });
  return {
    lead:'Ошибок ' + mistakes.length + ' из ' + summary.total + '. Ниже формулировка, ваш вариант и верный ответ — проговорите правило, прежде чем идти дальше.',
    html:html
  };
}

function renderMistakesPane(summary){
  var lead = qs('#resultMistakesLead');
  var list = qs('#resultMistakesList');
  if(!list) return;
  var built = mistakesMarkup(summary || lastSummary);
  if(lead) lead.textContent = built.lead;
  list.innerHTML = built.html;
}

function setResultTab(tab,instant){
  var pane = qs('#resultPane');
  var mistakesPane = qs('#resultMistakesPane');
  if(!pane || !mistakesPane) return;
  var showMistakes = tab === 'mistakes';
  var target = showMistakes ? mistakesPane : pane;
  var other = showMistakes ? pane : mistakesPane;
  appState.resultTab = showMistakes ? 'mistakes' : 'summary';
  qsa('.res-tab').forEach(function(btn){
    var active = btn.getAttribute('data-tab') === appState.resultTab;
    btn.classList.toggle('is-active',active);
    btn.setAttribute('aria-selected',active ? 'true' : 'false');
  });
  if(appState.paneTimer){
    clearTimeout(appState.paneTimer);
    appState.paneTimer = 0;
    pane.classList.remove('pane-out');
    mistakesPane.classList.remove('pane-out');
  }
  if(instant){
    other.hidden = true;
    other.classList.remove('pane-out');
    target.hidden = false;
    target.classList.remove('pane-out');
    return;
  }
  if(!target.hidden && other.hidden){
    target.classList.remove('pane-out');
    other.classList.remove('pane-out');
    return;
  }
  other.classList.add('pane-out');
  appState.paneTimer = setTimeout(function(){
    appState.paneTimer = 0;
    other.hidden = true;
    other.classList.remove('pane-out');
    target.hidden = false;
    target.classList.add('pane-out');
    void target.offsetWidth;
    setTimeout(function(){ target.classList.remove('pane-out'); },20);
  },200);
}

function repeatLastSession(){
  var s = lastSummary;
  if(!s || !s.ids || !s.ids.length){
    startAgainFromResult();
    return;
  }
  var opts = {ids:s.ids};
  if(s.mode === 'marathon') opts.count = s.total;
  if(s.mode === 'topic') opts.topicId = s.topicId;
  startSession(s.mode,opts);
}

function updateRangeFill(value){
  var range = qs('#marathonRange');
  if(!range) return;
  var pct = ((value - 50) / 450) * 100;
  range.style.setProperty('--pct',pct + '%');
  range.setAttribute('aria-valuetext',pluralQuestions(value));
}

function syncMarathonUI(animate){
  var input = qs('#marathonInput');
  var range = qs('#marathonRange');
  var display = qs('#marathonDisplay');
  marathonCount = clamp(Math.round(marathonCount || 100),50,500);
  if(input) input.value = String(marathonCount);
  if(range) range.value = String(marathonCount);
  updateRangeFill(marathonCount);
  if(display){
    if(animate){
      animateNumber(display,marathonCount,{duration:420});
    }else{
      display.setAttribute('data-value',String(marathonCount));
      display.textContent = String(marathonCount);
    }
  }
}

function setMarathonCount(value,source){
  var n = Math.round(Number(value));
  if(!isFinite(n)) return;
  n = clamp(n,50,500);
  marathonCount = n;
  var input = qs('#marathonInput');
  var range = qs('#marathonRange');
  var display = qs('#marathonDisplay');
  if(range && source !== 'range') range.value = String(n);
  if(input && source !== 'number') input.value = String(n);
  if(range && source === 'range') range.value = String(n);
  updateRangeFill(n);
  if(display) animateNumber(display,n,{duration:380});
  state.settings.marathonCount = n;
}

function startMarathonFlow(){
  var input = qs('#marathonInput');
  var raw = input ? parseInt(input.value,10) : marathonCount;
  if(!isFinite(raw) || raw < 50 || raw > 500){
    showToast('Диапазон марафона: от 50 до 500 вопросов');
    if(input) input.value = String(marathonCount);
    return;
  }
  marathonCount = clamp(raw,50,500);
  state.settings.marathonCount = marathonCount;
  persist();
  var actualCount = Math.min(marathonCount, QUESTIONS.length);
  if(marathonCount > QUESTIONS.length){
    showToast('В демо-версии доступно 50 вопросов — запущено ' + actualCount);
  }
  startSession('marathon',{count:actualCount});
}

function weightedPick(pool){
  if(!pool || !pool.length) return null;
  var best = null;
  var bestKey = -Infinity;
  for(var i = 0;i < pool.length;i++){
    var q = pool[i];
    var m = state.meta[q.id] || {};
    var seen = Math.max(0,Number(m.seenCount) || 0);
    /* Inverse cubic exposure: (seenCount + 1)^3 keeps unseen questions first. */
    var weight = 1 / Math.pow(seen + 1,3);
    weight *= 1 + (q.difficulty || 0) * 0.12;
    if(session.hardBoost[q.topicId] && q.difficulty >= 2) weight *= 4;
    if(session.easyPenalty[q.topicId] && q.difficulty <= 1) weight *= session.easyPenalty[q.topicId];
    /* Weighted reservoir sampling (Efraimidis-Spirakis): max exponential key wins. */
    var u = 1 - cryptoRand();
    if(u <= 0) u = 1e-9;
    var key = -Math.log(u) / weight;
    if(key > bestKey){
      bestKey = key;
      best = q;
    }
  }
  return best;
}

function prepareItem(q){
  var m = metaFor(q.id);
  var order = shuffleArray([0,1,2,3]);
  var options = order.map(function(i){ return q.options[i]; });
  var correctIndex = order.indexOf(q.correctIndex);
  if(m.seenCount > 0 && typeof m.lastCorrectIndex === 'number' && correctIndex === m.lastCorrectIndex){
    var choices = [0,1,2,3].filter(function(i){ return i !== correctIndex; });
    var swapIndex = choices[Math.floor(cryptoRand() * choices.length)];
    var tmp = options[swapIndex];
    options[swapIndex] = options[correctIndex];
    options[correctIndex] = tmp;
    correctIndex = swapIndex;
  }
  m.seenCount = (Number(m.seenCount) || 0) + 1;
  m.lastCorrectIndex = correctIndex;
  persist();
  return {
    q:q,
    options:options,
    correctIndex:correctIndex,
    shownAt:performance.now()
  };
}

function drawFromUnseenDeck(count){
  var allIds = QUESTIONS.map(function(q){ return q.id; });
  if(!Array.isArray(state.unseenQueue) || !state.unseenQueue.length){
    state.unseenQueue = shuffleArray(allIds);
  }
  var picked = [];
  var pickedMap = Object.create(null);
  while(picked.length < count && state.unseenQueue.length){
    var nextId = state.unseenQueue.shift();
    if(byId[nextId] && !pickedMap[nextId]){
      picked.push(byId[nextId]);
      pickedMap[nextId] = true;
    }
  }
  if(picked.length < count){
    var fresh = shuffleArray(allIds.filter(function(id){ return !pickedMap[id]; }));
    var tail = allIds.filter(function(id){ return !!pickedMap[id]; });
    state.unseenQueue = fresh.concat(shuffleArray(tail));
    while(picked.length < count && state.unseenQueue.length){
      var id2 = state.unseenQueue.shift();
      if(byId[id2] && !pickedMap[id2]){
        picked.push(byId[id2]);
        pickedMap[id2] = true;
      }
    }
  }
  state.lastRunIds = picked.map(function(q){ return q.id; });
  persist();
  return picked;
}

function startSession(mode,options){
  options = options || {};
  var returnScreen = appState.screen;
  var pool = QUESTIONS.slice();
  var total = 25;
  var title = 'Тест (25 вопросов)';
  var info = {mode:mode};

  var deckOrdered = false;
  if(mode === 'test'){
    total = Math.min(25,pool.length);
    if(!options.ids){
      pool = drawFromUnseenDeck(total);
      deckOrdered = true;
    }
    title = 'Тест · 25 вопросов';
    info = {mode:'test'};
  }else if(mode === 'marathon'){
    total = Math.min(clamp(Math.round(Number(options.count) || 100),50,500), QUESTIONS.length);
    if(!options.ids){
      pool = drawFromUnseenDeck(total);
      deckOrdered = true;
    }
    title = 'Марафон · ' + pluralQuestions(total);
    info = {mode:'marathon',count:total};
  }else if(mode === 'topic'){
    var topicId = Number(options.topicId) || 1;
    var topic = TOPIC_DEFS.filter(function(t){ return t.id === topicId; })[0];
    pool = topicQuestions(topicId);
    total = pool.length;
    title = topic ? topic.name : 'Тест по теме';
    info = {mode:'topic',topicId:topicId};
  }else if(mode === 'marked'){
    pool = state.marked.map(function(id){ return byId[id]; }).filter(Boolean);
    total = pool.length;
    title = 'Отмеченные вопросы';
    info = {mode:'marked'};
  }else if(mode === 'mistakes'){
    pool = [];
    total = 0;
    title = 'Работа над ошибками';
    info = {mode:'mistakes'};
  }

  var forcedIds = Array.isArray(options.ids) && options.ids.length ? options.ids.slice() : null;
  if(forcedIds){
    var forcedPool = forcedIds.map(function(id){ return byId[id]; }).filter(Boolean);
    if(forcedPool.length){
      pool = forcedPool;
      total = pool.length;
      info.ids = pool.map(function(q){ return q.id; });
      if(mode === 'mistakes'){
        title = 'Работа над ошибками · ' + pluralQuestions(total);
      }
    }
  }

  if(!pool.length || total <= 0){
    showToast('Нет доступных вопросов для этого режима');
    return;
  }

  session = {
    mode:mode,
    title:title,
    pool:pool.slice(),
    remaining:pool.slice(),
    total:Math.min(total,pool.length),
    ordered:!!forcedIds || deckOrdered,
    answers:[],
    current:null,
    correct:0,
    errors:0,
    streak:0,
    maxStreak:0,
    startTime:performance.now(),
    endTime:0,
    active:true,
    locked:false,
    inputLockUntil:0,
    advanceTimer:0,
    revealTimer:0,
    lastTickSec:30,
    lastRingAt:0,
    deadline:0,
    instant:!!options.instant,
    hardBoost:{},
    easyPenalty:{}
  };
  lastSessionInfo = info;
  lastSummary = null;
  appState.resultTab = 'summary';
  playSound('click');

  var timerText = qs('#timerText');
  if(timerText) timerText.textContent = '00:30';
  var timerEl = qs('#timer');
  if(timerEl){
    timerEl.classList.remove('is-warn','is-danger');
    timerEl.setAttribute('aria-label','Осталось 30 секунд');
  }
  var ring = qs('#timerRing');
  if(ring) ring.style.strokeDashoffset = '0';
  var feedback = qs('#quizFeedback');
  if(feedback){ feedback.textContent = 'Выберите один вариант ответа'; feedback.className = 'quiz-feedback'; }
  var streak = qs('#streak');
  if(streak) streak.classList.remove('on','bump');
  var counter = qs('#qCounter');
  if(counter) counter.textContent = '1 / ' + Math.min(total,pool.length);

  setScreen('quiz');
  appState.quizReturn = returnScreen;
  historyPush('quiz');

  if(options.instant){
    hideLoader();
    renderNext();
    return;
  }

  var token = ++appState.startToken;
  showLoader('Подбираем вопросы','Взвешенная выборка · ротация вариантов · без повторов');
  setTimeout(function(){
    if(token !== appState.startToken || !session || !session.active) return;
    hideLoader();
    renderNext();
  },LOADER_DELAY);
}

function renderNext(){
  if(!session || !session.active) return;
  if(session.answers.length >= session.total || !session.remaining.length){
    finishSession();
    return;
  }
  var q = session.ordered ? session.remaining[0] : weightedPick(session.remaining);
  if(!q){
    q = session.remaining[0];
  }
  var at = session.remaining.indexOf(q);
  if(at >= 0) session.remaining.splice(at,1);
  session.locked = false;
  session.current = prepareItem(q);
  renderQuestion();
}

function renderQuestion(){
  if(!session || !session.current) return;
  if(session.revealTimer){ clearTimeout(session.revealTimer); session.revealTimer = 0; }
  var item = session.current;
  var q = item.q;
  var counter = qs('#qCounter');
  var topic = qs('#qTopic');
  var diff = qs('#qDiff');
  var text = qs('#qText');
  var answers = qs('#answers');
  var feedback = qs('#quizFeedback');
  var letters = ['A','B','C','D'];
  if(counter) counter.textContent = (session.answers.length + 1) + ' / ' + session.total;
  if(topic) topic.textContent = topicName(q.topicId);
  if(diff) diff.textContent = DIFF_LABELS[q.difficulty] || DIFF_LABELS[0];
  if(text) text.textContent = q.text;
  if(feedback){ feedback.className = 'quiz-feedback'; feedback.textContent = 'Выберите один вариант ответа'; }
  if(answers){
    answers.classList.remove('locked');
    var html = '';
    item.options.forEach(function(option,index){
      html +=
        '<button class="answer" type="button" data-action="answer" data-index="' + index + '" style="--i:' + index + '">' +
          '<span class="answer-key" aria-hidden="true">' + letters[index] + '</span>' +
          '<span class="answer-text">' + escapeHTML(option) + '</span>' +
        '</button>';
    });
    answers.innerHTML = html;
  }
  renderMarkButton();
  renderStreak(false);
  item.shownAt = performance.now();
  session.deadline = item.shownAt + QUESTION_MS;
  session.lastTickSec = 30;
  session.lastRingAt = 0;

  var timerEl = qs('#timer');
  var timerText = qs('#timerText');
  var ring = qs('#timerRing');
  if(timerText) timerText.textContent = '00:30';
  if(timerEl){
    timerEl.classList.remove('is-warn','is-danger');
    timerEl.setAttribute('aria-label','Осталось 30 секунд');
  }
  if(ring) ring.style.strokeDashoffset = '0';

  var main = qs('#quizMain');
  if(main){
    main.classList.remove('q-enter');
    void main.offsetWidth;
    main.classList.add('q-enter');
  }
  session.inputLockUntil = performance.now() + 120;
}

function renderStreak(bump){
  var streak = qs('#streak');
  var count = qs('#streakCount');
  if(!streak || !count) return;
  var n = session ? session.streak : 0;
  var on = n >= 2;
  streak.classList.toggle('on',on);
  count.textContent = '×' + (on ? n : 2);
  streak.setAttribute('aria-label',on ? ('Серия правильных ответов: ' + n) : 'Серия правильных ответов ещё не набрана');
  if(on && bump){
    streak.classList.remove('bump');
    void streak.offsetWidth;
    streak.classList.add('bump');
  }
}

function applyHardBoost(q){
  if(!session) return;
  var adjacent = ADJACENT_TOPICS[q.topicId] || [q.topicId];
  for(var i = 0;i < adjacent.length;i++){
    session.hardBoost[adjacent[i]] = 4;
  }
}

function answerQuestion(index){
  if(!session || !session.active || session.locked || !session.current) return;
  if(index < 0 || index > 3) return;
  if(performance.now() < (session.inputLockUntil || 0)) return;
  var item = session.current;
  var q = item.q;
  var now = performance.now();
  var dt = Math.max(1,Math.round(now - item.shownAt));
  var isCorrect = index === item.correctIndex;
  var m = metaFor(q.id);
  var previousStreak = session.streak;
  session.locked = true;
  session.deadline = 0;
  var timerNow = qs('#timer');
  if(timerNow) timerNow.classList.remove('is-warn','is-danger');

  m.answeredCount = (Number(m.answeredCount) || 0) + 1;
  m.avgResponseTimeMs = m.answeredCount > 1
    ? Math.round((m.avgResponseTimeMs * (m.answeredCount - 1) + dt) / m.answeredCount)
    : dt;

  if(isCorrect){
    session.correct++;
    session.streak++;
    if(session.streak > session.maxStreak) session.maxStreak = session.streak;
    m.correctCount = (Number(m.correctCount) || 0) + 1;
    if(dt < 3000){
      var currentPenalty = session.easyPenalty[q.topicId] || 1;
      session.easyPenalty[q.topicId] = Math.min(currentPenalty,0.55);
    }
    if(dt > 8000){
      applyHardBoost(q);
    }
  }else{
    session.errors++;
    session.streak = 0;
    m.errorCount = (Number(m.errorCount) || 0) + 1;
    applyHardBoost(q);
  }

  session.answers.push({
    id:q.id,
    topicId:q.topicId,
    difficulty:q.difficulty,
    isCorrect:isCorrect,
    ms:dt,
    chosenIndex:index,
    correctIndex:item.correctIndex,
    options:item.options.slice()
  });
  persist();

  var answers = qsa('.answer',qs('#answers'));
  answers.forEach(function(btn){ btn.setAttribute('aria-disabled','true'); });
  var wrap = qs('#answers');
  if(wrap) wrap.classList.add('locked');
  if(isCorrect){
    if(answers[index]) answers[index].classList.add('correct');
  }else{
    if(answers[index]) answers[index].classList.add('wrong');
    if(answers[item.correctIndex]) answers[item.correctIndex].classList.add('correct','reveal');
  }

  var feedback = qs('#quizFeedback');
  if(feedback){
    if(isCorrect){
      feedback.className = 'quiz-feedback good';
      if(dt < 3000) feedback.textContent = 'Верно. Быстрый и уверенный ответ.';
      else if(dt > 8000){ feedback.className = 'quiz-feedback slow'; feedback.textContent = 'Верно, но дольше 8 секунд — сложные вопросы получат приоритет.'; }
      else feedback.textContent = 'Верно. Держите темп.';
    }else{
      feedback.className = 'quiz-feedback bad';
      feedback.textContent = 'Неверно. Запомните верный вариант.';
    }
  }
  renderStreak(session.streak >= 2 && session.streak > previousStreak);

  if(!isCorrect){
    playSound('error');
  }else if(session.streak >= 2){
    playSound('streak',session.streak);
  }else{
    playSound('correct');
  }

  session.advanceTimer = setTimeout(function(){
    session.advanceTimer = 0;
    if(!session || !session.active) return;
    renderNext();
  },isCorrect ? 950 : 1450);
}

function paintReveal(item,chosenIndex){
  var answers = qsa('.answer',qs('#answers'));
  answers.forEach(function(btn,i){
    if(i === item.correctIndex) btn.classList.add('correct','reveal');
    if(i === chosenIndex && chosenIndex !== item.correctIndex) btn.classList.add('wrong');
    btn.setAttribute('aria-disabled','true');
  });
  var wrap = qs('#answers');
  if(wrap) wrap.classList.add('locked');
}

function handleTimeout(){
  if(!session || !session.active || session.locked || !session.current) return;
  var item = session.current;
  var q = item.q;
  session.locked = true;
  session.deadline = 0;
  var timerEl = qs('#timer');
  if(timerEl) timerEl.classList.remove('is-warn','is-danger');

  var m = metaFor(q.id);
  m.answeredCount = (Number(m.answeredCount) || 0) + 1;
  m.avgResponseTimeMs = m.answeredCount > 1
    ? Math.round((m.avgResponseTimeMs * (m.answeredCount - 1) + QUESTION_MS) / m.answeredCount)
    : QUESTION_MS;
  m.errorCount = (Number(m.errorCount) || 0) + 1;

  session.errors++;
  session.streak = 0;
  session.answers.push({
    id:q.id,
    topicId:q.topicId,
    difficulty:q.difficulty,
    isCorrect:false,
    ms:QUESTION_MS,
    chosenIndex:-1,
    correctIndex:item.correctIndex,
    options:item.options.slice(),
    timedOut:true
  });
  persist();
  paintReveal(item,-1);

  var feedback = qs('#quizFeedback');
  if(feedback){
    feedback.className = 'quiz-feedback bad';
    feedback.textContent = 'Время вышло — ответ не выбран, вопрос засчитан как ошибка. Верный вариант подсвечен.';
  }
  renderStreak(false);
  applyHardBoost(q);
  playSound('error');

  session.advanceTimer = setTimeout(function(){
    session.advanceTimer = 0;
    if(!session || !session.active) return;
    renderNext();
  },1500);
}

function updateQuizTimer(now){
  if(!session || !session.active || appState.screen !== 'quiz' || !session.current) return;
  if(!session.deadline) return;
  var remain = Math.max(0,session.deadline - now);
  var secs = Math.ceil(remain / 1000);
  if(secs !== session.lastTickSec){
    session.lastTickSec = secs;
    var timerText = qs('#timerText');
    if(timerText) timerText.textContent = '00:' + pad2(Math.max(0,secs));
    var timer = qs('#timer');
    if(timer){
      timer.classList.toggle('is-warn',secs <= 10 && secs > 5);
      timer.classList.toggle('is-danger',secs <= 5);
      timer.setAttribute('aria-label','Осталось ' + secs + ' сек');
    }
  }
  var ring = qs('#timerRing');
  if(ring){
    ring.style.strokeDashoffset = (TIMER_CIRC * (1 - remain / QUESTION_MS)).toFixed(2);
  }
  if(remain <= 0) handleTimeout();
}

function rankFor(correct,total){
  var pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  var errors = total - correct;
  if(errors === 0) return {rank:'SS',pct:pct};
  if(errors === 1 && pct >= 64) return {rank:'S',pct:pct};
  if(pct >= 88) return {rank:'A',pct:pct};
  if(pct >= 76) return {rank:'B',pct:pct};
  if(pct >= 64) return {rank:'C',pct:pct};
  return {rank:'D',pct:pct};
}

function updateRecords(summary){
  var r;
  if(summary.mode === 'test'){
    var prevSeries = state.runSeries || 0;
    var series = summary.rank === 'SS' ? prevSeries + 1 : 0;
    state.runSeries = series;
    r = state.records.test;
    var better = !r.rank;
    if(!better){
      if(series > r.series) better = true;
      else if(series === r.series && summary.pct > r.pct) better = true;
      else if(series === r.series && summary.pct === r.pct && (r.timeMs <= 0 || summary.timeMs < r.timeMs)) better = true;
    }
    summary.recordImproved = !!better;
    if(better){
      state.records.test = {
        rank:summary.rank,
        pct:summary.pct,
        timeMs:Math.round(summary.timeMs),
        maxStreak:summary.maxStreak,
        series:series,
        correct:summary.correct,
        total:summary.total
      };
    }else{
      state.records.test.maxStreak = Math.max(state.records.test.maxStreak,summary.maxStreak);
    }
  }else if(summary.mode === 'marathon'){
    r = state.records.marathon;
    var improve = !r.rank;
    if(!improve){
      if(summary.pct > r.pct) improve = true;
      else if(summary.pct === r.pct && (r.timeMs <= 0 || summary.timeMs < r.timeMs)) improve = true;
      else if(summary.pct === r.pct && Math.abs(summary.timeMs - r.timeMs) < 1 && summary.maxStreak > r.maxStreak) improve = true;
    }
    summary.recordImproved = !!improve;
    if(improve){
      state.records.marathon = {
        rank:summary.rank,
        pct:summary.pct,
        timeMs:Math.round(summary.timeMs),
        maxStreak:summary.maxStreak,
        series:0,
        correct:summary.correct,
        total:summary.total
      };
    }else{
      state.records.marathon.maxStreak = Math.max(state.records.marathon.maxStreak,summary.maxStreak);
    }
  }
}

function buildVerdict(summary,answers){
  var byTopic = {};
  answers.forEach(function(a){
    if(!byTopic[a.topicId]) byTopic[a.topicId] = {attempts:0,correct:0,totalMs:0};
    byTopic[a.topicId].attempts++;
    byTopic[a.topicId].totalMs += a.ms;
    if(a.isCorrect) byTopic[a.topicId].correct++;
  });
  var entries = Object.keys(byTopic).map(function(key){
    var t = byTopic[key];
    return {
      id:Number(key),
      name:topicName(Number(key)),
      pct:Math.round((t.correct / t.attempts) * 100),
      attempts:t.attempts,
      avgMs:t.totalMs / t.attempts
    };
  });
  var weak = entries.filter(function(t){ return t.attempts >= 1 && t.pct < 65; }).sort(function(a,b){ return a.pct - b.pct; });
  var slow = entries.filter(function(t){ return t.avgMs > 8000; }).sort(function(a,b){ return b.avgMs - a.avgMs; });
  var text = '';

  if(summary.rank === 'SS'){
    text = 'Ни одной ошибки. Это не случайность: выбор был точным, а темп — управляемым.';
  }else if(summary.rank === 'S'){
    text = 'Одна ошибка на ' + summary.total + ' вопросов. До идеала — один ответ, но и этот результат уже сильный.';
  }else if(summary.rank === 'A'){
    text = 'Хороший уровень: материал держится, но ' + summary.errors + ' ошибок не дают назвать результат безупречным.';
  }else if(summary.rank === 'B'){
    text = 'Крепкая середина. База есть, но экзаменационная плотность пока не та: ошибки ещё слишком дороги.';
  }else if(summary.rank === 'C'){
    text = 'Порог 64% взят, но на грани. Один неудачный блок вопросов — и результат уходит в минус.';
  }else{
    text = 'Порог 64% не взят. Это не приговор, а диагностика: часть тем выучена фрагментами, без системы.';
  }

  if(weak.length){
    var names = weak.slice(0,3).map(function(t){ return t.name + ' (' + t.pct + '%)'; });
    text += ' Слабое звено: ' + names.join(', ') + '.';
  }else if(summary.errors === 1){
    text += ' Единственная ошибка не образовала слабую тему — это точечный промах, а не системный провал.';
  }else if(summary.rank !== 'SS'){
    text += ' Ошибки разбросаны по разным темам — значит, дело не в одном провале, а в стабильности.';
  }

  if(slow.length){
    var slowNames = slow.slice(0,2).map(function(t){ return t.name; });
    text += ' Дольше 8 секунд в среднем ушло на: ' + slowNames.join(', ') + '. Скорость здесь — тоже часть знания.';
  }

  if(summary.mode === 'marathon'){
    text += ' Дистанция: ' + summary.total + ' вопросов, макс. серия огоньков — ' + summary.maxStreak + '.';
  }else if(summary.mode === 'topic'){
    text += ' Раздел проверен целиком: ' + summary.total + ' вопросов.';
  }
  return text;
}

function finishSession(){
  if(!session || !session.active) return;
  session.active = false;
  appState.quotePending = true;
  if(session.advanceTimer){
    clearTimeout(session.advanceTimer);
    session.advanceTimer = 0;
  }
  if(session.revealTimer){
    clearTimeout(session.revealTimer);
    session.revealTimer = 0;
  }
  var elapsed = Math.max(1,performance.now() - session.startTime);
  session.endTime = performance.now();
  var total = session.total;
  var rankInfo = rankFor(session.correct,total);
  var summary = {
    mode:session.mode,
    title:session.title,
    rank:rankInfo.rank,
    pct:rankInfo.pct,
    correct:session.correct,
    errors:session.errors,
    total:total,
    timeMs:elapsed,
    maxStreak:session.maxStreak,
    date:new Date().toISOString()
  };
  summary.ids = session.answers.map(function(a){ return a.id; });
  summary.mistakes = session.answers.filter(function(a){ return !a.isCorrect; }).map(function(a){
    return {id:a.id,chosenIndex:a.chosenIndex,correctIndex:a.correctIndex,options:a.options,ms:a.ms,topicId:a.topicId,timedOut:!!a.timedOut};
  });
  if(session.mode === 'topic' && lastSessionInfo) summary.topicId = lastSessionInfo.topicId;
  if(session.mode === 'marathon'){
    summary.count = total;
    if(lastSessionInfo) summary.count = lastSessionInfo.count || total;
  }
  updateRecords(summary);
  summary.verdict = buildVerdict(summary,session.answers);
  state.history.unshift({
    date:summary.date,
    mode:summary.mode,
    title:summary.title,
    rank:summary.rank,
    pct:summary.pct,
    correct:summary.correct,
    total:summary.total,
    timeMs:summary.timeMs,
    maxStreak:summary.maxStreak
  });
  if(state.history.length > 40) state.history = state.history.slice(0,40);
  persist();
  lastSummary = summary;
  renderResults(summary);

  var rankSound = function(){
    if(summary.rank === 'SS' || summary.rank === 'S') playSound('rank');
  };

  var showFinalResults = function(){
    historyReplace('results');
    setScreen('results');
    rankSound();
    if(summary.rank === 'SS' || summary.rank === 'A' || summary.rank === 'D'){
      playRankAnimation(summary.rank, summary);
    }
  };

  if(session.instant){
    hideLoader();
    showFinalResults();
    return;
  }

  var token = ++appState.startToken;
  showLoader('Считаем результат','Ранг · серия · время · зоны роста');
  setTimeout(function(){
    if(token !== appState.startToken) return;
    if(appState.screen !== 'quiz') return;
    hideLoader();
    showFinalResults();
  },LOADER_DELAY);
}

function renderResults(summary){
  var mistakes = summary.mistakes || [];
  var tabCount = qs('#resultMistakesTabCount');
  if(tabCount) tabCount.textContent = String(mistakes.length);
  var mistakesBtn = qs('#resultMistakes');
  if(mistakesBtn){
    mistakesBtn.disabled = mistakes.length === 0;
    mistakesBtn.setAttribute('aria-disabled',mistakes.length ? 'false' : 'true');
  }
  renderMistakesPane(summary);
  setResultTab('summary',true);

  var rankEl = qs('#resultRank');
  var labelEl = qs('#resultRankLabel');
  var pctEl = qs('#resultPct');
  var fraction = qs('#resultFraction');
  var time = qs('#resultTime');
  var streak = qs('#resultStreak');
  var errors = qs('#resultErrors');
  var verdict = qs('#resultVerdict');
  var button = qs('#resultNew');
  var footnote = qs('#resultFootnote');
  if(rankEl){
    rankEl.className = 'rank-badge rank-' + summary.rank;
    rankEl.textContent = summary.rank;
  }
  if(labelEl) labelEl.textContent = RANK_LABELS[summary.rank] || '';
  if(pctEl){
    pctEl.setAttribute('data-value','0');
    pctEl.textContent = '0';
    animateNumber(pctEl,summary.pct,{duration:900});
  }
  if(fraction) fraction.textContent = summary.correct + ' из ' + summary.total + ' · ошибок: ' + summary.errors;
  if(time) time.textContent = formatLong(summary.timeMs);
  if(streak) streak.textContent = '🔥 × ' + summary.maxStreak;
  if(errors) errors.textContent = String(summary.errors);
  if(verdict) verdict.textContent = summary.verdict || '';
  if(button){
    var label = 'Новые тесты';
    if(summary.mode === 'marathon') label = 'Новый марафон';
    else if(summary.mode === 'topic') label = 'Ещё по теме';
    else if(summary.mode === 'marked') label = 'Ещё отмеченные';
    else if(summary.mode === 'mistakes') label = 'Новые тесты';
    button.innerHTML = '<span>' + label + '</span><span aria-hidden="true">→</span>';
  }
  if(footnote){
    if(summary.mode === 'test'){
      if(summary.recordImproved){
        footnote.textContent = summary.rank === 'SS'
          ? 'Серия SS продолжает расти, пока вы не вышли в меню.'
          : 'Рекорд обновлён по приоритету: серия → процент → время.';
      }else{
        footnote.textContent = 'Рекорд не обновлён: сохранённый результат сильнее по серии, проценту или времени.';
      }
    }else if(summary.mode === 'marathon'){
      footnote.textContent = summary.recordImproved
        ? 'Рекорд марафона обновлён: только улучшение имеет значение.'
        : 'Рекорд не обновлён: сохранённый результат сильнее по проценту или времени.';
    }else if(summary.mode === 'topic'){
      footnote.textContent = 'Процент знания раздела обновлён по фактическим ответам.';
    }else if(summary.mode === 'mistakes'){
      footnote.textContent = 'Разбор ошибок не влияет на рекорд — он существует, чтобы закрыть пробелы.';
    }else{
      footnote.textContent = 'Отмеченные вопросы остаются в банке, пока вы их не очистите.';
    }
  }
}

function startAgainFromResult(){
  var info = lastSessionInfo;
  if(!info){ navigate('menu'); return; }
  if(info.mode === 'test'){
    startSession('test');
    return;
  }
  if(info.mode === 'marathon'){
    startSession('marathon',{count:info.count || marathonCount});
    return;
  }
  if(info.mode === 'topic'){
    startSession('topic',{topicId:info.topicId});
    return;
  }
  if(info.mode === 'marked'){
    if(!state.marked.length){
      showToast('Банк отмеченных пуст — добавьте вопросы во время теста');
      navigate('marked');
      return;
    }
    startSession('marked');
    return;
  }
  if(info.mode === 'mistakes'){
    startSession('test');
  }
}

function abortSession(){
  if(session){
    session.active = false;
    if(session.advanceTimer){
      clearTimeout(session.advanceTimer);
      session.advanceTimer = 0;
    }
    if(session.revealTimer){
      clearTimeout(session.revealTimer);
      session.revealTimer = 0;
    }
    session.current = null;
  }
  session = null;
  lastSummary = null;
  state.runSeries = 0;
  persist();
}

function requestExitQuiz(){
  if(!session || !session.active) return;
  playSound('click');
  openModal({
    title:'Выйти из теста?',
    html:'<p>Вы уверены? Текущий результат будет сброшен и не сохранен</p>',
    confirmText:'Выйти',
    cancelText:'Продолжить',
    danger:true,
    onConfirm:function(){
      abortSession();
      goHome();
      showToast('Тест прерван. Результат не сохранён.');
    }
  });
}

function handleClick(event){
  var el = event.target && event.target.closest ? event.target.closest('[data-action]') : null;
  if(!el) return;
  var action = el.getAttribute('data-action');
  if(action === 'start-test'){
    startSession('test');
    return;
  }
  if(action === 'open-marathon'){
    playSound('click');
    syncMarathonUI(false);
    navigate('marathon');
    return;
  }
  if(action === 'open-topics'){
    playSound('click');
    navigate('topics');
    return;
  }
  if(action === 'open-marked'){
    playSound('click');
    navigate('marked');
    return;
  }
  if(action === 'history'){
    playSound('click');
    navigate('history');
    return;
  }
  if(action === 'record-tab'){
    var tab = el.getAttribute('data-tab');
    if(tab !== 'test' && tab !== 'marathon') return;
    if(tab === appState.recordTab) return;
    appState.recordTab = tab;
    qsa('.seg-btn').forEach(function(btn){
      var active = btn.getAttribute('data-tab') === tab;
      btn.classList.toggle('is-active',active);
      btn.setAttribute('aria-selected',active ? 'true' : 'false');
    });
    var panel = qs('#recordPanel');
    if(panel){
      panel.classList.remove('tab-in');
      panel.classList.add('tab-out');
      if(appState.recordTimer) clearTimeout(appState.recordTimer);
      appState.recordTimer = setTimeout(function(){
        appState.recordTimer = 0;
        renderRecords();
        panel.classList.remove('tab-out');
        panel.classList.add('tab-in');
        appState.recordTimer = setTimeout(function(){
          appState.recordTimer = 0;
          panel.classList.remove('tab-in');
        },460);
      },230);
    }else{
      renderRecords();
    }
    playSound('click');
    return;
  }
  if(action === 'back-menu'){
    playSound('click');
    goBack('menu');
    return;
  }
  if(action === 'back-topics'){
    playSound('click');
    goBack('topics');
    return;
  }
  if(action === 'topic-preview'){
    playSound('click');
    openTopic(Number(el.getAttribute('data-topic')));
    return;
  }
  if(action === 'start-topic'){
    startSession('topic',{topicId:appState.previewTopic});
    return;
  }
  if(action === 'start-marked'){
    if(!state.marked.length){
      showToast('Сначала отметьте хотя бы один вопрос');
      return;
    }
    startSession('marked');
    return;
  }
  if(action === 'clear-marked'){
    if(!state.marked.length) return;
    playSound('click');
    openModal({
      title:'Очистить отмеченные?',
      html:'<p>Список будет удалён без возможности восстановления. Сами вопросы и статистика ответов останутся в базе.</p>',
      confirmText:'Очистить',
      cancelText:'Отмена',
      danger:true,
      onConfirm:function(){
        state.marked = [];
        persist();
        renderMarked();
        showToast('Банк отмеченных очищен');
      }
    });
    return;
  }
  if(action === 'unmark'){
    var id = el.getAttribute('data-id');
    var idx = state.marked.indexOf(id);
    if(idx >= 0){
      state.marked.splice(idx,1);
      persist();
      renderMarked();
      updateMarkedBadge();
      showToast('Вопрос убран из отмеченных');
      playSound('click');
    }
    return;
  }
  if(action === 'start-marathon'){
    startMarathonFlow();
    return;
  }
  if(action === 'marathon-step'){
    var step = Number(el.getAttribute('data-step')) || 5;
    var input = qs('#marathonInput');
    var base = input ? parseInt(input.value,10) : marathonCount;
    if(!isFinite(base)) base = marathonCount;
    setMarathonCount(base + step,'step');
    state.settings.marathonCount = marathonCount;
    persist();
    return;
  }
  if(action === 'answer'){
    var index = Number(el.getAttribute('data-index'));
    answerQuestion(index);
    return;
  }
  if(action === 'toggle-mark'){
    toggleMarked();
    return;
  }
  if(action === 'exit-quiz'){
    requestExitQuiz();
    return;
  }
  if(action === 'result-new'){
    startAgainFromResult();
    return;
  }
  if(action === 'result-menu'){
    playSound('click');
    if(session && !session.active) session = null;
    goHome();
    return;
  }
  if(action === 'result-again'){
    playSound('click');
    repeatLastSession();
    return;
  }
  if(action === 'result-mistakes'){
    var mistakesNow = lastSummary && lastSummary.mistakes ? lastSummary.mistakes : [];
    if(!mistakesNow.length){
      showToast('Ошибок нет — работа над ошибками не нужна');
      return;
    }
    playSound('click');
    startSession('mistakes',{ids:mistakesNow.map(function(m){ return m.id; })});
    return;
  }
  if(action === 'result-tab'){
    var resultTab = el.getAttribute('data-tab');
    if(resultTab !== 'mistakes' && resultTab !== 'summary') return;
    playSound('click');
    setResultTab(resultTab,false);
    scrollToTop();
    return;
  }
  if(action === 'clear-history'){
    if(!state.history.length) return;
    playSound('click');
    openModal({
      title:'Очистить историю?',
      html:'<p>Весь архив сессий будет удалён без возможности восстановления. Рекорды и статистика вопросов останутся на месте.</p>',
      confirmText:'Очистить',
      cancelText:'Отмена',
      danger:true,
      onConfirm:function(){
        state.history = [];
        persist();
        renderHistory();
        showToast('История очищена');
      }
    });
    return;
  }
  if(action === 'modal-cancel'){
    closeModal(true);
    return;
  }
  if(action === 'modal-confirm'){
    confirmModal();
    return;
  }
}

function handleInput(event){
  var id = event.target && event.target.id;
  if(id === 'marathonRange'){
    setMarathonCount(Number(event.target.value),'range');
    return;
  }
  if(id === 'marathonInput'){
    var raw = event.target.value;
    if(raw === '') return;
    var n = Number(raw);
    if(isFinite(n) && n >= 50 && n <= 500){
      setMarathonCount(n,'number');
    }
  }
}

function handleChange(event){
  var id = event.target && event.target.id;
  if(id === 'marathonInput'){
    var n = parseInt(event.target.value,10);
    if(!isFinite(n) || n < 50 || n > 500){
      showToast('Диапазон марафона: от 50 до 500 вопросов');
      n = marathonCount;
    }
    setMarathonCount(n,'step');
    state.settings.marathonCount = marathonCount;
    persist();
    return;
  }
  if(id === 'marathonRange'){
    state.settings.marathonCount = marathonCount;
    persist();
  }
}

function handleKeydown(event){
  if(event.key === 'Escape'){
    if(appState.modalOpen){
      event.preventDefault();
      closeModal(true);
      return;
    }
    if(appState.screen === 'quiz' && session && session.active){
      event.preventDefault();
      requestExitQuiz();
      return;
    }
  }
  if(appState.modalOpen) return;
  if(appState.screen !== 'quiz' || !session || !session.active || session.locked) return;
  if(event.key === 'Enter' && event.target && event.target.id === 'marathonInput'){
    return;
  }
  var key = String(event.key || '').toLowerCase();
  var map = {a:0,b:1,c:2,d:3,'1':0,'2':1,'3':2,'4':3};
  if(Object.prototype.hasOwnProperty.call(map,key)){
    event.preventDefault();
    answerQuestion(map[key]);
  }
}

function bindEvents(){
  document.addEventListener('click',handleClick);
  document.addEventListener('input',handleInput);
  document.addEventListener('change',handleChange);
  document.addEventListener('keydown',handleKeydown);
}

function getDiagnostics(){
  var topicCounts = {};
  TOPIC_DEFS.forEach(function(t){
    topicCounts[t.id] = topicQuestions(t.id).length;
  });
  return {
    questions:QUESTIONS.length,
    topics:TOPIC_DEFS.length,
    topicCounts:topicCounts,
    screen:appState.screen,
    rafId:rafId,
    rafActive:rafId !== null,
    sessionActive:!!(session && session.active),
    sessionMode:session ? session.mode : null,
    sessionTotal:session ? session.total : 0,
    marked:state.marked.length,
    dpr:space ? space.dpr : 0,
    canvasWidth:space ? space.canvas.width : 0,
    canvasCssWidth:space ? space.w : 0,
    runSeries:state.runSeries,
    records:state.records,
    dataValid:QUESTIONS.every(function(q){
      return q && q.options && q.options.length === 4 && q.correctIndex >= 0 && q.correctIndex < 4;
    })
  };
}

function init(){
  bindEvents();
  marathonCount = clamp(Math.round(Number(state.settings.marathonCount) || 100),50,500);
  state.runSeries = 0;
  persist();
  syncMarathonUI(false);
  initQuotes();
  initSpace();
  initHistory();
  navigate('menu',{fromHistory:true});

  window.PHYSIO = {
    version:'1.0.0',
    questions:QUESTIONS,
    topics:TOPIC_DEFS,
    rankFor:rankFor,
    topicStats:topicStats,
    prepare:prepareItem,
    start:startSession,
    go:navigate,
    diagnostics:getDiagnostics,
    get state(){ return state; },
    get session(){ return session; },
    get screen(){ return appState.screen; }
  };
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded',init,{once:true});
}else{
  init();
}


/* === Isolated Rank Result Animation Module (SS / A / D) === */
var rfxState = { raf:0, timers:[], running:false };

function destroyRankAnimation(){
  rfxState.running = false;
  if(rfxState.raf){ cancelAnimationFrame(rfxState.raf); rfxState.raf = 0; }
  while(rfxState.timers.length){ clearTimeout(rfxState.timers.pop()); }
  var overlay = qs('#rankFxOverlay');
  if(!overlay) return;
  overlay.classList.remove('is-visible','phase-1','phase-2','phase-3','phase-4','can-close','is-shaking');
  overlay.classList.add('is-closing');
  var drips = qs('#rfxDripGroup');
  if(drips) drips.innerHTML = '';
  setTimeout(function(){
    overlay.hidden = true;
    overlay.classList.remove('is-closing');
  }, 420);
}

function playRankAnimation(rank, summary){
  var overlay = qs('#rankFxOverlay');
  var canvas = qs('#rfxCanvas');
  var ecgCanvas = qs('#rfxEcgCanvas');
  var dripGroup = qs('#rfxDripGroup');
  var continueBtn = qs('#rfxContinue');
  if(!overlay || !canvas || !ecgCanvas) return;

  destroyRankAnimation();
  rfxState.running = true;

  var copy = {
    SS: {
      kicker: 'АБСОЛЮТНЫЙ ГОМЕОСТАЗ',
      sub: '0 ОШИБОК • ЭТАЛОННАЯ ФИЗИОЛОГИЯ',
      desc: 'Все регуляторные системы находятся в совершенном резонансе.'
    },
    A: {
      kicker: 'УСТОЙЧИВАЯ АДАПТАЦИЯ',
      sub: 'ВЫСОКИЙ УРОВЕНЬ • БЛИЗКО К ЭТАЛОНУ',
      desc: 'Физиологический баланс подтверждён. Незначительные отклонения в пределах нормы.'
    },
    D: {
      kicker: 'КРИТИЧЕСКАЯ ДЕКОМПЕНСАЦИЯ',
      sub: 'ТЕСТ НЕ ПРОЙДЕН • ГИПОКСИЯ ЗНАНИЙ',
      desc: 'Нарушение регуляторных механизмов. Требуется срочная реанимация материала.'
    }
  }[rank];

  overlay.setAttribute('data-rank', rank);
  qs('#rfxKicker').textContent = copy.kicker;
  qs('#rfxRankLetter').textContent = rank;
  qs('#rfxSub').textContent = copy.sub;
  qs('#rfxDesc').textContent = copy.desc;

  overlay.hidden = false;
  void overlay.offsetWidth;
  overlay.classList.add('is-visible','phase-1');

  if(continueBtn){
    continueBtn.onclick = function(){ destroyRankAnimation(); };
  }

  var ctx = canvas.getContext('2d');
  var ecgCtx = ecgCanvas.getContext('2d');
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  var w = Math.max(320, window.innerWidth), h = Math.max(480, window.innerHeight);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);

  var ew = Math.min(440, Math.round(w * 0.88)), eh = 56;
  ecgCanvas.width = Math.round(ew * dpr);
  ecgCanvas.height = Math.round(eh * dpr);
  ecgCtx.setTransform(dpr,0,0,dpr,0,0);

  var particles = [];
  var pCount = rank === 'SS' ? 105 : (rank === 'A' ? 60 : 90);
  for(var i = 0; i < pCount; i++){
    particles.push({
      x: cryptoRand() * w,
      y: cryptoRand() * h,
      vx: (cryptoRand() - 0.5) * (rank === 'A' ? 28 : 20),
      vy: rank === 'SS' ? -(18 + cryptoRand() * 44) : (rank === 'D' ? (16 + cryptoRand() * 42) : (cryptoRand() - 0.5) * 24),
      r: rank === 'SS' ? (1.2 + cryptoRand() * 3.2) : (1 + cryptoRand() * 2.4),
      alpha: 0.2 + cryptoRand() * 0.75,
      phase: cryptoRand() * Math.PI * 2
    });
  }

  var drips = [];
  if(rank === 'D' && dripGroup){
    dripGroup.innerHTML = '';
    for(var d = 0; d < 16; d++){
      var cx = (w * 0.05) + cryptoRand() * (w * 0.9);
      var r = 8 + cryptoRand() * 14;
      var circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', cx.toFixed(1));
      circle.setAttribute('cy', (-20 - cryptoRand() * 60).toFixed(1));
      circle.setAttribute('r', r.toFixed(1));
      circle.setAttribute('fill', cryptoRand() > 0.35 ? '#991b1b' : '#dc2626');
      dripGroup.appendChild(circle);
      drips.push({ el: circle, y: -20 - cryptoRand() * 60, speed: 24 + cryptoRand() * 55, delay: 0.9 + cryptoRand() * 1.4 });
    }
  }

  var start = performance.now();
  var last = start;

  rfxState.timers.push(setTimeout(function(){ if(rfxState.running) overlay.classList.add('phase-2'); }, 800));
  rfxState.timers.push(setTimeout(function(){
    if(!rfxState.running) return;
    overlay.classList.add('phase-3');
    if(rank === 'D') overlay.classList.add('is-shaking');
  }, 2400));
  rfxState.timers.push(setTimeout(function(){
    if(!rfxState.running) return;
    overlay.classList.add('can-close');
  }, 3500));
  rfxState.timers.push(setTimeout(function(){
    if(!rfxState.running) return;
    overlay.classList.add('phase-4');
  }, 4400));

  function pqrst(tNorm, isD, elapsed){
    if(isD && elapsed > 1.35) return 0;
    if(isD){
      return (Math.sin(tNorm * 42) * 0.45 + (cryptoRand() - 0.5) * 0.5) * 0.85;
    }
    var x = tNorm % 1;
    if(x > 0.12 && x < 0.22) return -0.18 * Math.sin(((x - 0.12) / 0.1) * Math.PI);
    if(x >= 0.28 && x < 0.32) return 0.18;
    if(x >= 0.32 && x < 0.37) return -0.95 * Math.sin(((x - 0.32) / 0.05) * Math.PI);
    if(x >= 0.37 && x < 0.42) return 0.26;
    if(x >= 0.54 && x < 0.7) return -0.28 * Math.sin(((x - 0.54) / 0.16) * Math.PI);
    return 0;
  }

  function tick(now){
    if(!rfxState.running) return;
    rfxState.raf = requestAnimationFrame(tick);
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    var elapsed = (now - start) / 1000;

    ctx.clearRect(0,0,w,h);

    if(rank === 'SS' && elapsed > 0.6){
      var rayAlpha = Math.min(0.28, (elapsed - 0.6) * 0.14);
      ctx.save();
      ctx.translate(w / 2, h * 0.42);
      ctx.rotate(elapsed * 0.08);
      for(var r = 0; r < 12; r++){
        ctx.rotate(Math.PI / 6);
        var grad = ctx.createLinearGradient(0,0,0,Math.max(w,h) * 0.7);
        grad.addColorStop(0,'rgba(253,230,138,' + rayAlpha + ')');
        grad.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-18,0);ctx.lineTo(18,0);ctx.lineTo(90,Math.max(w,h) * 0.7);ctx.lineTo(-90,Math.max(w,h) * 0.7);
        ctx.closePath();ctx.fill();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.globalCompositeOperation = rank === 'SS' ? 'lighter' : (rank === 'A' ? 'screen' : 'source-over');
    for(var i = 0; i < particles.length; i++){
      var p = particles[i];
      p.x += p.vx * dt + Math.sin(elapsed * 1.4 + p.phase) * 8 * dt;
      p.y += p.vy * dt;
      if(p.y < -10) p.y = h + 10;
      if(p.y > h + 10) p.y = -10;
      if(p.x < -10) p.x = w + 10;
      if(p.x > w + 10) p.x = -10;

      var fadeIn = Math.min(1, elapsed / 0.9);
      ctx.globalAlpha = fadeIn * p.alpha * (0.65 + 0.35 * Math.sin(elapsed * 2 + p.phase));
      ctx.fillStyle = rank === 'SS' ? '#fbbf24' : (rank === 'A' ? '#38bdf8' : '#ef4444');
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if(rank === 'A'){
      ctx.strokeStyle = 'rgba(56,189,248,0.14)';
      ctx.lineWidth = 1;
      for(var a = 0; a < particles.length; a++){
        for(var b = a + 1; b < particles.length; b++){
          var dx = particles[a].x - particles[b].x;
          var dy = particles[a].y - particles[b].y;
          if(dx * dx + dy * dy < 9500){
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }
    ctx.restore();

    if(rank === 'D' && drips.length){
      for(var k = 0; k < drips.length; k++){
        var dr = drips[k];
        if(elapsed > dr.delay){
          dr.y += dr.speed * dt;
          if(dr.y > h + 40) dr.y = -30;
          dr.el.setAttribute('cy', dr.y.toFixed(1));
        }
      }
    }

    ecgCtx.clearRect(0,0,ew,eh);
    ecgCtx.strokeStyle = rank === 'SS' ? '#f59e0b' : (rank === 'A' ? '#38bdf8' : '#ef4444');
    ecgCtx.lineWidth = 2.2;
    ecgCtx.shadowColor = ecgCtx.strokeStyle;
    ecgCtx.shadowBlur = 10;
    ecgCtx.beginPath();
    var speed = rank === 'D' ? 1.8 : 0.9;
    for(var x = 0; x < ew; x += 2){
      var tNorm = (x / 130) - elapsed * speed;
      if(tNorm < 0) tNorm += 1000;
      var y = eh * 0.56 + pqrst(tNorm, rank === 'D', elapsed) * (eh * 0.42);
      if(x === 0) ecgCtx.moveTo(x, y);
      else ecgCtx.lineTo(x, y);
    }
    ecgCtx.stroke();
  }

  rfxState.raf = requestAnimationFrame(tick);
}



})();