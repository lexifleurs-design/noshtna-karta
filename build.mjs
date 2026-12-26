import esbuild from 'esbuild';import fs from 'fs';
const r=await esbuild.build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',target:'es2020',write:false,legalComments:'none',loader:{'.webp':'dataurl'}});
const ff=(f)=>fs.readFileSync(`node_modules/@fontsource/philosopher/files/philosopher-${f}.woff2`).toString('base64');
const face=(w,s,r)=>`@font-face{font-family:Philosopher;font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${ff(`${s}-${w}-normal`)}) format('woff2');unicode-range:${r}}`;
const cy='U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116',la='U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2212';
const css=[400,700].map(w=>face(w,'cyrillic',cy)+face(w,'latin',la)).join('')+fs.readFileSync('src/style.css','utf8')+fs.readFileSync('src/bg/bg.css','utf8')+fs.readFileSync('src/course/course.css','utf8');
const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script');
const html=`<!DOCTYPE html><!-- three.js r170, Copyright 2010-2024 three.js authors, MIT License. Philosopher font by Jovanny Lemonad, SIL Open Font License 1.1. Voice: recorded with Piper, voice Dimitar (bg_BG), CC0. Source: https://github.com/lexifleurs-design/noshtna-karta --><html lang="bg"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Кота</title><meta name="claude:search" content="Кота е образователна игра на български за отбрана и сигурност. Единадесет курса в реда на лекциите, 133 урока с кратки филми, казуси и изпит, на истински места в България от плюш и глина, а накрая стратегическа карта и изпит: управляваш България четири години. Educational game about Bulgarian defence and security with plush and clay Bulgaria, lessons and a strategy exam."><style>${css}</style></head><body>
<canvas id="c" tabindex="-1"></canvas><div id="hud"><div class="k"></div><h1></h1><p></p></div><div id="stat"></div><div id="ask"></div><div id="say"></div><div id="cap"></div><div id="flash"></div><div id="dot"></div><div id="ring"></div><div id="pr"></div><div id="held"></div><div id="line"></div>
<div id="mk"><svg viewBox="0 0 24 24"><path d="M12 2l8.5 18L12 15.5 3.5 20z"/></svg><b></b></div><div id="path"></div><div id="map"></div>
<div id="top"><button id="bMap" hidden></button><button id="bFile" hidden></button><button id="bBook" hidden></button><button id="bBack" hidden></button><button id="bVoc" hidden></button><button id="bSnd"></button></div>
<div id="ttl"><h1>Кота</h1><p>Научи отбраната на България и я управлявай</p><button class="go" id="start">Към картата</button></div>
<div id="tap"></div><div id="sheet"></div><div id="book"></div><div id="res"></div><div id="fade"></div><div id="sm">Играта иска компютър и мишка. На телефон няма да е удобно.</div>
<div id="load"><b>Кота</b>Разгъваме картата<span class="bar"><i style="width:4%"></i></span></div><script>${js}</script></body></html>`;
fs.writeFileSync('build/game.html',html);console.log((html.length/1e6).toFixed(2)+' MB');
