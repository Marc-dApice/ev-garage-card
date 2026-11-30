/*! Bundled Lit runtime
BSD 3-Clause License

Copyright (c) 2017 Google LLC. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const O = globalThis, F = O.ShadowRoot && (O.ShadyCSS === void 0 || O.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Z = /* @__PURE__ */ Symbol(), J = /* @__PURE__ */ new WeakMap();
let de = class {
  constructor(e, t, r) {
    if (this._$cssResult$ = !0, r !== Z) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (F && e === void 0) {
      const r = t !== void 0 && t.length === 1;
      r && (e = J.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), r && J.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ve = (i) => new de(typeof i == "string" ? i : i + "", void 0, Z), pe = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((r, s, o) => r + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[o + 1], i[0]);
  return new de(t, i, Z);
}, xe = (i, e) => {
  if (F) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const r = document.createElement("style"), s = O.litNonce;
    s !== void 0 && r.setAttribute("nonce", s), r.textContent = t.cssText, i.appendChild(r);
  }
}, Q = F ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const r of e.cssRules) t += r.cssText;
  return ve(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: _e, defineProperty: ke, getOwnPropertyDescriptor: Ae, getOwnPropertyNames: Me, getOwnPropertySymbols: Ee, getPrototypeOf: Se } = Object, R = globalThis, ee = R.trustedTypes, Ce = ee ? ee.emptyScript : "", Le = R.reactiveElementPolyfillSupport, S = (i, e) => i, B = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Ce : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, e) {
  let t = i;
  switch (e) {
    case Boolean:
      t = i !== null;
      break;
    case Number:
      t = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(i);
      } catch {
        t = null;
      }
  }
  return t;
} }, ue = (i, e) => !_e(i, e), te = { attribute: !0, type: String, converter: B, reflect: !1, useDefault: !1, hasChanged: ue };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), R.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let v = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = te) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const r = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, r, t);
      s !== void 0 && ke(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, r) {
    const { get: s, set: o } = Ae(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: s, set(a) {
      const l = s?.call(this);
      o?.call(this, a), this.requestUpdate(e, l, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? te;
  }
  static _$Ei() {
    if (this.hasOwnProperty(S("elementProperties"))) return;
    const e = Se(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(S("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(S("properties"))) {
      const t = this.properties, r = [...Me(t), ...Ee(t)];
      for (const s of r) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [r, s] of t) this.elementProperties.set(r, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, r] of this.elementProperties) {
      const s = this._$Eu(t, r);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const r = new Set(e.flat(1 / 0).reverse());
      for (const s of r) t.unshift(Q(s));
    } else e !== void 0 && t.push(Q(e));
    return t;
  }
  static _$Eu(e, t) {
    const r = t.attribute;
    return r === !1 ? void 0 : typeof r == "string" ? r : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const r of t.keys()) this.hasOwnProperty(r) && (e.set(r, this[r]), delete this[r]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return xe(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, r) {
    this._$AK(e, r);
  }
  _$ET(e, t) {
    const r = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, r);
    if (s !== void 0 && r.reflect === !0) {
      const o = (r.converter?.toAttribute !== void 0 ? r.converter : B).toAttribute(t, r.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const r = this.constructor, s = r._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = r.getPropertyOptions(s), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : B;
      this._$Em = s;
      const l = a.fromAttribute(t, o.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, r, s = !1, o) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (o = this[e]), r ??= a.getPropertyOptions(e), !((r.hasChanged ?? ue)(o, t) || r.useDefault && r.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, r)))) return;
      this.C(e, t, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: r, reflect: s, wrapped: o }, a) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), o !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || r || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, o] of this._$Ep) this[s] = o;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [s, o] of r) {
        const { wrapped: a } = o, l = this[s];
        a !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, o, l);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((r) => r.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (r) {
      throw e = !1, this._$EM(), r;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
v.elementStyles = [], v.shadowRootOptions = { mode: "open" }, v[S("elementProperties")] = /* @__PURE__ */ new Map(), v[S("finalized")] = /* @__PURE__ */ new Map(), Le?.({ ReactiveElement: v }), (R.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Y = globalThis, re = (i) => i, T = Y.trustedTypes, ie = T ? T.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, ge = "$lit$", m = `lit$${Math.random().toFixed(9).slice(2)}$`, fe = "?" + m, Pe = `<${fe}>`, $ = document, C = () => $.createComment(""), L = (i) => i === null || typeof i != "object" && typeof i != "function", q = Array.isArray, He = (i) => q(i) || typeof i?.[Symbol.iterator] == "function", V = `[ 	
\f\r]`, A = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, se = /-->/g, oe = />/g, b = RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ae = /'/g, ne = /"/g, me = /^(?:script|style|textarea|title)$/i, be = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), E = be(1), u = be(2), _ = /* @__PURE__ */ Symbol.for("lit-noChange"), p = /* @__PURE__ */ Symbol.for("lit-nothing"), le = /* @__PURE__ */ new WeakMap(), y = $.createTreeWalker($, 129);
function ye(i, e) {
  if (!q(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ie !== void 0 ? ie.createHTML(e) : e;
}
const Ue = (i, e) => {
  const t = i.length - 1, r = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = A;
  for (let l = 0; l < t; l++) {
    const n = i[l];
    let h, d, c = -1, g = 0;
    for (; g < n.length && (a.lastIndex = g, d = a.exec(n), d !== null); ) g = a.lastIndex, a === A ? d[1] === "!--" ? a = se : d[1] !== void 0 ? a = oe : d[2] !== void 0 ? (me.test(d[2]) && (s = RegExp("</" + d[2], "g")), a = b) : d[3] !== void 0 && (a = b) : a === b ? d[0] === ">" ? (a = s ?? A, c = -1) : d[1] === void 0 ? c = -2 : (c = a.lastIndex - d[2].length, h = d[1], a = d[3] === void 0 ? b : d[3] === '"' ? ne : ae) : a === ne || a === ae ? a = b : a === se || a === oe ? a = A : (a = b, s = void 0);
    const f = a === b && i[l + 1].startsWith("/>") ? " " : "";
    o += a === A ? n + Pe : c >= 0 ? (r.push(h), n.slice(0, c) + ge + n.slice(c) + m + f) : n + m + (c === -2 ? l : f);
  }
  return [ye(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), r];
};
class P {
  constructor({ strings: e, _$litType$: t }, r) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const l = e.length - 1, n = this.parts, [h, d] = Ue(e, t);
    if (this.el = P.createElement(h, r), y.currentNode = this.el.content, t === 2 || t === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (s = y.nextNode()) !== null && n.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const c of s.getAttributeNames()) if (c.endsWith(ge)) {
          const g = d[a++], f = s.getAttribute(c).split(m), w = /([.?@])?(.*)/.exec(g);
          n.push({ type: 1, index: o, name: w[2], strings: f, ctor: w[1] === "." ? Oe : w[1] === "?" ? Ne : w[1] === "@" ? Te : z }), s.removeAttribute(c);
        } else c.startsWith(m) && (n.push({ type: 6, index: o }), s.removeAttribute(c));
        if (me.test(s.tagName)) {
          const c = s.textContent.split(m), g = c.length - 1;
          if (g > 0) {
            s.textContent = T ? T.emptyScript : "";
            for (let f = 0; f < g; f++) s.append(c[f], C()), y.nextNode(), n.push({ type: 2, index: ++o });
            s.append(c[g], C());
          }
        }
      } else if (s.nodeType === 8) if (s.data === fe) n.push({ type: 2, index: o });
      else {
        let c = -1;
        for (; (c = s.data.indexOf(m, c + 1)) !== -1; ) n.push({ type: 7, index: o }), c += m.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const r = $.createElement("template");
    return r.innerHTML = e, r;
  }
}
function k(i, e, t = i, r) {
  if (e === _) return e;
  let s = r !== void 0 ? t._$Co?.[r] : t._$Cl;
  const o = L(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(i), s._$AT(i, t, r)), r !== void 0 ? (t._$Co ??= [])[r] = s : t._$Cl = s), s !== void 0 && (e = k(i, s._$AS(i, e.values), s, r)), e;
}
class Ke {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: r } = this._$AD, s = (e?.creationScope ?? $).importNode(t, !0);
    y.currentNode = s;
    let o = y.nextNode(), a = 0, l = 0, n = r[0];
    for (; n !== void 0; ) {
      if (a === n.index) {
        let h;
        n.type === 2 ? h = new H(o, o.nextSibling, this, e) : n.type === 1 ? h = new n.ctor(o, n.name, n.strings, this, e) : n.type === 6 && (h = new Ie(o, this, e)), this._$AV.push(h), n = r[++l];
      }
      a !== n?.index && (o = y.nextNode(), a++);
    }
    return y.currentNode = $, s;
  }
  p(e) {
    let t = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(e, r, t), t += r.strings.length - 2) : r._$AI(e[t])), t++;
  }
}
class H {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, r, s) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = r, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = k(this, e, t), L(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== _ && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : He(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && L(this._$AH) ? this._$AA.nextSibling.data = e : this.T($.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: r } = e, s = typeof r == "number" ? this._$AC(e) : (r.el === void 0 && (r.el = P.createElement(ye(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new Ke(s, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = le.get(e.strings);
    return t === void 0 && le.set(e.strings, t = new P(e)), t;
  }
  k(e) {
    q(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let r, s = 0;
    for (const o of e) s === t.length ? t.push(r = new H(this.O(C()), this.O(C()), this, this.options)) : r = t[s], r._$AI(o), s++;
    s < t.length && (this._$AR(r && r._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const r = re(e).nextSibling;
      re(e).remove(), e = r;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class z {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, r, s, o) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = o, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = p;
  }
  _$AI(e, t = this, r, s) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) e = k(this, e, t, 0), a = !L(e) || e !== this._$AH && e !== _, a && (this._$AH = e);
    else {
      const l = e;
      let n, h;
      for (e = o[0], n = 0; n < o.length - 1; n++) h = k(this, l[r + n], t, n), h === _ && (h = this._$AH[n]), a ||= !L(h) || h !== this._$AH[n], h === p ? e = p : e !== p && (e += (h ?? "") + o[n + 1]), this._$AH[n] = h;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Oe extends z {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class Ne extends z {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class Te extends z {
  constructor(e, t, r, s, o) {
    super(e, t, r, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = k(this, e, t, 0) ?? p) === _) return;
    const r = this._$AH, s = e === p && r !== p || e.capture !== r.capture || e.once !== r.once || e.passive !== r.passive, o = e !== p && (r === p || s);
    s && this.element.removeEventListener(this.name, this, r), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ie {
  constructor(e, t, r) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    k(this, e);
  }
}
const De = Y.litHtmlPolyfillSupport;
De?.(P, H), (Y.litHtmlVersions ??= []).push("3.3.3");
const Re = (i, e, t) => {
  const r = t?.renderBefore ?? e;
  let s = r._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    r._$litPart$ = s = new H(e.insertBefore(C(), o), o, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const X = globalThis;
class x extends v {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Re(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return _;
  }
}
x._$litElement$ = !0, x.finalized = !0, X.litElementHydrateSupport?.({ LitElement: x });
const ze = X.litElementPolyfillSupport;
ze?.({ LitElement: x });
(X.litElementVersions ??= []).push("4.2.2");
const M = (i) => Math.round((i + Number.EPSILON) * 1e3) / 1e3, N = (i) => i.value == null || !Number.isFinite(i.value) ? 0 : i.unit === "W" ? i.value / 1e3 : i.value, ce = (i, e) => {
  const t = N(i) * (e ? 1 : -1);
  return Math.max(0, t);
}, Ve = (i) => {
  const e = Math.max(0, N(i.charger)), t = Math.max(0, N(i.house)), r = Math.max(0, N(i.solar)), s = ce(
    i.battery,
    i.batteryDischargePositive ?? !0
  ), o = ce(
    i.grid,
    i.gridImportPositive ?? !0
  );
  if (e === 0)
    return {
      chargerKw: 0,
      solarKw: 0,
      batteryKw: 0,
      gridKw: 0,
      unattributedKw: 0,
      stale: Object.values(i).some(
        (U) => typeof U == "object" && U?.stale
      )
    };
  const a = i.houseLoadIncludesEv === !1 ? t : Math.max(0, t - e), l = Math.max(0, r - a), n = s + o, h = Math.min(e, n), d = n > 0 ? s / n : 0, c = h * d, g = h - c, f = Math.min(
    l,
    e - h
  ), w = c + g + f;
  return {
    chargerKw: M(e),
    solarKw: M(f),
    batteryKw: M(c),
    gridKw: M(g),
    unattributedKw: M(Math.max(0, e - w)),
    stale: [
      i.charger,
      i.house,
      i.solar,
      i.battery,
      i.grid
    ].some((U) => U.stale === !0)
  };
}, I = class I extends x {
  setConfig(e) {
    this._config = e;
  }
  updateField(e, t) {
    if (!this._config) return;
    const r = structuredClone(this._config);
    e === "title" && (r.title = t), e === "vehicle.name" && (r.vehicle = { ...r.vehicle, name: t }), e === "charger.max_power_kw" && (r.charger = {
      ...r.charger,
      max_power_kw: Math.max(0, Number(t) || 0)
    }), this._config = r, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: r },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    return this._config ? E`
      <div class="notice">
        Stage 1 editor · entity selectors arrive in Stage 2
      </div>
      <label
        >Card title<input
          .value=${this._config.title ?? "EV Garage"}
          @input=${(e) => this.updateField("title", e.target.value)}
      /></label>
      <label
        >Vehicle name<input
          .value=${this._config.vehicle?.name ?? "BYD Sealion 7 Performance"}
          @input=${(e) => this.updateField("vehicle.name", e.target.value)}
      /></label>
      <label
        >Charger maximum (kW)<input
          type="number"
          min="0"
          step="0.1"
          .value=${String(this._config.charger?.max_power_kw ?? 7)}
          @input=${(e) => this.updateField("charger.max_power_kw", e.target.value)}
      /></label>
    ` : p;
  }
};
I.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, I.styles = pe`
    :host {
      display: grid;
      gap: 14px;
      padding: 8px 0;
    }
    label {
      display: grid;
      gap: 6px;
      color: var(--primary-text-color);
      font-size: 13px;
    }
    input {
      box-sizing: border-box;
      width: 100%;
      padding: 10px 12px;
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      background: var(--card-background-color);
      font: inherit;
    }
    .notice {
      padding: 10px 12px;
      color: var(--secondary-text-color);
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-color) 10%, transparent);
      font-size: 12px;
    }
  `;
let W = I;
customElements.get("ev-garage-card-editor") || customElements.define("ev-garage-card-editor", W);
const Ge = () => u`
  <g class="charger" data-testid="charger" transform="translate(495 30)">
    <rect class="charger-glow" x="-7" y="-7" width="62" height="92" rx="20"></rect>
    <rect class="charger-shell" width="48" height="76" rx="14"></rect>
    <rect class="charger-face" x="4" y="5" width="40" height="66" rx="11"></rect>
    <path class="charger-bolt" d="M27 16L17 36H24L20 53L33 29H26Z"></path>
    <rect class="charger-status" x="17" y="61" width="18" height="2.5" rx="1.25"></rect>
  </g>
`, Be = (i) => i === "solar" ? u`<g class="source-icon" aria-hidden="true">
      <circle cx="0" cy="0" r="9"></circle>
      <path d="M0-18V-13M0 13V18M-18 0H-13M13 0H18M-13-13L-9-9M9 9L13 13M13-13L9-9M-9 9L-13 13"></path>
    </g>` : i === "battery" ? u`<g class="source-icon" aria-hidden="true">
      <rect x="-14" y="-11" width="28" height="23" rx="2"></rect>
      <path d="M-5-14H5V-11M2-8L-5 2H0L-3 9L7-3H2Z"></path>
    </g>` : u`<g class="source-icon grid-icon" aria-hidden="true">
    <path d="M0-17L-11 14M0-17L11 14M-7-7H7M-10 2H10M-14 14H14M-6 14L0 4L6 14M0-17V4"></path>
  </g>`, K = [
  { at: 0, rgb: [255, 48, 48] },
  { at: 25, rgb: [255, 139, 0] },
  { at: 50, rgb: [255, 222, 0] },
  { at: 75, rgb: [164, 255, 18] },
  { at: 100, rgb: [61, 255, 20] }
], $e = (i) => Math.max(0, Math.min(100, i)), We = (i) => {
  const e = $e(i), t = K.findIndex((l) => e <= l.at);
  if (t <= 0) return `rgb(${K[0].rgb.join(", ")})`;
  const r = K[t - 1], s = K[t], o = (e - r.at) / (s.at - r.at);
  return `rgb(${r.rgb.map(
    (l, n) => Math.round(l + (s.rgb[n] - l) * o)
  ).join(", ")})`;
}, je = (i, e, t) => {
  const r = $e(i), s = t * r / 100, o = e + t - s;
  return { normalized: r, filledWidth: s, boundaryX: o };
}, tt = (i, e) => i == null || e == null || !Number.isFinite(i) || !Number.isFinite(e) || i <= 0 || e <= 0 ? null : i * 3.6 / e, Fe = (i) => ({
  charging: "Charging",
  idle: "Connected",
  paused: "Paused",
  fault: "Fault",
  unknown: "Status unknown"
})[i], Ze = ({
  name: i,
  soc: e,
  chargeState: t,
  customImage: r,
  portX: s,
  portY: o
}) => {
  const a = je(e ?? 0, 254, 300), l = We(e ?? 0), n = Fe(t), h = Math.max(0, Math.min(1, s)) * 620, d = Math.max(0, Math.min(1, o)) * 270;
  return u`
    <g class="vehicle" data-testid="vehicle" transform="translate(216 139)">
      <ellipse class="vehicle-shadow" cx="315" cy="142" rx="300" ry="118"></ellipse>
      ${r ? u`<image href=${r} x="0" y="0" width="620" height="270" preserveAspectRatio="xMidYMid meet"></image>` : u`
            <path class="car-body" d="M130 17C82 20 43 41 21 82C7 108 5 155 18 184C39 229 81 251 136 254L521 247C574 244 600 221 607 181L615 95C610 52 581 28 532 23Z"></path>
            <path class="car-bonnet" d="M127 30C86 34 55 51 37 85C25 107 24 155 36 180C53 211 83 229 126 237L183 223C169 177 169 91 187 48Z"></path>
            <path class="car-roof" d="M204 43C241 31 424 31 501 44L552 74L549 195L500 226C414 238 259 236 204 220L176 185L176 84Z"></path>
            <path class="glass-panel" d="M216 52C263 42 409 42 478 51L508 72L493 103L204 102L189 80Z"></path>
            <path class="glass-panel rear-glass" d="M204 112H501L526 137L496 183L204 182L187 156Z"></path>
            <path class="roof-spine" d="M210 106H505M359 48V218"></path>
            <path class="body-highlight" d="M64 65C87 42 117 34 158 33L522 38C564 41 587 59 595 91M62 207C91 235 125 241 177 241L523 234"></path>
            <path class="front-detail" d="M34 89C23 112 22 152 32 177L46 162L43 104Z"></path>
            <path class="headlight headlight-top" d="M43 83C54 65 70 54 91 45L69 73L51 111Z"></path>
            <path class="headlight headlight-bottom" d="M43 184C54 202 71 213 93 221L69 195L51 157Z"></path>
            <path class="tail-light" d="M594 75C607 94 608 113 607 129L596 112L587 78Z"></path>
            <path class="tail-light tail-light-bottom" d="M594 196C606 177 608 157 607 142L596 158L587 193Z"></path>
            <path class="mirror mirror-top" d="M217 36L229 5L249 0L238 38Z"></path>
            <path class="mirror mirror-bottom" d="M217 232L230 263L251 268L238 230Z"></path>
            <path class="door-line" d="M276 44L270 224M447 43L454 225"></path>
            <path class="roof-rail" d="M204 35C280 24 446 25 519 37M204 230C290 242 445 241 514 231"></path>
          `}

      <g class="vehicle-overlay" aria-label=${`${i}, ${e == null ? "state of charge unavailable" : `${e}%`}, ${n}`}>
        <text class="vehicle-name" x="404" y="98" text-anchor="middle">${i}</text>
        <text class="soc-number" x="351" y="151" text-anchor="end" fill=${l}>${e == null ? "—" : `${e}%`}</text>
        <line class="soc-separator" x1="371" x2="371" y1="117" y2="153"></line>
        <text class=${`charge-label state-${t}`} x="390" y="146">${t === "charging" ? "ϟ " : ""}${n}</text>
        <rect class="soc-track" data-testid="soc-track" x="254" y="172" width="300" height="15" rx="8"></rect>
        ${e == null ? "" : u`
              <rect
                class="soc-fill"
                data-testid="soc-fill"
                data-soc=${a.normalized}
                x=${a.boundaryX}
                y="172"
                width=${a.filledWidth}
                height="15"
                rx="8"
                fill=${l}
                style=${`--soc-color:${l}`}
              ></rect>
              <line
                class="soc-boundary"
                data-testid="soc-boundary"
                x1=${a.boundaryX}
                x2=${a.boundaryX}
                y1="169"
                y2="190"
                stroke=${l}
              ></line>
            `}
      </g>

      <g class=${`charge-port state-${t}`} data-testid="charge-port" transform=${`translate(${h} ${d})`}>
        <circle class="port-glow" r="14"></circle>
        <circle class="port-ring" r="9"></circle>
        <circle class="port-core" r="4"></circle>
      </g>
    </g>
  `;
}, we = (i) => `${i.toFixed(1)} kW`, G = (i, e, t, r, s) => {
  const o = Math.max(0.55, 3.4 - Math.min(7, t) * 0.38);
  return u`
    <g class=${`energy-source source-${i} ${t > 0 ? "is-active" : "is-inactive"}`} data-source=${i}>
      <g transform=${`translate(47 ${r})`}>${Be(i)}</g>
      <text class="source-label" x="78" y=${r - 5}>${e}</text>
      <text class="source-value" x="78" y=${r + 18}>${we(t)}</text>
      <path class="energy-cable-base" d=${s}></path>
      <path class="energy-cable-flow" d=${s} style=${`--flow-duration:${o}s`}></path>
    </g>
  `;
}, Ye = (i) => !i.present || !i.pluggedIn ? "hidden" : `state-${i.chargeState}`, qe = ({
  state: i,
  attribution: e,
  config: t,
  vehicleName: r
}) => {
  const s = t.vehicle?.port_x ?? 0.88, o = t.vehicle?.port_y ?? 0.2, a = 216 + s * 620, l = 139 + o * 270, n = `M519 106 C520 143 560 152 620 152 C705 152 ${a - 22} ${l - 45} ${a} ${l}`, h = i.maxPowerKw > 0 ? Math.min(1, Math.max(0, i.chargingPowerKw / i.maxPowerKw)) : 0, d = Math.max(0.6, 2.8 - h * 2), c = t.appearance?.show_energy_sources !== !1;
  return u`
    <svg class="garage-scene" viewBox="0 0 1000 430" role="img" aria-labelledby="garage-title garage-desc">
      <title id="garage-title">${t.title ?? "EV Garage"}</title>
      <desc id="garage-desc">${i.present ? `${r} is ${i.chargeState}` : "The vehicle is away"}.</desc>
      <defs>
        <linearGradient id="floor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0d141c"></stop>
          <stop offset="0.45" stop-color="#161e27"></stop>
          <stop offset="1" stop-color="#070c12"></stop>
        </linearGradient>
        <radialGradient id="warm-light">
          <stop offset="0" stop-color="#ffd39b" stop-opacity=".7"></stop>
          <stop offset=".38" stop-color="#ffb665" stop-opacity=".18"></stop>
          <stop offset="1" stop-color="#ff9f44" stop-opacity="0"></stop>
        </radialGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#26313d"></stop>
          <stop offset=".22" stop-color="#121920"></stop>
          <stop offset="1" stop-color="#080c11"></stop>
        </linearGradient>
        <linearGradient id="car-body" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#71839a"></stop>
          <stop offset=".2" stop-color="#2f3b4b"></stop>
          <stop offset=".52" stop-color="#111923"></stop>
          <stop offset=".78" stop-color="#2d3744"></stop>
          <stop offset="1" stop-color="#080c11"></stop>
        </linearGradient>
        <linearGradient id="car-roof" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#1c2733"></stop>
          <stop offset=".46" stop-color="#060b11"></stop>
          <stop offset="1" stop-color="#131c24"></stop>
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#2b3d4e"></stop>
          <stop offset=".45" stop-color="#050a0f"></stop>
          <stop offset="1" stop-color="#162634"></stop>
        </linearGradient>
        <filter id="vehicle-shadow" x="-30%" y="-40%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="14"></feGaussianBlur>
        </filter>
        <filter id="neon" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="blur"></feGaussianBlur>
          <feMerge><feMergeNode in="blur"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
        <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9"></feGaussianBlur>
        </filter>
        <pattern id="floor-texture" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M0 34L34 0M-8 8L8-8M26 42L42 26" stroke="#9ab0c4" stroke-opacity=".025" stroke-width="1"></path>
          <circle cx="7" cy="8" r=".7" fill="#d8e5ee" opacity=".035"></circle>
        </pattern>
        <clipPath id="garage-clip"><rect x="1" y="1" width="998" height="428" rx="20"></rect></clipPath>
      </defs>

      <g clip-path="url(#garage-clip)">
        <rect class="floor" width="1000" height="430" fill="url(#floor)"></rect>
        <rect width="1000" height="430" fill="url(#floor-texture)"></rect>
        <rect class="top-wall" x="0" y="0" width="1000" height="52" fill="url(#wall)"></rect>
        <path class="wall-edge" d="M0 52H931L952 31H1000"></path>
        <rect class="left-wall" x="0" y="0" width="16" height="430"></rect>
        <rect class="garage-door" x="936" y="0" width="64" height="430"></rect>
        ${[946, 958, 970, 982, 994].map((g) => u`<path class="door-panel" d=${`M${g} 0V430`}></path>`)}
        <path class="door-rail" d="M934 0V430"></path>
        <path class="door-light" d="M944 47L968 22M944 377L968 401"></path>

        <ellipse class="light-pool" cx="323" cy="63" rx="105" ry="98" fill="url(#warm-light)"></ellipse>
        <ellipse class="light-pool" cx="702" cy="63" rx="105" ry="98" fill="url(#warm-light)"></ellipse>
        <g class="ceiling-light" transform="translate(323 38)"><ellipse rx="16" ry="4"></ellipse></g>
        <g class="ceiling-light" transform="translate(702 38)"><ellipse rx="16" ry="4"></ellipse></g>

        ${c ? u`
              <g class="energy-network" data-testid="energy-network">
                ${G("solar", "Solar", e.solarKw, 93, "M144 93H205C229 93 230 112 257 112H488")}
                ${G("battery", "Battery", e.batteryKw, 148, "M144 148H213C235 148 231 112 265 112H488")}
                ${G("grid", "Grid", e.gridKw, 203, "M144 203H201C238 203 223 112 272 112H488")}
                ${e.unattributedKw > 0 ? u`<text class="unattributed" x="34" y="233">${we(e.unattributedKw)} unattributed</text>` : ""}
              </g>
            ` : ""}

        ${Ge()}

        <g class=${`vehicle-cable ${Ye(i)}`} data-testid="vehicle-cable">
          <path class="vehicle-cable-base" d=${n}></path>
          <path class="vehicle-cable-flow" d=${n} style=${`--cable-duration:${d}s`}></path>
        </g>

        ${i.present ? Ze({
    name: r,
    soc: i.soc,
    chargeState: i.chargeState,
    customImage: t.vehicle?.image,
    portX: s,
    portY: o
  }) : u`
              <g class="empty-garage" data-testid="empty-garage">
                <text x="560" y="235" text-anchor="middle">Vehicle away</text>
                <text class="empty-subtitle" x="560" y="258" text-anchor="middle">Garage is empty · metrics remain available</text>
              </g>
            `}

        ${e.stale ? u`<text class="stale-badge" x="25" y="402">STALE ENERGY DATA</text>` : ""}
      </g>
      <rect class="scene-border" x="1" y="1" width="998" height="428" rx="20"></rect>
    </svg>
  `;
}, Xe = pe`
  :host {
    display: block;
    color: #f6f9fc;
    font-family: var(
      --ha-card-header-font-family,
      Inter,
      ui-sans-serif,
      system-ui,
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      sans-serif
    );
    container-type: inline-size;
  }

  * {
    box-sizing: border-box;
  }

  .card {
    overflow: hidden;
    border: 1px solid
      color-mix(in srgb, var(--primary-color, #82cfff) 70%, #fff);
    border-radius: var(--ha-card-border-radius, 22px);
    background: #070c12;
    box-shadow:
      0 0 0 1px rgb(114 190 255 / 16%),
      0 0 18px rgb(66 155 255 / 14%),
      0 18px 55px rgb(0 0 0 / 48%);
  }

  .garage-scene {
    display: block;
    width: 100%;
    height: auto;
    min-height: 310px;
    background: #080d13;
  }

  .scene-border {
    fill: none;
    stroke: #8ac9ff;
    stroke-opacity: 0.62;
    stroke-width: 1;
  }

  .top-wall {
    filter: drop-shadow(0 9px 8px rgb(0 0 0 / 65%));
  }

  .wall-edge {
    fill: none;
    stroke: #586878;
    stroke-opacity: 0.45;
    stroke-width: 2;
  }

  .left-wall {
    fill: #0a1118;
    stroke: #263848;
  }

  .garage-door {
    fill: #263444;
    stroke: #6587a8;
    stroke-opacity: 0.6;
  }

  .door-panel {
    fill: none;
    stroke: #070b10;
    stroke-width: 2;
    opacity: 0.75;
  }

  .door-rail {
    fill: none;
    stroke: #020407;
    stroke-width: 8;
    filter: drop-shadow(-5px 0 6px #000);
  }

  .door-light {
    fill: none;
    stroke: #ffb65d;
    stroke-width: 5;
    filter: url(#neon);
  }

  .ceiling-light ellipse {
    fill: #fff;
    stroke: #ffb563;
    stroke-width: 2;
    filter: url(#neon);
  }

  .energy-source {
    color: #8bd5ff;
  }

  .source-solar {
    color: #ffd400;
  }

  .source-battery {
    color: #63ff2c;
  }

  .source-grid {
    color: #19d5ff;
  }

  .source-icon {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.3;
    stroke-linecap: round;
    stroke-linejoin: round;
    filter: drop-shadow(0 0 4px currentColor);
  }

  .source-battery .source-icon path:nth-child(2) {
    fill: currentColor;
    stroke: none;
  }

  .grid-icon {
    stroke-width: 1.7;
  }

  .source-label {
    fill: #eaf1f7;
    font-size: 13px;
    font-weight: 520;
  }

  .source-value {
    fill: #f9fbfd;
    font-size: 17px;
    font-weight: 690;
    letter-spacing: 0.3px;
  }

  .energy-cable-base,
  .energy-cable-flow {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .energy-cable-base {
    stroke: currentColor;
    stroke-width: 6;
    opacity: 0.23;
  }

  .energy-cable-flow {
    stroke: currentColor;
    stroke-width: 4;
    stroke-dasharray: 3 30;
    filter: url(#neon);
    animation: energy-flow var(--flow-duration, 2s) linear infinite;
  }

  .energy-source.is-inactive .energy-cable-base,
  .energy-source.is-inactive .energy-cable-flow {
    opacity: 0.14;
    animation: none;
    filter: none;
  }

  .energy-source.is-inactive .source-icon,
  .energy-source.is-inactive .source-value {
    opacity: 0.38;
    filter: none;
  }

  .unattributed {
    fill: #ffb86b;
    font-size: 9px;
    letter-spacing: 0.3px;
  }

  @keyframes energy-flow {
    to {
      stroke-dashoffset: -66;
    }
  }

  .charger-glow {
    fill: #4dff23;
    opacity: 0.18;
    filter: url(#soft-glow);
  }

  .charger-shell {
    fill: #a8b0ba;
    stroke: #e4eef7;
    stroke-width: 1.2;
    filter: drop-shadow(0 5px 8px #000);
  }

  .charger-face {
    fill: #070d12;
    stroke: #354552;
  }

  .charger-bolt,
  .charger-status {
    fill: #66ff25;
    filter: url(#neon);
  }

  .vehicle-cable {
    color: #a5afba;
  }

  .vehicle-cable.hidden {
    display: none;
  }

  .vehicle-cable.state-charging {
    color: #52ff20;
  }

  .vehicle-cable.state-paused {
    color: #ffb82e;
  }

  .vehicle-cable.state-fault {
    color: #ff3d3d;
  }

  .vehicle-cable.state-unknown {
    color: #9aa7b2;
  }

  .vehicle-cable-base,
  .vehicle-cable-flow {
    fill: none;
    stroke-linecap: round;
  }

  .vehicle-cable-base {
    stroke: currentColor;
    stroke-width: 6;
    opacity: 0.58;
  }

  .vehicle-cable-flow {
    stroke: currentColor;
    stroke-width: 4;
    stroke-dasharray: 5 24;
  }

  .vehicle-cable.state-charging .vehicle-cable-flow {
    filter: url(#neon);
    animation: cable-flow var(--cable-duration, 1.1s) linear infinite;
  }

  .vehicle-cable:not(.state-charging) .vehicle-cable-flow {
    display: none;
  }

  @keyframes cable-flow {
    to {
      stroke-dashoffset: -58;
    }
  }

  .vehicle-shadow {
    fill: #000;
    opacity: 0.7;
    filter: url(#vehicle-shadow);
  }

  .car-body {
    fill: url(#car-body);
    stroke: #94a8bc;
    stroke-width: 1.4;
    filter: drop-shadow(0 6px 8px #000);
  }

  .car-bonnet {
    fill: #273444;
    stroke: #6f8296;
    stroke-width: 1;
  }

  .car-roof {
    fill: url(#car-roof);
    stroke: #8799aa;
    stroke-width: 1.2;
  }

  .glass-panel {
    fill: url(#glass);
    stroke: #607486;
    stroke-width: 1;
  }

  .rear-glass {
    opacity: 0.88;
  }

  .roof-spine,
  .door-line {
    fill: none;
    stroke: #718494;
    stroke-width: 0.8;
    opacity: 0.55;
  }

  .body-highlight {
    fill: none;
    stroke: #d8e6f3;
    stroke-width: 1.2;
    opacity: 0.7;
  }

  .front-detail {
    fill: #101922;
    stroke: #6c8092;
  }

  .headlight {
    fill: #dff7ff;
    stroke: #84d8ff;
    stroke-width: 2;
    filter: url(#neon);
  }

  .tail-light {
    fill: none;
    stroke: #ff3030;
    stroke-width: 4;
    filter: url(#neon);
  }

  .mirror {
    fill: #25313e;
    stroke: #9badbd;
    stroke-width: 1.2;
  }

  .roof-rail {
    fill: none;
    stroke: #cbd7e2;
    stroke-width: 2;
    opacity: 0.7;
  }

  .vehicle-overlay {
    pointer-events: none;
  }

  .vehicle-name {
    fill: #f6f8fb;
    font-size: 17px;
    font-weight: 500;
    letter-spacing: 0.1px;
    paint-order: stroke;
    stroke: rgb(0 0 0 / 55%);
    stroke-width: 3px;
  }

  .soc-number {
    font-size: 38px;
    font-weight: 720;
    paint-order: stroke;
    stroke: rgb(0 0 0 / 55%);
    stroke-width: 3px;
  }

  .soc-separator {
    stroke: #e7edf3;
    stroke-width: 1;
  }

  .charge-label {
    fill: #cbd5de;
    font-size: 17px;
    font-weight: 650;
    paint-order: stroke;
    stroke: rgb(0 0 0 / 70%);
    stroke-width: 3px;
  }

  .charge-label.state-charging {
    fill: #68ff28;
  }

  .charge-label.state-paused {
    fill: #ffbd39;
  }

  .charge-label.state-fault {
    fill: #ff5555;
  }

  .soc-track {
    fill: #161d24;
    stroke: #dfe7ee;
    stroke-width: 1;
  }

  .soc-fill {
    filter: drop-shadow(0 0 7px var(--soc-color));
  }

  .soc-boundary {
    stroke-width: 2.5;
    filter: url(#neon);
  }

  .charge-port .port-glow {
    fill: currentColor;
    opacity: 0.28;
    filter: url(#soft-glow);
  }

  .charge-port .port-ring {
    fill: #06100a;
    stroke: currentColor;
    stroke-width: 3;
    filter: url(#neon);
  }

  .charge-port .port-core {
    fill: currentColor;
  }

  .charge-port.state-charging {
    color: #52ff20;
  }

  .charge-port.state-idle,
  .charge-port.state-unknown {
    color: #aab5bf;
  }

  .charge-port.state-paused {
    color: #ffb82e;
  }

  .charge-port.state-fault {
    color: #ff3d3d;
  }

  .empty-garage text {
    fill: #bac8d4;
    font-size: 22px;
    font-weight: 600;
  }

  .empty-garage .empty-subtitle {
    fill: #718291;
    font-size: 12px;
    font-weight: 450;
  }

  .stale-badge {
    fill: #ffc064;
    font-size: 9px;
    letter-spacing: 1px;
  }

  .metrics {
    display: grid;
    grid-template-columns: repeat(var(--tile-count, 7), minmax(108px, 1fr));
    gap: 0;
    min-height: 78px;
    margin: -1px 8px 8px;
    border: 1px solid rgb(139 191 230 / 48%);
    border-radius: 17px;
    background: linear-gradient(
      180deg,
      rgb(19 28 37 / 96%),
      rgb(7 13 19 / 98%)
    );
    box-shadow: inset 0 1px rgb(255 255 255 / 5%);
  }

  .metric {
    position: relative;
    display: grid;
    grid-template-columns: 34px 1fr;
    gap: 8px;
    align-items: center;
    min-width: 0;
    padding: 13px 12px;
    color: inherit;
    border: 0;
    background: transparent;
    text-align: left;
    font: inherit;
  }

  .metric + .metric::before {
    content: "";
    position: absolute;
    inset: 17px auto 17px 0;
    width: 1px;
    background: linear-gradient(transparent, #7892a8, transparent);
    opacity: 0.8;
  }

  button.metric[aria-disabled="false"] {
    cursor: pointer;
  }

  button.metric[aria-disabled="false"]:hover {
    background: rgb(112 189 255 / 8%);
  }

  .metric-icon {
    display: grid;
    width: 32px;
    height: 32px;
    place-items: center;
    color: #85d5ff;
    font-size: 27px;
    line-height: 1;
    filter: drop-shadow(0 0 4px rgb(83 190 255 / 28%));
  }

  .metric-copy {
    display: grid;
    gap: 4px;
    min-width: 0;
  }

  .metric-label {
    overflow: hidden;
    color: #e7edf3;
    font-size: 11px;
    line-height: 1;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .metric-value {
    overflow: hidden;
    color: #69ff2b;
    font-size: 16px;
    font-weight: 680;
    line-height: 1.1;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .metric[data-state="fault"] .metric-value,
  .metric[data-state="off"] .metric-value {
    color: #ff6363;
  }

  .metric[data-state="paused"] .metric-value,
  .metric[data-state="unknown"] .metric-value {
    color: #ffc25a;
  }

  :host([data-motion-paused]) .energy-cable-flow,
  :host([data-motion-paused]) .vehicle-cable-flow {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    .energy-cable-flow,
    .vehicle-cable-flow {
      animation: none !important;
    }
  }

  @container (max-width: 720px) {
    .garage-scene {
      min-height: 0;
    }

    .metrics {
      grid-template-columns: repeat(2, 1fr);
      margin-top: 0;
    }

    .metric:nth-child(odd)::before {
      display: none;
    }
  }

  @container (max-width: 420px) {
    .card {
      border-radius: 16px;
    }

    .metrics {
      margin: 0 5px 5px;
      border-radius: 12px;
    }

    .metric {
      min-height: 66px;
      padding: 10px;
    }
  }
`, Je = {
  soc: 62,
  present: !0,
  pluggedIn: !0,
  chargeState: "charging",
  chargingPowerKw: 7,
  maxPowerKw: 7,
  solarGenerationKw: 5,
  batteryDischargeKw: 4,
  gridImportKw: 2,
  houseLoadKw: 11,
  demandWindow: !0,
  location: "Home",
  rangeKm: 346,
  timeToFull: "3 h 15 m",
  unavailable: []
}, he = [
  "location",
  "plugged_in",
  "charging",
  "soc",
  "charge_rate",
  "time_to_full",
  "remaining_range"
], D = class D extends x {
  constructor() {
    super(...arguments), this.demoState = { ...Je }, this.syncMotion = (e = !0) => {
      const t = this._config?.appearance?.animations !== !1;
      this.toggleAttribute(
        "data-motion-paused",
        !t || document.hidden || !e
      );
    }, this.syncDocumentVisibility = () => this.syncMotion();
  }
  static getConfigElement() {
    return document.createElement("ev-garage-card-editor");
  }
  static getStubConfig() {
    return {
      type: "custom:ev-garage-card",
      title: "EV Garage",
      vehicle: {
        profile: "byd-sealion-7-performance",
        name: "BYD Sealion 7 Performance",
        battery_capacity_kwh: 82.5
      },
      charger: { profile: "generic-wall-charger", max_power_kw: 7 },
      appearance: {
        animations: !0,
        show_energy_sources: !0,
        show_metric_tiles: !0
      },
      metrics: [...he]
    };
  }
  static getGridOptions() {
    return { rows: 6, columns: 12, min_rows: 4, min_columns: 6 };
  }
  setConfig(e) {
    if (!e || e.type !== "custom:ev-garage-card")
      throw new Error("EV Garage Card requires type: custom:ev-garage-card");
    if (e.vehicle?.port_x != null && (e.vehicle.port_x < 0 || e.vehicle.port_x > 1))
      throw new Error("vehicle.port_x must be between 0 and 1");
    if (e.vehicle?.port_y != null && (e.vehicle.port_y < 0 || e.vehicle.port_y > 1))
      throw new Error("vehicle.port_y must be between 0 and 1");
    if (e.charger?.max_power_kw != null && e.charger.max_power_kw < 0)
      throw new Error("charger.max_power_kw cannot be negative");
    this._config = structuredClone(e);
  }
  getCardSize() {
    return 7;
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("visibilitychange", this.syncDocumentVisibility), typeof IntersectionObserver < "u" && (this.visibilityObserver = new IntersectionObserver(
      ([e]) => this.syncMotion(e?.isIntersecting ?? !0),
      { threshold: 0.01 }
    ), this.visibilityObserver.observe(this));
  }
  disconnectedCallback() {
    document.removeEventListener(
      "visibilitychange",
      this.syncDocumentVisibility
    ), this.visibilityObserver?.disconnect(), this.visibilityObserver = void 0, super.disconnectedCallback();
  }
  openMoreInfo(e) {
    if (!e) return;
    const t = this._config?.entities?.[e], r = typeof t == "string" ? t : t?.entity;
    r && this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId: r },
        bubbles: !0,
        composed: !0
      })
    );
  }
  metrics(e) {
    const t = e.soc == null || e.unavailable.includes("soc") ? "Unavailable" : `${e.soc}%`, r = e.unavailable.includes("power") ? "Unavailable" : `${e.chargingPowerKw.toFixed(1)} kW`;
    return [
      {
        key: "vehicle",
        label: "Vehicle",
        value: this._config?.vehicle?.name ?? "BYD Sealion 7 Performance",
        icon: "◇"
      },
      {
        key: "location",
        label: "Location",
        value: e.unavailable.includes("location") ? "Unknown" : e.location,
        icon: "⌖",
        entityKey: "vehicle_location",
        state: e.unavailable.includes("location") ? "unknown" : "on"
      },
      {
        key: "plugged_in",
        label: "Plugged in",
        value: e.pluggedIn ? "Yes" : "No",
        icon: "♧",
        entityKey: "plugged_in",
        state: e.pluggedIn ? "on" : "off"
      },
      {
        key: "charging",
        label: "Charging",
        value: e.chargeState === "charging" ? "On" : e.chargeState[0].toUpperCase() + e.chargeState.slice(1),
        icon: "ϟ",
        entityKey: "charging_status",
        state: e.chargeState
      },
      {
        key: "soc",
        label: "State of charge",
        value: t,
        icon: "▯",
        entityKey: "vehicle_soc",
        state: e.soc == null ? "unknown" : "on"
      },
      {
        key: "charge_rate",
        label: "Charge rate",
        value: r,
        icon: "↻",
        entityKey: "charging_power",
        state: e.unavailable.includes("power") ? "unknown" : e.chargeState
      },
      {
        key: "charger_max",
        label: "Charger maximum",
        value: `${e.maxPowerKw.toFixed(1)} kW`,
        icon: "↟"
      },
      {
        key: "time_to_full",
        label: "Time to 100%",
        value: e.timeToFull ?? "Unavailable",
        icon: "◷",
        entityKey: "time_to_full",
        state: e.timeToFull ? "on" : "unknown"
      },
      {
        key: "remaining_range",
        label: "Range (est.)",
        value: e.rangeKm == null ? "Unavailable" : `${e.rangeKm} km`,
        icon: "▱",
        entityKey: "remaining_range",
        state: e.rangeKm == null ? "unknown" : "on"
      },
      {
        key: "demand_window",
        label: "Demand window",
        value: e.demandWindow ? "Active" : "Inactive",
        icon: "◉",
        entityKey: "demand_window",
        state: e.demandWindow ? "on" : "off"
      }
    ];
  }
  renderMetric(e) {
    const r = !!(e.entityKey ? this._config?.entities?.[e.entityKey] : void 0);
    return E`
      <button
        class="metric"
        type="button"
        data-metric=${e.key}
        data-state=${e.state ?? "on"}
        aria-disabled=${String(!r)}
        @click=${() => this.openMoreInfo(e.entityKey)}
      >
        <span class="metric-icon" aria-hidden="true">${e.icon}</span>
        <span class="metric-copy"
          ><span class="metric-label">${e.label}</span
          ><span class="metric-value">${e.value}</span></span
        >
      </button>
    `;
  }
  render() {
    if (!this._config)
      return E`<div class="card">EV Garage Card is not configured.</div>`;
    const e = {
      ...this.demoState,
      maxPowerKw: this.demoState.maxPowerKw || this._config.charger?.max_power_kw || 7
    }, t = Ve({
      charger: {
        value: e.unavailable.includes("power") ? null : e.chargingPowerKw,
        unit: "kW"
      },
      house: { value: e.houseLoadKw, unit: "kW" },
      solar: { value: e.solarGenerationKw, unit: "kW" },
      battery: { value: e.batteryDischargeKw, unit: "kW" },
      grid: { value: e.gridImportKw, unit: "kW" },
      houseLoadIncludesEv: !0,
      batteryDischargePositive: !0,
      gridImportPositive: !0
    }), r = this._config.metrics ?? he, s = this.metrics(e), o = r.map((l) => s.find((n) => n.key === l)).filter((l) => !!l), a = this._config.vehicle?.name ?? "BYD Sealion 7 Performance";
    return E`
      <article class="card" aria-label=${this._config.title ?? "EV Garage"}>
        ${qe({ state: e, attribution: t, config: this._config, vehicleName: a })}
        ${this._config.appearance?.show_metric_tiles === !1 ? p : E`<div
                class="metrics"
                style=${`--tile-count:${Math.max(1, o.length)}`}
                data-testid="metrics"
              >
                ${o.map((l) => this.renderMetric(l))}
              </div>`}
      </article>
    `;
  }
};
D.properties = {
  hass: { attribute: !1 },
  demoState: { attribute: !1 },
  _config: { state: !0 }
}, D.styles = Xe;
let j = D;
customElements.get("ev-garage-card") || customElements.define("ev-garage-card", j);
window.customCards = window.customCards ?? [];
window.customCards.some((i) => i.type === "ev-garage-card") || window.customCards.push({
  type: "ev-garage-card",
  name: "EV Garage Card",
  description: "A premium, manufacturer-independent EV garage visualisation.",
  preview: !0,
  documentationURL: "https://github.com/Marc-dApice/ev-garage-card"
});
export {
  Je as DEFAULT_DEMO_STATE,
  j as EvGarageCard,
  Ve as attributeEvEnergy,
  $e as clampSoc,
  tt as pulseIntervalSeconds,
  We as socColor,
  je as socGeometry,
  N as toKilowatts
};
