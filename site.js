
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
const phone='256754686876';
document.querySelectorAll('[data-whatsapp-form]').forEach(form=>{
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(form);
  const lines=[`Hello Nakanyonyi Ward Northern Division PDMSACCO.`,...Array.from(data.entries()).map(([k,v])=>`${k}: ${v}`)];
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener');
  const status=form.querySelector('.form-status');
  if(status)status.textContent='Your WhatsApp message is ready. Please press Send in WhatsApp to complete your enquiry.';
 });
});
document.querySelectorAll('[data-newsletter]').forEach(form=>{
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const email=form.querySelector('input[type=email]').value;
  window.location.href=`mailto:pdmsacco@example.com?subject=${encodeURIComponent('Newsletter subscription request')}&body=${encodeURIComponent('Please add me to SACCO updates. My email is '+email+'.')}`;
 });
});
