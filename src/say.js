// How the written text is read aloud: numbers, years, dates and abbreviations become words. Used by the game and by tools/lines.mjs, which makes the list for the recordings.
const U=['нула','едно','две','три','четири','пет','шест','седем','осем','девет','десет','единайсет','дванайсет','тринайсет','четиринайсет','петнайсет','шестнайсет','седемнайсет','осемнайсет','деветнайсет'],D=['','','двайсет','трийсет','четирийсет','петдесет','шейсет','седемдесет','осемдесет','деветдесет'],H=['','сто','двеста','триста','четиристотин','петстотин','шестстотин','седемстотин','осемстотин','деветстотин'];
const join=a=>{a=a.filter(Boolean);return a.length<2?a.join(''):a.slice(0,-1).join(' ')+' и '+a[a.length-1]};
const small=(n,g)=>{const h=n/100|0,r=n%100,a=[H[h]];const one=k=>k==1?(g=='m'?'един':g=='f'?'една':'едно'):k==2&&g=='m'?'два':U[k];if(r){if(r<20)a.push(one(r));else{a.push(D[r/10|0]);if(r%10)a.push(one(r%10))}}return a.filter(Boolean)};
export function num(n,g){n=+n;if(!n)return'нула';const m=n/1e6|0,t=(n/1e3|0)%1e3,r=n%1e3,p=[];if(m)p.push(m==1?'един милион':join(small(m,'m'))+' милиона');if(t)p.push(t==1?'хиляда':join(small(t))+' хиляди');const s=small(r,g);if(!p.length)return join(s);return s.length>1?p.join(' ')+' '+join(s):s.length?p.join(' ')+' и '+s[0]:p.join(' ')}
// ordinals: the last word changes
const O={едно:'първ',две:'втор',три:'трет',четири:'четвърт',пет:'пет',шест:'шест',седем:'седм',осем:'осм',девет:'девет',десет:'десет',сто:'стот',двеста:'двестот',триста:'тристот',хиляда:'хиляден',хиляди:'хиляд'};
export function ord(n,e='а'){const w=num(n).split(' '),l=w.pop();let s=O[l]||(l.endsWith('стотин')?l.slice(0,-2)+'н':l);if(e=='и'&&/^трет$/.test(s))return[...w,'трети'].join(' ');if(e=='а'&&s=='трет')s='трет';return[...w,s+e].join(' ')}
const MO='януари|февруари|март|април|май|юни|юли|август|септември|октомври|ноември|декември';
const LET={Б:'бе',В:'ве',Г:'ге',Д:'де',Ж:'же',З:'зе',К:'ка',Л:'ле',М:'ме',Н:'не',П:'пе',Р:'ре',С:'се',Т:'те',Ф:'фе',Х:'ха',Ц:'це',Ч:'че',Ш:'ше',А:'а',Е:'е',И:'и',О:'о',У:'у',Ю:'ю',Я:'я'};
const WORD=new Set(['НАТО','НОС','ДАНС','САЩ','БРИКС','ОССЕ','ШОС','ДАР','АЗОТ','НАП','АЕЦ','ОМУ','КИП','ХИВ','АСЕАН','СИПРИ','ЮАР','ООН','ТЕЦ']);
const FULL={ЕС:'е ес',ЗУФСЗНС:'Законът за управление на системата за национална сигурност',МВнР:'Външно министерство',ИТ:'ай ти',ИИ:'изкуствен интелект',ПР:'пи ар',СССР:'ес ес ес ер',КИПКО:'КИП и киберотбрана',ПРОЗа:'проза',ЗОВСРБ:'Законът за отбраната',ВТЗ:'ве те зе',МО:'военното министерство',МЗ:'здравното министерство',ГДБОП:'ге де боп'};
const LAT={'F-16':'еф шестнайсет','Block 70':'блок седемдесет',SAFE:'сейф','ReArm Europe':'риарм юръп','Air Policing':'еър полисинг',ALTHEA:'алтеа',KFOR:'кейфор',NRF:'ен ар еф',ARF:'ей ар еф',AMF:'ей ем еф',VJTF:'ве джей ти еф',LOGFAS:'логфас',NSPA:'ен ес пи ей',FMS:'еф ем ес',CReDiT:'кредит',TIMN:'тимн',SIPRI:'сипри',IEP:'ай и пи','G-Zero':'джи зироу','ad hoc':'ад хок',imago:'имаго',image:'имидж',FPV:'еф пи ви',PESCO:'песко',ADRP:'ей ди ар пи',NATO:'НАТО',GPS:'джи пи ес',ISR:'ай ес ар',DOTMLPF:'дотмълпф'};
const ONE={W:'дабълю',E:'и',X:'хикс',Y:'игрек',T:'те',I:'и',M:'ем',N:'ен',D:'ди',O:'о',L:'ел',P:'пи',F:'еф',S:'ес',A:'а',B:'бе',C:'се',R:'ер',G:'ге',V:'ве',K:'ка',H:'ха'};
const ROM={XVIII:'осемнайсети',XIX:'деветнайсети',XXI:'двайсет и първи',XX:'двайсети',VIII:'осем',VII:'седем',VI:'шест',IV:'четири',III:'трети',II:'втори'};
const FEMY=/^(години|зони|държави|програми|думи|точки|способности|дейности|нива|равнища|министерства|цели|стратегии|области|бригади|дати|глави|букви|идеи|седмици|минути|групи|части|сили|системи|теми|неща|места|лица|хиляди)/;
const read=t=>t.replace(/<[^>]+>/g,' ').replace(/[*„“”«»"]/g,'').replace(/\u00a0/g,' ')
 .replace(/Block 70|ReArm Europe|Air Policing|G-Zero|ad hoc|F-16|[A-Za-z]{3,}/g,m=>LAT[m]||ROM[m]||m).replace(/\b(XVIII|XIX|XXI|XX|VIII|VII|VI|IV|III|II)\b/g,m=>ROM[m])
 .replace(/(^|\s)([А-Я])(\d)(?!\d)/g,(m,z,a,n)=>z+LET[a]+' '+num(n)).replace(/([А-Я])-(\d+)/g,(m,a,n)=>LET[a]+' '+num(n))
 .replace(/(\d{1,2}):(\d\d)( ?ч\.)?/g,(m,a,b)=>num(a,'m')+' и '+(+b?num(b):'нула нула')+(/ч\.$/.test(m)?'. ':''))
 .replace(/г-н\s/g,'господин ').replace(/т\.\s?е\./g,'тоест').replace(/пр\. ?Хр\./g,'преди Христа.').replace(/и т\.\s?н\./g,'и така нататък').replace(/доц\./g,'доцент').replace(/проф\./g,'професор').replace(/полк\./g,'полковник').replace(/ген\./g,'генерал')
 .replace(/чл\. ?(?=\d)/g,'член ').replace(/Чл\. ?(?=\d)/g,'Член ').replace(/ал\. ?(?=\d)/g,'алинея ').replace(/(^|[\s(])т\. ?(?=\d)/g,'$1точка ').replace(/№ ?/g,'номер ')
 .replace(/млрд\./g,'милиарда').replace(/млн\./g,'милиона').replace(/(\d) (?=\d{3}(\D|$))/g,'$1')
 .replace(/([.!?…])\s+(?=[А-ЯA-Z0-9])/g,'$1¦').replace(/(\d{4})(?:[–-](\d{4}))? ?(?:г\.|година)([\s¦]+(?=[А-Я]))?/g,(m,a,b,u,at,all)=>ord(a)+(b?' до '+ord(b):'')+' година'+(u?/(^|¦)(През|След|До|За|От|Преди|Към)( [а-я]+)? $/.test(all.slice(0,at))?' ':'. ':''))
 .replace(/(^|\. )(Не е сега |Не е )?(\d{4})(?=[:.]|$)/g,(m,z,a,b)=>z+(a||'')+ord(b))
 .replace(new RegExp('(\\d{1,2}) (?='+MO+')','g'),(m,a)=>ord(a,'и')+' ')
 .replace(/(\d+)\. (?=век)/g,(m,a)=>ord(a,'и')+' ').replace(/(\d+)-(?:те)/g,(m,a)=>{const w=num(a);return w+'те'}).replace(/(\d+)-(?:ия|ият)/g,(m,a)=>ord(a,'и')+'я').replace(/(\d+)-(?:та|ата)/g,(m,a)=>ord(a,'а')+'та').replace(/(\d+)-(ри|ти|ви|ми)/g,(m,a)=>ord(a,'и')).replace(/(\d+)-(ра|та|ва|ма)/g,(m,a)=>ord(a,'а')).replace(/(\d+)-(ро|то|во|мо|о)(?![а-я])/g,(m,a)=>ord(a,'о'))
 .replace(/(\d+)([.,]\d+)?[–-](\d+)([.,]\d+)? ?%/g,(m,a,b,c,d)=>`${a}${b||''} до ${c}${d||''}%`).replace(/(\d+),(\d+)/g,(m,a,b)=>`${num(a)} цяло и ${num(b)}`).replace(/(\d)\.(\d)/g,(m,a,b)=>`${num(a)} точка ${num(b)}`)
 .replace(/ ?%/g,' процента').replace(/(\d+)[–-](\d+)/g,'$1 до $2')
 .replace(/(\d+)( [а-я]+)?/g,(m,a,w)=>{const g=!w?'n':FEMY.test(w.trim())?(/(а|ва|ща|неща|нива|места|министерства|равнища)$/.test(w.trim())?'n':'f'):/(а|я)$/.test(w)?'m':'n';return num(a,g)+(w||'')})
 .replace(/МВнР/g,FULL.МВнР).replace(/[А-Я][а-я]?[А-Я]+[а-я]*/g,m=>FULL[m]||(WORD.has(m)?m:/^[А-Я]+$/.test(m)&&m.length<6&&!(m.length>3&&/[АЕИОУ]/.test(m))?[...m].map(c=>LET[c]||c).join(' '):m))
 .replace(/(^|[\s,:(])([A-Z])(?=[\s,.:!?)]|$)/g,(m,a,b)=>a+(ONE[b]||b)).replace(/([а-я])\+/g,'$1 плюс').replace(/ [=] /g,' равно ').replace(/ \+ /g,' плюс ').replace(/[+=]/g,' ').replace(/[()]/g,', ').replace(/\//g,' или ').replace(/[→·]/g,', ').replace(/\s[–—-]\s/g,', ').replace(/[–—]/g,', ')
 .replace(/\. +\./g,'.').replace(/\s+([,.!?:;…])/g,'$1').replace(/([,:;])[,]+/g,'$1').replace(/,([.!?:;…])/g,'$1').replace(/^[,\s]+/,'').replace(/\s+/g,' ').trim();
export const spoken=t=>read(t).replace(/¦/g,' ');
// one recording for every sentence; a colon ends one too, because terms and their meanings are said in different places
export const parts=t=>read(t).split(/¦|(?<=^(?:Точно така\.|Да[.!]|Вярно\.|Добро решение\.))\s+|(?<=[.!?…])\s+(?=[А-ЯA-Z])|(?<=:)\s+/).map(s=>s.trim()).filter(s=>/[а-я]/i.test(s)).map(s=>/[.!?…:]$/.test(s)?s:s.replace(/[,;]$/,'')+'.');
// the name of a recording
export const key=s=>{let a=2166136261,b=5381;for(const c of s.toLowerCase()){const x=c.codePointAt(0);a=Math.imul(a^x,16777619)>>>0;b=(Math.imul(b,33)+x)>>>0}return a.toString(36)+b.toString(36).slice(-4)};
