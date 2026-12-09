import { useState, useEffect, useRef, useCallback } from "react";
import "../Styles/home.css";
import { Lookbook, AgeGate, productCount } from "../boe/Lookbook";

/* ════════════════════════════════════════════════════════════════
   BOÉ-1 LADY — Linktree "Teninle başlayan hikâye"
   ────────────────────────────────────────────────────────────────
   • Portada: satén vivo (WebGL). El brillo sigue el dedo/mouse.
   • Links: sobres con sello de lacre; se abren al tocarlos.
   • Beden Bulucu: cintas métricas para calcular la talla de brasier.
   • Kumaşını seç: 4 telas que cambian los colores de toda la página.
   • Botón TR / EN.
   Todo lo editable está en DATA y en los textos T (turco / inglés).
   ════════════════════════════════════════════════════════════════ */

/* ═══════════════ DATA ═══════════════ */
const TRENDYOL = "https://www.trendyol.com/magaza/boe1lady-m-1371522?sst=0";
const INSTAGRAM = "https://www.instagram.com/boe1lady/";
const IG_HANDLE = "@boe1lady";
// 👉 WhatsApp: escribe el número con código de país, sin + ni espacios (ej. "905321234567").
//    Si queda vacío, el sobre de WhatsApp NO aparece.
const WHATSAPP = "";

/* ═══════════════ TEXTOS (TR / EN) ═══════════════ */
const T = {
	tr: {
		ship: "İstanbul'dan tüm Türkiye'ye",
		share: "Paylaş",
		copied: "Bağlantı kopyalandı",
		tagline: "Teninle başlayan hikâye…",
		heroSub: "Dantel, saten ve ipek. Kendin için seçilmiş zarafet.",
		touch: "İpeğe dokun",
		seal: "Yeni koleksiyon ✦ İstanbul ✦ Trendyol'da ✦",
		tape: ["Dantel", "Saten", "İpek", "Teninle başlayan hikâye", "İstanbul", "Özenle paketlenir"],
		lettersK: "Mektuplar",
		lettersT: ["Sana", "yazdık"],
		lettersN: "Bir zarf seç, mühür kırılsın",
		opening: "Açılıyor…",
		links: {
			shop: ["Trendyol Mağazası", "Tüm koleksiyon, güvenli alışveriş"],
			new: ["Yeni Gelenler", "Bu sezonun en yeni parçaları"],
			ig: ["Instagram", IG_HANDLE],
			love: ["Sizden Gelenler", "Müşterilerimizin paylaşımları"],
			wa: ["WhatsApp", "Beden ve sipariş soruları"],
		},
		fav: "Favori",
		newCta: "Yeni koleksiyonu gör",
		lookK: "Koleksiyon",
		lookT: ["Yeni", "gelenler"],
		lookN: "Bir parçaya dokun, hikâyesini izle",
		photos: (n) => `${n} fotoğraf`,
		piece: "Parça",
		veil: "Görmek için dokun",
		gateT: "Yalnızca 18 yaş ve üzeri",
		gateP: "Bu bölüm iç giyim fotoğrafları içerir. Devam etmek için 18 yaşından büyük olduğunu onayla.",
		gateYes: "18 yaşından büyüğüm",
		gateNo: "Geri dön",
		size: "Beden",
		pickSize: "Önce bedenini seç",
		order: "Instagram'dan sipariş ver",
		orderNote: "Mesajın otomatik kopyalanır; DM'e yapıştırıp göndermen yeterli.",
		copied: "Mesaj kopyalandı · DM'e yapıştır",
		msg: (n, name, s) => `Merhaba BOÉ-1 ✨ N° ${n} (${name}) ürününü sipariş etmek istiyorum. Beden: ${s}`,
		oneSize: "Tek Ebat",
		close: "Kapat",
		dockCol: "Koleksiyon",
		viewTy: "Trendyol'da gör",
		fitK: "Beden bulucu",
		fitT: ["Bedenini", "bul"],
		fitN: "Mezurayı kaydır",
		under: "Göğüs altı",
		bust: "Göğüs çevresi",
		yourSize: "Tahmini bedenin",
		fitNote: "Yaklaşık bir sonuçtur. Satın almadan önce ürün sayfasındaki beden tablosuna göz at.",
		fitCta: "Bu bedende alışveriş yap",
		fabricK: "Kumaşını seç",
		fabricT: ["Senin", "dokun"],
		fabricN: "Dokun ve her şey değişsin",
		nowWearing: "Şu an:",
		careK: "Bakım etiketi",
		careT: ["Etiketi", "oku"],
		care: [
			["truck", "İstanbul'dan tüm Türkiye'ye kargo"],
			["shield", "Trendyol güvencesiyle alışveriş"],
			["gift", "Özenle, kurdeleyle paketlenir"],
			["lace", "Dantel, saten ve ipek dokular"],
		],
		careFoot: "Sevgiyle yıka · Özgüvenle giy",
		finalK: "Koleksiyon seni bekliyor",
		finalT: ["Hikâyen", "burada başlıyor"],
		finalBtnS: "Trendyol mağazası",
		finalBtn: "Koleksiyonu keşfet",
		dock: "Trendyol'da alışveriş",
		foot: "İstanbul · Türkiye",
	},
	en: {
		ship: "From Istanbul, all over Türkiye",
		share: "Share",
		copied: "Link copied",
		tagline: "A story that begins with your skin…",
		heroSub: "Lace, satin and silk. Elegance chosen for yourself.",
		touch: "Touch the silk",
		seal: "New collection ✦ Istanbul ✦ On Trendyol ✦",
		tape: ["Lace", "Satin", "Silk", "A story that begins with your skin", "Istanbul", "Wrapped with care"],
		lettersK: "Letters",
		lettersT: ["Written", "for you"],
		lettersN: "Pick an envelope, break the seal",
		opening: "Opening…",
		links: {
			shop: ["Trendyol Store", "The full collection, secure checkout"],
			new: ["New Arrivals", "This season's newest pieces"],
			ig: ["Instagram", IG_HANDLE],
			love: ["From You", "Shared by our customers"],
			wa: ["WhatsApp", "Size and order questions"],
		},
		fav: "Favourite",
		newCta: "See the new collection",
		lookK: "Collection",
		lookT: ["New", "arrivals"],
		lookN: "Tap a piece to watch its story",
		photos: (n) => `${n} photos`,
		piece: "Piece",
		veil: "Tap to view",
		gateT: "18 and over only",
		gateP: "This section contains lingerie photos. Please confirm you are over 18 to continue.",
		gateYes: "I'm over 18",
		gateNo: "Go back",
		size: "Size",
		pickSize: "Pick your size first",
		order: "Order on Instagram",
		orderNote: "Your message is copied automatically; just paste it in the DM and send.",
		copied: "Message copied · paste it in the DM",
		msg: (n, name, s) => `Hello BOÉ-1 ✨ I'd like to order N° ${n} (${name}). Size: ${s}`,
		oneSize: "One size",
		close: "Close",
		dockCol: "Collection",
		viewTy: "View on Trendyol",
		fitK: "Size finder",
		fitT: ["Find your", "size"],
		fitN: "Slide the tape",
		under: "Underbust",
		bust: "Bust",
		yourSize: "Your estimated size",
		fitNote: "This is an estimate. Check the size chart on the product page before buying.",
		fitCta: "Shop in this size",
		fabricK: "Choose your fabric",
		fabricT: ["Your", "texture"],
		fabricN: "Touch one and everything changes",
		nowWearing: "Now:",
		careK: "Care label",
		careT: ["Read the", "label"],
		care: [
			["truck", "Shipping from Istanbul to all of Türkiye"],
			["shield", "Shop with Trendyol's guarantee"],
			["gift", "Carefully wrapped with a ribbon"],
			["lace", "Lace, satin and silk textures"],
		],
		careFoot: "Wash with love · Wear with confidence",
		finalK: "The collection is waiting",
		finalT: ["Your story", "starts here"],
		finalBtnS: "Trendyol store",
		finalBtn: "Explore the collection",
		dock: "Shop on Trendyol",
		foot: "Istanbul · Türkiye",
	},
};

/* Telas: cada una cambia el satén y los colores de la página */
const FABRICS = [
	{ id: "bordo", tr: "Bordo Saten", en: "Burgundy Satin", silk: [0.40, 0.07, 0.12], lite: [0.30, 0.85, 0.50], sw: "#6e1626", scrim: "rgba(30,4,10,.28)",
	  bg: "#f4ece6", bg2: "#ead9d0", ink: "#2b0c12", soft: "#7a5058", acc: "#6e1626", accInk: "#f8eee8", hero: "#f8eee8", heroInv: "#2b0c12", heroSoft: "rgba(248,238,232,.72)", dark: "#22080d", gold: "#c9a27a" },
	{ id: "siyah", tr: "Siyah Dantel", en: "Black Lace", silk: [0.07, 0.06, 0.065], lite: [0.32, 0.95, 0.55], sw: "#141112", scrim: "rgba(0,0,0,.3)",
	  bg: "#ece6e1", bg2: "#ddd3cc", ink: "#161213", soft: "#6e6462", acc: "#161213", accInk: "#efe6de", hero: "#efe6de", heroInv: "#161213", heroSoft: "rgba(239,230,222,.7)", dark: "#0c0a0a", gold: "#c9a27a" },
	{ id: "fildisi", tr: "Fildişi İpek", en: "Ivory Silk", silk: [0.80, 0.74, 0.67], lite: [0.66, 0.36, 0.10], sw: "#ece2d6", scrim: "rgba(251,247,241,.55)",
	  bg: "#fbf7f1", bg2: "#efe5d9", ink: "#2c1b18", soft: "#7c6a62", acc: "#6e1626", accInk: "#fbf5ef", hero: "#2c1b18", heroInv: "#fbf7f1", heroSoft: "rgba(44,27,24,.68)", dark: "#2c1b18", gold: "#a8805a" },
	{ id: "pudra", tr: "Pudra", en: "Blush", silk: [0.80, 0.58, 0.56], lite: [0.64, 0.38, 0.12], sw: "#d9a7a2", scrim: "rgba(248,236,234,.5)",
	  bg: "#f8ecea", bg2: "#efd9d6", ink: "#3a1419", soft: "#86595e", acc: "#8a2638", accInk: "#fbefee", hero: "#3a1419", heroInv: "#f8ecea", heroSoft: "rgba(58,20,25,.68)", dark: "#3a1419", gold: "#b98a6a" },
];

/* ═══════════════ HELPERS ═══════════════ */
const store = {
	get: (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } },
	set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin storage */ } },
};
const buzz = (p) => { try { navigator.vibrate?.(p); } catch { /* ok */ } };
const vars = (f) => ({
	"--bg": f.bg, "--bg2": f.bg2, "--ink": f.ink, "--soft": f.soft, "--acc": f.acc, "--acc-ink": f.accInk,
	"--hero": f.hero, "--scrim": f.scrim, "--hero-inv": f.heroInv, "--hero-soft": f.heroSoft, "--dark": f.dark, "--gold": f.gold, "--sw": f.sw,
});

/* Talla de brasier (sistema europeo / Türkiye) */
const braSize = (under, bust) => {
	const band = Math.round(under / 5) * 5;
	const diff = bust - under;
	const cups = [[11, "AA"], [13, "A"], [15, "B"], [17, "C"], [19, "D"], [21, "E"], [23, "F"]];
	const cup = (cups.find(([max]) => diff < max) || [0, "G"])[1];
	return { band, cup };
};

/* ═══════════════ ICONS ═══════════════ */
const Icon = ({ name, size = 20 }) => {
	const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
	switch (name) {
		case "bag": return <svg {...p}><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>;
		case "spark": return <svg {...p}><path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z" /></svg>;
		case "instagram": return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>;
		case "heart": return <svg {...p}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>;
		case "whatsapp": return <svg {...p}><path d="M20.5 11.6a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.3-4.4a8.5 8.5 0 1 1 15.7-4.5z" /><path d="M9 8.6c.2-.5.9-.6 1.2-.1l.7 1.3c.2.3.1.7-.2.9l-.5.4c.5 1.1 1.4 2 2.5 2.5l.4-.5c.2-.3.6-.4.9-.2l1.3.7c.5.3.4 1-.1 1.2-2.9 1.3-7.5-3.3-6.2-6.2z" fill="currentColor" stroke="none" /></svg>;
		case "arrow": return <svg {...p}><path d="M7 17L17 7M9 7h8v8" /></svg>;
		case "share": return <svg {...p}><path d="M12 15V3M7.5 7.5L12 3l4.5 4.5" /><path d="M5 12v7h14v-7" /></svg>;
		case "truck": return <svg {...p}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.6" /><circle cx="17" cy="17.5" r="1.6" /></svg>;
		case "shield": return <svg {...p}><path d="M12 3l7 3v5c0 5-3.2 8.2-7 10-3.8-1.8-7-5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg>;
		case "gift": return <svg {...p}><rect x="4" y="9" width="16" height="11" /><path d="M3 9h18M12 9v11" /><path d="M12 9c-2-4-6-4-6-1.5S12 9 12 9zM12 9c2-4 6-4 6-1.5S12 9 12 9z" /></svg>;
		case "lace": return <svg {...p}><path d="M3 9c1.5 2 3 2 4.5 0S10.5 7 12 9s3 2 4.5 0 3-2 4.5 0" /><circle cx="7.5" cy="14" r="1.6" /><circle cx="12" cy="14" r="1.6" /><circle cx="16.5" cy="14" r="1.6" /></svg>;
		default: return null;
	}
};

/* ═══════════════ LOGO (wordmark) ═══════════════ */
const Wordmark = ({ className = "" }) => (
	<div className={`bo-mark ${className}`} aria-label="BOÉ-1 Lady" role="img">
		<span className="bo-mark-top">BOÉ<i>-</i>1</span>
		<span className="bo-mark-sub">Lady</span>
	</div>
);

/* ═══════════════ SATÉN VIVO (WebGL) ═══════════════ */
const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t; uniform vec2 m; uniform float mp; uniform vec3 c; uniform vec3 k;
float H(vec2 u, vec2 mm){
	float h = 0.0;
	// pliegues largos y diagonales, como satén que cae
	h += sin(u.x*1.15 + u.y*2.1 + t*0.30 + sin(u.y*0.9 + t*0.18)*1.6) * 0.62;
	h += sin(-u.x*0.8 + u.y*1.35 + t*0.22 + sin(u.x*1.1 - t*0.15)*1.2) * 0.42;
	h += sin(u.x*2.6 + u.y*3.4 - t*0.26) * 0.10;
	// el dedo empuja la tela suavemente
	float d = distance(u, mm);
	h += mp * 0.16 * exp(-d*d*5.0);
	return h;
}
void main(){
	vec2 u = gl_FragCoord.xy / r.y * 1.7;
	vec2 mu = (m / r.y) * 1.7;
	float e = 0.01;
	float hx = H(u + vec2(e,0.), mu) - H(u - vec2(e,0.), mu);
	float hy = H(u + vec2(0.,e), mu) - H(u - vec2(0.,e), mu);
	vec3 n = normalize(vec3(-hx, -hy, e*2.4));
	vec3 L = normalize(vec3(mu - u, 1.1));
	vec3 V = vec3(0.,0.,1.);
	vec3 Hh = normalize(L + V);
	float dif = dot(n, L) * 0.5 + 0.5;
	float spec = pow(max(dot(n, Hh), 0.0), 22.0);
	float sheen = pow(1.0 - n.z, 1.2);
	vec3 col = c * (k.x + k.y * dif * dif);
	col += spec * mix(vec3(1.0,0.96,0.92), c + 0.35, 0.4) * k.z;
	col += sheen * c * 0.5 * k.z;
	col = min(col, vec3(0.97));
	vec2 q = gl_FragCoord.xy / r;
	col *= 0.8 + 0.28 * smoothstep(1.1, 0.2, distance(q, vec2(0.5, 0.6)));
	gl_FragColor = vec4(col, 1.0);
}`;

const Silk = ({ color, lite }) => {
	const ref = useRef(null);
	const target = useRef(color);
	const targetK = useRef(lite);
	target.current = color;
	targetK.current = lite;

	useEffect(() => {
		const cv = ref.current;
		if (!cv) return;
		const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
		if (!gl) { cv.classList.add("off"); return; }
		const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
		const prog = gl.createProgram();
		gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
		gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
		gl.linkProgram(prog);
		if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { cv.classList.add("off"); return; }
		gl.useProgram(prog);
		const buf = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buf);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
		const loc = gl.getAttribLocation(prog, "p");
		gl.enableVertexAttribArray(loc);
		gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
		const U = (n) => gl.getUniformLocation(prog, n);
		const uR = U("r"), uT = U("t"), uM = U("m"), uP = U("mp"), uC = U("c"), uK = U("k");

		const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
		const size = () => {
			const w = cv.clientWidth, h = cv.clientHeight;
			cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
			gl.viewport(0, 0, cv.width, cv.height);
		};
		size();
		window.addEventListener("resize", size);

		const mouse = { x: cv.width * 0.7, y: cv.height * 0.7, tx: cv.width * 0.7, ty: cv.height * 0.7, p: 0, tp: 0, last: 0 };
		const move = (e) => {
			const b = cv.getBoundingClientRect();
			if (e.clientY < b.top - 40 || e.clientY > b.bottom + 40) return;
			mouse.tx = (e.clientX - b.left) * dpr;
			mouse.ty = (b.height - (e.clientY - b.top)) * dpr;
			mouse.tp = 1; mouse.last = performance.now();
		};
		window.addEventListener("pointermove", move, { passive: true });
		window.addEventListener("pointerdown", move, { passive: true });

		const col = [...target.current];
		const kk = [...targetK.current];
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let raf, visible = true;
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
		io.observe(cv);
		const t0 = performance.now();
		const frame = (now) => {
			raf = requestAnimationFrame(frame);
			if (!visible) return;
			const t = reduce ? 4 : (now - t0) / 1000;
			if (now - mouse.last > 2200) {
				// la luz pasea sola cuando nadie toca
				mouse.tx = cv.width * (0.5 + 0.35 * Math.sin(t * 0.4));
				mouse.ty = cv.height * (0.62 + 0.2 * Math.sin(t * 0.55 + 1));
				mouse.tp = 0.35;
			}
			mouse.x += (mouse.tx - mouse.x) * 0.08;
			mouse.y += (mouse.ty - mouse.y) * 0.08;
			mouse.p += (mouse.tp - mouse.p) * 0.05;
			for (let i = 0; i < 3; i++) {
				col[i] += (target.current[i] - col[i]) * 0.06;
				kk[i] += (targetK.current[i] - kk[i]) * 0.06;
			}
			gl.uniform2f(uR, cv.width, cv.height);
			gl.uniform1f(uT, t);
			gl.uniform2f(uM, mouse.x, mouse.y);
			gl.uniform1f(uP, mouse.p);
			gl.uniform3f(uC, col[0], col[1], col[2]);
			gl.uniform3f(uK, kk[0], kk[1], kk[2]);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		};
		raf = requestAnimationFrame(frame);
		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			window.removeEventListener("resize", size);
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerdown", move);
		};
	}, []);

	return <canvas ref={ref} className="bo-silk" aria-hidden="true" />;
};

/* ═══════════════ SELLO GIRATORIO ═══════════════ */
const Seal = ({ text }) => (
	<svg className="bo-seal" viewBox="0 0 120 120" aria-hidden="true">
		<defs><path id="bo-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
		<circle cx="60" cy="60" r="58" className="bo-seal-bg" />
		<circle cx="60" cy="60" r="31" className="bo-seal-ring" />
		<text><textPath href="#bo-circle" textLength="274" lengthAdjust="spacing">{text}</textPath></text>
		<text x="60" y="69" textAnchor="middle" className="bo-seal-b">B</text>
	</svg>
);

/* ═══════════════ SOBRE (link) ═══════════════ */
const Envelope = ({ link, t, star, idx }) => {
	const [open, setOpen] = useState(false);
	const go = (e) => {
		e.preventDefault();
		if (open) return;
		buzz([8, 30, 12]);
		setOpen(true);
		setTimeout(() => { if (link.action) link.action(); else window.location.href = link.url; }, 380);
		setTimeout(() => setOpen(false), 1400);
	};
	// si la persona vuelve con "atrás", el sobre aparece cerrado otra vez
	useEffect(() => {
		const reset = () => setOpen(false);
		window.addEventListener("pageshow", reset);
		return () => window.removeEventListener("pageshow", reset);
	}, []);
	return (
		<a href={link.url} onClick={go} className={`bo-env ${star ? "star" : ""} ${open ? "open" : ""}`} style={{ "--i": idx }} rel="noreferrer">
			<span className="bo-env-letter" aria-hidden="true"><em>{t.opening}</em></span>
			<span className="bo-env-flap" aria-hidden="true" />
			<span className="bo-env-wax" aria-hidden="true"><b>B</b></span>
			<span className="bo-env-body">
				{star && <small className="bo-env-badge">{t.fav}</small>}
				<b>{link.title}</b>
				<small>{link.sub}</small>
			</span>
			<span className="bo-env-stamp" aria-hidden="true"><Icon name={link.icon} size={18} /></span>
			<span className="bo-env-post" aria-hidden="true" />
		</a>
	);
};

/* ═══════════════ MEZURA (cinta métrica) ═══════════════ */
const Tape = ({ label, value, min, max, onChange }) => (
	<label className="bo-tape">
		<span className="bo-tape-head"><span>{label}</span><b>{value} cm</b></span>
		<span className="bo-tape-band" style={{ "--p": (value - min) / (max - min) }}>
			<span className="bo-tape-ticks" />
			<input type="range" min={min} max={max} value={value} onChange={(e) => onChange(+e.target.value)} />
		</span>
	</label>
);

/* ═══════════════ HOME ═══════════════ */
export const Home = () => {
	const [lang, setLang] = useState(() => store.get("boe-lang", "tr"));
	const [fab, setFab] = useState(() => FABRICS.find((f) => f.id === store.get("boe-fabric", "bordo")) || FABRICS[0]);
	const [wipe, setWipe] = useState(null);
	const [ready, setReady] = useState(false);
	const [under, setUnder] = useState(75);
	const [bust, setBust] = useState(90);
	const [dock, setDock] = useState(false);
	const [toast, setToast] = useState("");
	const [adult, setAdult] = useState(() => { try { return sessionStorage.getItem("boe-18") === "1"; } catch { return false; } });
	const [gate, setGate] = useState(null); // función a ejecutar si confirma 18+
	const timers = useRef([]);
	const heroRef = useRef(null);
	const finalRef = useRef(null);
	const t = T[lang];

	useEffect(() => {
		const r = setTimeout(() => setReady(true), 120);
		return () => { clearTimeout(r); timers.current.forEach(clearTimeout); };
	}, []);
	useEffect(() => { store.set("boe-lang", lang); document.documentElement.lang = lang; }, [lang]);
	useEffect(() => {
		store.set("boe-fabric", fab.id);
		document.body.style.background = fab.bg;
		const meta = document.querySelector('meta[name="theme-color"]');
		if (meta) meta.content = fab.dark;
	}, [fab]);

	// Reveal suave de secciones
	useEffect(() => {
		const els = document.querySelectorAll("[data-in]");
		const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.18 });
		els.forEach((e) => io.observe(e));
		return () => io.disconnect();
	}, []);

	// Botón flotante: después del hero y antes del cierre
	useEffect(() => {
		const st = { hero: true, fin: false };
		const io = new IntersectionObserver((es) => {
			es.forEach((e) => { if (e.target === heroRef.current) st.hero = e.isIntersecting; else st.fin = e.isIntersecting; });
			setDock(!st.hero && !st.fin);
		});
		heroRef.current && io.observe(heroRef.current);
		finalRef.current && io.observe(finalRef.current);
		return () => io.disconnect();
	}, []);

	const pickFabric = useCallback((f, e) => {
		if (f.id === fab.id || wipe) return;
		const r = e.currentTarget.getBoundingClientRect();
		buzz([10, 40, 10]);
		timers.current.forEach(clearTimeout);
		setWipe({ f, x: r.left + r.width / 2, y: r.top + r.height / 2, key: Date.now() });
		timers.current = [
			setTimeout(() => {
				setFab(f);
				// mientras la tela cubre la pantalla, volvemos arriba para ver el cambio en la portada
				window.scrollTo({ top: 0, behavior: "instant" });
			}, 620),
			setTimeout(() => setWipe(null), 1500),
		];
	}, [fab.id, wipe]);

	const share = async () => {
		const data = { title: "BOÉ-1 Lady", text: t.tagline, url: window.location.href };
		try {
			if (navigator.share) return await navigator.share(data);
			await navigator.clipboard.writeText(data.url);
			setToast(t.copied);
			setTimeout(() => setToast(""), 2200);
		} catch { /* cancelado */ }
	};

	const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2600); };
	const scrollToCollection = () => document.getElementById("koleksiyon")?.scrollIntoView({ behavior: "smooth", block: "start" });
	const askVerify = (then) => setGate(() => then);
	const goCollection = () => {
		if (adult) return scrollToCollection();
		askVerify(scrollToCollection);
	};
	const confirmAdult = () => {
		try { sessionStorage.setItem("boe-18", "1"); } catch { /* ok */ }
		setAdult(true);
		const then = gate;
		setGate(null);
		setTimeout(() => then?.(), 60);
	};

	const links = [
		{ key: "shop", url: TRENDYOL, icon: "bag", star: true },
		{ key: "new", url: "#koleksiyon", icon: "spark", action: () => goCollection() },
		{ key: "ig", url: INSTAGRAM, icon: "instagram" },
		{ key: "love", url: INSTAGRAM, icon: "heart" },
		...(WHATSAPP ? [{ key: "wa", url: `https://wa.me/${WHATSAPP}`, icon: "whatsapp" }] : []),
	].map((l) => ({ ...l, title: t.links[l.key][0], sub: t.links[l.key][1] }));

	const size = braSize(under, bust);

	return (
		<div className={`bo fab-${fab.id} ${ready ? "ready" : ""}`} style={vars(fab)}>
			{/* ═══ PORTADA DE SATÉN ═══ */}
			<header className="bo-hero" ref={heroRef}>
				<Silk color={fab.silk} lite={fab.lite} />
				<div className="bo-hero-grain" aria-hidden="true" />

				<div className="bo-top">
					<span className="bo-pill"><i />{t.ship}</span>
					<div className="bo-top-r">
						<div className="bo-lang" role="group" aria-label="Language">
							<button type="button" className={lang === "tr" ? "on" : ""} onClick={() => setLang("tr")} aria-pressed={lang === "tr"}>TR</button>
							<button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
							<span className="bo-lang-knob" style={{ transform: `translateX(${lang === "tr" ? 0 : 100}%)` }} />
						</div>
						<button type="button" className="bo-round" onClick={share} aria-label={t.share}><Icon name="share" size={17} /></button>
					</div>
				</div>

				<div className="bo-hero-c">
					<Wordmark />
					<p className="bo-tag" key={`tag-${lang}`}>{t.tagline}</p>
					<p className="bo-hero-sub" key={`sub-${lang}`}>{t.heroSub}</p>
					{productCount > 0 && (
						<button type="button" className="bo-hero-cta" onClick={goCollection}>
							<span>{t.newCta}</span><em>18+</em><i aria-hidden="true">↓</i>
						</button>
					)}
				</div>

				<Seal text={t.seal} key={`seal-${lang}`} />
				<span className="bo-touch" aria-hidden="true"><i />{t.touch}</span>
			</header>

			<main className="bo-page">
				{/* ═══ CINTA ═══ */}
				<div className="bo-ribbon" aria-hidden="true">
					<div>{[...t.tape, ...t.tape, ...t.tape].map((x, k) => <span key={k}>{x}<i>✦</i></span>)}</div>
				</div>

				{/* ═══ SOBRES ═══ */}
				<section className="bo-sec">
					<header className="bo-sh" data-in>
						<span className="bo-sh-k">{t.lettersK}</span>
						<h2>{t.lettersT[0]} <em>{t.lettersT[1]}</em></h2>
						<p>{t.lettersN}</p>
					</header>
					<div className="bo-envs">
						{links.map((l, k) => <Envelope key={l.key} link={l} t={t} star={l.star} idx={k} />)}
					</div>
				</section>

				{/* ═══ YENİ GELENLER (lookbook 18+) ═══ */}
				{productCount > 0 && (
					<section className="bo-sec bo-look" id="koleksiyon">
						<header className="bo-sh" data-in>
							<span className="bo-sh-k">{t.lookK} · 18+</span>
							<h2>{t.lookT[0]} <em>{t.lookT[1]}</em></h2>
							<p>{t.lookN}</p>
						</header>
						<Lookbook t={t} lang={lang} verified={adult} askVerify={askVerify} onToast={showToast} />
					</section>
				)}

				{/* ═══ BEDEN BULUCU ═══ */}
				<section className="bo-sec">
					<header className="bo-sh" data-in>
						<span className="bo-sh-k">{t.fitK}</span>
						<h2>{t.fitT[0]} <em>{t.fitT[1]}</em></h2>
						<p>{t.fitN}</p>
					</header>
					<div className="bo-fit" data-in>
						<Tape label={t.under} value={under} min={60} max={110} onChange={(v) => { setUnder(v); if (bust < v + 8) setBust(v + 8); }} />
						<Tape label={t.bust} value={bust} min={70} max={130} onChange={(v) => setBust(Math.max(v, under + 8))} />
						<div className="bo-fit-res">
							<small>{t.yourSize}</small>
							<div className="bo-fit-size" key={`${size.band}${size.cup}`}>
								<b>{size.band}</b><em>{size.cup}</em>
							</div>
						</div>
						<p className="bo-fit-note">{t.fitNote}</p>
						<a className="bo-btn" href={TRENDYOL} target="_blank" rel="noreferrer">{t.fitCta} <Icon name="arrow" size={16} /></a>
					</div>
				</section>

				{/* ═══ KUMAŞ ═══ */}
				<section className="bo-sec">
					<header className="bo-sh" data-in>
						<span className="bo-sh-k">{t.fabricK}</span>
						<h2>{t.fabricT[0]} <em>{t.fabricT[1]}</em></h2>
						<p>{t.fabricN}</p>
					</header>
					<div className="bo-swatches" role="radiogroup" aria-label={t.fabricK}>
						{FABRICS.map((f) => (
							<button key={f.id} type="button" role="radio" aria-checked={fab.id === f.id}
								className={`bo-swatch ${fab.id === f.id ? "on" : ""} sw-${f.id}`} style={{ "--c": f.sw }}
								onClick={(e) => pickFabric(f, e)}>
								<span className="bo-swatch-cloth" />
								<small>{f[lang]}</small>
							</button>
						))}
					</div>
					<p className="bo-now">{t.nowWearing} <em key={fab.id + lang}>{fab[lang]}</em></p>
				</section>

				{/* ═══ BAKIM ETİKETİ ═══ */}
				<section className="bo-sec">
					<header className="bo-sh" data-in>
						<span className="bo-sh-k">{t.careK}</span>
						<h2>{t.careT[0]} <em>{t.careT[1]}</em></h2>
					</header>
					<article className="bo-label" data-in>
						<span className="bo-label-stitch" aria-hidden="true" />
						<Wordmark className="sm" />
						<ul>
							{t.care.map(([ic, txt]) => <li key={ic}><Icon name={ic} size={18} /><span>{txt}</span></li>)}
						</ul>
						<div className="bo-label-care" aria-hidden="true">
							<svg viewBox="0 0 30 24"><path d="M3 6h24l-3 14H6z" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M5 10c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0" fill="none" stroke="currentColor" strokeWidth="1.1" /><text x="15" y="18" fontSize="6" textAnchor="middle" fill="currentColor">30°</text></svg>
							<svg viewBox="0 0 30 24"><path d="M15 3L28 21H2z" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M8 8l14 14M22 8L8 22" stroke="currentColor" strokeWidth="1.3" /></svg>
							<svg viewBox="0 0 30 24"><path d="M5 18h20c0-6-4-9-10-9H9" fill="none" stroke="currentColor" strokeWidth="1.3" /><circle cx="15" cy="14.5" r="1.1" fill="currentColor" /></svg>
							<svg viewBox="0 0 30 24"><rect x="4" y="3" width="22" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" /><circle cx="15" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
							<svg viewBox="0 0 30 24"><circle cx="15" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.3" /><text x="15" y="15" fontSize="8" textAnchor="middle" fill="currentColor">P</text></svg>
						</div>
						<p className="bo-label-foot">{t.careFoot}</p>
					</article>
				</section>

				{/* ═══ CIERRE ═══ */}
				<section className="bo-final" ref={finalRef}>
					<div className="bo-final-silk" aria-hidden="true" />
					<p className="bo-final-k" data-in>{t.finalK}</p>
					<h2 data-in>{t.finalT[0]}<br /><em>{t.finalT[1]}</em></h2>
					<a className="bo-big" href={TRENDYOL} target="_blank" rel="noreferrer" data-in>
						<span className="bo-big-ic"><Icon name="bag" size={22} /></span>
						<span className="bo-big-t"><small>{t.finalBtnS}</small><b>{t.finalBtn}</b></span>
						<span className="bo-big-a"><Icon name="arrow" size={18} /></span>
					</a>
					<div className="bo-final-links" data-in>
						<a href={INSTAGRAM} target="_blank" rel="noreferrer"><Icon name="instagram" size={16} /> {IG_HANDLE}</a>
						{WHATSAPP && <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={16} /> WhatsApp</a>}
					</div>
					<footer className="bo-foot">
						<Wordmark className="xs" />
						<small>{t.foot} · {new Date().getFullYear()}</small>
					</footer>
				</section>
			</main>

			{/* ═══ BOTÓN FLOTANTE: colección + Trendyol ═══ */}
			<div className={`bo-dock ${dock ? "on" : ""}`} aria-hidden={!dock}>
				{productCount > 0 && (
					<button type="button" className="bo-dock-col" onClick={goCollection} tabIndex={dock ? 0 : -1}>
						<span className="bo-dock-dot" />
						<span>{t.dockCol}</span><em>18+</em>
					</button>
				)}
				<a className="bo-dock-shop" href={TRENDYOL} target="_blank" rel="noreferrer" tabIndex={dock ? 0 : -1}>
					<span>Trendyol</span>
					<i><Icon name="bag" size={18} /></i>
				</a>
			</div>

			{gate && <AgeGate t={t} onYes={confirmAdult} onNo={() => setGate(null)} />}

			{/* ═══ CAMBIO DE TELA ═══ */}
			{wipe && (
				<div key={wipe.key} className={`bo-wipe sw-${wipe.f.id}`} style={{ "--x": `${wipe.x}px`, "--y": `${wipe.y}px`, "--c": wipe.f.sw, color: wipe.f.id === "fildisi" || wipe.f.id === "pudra" ? wipe.f.ink : "#f8eee8" }} aria-hidden="true">
					<small>{t.fabricK}</small>
					<span>{wipe.f[lang]}</span>
				</div>
			)}

			{toast && <div className="bo-toast">{toast}</div>}
		</div>
	);
};
