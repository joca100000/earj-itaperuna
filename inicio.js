const el=id=>document.getElementById(id)
for(const id of ['apresentacao','areas','pessoas','endereco','telefone'])el(id).textContent=institucional[id]
el('telefone').href='tel:+55'+institucional.telefone.replace(/\D/g,'')
el('preliminar').hidden=institucional.contatosConfirmados
el('registro').textContent=institucional.inscricaoOAB
el('copiar').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(institucional.endereco)
    el('aviso').textContent='Endereço copiado.'
  }catch{
    const range=document.createRange()
    range.selectNodeContents(el('endereco'))
    const selection=window.getSelection()
    selection.removeAllRanges();selection.addRange(range)
    el('aviso').textContent='Endereço selecionado para copiar.'
  }
}
const toggle=document.querySelector('.hamb'), nav=el('nav')
function menu(show){
  toggle.setAttribute('aria-expanded',String(show))
  nav.classList.toggle('open',show)
  toggle.querySelector('use').setAttribute('href',show?'./icones.svg#X':'./icones.svg#Menu')
}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}
})
document.addEventListener('click',e=>{
  if(!toggle.contains(e.target))menu(false)
  const hash=e.target.closest('a')?.hash
  if(hash)select(hash,true)
})
function select(hash,open=false){
  for(const link of nav.querySelectorAll('a')){
    if(link.hash===hash)link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
  if(open&&['#atuacao','#equipe'].includes(hash)){
    const detail=el(hash.slice(1))
    detail.open=true
    detail.querySelector('summary').focus({preventScroll:true})
  }
}
const follow=()=>select(location.hash||'#inicio',true)
window.addEventListener('hashchange',follow)
follow()
const visibleSection=()=>{
  const pos=id=>el(id).getBoundingClientRect().top
  const threshold=innerHeight*.48
  let hash=pos('escritorio')>threshold?'#inicio':'#escritorio'
  for(const id of ['atuacao','equipe'])if(el(id).open&&pos(id)<threshold)hash='#'+id
  if(pos('contato')<threshold || innerHeight+scrollY>=document.documentElement.scrollHeight-2)hash='#contato'
  select(hash)
}
addEventListener('scroll',visibleSection,{passive:true})
el('email').textContent=institucional.email
el('email').href='mailto:'+institucional.email
let draft=''
el('mensagem').oninput=()=>{
  el('rascunho').hidden=true
  el('resultado').textContent=''
  el('mensagem').querySelector('.gold').hidden=false
}
el('mensagem').onsubmit=e=>{
  e.preventDefault()
  if(!el('nome-contato').value.trim()||!el('texto').value.trim()){
    el('resultado').textContent='Preencha seu nome e a mensagem.'
    return
  }
  draft=el('texto').value.trim()+'\n\n'+el('nome-contato').value.trim()+'\n'+el('retorno').value.trim()
  el('abrir').href='mailto:'+institucional.email+'?subject='+encodeURIComponent('Contato pelo site EARJ')+'&body='+encodeURIComponent(draft)
  el('rascunho').hidden=false
  el('mensagem').querySelector('.gold').hidden=true
  el('abrir').focus()
  el('resultado').textContent='Rascunho pronto. Nenhum e-mail enviado.'
}
el('copiar-email').onclick=async()=>{
  try{await navigator.clipboard.writeText(draft);el('resultado').textContent='Mensagem copiada.'}
  catch{el('resultado').textContent='Selecione e copie o texto no campo Mensagem.'}
}
el('local').textContent=institucional.endereco
const query=encodeURIComponent(institucional.mapa)
el('rota').href='https://www.google.com/maps/search/?api=1&query='+query+'&query_place_id=ChIJAQBAGj5gvAARMC0mf6k7oYM'
el('carregar').onclick=()=>{
  const frame=document.createElement('iframe')
  frame.title='Google Maps · Endereço preliminar do EARJ'
  frame.referrerPolicy='no-referrer'
  frame.src='https://www.google.com/maps?q='+query+'&hl=pt-BR&z=17&output=embed'
  el('mapa').replaceChildren(frame)
  el('carregar').hidden=true
  frame.focus()
}

