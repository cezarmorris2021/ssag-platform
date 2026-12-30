const menu=document.querySelector('.menu'), nav=document.querySelector('#navlinks');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open){closeMenu()}else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu');nav.classList.add('open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const form=document.querySelector('#quote-form');
document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>{form.elements.service.value=b.dataset.service;document.querySelector('#quote').scrollIntoView({behavior:'smooth'});form.elements.name.focus({preventScroll:true})}));
let request='';
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=Object.fromEntries(new FormData(form));request=['Hello Diamond Cut Mobile Detail,','I would like a personalized quote.','','Name: '+d.name,'Email: '+d.email,'Phone: '+(d.phone||'Not provided'),'Vehicle: '+d.vehicle,'Service: '+d.service,'Location: '+d.location,'Preferred date: '+(d.date||'Flexible'),'Notes: '+(d.notes||'None'),'','Thank you!'].join('\n');document.querySelector('#ready').hidden=false;const url='mailto:robertcotaautodetailing@gmail.com?subject='+encodeURIComponent('Diamond Cut quote request — '+d.service)+'&body='+encodeURIComponent(request);window.location.href=url});
document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(request);document.querySelector('#copy').textContent='Request copied'}catch{const t=document.createElement('textarea');t.value=request;document.querySelector('#ready').append(t);t.select();document.querySelector('#copy').textContent='Select and copy the text below'}});
document.querySelector('#year').textContent=new Date().getFullYear();
