const DEFAULTS = {
  battery_soc: "sensor.deye_battery",
  battery_power: "sensor.deye_battery_power",
  grid_status: "binary_sensor.deye_grid",
  pv_power: "sensor.deye_pv_power",
  load_power: "sensor.deye_load_power",
  grid_power: "sensor.deye_grid_power",
  today_production: "sensor.deye_today_production",
  today_load: "sensor.deye_today_load_consumption",
  today_import: "sensor.deye_today_energy_import",
};

const I18N = {
  uk: {
    capacity: "Ємність",
    touMode: "Режим", touPeriod: "Період", touCharge: "Заряд", touOk: "Розклад коректний",
    touBad: "Перевірте час початку періодів", touOff: "TOU вимкнено", gridCurrent: "Струм заряду від мережі", chargeGrid: "Мережа",
    idleSub: "Без струму", chargeSub: "Іде заряд", dischargeSub: "Іде розряд",
    gridOn: "Мережа є", gridOff: "Мережі немає",
    pv: "Вироблення", load: "Споживання", grid: "Мережа", bat: "Батарея",
    produced: "Зібрано", consumed: "Витрачено", bought: "Куплено",
  },
  ru: {
    capacity: "Ёмкость",
    touMode: "Режим", touPeriod: "Период", touCharge: "Заряд", touOk: "Расписание корректно",
    touBad: "Проверьте время начала периодов", touOff: "TOU выключено", gridCurrent: "Ток заряда от сети", chargeGrid: "Сеть",
    idleSub: "Без тока", chargeSub: "Идёт заряд", dischargeSub: "Идёт разряд",
    gridOn: "Сеть есть", gridOff: "Сети нет",
    pv: "Выработка", load: "Потребление", grid: "Сеть", bat: "Батарея",
    produced: "Собрано", consumed: "Потрачено", bought: "Куплено",
  },
  en: {
    capacity: "Capacity",
    touMode: "Mode", touPeriod: "Period", touCharge: "Charge", touOk: "Schedule is valid",
    touBad: "Check period start times", touOff: "TOU disabled", gridCurrent: "Grid charge current", chargeGrid: "Grid",
    idleSub: "Idle", chargeSub: "Charging", dischargeSub: "Discharging",
    gridOn: "Grid on", gridOff: "Grid off",
    pv: "Solar", load: "Load", grid: "Grid", bat: "Battery",
    produced: "Produced", consumed: "Used", bought: "Bought",
  },
};

const DETAILS = {
  pv: ["pv1_power", "pv1_voltage", "pv1_current", "pv2_power", "pv2_voltage", "pv2_current", "total_production"],
  load: ["load_l1_voltage", "load_l1_current", "load_frequency", "total_load_consumption"],
  grid: ["grid_l1_voltage", "grid_l1_current", "grid_frequency", "today_energy_export", "total_energy_import", "total_energy_export"],
  battery: ["battery_capacity", "battery_state", "battery_voltage", "battery_current", "battery_temperature",
    "today_battery_charge", "today_battery_discharge", "total_battery_charge", "total_battery_discharge"],
};

const DETAIL_NAMES = {
  pv1_power: ["PV1 потужність", "PV1 мощность", "PV1 power"],
  pv1_voltage: ["PV1 напруга", "PV1 напряжение", "PV1 voltage"],
  pv1_current: ["PV1 струм", "PV1 ток", "PV1 current"],
  pv2_power: ["PV2 потужність", "PV2 мощность", "PV2 power"],
  pv2_voltage: ["PV2 напруга", "PV2 напряжение", "PV2 voltage"],
  pv2_current: ["PV2 струм", "PV2 ток", "PV2 current"],
  total_production: ["Всього вироблено", "Всего выработано", "Total produced"],
  load_l1_voltage: ["Напруга", "Напряжение", "Voltage"],
  load_l1_current: ["Струм", "Ток", "Current"],
  load_frequency: ["Частота", "Частота", "Frequency"],
  total_load_consumption: ["Всього спожито", "Всего потреблено", "Total used"],
  grid_l1_voltage: ["Напруга", "Напряжение", "Voltage"],
  grid_l1_current: ["Струм", "Ток", "Current"],
  grid_frequency: ["Частота", "Частота", "Frequency"],
  today_energy_export: ["Віддано сьогодні", "Отдано сегодня", "Exported today"],
  total_energy_import: ["Всього куплено", "Всего куплено", "Total bought"],
  total_energy_export: ["Всього віддано", "Всего отдано", "Total exported"],
  battery_capacity: ["Розрахункова ємність", "Расчётная ёмкость", "Estimated capacity"],
  battery_state: ["Стан", "Состояние", "State"],
  battery_voltage: ["Напруга", "Напряжение", "Voltage"],
  battery_current: ["Струм", "Ток", "Current"],
  battery_temperature: ["Температура", "Температура", "Temperature"],
  today_battery_charge: ["Заряд за день", "Заряд за день", "Charged today"],
  today_battery_discharge: ["Розряд за день", "Разряд за день", "Discharged today"],
  total_battery_charge: ["Всього заряджено", "Всего заряжено", "Total charged"],
  total_battery_discharge: ["Всього розряджено", "Всего разряжено", "Total discharged"],
};

const LABELS = {
  uk: {
    battery_soc: "Заряд батареї, %", battery_power: "Потужність батареї (мінус = заряд)",
    battery_capacity: "Ємність батареї", grid_status: "Стан мережі (binary_sensor)",
    grid_voltage: "Напруга мережі", grid_current: "Струм мережі",
    pv_power: "Потужність панелей", load_power: "Споживання", grid_power: "Потужність мережі",
    today_production: "Вироблено за день", today_load: "Спожито за день", today_import: "Куплено за день",
    name_pv: "Назва плитки: панелі", name_load: "Назва плитки: споживання",
    name_grid: "Назва плитки: мережа", name_battery: "Назва плитки: батарея",
    pv_threshold: "Вироблення: зелений колір від, W (за замовч. 5)", grid_limit: "Мережа: межа, при якій колір червоний, W",
    load_limit: "Споживання: межа, при якій колір червоний, W",
  },
  ru: {
    battery_soc: "Заряд батареи, %", battery_power: "Мощность батареи (минус = заряд)",
    battery_capacity: "Ёмкость батареи", grid_status: "Состояние сети (binary_sensor)",
    grid_voltage: "Напряжение сети", grid_current: "Ток сети",
    pv_power: "Мощность панелей", load_power: "Потребление", grid_power: "Мощность сети",
    today_production: "Выработано за день", today_load: "Потреблено за день", today_import: "Куплено за день",
    name_pv: "Название плитки: панели", name_load: "Название плитки: потребление",
    name_grid: "Название плитки: сеть", name_battery: "Название плитки: батарея",
    pv_threshold: "Выработка: зелёный цвет от, W (по умолч. 5)", grid_limit: "Сеть: предел, при котором цвет красный, W",
    load_limit: "Потребление: предел, при котором цвет красный, W",
  },
  en: {
    battery_soc: "Battery level, %", battery_power: "Battery power (negative = charging)",
    battery_capacity: "Battery capacity", grid_status: "Grid status (binary_sensor)",
    grid_voltage: "Grid voltage", grid_current: "Grid current",
    pv_power: "Solar power", load_power: "Load power", grid_power: "Grid power",
    today_production: "Produced today", today_load: "Used today", today_import: "Bought today",
    name_pv: "Tile name: solar", name_load: "Tile name: load",
    name_grid: "Tile name: grid", name_battery: "Tile name: battery",
    pv_threshold: "Solar: green above, W (default 5)", grid_limit: "Grid: red at, W",
    load_limit: "Load: red at, W",
  },
};

class DeyeEnergyCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._open = null;
    this.shadowRoot.addEventListener("click", (ev) => {
      const tg = ev.target.closest("[data-toggle]");
      if (tg) {
        const k = tg.dataset.toggle;
        this._open = this._open === k ? null : k;
        this._last = null;
        this._render();
        return;
      }
      const t = ev.target.closest("[data-entity]");
      if (!t) return;
      this.dispatchEvent(new CustomEvent("hass-more-info", {
        detail: { entityId: t.dataset.entity }, bubbles: true, composed: true,
      }));
    });
  }

  setConfig(config) {
    this._c = config;
    this._last = null;
    this._render();
  }

  set hass(h) {
    this._hass = h;
    this._render();
  }

  connectedCallback() {
    this._timer = setInterval(() => this._render(), 60000);
  }

  disconnectedCallback() {
    clearInterval(this._timer);
  }

  getCardSize() { return 5; }

  static getConfigElement() {
    return document.createElement("deye-energy-card-editor");
  }

  static getStubConfig() {
    return { ...DEFAULTS };
  }

  _esc(s) {
    return String(s).replace(/[&<>"']/g, (ch) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
    ));
  }

  _st(key) {
    const id = this._c && this._c[key];
    return id && this._hass ? this._hass.states[id] || null : null;
  }

  _num(key) {
    const s = this._st(key);
    if (!s) return null;
    const n = parseFloat(s.state);
    return isNaN(n) ? null : n;
  }

  _fmtNum(n, unit, digits) {
    const nf = new Intl.NumberFormat(this._loc, { maximumFractionDigits: digits });
    return `${nf.format(n)} ${unit || ""}`.trim();
  }

  _fmt(key, digits = 0) {
    const s = this._st(key);
    const n = this._num(key);
    if (!s || n === null) return "—";
    return this._fmtNum(n, s.attributes.unit_of_measurement, digits);
  }

  _rel(iso) {
    const sec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    const rtf = new Intl.RelativeTimeFormat(this._loc, { numeric: "always" });
    if (sec < 3600) return rtf.format(-Math.max(1, Math.floor(sec / 60)), "minute");
    if (sec < 86400) return rtf.format(-Math.floor(sec / 3600), "hour");
    return rtf.format(-Math.floor(sec / 86400), "day");
  }

  _heat(t) {
    const x = Math.max(0, Math.min(1, t));
    const hue = x <= 0.5 ? 125 - 80 * (x / 0.5) : 45 - 41 * ((x - 0.5) / 0.5);
    return this._dark ? `hsl(${Math.round(hue)} 50% 68%)` : `hsl(${Math.round(hue)} 65% 50%)`;
  }

  _limit(v) {
    const n = parseFloat(v);
    return isNaN(n) || n <= 0 ? null : n;
  }

  _touAvailable() {
    const pfx = this._prefix();
    return pfx !== null && !!this._hass.states[`time.${pfx}program_1_time`];
  }

  _toMin(state) {
    const m = /^(\d{1,2}):(\d{2})/.exec(String(state));
    return m ? parseInt(m[1], 10) * 60 + parseInt(m[2], 10) : null;
  }

  _touValid(mins) {
    if (mins.some((m) => m === null)) return null;
    let down = 0;
    for (let i = 0; i < mins.length; i++) {
      const a = mins[i], b = mins[(i + 1) % mins.length];
      if (a === b) return false;
      if (b < a) down++;
    }
    return down === 1;
  }

  _touActive(mins, now) {
    for (let i = 0; i < mins.length; i++) {
      const s = mins[i], e = mins[(i + 1) % mins.length];
      if (s < e ? now >= s && now < e : now >= s || now < e) return i;
    }
    return -1;
  }

  _touHtml(L) {
    const h = this._hass;
    const pfx = this._prefix();
    const e = (v) => this._esc(v);
    const id = (dom, name) => `${dom}.${pfx}${name}`;
    const get = (dom, name) => h.states[id(dom, name)] || null;
    const attr = (dom, name) => (get(dom, name) ? ` data-entity="${e(id(dom, name))}"` : "");
    const num = (dom, name, digits) => {
      const st = get(dom, name);
      if (!st || st.state === "unavailable" || st.state === "unknown") return "—";
      const n = parseFloat(st.state);
      return isNaN(n) ? st.state : this._fmtNum(n, st.attributes.unit_of_measurement, digits);
    };
    const fmtState = (st) => (typeof h.formatEntityState === "function" ? h.formatEntityState(st) : st.state);

    const times = [];
    for (let i = 1; i <= 6; i++) {
      const st = get("time", `program_${i}_time`);
      const ok = st && st.state !== "unavailable" && st.state !== "unknown";
      times.push({ txt: ok ? String(st.state).slice(0, 5) : "—", min: ok ? this._toMin(st.state) : null });
    }
    const mins = times.map((t) => t.min);
    const valid = this._touValid(mins);
    const d = new Date();
    const active = valid ? this._touActive(mins, d.getHours() * 60 + d.getMinutes()) : -1;

    let modeHtml = "";
    const modeS = get("select", "time_of_use");
    if (modeS) {
      const low = String(modeS.state).toLowerCase();
      const off = low === "disabled" || low === "off";
      const label = off ? L.touOff : `${L.touMode}: ${fmtState(modeS)}`;
      modeHtml = `<div class="tou-mode"${attr("select", "time_of_use")}><span class="dot" style="background:${off ? this._heat(1) : this._heat(0)}"></span><span>${e(label)}</span></div>`;
    }

    const chargeCell = (i) => {
      const st = get("select", `program_${i}_charging`);
      if (!st || st.state === "unavailable" || st.state === "unknown") return "—";
      const low = String(st.state).toLowerCase();
      if (low === "disabled") return "—";
      if (low === "grid") return `<span class="dot" style="background:${this._heat(0)}"></span>${e(L.chargeGrid)}`;
      return e(fmtState(st));
    };

    const rows = [`<div class="trow th"><span>№</span><span>${e(L.touPeriod)}</span><span>SOC</span><span>${e(L.touCharge)}</span></div>`];
    for (let i = 1; i <= 6; i++) {
      const nxt = (i % 6) + 1;
      const isAct = i - 1 === active;
      rows.push(`<div class="trow${isAct ? " act" : ""}">
        <span>${isAct ? "▸" : ""}${i}</span>
        <div><div><span${attr("time", `program_${i}_time`)}>${e(times[i - 1].txt)}</span>–<span${attr("time", `program_${nxt}_time`)}>${e(times[nxt - 1].txt)}</span></div>
          <div class="ts"><span${attr("number", `program_${i}_power`)}>${e(num("number", `program_${i}_power`, 0))}</span></div></div>
        <span${attr("number", `program_${i}_soc`)}>${e(num("number", `program_${i}_soc`, 0))}</span>
        <span class="tch"${attr("select", `program_${i}_charging`)}>${chargeCell(i)}</span>
      </div>`);
    }

    let foot = "";
    if (valid !== null) {
      foot = `<div class="tou-foot"><span class="dot" style="background:${valid ? this._heat(0) : this._heat(1)}"></span><span>${e(valid ? L.touOk : L.touBad)}</span></div>`;
    }
    let extra = "";
    if (get("number", "battery_grid_charging_current")) {
      extra = `<div class="tou-extra"${attr("number", "battery_grid_charging_current")}><span>${e(L.gridCurrent)}</span><span class="dval">${e(num("number", "battery_grid_charging_current", 0))}</span></div>`;
    }
    return `<div class="tou">${modeHtml}${rows.join("")}${foot}${extra}</div>`;
  }

  _prefix() {
    const c = this._c || {};
    for (const key of ["pv_power", "load_power", "grid_power", "battery_power"]) {
      const id = c[key];
      if (!id || id.indexOf(".") < 0) continue;
      const name = id.slice(id.indexOf(".") + 1);
      if (name.endsWith(key)) return name.slice(0, name.length - key.length);
    }
    return null;
  }

  _detailRows(node) {
    const prefix = this._prefix();
    if (prefix === null) return "";
    const h = this._hass;
    const lang = ["uk", "ru", "en"].indexOf(this._loc.slice(0, 2));
    const idx = lang < 0 ? 2 : lang;
    const rows = [];
    for (const suffix of DETAILS[node]) {
      const id = `sensor.${prefix}${suffix}`;
      const s = h.states[id];
      if (!s) continue;
      let val = "—";
      if (s.state !== "unavailable" && s.state !== "unknown") {
        const n = parseFloat(s.state);
        if (!isNaN(n) && /^-?[0-9.]+$/.test(s.state)) {
          val = this._fmtNum(n, s.attributes.unit_of_measurement, 2);
        } else {
          const words = {
            charging: ["Заряджається", "Заряжается", "Charging"],
            discharging: ["Розряджається", "Разряжается", "Discharging"],
            idle: ["Очікування", "Ожидание", "Idle"],
            static: ["Очікування", "Ожидание", "Idle"],
          };
          if (words[s.state]) val = words[s.state][idx];
          else if (typeof h.formatEntityState === "function") val = h.formatEntityState(s);
          else val = s.state;
        }
      }
      rows.push(`<div class="drow" data-entity="${this._esc(id)}"><span>${this._esc(DETAIL_NAMES[suffix][idx])}</span><span class="dval">${this._esc(val)}</span></div>`);
    }
    return rows.length ? `<div class="details">${rows.join("")}</div>` : "";
  }

  _render() {
    if (!this._c || !this._hass) return;
    const h = this._hass;
    const c = this._c;
    this._loc = (h.locale && h.locale.language) || h.language || "en";
    this._dark = !!(h.themes && h.themes.darkMode);
    const L = I18N[this._loc.slice(0, 2)] || I18N.en;
    const e = (s) => this._esc(s);

    const soc = this._num("battery_soc");
    const bp = this._num("battery_power");
    const mode = bp === null || Math.abs(bp) < 5 ? "idle" : bp < 0 ? "charge" : "discharge";
    const modeColor = this._dark
      ? { charge: "hsl(125 50% 68%)", discharge: "hsl(36 70% 68%)", idle: "" }[mode]
      : { charge: "#4caf50", discharge: "#ff9800", idle: "" }[mode];
    const barColor = soc === null ? "transparent" : soc >= 50 ? "#4caf50" : soc >= 20 ? "#ff9800" : "#e53935";
    const pct = soc === null ? 0 : Math.max(0, Math.min(100, soc));

    const pvp = this._num("pv_power");
    const pvThr = c.pv_threshold === undefined || c.pv_threshold === "" || isNaN(parseFloat(c.pv_threshold)) ? 5 : parseFloat(c.pv_threshold);
    const pvAccent = pvp !== null && pvp > pvThr ? this._heat(0) : "";

    const gp = this._num("grid_power");
    const gridLimit = this._limit(c.grid_limit);
    let gridAccent = "";
    if (gp !== null) {
      if (gp <= 50) gridAccent = this._heat(0);
      else if (gridLimit && gridLimit > 50) gridAccent = this._heat(0.5 + 0.5 * Math.min(1, (gp - 50) / (gridLimit - 50)));
      else gridAccent = this._heat(0.5);
    }

    const gridDown = (this._st("grid_status") || {}).state === "off";
    if (gridDown) gridAccent = this._heat(1);

    const lp = this._num("load_power");
    const loadLimit = this._limit(c.load_limit);
    const loadAccent = lp !== null && loadLimit ? this._heat(lp / loadLimit) : "";

    const touAvail = this._touAvailable();
    const touOpen = this._open === "tou";
    let statusHtml = "";
    const gs = this._st("grid_status");
    if (gs) {
      const known = gs.state === "on" || gs.state === "off";
      const on = gs.state === "on";
      const dot = !known ? "var(--secondary-text-color)" : on ? this._heat(0) : this._heat(1);
      statusHtml = `<span class="stat" data-entity="${e(c.grid_status)}"><span class="dot" style="background:${dot}"></span><span>${known ? (on ? L.gridOn : L.gridOff) : "—"}</span><span class="muted">· ${e(this._rel(gs.last_changed))}</span></span>`;
    }
    const touBtn = touAvail
      ? `<button class="tou-btn${touOpen ? " on" : ""}" data-toggle="tou" aria-expanded="${touOpen}">TOU<ha-icon icon="${touOpen ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon></button>`
      : "";
    const gridRow = statusHtml || touBtn ? `<div class="grid-row">${statusHtml}${touBtn}</div>` : "";
    const touBlock = touAvail && touOpen ? this._touHtml(L) : "";

    const tileDefs = [
      ["pv_power", c.name_pv || L.pv, "mdi:solar-power",
        c.today_production ? `${L.produced} ${this._fmt("today_production", 1)}` : "", pvAccent, "today_production", "pv"],
      ["load_power", c.name_load || L.load, "mdi:home",
        c.today_load ? `${L.consumed} ${this._fmt("today_load", 1)}` : "", loadAccent, "today_load", "load"],
      ["grid_power", c.name_grid || L.grid, "mdi:transmission-tower",
        c.today_import ? `${L.bought} ${this._fmt("today_import", 1)}` : "", gridAccent, "today_import", "grid"],
      ["battery_power", c.name_battery || L.bat, "mdi:battery",
        c.battery_power && bp !== null ? L[mode + "Sub"] : "", modeColor, "", "battery"],
    ];

    const parts = [];
    tileDefs.forEach((d, i) => {
      const key = d[0], name = d[1], icon = d[2], sub = d[3], accent = d[4], subKey = d[5], node = d[6];
      const isOpen = this._open === node;
      const tileEntity = c[key] ? ` data-entity="${e(c[key])}"` : "";
      const tileStyle = accent ? ` style="--tile-accent:${accent}"` : "";
      const subEntity = subKey && c[subKey] ? ` data-entity="${e(c[subKey])}"` : "";
      const subHtml = sub ? `<div class="s"${subEntity}>${e(sub)}</div>` : "";
      parts.push(`<div class="tile${accent ? " mode" : ""}${isOpen ? " open" : ""}${node === "grid" && gridDown ? " down" : ""}"${tileStyle}${tileEntity}>
        <div class="lb"><ha-icon icon="${icon}"></ha-icon><span class="nm">${e(name)}</span>
          <button class="tg" data-toggle="${node}" aria-label="${e(name)}" aria-expanded="${isOpen}"><ha-icon icon="${isOpen ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon></button></div>
        <div class="v">${this._fmt(key, 0)}</div>
        ${subHtml}
      </div>`);
      const rowEnd = i % 2 === 1;
      if (rowEnd) {
        const openNode = [tileDefs[i - 1][6], d[6]].find((n) => n === this._open);
        if (openNode) parts.push(this._detailRows(openNode));
      }
    });
    const tiles = parts.join("");

    const batEntity = c.battery_soc ? ` data-entity="${e(c.battery_soc)}"` : "";
    const pctText = soc === null ? "—" : Math.round(soc) + "%";

    const html = `
      <style>
        :host { display: block; }
        ha-card { padding: 14px; overflow: hidden; }
        .battery-row { display: flex; align-items: center; margin-bottom: 12px; }
        .battery { position: relative; flex: 1; min-width: 0; height: 60px; box-sizing: border-box;
                   border: 2px solid color-mix(in srgb, var(--primary-text-color) 35%, transparent);
                   border-radius: 12px; overflow: hidden; cursor: pointer;
                   background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
        .fill { position: absolute; left: 0; top: 0; bottom: 0; }
        .inside { position: absolute; inset: 0; display: flex; flex-direction: column;
                  align-items: center; justify-content: center; pointer-events: none; }
        .pct { font-size: 30px; font-weight: 500; line-height: 1.2; }
        .cap { font-size: 12px; font-weight: 500; color: color-mix(in srgb, var(--primary-text-color) 85%, transparent); pointer-events: auto; cursor: pointer; }
        .nub { width: 5px; height: 22px; margin-left: 2px; border-radius: 0 3px 3px 0;
               background: color-mix(in srgb, var(--primary-text-color) 35%, transparent); }
        .lb { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--secondary-text-color); }
        .lb ha-icon { --mdc-icon-size: 14px; }
        .grid-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
        .stat { display: flex; align-items: center; gap: 8px; font-size: 13px; cursor: pointer; flex-wrap: wrap; min-width: 0; }
        .tou-btn { all: unset; cursor: pointer; display: flex; align-items: center; gap: 2px; margin-left: auto;
                   padding: 3px 6px 3px 12px; border-radius: 14px; font-size: 13px; font-weight: 500;
                   color: var(--secondary-text-color);
                   background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
        .tou-btn.on { color: var(--primary-text-color); }
        .tou-btn ha-icon { --mdc-icon-size: 18px; }
        .tou { border-radius: 8px; padding: 6px 8px; margin-bottom: 12px;
               background: color-mix(in srgb, var(--primary-text-color) 4%, transparent); }
        .tou [data-entity] { cursor: pointer; }
        .tou-mode, .tou-foot, .tou-extra { display: flex; align-items: center; gap: 8px; font-size: 13px; padding: 6px 4px; }
        .tou-extra { justify-content: space-between; border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
        .trow { display: grid; grid-template-columns: 24px minmax(0, 1fr) 46px 64px; gap: 8px; align-items: center;
                padding: 6px 4px; font-size: 13px; border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
        .trow.th { font-size: 11px; color: var(--secondary-text-color); border-top: none; padding-top: 2px; padding-bottom: 2px; }
        .trow.act { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); border-radius: 6px; font-weight: 600; }
        .ts { font-size: 11px; font-weight: 400; color: var(--secondary-text-color); }
        .tch { display: flex; align-items: center; gap: 5px; }
        .tch .dot { width: 7px; height: 7px; }
        .dot { width: 9px; height: 9px; border-radius: 50%; flex: none; }
        .muted, .s { color: var(--secondary-text-color); }
        .tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .tile { border-radius: 8px; padding: 10px 12px; cursor: pointer;
                background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
        .tile { position: relative; overflow: hidden; }
        .tile.down::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0.85;
          background:
            linear-gradient(to top right, transparent calc(50% - 1px), var(--tile-accent) calc(50% - 1px), var(--tile-accent) calc(50% + 1px), transparent calc(50% + 1px)),
            linear-gradient(to bottom right, transparent calc(50% - 1px), var(--tile-accent) calc(50% - 1px), var(--tile-accent) calc(50% + 1px), transparent calc(50% + 1px)); }
        .tile.mode { background: color-mix(in srgb, var(--tile-accent) 16%, transparent); }
        .tile.mode .v { color: var(--tile-accent); }
        .v { font-size: 22px; font-weight: 500; line-height: 1.3; }
        .s { font-size: 12px; }
        .nm { flex: 1; min-width: 0; }
        .tg { all: unset; cursor: pointer; display: flex; align-items: center; padding: 2px; border-radius: 50%;
              color: var(--secondary-text-color); }
        .tg:hover { background: color-mix(in srgb, var(--primary-text-color) 10%, transparent); }
        .tg ha-icon { --mdc-icon-size: 20px; }
        .tile.open { outline: 1px solid color-mix(in srgb, var(--primary-text-color) 25%, transparent); }
        .details { grid-column: 1 / -1; border-radius: 8px; padding: 4px 12px;
                   background: color-mix(in srgb, var(--primary-text-color) 4%, transparent); }
        .drow { display: flex; justify-content: space-between; gap: 12px; padding: 7px 0; font-size: 13px; cursor: pointer; }
        .drow + .drow { border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
        .dval { font-weight: 500; text-align: right; }
      </style>
      <ha-card>
        <div class="battery-row">
          <div class="battery"${batEntity}>
            <div class="fill" style="width:${pct}%;background:color-mix(in srgb, ${barColor} 65%, transparent)"></div>
            <div class="inside">
              <div class="pct">${pctText}</div>
            </div>
          </div>
          <div class="nub"></div>
        </div>
        ${gridRow}${touBlock}
        <div class="tiles">${tiles}</div>
      </ha-card>`;

    if (html !== this._last) {
      this.shadowRoot.innerHTML = html;
      this._last = html;
    }
  }
}

class DeyeEnergyCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._update();
  }

  set hass(h) {
    this._hass = h;
    this._update();
  }

  _schema() {
    const ent = (name, domain) => ({ name, selector: { entity: { domain } } });
    const txt = (name) => ({ name, selector: { text: {} } });
    const num = (name) => ({ name, selector: { number: { min: 0, mode: "box", unit_of_measurement: "W" } } });
    return [
      ent("battery_soc", "sensor"), ent("battery_power", "sensor"),
      ent("grid_status", "binary_sensor"),
      ent("pv_power", "sensor"), ent("load_power", "sensor"), ent("grid_power", "sensor"),
      ent("today_production", "sensor"), ent("today_load", "sensor"), ent("today_import", "sensor"),
      txt("name_pv"), txt("name_load"), txt("name_grid"), txt("name_battery"),
      num("pv_threshold"), num("grid_limit"), num("load_limit"),
    ];
  }

  _update() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.schema = this._schema();
      this._form.computeLabel = (s) => {
        const lang = ((this._hass.locale && this._hass.locale.language) || this._hass.language || "en").slice(0, 2);
        return (LABELS[lang] || LABELS.en)[s.name] || s.name;
      };
      this._form.addEventListener("value-changed", (ev) => {
        const config = { ...ev.detail.value };
        this._config = config;
        this.dispatchEvent(new CustomEvent("config-changed", {
          detail: { config }, bubbles: true, composed: true,
        }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.data = this._config;
  }
}

customElements.define("deye-energy-card", DeyeEnergyCard);
customElements.define("deye-energy-card-editor", DeyeEnergyCardEditor);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "deye-energy-card",
  name: "Deye: енергія (Deye Energy Card)",
  description: "Компактна картка інвертора Deye: батарея, мережа, потужності",
  preview: true,
});

/* ===================== Deye power chart card ===================== */

const CHART_COLORS = { pv: "#2ecc71", grid: "#8b7cf6", load: "#f5b823", soc: "#2f6fed" };

const CHART_SERIES = [
  { key: "pv", cfg: "pv_power", pct: false },
  { key: "grid", cfg: "grid_power", pct: false },
  { key: "load", cfg: "load_power", pct: false },
  { key: "soc", cfg: "battery_soc", pct: true },
];

const CHART_I18N = {
  uk: { title: "Профіль потужності", loading: "Завантаження…", noData: "Немає даних за цей день", error: "Помилка", zoomOut: "Показати весь день", prev: "Попередній день", next: "Наступний день" },
  ru: { title: "Профиль мощности", loading: "Загрузка…", noData: "Нет данных за этот день", error: "Ошибка", zoomOut: "Показать весь день", prev: "Предыдущий день", next: "Следующий день" },
  en: { title: "Power profile", loading: "Loading…", noData: "No data for this day", error: "Error", zoomOut: "Show the whole day", prev: "Previous day", next: "Next day" },
};

const CHART_LABELS = {
  title: ["Заголовок", "Заголовок", "Title"],
  name_pv: ["Назва лінії: вироблення", "Название линии: выработка", "Line name: solar"],
  name_grid: ["Назва лінії: мережа", "Название линии: сеть", "Line name: grid"],
  name_load: ["Назва лінії: споживання", "Название линии: потребление", "Line name: load"],
  name_soc: ["Назва лінії: заряд батареї", "Название линии: заряд батареи", "Line name: battery level"],
};

const CHART_STEP = 5 * 60 * 1000;
const CHART_DAY = 24 * 3600 * 1000;
const CHART_W = 400;
const CHART_H = 164;
const CHART_M = { l: 38, r: 34, t: 24, b: 22 };

function chartBuckets(points, startMs, endMs, step) {
  const n = Math.max(0, Math.ceil((endMs - startMs) / step));
  const out = new Array(n).fill(null);
  if (!points.length || !n) return out;
  const acc = new Array(n).fill(0);
  const dur = new Array(n).fill(0);
  for (let i = 0; i < points.length; i++) {
    if (points[i].v === null) continue;
    let a = Math.max(points[i].t, startMs);
    let b = i + 1 < points.length ? points[i + 1].t : endMs;
    b = Math.min(b, endMs);
    if (b <= a) continue;
    let k = Math.floor((a - startMs) / step);
    while (a < b && k < n) {
      const e = Math.min(b, startMs + (k + 1) * step);
      acc[k] += points[i].v * (e - a);
      dur[k] += e - a;
      a = e;
      k++;
    }
  }
  for (let k = 0; k < n; k++) if (dur[k] > 0) out[k] = acc[k] / dur[k];
  return out;
}

function chartNiceStep(top) {
  const raw = top / 4;
  for (const s of [0.25, 0.5, 1, 1.5, 2, 2.5, 3, 5, 10, 20]) if (s >= raw) return s;
  return 50;
}

function chartScale(values) {
  let max = 0.5, min = 0;
  for (const v of values) {
    if (v > max) max = v;
    if (v < min) min = v;
  }
  const step = chartNiceStep(max);
  const yMax = Math.ceil(max / step - 1e-9) * step;
  const negative = min < -0.03;
  const yMin = negative ? Math.floor(min / 0.5 + 1e-9) * 0.5 : -step * 0.08;
  const ticks = [];
  for (let t = Math.ceil(yMin / step - 1e-9) * step; t <= yMax + 1e-9; t += step) {
    ticks.push(Math.abs(t) < 1e-9 ? 0 : +t.toFixed(4));
  }
  if (negative && ticks[0] > yMin + 1e-9) ticks.unshift(+yMin.toFixed(4));
  return { yMin, yMax, ticks };
}

function chartTickStepMin(windowMs) {
  const m = windowMs / 60000;
  for (const s of [1, 2, 5, 10, 15, 30, 60, 120, 180]) if (m / s <= 7) return s;
  return 180;
}

class DeyePowerChartCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._off = 0;
    this._hidden = new Set();
    this._seq = 0;
    this._loaded = false;
    this._loading = false;
    this._data = null;
    this._err = null;
    this._win = null;
    this._tap = null;
    this._drag = false;
  }

  setConfig(config) {
    this._c = { ...config };
    this._render();
  }

  set hass(h) {
    this._hass = h;
    if (!this._loaded && !this._loading && this._c) this._load();
  }

  connectedCallback() {
    this._timer = setInterval(() => {
      if (this._off === 0 && this._hass && !this._drag) this._load(true);
    }, 300000);
  }

  disconnectedCallback() {
    clearInterval(this._timer);
  }

  getCardSize() { return 5; }

  static getConfigElement() {
    return document.createElement("deye-power-chart-card-editor");
  }

  static getStubConfig() {
    return {
      battery_soc: DEFAULTS.battery_soc,
      pv_power: DEFAULTS.pv_power,
      load_power: DEFAULTS.load_power,
      grid_power: DEFAULTS.grid_power,
    };
  }

  _esc(s) {
    return String(s).replace(/[&<>"']/g, (ch) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
    ));
  }

  _loc() {
    const h = this._hass;
    return (h && ((h.locale && h.locale.language) || h.language)) || "en";
  }

  _L() {
    const code = this._loc().slice(0, 2);
    return { ...(I18N[code] || I18N.en), ...(CHART_I18N[code] || CHART_I18N.en) };
  }

  _dayStart() {
    const s = new Date();
    s.setHours(0, 0, 0, 0);
    s.setDate(s.getDate() + this._off);
    return s;
  }

  _hm(ms, withSec) {
    const t = new Date(ms);
    const p = (n) => String(n).padStart(2, "0");
    return `${p(t.getHours())}:${p(t.getMinutes())}${withSec ? ":" + p(t.getSeconds()) : ""}`;
  }

  async _load(silent) {
    if (!this._hass || !this._c) return;
    const seq = ++this._seq;
    const off = this._off;
    this._loading = true;
    if (!silent) this._render();
    const start = this._dayStart();
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    const now = new Date();
    const to = end > now ? now : end;
    const ids = CHART_SERIES.map((s) => this._c[s.cfg]).filter(Boolean);
    try {
      if (!ids.length) throw new Error("no entities");
      const url = `history/period/${encodeURIComponent(start.toISOString())}?filter_entity_id=${ids.map(encodeURIComponent).join(",")}&end_time=${encodeURIComponent(to.toISOString())}&minimal_response&no_attributes`;
      const res = await this._hass.callApi("GET", url);
      if (seq !== this._seq) return;
      const byId = {};
      for (const arr of res || []) {
        if (!arr || !arr.length) continue;
        const id = arr[0].entity_id;
        if (!id) continue;
        byId[id] = arr.map((p) => {
          const n = parseFloat(p.state);
          return { t: new Date(p.last_changed || p.last_updated).getTime(), v: isNaN(n) ? null : n };
        }).sort((a, b) => a.t - b.t);
      }
      const buckets = {};
      const raw = {};
      for (const s of CHART_SERIES) {
        const id = this._c[s.cfg];
        let factor = 1;
        if (!s.pct && id && this._hass.states[id] && this._hass.states[id].attributes.unit_of_measurement === "kW") factor = 1000;
        raw[s.key] = (byId[id] || []).map((p) => ({ t: p.t, v: p.v === null ? null : p.v * factor }));
        buckets[s.key] = chartBuckets(raw[s.key], start.getTime(), to.getTime(), CHART_STEP);
      }
      this._data = {
        startMs: start.getTime(), toMs: to.getTime(), raw, buckets,
        n: Math.max(...CHART_SERIES.map((s) => buckets[s.key].length)),
      };
      this._err = null;
      this._loaded = true;
    } catch (err) {
      if (seq !== this._seq) return;
      this._err = String((err && err.message) || err);
      this._data = null;
    }
    if (seq === this._seq && off === this._off) {
      this._loading = false;
      this._render();
    }
  }

  _fmtVal(v, pct) {
    const nf = new Intl.NumberFormat(this._loc(), { maximumFractionDigits: pct ? 0 : 2 });
    return pct ? `${nf.format(v)}%` : `${nf.format(v / 1000)} kW`;
  }

  /* ---- zoom window ---- */

  _zoomLen() {
    const m = parseFloat(this._c && this._c.zoom_minutes);
    return (m > 0 ? m : 60) * 60000;
  }

  _clampT0(t0, len) {
    const dayMs = this._dayStart().getTime();
    const limit = this._data ? Math.min(dayMs + CHART_DAY, this._data.toMs) : dayMs + CHART_DAY;
    const maxT0 = Math.max(dayMs, limit - len);
    return Math.max(dayMs, Math.min(maxT0, t0));
  }

  _toggleZoom(relX) {
    if (this._win) {
      this._win = null;
    } else {
      if (!this._data) return;
      const plotW = CHART_W - CHART_M.l - CHART_M.r;
      const dayMs = this._dayStart().getTime();
      const len = this._zoomLen();
      const center = dayMs + ((relX - CHART_M.l) / plotW) * CHART_DAY;
      this._win = { len, t0: this._clampT0(center - len / 2, len) };
    }
    this._render();
  }

  _setT0(t0) {
    if (!this._win) return;
    this._win.t0 = this._clampT0(t0, this._win.len);
    if (this._raf) return;
    const run = () => {
      this._raf = null;
      this._plot();
      this._updateRange();
    };
    this._raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame(run) : setTimeout(run, 16);
  }

  _computeView() {
    const data = this._data;
    const dayMs = this._dayStart().getTime();
    if (!this._win) {
      return {
        t0: dayMs, t1: dayMs + CHART_DAY, step: CHART_STEP,
        n: data ? data.n : 0, buckets: data ? data.buckets : {},
      };
    }
    const t0 = this._win.t0;
    const t1 = t0 + this._win.len;
    const step = Math.max(10000, Math.round(this._win.len / 120));
    const buckets = {};
    let n = 0;
    if (data) {
      const endMs = Math.min(t1, data.toMs);
      for (const s of CHART_SERIES) {
        buckets[s.key] = chartBuckets(data.raw[s.key], t0, endMs, step);
        n = Math.max(n, buckets[s.key].length);
      }
    }
    return { t0, t1, step, n, buckets };
  }

  _idxAt(relX) {
    const v = this._view;
    if (!v || !v.n) return -1;
    const plotW = CHART_W - CHART_M.l - CHART_M.r;
    const k = Math.floor(((relX - CHART_M.l) / plotW) * ((v.t1 - v.t0) / v.step));
    return k < 0 || k >= v.n ? -1 : k;
  }

  /* ---- drawing ---- */

  _names() {
    const L = this._L();
    return {
      pv: this._c.name_pv || L.pv, grid: this._c.name_grid || L.grid,
      load: this._c.name_load || L.load, soc: this._c.name_soc || "SOC",
    };
  }

  _plot() {
    const g = this.shadowRoot.querySelector("g.plot");
    if (!g) return;
    const M = CHART_M;
    const plotW = CHART_W - M.l - M.r;
    const plotH = CHART_H - M.t - M.b;
    const view = this._computeView();
    const span = view.t1 - view.t0;
    const visible = CHART_SERIES.filter((s) => !this._hidden.has(s.key) && this._c[s.cfg]);

    const left = [];
    for (const s of visible) {
      if (s.pct) continue;
      for (const v of view.buckets[s.key] || []) if (v !== null) left.push(v / 1000);
    }
    const sc = chartScale(left);
    const xOf = (k) => M.l + (((k + 0.5) * view.step) / span) * plotW;
    const yL = (kw) => M.t + ((sc.yMax - kw) / (sc.yMax - sc.yMin)) * plotH;
    const yR = (p) => M.t + (1 - p / 100) * plotH;
    this._view = { ...view, xOf, yL, yR, visible };

    const nf = new Intl.NumberFormat(this._loc(), { maximumFractionDigits: 1 });
    let grid = "";
    for (const t of sc.ticks) {
      const y = yL(t).toFixed(1);
      grid += `<line class="gl" x1="${M.l}" x2="${M.l + plotW}" y1="${y}" y2="${y}"/><text class="ax" x="${M.l - 6}" y="${(+y + 3.5).toFixed(1)}" text-anchor="end">${nf.format(t)}</text>`;
    }
    grid += `<text class="ax" x="${M.l - 6}" y="9" text-anchor="end">kW</text>`;
    if (visible.some((s) => s.pct)) {
      for (const p of [0, 25, 50, 75, 100]) {
        grid += `<text class="ax" x="${M.l + plotW + 6}" y="${(yR(p) + 3.5).toFixed(1)}" text-anchor="start">${p}</text>`;
      }
      grid += `<text class="ax" x="${M.l + plotW + 6}" y="9" text-anchor="start">%</text>`;
    }
    const dayMs = this._dayStart().getTime();
    const stepMs = chartTickStepMin(span) * 60000;
    for (let t = dayMs + Math.ceil((view.t0 - dayMs) / stepMs) * stepMs; t < view.t1 - 1; t += stepMs) {
      const x = (M.l + ((t - view.t0) / span) * plotW).toFixed(1);
      grid += `<line class="gl v" x1="${x}" x2="${x}" y1="${M.t}" y2="${M.t + plotH}"/><text class="ax" x="${x}" y="${CHART_H - 8}" text-anchor="middle">${this._hm(t)}</text>`;
    }

    let paths = "";
    for (const s of visible) {
      const vals = view.buckets[s.key] || [];
      let d = "";
      let pen = false;
      vals.forEach((v, k) => {
        if (v === null) { pen = false; return; }
        const y = s.pct ? yR(v) : yL(v / 1000);
        d += `${pen ? "L" : "M"}${xOf(k).toFixed(1)} ${y.toFixed(1)}`;
        pen = true;
      });
      if (d) paths += `<path d="${d}" fill="none" stroke="${CHART_COLORS[s.key]}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    const markers = visible.map((s) => `<circle class="mk" data-k="${s.key}" r="3.5" fill="${CHART_COLORS[s.key]}" stroke="var(--card-background-color, #fff)" stroke-width="1.5" style="display:none"/>`).join("");
    g.innerHTML = `${grid}${paths}<line class="cross" y1="${M.t}" y2="${M.t + plotH}" style="display:none"/>${markers}`;

    const ov = this.shadowRoot.querySelector(".ov");
    if (ov) {
      const hasAny = this._data && visible.some((s) => (view.buckets[s.key] || []).some((v) => v !== null));
      const L = this._L();
      let text = "";
      if (this._loading) text = L.loading;
      else if (this._err) text = `${L.error}: ${this._err}`;
      else if (this._data && !hasAny) text = L.noData;
      ov.textContent = text;
      ov.style.display = text ? "flex" : "none";
    }
  }

  _updateRange() {
    const el = this.shadowRoot.querySelector(".zr");
    if (el && this._win) el.textContent = `${this._hm(this._win.t0)}–${this._hm(this._win.t0 + this._win.len)}`;
  }

  _render() {
    if (!this._c) return;
    const L = this._L();
    const e = (s) => this._esc(s);
    const names = this._names();
    const title = this._c.title || "";
    const start = this._dayStart();
    const dateLabel = new Intl.DateTimeFormat(this._loc(), { day: "2-digit", month: "2-digit", year: "numeric" }).format(start);
    const legend = CHART_SERIES.filter((s) => this._c[s.cfg]).map((s) =>
      `<span class="lg${this._hidden.has(s.key) ? " off" : ""}" data-k="${s.key}"><i style="background:${CHART_COLORS[s.key]}"></i>${e(names[s.key])}</span>`).join("");
    const today = this._off === 0;
    const zoomBtn = this._win
      ? `<button class="zm" data-zoom-out="1" aria-label="${e(L.zoomOut)}" title="${e(L.zoomOut)}"><ha-icon icon="mdi:magnify-minus-outline"></ha-icon><span class="zr"></span></button>`
      : "";

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        ha-card { padding: 14px; overflow: hidden; }
        .top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
        .title { font-size: 16px; font-weight: 600; }
        .nav { display: flex; align-items: center; gap: 2px; margin-left: auto; font-size: 13px; }
        .nav button { all: unset; cursor: pointer; display: flex; padding: 3px; border-radius: 50%; color: var(--secondary-text-color); }
        .nav button:hover { background: color-mix(in srgb, var(--primary-text-color) 10%, transparent); }
        .nav button[disabled] { opacity: 0.3; cursor: default; pointer-events: none; }
        .nav ha-icon { --mdc-icon-size: 20px; }
        .nav .dt { min-width: 84px; text-align: center; }
        .zm { all: unset; cursor: pointer; position: absolute; top: 0; right: 8.5%; z-index: 1; display: flex; align-items: center;
              gap: 3px; padding: 1px 8px 1px 4px; border-radius: 12px; font-size: 11px; line-height: 16px;
              color: var(--primary-text-color); background: color-mix(in srgb, var(--primary-text-color) 10%, transparent); }
        .zm ha-icon { --mdc-icon-size: 15px; }
        .lgs { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-bottom: 6px; font-size: 12px; }
        .lg { cursor: pointer; display: flex; align-items: center; gap: 5px; color: var(--primary-text-color); user-select: none; }
        .lg i { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
        .lg.off { color: var(--secondary-text-color); text-decoration: line-through; }
        .lg.off i { opacity: 0.35; }
        .wrap { position: relative; }
        svg { display: block; width: 100%; height: auto; touch-action: pan-y; user-select: none; -webkit-user-select: none; }
        .hit { cursor: ${this._win ? "grab" : "crosshair"}; }
        .gl { stroke: color-mix(in srgb, var(--primary-text-color) 12%, transparent); stroke-width: 0.6; }
        .gl.v { stroke-dasharray: 2 3; }
        .ax { fill: var(--secondary-text-color); font-size: 9.5px; }
        .cross { stroke: color-mix(in srgb, var(--primary-text-color) 45%, transparent); stroke-width: 0.8; }
        .tip { position: absolute; top: 6px; display: none; pointer-events: none; z-index: 2; padding: 6px 9px; border-radius: 6px;
               font-size: 12px; line-height: 1.5; white-space: nowrap; color: #fff; background: rgba(40, 40, 40, 0.92); }
        .tip b { font-weight: 600; }
        .tip i { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; }
        .ov { position: absolute; inset: 0; display: none; align-items: center; justify-content: center; font-size: 13px;
              color: var(--secondary-text-color); pointer-events: none; }
      </style>
      <ha-card>
        <div class="top">
          ${title ? `<div class="title">${e(title)}</div>` : ""}
          <div class="nav">
            <button data-nav="-1" aria-label="${e(L.prev)}"><ha-icon icon="mdi:chevron-left"></ha-icon></button>
            <span class="dt">${e(dateLabel)}</span>
            <button data-nav="1" aria-label="${e(L.next)}"${today ? " disabled" : ""}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
          </div>
        </div>
        <div class="lgs">${legend}</div>
        <div class="wrap">
          <svg viewBox="0 0 ${CHART_W} ${CHART_H}" role="img" aria-label="${e(title || L.title)}">
            <g class="plot"></g>
            <rect class="hit" x="${CHART_M.l}" y="${CHART_M.t}" width="${CHART_W - CHART_M.l - CHART_M.r}" height="${CHART_H - CHART_M.t - CHART_M.b}" fill="transparent"/>
          </svg>
          ${zoomBtn}
          <div class="tip"></div>
          <div class="ov"></div>
        </div>
      </ha-card>`;

    this._plot();
    this._updateRange();
    this._bind();
  }

  /* ---- interaction ---- */

  _hideTip() {
    const r = this.shadowRoot;
    const cross = r.querySelector(".cross");
    const tip = r.querySelector(".tip");
    if (cross) cross.style.display = "none";
    if (tip) tip.style.display = "none";
    r.querySelectorAll(".mk").forEach((m) => { m.style.display = "none"; });
  }

  _showTip(k) {
    const r = this.shadowRoot;
    const v = this._view;
    const data = this._data;
    if (!v || !data || k < 0 || k >= v.n) return this._hideTip();
    const names = this._names();
    const rows = [];
    let any = false;
    r.querySelectorAll(".mk").forEach((m) => {
      const s = CHART_SERIES.find((x) => x.key === m.dataset.k);
      const val = (v.buckets[s.key] || [])[k];
      if (val === null || val === undefined) { m.style.display = "none"; return; }
      any = true;
      m.style.display = "";
      m.setAttribute("cx", v.xOf(k).toFixed(1));
      m.setAttribute("cy", (s.pct ? v.yR(val) : v.yL(val / 1000)).toFixed(1));
      rows.push(`<div><i style="background:${CHART_COLORS[s.key]}"></i>${this._esc(names[s.key])}: ${this._esc(this._fmtVal(val, s.pct))}</div>`);
    });
    if (!any) return this._hideTip();
    const x = v.xOf(k);
    const cross = r.querySelector(".cross");
    const tip = r.querySelector(".tip");
    cross.setAttribute("x1", x.toFixed(1));
    cross.setAttribute("x2", x.toFixed(1));
    cross.style.display = "";
    tip.innerHTML = `<b>${this._hm(v.t0 + k * v.step + v.step / 2, v.step < 60000)}</b>${rows.join("")}`;
    tip.style.display = "block";
    tip.style.left = `${((x / CHART_W) * 100).toFixed(1)}%`;
    tip.style.transform = x > CHART_W * 0.55 ? "translateX(calc(-100% - 10px))" : "translateX(10px)";
  }

  _bind() {
    const root = this.shadowRoot;
    const L = this._L();
    root.querySelectorAll("[data-nav]").forEach((b) =>
      b.addEventListener("click", () => {
        const next = Math.min(0, this._off + Number(b.dataset.nav));
        if (next === this._off) return;
        this._off = next;
        this._data = null;
        this._win = null;
        this._load();
      }));
    root.querySelectorAll(".lg").forEach((el) =>
      el.addEventListener("click", () => {
        const k = el.dataset.k;
        if (this._hidden.has(k)) this._hidden.delete(k);
        else this._hidden.add(k);
        this._render();
      }));
    const out = root.querySelector("[data-zoom-out]");
    if (out) out.addEventListener("click", () => { this._win = null; this._render(); });

    const svg = root.querySelector("svg");
    const hit = root.querySelector(".hit");
    if (!svg || !hit) return;
    const plotW = CHART_W - CHART_M.l - CHART_M.r;
    const relX = (ev) => {
      const r = svg.getBoundingClientRect();
      return r.width ? ((ev.clientX - r.left) / r.width) * CHART_W : null;
    };
    let down = null;

    hit.addEventListener("pointerdown", (ev) => {
      down = { x: ev.clientX, t0: this._win ? this._win.t0 : 0, moved: false };
      if (hit.setPointerCapture) { try { hit.setPointerCapture(ev.pointerId); } catch (err) { /* ignore */ } }
      if (!this._win) {
        const rx = relX(ev);
        if (rx !== null) this._showTip(this._idxAt(rx));
      }
    });

    hit.addEventListener("pointermove", (ev) => {
      if (down && this._win) {
        const dx = ev.clientX - down.x;
        if (Math.abs(dx) > 4) down.moved = true;
        if (down.moved) {
          const r = svg.getBoundingClientRect();
          if (!r.width) return;
          this._drag = true;
          const msPerPx = this._win.len / ((r.width * plotW) / CHART_W);
          this._hideTip();
          this._setT0(down.t0 - dx * msPerPx);
        }
        return;
      }
      const rx = relX(ev);
      if (rx !== null) this._showTip(this._idxAt(rx));
    });

    hit.addEventListener("pointerup", (ev) => {
      const d = down;
      down = null;
      this._drag = false;
      if (hit.releasePointerCapture) { try { hit.releasePointerCapture(ev.pointerId); } catch (err) { /* ignore */ } }
      if (!d || d.moved) return;
      const rx = relX(ev);
      if (rx === null) return;
      const now = Date.now();
      if (this._tap && now - this._tap.t < 320 && Math.abs(ev.clientX - this._tap.x) < 30) {
        this._tap = null;
        this._toggleZoom(rx);
      } else {
        this._tap = { t: now, x: ev.clientX };
        if (this._win) this._showTip(this._idxAt(rx));
      }
    });

    hit.addEventListener("pointerleave", () => { if (!down) this._hideTip(); });
    hit.addEventListener("pointercancel", () => { down = null; this._drag = false; this._hideTip(); });
  }
}

class DeyePowerChartCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._update();
  }

  set hass(h) {
    this._hass = h;
    this._update();
  }

  _update() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      const ent = (name) => ({ name, selector: { entity: { domain: "sensor" } } });
      this._form = document.createElement("ha-form");
      this._form.schema = [
        ent("pv_power"), ent("grid_power"), ent("load_power"), ent("battery_soc"),
        { name: "title", selector: { text: {} } },
        { name: "name_pv", selector: { text: {} } }, { name: "name_grid", selector: { text: {} } },
        { name: "name_load", selector: { text: {} } }, { name: "name_soc", selector: { text: {} } },
      ];
      this._form.computeLabel = (s) => {
        const i = ["uk", "ru", "en"].indexOf(((this._hass.locale && this._hass.locale.language) || this._hass.language || "en").slice(0, 2));
        const lang = ["uk", "ru", "en"][i < 0 ? 2 : i];
        if (CHART_LABELS[s.name]) return CHART_LABELS[s.name][i < 0 ? 2 : i];
        return (LABELS[lang] || LABELS.en)[s.name] || s.name;
      };
      this._form.addEventListener("value-changed", (ev) => {
        const config = { ...ev.detail.value };
        this._config = config;
        this.dispatchEvent(new CustomEvent("config-changed", {
          detail: { config }, bubbles: true, composed: true,
        }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.data = this._config;
  }
}

customElements.define("deye-power-chart-card", DeyePowerChartCard);
customElements.define("deye-power-chart-card-editor", DeyePowerChartCardEditor);
window.customCards.push({
  type: "deye-power-chart-card",
  name: "Deye: профіль потужності (Deye Power Chart)",
  description: "Графік потужності за добу: вироблення, мережа, споживання, SOC",
  preview: true,
});
