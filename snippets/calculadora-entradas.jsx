export const CalculadoraEntradas = () => {
  const IVA = 0.21;
  const DEBITOS_CREDITOS = 0.006;
  const VERDE = "#0D9373";

  const plazos = ["Al instante", "10 días", "18 días", "35 días"];
  const regiones = [
    { id: "bsas", label: "Buenos Aires, Chubut y Entre Ríos", tasas: [6.6, 4.61, 3.56, 1.56] },
    { id: "caba", label: "CABA y otras provincias", tasas: [6.29, 4.39, 3.39, 1.49] },
    { id: "otro", label: "Otro procesador", tasas: null },
  ];
  const recuperos = [
    { id: "general", label: "33% (general)", pct: 0.33 },
    { id: "pyme", label: "100% (micro o pequeña empresa)", pct: 1 },
    { id: "exenta", label: "Nada (exenta de Ganancias)", pct: 0 },
  ];

  const [modo, setModo] = useState("precio");
  const [precio, setPrecio] = useState("1000");
  const [objetivo, setObjetivo] = useState("950");
  const [cantidad, setCantidad] = useState("500");
  const [comisionFint, setComisionFint] = useState("5");
  const [quienPaga, setQuienPaga] = useState("incluido");
  const [region, setRegion] = useState("bsas");
  const [plazo, setPlazo] = useState(3);
  const [otroPct, setOtroPct] = useState("2");
  const [tipoOrg, setTipoOrg] = useState("juridica");
  const [iibb, setIibb] = useState("2");
  const [iibbRecupera, setIibbRecupera] = useState(true);
  const [recupero, setRecupero] = useState("general");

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
  const porcentaje = (n) => n.toLocaleString("es-AR", { maximumFractionDigits: 2 }) + "%";
  const tasa = (n) => n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%";

  const reg = regiones.find((r) => r.id === region);
  const tasaMp = reg.tasas ? (reg.tasas[plazo] / 100) * (1 + IVA) : pct(otroPct);
  const f = pct(comisionFint);
  const tasaIibb = pct(iibb);
  const tasaDc = tipoOrg === "juridica" ? DEBITOS_CREDITOS : 0;
  const pctRecupero = recuperos.find((r) => r.id === recupero).pct;

  const cuenta = (p) => {
    const paga = quienPaga === "discriminado" ? p * (1 + f) : p;
    const fint = p * f;
    const mp = paga * tasaMp;
    const dc = paga * tasaDc;
    const ii = paga * tasaIibb;
    const acreditado = paga - fint - mp - dc - ii;
    const recuperable = (iibbRecupera ? ii : 0) + dc * pctRecupero;
    return { paga, fint, mp, dc, ii, acreditado, recuperable };
  };

  const porPeso = cuenta(1).acreditado;
  const p = modo === "precio" ? num(precio) : porPeso > 0 ? Math.ceil(num(objetivo) / porPeso) : 0;
  const c = cuenta(p);
  const q = Math.floor(num(cantidad));

  const input =
    "mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
  const label = "block text-xs font-medium leading-snug text-zinc-500 dark:text-zinc-400";
  const seccion = "text-sm font-semibold text-zinc-900 dark:text-zinc-100";
  const chip = (activo) =>
    "rounded-lg border px-3 py-1.5 text-sm transition-colors " +
    (activo ? "font-medium" : "border-zinc-200 text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300");
  const chipStyle = (activo) => (activo ? { backgroundColor: VERDE, borderColor: VERDE, color: "#fff" } : undefined);
  const Chips = ({ opciones, valor, onChange }) => (
    <div className="mt-2 flex flex-wrap gap-2">
      {opciones.map((o) => (
        <button key={o.id} type="button" className={chip(valor === o.id)} style={chipStyle(valor === o.id)} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );

  const filas = [
    ["El comprador paga", c.paga],
    [`Comisión de Fint (${porcentaje(f * 100)})`, -c.fint],
    [
      reg.tasas
        ? `Mercado Pago, ${plazos[plazo].toLowerCase()} (${tasa(reg.tasas[plazo])} + IVA)`
        : `Procesador de pago (${porcentaje(tasaMp * 100)})`,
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
    <div className="not-prose my-6 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
      <Chips
        opciones={[
          { id: "precio", label: "Tengo el precio" },
          { id: "objetivo", label: "Sé cuánto quiero recibir" },
        ]}
        valor={modo}
        onChange={setModo}
      />

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {modo === "precio" ? (
          <label className="block">
            <span className={label}>Precio de la entrada ($)</span>
            <input className={input} inputMode="decimal" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          </label>
        ) : (
          <label className="block">
            <span className={label}>Quiero recibir por entrada ($)</span>
            <input className={input} inputMode="decimal" value={objetivo} onChange={(e) => setObjetivo(e.target.value)} />
          </label>
        )}
        <label className="block">
          <span className={label}>Entradas a vender</span>
          <input className={input} inputMode="numeric" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
        </label>
        <label className="block">
          <span className={label}>Comisión de Fint (%)</span>
          <input className={input} inputMode="decimal" value={comisionFint} onChange={(e) => setComisionFint(e.target.value)} />
        </label>
      </div>

      <div className="mt-4">
        <span className={label}>¿Quién paga la comisión de Fint?</span>
        <Chips
          opciones={[
            { id: "incluido", label: "Yo (Incluido en la entrada)" },
            { id: "discriminado", label: "El comprador (Discriminado)" },
          ]}
          valor={quienPaga}
          onChange={setQuienPaga}
        />
      </div>

      <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
        <div className={seccion}>Procesador de pago</div>
        <div className="mt-3">
          <span className={label}>¿Dónde está tu cuenta de Mercado Pago?</span>
          <Chips opciones={regiones} valor={region} onChange={setRegion} />
        </div>
        {reg.tasas ? (
          <div className="mt-4">
            <span className={label}>¿Cuándo querés tener el dinero disponible?</span>
            <Chips
              opciones={plazos.map((pl, i) => ({ id: i, label: `${pl} · ${tasa(reg.tasas[i])}` }))}
              valor={plazo}
              onChange={setPlazo}
            />
          </div>
        ) : (
          <label className="mt-4 block sm:w-1/2">
            <span className={label}>Comisión con IVA incluido (%)</span>
            <input className={input} inputMode="decimal" value={otroPct} onChange={(e) => setOtroPct(e.target.value)} />
          </label>
        )}
      </div>

      <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
        <div className={seccion}>Impuestos</div>
        <div className="mt-3">
          <span className={label}>¿Qué tipo de organización es?</span>
          <Chips
            opciones={[
              { id: "juridica", label: "Persona jurídica (asociación, SRL, SA…)" },
              { id: "humana", label: "Persona humana o monotributista" },
            ]}
            valor={tipoOrg}
            onChange={setTipoOrg}
          />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={label}>Retención de Ingresos Brutos según tu padrón (%)</span>
            <input className={input} inputMode="decimal" value={iibb} onChange={(e) => setIibb(e.target.value)} />
            <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">Va de 0,01% a 5%. Poné 0 si no te retienen.</span>
          </label>
          {tipoOrg === "juridica" && (
            <label className="block">
              <span className={label}>Del impuesto a los débitos y créditos computás</span>
              <select className={input} value={recupero} onChange={(e) => setRecupero(e.target.value)}>
                {recuperos.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input type="checkbox" style={{ accentColor: VERDE }} checked={iibbRecupera} onChange={(e) => setIibbRecupera(e.target.checked)} />
          Puedo descontar la retención de Ingresos Brutos en mi declaración jurada
        </label>
      </div>

      {modo === "objetivo" && (
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 rounded-xl border p-4" style={{ borderColor: "rgba(13,147,115,0.35)", backgroundColor: "rgba(13,147,115,0.07)" }}>
          <span className="text-sm text-zinc-700 dark:text-zinc-300">Para recibir {pesos(num(objetivo))}, poné la entrada a</span>
          <span className="text-2xl font-semibold tabular-nums text-primary dark:text-primary-light">{pesos(p, false)}</span>
        </div>
      )}

      <div className="mt-6 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900">
        <div className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Por entrada</div>

        {c.paga > 0 && (
          <div className="mt-3">
            <div className="flex h-3 w-full overflow-hidden rounded-full">
              {segmentos.map((s) => (
                <div key={s.nombre} style={{ width: `${(s.valor / c.paga) * 100}%`, backgroundColor: s.color }} />
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              {segmentos.map((s) => (
                <span key={s.nombre} className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                  {s.nombre} {porcentaje((s.valor / c.paga) * 100)}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-3 divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
          {filas.map(([nombre, valor]) => (
            <div key={nombre} className="flex justify-between gap-4 py-1.5 text-zinc-700 dark:text-zinc-300">
              <span>{nombre}</span>
              <span className="shrink-0 whitespace-nowrap tabular-nums">{valor < 0 ? "−" + pesos(-valor) : pesos(valor)}</span>
            </div>
          ))}
          <div className="flex justify-between gap-4 pt-2 font-semibold text-zinc-900 dark:text-zinc-100">
            <span>Te acreditan</span>
            <span className="shrink-0 whitespace-nowrap tabular-nums">{pesos(c.acreditado)}</span>
          </div>
          {c.recuperable > 0 && (
            <div className="flex justify-between gap-4 pt-2 text-zinc-600 dark:text-zinc-400">
              <span>Recuperás después en impuestos</span>
              <span className="shrink-0 whitespace-nowrap tabular-nums">+{pesos(c.recuperable)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 rounded-xl border p-4" style={{ borderColor: "rgba(13,147,115,0.35)", backgroundColor: "rgba(13,147,115,0.07)" }}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm text-zinc-700 dark:text-zinc-300">Si vendés las {q.toLocaleString("es-AR")} entradas, te acreditan</span>
          <span className="text-2xl font-semibold tabular-nums text-primary dark:text-primary-light">{pesos(c.acreditado * q, false)}</span>
        </div>
        {c.recuperable > 0 && (
          <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            Más {pesos(c.recuperable * q, false)} que podés usar a tu favor en tus declaraciones juradas.
          </div>
        )}
      </div>

      <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
        Es una estimación con tarifas de Mercado Pago para link de pago y checkout (vigentes desde marzo de 2026). Tu contador puede confirmar qué impuestos te alcanzan.
      </p>
    </div>
  );
};
