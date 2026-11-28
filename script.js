const pages=[["home","Home"],["about","About"],["project","Project"],["sertificate","Sertificate"],["contact","Contact"]];
const current=(location.pathname.split("/").pop()||"home.html").replace(".html","");
const NAME="M.Fais Maulana"; // ganti dengan nama Anda

// Header & footer
document.body.insertAdjacentHTML("afterbegin",`<header><div class="wrap"><a class="logo" href="home.html">${NAME}</a>
<div style="display:flex;gap:8px;align-items:center"><nav id="nav">${pages.map(([f,t])=>`<a href="${f}.html"${f===current?' class="active" aria-current="page"':""}>${t}</a>`).join("")}</nav>
<button class="icon-btn" id="themeBtn" aria-label="Ganti tema">◐</button>
<button class="icon-btn" id="menuBtn" aria-label="Buka menu">☰</button></div></div></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap">© ${new Date().getFullYear()} ${NAME}. Semua hak dilindungi.</div></footer>`);

// Menu mobile
document.getElementById("menuBtn").onclick=()=>document.getElementById("nav").classList.toggle("open");

// Tema (disimpan jika storage tersedia)
const root=document.documentElement;
try{const t=localStorage.getItem("theme");if(t)root.dataset.theme=t}catch(e){}
document.getElementById("themeBtn").onclick=()=>{
  const dark=root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
  root.dataset.theme=dark?"light":"dark";
  try{localStorage.setItem("theme",root.dataset.theme)}catch(e){}
};

// Home: teks mengetik
const role=document.getElementById("role");
if(role){
  const words=["Web Developer","UI Designer","Problem Solver"];let w=0,c=0,del=false;
  (function tick(){
    const word=words[w];role.textContent=word.slice(0,c);
    if(!del&&c===word.length){del=true;return setTimeout(tick,1400)}
    if(del&&c===0){del=false;w=(w+1)%words.length}
    c+=del?-1:1;setTimeout(tick,del?50:90);
  })();
}

// About: bar skill
document.querySelectorAll(".bar i").forEach(b=>requestAnimationFrame(()=>b.style.width=b.dataset.w+"%"));

// Project: filter
document.querySelectorAll(".filters button").forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("on"));btn.classList.add("on");
  document.querySelectorAll("[data-cat]").forEach(c=>c.hidden=btn.dataset.f!=="all"&&c.dataset.cat!==btn.dataset.f);
});

// Sertifikat: dialog detail
const dlg=document.getElementById("dlg");
if(dlg){
  document.querySelectorAll(".cert").forEach(c=>c.onclick=()=>{
    dlg.querySelector("h3").textContent=c.dataset.title;
    dlg.querySelector("p").textContent=c.dataset.desc;
    dlg.showModal();
  });
}

// Contact: validasi form
const form=document.getElementById("contactForm");
if(form){
  form.onsubmit=e=>{
    e.preventDefault();let ok=true;
    form.querySelectorAll("input,textarea").forEach(f=>{
      const err=f.parentElement.querySelector(".err");let m="";
      if(!f.value.trim())m="Kolom ini wajib diisi.";
      else if(f.type==="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value))m="Format email tidak valid.";
      err.textContent=m;if(m)ok=false;
    });
    if(ok){document.getElementById("status").textContent="Pesan terkirim. Terima kasih, saya akan membalas segera.";form.reset()}
  };
}
