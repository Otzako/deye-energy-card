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
  battery_capacity: ["Ємність", "Ёмкость", "Capacity"],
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
          <div class="ts"><span${attr("number", `program_${i}_power`)}>${e(num("number", `program_${i}_power`, 0))}</span> · <span${attr("number", `program_${i}_voltage`)}>${e(num("number", `program_${i}_voltage`, 0))}</span></div></div>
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
      parts.push(`<div class="tile${accent ? " mode" : ""}${isOpen ? " open" : ""}"${tileStyle}${tileEntity}>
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
