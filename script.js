const templates = [
  {id:"golden",name:"The Golden Promise",tag:"Sang trọng · Ánh kim",script:"The Wedding Of",symbol:"✧"},
  {id:"blush",name:"Blush Romance",tag:"Lãng mạn · Ngọt ngào",script:"Our Love Story",symbol:"❀"},
  {id:"garden",name:"Garden Love",tag:"Thiên nhiên · Dịu dàng",script:"Where Love Grows",symbol:"❧"},
  {id:"korean",name:"Korean Day",tag:"Tối giản · Tinh tế",script:"Our Special Day",symbol:"—"},
  {id:"cinema",name:"Cinema Night",tag:"Điện ảnh · Ấn tượng",script:"A Love In Frames",symbol:"✦"},
  {id:"royal",name:"Royal Classic",tag:"Cổ điển · Quý phái",script:"A Royal Wedding",symbol:"♛"}
];
const $ = function(id){ return document.getElementById(id); };
let activeTemplate = "golden";
let photoUrls = [];

function notify(message){
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(function(){ toast.classList.remove("show"); }, 2600);
}
function revokePhotos(){
  photoUrls.forEach(function(url){ URL.revokeObjectURL(url); });
  photoUrls = [];
}
function renderTemplates(){
  $("templateGrid").innerHTML = templates.map(function(t,index){
    return '<button class="template-card theme-' + t.id + '" type="button" data-template="' + t.id + '">' +
      '<div class="template-thumb"><div class="thumb-content">' +
      '<span class="thumb-top">' + t.name.toUpperCase() + '</span>' +
      '<span class="thumb-script">' + t.script + '</span><span class="thumb-names">♡ &amp; ♡</span>' +
      '<span class="thumb-top">' + t.symbol + ' WEDDING INVITATION ' + t.symbol + '</span>' +
      '</div></div><div class="template-meta"><span><strong>0' + (index+1) + '. ' + t.name +
      '</strong><small>' + t.tag + '</small></span><span class="template-arrow">↗</span></div></button>';
  }).join("");
  document.querySelectorAll(".template-card").forEach(function(card){
    card.addEventListener("click",function(){ chooseTemplate(card.dataset.template); });
  });
}

let sectionObserver = null;
function setupSectionAnimations(){
  const sections = document.querySelectorAll("#inviteSite .invite-section");
  if(sectionObserver) sectionObserver.disconnect();
  if(!("IntersectionObserver" in window)){
    sections.forEach(function(section){section.classList.add("is-visible");});
    return;
  }
  sectionObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        sectionObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.12,rootMargin:"0px 0px -30px 0px"});
  sections.forEach(function(section){
    section.classList.remove("is-visible");
    section.classList.add("reveal-ready");
    sectionObserver.observe(section);
  });
}
function addFloatingDecor(){
  const cover = $("cover");
  if(!cover || cover.querySelector(".floating-decor")) return;
  const layer = document.createElement("div");
  layer.className = "floating-decor";
  layer.setAttribute("aria-hidden","true");
  const symbols = activeTemplate === "blush" ? ["✿","❀","♡","✧"] :
    activeTemplate === "garden" ? ["❧","✦","❀","☘"] :
    activeTemplate === "golden" ? ["✧","✦","⋆","✧"] :
    activeTemplate === "cinema" ? ["✦","⋆","✧","·"] :
    activeTemplate === "royal" ? ["✧","♛","✦","❦"] : ["✧","♡","·","—"];
  for(let i=0;i<16;i++){
    const item = document.createElement("span");
    item.className = "floating-piece";
    item.textContent = symbols[i % symbols.length];
    item.style.left = (5 + Math.random()*90) + "%";
    item.style.setProperty("--drift", (Math.random()*90-45) + "px");
    item.style.setProperty("--duration", (7+Math.random()*9) + "s");
    item.style.animationDelay = (-Math.random()*12) + "s";
    item.style.fontSize = (12+Math.random()*17) + "px";
    layer.appendChild(item);
  }
  cover.appendChild(layer);
}
function addAmbientEffects(){
  const host = $("inviteSite");
  if(!host) return;
  const old = host.querySelector(".ambient-effects");
  if(old) old.remove();

  const layer = document.createElement("div");
  layer.className = "ambient-effects decor-" + activeTemplate;
  layer.setAttribute("aria-hidden","true");

  const configs = {
    golden:{symbols:["✧","✦","⋆","✧","·"],className:"gold-dust",count:24},
    blush:{symbols:["🌸","❀","🌷","♡","✿"],className:"rose-petal",count:22},
    garden:{symbols:["🦋","🍃","❀","🌿","🌼"],className:"garden-life",count:20},
    korean:{symbols:["✿","❀","·","✧","❁"],className:"white-petal",count:15},
    cinema:{symbols:["✦","⋆","✧","✶","·"],className:"cinema-glint",count:23},
    royal:{symbols:["❦","✧","✿","♛","❧"],className:"royal-leaf",count:19}
  };
  const config = configs[activeTemplate] || configs.golden;
  const mobile = window.matchMedia("(max-width: 600px)").matches;
  const count = mobile ? Math.max(9,Math.round(config.count*.62)) : config.count;

  const glow = document.createElement("span");
  glow.className = "ambient-glow ambient-glow-one";
  layer.appendChild(glow);
  const glowTwo = document.createElement("span");
  glowTwo.className = "ambient-glow ambient-glow-two";
  layer.appendChild(glowTwo);

  for(let i=0;i<count;i++){
    const piece = document.createElement("span");
    const symbol = config.symbols[i % config.symbols.length];
    const isButterfly = activeTemplate === "garden" && i % 5 === 0;
    piece.className = "ambient-piece " + config.className +
      (isButterfly ? " ambient-butterfly" : (i % 4 === 0 ? " ambient-sparkle" : ""));
    piece.textContent = symbol;
    piece.style.left = (3 + Math.random()*94) + "%";
    piece.style.setProperty("--fall-time",(10 + Math.random()*17) + "s");
    piece.style.setProperty("--sway",(-70 + Math.random()*140) + "px");
    piece.style.setProperty("--size",(11 + Math.random()*16) + "px");
    piece.style.animationDelay = (-Math.random()*22) + "s";
    layer.appendChild(piece);
  }
  host.appendChild(layer);
}
function chooseTemplate(id){
  const chosen = templates.find(function(item){ return item.id === id; });
  if(!chosen) return;
  activeTemplate = id;
  $("inviteSite").className = "invite-site theme-" + id;
  addAmbientEffects();
  $("inviteSite").querySelector(".cover-script").textContent = chosen.script;
  $("builder").hidden = false;
  $("builder").scrollIntoView({behavior:"smooth"});
  $("inviteSite").querySelectorAll(".invite-section").forEach(function(section){
    section.classList.remove("section-reveal");
    void section.offsetWidth;
    section.classList.add("section-reveal");
  });
  saveDraft();
  notify("Đã chọn mẫu " + chosen.name);
}
function formattedDate(value){
  if(!value) return "Ngày cưới";
  const parts = value.split("-");
  return parts.length === 3 ? parts[2] + " · " + parts[1] + " · " + parts[0] : "Ngày cưới";
}
function getFormData(){
  return {
    template:activeTemplate,
    groom:$("groom").value.trim(),
    bride:$("bride").value.trim(),
    date:$("date").value,
    time:$("time").value,
    venue:$("venue").value.trim(),
    message:$("message").value
  };
}
function saveDraft(){
  try{ localStorage.setItem("weddingStudioDraft",JSON.stringify(getFormData())); }catch(error){}
}
function updateInvite(){
  const data = getFormData();
  const display = {
    groom:data.groom || "Tên chú rể",
    bride:data.bride || "Tên cô dâu",
    dateText:formattedDate(data.date),
    time:data.time || "Chưa cập nhật",
    venue:data.venue || "Địa điểm tổ chức",
    message:data.message || "Trân trọng kính mời bạn đến chung vui."
  };
  Object.keys(display).forEach(function(key){
    document.querySelectorAll('[data-bind="' + key + '"]').forEach(function(element){
      element.textContent = display[key];
    });
  });
  $("mapLink").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(data.venue || "địa điểm tổ chức");
  updateCountdown();
  saveDraft();
}
function updateCountdown(){
  const date = $("date").value;
  const time = $("time").value || "00:00";
  if(!date){ $("countdown").textContent = "HẸN GẶP BẠN TRONG NGÀY VUI ♡"; return; }
  const target = new Date(date + "T" + time + ":00");
  const diff = target.getTime() - Date.now();
  if(Number.isNaN(target.getTime())) return;
  if(diff <= 0){ $("countdown").textContent = "HÔM NAY LÀ NGÀY TRỌNG ĐẠI ♡"; return; }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff % 86400000 / 3600000);
  const minutes = Math.floor(diff % 3600000 / 60000);
  $("countdown").textContent = "CÒN " + days + " NGÀY · " + hours + " GIỜ · " + minutes + " PHÚT";
}
function renderPhotos(files){
  revokePhotos();
  const selected = Array.from(files || []).filter(function(file){
    return file.type.indexOf("image/") === 0;
  }).slice(0,6);
  photoUrls = selected.map(function(file){ return URL.createObjectURL(file); });
  const cover = $("coverPhoto");
  cover.replaceChildren();
  if(photoUrls.length){
    const image = document.createElement("img");
    image.src = photoUrls[0];
    image.alt = "Ảnh của hai bạn";
    cover.appendChild(image);
  }else{
    const plus = document.createElement("span");
    plus.textContent = "＋";
    const caption = document.createElement("small");
    caption.textContent = "Ảnh của hai bạn";
    cover.append(plus,caption);
  }
  const grid = $("galleryGrid");
  grid.replaceChildren();
  for(let index=0; index<6; index++){
    const cell = document.createElement("div");
    cell.className = "gallery-placeholder";
    if(photoUrls[index]){
      const image = document.createElement("img");
      image.src = photoUrls[index];
      image.alt = "Ảnh kỷ niệm " + (index+1);
      cell.appendChild(image);
    }else{
      const plus = document.createElement("span");
      plus.textContent = "＋";
      const caption = document.createElement("small");
      caption.textContent = "Ảnh kỷ niệm 0" + (index+1);
      cell.append(plus,caption);
    }
    grid.appendChild(cell);
  }
  if((files || []).length > 6) notify("Mình chỉ hiển thị 6 ảnh đầu tiên nhé.");
}
function encodeShareData(data){
  return btoa(unescape(encodeURIComponent(JSON.stringify(data))));
}
function decodeShareData(encoded){
  return JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(encoded)))));
}
function loadShared(){
  const match = location.hash.match(/(?:^#|&)invite=([^&]+)/);
  if(!match) return false;
  try{
    const data = decodeShareData(match[1]);
    if(data.template && templates.some(function(t){ return t.id === data.template; })) activeTemplate = data.template;
    ["groom","bride","date","time","venue","message"].forEach(function(field){
      if(typeof data[field] === "string") $(field).value = data[field];
    });
    chooseTemplate(activeTemplate);
    updateInvite();
    return true;
  }catch(error){
    console.warn("Đường dẫn xem trước không hợp lệ.",error);
    notify("Link xem trước không hợp lệ.");
    return false;
  }
}

["groom","bride","date","time","venue","message"].forEach(function(id){
  $(id).addEventListener("input",updateInvite);
});
$("photos").addEventListener("change",function(event){ renderPhotos(event.target.files); });
$("backToCollection").addEventListener("click",function(){
  $("collection").scrollIntoView({behavior:"smooth"});
});
$("openInvite").addEventListener("click",function(){
  $("cover").scrollIntoView({behavior:"smooth",block:"start"});
});
function openWeddingEnvelope(){
  const screen = $("envelopeScreen");
  if(screen && !screen.classList.contains("is-opening")){
    screen.classList.add("is-opening");
    $("envelopeOpen").disabled = true;
    setTimeout(function(){
      screen.classList.add("is-hidden");
      $("cover").classList.add("invite-opening");
      $("cover").scrollIntoView({behavior:"smooth",block:"start"});
      setupSectionAnimations();
      setTimeout(function(){ $("welcomeNote").scrollIntoView({behavior:"smooth",block:"start"}); },900);
    },1050);
  } else {
    $("welcomeNote").scrollIntoView({behavior:"smooth",block:"start"});
  }
}
$("envelopeOpen").addEventListener("click",openWeddingEnvelope);
$("scrollToStory").addEventListener("click",openWeddingEnvelope);
$("backTop").addEventListener("click",function(){
  $("cover").scrollIntoView({behavior:"smooth"});
});
$("reset").addEventListener("click",function(){
  $("groom").value = "Minh Anh";
  $("bride").value = "Thảo Vy";
  $("date").value = "2026-12-20";
  $("time").value = "10:30";
  $("venue").value = "The Garden Wedding, Hà Nội";
  $("message").value = "Trân trọng kính mời bạn đến chung vui và chứng kiến khoảnh khắc hạnh phúc của chúng mình.";
  $("photos").value = "";
  renderPhotos([]);
  updateInvite();
  notify("Đã đặt lại thông tin mẫu.");
});
$("share").addEventListener("click",async function(){
  const url = new URL(location.href);
  url.hash = "invite=" + encodeURIComponent(encodeShareData(getFormData()));
  try{
    await navigator.clipboard.writeText(url.toString());
    notify("Đã sao chép link xem trước!");
  }catch(error){
    window.prompt("Sao chép đường dẫn này:",url.toString());
  }
});
$("rsvpForm").addEventListener("submit",function(event){
  event.preventDefault();
  const guest = $("guestName").value.trim();
  if(!guest) return;
  const answer = $("attendance").value === "yes" ? "sẽ tham dự" : "chưa thể tham dự";
  notify("Cảm ơn " + guest + " đã xác nhận " + answer + "! (Bản demo)");
  event.target.reset();
});
const audio = $("weddingAudio");
$("musicToggle").addEventListener("click",async function(){
  if(audio.paused){
    try{
      await audio.play();
      $("musicLabel").textContent = "Đang phát nhạc";
    }catch(error){
      notify("Chưa tìm thấy nhạc. Hãy thêm file ngay-dau-tien.mp3 vào thư mục website nhé.");
    }
  }else{
    audio.pause();
    $("musicLabel").textContent = "Bật nhạc";
  }
});
audio.addEventListener("ended",function(){ $("musicLabel").textContent = "Bật nhạc"; });
window.addEventListener("beforeunload",revokePhotos);

renderTemplates();
if(!loadShared()){
  try{
    const saved = JSON.parse(localStorage.getItem("weddingStudioDraft") || "null");
    if(saved){
      if(saved.template && templates.some(function(t){ return t.id === saved.template; })) activeTemplate = saved.template;
      ["groom","bride","date","time","venue","message"].forEach(function(field){
        if(typeof saved[field] === "string") $(field).value = saved[field];
      });
      $("inviteSite").className = "invite-site theme-" + activeTemplate;
      const selected = templates.find(function(t){ return t.id === activeTemplate; });
      $("inviteSite").querySelector(".cover-script").textContent = selected.script;
    }
  }catch(error){}
}
addAmbientEffects();
updateInvite();
updateCountdown();
setInterval(updateCountdown,60000);
