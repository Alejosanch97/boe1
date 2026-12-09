import { useState, useEffect, useRef, useCallback } from "react";

/* ════════════════════════════════════════════════════════════════
   BOÉ-1 — Lookbook "Yeni Gelenler"
   ────────────────────────────────────────────────────────────────
   Las fotos se leen SOLAS de src/assets/img con esta regla:
     1.jpg   → foto principal del producto 1
     1,1.jpg → foto extra 1 del producto 1
     1,2.jpg → foto extra 2 del producto 1 … y así
   Si agregas 16.jpg y 16,1.jpg aparece el producto 16 sin tocar código.
   (También sirven .jpeg, .png y .webp)
   ════════════════════════════════════════════════════════════════ */

// 👉 Usuario de Instagram para los pedidos por DM
export const IG_USER = "boe1lady";
const SIZES = ["S", "M", "L", "XL"];
const STORY_MS = 5200;

// 👉 Datos de cada producto, por NÚMERO DE ARCHIVO (ej. 10 = 10.jpg, 10,1.jpg…).
//    El número que se ve en la página es siempre seguido (1, 2, 3…), aunque borres archivos.
//    price y url son opcionales: si no están, no se muestran.
//    oneSize: true → talla única (Tek Ebat) en vez de S · M · L · XL.
const TY = "https://www.trendyol.com/boe1lady/";
export const PRODUCT_INFO = {
	1: { oneSize: true, tr: "Kırmızı Saten Fiyonklu 'LOVE' Aksesuar Detaylı Tül İç Çamaşırı", en: "Red Tulle Lingerie with Satin Bows & 'LOVE' Charm", price: "699 TL", url: TY + "kirmizi-saten-fiyonklu-love-aksesuar-detayli-tul-ic-camasiri-p-1266654579" },
	2: { tr: "Siyah 5 Parça Zincir Detaylı Dantelli Jartiyer Takımı", en: "Black 5-Piece Lace Garter Set with Chain Details", price: "2.199 TL", url: TY + "siyah-5-parca-zincir-detayli-dantelli-jartiyer-takimi-p-1255179180" },
	3: { oneSize: true, tr: "Kırmızı-Beyaz Tüy Detaylı Ponponlu İçi Külotlu Etek", en: "Red & White Feather-Trim Pompom Skirt with Built-in Briefs", price: "699 TL", url: TY + "kirmizi-beyaz-tuy-detayli-ponponlu-ici-kulotlu-etek-p-1266644549" },
	4: { tr: "Leopar Desenli Uzun Sabahlık – Siyah Çiçek Aplikeli", en: "Long Leopard Robe with Black Floral Appliqué", price: "2.699 TL", url: TY + "leopar-desenli-uzun-sabahlik-siyah-cicek-aplikeli-ozel-tasarim-p-1262326270" },
	5: { tr: "Siyah Floral Dantel Transparan Maxi Gecelik", en: "Black Floral Lace Sheer Maxi Nightgown", price: "1.999 TL", url: TY + "siyah-floral-dantel-transparan-maxi-gecelik-p-1255327153" },
	6: { tr: "Siyah Leopar Desenli Transparan Dantel Tulum – Sırt Dekolteli", en: "Black Leopard Sheer Lace Bodysuit with Open Back", price: "1.199 TL", url: TY + "siyah-leopar-desenli-transparan-dantel-tulum-sirt-dekolteli-ozel-tasarim-p-1263583039" },
	7: { tr: "Bordo Kirpik Dantel Detaylı Transparan Mini Gecelik", en: "Burgundy Eyelash-Lace Sheer Mini Nightgown", price: "2.299 TL", url: TY + "bordo-kirpik-dantel-detayli-transparan-mini-gecelik-p-1255564506" },
	8: { tr: "Bordo 4 Parça Dantelli Jartiyer Takımı", en: "Burgundy 4-Piece Lace Garter Set", price: "2.399 TL", url: TY + "bordo-4-parca-dantelli-jartiyer-takimi-p-1255266165" },
	10: { tr: "Kırmızı Taşlı Zincir Detaylı Özel Tasarım Jartiyer Takımı", en: "Red Designer Garter Set with Rhinestone Chains", price: "2.199 TL", url: TY + "kirmizi-tasli-zincir-detayli-ozel-tasarim-jartiyer-takimi-p-1256115654" },
	11: { tr: "Siyah Tül Elbise – 4 Parçalı İç Giyim Takımı", en: "Black Tulle Dress – 4-Piece Lingerie Set", price: "2.499 TL", url: TY + "siyah-tul-elbise-4-parcali-ozel-tasarim-ic-giyim-takimi-p-1257169286" },
	12: { tr: "Boé-1 Lady Beyaz Dantel Jartiyer ve Gelin İç Giyim Takımı", en: "Boé-1 Lady White Lace Garter & Bridal Lingerie Set", price: "2.499 TL", url: TY + "boe-1-lady-beyaz-dantel-jartiyer-ve-gelin-ic-giyim-takimi-p-1255146479" },
	13: { tr: "Kırmızı Dantelli Korse Görünümlü Jartiyer Takımı", en: "Red Lace Corset-Look Garter Set", price: "2.399 TL", url: TY + "kirmizi-dantelli-korse-gorunumlu-jartiyer-takimi-ozel-tasarim-p-1262348772" },
	14: { tr: "Siyah Dantelli Transparan Korse Görünümlü Jartiyer Gecelik", en: "Black Sheer Lace Corset-Look Garter Nightgown", price: "2.699 TL", url: TY + "siyah-dantelli-transparan-korse-gorunumlu-jartiyer-gecelik-p-1255297498" },
	15: { tr: "Siyah Dantelli Transparan Body ve Şifon Sabahlık Takımı", en: "Black Sheer Lace Bodysuit & Chiffon Robe Set", price: "2.499 TL", url: TY + "siyah-dantelli-transparan-body-ve-sifon-sabahlik-takimi-p-1255386749" },
};

/* ── lectura automática de la carpeta ── */
const files = import.meta.glob("../assets/img/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", { eager: true, import: "default" });
const PRODUCTS = (() => {
	const map = {};
	Object.entries(files).forEach(([path, url]) => {
		const name = decodeURIComponent(path.split("/").pop());
		const m = name.match(/^(\d+)(?:[,_-](\d+))?\.(jpe?g|png|webp)$/i);
		if (!m) return; // ignora archivos que no siguen la regla (ej. rigo-baby.jpg)
		const id = +m[1];
		const order = m[2] ? +m[2] : 0; // la foto sin número extra va primero
		(map[id] ||= []).push({ order, url });
	});
	return Object.keys(map)
		.map(Number)
		.sort((a, b) => a - b)
		.map((id, i) => ({ id, no: i + 1, info: PRODUCT_INFO[id] || {}, photos: map[id].sort((a, b) => a.order - b.order).map((p) => p.url) }));
})();

const pad = (n) => String(n).padStart(2, "0");
export const productName = (p, lang, t) => p.info[lang] || p.info.tr || `${t.piece} N° ${pad(p.no)}`;
const buzz = (p) => { try { navigator.vibrate?.(p); } catch { /* ok */ } };

const IgIcon = ({ size = 20 }) => (
	<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>
);

/* ═══════════════ VISOR TIPO HISTORIA ═══════════════ */
const Story = ({ index, onIndex, onClose, t, lang, onToast }) => {
	const p = PRODUCTS[index];
	const [photo, setPhoto] = useState(0);
	const [paused, setPaused] = useState(false);
	const [size, setSize] = useState(null);
	const [shake, setShake] = useState(false);
	const touch = useRef(null);
	const holdTimer = useRef(null);

	const one = !!p.info.oneSize;
	useEffect(() => { setPhoto(0); setSize(PRODUCTS[index].info.oneSize ? t.oneSize : null); }, [index, t.oneSize]);

	// precarga las fotos de este producto y la portada del siguiente
	useEffect(() => {
		const list = [...p.photos, PRODUCTS[index + 1]?.photos[0]].filter(Boolean);
		list.forEach((u) => { const i = new Image(); i.decoding = "async"; i.src = u; });
	}, [p, index]);
	const [ready, setReady] = useState(false);
	useEffect(() => { setReady(false); }, [index, photo]);

	// bloquear el scroll de la página mientras el visor está abierto
	useEffect(() => {
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const key = (e) => {
			if (e.key === "Escape") onClose();
			if (e.key === "ArrowRight") next();
			if (e.key === "ArrowLeft") back();
		};
		window.addEventListener("keydown", key);
		return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); };
	});

	const next = useCallback(() => {
		if (photo < p.photos.length - 1) setPhoto(photo + 1);
		else if (index < PRODUCTS.length - 1) onIndex(index + 1);
		else setPaused(true);
	}, [photo, p, index, onIndex]);
	const back = useCallback(() => {
		if (photo > 0) setPhoto(photo - 1);
		else if (index > 0) onIndex(index - 1);
	}, [photo, index, onIndex]);

	/* gestos: tocar izquierda/derecha, deslizar, mantener para pausar, bajar para cerrar */
	const down = (e) => {
		if (e.target.closest("button, a")) return;
		touch.current = { x: e.clientX, y: e.clientY, t: performance.now() };
		holdTimer.current = setTimeout(() => setPaused(true), 220);
	};
	const up = (e) => {
		clearTimeout(holdTimer.current);
		const s = touch.current;
		touch.current = null;
		if (!s) return;
		const dx = e.clientX - s.x, dy = e.clientY - s.y, dt = performance.now() - s.t;
		if (paused && dt > 220) { setPaused(false); return; }
		setPaused(false);
		if (dy > 90 && Math.abs(dx) < 70) return onClose();
		if (Math.abs(dx) > 50) return dx < 0 ? next() : back();
		const w = window.innerWidth;
		if (e.clientX < w * 0.33) back(); else next();
	};

	const order = async () => {
		if (!size) {
			setShake(true);
			buzz(40);
			setTimeout(() => setShake(false), 500);
			return;
		}
		buzz([10, 30, 10]);
		const msg = t.msg(pad(p.no), productName(p, lang, t), size);
		try { await navigator.clipboard.writeText(msg); onToast(t.copied); } catch { /* sin portapapeles */ }
		window.open(`https://ig.me/m/${IG_USER}`, "_blank", "noopener");
	};

	return (
		<div className={`lb-story ${paused ? "paused" : ""}`} role="dialog" aria-modal="true" aria-label={productName(p, lang, t)}>
			<div className="lb-stage" onPointerDown={down} onPointerUp={up} onPointerCancel={() => { clearTimeout(holdTimer.current); touch.current = null; setPaused(false); }}>
				<span className={`lb-loading ${ready ? "done" : ""}`} aria-hidden="true"><b>BOÉ-1</b></span>
				<img
					key={`${p.id}-${photo}`}
					className={`lb-photo ${ready ? "ok" : ""}`}
					src={p.photos[photo]}
					alt={`${productName(p, lang, t)} — ${photo + 1}/${p.photos.length}`}
					draggable={false}
					decoding="async"
					ref={(el) => { if (el && el.complete && el.naturalWidth > 0 && !ready) setReady(true); }}
					onLoad={() => setReady(true)}
					onError={() => setReady(true)}
				/>
				<div className="lb-shade" aria-hidden="true" />
			</div>

			<header className="lb-head">
				<div className="lb-bars">
					{p.photos.map((_, i) => (
						<span key={i} className={i < photo ? "done" : ""}>
							{i === photo && <i key={`${p.id}-${photo}`} className={ready ? "" : "hold"} style={{ animationDuration: `${STORY_MS}ms` }} onAnimationEnd={next} />}
						</span>
					))}
				</div>
				<div className="lb-title">
					<span className="lb-no">N° {pad(p.no)}</span>
					<b>{productName(p, lang, t)}</b>
					<button type="button" className="lb-close" onClick={onClose} aria-label={t.close}>✕</button>
				</div>
			</header>

			<footer className="lb-sheet">
				<div className={`lb-sizes ${shake ? "shake" : ""}`}>
					<span>{size ? t.size : t.pickSize}</span>
					<div role="radiogroup" aria-label={t.size}>
						{(one ? [t.oneSize] : SIZES).map((z) => (
							<button key={z} type="button" role="radio" aria-checked={size === z} className={`${size === z ? "on" : ""} ${one ? "one" : ""}`} onClick={() => { buzz(8); setSize(z); }}>{z}</button>
						))}
					</div>
				</div>
				<button type="button" className="lb-order" onClick={order}>
					<IgIcon size={20} />
					<span>{t.order}{size && !one ? ` · ${size}` : ""}</span>
				</button>
				<div className="lb-extra">
					{p.info.price && <span className="lb-price">{p.info.price}</span>}
					{p.info.url && <a className="lb-ty" href={p.info.url} target="_blank" rel="noreferrer">{t.viewTy} ↗</a>}
				</div>
				<p className="lb-note">{t.orderNote}</p>
			</footer>

			{paused && <span className="lb-paused" aria-hidden="true">❚❚</span>}
		</div>
	);
};

/* ═══════════════ FOTO CON CARGA SUAVE ═══════════════ */
// Muestra un brillo de carga hasta que la foto está lista; nunca se queda en blanco.
const Photo = ({ src, className = "", alt = "", eager = false }) => {
	const ref = useRef(null);
	const [ok, setOk] = useState(false);
	useEffect(() => {
		setOk(false);
		const img = ref.current;
		if (img && img.complete && img.naturalWidth > 0) setOk(true); // ya estaba en caché
	}, [src]);
	return (
		<img
			ref={ref}
			src={src}
			alt={alt}
			className={`${className} ${ok ? "ok" : ""}`}
			loading={eager ? "eager" : "lazy"}
			decoding="async"
			draggable={false}
			onLoad={() => setOk(true)}
			onError={() => setOk(true)}
		/>
	);
};

/* ═══════════════ SECCIÓN ═══════════════ */
export const Lookbook = ({ t, lang, verified, askVerify, onToast }) => {
	const [open, setOpen] = useState(null);

	// al confirmar 18+, precarga en segundo plano las portadas y la 2.ª foto de cada producto
	useEffect(() => {
		if (!verified) return;
		const id = setTimeout(() => {
			PRODUCTS.forEach((p) => p.photos.slice(0, 2).forEach((u) => { const i = new Image(); i.decoding = "async"; i.src = u; }));
		}, 400);
		return () => clearTimeout(id);
	}, [verified]);

	if (!PRODUCTS.length) return null;
	const tap = (i) => {
		buzz(10);
		if (!verified) return askVerify(() => setOpen(i));
		setOpen(i);
	};
	return (
		<>
			<div className={`lb-grid ${verified ? "" : "veiled"}`}>
				{PRODUCTS.map((p, i) => (
					<button key={p.id} type="button" className="lb-card" style={{ "--i": i }} onClick={() => tap(i)} aria-label={productName(p, lang, t)}>
						<span className="lb-arch">
							<Photo src={p.photos[0]} eager={i < 4} />
							<span className="lb-count">{t.photos(p.photos.length)}</span>
							{!verified && <span className="lb-veil" aria-hidden="true"><b>18+</b><small>{t.veil}</small></span>}
						</span>
						<span className="lb-cap">
							<em>N° {pad(p.no)}{p.info.price && <small>{p.info.price}</small>}</em>
							<b>{productName(p, lang, t)}</b>
						</span>
					</button>
				))}
			</div>
			{open !== null && <Story index={open} onIndex={setOpen} onClose={() => setOpen(null)} t={t} lang={lang} onToast={onToast} />}
		</>
	);
};

export const productCount = PRODUCTS.length;

/* ═══════════════ PUERTA 18+ ═══════════════ */
export const AgeGate = ({ t, onYes, onNo }) => (
	<div className="lb-gate" role="dialog" aria-modal="true" aria-labelledby="lb-gate-t">
		<div className="lb-gate-card">
			<span className="lb-gate-seal" aria-hidden="true">18+</span>
			<h3 id="lb-gate-t">{t.gateT}</h3>
			<p>{t.gateP}</p>
			<button type="button" className="lb-gate-yes" onClick={onYes}>{t.gateYes}</button>
			<button type="button" className="lb-gate-no" onClick={onNo}>{t.gateNo}</button>
		</div>
	</div>
);
