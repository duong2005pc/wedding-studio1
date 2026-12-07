const templates = [
  {id:"golden",name:"The Golden Promise",tag:"Sang trọng · Ánh kim",script:"The Wedding Of",symbol:"✧"},
  {id:"blush",name:"Blush Romance",tag:"Lãng mạn · Ngọt ngào",script:"Our Love Story",symbol:"❀"},
  {id:"garden",name:"Garden Love",tag:"Thiên nhiên · Dịu dàng",script:"Where Love Grows",symbol:"❧"},
  {id:"korean",name:"Korean Day",tag:"Tối giản · Tinh tế",script:"Our Special Day",symbol:"—"},
  {id:"cinema",name:"Cinema Night",tag:"Điện ảnh · Ấn tượng",script:"A Love In Frames",symbol:"✦"},
  {id:"royal",name:"Royal Classic",tag:"Cổ điển · Quý phái",script:"A Royal Wedding",symbol:"♛"}
];
const $ = id => document.getElementById(id);
let activeTemplate = "golden";
let uploadedImages = [];

function notify(message){
  const toast=$("toast");
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),2600);
}
function renderTemplates(){
  $("templateGrid").innerHTML=templates.map((t,i)=>`
    <button class="template-card theme-${t.id}" type="button" data-template="${t.id}">
      <div class="template-thumb"><div class="thumb-content">
        <span class="thumb-top">${t.name.toUpperCase()}</span>
        <span class="thumb-script">${t.script}</span><span class="thumb-names">♡ & ♡</span>
        <span class="thumb-top">${t.symbol} WEDDING INVITATION ${t.symbol}</span>
      </div></div>
      <div class="template-meta"><span><strong>0${i+1}. ${t.name}</strong><small>${t.tag}</small></span><span class="template-arrow">↗</span></div>
    </button>`).join("");
  document.querySelectorAll(".template-card").forEach(card=>card.addEventListener("click",()=>chooseTemplate(card.dataset.template)));
}
function chooseTemplate(id){
  activeTemplate=id;
  $("inviteSite").className=`invite-site theme-${id}`;
  const t=templates.find(x=>x.id===id);
  $("inviteSite").querySelector(".cover-script").textContent=t.script;
  $("builder").hidden=false;
  $("builder").scrollIntoView({behavior:"smooth"});
  $("inviteSite").querySelectorAll(".invite-section").forEach(section=>{
    section.style.animation="none";void section.offsetWidth;section.style.animation="";
  });
  notify(`Đã chọn mẫu ${t.name}`);
}
function formattedDate(value){
  if(!value)return "Ngày cưới";
  const [y,m,d]=value.split("-");
  return `${d} · ${m} · ${y}`;
}
function updateInvite(){
  const groom=$("groom").value.trim()||"Tên chú rể";
  const bride=$("bride").value.trim()||"Tên cô dâu";
  const date=$("date").value;
  const time=$("time").value||"Chưa cập nhật";
  const venue=$("venue").value.trim()||"Địa điểm tổ chức";
  const message=$("message").value;
  document.querySelectorAll('[data-bind="groom"]').forEach(el=>el.textContent=groom);
  document.querySelectorAll('[data-bind="bride"]').forEach(el=>el.textContent=bride);
  document.querySelectorAll('[data-bind="dateText"]').forEach(el=>el.textContent=formattedDate(date));
  document.querySelectorAll('[data-bind="time"]').forEach(el=>el.textContent=time);
  document.querySelectorAll('[data-bind="venue"]').forEach(el=>el.textContent=venue);
  document.querySelectorAll('[data-bind="message"]').forEach(el=>el.textContent=message);
  $("mapLink").href=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
  updateCountdown();
  const payload={template:activeTemplate,groom,bride,date,time,venue,message};
  try{localStorage.setItem("weddingStudioDraft",JSON.stringify(payload));}catch(e){}
}
function updateCountdown(){
  const date=$("date").value,time=$("time").value||"00:00";
  if(!date){$("countdown").textContent="HẸN GẶP BẠN TRONG NGÀY VUI ♡";return;}
  const target=new Date(`${date}T${time}:00`),diff=target-new Date();
  if(Number.isNaN(target.getTime()))return;
  if(diff<=0){$("countdown").textContent="HÔM NAY LÀ NGÀY TRỌNG ĐẠI ♡";return;}
  const days=Math.floor(diff/86400000),hours=Math.floor(diff%86400000/3600000),mins=Math.floor(diff%3600000/60000);
  $("countdown").textContent=`CÒN ${days} NGÀY · ${hours} GIỜ · ${mins} PHÚT`;
}
["groom","bride","date","time","venue","message"].forEach(id=>$(id).addEventListener("input",updateInvite));
$("photos").addEventListener("change",event=>{
  const files=Array.from(event.target.files||[]).filter(f=>f.type.startsWith("image/")).slice(0,6);
  uploadedImages.forEach(url=>URL.revokeObjectURL(url));uploadedImages=files.map(f=>URL.createObjectURL(f));
  const cover=$("coverPhoto");
  cover.innerHTML=uploadedImages.length?`<img src="${uploadedImages[0]}" alt="Ảnh hai bạn">`:`<span>＋</span><small>Ảnh của hai bạn</small>`;
  const grid=$("galleryGrid");
  grid.innerHTML="";
  for(let i=0;i<3;i++){
    const cell=document.createElement("div");cell.className="gallery-placeholder";
    if(uploadedImages[i]){const img=document.createElement("img");img.src=uploadedImages[i];img.alt=`Ảnh kỷ niệm ${i+1}`;cell.append(img);}
    else{cell.innerHTML=`<span>＋</span><small>Ảnh kỷ niệm 0${i+1}</small>`;}
    grid.append(cell);
  }
  if(files.length>3)notify("Bản xem trước đang hiển thị 3 ảnh đầu tiên.");
});
$("backToCollection").addEventListener("click",()=>$("collection").scrollIntoView({behavior:"smooth"}));
$("openInvite").addEventListener("click",()=>$("cover").scrollIntoView({behavior:"smooth",block:"start"}));
$("scrollToStory").addEventListener("click",()=>$("welcomeNote").scrollIntoView({behavior:"smooth"}));
$("backTop").addEventListener("click",()=>$("cover").scrollIntoView({behavior:"smooth"}));
$("reset").addEventListener("click",()=>{
  $("groom").value="Minh Anh";$("bride").value="Thảo Vy";$("date").value="2026-12-20";$("time").value="10:30";
  $("venue").value="The Garden Wedding, Hà Nội";$("message").value="Trân trọng kính mời bạn đến chung vui và chứng kiến khoảnh khắc hạnh phúc của chúng mình.";
  $("photos").value="";uploadedImages.forEach(url=>URL.revokeObjectURL(url));uploadedImages=[];
  $("coverPhoto").innerHTML="<span>＋</span><small>Ảnh của hai bạn</small>";
  $("galleryGrid").innerHTML='<div class="gallery-placeholder"><span>＋</span><small>Ảnh kỷ niệm 01</small></div><div class="gallery-placeholder"><span>＋</span><small>Ảnh kỷ niệm 02</small></div><div class="gallery-placeholder"><span>＋</span><small>Ảnh kỷ niệm 03</small></div>';
  updateInvite();notify("Đã đặt lại thông tin mẫu.");
});
$("share").addEventListener("click",async()=>{
  const payload={template:activeTemplate,groom:$("groom").value,bride:$("bride").value,date:$("date").value,time:$("time").value,venue:$("venue").value,message:$("message").value};
  const url=new URL(location.href);url.hash="invite="+encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(payload)))));
  try{await navigator.clipboard.writeText(url.toString());notify("Đã sao chép link xem trước!");}
  catch(e){window.prompt("Sao chép đường dẫn này:",url.toString());}
});
function loadShared(){
  const match=location.hash.match(/invite=([^&]+)/);if(!match)return;
  try{
    const data=JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(match[1])))));
    if(data.template&&templates.some(t=>t.id===data.template))activeTemplate=data.template;
    [["groom","groom"],["bride","bride"],["date","date"],["time","time"],["venue","venue"],["message","message"]].forEach(([field,key])=>{if(data[key]!==undefined)$(field).value=data[key];});
    chooseTemplate(activeTemplate);updateInvite();
  }catch(e){console.warn("Link xem trước không hợp lệ",e);}
}
$("rsvpForm").addEventListener("submit",e=>{
  e.preventDefault();const name=$("guestName").value.trim();
  if(!name)return;
  notify(`Cảm ơn ${name} đã gửi xác nhận! (Bản demo)`);
  e.target.reset();
});
const audio=$("weddingAudio");
$("musicToggle").addEventListener("click",async()=>{
  if(audio.paused){
    try{await audio.play();$("musicLabel").textContent="Đang phát nhạc";}
    catch(e){notify("Hãy thêm file ngay-dau-tien.mp3 vào thư mục website nhé.");}
  }else{audio.pause();$("musicLabel").textContent="Bật nhạc";}
});
renderTemplates();loadShared();updateInvite();
setInterval(updateCountdown,60000);

/* Gallery supports up to six customer photos. */
(function enhanceWeddingGallery() {
  const photoInput = document.getElementById("photos");
  const gallery = document.getElementById("galleryGrid");
  if (!photoInput || !gallery) return;

  photoInput.addEventListener("change", function () {
    const files = Array.from(photoInput.files || [])
      .filter(function (file) { return file.type.indexOf("image/") === 0; })
      .slice(0, 6);

    gallery.replaceChildren();
    for (let index = 0; index < 6; index++) {
      const cell = document.createElement("div");
      cell.className = "gallery-placeholder";
      if (files[index]) {
        const image = document.createElement("img");
        image.src = URL.createObjectURL(files[index]);
        image.alt = "Ảnh kỷ niệm " + (index + 1);
        cell.appendChild(image);
      } else {
        const plus = document.createElement("span");
        plus.textContent = "＋";
        const caption = document.createElement("small");
        caption.textContent = "Ảnh kỷ niệm 0" + (index + 1);
        cell.append(plus, caption);
      }
      gallery.appendChild(cell);
    }

    if (photoInput.files.length > 6) {
      notify("Tối đa 6 ảnh nhé cậu.");
    }
  });
})();
