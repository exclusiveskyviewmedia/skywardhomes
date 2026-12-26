(function(){
var P='';
var GROUP="https://chat.whatsapp.com/JRb1uQlUk7l7osdByXbQnd?s=cl&p=a&mlu=4&ilr=4&iam=2",KD="2349063897304",FORM="https://formspree.io/f/mdeznkez",SECS=7,last=null,busy=false;
function $(i){return document.getElementById(P+i)}
function val(i){return($(i).value||'').trim()}
function open(t){if(!$('ov'))return;last=document.activeElement;if(t){if(t.dataset.interest)$('interest').value=t.dataset.interest;if(t.dataset.branch)$('branch').value=t.dataset.branch}
$('ov').classList.add('open');document.body.style.overflow='hidden';setTimeout(function(){$('name').focus()},60)}
function close(){if(!$('ov'))return;$('ov').classList.remove('open');document.body.style.overflow='';if(last&&last.focus)last.focus()}
function submit(){
var err=$('err');err.textContent='';if(busy)return;
var n=val('name'),p=val('phone'),e=val('email'),i=$('interest').value,b=$('branch').value,m=val('msg');
if(!n){err.textContent='Please tell us your name.';return}
if(p.replace(/\D/g,'').length<10){err.textContent='Please enter a valid phone number so we can reach you.';return}
if(!/^\S+@\S+\.\S+$/.test(e)){err.textContent='Please enter a valid email address.';return}
if(!i){err.textContent='Please choose what you need.';return}
if(!b){err.textContent='Please choose a branch.';return}
var msg='Hello Skyward Homes '+b+'! I just filled your website form.\n\nName: '+n+'\nPhone: '+p+'\nEmail: '+e+'\nI need: '+i+(m?'\nNote: '+m:'')+'\n\nPlease assist me.';
var url=b==='Kaduna'?'https://wa.me/'+KD+'?text='+encodeURIComponent(msg):GROUP;
var btn=$('send');busy=true;btn.disabled=true;btn.textContent='Sending...';
fetch(FORM,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({name:n,phone:p,email:e,interest:i,branch:b,message:m,_subject:'New Skyward Homes website enquiry ('+b+'): '+n,source:'Skyward Homes website'})})
.then(function(r){if(!r.ok)throw 0;try{if(window.fbq)fbq('track','Lead')}catch(x){}
close();thankYou(n.split(' ')[0],url,b);
['name','phone','email','msg'].forEach(function(k){$(k).value=''});$('interest').value='';$('branch').value=''})
.catch(function(){err.textContent='Something went wrong. Check your connection and try again.'})
.then(function(){busy=false;btn.disabled=false;btn.textContent='Send my request'});
}
function thankYou(n,url,b){
var s=SECS,fg=$('fg');$('tyname').textContent=n||'friend';$('go').href=url;
$('tytxt').textContent=b==='Kaduna'?'You will be redirected to the WhatsApp DM of one of our representatives, who will attend to you immediately.':'A representative will reach out very soon. While you wait, you will be taken to our house hunting WhatsApp group where we post available homes every day.';
$('go').textContent=b==='Kaduna'?'Chat with our representative now':'Join our house hunting WhatsApp Group now';
$('ty').classList.add('open');document.body.style.overflow='hidden';
function paint(){$('cd').textContent=s;$('cd2').textContent=s;fg.style.strokeDashoffset=314*(1-s/SECS)}
paint();var iv=setInterval(function(){s--;paint();if(s<=0){clearInterval(iv);window.location.href=url}},1000);
}
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
var o=t.closest('[data-open]');if(o){e.preventDefault();open(o);return}
if(t.closest('#'+P+'close')||t.id===P+'ov'){close();return}
if(t.closest('#'+P+'send')){e.preventDefault();submit();return}
if(t.closest('#'+P+'burger')){$('nav').classList.toggle('open');return}
if(t.closest('#'+P+'nav a'))$('nav').classList.remove('open')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();
if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.closest('#'+P+'form')){e.preventDefault();submit()}});
function init(){
var Ly=$('layers');if(Ly&&Ly.parentNode!==document.body)document.body.appendChild(Ly);
var pg=$('page');if(pg)pg.classList.add('js-on');
var items=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
items.forEach(function(el){io.observe(el)});setTimeout(function(){items.forEach(function(el){el.classList.add('in')})},6000)}else items.forEach(function(el){el.classList.add('in')});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
