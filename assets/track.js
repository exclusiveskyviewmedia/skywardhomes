(function(){
if(window.__skyTrack)return;window.__skyTrack=1;
var NAMES={home:'Home',about:'About',services:'Services',guides:'Guides',abuja:'Abuja Branch',kaduna:'Kaduna Branch',contact:'Contact'};
var st={},timers=[],cur='',formOpen=false,formStarted=false,submitted=false;
function page(){if(window.__cur)return window.__cur==='index'?'home':window.__cur;var p=location.pathname.replace(/\/+$/,'').split('/').pop().replace('.html','');return(p===''||p==='index')?'home':p}
function base(x){var p=page(),o={page:p,page_name:NAMES[p]||p,branch:p==='abuja'?'Abuja':p==='kaduna'?'Kaduna':'General'};for(var k in x)o[k]=x[k];return o}
function std(n,x){try{window.fbq&&fbq('track',n,base(x))}catch(e){}}
function cus(n,x){try{window.fbq&&fbq('trackCustom',n,base(x))}catch(e){}}
function txt(el){return((el&&el.textContent)||'').replace(/\s+/g,' ').trim().slice(0,60)}
function where(el){if(el.closest('header'))return'header';if(el.closest('.float-wa'))return'floating button';if(el.closest('footer'))return'footer';if(el.closest('.hero'))return'hero';if(el.closest('.band'))return'banner section';if(el.closest('.modal'))return'form';var s=el.closest('section'),h=s&&s.querySelector('h2');return h?txt(h).slice(0,50):'page'}
var curForm='';
function formName(){var o=document.querySelector('.ov.open');if(!o)return curForm||'Form';return o.querySelector('[id$="urg"]')?'Kaduna rental form':o.querySelector('[id$="interest"]')?'General enquiry form':'Abuja rental form'}
window.__leadParams=function(){
submitted=true;
var ov=document.querySelector('.ov.open')||document,g=function(s){var e=ov.querySelector('[id$="'+s+'"]');return e&&e.value||''};
var loc=[].map.call(ov.querySelectorAll('input[type=checkbox]:checked'),function(c){return c.value}).join(', ');
var p=page(),br=g('branch')||(p==='abuja'?'Abuja':p==='kaduna'?'Kaduna':'General');
return{content_name:'Skyward Homes enquiry',content_category:br,branch:br,property_type:g('interest')||g('type'),urgency:g('urg'),locations:loc,source_page:p,form_type:formName()}};
function clear(){timers.forEach(clearInterval);timers=[]}
function start(first){
var p=page();if(p===cur&&!first)return;cur=p;clear();
st={scroll:{},time:{},sections:{},max:0,secs:0};
if(!first)try{window.fbq&&fbq('track','PageView')}catch(e){}
std('ViewContent',{content_name:NAMES[p]||p,content_type:'page',content_category:'Skyward Homes website'});
if(first){try{if(!sessionStorage.getItem('sky_s')){sessionStorage.setItem('sky_s','1');var q=new URLSearchParams(location.search),r='';try{r=document.referrer?new URL(document.referrer).hostname:'direct'}catch(e){r='direct'}
cus('SessionStart',{utm_source:q.get('utm_source')||'',utm_medium:q.get('utm_medium')||'',utm_campaign:q.get('utm_campaign')||'',utm_content:q.get('utm_content')||'',referrer:r})}}catch(e){}}
timers.push(setInterval(function(){if(document.visibilityState!=='visible')return;st.secs++;[30,60,120,300].forEach(function(t){if(st.secs>=t&&!st.time[t]){st.time[t]=1;cus('TimeOnPage',{seconds:t})}})},1000));
onScroll()}
var lastS=0;
function onScroll(){var n=Date.now();if(n-lastS<250)return;lastS=n;var d=document.documentElement,h=d.scrollHeight;if(!h)return;var pct=Math.round((window.pageYOffset+window.innerHeight)/h*100);if(pct>st.max)st.max=pct;[25,50,75,90].forEach(function(t){if(pct>=t&&!st.scroll[t]){st.scroll[t]=1;cus('ScrollDepth',{percent:t})}})}
window.addEventListener('scroll',onScroll,{passive:true});
window.__trackPage=function(h){window.__cur=h;start(false)};
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
var d=t.closest('[data-open]');
if(d){cus('CTA_Click',{cta_text:txt(d),cta_location:where(d),cta_type:'form'})}
if(t.closest('[id$="burger"]'))cus('MenuOpen',{});
var sm=t.closest('summary');if(sm)cus('FAQOpen',{question:txt(sm)});
if(t.closest('[id$="send"]'))cus('FormSubmitAttempt',{form_type:formName()});
var a=t.closest('a');if(!a)return;var href=a.getAttribute('href')||'',x={cta_text:txt(a),cta_location:where(a)};
if(/go$/.test(a.id||'')){cus('RepChatClick',x);std('Contact',{content_name:'Representative chat'});return}
if(/chat\.whatsapp\.com/.test(href)){cus('GroupJoinClick',x);return}
if(/wa\.me\//.test(href)){std('Contact',{content_name:'Customer care WhatsApp'});cus('CustomerCareClick',x);return}
if(/^(tel|mailto):/.test(href)){std('Contact',{content_name:href.split(':')[0]});return}
if(a.closest('header')){cus('NavClick',{link:txt(a)||'logo',destination:href});return}
if(a.closest('footer')){cus('FooterClick',{link:txt(a),destination:href});return}
var ext=/^https?:/.test(href)&&href.indexOf(location.host)<0;
if(ext){cus('OutboundClick',{url:href.slice(0,100)});return}
if(/btn/.test(a.className)){x.cta_type='link';cus('CTA_Click',x)}},true);
document.addEventListener('change',function(e){var t=e.target;if(!t||!t.closest||!t.closest('.modal'))return;
if(t.tagName==='SELECT')cus('FormFieldSelected',{field:t.id.replace(/^skh-|^skk-/,''),value:t.value});
else if(t.type==='checkbox')cus('FormFieldSelected',{field:'location',value:t.value+(t.checked?' (on)':' (off)')})});
document.addEventListener('focusin',function(e){var t=e.target;if(formOpen&&!formStarted&&t&&t.closest&&t.closest('.modal')&&/INPUT|SELECT|TEXTAREA/.test(t.tagName)){formStarted=true;cus('FormStart',{field:(t.id||'').replace(/^skh-|^skk-/,''),form_type:formName()})}});
function watch(){
document.querySelectorAll('.ov').forEach(function(o){new MutationObserver(function(){var op=o.classList.contains('open');
if(op&&!formOpen){formOpen=true;formStarted=false;submitted=false;curForm=formName();cus('FormOpen',{form_type:curForm})}
else if(!op&&formOpen){formOpen=false;if(!submitted)cus('FormAbandon',{started:formStarted,form_type:formName()})}}).observe(o,{attributes:true,attributeFilter:['class']})});
document.querySelectorAll('.ty').forEach(function(o){new MutationObserver(function(){if(o.classList.contains('open')){submitted=true;cus('ThankYouView',{});var c=o.querySelector('[id$="cd"]');if(c)new MutationObserver(function(){if(c.textContent==='0')cus('WhatsAppRedirect',{})}).observe(c,{childList:true,characterData:true,subtree:true})}}).observe(o,{attributes:true,attributeFilter:['class']})});
document.querySelectorAll('.err').forEach(function(o){new MutationObserver(function(){var m=(o.textContent||'').trim();if(m)cus('FormError',{error:m.slice(0,80),form_type:formName()})}).observe(o,{childList:true,characterData:true,subtree:true})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting&&x.target.offsetParent!==null){var h=x.target.querySelector('h2'),k=h?txt(h).slice(0,50):'section';if(!st.sections[k]){st.sections[k]=1;cus('SectionView',{section:k})}}})},{threshold:.5});
document.querySelectorAll('section').forEach(function(s){io.observe(s)})}}
window.addEventListener('pagehide',function(){cus('PageExit',{seconds:st.secs||0,max_scroll:st.max||0})});
function init(){start(true);watch()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
