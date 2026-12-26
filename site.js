"use strict";
const config = window.project;
const el = id => document.getElementById(id);
const local = location.protocol === "file:";
const warn = msg => {
  console.warn(msg);
  if (local) {
    const p = document.createElement("p");
    p.textContent = msg;
    el("links").after(p);
  }
};
document.title = config.title;
el("title").textContent = config.title.replace(/^EFnav:\s*/i, "");
// Font Awesome Free 5.15.4 by Fonticons, Inc. (CC BY 4.0); see icons/LICENSE.txt.
const icons = {
  arXiv: "file-pdf", Paper: "file-pdf", Code: "github",
  Video: "youtube", BibTeX: "quote-left", Models: "download"
};
for (const name of ["authors","affiliation","venue","abstract","bibtex"])
  el(name).textContent = config[name] || "";
function link(name, url) {
  url=(url||"").trim();
  if (url && !/^(https:\/\/|#|[\w.-]+\.pdf$)/i.test(url)) {
    warn("Check link: "+name);
    url="";
  }
  const a = document.createElement(url?"a":"button");
  if(url) a.href = url;
  else {
    a.disabled=true;
    a.title=name+" not yet available";
    a.setAttribute("aria-label",a.title);
  }
  a.textContent = name;
  const icon=document.createElement("img");
  icon.src="icons/"+icons[name]+".svg";
  icon.alt="";
  a.prepend(icon);
  el("links").append(a);
}
function youtubeId(value) {
  let id = value.trim();
  if (!/^[\w-]{11}$/.test(id)) {
    const u = new URL(id);
    const host = u.hostname.replace(/^(www\.|m\.)/,"");
    if (host==="youtu.be") id=u.pathname.split("/")[1];
    else if (["youtube.com","youtube-nocookie.com"].includes(host))
      id=u.searchParams.get("v") || u.pathname.match(/^\/(shorts|embed|live)\/([^/]+)/)?.[2];
    else throw Error();
  }
  if (!/^[\w-]{11}$/.test(id)) throw Error();
  return id;
}
if (config.arxiv || !config.paper) link("arXiv",config.arxiv);
else link("Paper",config.paper);
link("Code",config.code);
function youtubePlayer(url,title) {
    const id = youtubeId(url);
    const iframe = document.createElement("iframe");
    iframe.title = title;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.src = "https://www.youtube.com/embed/"+id+"?playsinline=1";
    return iframe;
}
if (config.video) {
  try {
    el("overview").append(youtubePlayer(config.video,"EFnav real-world navigation experiments"));
    el("demos").hidden=false;
  } catch { warn("Check the YouTube video link."); }
}
link("Video",el("demos").hidden ? "" : "#demos");
link("BibTeX",config.bibtex.trim() ? "#citation" : "");
if(config.models) link("Models",config.models);
const preview = (local || ["localhost","127.0.0.1"].includes(location.hostname))
  && new URLSearchParams(location.search).get("preview")==="1";
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
for (const group of config.experiments) {
  const section=document.createElement("section");
  section.id=group.title.toLowerCase().replaceAll(" ","-");
  const heading=document.createElement("h2");
  heading.textContent=group.title;
  section.append(heading);
  for (const [index,entries] of group.rows.entries()) {
    if(group.rowTitles?.[index]){
      const title=document.createElement("h3");
      title.textContent=group.rowTitles[index];
      section.append(title);
    }
    const row=document.createElement("div");
    row.className="row";
    const clips=[];
    const replay=document.createElement("button");
    function updateReplay(){
      replay.hidden=clips.filter(v=>v.hasAttribute("src")).length<2;
    }
    let visible=false;
    function playRow(reset=false) {
      for(const v of clips) {
        if(!v.hasAttribute("src")) continue;
        if(reset) v.currentTime=0;
        v.play().catch(()=>{});
      }
    }
    for (const [label,src,speed=1] of entries) {
      const figure=document.createElement("figure");
      const video=document.createElement("video");
      video.controls=video.loop=video.muted=video.playsInline=true;
      video.preload="none";
      video.setAttribute("aria-label",group.title+" - "+label);
      const caption=document.createElement("figcaption");
      caption.textContent=label;
      figure.append(video,caption);
      if(src && speed!=null){
        const badge=document.createElement("span");
        badge.className="speed-badge";
        badge.textContent=speed+"× Speed";
        figure.insertBefore(badge,caption);
      }
      clips.push(video);
      if(src) video.src=src;
      else {
        video.hidden=true;
        const hint=document.createElement("div");
        hint.className="empty";
        hint.textContent=preview?"Select a local clip":"Video coming soon";
        figure.prepend(hint);
        if (!preview) {
          row.append(figure);
          continue;
        }
        const input=document.createElement("input");
        input.type="file";
        input.accept="video/*";
        input.setAttribute("aria-label",group.title+" - "+label);
        figure.append(input);
        input.onchange=()=>{
          if (!input.files.length) return;
          if (video.src) URL.revokeObjectURL(video.src);
          video.src=URL.createObjectURL(input.files[0]);
          updateReplay();
          video.hidden=false;
          hint.hidden=true;
          if (visible && !reduceMotion.matches) playRow(true);
        };
      }
      row.append(figure);
    }
    if (!clips.length) continue;
    section.append(row);
    if(entries.length===3 && clips.length>1) {
      updateReplay();
      replay.textContent="Replay together";
      replay.onclick=()=>playRow(true);
      section.append(replay);
    }
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if (!visible) clips.forEach(v=>v.pause());
      else if (!reduceMotion.matches) playRow();
    }).observe(row);
  }
  if (section.childElementCount>1) el("experiments").append(section);
}
// Ideal 50 Hz decision clock. Sparse bins end at episode-aligned 200 ms boundaries.
const slider=el("time");
const marks={};
for(const name of ["rgb","event"]){
  marks[name]=Array.from({length:50},()=>{
    const mark=document.createElement("span");
    el(name).append(mark);
    return mark;
  });
}
function drawHistory(){
  const ms=Number(slider.value);
  const step=ms/20;
  const age=ms%100;
  el("now").textContent=ms+" ms";
  slider.setAttribute("aria-valuetext",ms+" milliseconds");
  const counts={rgb:0,event:0};
  for(const name of Object.keys(marks)){
    marks[name].forEach((mark,i)=>{
      const offset=49-i;
      const capture=step-offset;
      const valid=name==="event" || capture%5===0;
      const keep=valid && (offset<25 || capture%10===0);
      mark.className=!valid?"none":keep?"kept":"";
      mark.title=valid?(capture*20)+" ms / "+(keep?"retained":"skipped"):"";
      if(keep) counts[name]++;
    });
  }
  el("frame").textContent=(ms-age)+" ms / "+(age?"reused, age "+age+" ms":"new frame");
  el("window").textContent=(ms-20)+" – "+ms+" ms";
  el("tokens").textContent=counts.rgb+" RGB + "+counts.event+" Event";
}
let timer=null;
function pause(){
  clearInterval(timer);
  timer=null;
  el("play").textContent="Play";
}
el("play").onclick=()=>{
  if(timer!==null) return pause();
  if(slider.value===slider.max) slider.value=slider.min;
  drawHistory();
  el("play").textContent="Pause";
  timer=setInterval(()=>{
    slider.stepUp();
    drawHistory();
    if(slider.value===slider.max) pause();
  },200);
};
slider.oninput=()=>{pause();drawHistory();};
document.addEventListener("visibilitychange",()=>{if(document.hidden) pause();});
drawHistory();
function figure(id,src,alt) {
  if (!src) return;
  const img=document.createElement("img");
  img.alt=alt;
  img.loading="lazy";
  img.onerror=()=>warn("Check image: "+src);
  img.src=src;
  const a=document.createElement("a");
  a.href=id==="architecture" && config.figurePdf ? config.figurePdf : src;
  a.append(img);
  el(id).append(a);
  el(id).hidden=false;
}
figure("architecture",config.figure,"EFnav network architecture");
if(config.figure) {
  const caption=document.createElement("figcaption");
  caption.textContent="Figure 1. Overview of the EFnav navigation framework.";
  el("architecture").append(caption);
}
if(config.results) {
  el("evaluation").hidden=false;
  figure("results",config.results,config.resultsCaption||"Navigation evaluation");
  const caption=document.createElement("figcaption");
  caption.textContent=config.resultsCaption;
  el("results").append(caption);
}
el("citation").hidden=!config.bibtex.trim();
el("copy").onclick=async()=>{
  try { await navigator.clipboard.writeText(config.bibtex); el("copy").textContent="Copied"; }
  catch { window.getSelection().selectAllChildren(el("bibtex")); el("copy").textContent="Press Ctrl/Cmd + C"; }
};
