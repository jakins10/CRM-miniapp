const tg=window.Telegram?.WebApp;
const params=new URLSearchParams(location.search);
const $=selector=>document.querySelector(selector);
const feedback=(message,error=false)=>{const node=$('#feedback');node.textContent=message;node.classList.toggle('error',error)};
let mode=params.get('mode')==='staff'?'staff':'client';
function showMode(next){mode=next;$('#clientView').hidden=next!=='client';$('#staffView').hidden=next!=='staff';document.querySelectorAll('[data-tab]').forEach(button=>button.classList.toggle('active',button.dataset.tab===next));$('#heroTitle').innerHTML=next==='staff'?'Робота під вашим<br><em>контролем</em>':'Ваше авто<br><em>в надійних руках</em>';$('#heroText').textContent=next==='staff'?'Перегляньте пропозицію та прийміть роботу прямо тут.':'Залиште заявку за хвилину. Ми зв’яжемося з вами, щоб узгодити час ремонту.';feedback('')}
document.querySelectorAll('[data-tab]').forEach(button=>button.addEventListener('click',()=>showMode(button.dataset.tab)));
showMode(mode);
if(params.get('offer')){$('#offerCard').hidden=false;$('#acceptOffer').hidden=false;$('#staffIntro').textContent='Перевірте пропозицію перед прийняттям.';$('#offerNumber').textContent=params.get('number')||`№${params.get('offer')}`;$('#offerProblem').textContent=params.get('problem')||'Деталі роботи наведено в повідомленні бота.';$('#offerTime').textContent=params.get('time')||'Час дивіться в повідомленні бота.'}
if(tg){tg.ready();tg.expand();tg.setHeaderColor?.('#111218');tg.setBackgroundColor?.('#111218')}
const menuLaunch=Boolean(tg?.initData);
if(menuLaunch){$('#launchNote').hidden=false;$('#launchNote').textContent='З нижньої кнопки можна відкрити застосунок. Щоб надіслати заявку або прийняти ремонт, відкрийте його кнопкою в повідомленні бота.'}
function send(payload){if(!tg?.sendData||tg.platform==='unknown'){feedback('Відкрийте міні-застосунок через бота в Telegram.',true);return false}if(menuLaunch){feedback('Поверніться в чат і відкрийте застосунок кнопкою в повідомленні бота.',true);return false}tg.sendData(JSON.stringify(payload));feedback('Передаємо дані боту…');return true}
$('#leadForm').addEventListener('submit',event=>{event.preventDefault();const data=Object.fromEntries(new FormData(event.currentTarget));if(!/^\+?\d[\d\s()\-]{8,}$/.test(data.phone)){feedback('Перевірте номер телефону.',true);return}const button=event.currentTarget.querySelector('button[type=submit]');if(send({action:'create_lead',...data}))button.disabled=true});
$('#acceptOffer').addEventListener('click',()=>{const offer=Number(params.get('offer'));if(!Number.isSafeInteger(offer)||offer<1){feedback('Пропозицію не знайдено.',true);return}if(send({action:'accept_offer',offer_id:offer}))$('#acceptOffer').disabled=true});
