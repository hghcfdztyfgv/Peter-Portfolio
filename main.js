const modal=document.querySelector('dialog');
document.querySelectorAll('.zoom').forEach(button=>button.addEventListener('click',()=>{
 const image=button.querySelector('img');
 modal.querySelector('img').src=image.src;
 modal.querySelector('img').alt=image.alt;
 modal.querySelector('p').textContent=button.closest('figure').querySelector('figcaption')?.textContent || image.alt;
 modal.showModal();
}));
modal.querySelector('button').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
