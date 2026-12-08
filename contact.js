(function(){
var f=document.getElementById('cf'),st=document.getElementById('st'),btn=document.getElementById('send'),tok='';
var MSG={link:'ممنوع وضع روابط أو عناوين مواقع في الرسالة. اكتب نصًا فقط.',email:'البريد الإلكتروني غير صحيح.',name:'اكتب اسمك (حتى 80 حرفًا).',short:'الرسالة قصيرة جدًا.',too_long:'الرسالة أطول من المسموح (1500 حرف).',captcha:'فشل التحقق الأمني، أعد المحاولة.',rate:'وصلت للحد الأقصى من الرسائل هذه الساعة. حاول لاحقًا.',send:'تعذر الإرسال الآن. حاول لاحقًا.'};
window.onTs=function(t){tok=t;btn.disabled=false};
window.onTsX=function(){tok='';btn.disabled=true};
btn.disabled=true;
f.addEventListener('submit',function(e){
 e.preventDefault();st.className='';st.textContent='';
 btn.disabled=true;
 fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:f.name.value,email:f.email.value,message:f.message.value,website:f.website.value,token:tok})})
 .then(function(r){return r.json().catch(function(){return{ok:false,error:'send'}})})
 .then(function(j){
  if(j.ok){st.className='ok';st.textContent='تم إرسال رسالتك. شكرًا لك.';f.reset();}
  else{st.className='er';st.textContent=MSG[j.error]||MSG.send;}
  if(window.turnstile)try{window.turnstile.reset()}catch(x){}
  tok='';btn.disabled=true;
 }).catch(function(){st.className='er';st.textContent=MSG.send;btn.disabled=true;if(window.turnstile)try{window.turnstile.reset()}catch(x){}});
});
})();
