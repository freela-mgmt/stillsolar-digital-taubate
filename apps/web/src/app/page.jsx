'use client'
import {useState,useEffect,useRef} from 'react'
const base='/stillsolar-digital-taubate/', phone='5512991128484', wa='https://wa.me/'+phone+'?text='
const topics=[['Painéis solares','Já tem um modelo em mente? Informe a potência em watts e o espaço disponível. Se ainda estiver pesquisando, comece pelo consumo de energia.'],['Inversores','Para um sistema existente, tenha em mãos a marca e o modelo dos módulos. Pergunte quais inversores são compatíveis.'],['Estruturas de fixação','Informe se a cobertura é de cerâmica, metal ou fibrocimento. Uma foto tirada do chão pode ajudar na conversa.']]
const faqs=[['Onde encontro o consumo em kWh?','Procure “Consumo” ou “Histórico de consumo” na conta de energia. Use a quantidade em kWh, e não o valor a pagar em reais.'],['Preciso enviar uma foto da conta?','Não. Você pode informar apenas o consumo mensal. Se decidir compartilhar a conta, cubra CPF, código de barras e outros dados pessoais.'],['Quantos painéis vou precisar?','A quantidade depende do consumo ao longo do ano, da potência dos módulos, da orientação do telhado e da sombra. A equipe pode orientar quais dados reunir para o seu caso.'],['O orçamento inclui instalação?','Confirme com a StillSolar o que está disponível para o seu endereço e peça os valores dos equipamentos e da mão de obra separadamente.']]
function Arrow(){return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 20 20 4M5 4h15v15"/></svg>}
function Logo(){return <a className="logo" href="#inicio" aria-label="StillSolar Digital"><svg viewBox="0 0 44 42" width="46" height="44" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="3.4">{Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+i*30+' 22 21)'} d="M22 1v12"/>)}</g></svg><span>StillSolar<small>Digital</small></span></a>}
export default function Home(){
const [stop,set]=useState(true),[kind,choose]=useState('Casa'),[power,amount]=useState(''),[topic,pick]=useState(''),[menu,open]=useState(false)
const reel=useRef(),box=useRef(),detail=useRef()
useEffect(()=>{const q=matchMedia('(prefers-reduced-motion: reduce)'),sync=()=>set(q.matches);sync();q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync)},[])
useEffect(()=>{
 const v=reel.current,e=box.current,m=detail.current
 let frame=0
 function draw(){
 frame=0
 const y=e.getBoundingClientRect().top,p=Math.min(1,Math.max(0,-y/(e.offsetHeight-e.firstElementChild.offsetHeight)))
 if(stop||y<=0||document.hidden)v.pause();else if(v.paused)v.play().catch(()=>set(true))
 if(stop)return
 e.style.setProperty('--zoom',1.55-p*.55);e.style.setProperty('--cut',Math.max(0,Math.min(100,180-p*200))+'%')
 e.style.setProperty('--line',p)
 if(m.duration&&Math.abs(m.currentTime-p*(m.duration-.06))>.025)m.currentTime=p*(m.duration-.06)
 }
 const tick=()=>{if(!frame)frame=requestAnimationFrame(draw)}
 draw();window.addEventListener('scroll',tick,{passive:true});window.addEventListener('resize',tick);document.addEventListener('visibilitychange',tick);m.addEventListener('loadedmetadata',tick)
 return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',tick);window.removeEventListener('resize',tick);document.removeEventListener('visibilitychange',tick);m.removeEventListener('loadedmetadata',tick)}
},[stop])
const msg='Olá, StillSolar Digital! Gostaria de um orçamento de '+(topic||'equipamentos para energia solar')+'. Tipo de imóvel: '+kind+'.'+(power?' Consumo mensal: '+power+' kWh.':'')+' Quais são os próximos passos?'
return <main className={stop?'still':''} onKeyDown={e=>{if(e.key==='Escape')open(false)}}>
<section id="inicio">
<video ref={reel} src={base+'scene.mp4'} poster={base+'cover.webp'} loop muted playsInline aria-hidden="true"/>
<header><Logo/><button className="toggle" aria-expanded={menu} onClick={()=>open(!menu)}>{menu?'Fechar ×':'Menu ☰'}</button><nav className={menu?'show':''} onClick={()=>open(false)}><a href="#atendimento">Como funciona</a><a href="#assuntos">Equipamentos</a><a href="#duvidas">Dúvidas</a><a href="#contato">Contato</a></nav><a className="talk" href={wa+encodeURIComponent('Olá, StillSolar Digital! Gostaria de informações sobre energia solar.')} target="_blank" rel="noreferrer">WhatsApp <Arrow/></a></header>
<div className="hero"><p className="label">Equipamentos fotovoltaicos</p><h1>Energia solar<br/>em Taubaté<span>.</span></h1></div>
<div className="bottom"><p>Fale com a equipe sobre o que sua casa ou empresa precisa.</p><a href="#pedido" className="cta">Pedir orçamento <Arrow/></a></div>
</section>
<button id="motion" onClick={()=>set(!stop)} aria-label={stop?'Retomar animações':'Pausar animações'}><span aria-hidden="true">{stop?'▶':'Ⅱ'}</span>{stop?'Retomar':'Pausar'}</button>
<section ref={box} id="atendimento"><div className="stage"><video ref={detail} playsInline muted preload="auto" src={base+'story.mp4'} aria-hidden="true"/><img src={base+'wide.webp'} alt="Fileiras de painéis solares em campo aberto"/><div className="copy"><p className="label">01 &nbsp; / &nbsp; Como funciona</p><h2>Da luz à<br/>tomada.</h2><p>As células do painel transformam luz em corrente contínua. O inversor converte essa energia em corrente alternada para alimentar os aparelhos do imóvel.</p><i/></div></div></section>
<section id="assuntos" className="paper"><p className="label">02 &nbsp; / &nbsp; Equipamentos</p><h2>O que você procura?</h2>{topics.map(([t,desc],i)=><article key={t}><h3>{t}</h3><p>{desc}</p><a href="#pedido" onClick={()=>pick(t)} aria-label={'Consultar '+t}>Consultar <Arrow/></a></article>)}</section>
<section id="regiao"><img src={base+'detail.webp'} alt="Painéis fotovoltaicos sob céu azul"/><div><p className="label">03 &nbsp; / &nbsp; Taubaté, SP</p><h2>Jardim Maria Augusta</h2><p>Av. Brigadeiro Faria Lima, 338<br/>Taubaté, São Paulo</p><p>Confirme o horário antes de ir. Para atendimento em outra cidade, consulte a equipe.</p><a className="link" href="https://www.google.com/maps/place/StillSolar+Digital/data=!4m7!3m6!1s0x94ccf9447f487549:0x5736a82bf3133888!8m2!3d-23.0224407!4d-45.5453735!16s%2Fg%2F11tdr24cps!19sChIJSXVIf0T5zJQRiDgT8yuoNlc?authuser=0&hl=pt-BR&g_ep=EgoyMDI2MTIxNi4wIJJjKgBIAVAD&rclk=1" target="_blank" rel="noreferrer">Ver no Google Maps <Arrow/></a></div></section>
<section id="pedido" className="paper"><div><p className="label">04 &nbsp; / &nbsp; Orçamento</p><h2>Vamos falar do seu imóvel?</h2><p>Monte sua mensagem aqui e revise no WhatsApp antes de enviar.</p></div><div className="form"><fieldset><legend>Tipo de imóvel</legend>{['Casa','Empresa','Rural','Outro'].map(t=><button key={t} aria-pressed={kind===t} onClick={()=>choose(t)}>{t}</button>)}</fieldset><label>Equipamento<select value={topic} onChange={e=>pick(e.target.value)}><option value="">Quero orientação</option>{topics.map(([t])=><option key={t}>{t}</option>)}</select></label><label>Consumo mensal em kWh (opcional)<input inputMode="numeric" placeholder="Ex. 340" value={power} onChange={e=>amount(e.target.value.replace(/\D/g,'').slice(0,8))}/></label><a id="quote" className="cta" target="_blank" rel="noreferrer" href={wa+encodeURIComponent(msg)}>Continuar no WhatsApp <Arrow/></a></div></section>
<section className="paper" id="duvidas"><p className="label">05 &nbsp; / &nbsp; Dúvidas</p><h2>Antes de pedir</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
<footer id="contato" data-studio-section="contato" aria-label="Contato"><Logo/><a href={'tel:+'+phone}>(12) 99112-8484 <Arrow/></a><p>StillSolar Digital · Taubaté, SP<br/>Prévia independente · Imagens ilustrativas</p></footer></main>}
