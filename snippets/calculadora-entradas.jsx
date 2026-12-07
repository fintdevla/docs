export const CalculadoraEntradas = () => {
  const plazos = [
    { label: "Al instante", pct: 6.6 },
    { label: "10 días", pct: 4.61 },
    { label: "18 días", pct: 3.56 },
    { label: "35 días", pct: 1.56 },
  ];

  const [precio, setPrecio] = useState(1000);
  const [cantidad, setCantidad] = useState(500);
  const [comisionFint, setComisionFint] = useState(5);
  const [modo, setModo] = useState("incluido");
  const [plazo, setPlazo] = useState(3);
  const [conImpuestos, setConImpuestos] = useState(true);

  const IVA = 0.21;
  const DEBITOS_CREDITOS = 0.006;
  const IIBB = 0.02;

  const num = (v) => {
    const n = parseFloat(String(v).replace(",", "."));
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };
  const pesos = (n, decimales = true) => {
    const r = decimales ? Math.round(n * 100) / 100 : Math.round(n);
    const d = r % 1 === 0 ? 0 : 2;
    return "$" + r.toLocaleString("es-AR", { minimumFractionDigits: d, maximumFractionDigits: d });
  };

  const p = num(precio);
  const fint = (p * num(comisionFint)) / 100;
  const pagaComprador = modo === "discriminado" ? p + fint : p;
  const mp = pagaComprador * (plazos[plazo].pct / 100) * (1 + IVA);
  const impDC = conImpuestos ? pagaComprador * DEBITOS_CREDITOS : 0;
  const iibb = conImpuestos ? pagaComprador * IIBB : 0;
  const neto = pagaComprador - fint - mp - impDC - iibb;
  const q = Math.floor(num(cantidad));

  const input =
    "mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
  const label = "text-xs font-medium text-zinc-500 dark:text-zinc-400";
  const VERDE = "#0D9373";
  const chip = (activo) =>
    "rounded-lg border px-3 py-1.5 text-sm transition-colors " +
    (activo ? "font-medium" : "border-zinc-200 text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300");
  const chipStyle = (activo) => (activo ? { backgroundColor: VERDE, borderColor: VERDE, color: "#fff" } : undefined);

  const filas = [
    ["El comprador paga", pagaComprador, false],
    [`Comisión de Fint (${num(comisionFint)}%)`, -fint, false],
    [`Mercado Pago, ${plazos[plazo].label.toLowerCase()} (${plazos[plazo].pct.toLocaleString("es-AR")}% + IVA)`, -mp, false],
  ];
  if (conImpuestos) {
    filas.push(["Impuesto a los débitos y créditos (0,6%)", -impDC, false]);
    filas.push(["Retención de Ingresos Brutos (2%)", -iibb, false]);
  }

  return (
    <div className="not-prose my-6 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="block">
          <span className={label}>Precio de la entrada ($)</span>
          <input className={input} inputMode="decimal" value={precio} onChange={(e) => setPrecio(e.target.value)} />
        </label>
        <label className="block">
          <span className={label}>Entradas a vender</span>
          <input className={input} inputMode="numeric" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
        </label>
        <label className="block">
          <span className={label}>Comisión de Fint (%)</span>
          <input className={input} inputMode="decimal" value={comisionFint} onChange={(e) => setComisionFint(e.target.value)} />
        </label>
      </div>

      <div className="mt-5">
        <span className={label}>¿Quién paga la comisión de Fint?</span>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={chip(modo === "incluido")} style={chipStyle(modo === "incluido")} onClick={() => setModo("incluido")}>
            Yo (Incluido en la entrada)
          </button>
          <button type="button" className={chip(modo === "discriminado")} style={chipStyle(modo === "discriminado")} onClick={() => setModo("discriminado")}>
            El comprador (Discriminado)
          </button>
        </div>
      </div>

      <div className="mt-5">
        <span className={label}>¿Cuándo querés tener el dinero de Mercado Pago?</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {plazos.map((pl, i) => (
            <button key={pl.label} type="button" className={chip(plazo === i)} style={chipStyle(plazo === i)} onClick={() => setPlazo(i)}>
              {pl.label}
            </button>
          ))}
        </div>
      </div>

      <label className="mt-5 flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
        <input type="checkbox" style={{ accentColor: VERDE }} checked={conImpuestos} onChange={(e) => setConImpuestos(e.target.checked)} />
        Mi organización paga Ingresos Brutos y el impuesto a los débitos y créditos
      </label>

      <div className="mt-6 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900">
        <div className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Por entrada</div>
        <div className="mt-2 divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
          {filas.map(([nombre, valor]) => (
            <div key={nombre} className="flex justify-between gap-4 py-1.5 text-zinc-700 dark:text-zinc-300">
              <span>{nombre}</span>
              <span className="shrink-0 whitespace-nowrap tabular-nums">{valor < 0 ? "−" + pesos(-valor) : pesos(valor)}</span>
            </div>
          ))}
          <div className="flex justify-between gap-4 pt-2 font-semibold text-zinc-900 dark:text-zinc-100">
            <span>Te queda</span>
            <span className="tabular-nums">{pesos(neto)}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 rounded-xl border p-4" style={{ borderColor: "rgba(13,147,115,0.35)", backgroundColor: "rgba(13,147,115,0.07)" }}>
        <span className="text-sm text-zinc-700 dark:text-zinc-300">
          Si vendés las {q.toLocaleString("es-AR")} entradas, te quedan
        </span>
        <span className="text-2xl font-semibold tabular-nums text-primary dark:text-primary-light">{pesos(neto * q, false)}</span>
      </div>

      <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
        Es una estimación. Los porcentajes de Mercado Pago son los de Buenos Aires, Chubut y Entre Ríos, y los impuestos dependen de tu situación ante ARCA.
      </p>
    </div>
  );
};
