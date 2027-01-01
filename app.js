(function () {
  const PHONE = "917661808596";
  const STORE = "sy_co_last_v1";
  const PACKS = [
    ["pet250", "Coca-Cola 250 ml PET"],
    ["pet750", "Coca-Cola 750 ml PET"],
    ["pet225", "Coca-Cola 2.25 L PET"],
    ["cans300", "Coca-Cola 300 ml Cans"],
    ["rgb", "Returnable Glass Bottles (RGB)"]
  ];
  const AREAS = ["Royapettah", "Mylapore", "Triplicane", "Teynampet", "Alwarpet"];
  const SLOTS = ["Morning", "Afternoon", "Evening"];

  const counts = {};
  PACKS.forEach(([id]) => { counts[id] = 0; });
  let crates = 0;
  let area = "Royapettah";
  let slot = "Morning";

  function el(tag, text, css) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (css) node.style.cssText = css;
    return node;
  }

  const wrap = document.querySelector(".wrap");
  if (!wrap) return;

  const card = el("div", "", "");
  card.className = "card";
  const head = el("div", "", "display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;");
  head.append(el("h2", "Quick Case Order", "margin:0;"));
  const repeatBtn = el("button", "Repeat Last Order", "background:#fef2f2;color:#7f1d1d;border:1px solid #d6b4b4;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:600;cursor:pointer;");
  repeatBtn.type = "button";
  head.append(repeatBtn);
  card.append(head);

  const valMap = {};
  PACKS.forEach(([id, label]) => {
    const row = el("div", "", "display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #e7e5e4;font-size:14px;");
    row.append(el("span", label, "font-weight:600;"));
    const box = el("div", "", "display:inline-flex;align-items:center;gap:8px;");
    const minus = el("button", "-", "width:30px;height:30px;border-radius:8px;border:1px solid #e7e5e4;background:#f6f4f0;font-weight:700;cursor:pointer;");
    const val = el("span", "0", "min-width:22px;text-align:center;font-weight:700;");
    const plus = el("button", "+", "width:30px;height:30px;border-radius:8px;border:1px solid #e7e5e4;background:#f6f4f0;font-weight:700;cursor:pointer;");
    minus.type = "button";
    plus.type = "button";
    minus.onclick = () => { counts[id] = Math.max(0, counts[id] - 1); val.textContent = String(counts[id]); sync(); };
    plus.onclick = () => { counts[id] += 1; val.textContent = String(counts[id]); sync(); };
    valMap[id] = val;
    box.append(minus, val, plus);
    row.append(box);
    card.append(row);
  });

  const crateRow = el("div", "", "display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #e7e5e4;font-size:14px;");
  crateRow.append(el("span", "Empty RGB Crates to Return", "font-weight:600;"));
  const cBox = el("div", "", "display:inline-flex;align-items:center;gap:8px;");
  const cMin = el("button", "-", "width:30px;height:30px;border-radius:8px;border:1px solid #e7e5e4;background:#f6f4f0;font-weight:700;cursor:pointer;");
  const cVal = el("span", "0", "min-width:22px;text-align:center;font-weight:700;");
  const cPls = el("button", "+", "width:30px;height:30px;border-radius:8px;border:1px solid #e7e5e4;background:#f6f4f0;font-weight:700;cursor:pointer;");
  cMin.type = "button";
  cPls.type = "button";
  cMin.onclick = () => { crates = Math.max(0, crates - 1); cVal.textContent = String(crates); sync(); };
  cPls.onclick = () => { crates += 1; cVal.textContent = String(crates); sync(); };
  cBox.append(cMin, cVal, cPls);
  crateRow.append(cBox);
  card.append(crateRow);

  const areaWrap = el("div", "", "display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;");
  const slotWrap = el("div", "", "display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;");
  function drawChips() {
    areaWrap.replaceChildren();
    AREAS.forEach((a) => {
      const b = el("button", a, "padding:5px 10px;border-radius:99px;font-size:12px;font-weight:600;cursor:pointer;border:1px solid #e7e5e4;" + (area === a ? "background:#7f1d1d;color:#fff;" : "background:#f6f4f0;color:#1c1917;"));
      b.type = "button";
      b.onclick = () => { area = a; drawChips(); sync(); };
      areaWrap.append(b);
    });
    slotWrap.replaceChildren();
    SLOTS.forEach((s) => {
      const b = el("button", s, "padding:5px 10px;border-radius:99px;font-size:12px;font-weight:600;cursor:pointer;border:1px solid #e7e5e4;" + (slot === s ? "background:#7f1d1d;color:#fff;" : "background:#f6f4f0;color:#1c1917;"));
      b.type = "button";
      b.onclick = () => { slot = s; drawChips(); sync(); };
      slotWrap.append(b);
    });
  }
  card.append(areaWrap, slotWrap);

  const shop = el("input", "", "width:100%;margin-top:10px;padding:9px 11px;border:1px solid #e7e5e4;border-radius:10px;font-size:14px;");
  shop.placeholder = "Shop, hotel, or event name (optional)";
  shop.oninput = sync;
  card.append(shop);

  const sendBtn = el("a", "Send Case Order on WhatsApp", "display:block;text-align:center;width:100%;margin-top:10px;padding:11px 14px;border-radius:10px;background:#15803d;color:#fff;text-decoration:none;font-weight:600;font-size:14px;");
  card.append(sendBtn);

  const vcfBtn = el("button", "Save Contact (.vcf)", "display:block;width:100%;margin-top:8px;padding:9px 14px;border-radius:10px;background:#f6f4f0;color:#1c1917;border:1px solid #e7e5e4;font-weight:600;font-size:13px;cursor:pointer;");
  vcfBtn.type = "button";
  vcfBtn.onclick = () => {
    const vcf = "BEGIN:VCARD\r\nVERSION:3.0\r\nFN:S & Y COMPANY\r\nORG:S & Y COMPANY\r\nTEL;TYPE=WORK,VOICE:+917661808596\r\nADR;TYPE=WORK:;;Royapettah, Corporate Office;Chennai;Tamil Nadu;;India\r\nEND:VCARD";
    const url = URL.createObjectURL(new Blob([vcf], { type: "text/vcard" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "S-and-Y-Company.vcf";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  card.append(vcfBtn);

  wrap.append(card);

  function sync() {
    const lines = ["Hello S & Y COMPANY, I would like to place a Coca-Cola order:"];
    let total = 0;
    PACKS.forEach(([id, label]) => {
      if (counts[id] > 0) {
        lines.push("- " + label + ": " + counts[id] + (counts[id] === 1 ? " case" : " cases"));
        total += counts[id];
      }
    });
    if (total === 0) lines.push("Please share today's wholesale rate card.");
    if (crates > 0) lines.push("Empty RGB crates to return: " + crates);
    lines.push("Area: " + area + " | Slot: " + slot);
    if (shop.value.trim()) lines.push("From: " + shop.value.trim());
    sendBtn.href = "whatsapp://send?phone=" + PHONE + "&text=" + encodeURIComponent(lines.join("\n"));
    sendBtn.textContent = total > 0 ? "Send Case Order on WhatsApp (" + total + ")" : "Send Case Order on WhatsApp";
  }

  function updateRepeatState() {
    try { repeatBtn.disabled = !localStorage.getItem(STORE); } catch (e) { repeatBtn.disabled = true; }
  }

  sendBtn.onclick = () => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ counts, crates, area, slot, shop: shop.value.trim() }));
      updateRepeatState();
    } catch (e) {}
  };

  repeatBtn.onclick = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "null");
      if (!saved) return;
      PACKS.forEach(([id]) => {
        counts[id] = Number((saved.counts && saved.counts[id]) || 0);
        valMap[id].textContent = String(counts[id]);
      });
      crates = Number(saved.crates || 0);
      cVal.textContent = String(crates);
      if (AREAS.includes(saved.area)) area = saved.area;
      if (SLOTS.includes(saved.slot)) slot = saved.slot;
      shop.value = saved.shop || "";
      drawChips();
      sync();
    } catch (e) {}
  };

  drawChips();
  updateRepeatState();
  sync();
})();
