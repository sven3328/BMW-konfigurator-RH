// ===== Shared DOM helpers =====
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];

function getModelById(id){ return BMW_MODELS.find(m => m.id === id); }
function qp(name){ return new URLSearchParams(location.search).get(name); }

// ===== INDEX: Modal =====
function initIndexModal(){
  const modal = $("#modal");
  const backdrop = $("#modalBackdrop");
  const closeBtn = $("#modalClose");
  if(!modal || !backdrop || !closeBtn) return;

  const officeAddress = "BMW Poslovnica Zapad, Jankomir Industrijska Zona 12, Zagreb";

  const modalContent = {
    servis: {
      title: "Zatražite servis",
      body: `
        <p><strong>Adresa:</strong> ${officeAddress}</p>
        <p><strong>Termini servisa:</strong> 12:00 – 16:00</p>
        <p class="muted tiny">Za hitne slučajeve nazvati: 091 415 1515</p>
      `
    },
    ponuda: {
      title: "Zatražite ponudu",
      body: `
        <p><strong>Adresa:</strong> ${officeAddress}</p>
        <p><strong>Razgovor o ponudi:</strong> 08:00 – 12:00</p>
        <p class="muted tiny">Dođi s idejom modela ili kreni iz konfiguratora.</p>
      `
    },
    probna: {
      title: "Probna vožnja",
      body: `
        <p><strong>Adresa:</strong> ${officeAddress}</p>
        <p><strong>Probne vožnje:</strong> 10:00 – 14:00</p>
        <p class="muted tiny">Ponesi vozačku dozvolu.</p>
      `
    }
  };

  function openModal(key){
    const c = modalContent[key];
    $("#modalTitle").textContent = c.title;
    $("#modalBody").innerHTML = c.body;
    backdrop.hidden = false;
    modal.hidden = false;
  }
  function closeModal(){
    backdrop.hidden = true;
    modal.hidden = true;
  }

  $$(".tile[data-modal]").forEach(btn => {
    btn.addEventListener("click", () => openModal(btn.dataset.modal));
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeModal(); });
}

// ===== MODELS PAGE: filters + render cards =====
function initModelsPage(){
  const wrap = $("#modelsWrap");
  if(!wrap) return;

  const fuelSelect = $("#fuelSelect");
  const bodySelect = $("#bodySelect");
  const seriesSelect = $("#seriesSelect");
  const resetBtn = $("#resetFilters");

  // fill series dropdown
  BMW_SERIES.forEach(s => {
    const o = document.createElement("option");
    o.value = s; o.textContent = s;
    seriesSelect.appendChild(o);
  });

  function render(){
    const fuel = fuelSelect.value;
    const body = bodySelect.value;
    const series = seriesSelect.value;

    const filtered = BMW_MODELS.filter(m => {
      const okFuel = (fuel === "all") ? true : m.fuel === fuel;
      const okBody = (body === "all") ? true : m.body === body;
      const okSeries = (series === "all") ? true : m.series === series;
      return okFuel && okBody && okSeries;
    });

    wrap.innerHTML = "";
    if(filtered.length === 0){
      wrap.innerHTML = `<div class="muted">Nema modela za odabrane filtere.</div>`;
      return;
    }

    filtered.forEach(m => {
      const card = document.createElement("article");
      card.className = "model-card";
      card.innerHTML = `
        <img src="${m.image}" alt="${m.name}" />
        <div class="mc-body">
          <div class="mc-title">${m.name} <span class="muted">(${m.gen})</span></div>
          <div class="mc-meta">${m.series} • ${m.fuel} • ${m.body}${m.tag ? " • " + m.tag : ""}</div>
          <div class="mc-row">
            <div class="price">${eur(m.base)}</div>
            <a class="btn btn-primary" href="konfigurator.html?model=${encodeURIComponent(m.id)}">Konfiguriraj</a>
          </div>
        </div>
      `;
      wrap.appendChild(card);
    });
  }

  fuelSelect.addEventListener("change", render);
  bodySelect.addEventListener("change", render);
  seriesSelect.addEventListener("change", render);

  resetBtn.addEventListener("click", () => {
    fuelSelect.value = "all";
    bodySelect.value = "all";
    seriesSelect.value = "all";
    render();
  });

  render();
}

// ===== CONFIGURATOR: select model + options + total + form =====
function initConfigurator(){
  const modelPick = $("#modelPick");
  if(!modelPick) return;

  const img = $("#modelImage");
  const meta = $("#modelMeta");

  const colorPick = $("#colorPick");
  const wheelPick = $("#wheelPick");
  const packsWrap = $("#packsWrap");
  const extrasWrap = $("#extrasWrap");

  const basePriceEl = $("#basePrice");
  const addonsPriceEl = $("#addonsPrice");
  const totalPriceEl = $("#totalPrice");
  const priceNote = $("#priceNote");

  // fill model dropdown
  BMW_MODELS.forEach(m => {
    const o = document.createElement("option");
    o.value = m.id;
    o.textContent = `${m.series}  ${m.name} (${m.gen}) — ${eur(m.base)}`;
    modelPick.appendChild(o);
  });

  // fill selects
  function fillSelect(select, items){
    select.innerHTML = "";
    items.forEach(it => {
      const o = document.createElement("option");
      o.value = it.id;
      o.textContent = `${it.name} (+${eur(it.add)})`;
      select.appendChild(o);
    });
  }
  fillSelect(colorPick, CONFIG_OPTIONS.colors);
  fillSelect(wheelPick, CONFIG_OPTIONS.wheels);

  function fillChecks(wrap, items, name){
    wrap.innerHTML = "";
    items.forEach(it => {
      const row = document.createElement("div");
      row.className = "check";
      row.innerHTML = `
        <div style="display:flex; gap:10px; align-items:flex-start;">
          <input type="checkbox" id="${name}-${it.id}" data-add="${it.add}" data-title="${escapeHtml(it.name)}" />
          <label for="${name}-${it.id}">
            <strong>${it.name}</strong>
            <small>${it.desc || ""}</small>
          </label>
        </div>
        <div class="cprice">+${eur(it.add)}</div>
      `;
      wrap.appendChild(row);
    });
  }

  function escapeHtml(s){
    return String(s)
      .replaceAll("&","&amp;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;")
      .replaceAll('"',"&quot;")
      .replaceAll("'","&#039;");
  }

  fillChecks(packsWrap, CONFIG_OPTIONS.packs, "pack");
  fillChecks(extrasWrap, CONFIG_OPTIONS.extras, "extra");

  function selectedAddons(){
    const color = CONFIG_OPTIONS.colors.find(c => c.id === colorPick.value);
    const wheel = CONFIG_OPTIONS.wheels.find(w => w.id === wheelPick.value);
    const checks = $$("input[type=checkbox]", document).filter(x => x.id.startsWith("pack-") || x.id.startsWith("extra-"));
    const checked = checks.filter(c => c.checked).map(c => ({ title: c.dataset.title, add: Number(c.dataset.add) }));

    const addons = [
      { title: color.name, add: color.add },
      { title: wheel.name, add: wheel.add },
      ...checked
    ];
    return addons;
  }

  function calc(){
    const model = getModelById(modelPick.value);
    const addons = selectedAddons();
    const addonsSum = addons.reduce((s,a) => s + (a.add||0), 0);
    const total = model.base + addonsSum;

    img.src = model.image;
    meta.textContent = `${model.series} (${model.gen}) • ${model.fuel} • ${model.body}`;

    basePriceEl.textContent = eur(model.base);
    addonsPriceEl.textContent = eur(addonsSum);
    totalPriceEl.textContent = eur(total);

    priceNote.textContent = "Rok isporuke: 90 dana. Doplate su informativne (demo za školsku stranicu).";
    return { model, addons, addonsSum, total };
  }

  // read query param
  const fromModels = qp("model");
  if(fromModels && getModelById(fromModels)){
    modelPick.value = fromModels;
  }

  modelPick.addEventListener("change", calc);
  colorPick.addEventListener("change", calc);
  wheelPick.addEventListener("change", calc);
  document.addEventListener("change", (e) => {
    if(e.target && e.target.matches("input[type=checkbox]")) calc();
  });

  calc();

  // form submit
  const form = $("#orderForm");
  const result = $("#orderResult");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const state = calc();

    const order = {
      createdAt: new Date().toISOString(),
      modelId: state.model.id,
      modelName: `${state.model.series} ${state.model.name} (${state.model.gen})`,
      fuel: state.model.fuel,
      body: state.model.body,
      base: state.model.base,
      addons: state.addons,
      total: state.total,
      customer: {
        fullName: $("#fullName").value.trim(),
        address: $("#address").value.trim(),
        email: $("#email").value.trim(),
        phone: $("#phone").value.trim(),
      }
    };

    // Save demo
    const all = JSON.parse(localStorage.getItem("bmw_orders") || "[]");
    all.unshift(order);
    localStorage.setItem("bmw_orders", JSON.stringify(all.slice(0, 25)));

    result.hidden = false;
    result.innerHTML = `
      <h3>Konfiguracija poslana ✅</h3>
      <p><strong>${escapeHtml(order.customer.fullName)}</strong>, zaprimili smo vaš zahtjev.</p>
      <p><strong>Model:</strong> ${escapeHtml(order.modelName)}<br/>
         <strong>Ukupno:</strong> ${eur(order.total)}<br/>
         <strong>Isporuka:</strong> 90 dana
      </p>
      <p class="muted tiny">Demo zapis spremljen u localStorage (bmw_orders).</p>
    `;
    form.reset();
    // ponovno postavi selecte na default
    colorPick.value = CONFIG_OPTIONS.colors[0].id;
    wheelPick.value = CONFIG_OPTIONS.wheels[0].id;
    $$("input[type=checkbox]").forEach(c => c.checked = false);
    calc();
  });
}

// ===== OFFERS PAGE =====
function initOffers(){
  const wrap = $("#offersWrap");
  if(!wrap) return;

  wrap.innerHTML = "";
  BRANCH_OFFERS.forEach(o => {
    const m = getModelById(o.modelId);
    if(!m) return;
    const el = document.createElement("div");
    el.className = "offer";
    el.innerHTML = `
      <div>
        <div class="o-title">${m.series} • ${m.name} <span class="muted">(${m.gen})</span></div>
        <div class="o-meta">${m.fuel} • ${m.body} • ${o.note}</div>
      </div>
      <div class="price">${eur(o.price)}</div>
    `;
    wrap.appendChild(el);
  });
}

// ===== LOCATION PAGE =====
function initLocation(){
  const btn = $("#openMaps");
  if(!btn) return;
  btn.addEventListener("click", () => {
    const q = encodeURIComponent("Jankomir Industrijska Zona 12, Zagreb");
    window.open(`https://www.google.com/maps/search/?api=1&query=${q}`, "_blank", "noopener,noreferrer");
  });
}

// ===== Boot =====
document.addEventListener("DOMContentLoaded", () => {
  initIndexModal();
  initModelsPage();
  initConfigurator();
  initOffers();
  initLocation();
});