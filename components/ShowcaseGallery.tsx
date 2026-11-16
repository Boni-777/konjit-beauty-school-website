'use client';

import { useEffect, useState } from 'react';

const photos=[
  ['/images/salon-1.jfif','BRIDAL BEAUTY','A look for the occasion'],
  ['/images/salon-2.jfif','MAKEUP ARTISTRY','Color and expression'],
  ['/images/ethiopian-portrait-replace.jfif','ADDIS INSPIRATION','The beauty around us'],
  ['https://images.pexels.com/photos/9071398/pexels-photo-9071398.jpeg?auto=compress&cs=tinysrgb&w=900','PORTRAIT STUDY','A fresh perspective'],
  ['/images/ethiopian-portrait-one.png','ETHIOPIAN BEAUTY','Color and character'],
  ['/images/ethiopian-portrait-two.png','BRIDAL INSPIRATION','A celebration of beauty'],
];

export default function ShowcaseGallery(){
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);

  useEffect(()=>{
    if(paused) return;
    const timer=window.setInterval(()=>setActive(current=>(current+1)%photos.length),4500);
    return ()=>window.clearInterval(timer);
  },[paused]);

  function move(direction:number){setActive(current=>(current+direction+photos.length)%photos.length)}

  return <>
    <section className="gallery-grid" aria-label="Beauty and artistry photo gallery">
      {photos.map((_,slot)=>{
        const [src,tag,title]=photos[(active+slot)%photos.length];
        return <article className={`gallery-item gallery-${slot+1}`} key={`${slot}-${src}`}>
          <img src={src} alt={`${title}, Ethiopian beauty inspiration`}/>
          <div><span>{tag}</span><h2>{title}</h2></div>
        </article>;
      })}
    </section>
    <div className="gallery-controls" aria-label="Gallery controls">
      <button type="button" aria-label="Previous gallery images" onClick={()=>move(-1)}>←</button>
      <span>{String(active+1).padStart(2,'0')} <i>/</i> {String(photos.length).padStart(2,'0')}</span>
      <button type="button" aria-label="Next gallery images" onClick={()=>move(1)}>→</button>
      <button type="button" className="gallery-pause" aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>{paused?'Play':'Pause'} slideshow</button>
    </div>
  </>;
}
