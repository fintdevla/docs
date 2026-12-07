export const CalculadoraEntradas = () => {
  const IVA = 0.21;
  const DEBITOS_CREDITOS = 0.006;
  const VERDE = "#0D9373";

  const plazos = ["Al instante", "A 10 días", "A 18 días", "A 35 días"];
  const regiones = {
    bsas: { label: "Buenos Aires, Chubut o Entre Ríos", tasas: [6.6, 4.61, 3.56, 1.56] },
    caba: { label: "CABA u otra provincia", tasas: [6.29, 4.39, 3.39, 1.49] },
    otro: { label: "Otro procesador", tasas: null },
  };
  const recuperos = { juridica: 0.33, pyme: 1, exenta: 0, humana: 0 };

  const [modo, setModo] = useState("objetivo");
  const [precio, setPrecio] = useState("1000");
  const [objetivo, setObjetivo] = useState("1000");
  const [cantidad, setCantidad] = useState("500");
  const [comisionFint, setComisionFint] = useState("5");
  const [quienPaga, setQuienPaga] = useState("incluido");
  const [region, setRegion] = useState("bsas");
  const [plazo, setPlazo] = useState("3");
  const [otroPct, setOtroPct] = useState("2");
  const [tipoOrg, setTipoOrg] = useState("juridica");
  const [iibb, setIibb] = useState("2");

  const num = (v) => {
    const n = parseFloat(String(v).replace(/\./g, "").replace(",", "."));
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };
  const pct = (v) => {
    const n = parseFloat(String(v).replace(",", "."));
    return Number.isFinite(n) && n >= 0 ? n / 100 : 0;
  };
  const pesos = (n, decimales = true) => {
    const r = decimales ? Math.round(n * 100) / 100 : Math.round(n);
    const d = r % 1 === 0 ? 0 : 2;
    return "$" + r.toLocaleString("es-AR", { minimumFractionDigits: d, maximumFractionDigits: d });
  };
  const porcentaje = (n, fijo = false) =>
    n.toLocaleString("es-AR", { minimumFractionDigits: fijo ? 2 : 0, maximumFractionDigits: 2 }) + "%";

  const reg = regiones[region];
  const iPlazo = Number(plazo);
  const tasaMp = reg.tasas ? (reg.tasas[iPlazo] / 100) * (1 + IVA) : pct(otroPct);
  const f = pct(comisionFint);
  const tasaIibb = pct(iibb);
  const tasaDc = tipoOrg === "humana" ? 0 : DEBITOS_CREDITOS;

  const cuenta = (p) => {
    const paga = quienPaga === "discriminado" ? p * (1 + f) : p;
    const fint = p * f;
    const mp = paga * tasaMp;
    const dc = paga * tasaDc;
    const ii = paga * tasaIibb;
    const acreditado = paga - fint - mp - dc - ii;
    const recuperable = ii + dc * recuperos[tipoOrg];
    return { paga, fint, mp, dc, ii, acreditado, recuperable };
  };

  const unidad = cuenta(1);
  const porPeso = unidad.acreditado;
  const costoTotal = unidad.paga > 0 ? 1 - unidad.acreditado / unidad.paga : 0;
  const recargo = porPeso > 0 ? 1 / porPeso - 1 : 0;
  const p = modo === "precio" ? num(precio) : porPeso > 0 ? Math.ceil(num(objetivo) / porPeso) : 0;
  const c = cuenta(p);
  const q = Math.floor(num(cantidad));

  const css = `
    .fc { --fc-border:#e4e4e7; --fc-bg:#fff; --fc-text:#18181b; --fc-muted:#71717a; --fc-soft:#f4f4f5; --fc-panel:#fafafa; --fc-line:#e4e4e7; --fc-accent:#0D9373; }
    .dark .fc { --fc-border:#3f3f46; --fc-bg:#18181b; --fc-text:#f4f4f5; --fc-muted:#a1a1aa; --fc-soft:#27272a; --fc-panel:#111113; --fc-line:#27272a; --fc-accent:#07C983; }
    .fc { border:1px solid var(--fc-border); border-radius:16px; overflow:hidden; color:var(--fc-text); }
    .fc-body { padding:20px; }
    .fc-tabs { display:flex; background:var(--fc-soft); border-radius:10px; padding:4px; }
    .fc-tab { flex:1; border:0; background:transparent; border-radius:7px; padding:7px 12px; font-size:14px; font-weight:500; color:var(--fc-muted); cursor:pointer; }
    .fc-tab[data-on="1"] { background:var(--fc-bg); color:var(--fc-text); box-shadow:0 1px 3px rgba(0,0,0,.12); }
    .fc-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px 12px; margin-top:20px; }
    @media (max-width:640px) { .fc-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    .fc-label { display:block; font-size:12px; font-weight:500; color:var(--fc-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-bottom:6px; }
    .fc-box { display:flex; align-items:center; height:40px; border:1px solid var(--fc-border); border-radius:8px; background:var(--fc-bg); }
    .fc-box:focus-within { border-color:var(--fc-accent); }
    .fc-box input, .fc-box select { flex:1; min-width:0; height:100%; border:0; outline:none; background:transparent; color:var(--fc-text); font-size:14px; padding:0 12px; }
    .fc-box select option { background:var(--fc-bg); color:var(--fc-text); }
    .fc-pre { padding-left:12px; color:var(--fc-muted); font-size:14px; }
    .fc-box .fc-pre + input { padding-left:4px; }
    .fc-suf { padding-right:12px; color:var(--fc-muted); font-size:14px; }
    .fc-panel { background:var(--fc-panel); border-top:1px solid var(--fc-border); padding:20px; }
    .fc-stats { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
    .fc-big { margin-top:4px; font-size:26px; font-weight:600; font-variant-numeric:tabular-nums; line-height:1.2; }
    .fc-bar { display:flex; height:10px; border-radius:999px; overflow:hidden; margin-top:18px; }
    .fc-legend { display:flex; flex-wrap:wrap; gap:4px 16px; margin-top:8px; font-size:12px; color:var(--fc-muted); }
    .fc-legend span { display:inline-flex; align-items:center; gap:6px; }
    .fc-dot { width:8px; height:8px; border-radius:999px; display:inline-block; }
    .fc-rows { margin-top:14px; font-size:14px; }
    .fc-row { display:flex; justify-content:space-between; gap:16px; padding:6px 0; border-bottom:1px solid var(--fc-line); color:var(--fc-muted); }
    .fc-row:last-child { border-bottom:0; font-weight:600; color:var(--fc-text); }
    .fc-amt { white-space:nowrap; font-variant-numeric:tabular-nums; }
    .fc-ref { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:16px; padding:12px 14px; border:1px solid var(--fc-border); border-radius:10px; background:var(--fc-bg); }
    .fc-ref b { display:block; margin-top:2px; font-size:18px; font-weight:600; font-variant-numeric:tabular-nums; }
    .fc-ref small { display:block; margin-top:2px; font-size:12px; color:var(--fc-muted); line-height:1.35; }
    .fc-note { margin:8px 0 0; font-size:12px; color:var(--fc-muted); }
  `;

  const campo = (titulo, control) => (
    <label style={{ display: "block", minWidth: 0 }}>
      <span className="fc-label">{titulo}</span>
      {control}
    </label>
  );
  const numero = (valor, onChange, { prefijo, sufijo } = {}) => (
    <div className="fc-box">
      {prefijo && <span className="fc-pre">{prefijo}</span>}
      <input inputMode="decimal" value={valor} onChange={(e) => onChange(e.target.value)} />
      {sufijo && <span className="fc-suf">{sufijo}</span>}
    </div>
  );
  const selector = (valor, onChange, opciones) => (
    <div className="fc-box">
      <select value={valor} onChange={(e) => onChange(e.target.value)}>
        {opciones.map(([v, t]) => (
          <option key={v} value={v}>
            {t}
          </option>
        ))}
      </select>
    </div>
  );

  const filas = [
    ["El comprador paga", c.paga],
    [`Comisión de Fint (${porcentaje(f * 100)})`, -c.fint],
    [
      reg.tasas ? `Mercado Pago (${porcentaje(reg.tasas[iPlazo], true)} + IVA)` : `Procesador de pago (${porcentaje(tasaMp * 100)})`,
      -c.mp,
    ],
  ];
  if (tasaDc > 0) filas.push(["Impuesto a los débitos y créditos (0,6%)", -c.dc]);
  if (tasaIibb > 0) filas.push([`Retención de Ingresos Brutos (${porcentaje(tasaIibb * 100)})`, -c.ii]);

  const segmentos = [
    { nombre: "Te acreditan", valor: c.acreditado, color: VERDE },
    { nombre: "Fint", valor: c.fint, color: "#6366f1" },
    { nombre: "Procesador", valor: c.mp, color: "#0ea5e9" },
    { nombre: "Impuestos", valor: c.dc + c.ii, color: "#f59e0b" },
  ].filter((s) => s.valor > 0);

  return (
    <div className="not-prose fc" style={{ margin: "24px 0" }}>
      <style>{css}</style>
      <div className="fc-body">
        <div className="fc-tabs">
          <button type="button" className="fc-tab" data-on={modo === "objetivo" ? "1" : "0"} onClick={() => setModo("objetivo")}>
            Sé cuánto quiero recibir
          </button>
          <button type="button" className="fc-tab" data-on={modo === "precio" ? "1" : "0"} onClick={() => setModo("precio")}>
            Ya tengo el precio
          </button>
        </div>

        <div className="fc-grid">
          {modo === "objetivo"
            ? campo("Quiero recibir por entrada", numero(objetivo, setObjetivo, { prefijo: "$" }))
            : campo("Precio de la entrada", numero(precio, setPrecio, { prefijo: "$" }))}
          {campo("Entradas a vender", numero(cantidad, setCantidad))}
          {campo("Comisión de Fint", numero(comisionFint, setComisionFint, { sufijo: "%" }))}

          {campo(
            "La comisión la paga",
            selector(quienPaga, setQuienPaga, [
              ["incluido", "Yo (incluida)"],
              ["discriminado", "El comprador"],
            ])
          )}
          {campo(
            "Organización",
            selector(tipoOrg, setTipoOrg, [
              ["juridica", "Persona jurídica"],
              ["exenta", "Jurídica exenta"],
              ["pyme", "Micro o pyme"],
              ["humana", "Persona humana"],
            ])
          )}
          {campo("Retención de IIBB", numero(iibb, setIibb, { sufijo: "%" }))}

          <div style={{ gridColumn: "span 2" }}>
            {campo("Cuenta de Mercado Pago en", selector(region, setRegion, Object.entries(regiones).map(([k, r]) => [k, r.label])))}
          </div>
          {reg.tasas
            ? campo(
                "Plazo de acreditación",
                selector(plazo, setPlazo, plazos.map((pl, i) => [String(i), `${pl} · ${porcentaje(reg.tasas[i], true)}`]))
              )
            : campo("Comisión con IVA", numero(otroPct, setOtroPct, { sufijo: "%" }))}
        </div>
      </div>

      <div className="fc-panel">
        <div className="fc-stats">
          <div>
            <span className="fc-label">{modo === "precio" ? "Te acreditan por entrada" : "Poné la entrada a"}</span>
            <div className="fc-big">{modo === "precio" ? pesos(c.acreditado) : pesos(p, false)}</div>
          </div>
          <div>
            <span className="fc-label">Total por {q.toLocaleString("es-AR")} entradas</span>
            <div className="fc-big" style={{ color: "var(--fc-accent)" }}>
              {pesos(c.acreditado * q, false)}
            </div>
          </div>
        </div>

        <div className="fc-ref">
          <div>
            <span className="fc-label">Costos totales</span>
            <b>{porcentaje(costoTotal * 100, true)}</b>
            <small>de lo que paga el comprador</small>
          </div>
          <div>
            <span className="fc-label">Recargo para cubrirlos</span>
            <b>{porcentaje(recargo * 100, true)}</b>
            <small>sumalo a lo que querés recibir</small>
          </div>
        </div>

        {c.paga > 0 && (
          <div>
            <div className="fc-bar">
              {segmentos.map((s) => (
                <div key={s.nombre} style={{ width: `${(s.valor / c.paga) * 100}%`, backgroundColor: s.color }} />
              ))}
            </div>
            <div className="fc-legend">
              {segmentos.map((s) => (
                <span key={s.nombre}>
                  <i className="fc-dot" style={{ backgroundColor: s.color }} />
                  {s.nombre} {porcentaje((s.valor / c.paga) * 100)}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="fc-rows">
          {filas.map(([nombre, valor]) => (
            <div key={nombre} className="fc-row">
              <span>{nombre}</span>
              <span className="fc-amt">{valor < 0 ? "−" + pesos(-valor) : pesos(valor)}</span>
            </div>
          ))}
          <div className="fc-row">
            <span>Te acreditan</span>
            <span className="fc-amt">{pesos(c.acreditado)}</span>
          </div>
        </div>

        {c.recuperable > 0 && (
          <p className="fc-note">
            De los impuestos, recuperás después {pesos(c.recuperable)} por entrada ({pesos(c.recuperable * q, false)} en total) en tus declaraciones juradas.
          </p>
        )}
      </div>
    </div>
  );
};
