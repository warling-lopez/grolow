"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { PRODUCTS, type Product } from "./products";

/**
 * Contacto de pedidos. WhatsApp acepta enlaces `wa.me/<número>`; si se rellena
 * `phone` (formato internacional, solo dígitos, p. ej. "18095551234") se usa
 * ese. Mientras esté vacío se enlaza al nombre de usuario.
 */
const WHATSAPP = {
  username: "jeffersonrodriguez01",
  phone: "",
};

const STORE_NAME = "Jefferson";
const CART_KEY = "catalogo-jefferson:cart";

const CATEGORY_ICON: Record<string, string> = {
  Snacks: "🥨",
  Chocolates: "🍫",
  Galleta: "🍪",
  Desechables: "🥤",
  Menta: "🍬",
  Jugo: "🧃",
  Chicle: "🫧",
  Dulces: "🍭",
  Refresco: "🥤",
  Gomitas: "🐻",
  "Detergente y limpieza": "🧴",
  Juguetes: "🧸",
  Bizcocho: "🧁",
  "Salsas y aderezos": "🍅",
  Gelatinas: "🍮",
  Paletas: "🍭",
  General: "🛒",
  Hidratante: "⚡",
  Mani: "🥜",
  Agua: "💧",
  Bolones: "🍭",
  Café: "☕",
  Confle: "🥣",
  Lactosa: "🥛",
  Masitas: "🍪",
  Maltas: "🍺",
  Palomitas: "🍿",
  Aceite: "🫒",
  Azucar: "🧂",
  Compota: "🍎",
  Fosforo: "🔥",
  "Productos gastables": "✏️",
  Masmelo: "☁️",
  Masticable: "🍬",
  Embutido: "🥓",
};

const iconFor = (category: string) => CATEGORY_ICON[category] ?? "🛒";

const money = new Intl.NumberFormat("es-DO", {
  style: "currency",
  currency: "DOP",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const rd = (n: number) => money.format(n).replace("DOP", "RD$");

const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

type Line = { id: string; option: string | null; qty: number };
type Cart = Record<string, Line>;

const lineKey = (id: string, option: string | null) => `${id}|${option ?? ""}`;
const BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

/**
 * Carrito en un store de módulo persistido en `localStorage`: sobrevive a
 * recargas (quien arma un pedido grande lo hace en varias visitas) y se lee con
 * `useSyncExternalStore`, así el HTML del servidor sale con el carrito vacío y
 * el cliente lo rellena sin desajuste de hidratación.
 */
const EMPTY_CART: Cart = {};
const cartListeners = new Set<() => void>();
let currentCart: Cart | null = null;

function loadCart(): Cart {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return EMPTY_CART;
    const parsed = JSON.parse(raw) as Cart;
    // Descarta líneas de productos que ya no existen en el catálogo.
    return Object.fromEntries(
      Object.entries(parsed).filter(([, l]) => l && BY_ID.has(l.id) && l.qty > 0),
    );
  } catch {
    return EMPTY_CART;
  }
}

function getCart(): Cart {
  if (currentCart === null) currentCart = loadCart();
  return currentCart;
}

function updateCart(update: (c: Cart) => Cart) {
  currentCart = update(getCart());
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(currentCart));
  } catch {
    /* sin almacenamiento (modo privado): el carrito vive en memoria */
  }
  cartListeners.forEach((l) => l());
}

function subscribeCart(listener: () => void) {
  cartListeners.add(listener);
  // Otra pestaña con el mismo catálogo modificó el pedido.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== CART_KEY) return;
    currentCart = loadCart();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    cartListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function unitPrice(p: Product, qty: number) {
  return p.wholesale && qty >= p.wholesale.from ? p.wholesale.price : p.price;
}

const productLabel = (p: Product) => (p.pack ? `${p.name} (${p.pack})` : p.name);

function whatsappUrl(text: string) {
  const target = WHATSAPP.phone || WHATSAPP.username;
  return `https://wa.me/${target}?text=${encodeURIComponent(text)}`;
}

const CATEGORIES = (() => {
  const counts = new Map<string, number>();
  for (const p of PRODUCTS) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
})();

const CATEGORY_RANK = new Map(CATEGORIES.map(([c], i) => [c, i]));

type Sort = "relevance" | "price-asc" | "price-desc" | "name";

export default function CatalogoJefferson() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("relevance");
  const cart = useSyncExternalStore(subscribeCart, getCart, () => EMPTY_CART);
  const [cartOpen, setCartOpen] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [customer, setCustomer] = useState("");
  const [note, setNote] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // Lenis secuestra la rueda del ratón: se pausa mientras hay un panel abierto
  // para que el panel haga scroll y la página de fondo no.
  const overlay = cartOpen || detail !== null;
  useEffect(() => {
    if (!overlay) return;
    window.lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setDetail(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [overlay]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const visible = useMemo(() => {
    const q = fold(query.trim());
    const list = PRODUCTS.filter(
      (p) =>
        (category === null || p.category === category) &&
        (q === "" || fold(`${p.name} ${p.pack ?? ""} ${p.category}`).includes(q)),
    );
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name, "es"));
    return [...list].sort(
      (a, b) => CATEGORY_RANK.get(a.category)! - CATEGORY_RANK.get(b.category)!,
    );
  }, [query, category, sort]);

  const lines = useMemo(
    () =>
      Object.entries(cart)
        .map(([key, l]) => ({ key, ...l, product: BY_ID.get(l.id)! }))
        .filter((l) => l.product),
    [cart],
  );
  const itemCount = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + l.qty * unitPrice(l.product, l.qty), 0);

  const qtyInCart = (id: string) =>
    lines.filter((l) => l.id === id).reduce((n, l) => n + l.qty, 0);

  // Al cambiar de categoría desde abajo, vuelve al inicio del listado.
  function pickCategory(c: string | null) {
    setCategory(c);
    const main = document.getElementById("productos");
    const sticky = document.querySelector<HTMLElement>(".cj-sticky");
    if (!main) return;
    const top = main.getBoundingClientRect().top + window.scrollY - (sticky?.offsetHeight ?? 0) - 8;
    if (window.scrollY > top) {
      if (window.lenis) window.lenis.scrollTo(top, { immediate: true });
      else window.scrollTo({ top });
    }
  }

  function add(p: Product, option: string | null, qty = 1) {
    const key = lineKey(p.id, option);
    updateCart((c) => ({ ...c, [key]: { id: p.id, option, qty: (c[key]?.qty ?? 0) + qty } }));
    setToast(`Agregado: ${p.name}`);
  }

  function setQty(key: string, qty: number) {
    updateCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[key];
      else next[key] = { ...next[key], qty };
      return next;
    });
  }

  const orderText = useMemo(() => {
    const rows = lines.map((l) => {
      const unit = unitPrice(l.product, l.qty);
      const opt = l.option ? ` — ${l.option}` : "";
      return `• ${l.qty} × ${productLabel(l.product)}${opt}\n   ${rd(unit)} c/u = ${rd(unit * l.qty)}`;
    });
    const parts = [
      `Hola ${STORE_NAME}, quiero hacer este pedido:`,
      "",
      ...rows,
      "",
      `*Total: ${rd(total)}* (${itemCount} ${itemCount === 1 ? "bulto" : "bultos"})`,
    ];
    const extra = [
      customer.trim() && `Nombre: ${customer.trim()}`,
      note.trim() && `Nota: ${note.trim()}`,
    ].filter(Boolean) as string[];
    if (extra.length) parts.push("", ...extra);
    return parts.join("\n");
  }, [lines, total, itemCount, customer, note]);

  return (
    <div className="cj">
      <style>{STYLES}</style>

      <div className="cj-sticky">
      <header className="cj-top">
        <div className="cj-wrap cj-top-in">
          <a href="#inicio" className="cj-logo" aria-label={`${STORE_NAME} mayorista, inicio`}>
            <span className="cj-logo-mark" aria-hidden>
              J
            </span>
            <span className="cj-logo-text">
              <strong>{STORE_NAME}</strong>
              <small>Ventas al por mayor</small>
            </span>
          </a>

          <label className="cj-search">
            <span className="cj-sr">Buscar productos</span>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M10.5 3a7.5 7.5 0 0 1 5.96 12.06l4.24 4.24-1.42 1.42-4.24-4.24A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z" />
            </svg>
            <input
              type="search"
              placeholder="Buscar papitas, refrescos, galletas…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <button type="button" className="cj-cart-btn" onClick={() => setCartOpen(true)}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M7 4h-2V2H1v2h2.2l3.1 10.4A2 2 0 0 0 8.2 16H19v-2H8.2l-.6-2H18a2 2 0 0 0 1.9-1.4L22 5H7.4L7 4Zm1 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
            </svg>
            <span className="cj-cart-label">Pedido</span>
            {itemCount > 0 && <span className="cj-badge">{itemCount}</span>}
          </button>
        </div>
      </header>
      <nav className="cj-cats" aria-label="Categorías">
        <div className="cj-wrap cj-cats-in" data-lenis-prevent>
          <button
            type="button"
            className={category === null ? "on" : ""}
            onClick={() => pickCategory(null)}>
            🛒 Todo <em>{PRODUCTS.length}</em>
          </button>
          {CATEGORIES.map(([c, n]) => (
            <button
              key={c}
              type="button"
              className={category === c ? "on" : ""}
              onClick={() => pickCategory(category === c ? null : c)}>
              {iconFor(c)} {c} <em>{n}</em>
            </button>
          ))}
        </div>
      </nav>
      </div>

      <section className="cj-hero" id="inicio">
        <div className="cj-wrap">
        <div className="cj-hero-in">
          <div>
            <p className="cj-eyebrow">Catálogo mayorista</p>
            <h1>
              Surte tu colmado, <span>al por mayor</span>
            </h1>
            <p className="cj-lead">
              Snacks, refrescos, galletas, dulces y desechables por bulto. Arma tu
              pedido aquí y envíalo completo por WhatsApp.
            </p>
            <ul className="cj-steps">
              <li>
                <b>1</b> Elige productos y cantidades
              </li>
              <li>
                <b>2</b> Revisa tu pedido
              </li>
              <li>
                <b>3</b> Envíalo por WhatsApp
              </li>
            </ul>
          </div>
          <div className="cj-hero-card" aria-hidden>
            <div className="cj-hero-stat">
              <strong>{PRODUCTS.length}</strong>
              <span>productos</span>
            </div>
            <div className="cj-hero-stat">
              <strong>{CATEGORIES.length}</strong>
              <span>categorías</span>
            </div>
            <div className="cj-hero-emojis">🥤🍪🍫🥨🍭🧃</div>
          </div>
        </div>
        </div>
      </section>


      <main className="cj-wrap cj-main" id="productos">
        <div className="cj-bar">
          <p>
            {visible.length} {visible.length === 1 ? "producto" : "productos"}
            {category && (
              <>
                {" "}
                en <b>{category}</b>
              </>
            )}
            {query.trim() && (
              <>
                {" "}
                para «<b>{query.trim()}</b>»
              </>
            )}
          </p>
          <label>
            <span className="cj-sr">Ordenar</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="relevance">Por categoría</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="name">Nombre A–Z</option>
            </select>
          </label>
        </div>

        {visible.length === 0 ? (
          <div className="cj-empty">
            <p>No encontramos productos con esa búsqueda.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory(null);
              }}>
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <ul className="cj-grid">
            {visible.map((p) => (
              <li key={p.id}>
                <ProductCard
                  product={p}
                  inCart={qtyInCart(p.id)}
                  onAdd={add}
                  onOpen={() => setDetail(p)}
                />
              </li>
            ))}
          </ul>
        )}

        <p className="cj-credits">
          Demo con precios en pesos dominicanos (RD$). Imágenes referenciales de{" "}
          <a href="https://world.openfoodfacts.org" target="_blank" rel="noreferrer">
            Open Food Facts
          </a>{" "}
          y{" "}
          <a href="https://commons.wikimedia.org" target="_blank" rel="noreferrer">
            Wikimedia Commons
          </a>
          ; el producto real puede variar.
        </p>
      </main>

      {itemCount > 0 && !cartOpen && (
        <button type="button" className="cj-float" onClick={() => setCartOpen(true)}>
          <span>
            Ver pedido · {itemCount} {itemCount === 1 ? "bulto" : "bultos"}
          </span>
          <strong>{rd(total)}</strong>
        </button>
      )}

      {toast && (
        <div className="cj-toast" role="status">
          ✓ {toast}
        </div>
      )}

      {detail && (
        <ProductDetail
          product={detail}
          inCart={qtyInCart(detail.id)}
          onClose={() => setDetail(null)}
          onAdd={(p, o, q) => {
            add(p, o, q);
            setDetail(null);
          }}
        />
      )}

      <div
        className={`cj-scrim ${cartOpen ? "on" : ""}`}
        onClick={() => setCartOpen(false)}
        aria-hidden
      />
      <aside
        className={`cj-drawer ${cartOpen ? "on" : ""}`}
        aria-label="Tu pedido"
        aria-hidden={!cartOpen}
        inert={!cartOpen}>
        <div className="cj-drawer-head">
          <h2>Tu pedido</h2>
          <button type="button" className="cj-x" onClick={() => setCartOpen(false)} aria-label="Cerrar">
            ×
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="cj-drawer-empty">
            <p>🛒</p>
            <p>Tu pedido está vacío.</p>
            <button type="button" onClick={() => setCartOpen(false)}>
              Seguir comprando
            </button>
          </div>
        ) : (
          <>
            <ul className="cj-lines" data-lenis-prevent>
              {lines.map((l) => {
                const unit = unitPrice(l.product, l.qty);
                const wholesale = unit !== l.product.price;
                return (
                  <li key={l.key}>
                    <Thumb product={l.product} small />
                    <div className="cj-line-info">
                      <p className="cj-line-name">{productLabel(l.product)}</p>
                      {l.option && <p className="cj-line-opt">{l.option}</p>}
                      <p className="cj-line-price">
                        {rd(unit)} c/u{wholesale && <span className="cj-tag">por mayor</span>}
                      </p>
                      <div className="cj-line-row">
                        <Stepper
                          value={l.qty}
                          onChange={(q) => setQty(l.key, q)}
                          label={productLabel(l.product)}
                        />
                        <strong>{rd(unit * l.qty)}</strong>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cj-checkout">
              <details className="cj-extra" open={Boolean(customer || note)}>
                <summary>Agregar nombre o nota (opcional)</summary>
              <label>
                <span>Tu nombre o negocio</span>
                <input
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  placeholder="Ej.: Colmado La Esquina"
                  autoComplete="organization"
                />
              </label>
              <label>
                <span>Nota</span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="Dirección, horario de entrega, cambios de sabor…"
                />
              </label>
              </details>
              <div className="cj-total">
                <span>Total</span>
                <strong>{rd(total)}</strong>
              </div>
              <a
                className="cj-wa"
                href={whatsappUrl(orderText)}
                target="_blank"
                rel="noreferrer">
                <WhatsAppIcon />
                Enviar pedido por WhatsApp
              </a>
              <button type="button" className="cj-clear" onClick={() => updateCart(() => ({}))}>
                Vaciar pedido
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function Thumb({ product, small = false }: { product: Product; small?: boolean }) {
  const [failed, setFailed] = useState(false);
  const cls = small ? "cj-thumb cj-thumb-sm" : "cj-thumb";
  if (!product.image || failed) {
    return (
      <div className={`${cls} cj-thumb-fallback`} aria-hidden>
        <span>{iconFor(product.category)}</span>
      </div>
    );
  }
  return (
    <div className={cls}>
      {/* Imágenes externas de referencia: sin optimizador para no proxiarlas. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function ProductCard({
  product: p,
  inCart,
  onAdd,
  onOpen,
}: {
  product: Product;
  inCart: number;
  onAdd: (p: Product, option: string | null) => void;
  onOpen: () => void;
}) {
  const [option, setOption] = useState<string | null>(p.options?.[0] ?? null);
  return (
    <article className="cj-card">
      <button type="button" className="cj-card-media" onClick={onOpen} aria-label={`Ver ${p.name}`}>
        <Thumb product={p} />
        {p.offer && <span className="cj-ribbon">Oferta</span>}
        {inCart > 0 && <span className="cj-incart">{inCart} en pedido</span>}
      </button>
      <div className="cj-card-body">
        <p className="cj-card-cat">{p.category}</p>
        <h3>
          <button type="button" onClick={onOpen}>
            {p.name}
          </button>
        </h3>
        {p.pack && <p className="cj-pack">{p.pack}</p>}
        <div className="cj-price">
          <strong>{rd(p.price)}</strong>
          {p.wholesale && (
            <span className="cj-tag">
              {rd(p.wholesale.price)} desde {p.wholesale.from}
            </span>
          )}
        </div>
        {p.options && (
          <label className="cj-opt">
            <span className="cj-sr">Sabor o color</span>
            <select value={option ?? ""} onChange={(e) => setOption(e.target.value)}>
              {p.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        )}
        <button type="button" className="cj-add" onClick={() => onAdd(p, option)}>
          + Agregar
        </button>
      </div>
    </article>
  );
}

function ProductDetail({
  product: p,
  inCart,
  onClose,
  onAdd,
}: {
  product: Product;
  inCart: number;
  onClose: () => void;
  onAdd: (p: Product, option: string | null, qty: number) => void;
}) {
  const [option, setOption] = useState<string | null>(p.options?.[0] ?? null);
  const [qty, setQty] = useState(1);
  const unit = unitPrice(p, qty + inCart);
  return (
    <div className="cj-modal-wrap" onClick={onClose}>
      <div
        className="cj-modal"
        role="dialog"
        aria-modal="true"
        aria-label={p.name}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}>
        <button type="button" className="cj-x cj-modal-x" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
        <Thumb product={p} />
        <div className="cj-modal-body">
          <p className="cj-card-cat">{p.category}</p>
          <h2>{p.name}</h2>
          {p.pack && <p className="cj-pack">{p.pack}</p>}
          <div className="cj-price cj-price-lg">
            <strong>{rd(p.price)}</strong>
            {p.wholesale && (
              <span className="cj-tag">
                {rd(p.wholesale.price)} c/u desde {p.wholesale.from} bultos
              </span>
            )}
          </div>
          {p.description && <p className="cj-desc">{p.description}</p>}
          {p.options && (
            <div className="cj-chips" role="radiogroup" aria-label="Sabor o color">
              {p.options.map((o) => (
                <button
                  key={o}
                  type="button"
                  role="radio"
                  aria-checked={option === o}
                  className={option === o ? "on" : ""}
                  onClick={() => setOption(o)}>
                  {o}
                </button>
              ))}
            </div>
          )}
          <div className="cj-modal-row">
            <Stepper value={qty} onChange={(q) => setQty(Math.max(1, q))} label={p.name} />
            <button type="button" className="cj-add cj-add-lg" onClick={() => onAdd(p, option, qty)}>
              Agregar · {rd(unit * qty)}
            </button>
          </div>
          {inCart > 0 && <p className="cj-note">Ya tienes {inCart} en tu pedido.</p>}
        </div>
      </div>
    </div>
  );
}

function Stepper({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
}) {
  return (
    <div className="cj-step">
      <button type="button" onClick={() => onChange(value - 1)} aria-label={`Quitar uno de ${label}`}>
        −
      </button>
      <input
        inputMode="numeric"
        value={value}
        aria-label={`Cantidad de ${label}`}
        onChange={(e) => {
          const n = parseInt(e.target.value.replace(/\D/g, ""), 10);
          onChange(Number.isFinite(n) ? n : 0);
        }}
      />
      <button type="button" onClick={() => onChange(value + 1)} aria-label={`Agregar uno de ${label}`}>
        +
      </button>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.2-1.4A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.1.8.83-3-.2-.31a8.2 8.2 0 1 1 6.97 3.84Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.7c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

const STYLES = `
.cj{
  --ink:#1d1a16;
  --muted:#6b645b;
  --line:#ece3d6;
  --paper:#fffaf2;
  --card:#ffffff;
  --red:#d93a26;
  --red-dk:#b52a19;
  --yellow:#ffc531;
  --green:#1faa55;
  --green-dk:#168a44;
  --radius:16px;
  --shadow:0 10px 30px rgba(60,40,10,.08);
  font-family:var(--font-body),system-ui,sans-serif;
  color:var(--ink);
  background:var(--paper);
  min-height:100dvh;
  line-height:1.45;
}
.cj *{box-sizing:border-box}
.cj h1,.cj h2,.cj h3{font-family:var(--font-heading),system-ui,sans-serif;line-height:1.1;margin:0}
.cj :where(p){margin:0}
.cj :where(button){font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0}
.cj input,.cj select,.cj textarea{font:inherit;color:var(--ink)}
.cj a{color:inherit}
.cj-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.cj-wrap{max-width:1280px;margin:0 auto;padding:0 18px}

/* Barra superior */
.cj-sticky{position:sticky;top:0;z-index:40}
.cj-top{background:var(--red);color:#fff}
.cj-top-in{display:flex;align-items:center;gap:16px;height:68px}
.cj-logo{display:flex;align-items:center;gap:10px;text-decoration:none;flex:none}
.cj-logo-mark{width:40px;height:40px;border-radius:12px;background:var(--yellow);color:var(--red);display:grid;place-items:center;font-family:var(--font-heading),sans-serif;font-weight:800;font-size:1.4rem}
.cj-logo-text{display:flex;flex-direction:column;line-height:1.05}
.cj-logo-text strong{font-family:var(--font-heading),sans-serif;font-size:1.25rem;letter-spacing:.01em}
.cj-logo-text small{font-size:.72rem;opacity:.85;text-transform:uppercase;letter-spacing:.08em}
.cj-search{flex:1;display:flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:0 16px;height:44px;max-width:620px;margin:0 auto}
.cj-search svg{width:18px;height:18px;fill:var(--muted);flex:none}
.cj-search input{border:0;outline:0;flex:1;min-width:0;background:transparent;font-size:.95rem}
.cj-search:focus-within{box-shadow:0 0 0 3px var(--yellow)}
.cj-cart-btn{position:relative;display:flex;align-items:center;gap:8px;background:var(--yellow);color:var(--ink)!important;border-radius:999px;height:44px;padding:0 18px;font-weight:700;flex:none}
.cj-cart-btn svg{width:20px;height:20px;fill:currentColor}
.cj-badge{position:absolute;top:-6px;right:-6px;background:var(--ink);color:#fff;font-size:.72rem;min-width:22px;height:22px;border-radius:999px;display:grid;place-items:center;padding:0 6px;border:2px solid var(--red)}

/* Hero */
.cj-hero{padding:18px 0 4px}
.cj-hero-in{background:#fff;border-radius:24px;box-shadow:var(--shadow);display:grid;grid-template-columns:1.6fr 1fr;gap:28px;padding:34px 36px;align-items:center}
.cj-eyebrow{display:inline-block;background:#fff1cc;color:#8a5a00;font-weight:700;font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;padding:6px 12px;border-radius:999px;margin-bottom:14px}
.cj-hero h1{font-size:clamp(1.9rem,3.6vw,3rem);font-weight:800}
.cj-hero h1 span{color:var(--red)}
.cj-lead{margin-top:12px;color:var(--muted);font-size:1.05rem;max-width:52ch}
.cj-steps{list-style:none;display:flex;flex-wrap:wrap;gap:10px 18px;margin:20px 0 0;padding:0;font-size:.9rem;font-weight:600}
.cj-steps li{display:flex;align-items:center;gap:8px}
.cj-steps b{width:24px;height:24px;border-radius:999px;background:var(--ink);color:#fff;display:grid;place-items:center;font-size:.78rem}
.cj-hero-card{background:var(--yellow);border-radius:20px;padding:22px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cj-hero-stat{background:#fff;border-radius:14px;padding:14px 16px}
.cj-hero-stat strong{display:block;font-family:var(--font-heading),sans-serif;font-size:2rem;line-height:1}
.cj-hero-stat span{font-size:.82rem;color:var(--muted)}
.cj-hero-emojis{grid-column:1/-1;font-size:2rem;letter-spacing:.2em;text-align:center}

/* Categorías */
.cj-cats{background:rgba(255,250,242,.96);backdrop-filter:blur(8px);border-bottom:1px solid var(--line);box-shadow:0 6px 18px rgba(60,40,10,.06)}
.cj-cats-in{display:flex;gap:8px;overflow-x:auto;padding-top:12px;padding-bottom:12px;scrollbar-width:none}
.cj-cats-in::-webkit-scrollbar{display:none}
.cj-cats button{flex:none;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line)!important;background:#fff!important;border-radius:999px!important;padding:8px 14px!important;font-size:.88rem;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s}
.cj-cats button em{font-style:normal;color:var(--muted);font-weight:500;margin-left:2px;font-size:.8rem}
.cj-cats button:hover{border-color:var(--ink)!important}
.cj-cats button.on{background:var(--ink)!important;color:#fff;border-color:var(--ink)!important}
.cj-cats button.on em{color:#d9d2c6}

/* Listado */
.cj-main{padding-top:18px;padding-bottom:120px}
.cj-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;color:var(--muted);font-size:.92rem}
.cj-bar b{color:var(--ink)}
.cj-bar select{border:1px solid var(--line);border-radius:10px;padding:8px 10px;background:#fff}
.cj-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px}
.cj-card{background:var(--card);border-radius:var(--radius);border:1px solid var(--line);overflow:hidden;display:flex;flex-direction:column;height:100%;transition:box-shadow .2s,transform .2s}
.cj-card:hover{box-shadow:var(--shadow);transform:translateY(-2px)}
.cj-card-media{position:relative;display:block;width:100%}
.cj-thumb{aspect-ratio:1/1;background:#fff;display:grid;place-items:center;overflow:hidden;border-bottom:1px solid var(--line)}
.cj-thumb img{width:100%;height:100%;object-fit:contain;padding:12px}
.cj-thumb-fallback{background:linear-gradient(135deg,#fff3d6,#ffe1d9)}
.cj-thumb-fallback span{font-size:3.4rem}
.cj-thumb-sm{width:64px;height:64px;aspect-ratio:auto;border:1px solid var(--line);border-radius:12px;flex:none}
.cj-thumb-sm img{padding:4px}
.cj-thumb-sm.cj-thumb-fallback span{font-size:1.8rem}
.cj-ribbon{position:absolute;top:10px;left:10px;background:var(--red);color:#fff;font-size:.72rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;padding:4px 9px;border-radius:999px}
.cj-incart{position:absolute;bottom:10px;right:10px;background:var(--green);color:#fff;font-size:.72rem;font-weight:700;padding:4px 9px;border-radius:999px}
.cj-card-body{padding:12px 14px 14px;display:flex;flex-direction:column;gap:4px;flex:1}
.cj-card-cat{font-size:.7rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:700}
.cj-card h3{font-size:1rem;font-weight:700}
.cj-card h3 button{text-align:left}
.cj-card h3 button:hover{color:var(--red)}
.cj-pack{display:inline-block;align-self:flex-start;font-size:.78rem;background:#f5efe5;border-radius:6px;padding:2px 8px;color:#4d463d}
.cj-price{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:auto;padding-top:6px}
.cj-price strong{font-family:var(--font-heading),sans-serif;font-size:1.3rem;color:var(--red)}
.cj-tag{display:inline-block;font-size:.72rem;font-weight:700;background:#e7f7ee;color:var(--green-dk);border-radius:6px;padding:2px 7px;margin-left:6px}
.cj-price .cj-tag{margin-left:0}
.cj-opt select{width:100%;border:1px solid var(--line);border-radius:10px;padding:7px 8px;background:#fff;font-size:.88rem}
.cj-add{margin-top:8px;background:var(--ink)!important;color:#fff!important;border-radius:12px!important;padding:10px 12px!important;font-weight:700;font-size:.92rem;transition:background .15s}
.cj-add:hover{background:var(--red)!important}
.cj-empty{text-align:center;padding:60px 0;color:var(--muted)}
.cj-empty button{margin-top:12px;text-decoration:underline;font-weight:700;color:var(--ink)}
.cj-credits{margin-top:40px;font-size:.8rem;color:var(--muted);text-align:center}
.cj-credits a{text-decoration:underline}

/* Barra flotante */
.cj-float{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:45;display:flex;align-items:center;gap:18px;background:var(--green)!important;color:#fff!important;border-radius:999px!important;padding:14px 24px!important;font-weight:700;box-shadow:0 12px 30px rgba(31,170,85,.35);width:max-content;max-width:calc(100% - 28px)}
.cj-float strong{font-family:var(--font-heading),sans-serif;font-size:1.1rem}
.cj-toast{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:60;background:var(--ink);color:#fff;padding:10px 16px;border-radius:12px;font-size:.88rem;box-shadow:var(--shadow);max-width:calc(100% - 28px)}

/* Drawer */
.cj-scrim{position:fixed;inset:0;background:rgba(20,14,8,.45);opacity:0;pointer-events:none;transition:opacity .2s;z-index:70}
.cj-scrim.on{opacity:1;pointer-events:auto}
.cj-drawer{position:fixed;top:0;right:0;height:100dvh;width:min(440px,100%);background:#fff;z-index:80;display:flex;flex-direction:column;transform:translateX(100%);transition:transform .25s ease}
.cj-drawer.on{transform:none}
.cj-drawer-head{display:flex;justify-content:space-between;align-items:center;padding:18px 20px;border-bottom:1px solid var(--line)}
.cj-drawer-head h2{font-size:1.35rem;font-weight:800}
.cj-x{width:36px;height:36px;border-radius:999px;background:#f5efe5!important;font-size:1.4rem!important;line-height:1}
.cj-drawer-empty{flex:1;display:grid;place-content:center;text-align:center;gap:6px;color:var(--muted)}
.cj-drawer-empty p:first-child{font-size:3rem}
.cj-drawer-empty button{margin-top:10px;font-weight:700;text-decoration:underline;color:var(--ink)}
.cj-lines{list-style:none;margin:0;padding:6px 20px;overflow-y:auto;flex:1;overscroll-behavior:contain}
.cj-lines li{display:flex;gap:12px;padding:14px 0;border-bottom:1px solid var(--line)}
.cj-line-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.cj-line-name{font-weight:700;font-size:.92rem}
.cj-line-opt{font-size:.8rem;color:var(--muted)}
.cj-line-price{font-size:.8rem;color:var(--muted)}
.cj-line-row{display:flex;justify-content:space-between;align-items:center;margin-top:6px}
.cj-step{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#fff}
.cj-step button{width:34px;height:34px;font-size:1.1rem;font-weight:700}
.cj-step button:hover{background:#f5efe5!important}
.cj-step input{width:42px;height:34px;text-align:center;border:0;border-left:1px solid var(--line);border-right:1px solid var(--line);outline:0}
.cj-checkout{border-top:1px solid var(--line);padding:16px 20px 20px;display:flex;flex-direction:column;gap:10px;background:#fffdf9}
.cj-checkout label{display:flex;flex-direction:column;gap:4px;font-size:.82rem;font-weight:700}
.cj-extra summary{cursor:pointer;font-size:.86rem;font-weight:700;color:var(--muted)}
.cj-extra[open] summary{margin-bottom:8px}
.cj-extra label + label{margin-top:8px}
.cj-checkout input,.cj-checkout textarea{border:1px solid var(--line);border-radius:10px;padding:9px 11px;font-weight:400;font-size:.92rem;resize:vertical;background:#fff}
.cj-total{display:flex;justify-content:space-between;align-items:baseline;margin-top:4px}
.cj-total strong{font-family:var(--font-heading),sans-serif;font-size:1.6rem}
.cj-wa{display:flex;align-items:center;justify-content:center;gap:10px;background:var(--green);color:#fff!important;text-decoration:none;border-radius:14px;padding:14px;font-weight:800;font-size:1rem;transition:background .15s}
.cj-wa:hover{background:var(--green-dk)}
.cj-wa svg{width:22px;height:22px;fill:currentColor}
.cj-clear{font-size:.82rem;color:var(--muted)!important;text-decoration:underline;align-self:center}

/* Detalle */
.cj-modal-wrap{position:fixed;inset:0;z-index:90;background:rgba(20,14,8,.5);display:grid;place-items:center;padding:16px}
.cj-modal{position:relative;background:#fff;border-radius:22px;width:min(820px,100%);max-height:calc(100dvh - 32px);overflow:auto;display:grid;grid-template-columns:1fr 1.1fr;overscroll-behavior:contain}
.cj-modal .cj-thumb{border-bottom:0;border-right:1px solid var(--line);height:100%}
.cj-modal .cj-thumb img{padding:28px}
.cj-modal-x{position:absolute;top:12px;right:12px;z-index:2}
.cj-modal-body{padding:28px 26px;display:flex;flex-direction:column;gap:8px}
.cj-modal-body h2{font-size:1.6rem;font-weight:800;padding-right:36px}
.cj-price-lg strong{font-size:1.8rem}
.cj-desc{color:var(--muted);font-size:.92rem}
.cj-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.cj-chips button{border:1px solid var(--line)!important;border-radius:999px!important;padding:6px 12px!important;font-size:.85rem;background:#fff!important}
.cj-chips button.on{background:var(--ink)!important;color:#fff;border-color:var(--ink)!important}
.cj-modal-row{display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap}
.cj-add-lg{flex:1;margin-top:0;padding:12px 16px!important;min-width:180px}
.cj-note{font-size:.82rem;color:var(--green-dk);font-weight:600}

@media (max-width:860px){
  .cj-hero-in{grid-template-columns:1fr;padding:24px 22px}
  .cj-hero-card{display:none}
  .cj-modal{grid-template-columns:1fr}
  .cj-modal .cj-thumb{border-right:0;border-bottom:1px solid var(--line);height:auto;max-height:42vh}
}
@media (max-width:640px){
  .cj-top-in{flex-wrap:wrap;height:auto;padding-top:10px;padding-bottom:10px;gap:10px}
  .cj-search{order:3;flex-basis:100%;height:42px}
  .cj-cart-btn{margin-left:auto}
  .cj-cart-label{display:none}
  .cj-hero{padding-top:12px}
  .cj-hero h1{font-size:1.6rem}
  .cj-hero-in{padding:20px 18px;border-radius:18px}
  .cj-eyebrow{margin-bottom:10px}
  .cj-steps{display:none}
  .cj-lead{font-size:.95rem}
  .cj-wrap{padding:0 12px}
  .cj-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .cj-card-body{padding:10px 10px 12px}
  .cj-card h3{font-size:.9rem}
  .cj-price strong{font-size:1.12rem}
  .cj-thumb img{padding:8px}
  .cj-bar{font-size:.84rem}
}
@media (prefers-reduced-motion:reduce){
  .cj-card,.cj-drawer,.cj-scrim{transition:none}
  .cj-card:hover{transform:none}
}
`;
