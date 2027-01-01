const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.onclick=()=>burger.setAttribute('aria-expanded',menu.classList.toggle('open'));
menu.onclick=e=>{
  const a=e.target.closest('a');if(!a)return;
  menu.querySelector('.on')?.classList.remove('on');a.classList.add('on');
  menu.classList.remove('open');burger.setAttribute('aria-expanded','false');
};

// Add the WhatsApp number (format 62812xxxxxxx) so the button opens a chat.
const WA='';
const hubungi=document.querySelector('.hubungi');
if(WA){hubungi.href='https://wa.me/'+WA}
else hubungi.onclick=e=>{e.preventDefault();document.querySelector('.kontak .info').hidden=false};
