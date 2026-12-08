(function () {
  const W = window.WEDDING;
  const $ = (id) => document.getElementById(id);
  const d = new Date(W.date);
  const DOW = ["일", "월", "화", "수", "목", "금", "토"];

  // 한국 시간 기준 날짜 요소
  const kst = new Date(d.getTime() + 9 * 3600 * 1000);
  const Y = kst.getUTCFullYear(), M = kst.getUTCMonth() + 1, D = kst.getUTCDate();
  const h = kst.getUTCHours(), m = kst.getUTCMinutes();
  const dow = DOW[kst.getUTCDay()];
  const timeStr = `${h < 12 ? "오전" : h === 12 ? "낮" : "오후"} ${h > 12 ? h - 12 : h}시${m ? ` ${m}분` : ""}`;

  // 커버
  // 커버 슬라이드
  const covers = W.coverImages && W.coverImages.length ? W.coverImages : [W.coverImage];
  const track = $("coverTrack"), dots = $("coverDots");
  covers.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src; img.alt = `신랑 신부 사진 ${i + 1}`;
    if (i > 0) img.loading = "lazy";
    track.appendChild(img);
    dots.appendChild(document.createElement("span"));
  });
  let ci = 0;
  const goCover = (i) => {
    ci = (i + covers.length) % covers.length;
    track.style.transform = `translateX(-${ci * 100}%)`;
    [...track.children].forEach((im, k) => im.classList.toggle("active", k === ci));
    [...dots.children].forEach((d, k) => d.classList.toggle("on", k === ci));
  };
  goCover(0);
  // 첫 사진도 확대→제자리 효과가 보이도록 한 프레임 뒤에 active
  const firstCover = track.children[0];
  firstCover.classList.remove("active");
  requestAnimationFrame(() => requestAnimationFrame(() => firstCover.classList.add("active")));
  if (covers.length < 2) {
    $("coverPrev").remove(); $("coverNext").remove(); dots.remove();
  } else {
    $("coverPrev").onclick = () => goCover(ci - 1);
    $("coverNext").onclick = () => goCover(ci + 1);
  }
  let cx = null;
  track.parentElement.addEventListener("touchstart", (e) => (cx = e.touches[0].clientX), { passive: true });
  track.parentElement.addEventListener("touchend", (e) => {
    if (cx === null) return;
    const dx = e.changedTouches[0].clientX - cx; cx = null;
    if (Math.abs(dx) > 40) goCover(ci + (dx < 0 ? 1 : -1));
  });
  $("groomName").textContent = W.groom.name;
  $("brideName").textContent = W.bride.name;
  const pad = (n) => String(n).padStart(2, "0");
  if (W.coverTitle) $("coverEn").textContent = W.coverTitle;
  $("coverDate").textContent = `${Y}년 ${M}월 ${D}일 ${dow}요일 ${timeStr}`;

  $("coverVenue").textContent = `${W.venue.name} ${W.venue.hall}`;

  // 인사말·혼주
  $("greeting").textContent = W.greeting;
  const parentLine = (p) => `${p.father} · ${p.mother}<small>의 ${p.order}</small><b>${p.name}</b>`;
  $("groomParents").innerHTML = parentLine(W.groom);
  $("brideParents").innerHTML = parentLine(W.bride);

  // 달력
  $("dateBig").textContent = `${Y}. ${pad(M)}. ${pad(D)}`;
  $("dateSub").textContent = `${dow}요일 ${timeStr} · ${W.venue.name} ${W.venue.hall}`;
  const cal = $("calendar");
  DOW.forEach((x, i) => cal.insertAdjacentHTML("beforeend", `<div class="dow${i === 0 ? " sun" : ""}">${x}</div>`));
  const first = new Date(Date.UTC(Y, M - 1, 1)).getUTCDay();
  const last = new Date(Date.UTC(Y, M, 0)).getUTCDate();
  for (let i = 0; i < first; i++) cal.insertAdjacentHTML("beforeend", "<div></div>");
  for (let day = 1; day <= last; day++) {
    const col = (first + day - 1) % 7;
    const cls = ["day", col === 0 ? "sun" : "", day === D ? "today" : ""].join(" ");
    cal.insertAdjacentHTML("beforeend", `<div class="${cls}"><span>${day}</span></div>`);
  }
  const diff = Math.ceil((d - new Date()) / 86400000);
  $("ddayNum").textContent = diff > 0 ? `D-${diff}` : diff === 0 ? "D-Day" : `D+${-diff}`;
  $("ddayText").innerHTML =
    diff > 0 ? `${W.groom.name} ♥ ${W.bride.name}의 결혼식이 <b>${diff}일</b> 남았습니다`
    : diff === 0 ? "오늘은 저희의 결혼식 날입니다"
    : `저희가 결혼한 지 ${-diff}일째입니다`;

  // 갤러리: 썸네일 9장씩, 누르면 크게 보기(좌우 넘김·스와이프)
  const lb = $("lightbox"), lbImg = lb.querySelector("img");
  const thumb = (src) => src.replace("images/gallery/", "images/gallery/thumb/");
  const STEP = 9;
  let shown = 0, cur = 0;
  const openLb = (i) => { cur = (i + W.gallery.length) % W.gallery.length; lbImg.src = W.gallery[cur]; $("lbCount").textContent = `${cur + 1} / ${W.gallery.length}`; lb.hidden = false; };
  const showMore = () => {
    W.gallery.slice(shown, shown + STEP).forEach((src, k) => {
      const i = shown + k;
      const img = document.createElement("img");
      img.onload = () => img.classList.add("loaded");
      img.src = thumb(src); img.loading = "lazy"; img.alt = `사진 ${i + 1}`;
      if (img.complete) img.classList.add("loaded");
      img.onclick = () => openLb(i);
      $("gallery").appendChild(img);
    });
    shown = Math.min(shown + STEP, W.gallery.length);
    $("galleryMore").hidden = shown >= W.gallery.length;
  };
  $("galleryMore").onclick = showMore;
  showMore();
  $("lbPrev").onclick = (e) => { e.stopPropagation(); openLb(cur - 1); };
  $("lbNext").onclick = (e) => { e.stopPropagation(); openLb(cur + 1); };
  $("lbClose").onclick = () => (lb.hidden = true);
  lb.onclick = (e) => { if (e.target === lb) lb.hidden = true; };
  let sx = null;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) openLb(cur + (dx < 0 ? 1 : -1));
  });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lb.hidden = true;
    if (e.key === "ArrowLeft") openLb(cur - 1);
    if (e.key === "ArrowRight") openLb(cur + 1);
  });

  // 오시는 길
  const v = W.venue;
  $("venueName").textContent = `${v.name} ${v.hall}`;
  $("venueAddr").textContent = v.address;
  if (v.tel) { $("venueTel").textContent = v.tel; $("venueTel").href = `tel:${v.tel}`; } else $("venueTel").parentElement.remove();
  const rm = v.kakaoRoughmap || {};
  if (rm.key && window.daum && daum.roughmap) {
    // 카카오맵 약도
    const box = $("map");
    box.classList.add("kakao");
    box.innerHTML = `<div id="daumRoughmapContainer${rm.timestamp}" class="root_daum_roughmap root_daum_roughmap_landing"></div>`;
    new daum.roughmap.Lander({ timestamp: rm.timestamp, key: rm.key, mapWidth: String(box.clientWidth || 440), mapHeight: "300" }).render();
  } else if (window.L && v.lat) {
    const map = L.map("map", { scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false, attributionControl: true }).setView([v.lat, v.lng], 17);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
    L.marker([v.lat, v.lng]).addTo(map).bindPopup(`<b>${v.name}</b><br>${v.hall}`).openPopup();
  } else $("map").remove();
  [["naverMap", v.naverMap], ["kakaoMap", v.kakaoMap], ["tmap", v.tmap]].forEach(([id, url]) => {
    if (url) $(id).href = url; else $(id).remove();
  });
  W.transport.forEach((t) => $("transport").insertAdjacentHTML("beforeend", `<div><dt>${t.title}</dt><dd>${t.body.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>")}</dd></div>`));

  // 계좌
  const toast = (msg) => { const t = $("toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 1800); };
  const copy = async (text, msg) => {
    try { await navigator.clipboard.writeText(text); }
    catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    toast(msg);
  };
  const renderAcc = (list, el) => list.forEach((a) => {
    const row = document.createElement("div");
    row.className = "acc-row";
    row.innerHTML = `<div><small>${a.who}</small>${a.bank} ${a.number}<small>예금주 ${a.holder}</small></div><button>복사</button>`;
    row.querySelector("button").onclick = () => copy(`${a.bank} ${a.number}`, "계좌번호가 복사되었습니다");
    el.appendChild(row);
  });
  if (W.showAccounts === false) $("accountSection").remove();
  else {
  renderAcc(W.accounts.groom, $("accGroom"));
  renderAcc(W.accounts.bride, $("accBride"));
  }

  // RSVP
  if (W.rsvpUrl) $("rsvpBtn").href = W.rsvpUrl; else $("rsvpSection").remove();

  // 공유
  const shareUrl = location.origin + location.pathname;
  const shareTitle = `${W.groom.name} ♥ ${W.bride.name} 결혼합니다`;
  $("copyBtn").onclick = () => copy(shareUrl, "링크가 복사되었습니다");
  if (W.kakaoJsKey && window.Kakao) {
    // 카카오 공유 카드 (JavaScript 키 필요)
    Kakao.init(W.kakaoJsKey);
    $("kakaoBtn").onclick = () => Kakao.Share.sendDefault({
      objectType: "feed",
      content: {
        title: shareTitle,
        description: `${Y}년 ${M}월 ${D}일 ${dow}요일 ${timeStr}\n${v.name} ${v.hall}`,
        imageUrl: new URL("images/og-cover.jpg", shareUrl).href,
        link: { mobileWebUrl: shareUrl, webUrl: shareUrl },
      },
      buttons: [{ title: "청첩장 보기", link: { mobileWebUrl: shareUrl, webUrl: shareUrl } }],
    });
  } else {
    // 키가 없을 때: 휴대폰 공유창(카카오톡 선택), 안 되면 링크 복사
    $("kakaoBtn").onclick = async () => {
      if (navigator.share) {
        try { await navigator.share({ title: shareTitle, url: shareUrl }); return; }
        catch (e) { if (e.name === "AbortError") return; }
      }
      copy(shareUrl, "링크를 복사했어요. 카카오톡 대화방에 붙여넣어 주세요");
    };
  }

  // 스크롤 등장 효과: 섹션 안 요소에 순번을 매겨 차례로 등장
  document.querySelectorAll(".fade").forEach((sec) => [...sec.children].forEach((c, i) => c.style.setProperty("--i", i)));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let counted = false;
  const countUp = () => {
    if (counted || diff <= 0 || reduce) return;
    counted = true;
    const el = $("ddayNum"), t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = `D-${Math.round(diff * e)}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.contains($("ddayNum"))) countUp();
    io.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll(".fade").forEach((el) => io.observe(el));
  window.__inviteReady = true;
})();
