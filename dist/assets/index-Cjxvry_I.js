(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]')) s(r);
  new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList")
        for (const o of i.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && s(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(r) {
    const i = {};
    return (
      r.integrity && (i.integrity = r.integrity),
      r.referrerPolicy && (i.referrerPolicy = r.referrerPolicy),
      r.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : r.crossOrigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function s(r) {
    if (r.ep) return;
    r.ep = !0;
    const i = n(r);
    fetch(r.href, i);
  }
})();
function Ps(e) {
  const t = Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const pe = {},
  Vt = [],
  st = () => {},
  Or = () => !1,
  Wn = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
  Ls = (e) => e.startsWith("onUpdate:"),
  xe = Object.assign,
  Os = (e, t) => {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
  },
  io = Object.prototype.hasOwnProperty,
  he = (e, t) => io.call(e, t),
  q = Array.isArray,
  Wt = (e) => Kn(e) === "[object Map]",
  Dr = (e) => Kn(e) === "[object Set]",
  te = (e) => typeof e == "function",
  Ee = (e) => typeof e == "string",
  wt = (e) => typeof e == "symbol",
  me = (e) => e !== null && typeof e == "object",
  Rr = (e) => (me(e) || te(e)) && te(e.then) && te(e.catch),
  Mr = Object.prototype.toString,
  Kn = (e) => Mr.call(e),
  oo = (e) => Kn(e).slice(8, -1),
  Nr = (e) => Kn(e) === "[object Object]",
  zn = (e) =>
    Ee(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
  rn = Ps(
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted",
  ),
  Gn = (e) => {
    const t = Object.create(null);
    return (n) => t[n] || (t[n] = e(n));
  },
  lo = /-\w/g,
  ft = Gn((e) => e.replace(lo, (t) => t.slice(1).toUpperCase())),
  ao = /\B([A-Z])/g,
  Et = Gn((e) => e.replace(ao, "-$1").toLowerCase()),
  jr = Gn((e) => e.charAt(0).toUpperCase() + e.slice(1)),
  as = Gn((e) => (e ? `on${jr(e)}` : "")),
  Oe = (e, t) => !Object.is(e, t),
  Qn = (e, ...t) => {
    for (let n = 0; n < e.length; n++) e[n](...t);
  },
  Jr = (e, t, n, s = !1) => {
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      writable: s,
      value: n,
    });
  },
  Ds = (e) => {
    const t = parseFloat(e);
    return isNaN(t) ? e : t;
  },
  co = (e) => {
    const t = Ee(e) ? Number(e) : NaN;
    return isNaN(t) ? e : t;
  };
let Xs;
const qn = () =>
  Xs ||
  (Xs =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
        ? self
        : typeof window < "u"
          ? window
          : typeof global < "u"
            ? global
            : {});
function Xn(e) {
  if (q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n],
        r = Ee(s) ? po(s) : Xn(s);
      if (r) for (const i in r) t[i] = r[i];
    }
    return t;
  } else if (Ee(e) || me(e)) return e;
}
const uo = /;(?![^(]*\))/g,
  fo = /:([^]+)/,
  Ao = /\/\*[^]*?\*\//g;
function po(e) {
  const t = {};
  return (
    e
      .replace(Ao, "")
      .split(uo)
      .forEach((n) => {
        if (n) {
          const s = n.split(fo);
          s.length > 1 && (t[s[0].trim()] = s[1].trim());
        }
      }),
    t
  );
}
function Ct(e) {
  let t = "";
  if (Ee(e)) t = e;
  else if (q(e))
    for (let n = 0; n < e.length; n++) {
      const s = Ct(e[n]);
      s && (t += s + " ");
    }
  else if (me(e)) for (const n in e) e[n] && (t += n + " ");
  return t.trim();
}
const ho =
    "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",
  go = Ps(ho);
function Hr(e) {
  return !!e || e === "";
}
const Ur = (e) => !!(e && e.__v_isRef === !0),
  Ge = (e) =>
    Ee(e)
      ? e
      : e == null
        ? ""
        : q(e) || (me(e) && (e.toString === Mr || !te(e.toString)))
          ? Ur(e)
            ? Ge(e.value)
            : JSON.stringify(e, Vr, 2)
          : String(e),
  Vr = (e, t) =>
    Ur(t)
      ? Vr(e, t.value)
      : Wt(t)
        ? {
            [`Map(${t.size})`]: [...t.entries()].reduce(
              (n, [s, r], i) => ((n[cs(s, i) + " =>"] = r), n),
              {},
            ),
          }
        : Dr(t)
          ? { [`Set(${t.size})`]: [...t.values()].map((n) => cs(n)) }
          : wt(t)
            ? cs(t)
            : me(t) && !q(t) && !Nr(t)
              ? String(t)
              : t,
  cs = (e, t = "") => {
    var n;
    return wt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e;
  };
let Pe;
class vo {
  constructor(t = !1) {
    ((this.detached = t),
      (this._active = !0),
      (this._on = 0),
      (this.effects = []),
      (this.cleanups = []),
      (this._isPaused = !1),
      (this.parent = Pe),
      !t &&
        Pe &&
        (this.index = (Pe.scopes || (Pe.scopes = [])).push(this) - 1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].pause();
    }
  }
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Pe;
      try {
        return ((Pe = this), t());
      } finally {
        Pe = n;
      }
    }
  }
  on() {
    ++this._on === 1 && ((this.prevScope = Pe), (Pe = this));
  }
  off() {
    this._on > 0 &&
      --this._on === 0 &&
      ((Pe = this.prevScope), (this.prevScope = void 0));
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++) this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (((this.cleanups.length = 0), this.scopes)) {
        for (n = 0, s = this.scopes.length; n < s; n++) this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r &&
          r !== this &&
          ((this.parent.scopes[this.index] = r), (r.index = this.index));
      }
      this.parent = void 0;
    }
  }
}
function Wr() {
  return Pe;
}
let _e;
const us = new WeakSet();
class Kr {
  constructor(t) {
    ((this.fn = t),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 5),
      (this.next = void 0),
      (this.cleanup = void 0),
      (this.scheduler = void 0),
      Pe && Pe.active && Pe.effects.push(this));
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 &&
      ((this.flags &= -65), us.has(this) && (us.delete(this), this.trigger()));
  }
  notify() {
    (this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || Gr(this);
  }
  run() {
    if (!(this.flags & 1)) return this.fn();
    ((this.flags |= 2), Ys(this), qr(this));
    const t = _e,
      n = qe;
    ((_e = this), (qe = !0));
    try {
      return this.fn();
    } finally {
      (Xr(this), (_e = t), (qe = n), (this.flags &= -3));
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep) Ns(t);
      ((this.deps = this.depsTail = void 0),
        Ys(this),
        this.onStop && this.onStop(),
        (this.flags &= -2));
    }
  }
  trigger() {
    this.flags & 64
      ? us.add(this)
      : this.scheduler
        ? this.scheduler()
        : this.runIfDirty();
  }
  runIfDirty() {
    ws(this) && this.run();
  }
  get dirty() {
    return ws(this);
  }
}
let zr = 0,
  on,
  ln;
function Gr(e, t = !1) {
  if (((e.flags |= 8), t)) {
    ((e.next = ln), (ln = e));
    return;
  }
  ((e.next = on), (on = e));
}
function Rs() {
  zr++;
}
function Ms() {
  if (--zr > 0) return;
  if (ln) {
    let t = ln;
    for (ln = void 0; t; ) {
      const n = t.next;
      ((t.next = void 0), (t.flags &= -9), (t = n));
    }
  }
  let e;
  for (; on; ) {
    let t = on;
    for (on = void 0; t; ) {
      const n = t.next;
      if (((t.next = void 0), (t.flags &= -9), t.flags & 1))
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function qr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    ((t.version = -1),
      (t.prevActiveLink = t.dep.activeLink),
      (t.dep.activeLink = t));
}
function Xr(e) {
  let t,
    n = e.depsTail,
    s = n;
  for (; s; ) {
    const r = s.prevDep;
    (s.version === -1 ? (s === n && (n = r), Ns(s), mo(s)) : (t = s),
      (s.dep.activeLink = s.prevActiveLink),
      (s.prevActiveLink = void 0),
      (s = r));
  }
  ((e.deps = t), (e.depsTail = n));
}
function ws(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (
      t.dep.version !== t.version ||
      (t.dep.computed && (Yr(t.dep.computed) || t.dep.version !== t.version))
    )
      return !0;
  return !!e._dirty;
}
function Yr(e) {
  if (
    (e.flags & 4 && !(e.flags & 16)) ||
    ((e.flags &= -17), e.globalVersion === An) ||
    ((e.globalVersion = An),
    !e.isSSR && e.flags & 128 && ((!e.deps && !e._dirty) || !ws(e)))
  )
    return;
  e.flags |= 2;
  const t = e.dep,
    n = _e,
    s = qe;
  ((_e = e), (qe = !0));
  try {
    qr(e);
    const r = e.fn(e._value);
    (t.version === 0 || Oe(r, e._value)) &&
      ((e.flags |= 128), (e._value = r), t.version++);
  } catch (r) {
    throw (t.version++, r);
  } finally {
    ((_e = n), (qe = s), Xr(e), (e.flags &= -3));
  }
}
function Ns(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: r } = e;
  if (
    (s && ((s.nextSub = r), (e.prevSub = void 0)),
    r && ((r.prevSub = s), (e.nextSub = void 0)),
    n.subs === e && ((n.subs = s), !s && n.computed))
  ) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep) Ns(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function mo(e) {
  const { prevDep: t, nextDep: n } = e;
  (t && ((t.nextDep = n), (e.prevDep = void 0)),
    n && ((n.prevDep = t), (e.nextDep = void 0)));
}
let qe = !0;
const Zr = [];
function At() {
  (Zr.push(qe), (qe = !1));
}
function dt() {
  const e = Zr.pop();
  qe = e === void 0 ? !0 : e;
}
function Ys(e) {
  const { cleanup: t } = e;
  if (((e.cleanup = void 0), t)) {
    const n = _e;
    _e = void 0;
    try {
      t();
    } finally {
      _e = n;
    }
  }
}
let An = 0;
class _o {
  constructor(t, n) {
    ((this.sub = t),
      (this.dep = n),
      (this.version = n.version),
      (this.nextDep =
        this.prevDep =
        this.nextSub =
        this.prevSub =
        this.prevActiveLink =
          void 0));
  }
}
class Yn {
  constructor(t) {
    ((this.computed = t),
      (this.version = 0),
      (this.activeLink = void 0),
      (this.subs = void 0),
      (this.map = void 0),
      (this.key = void 0),
      (this.sc = 0),
      (this.__v_skip = !0));
  }
  track(t) {
    if (!_e || !qe || _e === this.computed) return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== _e)
      ((n = this.activeLink = new _o(_e, this)),
        _e.deps
          ? ((n.prevDep = _e.depsTail),
            (_e.depsTail.nextDep = n),
            (_e.depsTail = n))
          : (_e.deps = _e.depsTail = n),
        ei(n));
    else if (n.version === -1 && ((n.version = this.version), n.nextDep)) {
      const s = n.nextDep;
      ((s.prevDep = n.prevDep),
        n.prevDep && (n.prevDep.nextDep = s),
        (n.prevDep = _e.depsTail),
        (n.nextDep = void 0),
        (_e.depsTail.nextDep = n),
        (_e.depsTail = n),
        _e.deps === n && (_e.deps = s));
    }
    return n;
  }
  trigger(t) {
    (this.version++, An++, this.notify(t));
  }
  notify(t) {
    Rs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ms();
    }
  }
}
function ei(e) {
  if ((e.dep.sc++, e.sub.flags & 4)) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep) ei(s);
    }
    const n = e.dep.subs;
    (n !== e && ((e.prevSub = n), n && (n.nextSub = e)), (e.dep.subs = e));
  }
}
const Ln = new WeakMap(),
  Pt = Symbol(""),
  Es = Symbol(""),
  dn = Symbol("");
function Be(e, t, n) {
  if (qe && _e) {
    let s = Ln.get(e);
    s || Ln.set(e, (s = new Map()));
    let r = s.get(n);
    (r || (s.set(n, (r = new Yn())), (r.map = s), (r.key = n)), r.track());
  }
}
function ct(e, t, n, s, r, i) {
  const o = Ln.get(e);
  if (!o) {
    An++;
    return;
  }
  const l = (c) => {
    c && c.trigger();
  };
  if ((Rs(), t === "clear")) o.forEach(l);
  else {
    const c = q(e),
      d = c && zn(n);
    if (c && n === "length") {
      const u = Number(s);
      o.forEach((A, y) => {
        (y === "length" || y === dn || (!wt(y) && y >= u)) && l(A);
      });
    } else
      switch (
        ((n !== void 0 || o.has(void 0)) && l(o.get(n)), d && l(o.get(dn)), t)
      ) {
        case "add":
          c ? d && l(o.get("length")) : (l(o.get(Pt)), Wt(e) && l(o.get(Es)));
          break;
        case "delete":
          c || (l(o.get(Pt)), Wt(e) && l(o.get(Es)));
          break;
        case "set":
          Wt(e) && l(o.get(Pt));
          break;
      }
  }
  Ms();
}
function yo(e, t) {
  const n = Ln.get(e);
  return n && n.get(t);
}
function Mt(e) {
  const t = fe(e);
  return t === e ? t : (Be(t, "iterate", dn), Je(e) ? t : t.map(Ye));
}
function Zn(e) {
  return (Be((e = fe(e)), "iterate", dn), e);
}
function vt(e, t) {
  return pt(e) ? (Lt(e) ? qt(Ye(t)) : qt(t)) : Ye(t);
}
const bo = {
  __proto__: null,
  [Symbol.iterator]() {
    return fs(this, Symbol.iterator, (e) => vt(this, e));
  },
  concat(...e) {
    return Mt(this).concat(...e.map((t) => (q(t) ? Mt(t) : t)));
  },
  entries() {
    return fs(this, "entries", (e) => ((e[1] = vt(this, e[1])), e));
  },
  every(e, t) {
    return rt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return rt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((s) => vt(this, s)),
      arguments,
    );
  },
  find(e, t) {
    return rt(this, "find", e, t, (n) => vt(this, n), arguments);
  },
  findIndex(e, t) {
    return rt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return rt(this, "findLast", e, t, (n) => vt(this, n), arguments);
  },
  findLastIndex(e, t) {
    return rt(this, "findLastIndex", e, t, void 0, arguments);
  },
  forEach(e, t) {
    return rt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return As(this, "includes", e);
  },
  indexOf(...e) {
    return As(this, "indexOf", e);
  },
  join(e) {
    return Mt(this).join(e);
  },
  lastIndexOf(...e) {
    return As(this, "lastIndexOf", e);
  },
  map(e, t) {
    return rt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Zt(this, "pop");
  },
  push(...e) {
    return Zt(this, "push", e);
  },
  reduce(e, ...t) {
    return Zs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Zs(this, "reduceRight", e, t);
  },
  shift() {
    return Zt(this, "shift");
  },
  some(e, t) {
    return rt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Zt(this, "splice", e);
  },
  toReversed() {
    return Mt(this).toReversed();
  },
  toSorted(e) {
    return Mt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Mt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Zt(this, "unshift", e);
  },
  values() {
    return fs(this, "values", (e) => vt(this, e));
  },
};
function fs(e, t, n) {
  const s = Zn(e),
    r = s[t]();
  return (
    s !== e &&
      !Je(e) &&
      ((r._next = r.next),
      (r.next = () => {
        const i = r._next();
        return (i.done || (i.value = n(i.value)), i);
      })),
    r
  );
}
const Co = Array.prototype;
function rt(e, t, n, s, r, i) {
  const o = Zn(e),
    l = o !== e && !Je(e),
    c = o[t];
  if (c !== Co[t]) {
    const A = c.apply(e, i);
    return l ? Ye(A) : A;
  }
  let d = n;
  o !== e &&
    (l
      ? (d = function (A, y) {
          return n.call(this, vt(e, A), y, e);
        })
      : n.length > 2 &&
        (d = function (A, y) {
          return n.call(this, A, y, e);
        }));
  const u = c.call(o, d, s);
  return l && r ? r(u) : u;
}
function Zs(e, t, n, s) {
  const r = Zn(e);
  let i = n;
  return (
    r !== e &&
      (Je(e)
        ? n.length > 3 &&
          (i = function (o, l, c) {
            return n.call(this, o, l, c, e);
          })
        : (i = function (o, l, c) {
            return n.call(this, o, vt(e, l), c, e);
          })),
    r[t](i, ...s)
  );
}
function As(e, t, n) {
  const s = fe(e);
  Be(s, "iterate", dn);
  const r = s[t](...n);
  return (r === -1 || r === !1) && es(n[0])
    ? ((n[0] = fe(n[0])), s[t](...n))
    : r;
}
function Zt(e, t, n = []) {
  (At(), Rs());
  const s = fe(e)[t].apply(e, n);
  return (Ms(), dt(), s);
}
const Io = Ps("__proto__,__v_isRef,__isVue"),
  ti = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((e) => e !== "arguments" && e !== "caller")
      .map((e) => Symbol[e])
      .filter(wt),
  );
function wo(e) {
  wt(e) || (e = String(e));
  const t = fe(this);
  return (Be(t, "has", e), t.hasOwnProperty(e));
}
class ni {
  constructor(t = !1, n = !1) {
    ((this._isReadonly = t), (this._isShallow = n));
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const r = this._isReadonly,
      i = this._isShallow;
    if (n === "__v_isReactive") return !r;
    if (n === "__v_isReadonly") return r;
    if (n === "__v_isShallow") return i;
    if (n === "__v_raw")
      return s === (r ? (i ? Po : oi) : i ? ii : ri).get(t) ||
        Object.getPrototypeOf(t) === Object.getPrototypeOf(s)
        ? t
        : void 0;
    const o = q(t);
    if (!r) {
      let c;
      if (o && (c = bo[n])) return c;
      if (n === "hasOwnProperty") return wo;
    }
    const l = Reflect.get(t, n, Se(t) ? t : s);
    if ((wt(n) ? ti.has(n) : Io(n)) || (r || Be(t, "get", n), i)) return l;
    if (Se(l)) {
      const c = o && zn(n) ? l : l.value;
      return r && me(c) ? pn(c) : c;
    }
    return me(l) ? (r ? pn(l) : Js(l)) : l;
  }
}
class si extends ni {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, r) {
    let i = t[n];
    const o = q(t) && zn(n);
    if (!this._isShallow) {
      const d = pt(i);
      if (
        (!Je(s) && !pt(s) && ((i = fe(i)), (s = fe(s))), !o && Se(i) && !Se(s))
      )
        return (d || (i.value = s), !0);
    }
    const l = o ? Number(n) < t.length : he(t, n),
      c = Reflect.set(t, n, s, Se(t) ? t : r);
    return (
      t === fe(r) && (l ? Oe(s, i) && ct(t, "set", n, s) : ct(t, "add", n, s)),
      c
    );
  }
  deleteProperty(t, n) {
    const s = he(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return (r && s && ct(t, "delete", n, void 0), r);
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return ((!wt(n) || !ti.has(n)) && Be(t, "has", n), s);
  }
  ownKeys(t) {
    return (Be(t, "iterate", q(t) ? "length" : Pt), Reflect.ownKeys(t));
  }
}
class Eo extends ni {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const So = new si(),
  xo = new Eo(),
  Bo = new si(!0);
const Ss = (e) => e,
  In = (e) => Reflect.getPrototypeOf(e);
function Qo(e, t, n) {
  return function (...s) {
    const r = this.__v_raw,
      i = fe(r),
      o = Wt(i),
      l = e === "entries" || (e === Symbol.iterator && o),
      c = e === "keys" && o,
      d = r[e](...s),
      u = n ? Ss : t ? qt : Ye;
    return (
      !t && Be(i, "iterate", c ? Es : Pt),
      {
        next() {
          const { value: A, done: y } = d.next();
          return y
            ? { value: A, done: y }
            : { value: l ? [u(A[0]), u(A[1])] : u(A), done: y };
        },
        [Symbol.iterator]() {
          return this;
        },
      }
    );
  };
}
function wn(e) {
  return function (...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function To(e, t) {
  const n = {
    get(r) {
      const i = this.__v_raw,
        o = fe(i),
        l = fe(r);
      e || (Oe(r, l) && Be(o, "get", r), Be(o, "get", l));
      const { has: c } = In(o),
        d = t ? Ss : e ? qt : Ye;
      if (c.call(o, r)) return d(i.get(r));
      if (c.call(o, l)) return d(i.get(l));
      i !== o && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return (!e && Be(fe(r), "iterate", Pt), r.size);
    },
    has(r) {
      const i = this.__v_raw,
        o = fe(i),
        l = fe(r);
      return (
        e || (Oe(r, l) && Be(o, "has", r), Be(o, "has", l)),
        r === l ? i.has(r) : i.has(r) || i.has(l)
      );
    },
    forEach(r, i) {
      const o = this,
        l = o.__v_raw,
        c = fe(l),
        d = t ? Ss : e ? qt : Ye;
      return (
        !e && Be(c, "iterate", Pt),
        l.forEach((u, A) => r.call(i, d(u), d(A), o))
      );
    },
  };
  return (
    xe(
      n,
      e
        ? {
            add: wn("add"),
            set: wn("set"),
            delete: wn("delete"),
            clear: wn("clear"),
          }
        : {
            add(r) {
              !t && !Je(r) && !pt(r) && (r = fe(r));
              const i = fe(this);
              return (
                In(i).has.call(i, r) || (i.add(r), ct(i, "add", r, r)),
                this
              );
            },
            set(r, i) {
              !t && !Je(i) && !pt(i) && (i = fe(i));
              const o = fe(this),
                { has: l, get: c } = In(o);
              let d = l.call(o, r);
              d || ((r = fe(r)), (d = l.call(o, r)));
              const u = c.call(o, r);
              return (
                o.set(r, i),
                d ? Oe(i, u) && ct(o, "set", r, i) : ct(o, "add", r, i),
                this
              );
            },
            delete(r) {
              const i = fe(this),
                { has: o, get: l } = In(i);
              let c = o.call(i, r);
              (c || ((r = fe(r)), (c = o.call(i, r))), l && l.call(i, r));
              const d = i.delete(r);
              return (c && ct(i, "delete", r, void 0), d);
            },
            clear() {
              const r = fe(this),
                i = r.size !== 0,
                o = r.clear();
              return (i && ct(r, "clear", void 0, void 0), o);
            },
          },
    ),
    ["keys", "values", "entries", Symbol.iterator].forEach((r) => {
      n[r] = Qo(r, e, t);
    }),
    n
  );
}
function js(e, t) {
  const n = To(e, t);
  return (s, r, i) =>
    r === "__v_isReactive"
      ? !e
      : r === "__v_isReadonly"
        ? e
        : r === "__v_raw"
          ? s
          : Reflect.get(he(n, r) && r in s ? n : s, r, i);
}
const ko = { get: js(!1, !1) },
  Fo = { get: js(!1, !0) },
  $o = { get: js(!0, !1) };
const ri = new WeakMap(),
  ii = new WeakMap(),
  oi = new WeakMap(),
  Po = new WeakMap();
function Lo(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function Oo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Lo(oo(e));
}
function Js(e) {
  return pt(e) ? e : Hs(e, !1, So, ko, ri);
}
function Do(e) {
  return Hs(e, !1, Bo, Fo, ii);
}
function pn(e) {
  return Hs(e, !0, xo, $o, oi);
}
function Hs(e, t, n, s, r) {
  if (!me(e) || (e.__v_raw && !(t && e.__v_isReactive))) return e;
  const i = Oo(e);
  if (i === 0) return e;
  const o = r.get(e);
  if (o) return o;
  const l = new Proxy(e, i === 2 ? s : n);
  return (r.set(e, l), l);
}
function Lt(e) {
  return pt(e) ? Lt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function pt(e) {
  return !!(e && e.__v_isReadonly);
}
function Je(e) {
  return !!(e && e.__v_isShallow);
}
function es(e) {
  return e ? !!e.__v_raw : !1;
}
function fe(e) {
  const t = e && e.__v_raw;
  return t ? fe(t) : e;
}
function Ro(e) {
  return (
    !he(e, "__v_skip") && Object.isExtensible(e) && Jr(e, "__v_skip", !0),
    e
  );
}
const Ye = (e) => (me(e) ? Js(e) : e),
  qt = (e) => (me(e) ? pn(e) : e);
function Se(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function oe(e) {
  return li(e, !1);
}
function Kt(e) {
  return li(e, !0);
}
function li(e, t) {
  return Se(e) ? e : new Mo(e, t);
}
class Mo {
  constructor(t, n) {
    ((this.dep = new Yn()),
      (this.__v_isRef = !0),
      (this.__v_isShallow = !1),
      (this._rawValue = n ? t : fe(t)),
      (this._value = n ? t : Ye(t)),
      (this.__v_isShallow = n));
  }
  get value() {
    return (this.dep.track(), this._value);
  }
  set value(t) {
    const n = this._rawValue,
      s = this.__v_isShallow || Je(t) || pt(t);
    ((t = s ? t : fe(t)),
      Oe(t, n) &&
        ((this._rawValue = t),
        (this._value = s ? t : Ye(t)),
        this.dep.trigger()));
  }
}
function Ie(e) {
  return Se(e) ? e.value : e;
}
function He(e) {
  return te(e) ? e() : Ie(e);
}
const No = {
  get: (e, t, n) => (t === "__v_raw" ? e : Ie(Reflect.get(e, t, n))),
  set: (e, t, n, s) => {
    const r = e[t];
    return Se(r) && !Se(n) ? ((r.value = n), !0) : Reflect.set(e, t, n, s);
  },
};
function ai(e) {
  return Lt(e) ? e : new Proxy(e, No);
}
class jo {
  constructor(t) {
    ((this.__v_isRef = !0), (this._value = void 0));
    const n = (this.dep = new Yn()),
      { get: s, set: r } = t(n.track.bind(n), n.trigger.bind(n));
    ((this._get = s), (this._set = r));
  }
  get value() {
    return (this._value = this._get());
  }
  set value(t) {
    this._set(t);
  }
}
function ci(e) {
  return new jo(e);
}
class Jo {
  constructor(t, n, s) {
    ((this._object = t),
      (this._key = n),
      (this._defaultValue = s),
      (this.__v_isRef = !0),
      (this._value = void 0),
      (this._raw = fe(t)));
    let r = !0,
      i = t;
    if (!q(t) || !zn(String(n)))
      do r = !es(i) || Je(i);
      while (r && (i = i.__v_raw));
    this._shallow = r;
  }
  get value() {
    let t = this._object[this._key];
    return (
      this._shallow && (t = Ie(t)),
      (this._value = t === void 0 ? this._defaultValue : t)
    );
  }
  set value(t) {
    if (this._shallow && Se(this._raw[this._key])) {
      const n = this._object[this._key];
      if (Se(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return yo(this._raw, this._key);
  }
}
class Ho {
  constructor(t) {
    ((this._getter = t),
      (this.__v_isRef = !0),
      (this.__v_isReadonly = !0),
      (this._value = void 0));
  }
  get value() {
    return (this._value = this._getter());
  }
}
function Uo(e, t, n) {
  return Se(e)
    ? e
    : te(e)
      ? new Ho(e)
      : me(e) && arguments.length > 1
        ? Vo(e, t, n)
        : oe(e);
}
function Vo(e, t, n) {
  return new Jo(e, t, n);
}
class Wo {
  constructor(t, n, s) {
    ((this.fn = t),
      (this.setter = n),
      (this._value = void 0),
      (this.dep = new Yn(this)),
      (this.__v_isRef = !0),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 16),
      (this.globalVersion = An - 1),
      (this.next = void 0),
      (this.effect = this),
      (this.__v_isReadonly = !n),
      (this.isSSR = s));
  }
  notify() {
    if (((this.flags |= 16), !(this.flags & 8) && _e !== this))
      return (Gr(this, !0), !0);
  }
  get value() {
    const t = this.dep.track();
    return (Yr(this), t && (t.version = this.dep.version), this._value);
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Ko(e, t, n = !1) {
  let s, r;
  return (te(e) ? (s = e) : ((s = e.get), (r = e.set)), new Wo(s, r, n));
}
const En = {},
  On = new WeakMap();
let Ft;
function zo(e, t = !1, n = Ft) {
  if (n) {
    let s = On.get(n);
    (s || On.set(n, (s = [])), s.push(e));
  }
}
function Go(e, t, n = pe) {
  const {
      immediate: s,
      deep: r,
      once: i,
      scheduler: o,
      augmentJob: l,
      call: c,
    } = n,
    d = (F) => (r ? F : Je(F) || r === !1 || r === 0 ? ut(F, 1) : ut(F));
  let u,
    A,
    y,
    g,
    m = !1,
    $ = !1;
  if (
    (Se(e)
      ? ((A = () => e.value), (m = Je(e)))
      : Lt(e)
        ? ((A = () => d(e)), (m = !0))
        : q(e)
          ? (($ = !0),
            (m = e.some((F) => Lt(F) || Je(F))),
            (A = () =>
              e.map((F) => {
                if (Se(F)) return F.value;
                if (Lt(F)) return d(F);
                if (te(F)) return c ? c(F, 2) : F();
              })))
          : te(e)
            ? t
              ? (A = c ? () => c(e, 2) : e)
              : (A = () => {
                  if (y) {
                    At();
                    try {
                      y();
                    } finally {
                      dt();
                    }
                  }
                  const F = Ft;
                  Ft = u;
                  try {
                    return c ? c(e, 3, [g]) : e(g);
                  } finally {
                    Ft = F;
                  }
                })
            : (A = st),
    t && r)
  ) {
    const F = A,
      Y = r === !0 ? 1 / 0 : r;
    A = () => ut(F(), Y);
  }
  const D = Wr(),
    k = () => {
      (u.stop(), D && D.active && Os(D.effects, u));
    };
  if (i && t) {
    const F = t;
    t = (...Y) => {
      (F(...Y), k());
    };
  }
  let V = $ ? new Array(e.length).fill(En) : En;
  const W = (F) => {
    if (!(!(u.flags & 1) || (!u.dirty && !F)))
      if (t) {
        const Y = u.run();
        if (r || m || ($ ? Y.some((le, Ae) => Oe(le, V[Ae])) : Oe(Y, V))) {
          y && y();
          const le = Ft;
          Ft = u;
          try {
            const Ae = [Y, V === En ? void 0 : $ && V[0] === En ? [] : V, g];
            ((V = Y), c ? c(t, 3, Ae) : t(...Ae));
          } finally {
            Ft = le;
          }
        }
      } else u.run();
  };
  return (
    l && l(W),
    (u = new Kr(A)),
    (u.scheduler = o ? () => o(W, !1) : W),
    (g = (F) => zo(F, !1, u)),
    (y = u.onStop =
      () => {
        const F = On.get(u);
        if (F) {
          if (c) c(F, 4);
          else for (const Y of F) Y();
          On.delete(u);
        }
      }),
    t ? (s ? W(!0) : (V = u.run())) : o ? o(W.bind(null, !0), !0) : u.run(),
    (k.pause = u.pause.bind(u)),
    (k.resume = u.resume.bind(u)),
    (k.stop = k),
    k
  );
}
function ut(e, t = 1 / 0, n) {
  if (
    t <= 0 ||
    !me(e) ||
    e.__v_skip ||
    ((n = n || new Map()), (n.get(e) || 0) >= t)
  )
    return e;
  if ((n.set(e, t), t--, Se(e))) ut(e.value, t, n);
  else if (q(e)) for (let s = 0; s < e.length; s++) ut(e[s], t, n);
  else if (Dr(e) || Wt(e))
    e.forEach((s) => {
      ut(s, t, n);
    });
  else if (Nr(e)) {
    for (const s in e) ut(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && ut(e[s], t, n);
  }
  return e;
}
function bn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (r) {
    ts(r, t, n);
  }
}
function Ze(e, t, n, s) {
  if (te(e)) {
    const r = bn(e, t, n, s);
    return (
      r &&
        Rr(r) &&
        r.catch((i) => {
          ts(i, t, n);
        }),
      r
    );
  }
  if (q(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++) r.push(Ze(e[i], t, n, s));
    return r;
  }
}
function ts(e, t, n, s = !0) {
  const r = t ? t.vnode : null,
    { errorHandler: i, throwUnhandledErrorInProduction: o } =
      (t && t.appContext.config) || pe;
  if (t) {
    let l = t.parent;
    const c = t.proxy,
      d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const u = l.ec;
      if (u) {
        for (let A = 0; A < u.length; A++) if (u[A](e, c, d) === !1) return;
      }
      l = l.parent;
    }
    if (i) {
      (At(), bn(i, null, 10, [e, c, d]), dt());
      return;
    }
  }
  qo(e, n, r, s, o);
}
function qo(e, t, n, s = !0, r = !1) {
  if (r) throw e;
  console.error(e);
}
const ke = [];
let tt = -1;
const zt = [];
let mt = null,
  Nt = 0;
const ui = Promise.resolve();
let Dn = null;
function Us(e) {
  const t = Dn || ui;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Xo(e) {
  let t = tt + 1,
    n = ke.length;
  for (; t < n; ) {
    const s = (t + n) >>> 1,
      r = ke[s],
      i = hn(r);
    i < e || (i === e && r.flags & 2) ? (t = s + 1) : (n = s);
  }
  return t;
}
function Vs(e) {
  if (!(e.flags & 1)) {
    const t = hn(e),
      n = ke[ke.length - 1];
    (!n || (!(e.flags & 2) && t >= hn(n)) ? ke.push(e) : ke.splice(Xo(t), 0, e),
      (e.flags |= 1),
      fi());
  }
}
function fi() {
  Dn || (Dn = ui.then(di));
}
function Yo(e) {
  (q(e)
    ? zt.push(...e)
    : mt && e.id === -1
      ? mt.splice(Nt + 1, 0, e)
      : e.flags & 1 || (zt.push(e), (e.flags |= 1)),
    fi());
}
function er(e, t, n = tt + 1) {
  for (; n < ke.length; n++) {
    const s = ke[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid) continue;
      (ke.splice(n, 1),
        n--,
        s.flags & 4 && (s.flags &= -2),
        s(),
        s.flags & 4 || (s.flags &= -2));
    }
  }
}
function Ai(e) {
  if (zt.length) {
    const t = [...new Set(zt)].sort((n, s) => hn(n) - hn(s));
    if (((zt.length = 0), mt)) {
      mt.push(...t);
      return;
    }
    for (mt = t, Nt = 0; Nt < mt.length; Nt++) {
      const n = mt[Nt];
      (n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), (n.flags &= -2));
    }
    ((mt = null), (Nt = 0));
  }
}
const hn = (e) => (e.id == null ? (e.flags & 2 ? -1 : 1 / 0) : e.id);
function di(e) {
  try {
    for (tt = 0; tt < ke.length; tt++) {
      const t = ke[tt];
      t &&
        !(t.flags & 8) &&
        (t.flags & 4 && (t.flags &= -2),
        bn(t, t.i, t.i ? 15 : 14),
        t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; tt < ke.length; tt++) {
      const t = ke[tt];
      t && (t.flags &= -2);
    }
    ((tt = -1),
      (ke.length = 0),
      Ai(),
      (Dn = null),
      (ke.length || zt.length) && di());
  }
}
let ze = null,
  pi = null;
function Rn(e) {
  const t = ze;
  return ((ze = e), (pi = (e && e.type.__scopeId) || null), t);
}
function Tn(e, t = ze, n) {
  if (!t || e._n) return e;
  const s = (...r) => {
    s._d && jn(-1);
    const i = Rn(t);
    let o;
    try {
      o = e(...r);
    } finally {
      (Rn(i), s._d && jn(1));
    }
    return o;
  };
  return ((s._n = !0), (s._c = !0), (s._d = !0), s);
}
function gn(e, t) {
  if (ze === null) return e;
  const n = ls(ze),
    s = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [i, o, l, c = pe] = t[r];
    i &&
      (te(i) && (i = { mounted: i, updated: i }),
      i.deep && ut(o),
      s.push({
        dir: i,
        instance: n,
        value: o,
        oldValue: void 0,
        arg: l,
        modifiers: c,
      }));
  }
  return e;
}
function Bt(e, t, n, s) {
  const r = e.dirs,
    i = t && t.dirs;
  for (let o = 0; o < r.length; o++) {
    const l = r[o];
    i && (l.oldValue = i[o].value);
    let c = l.dir[s];
    c && (At(), Ze(c, n, 8, [e.el, l, e, t]), dt());
  }
}
function kn(e, t) {
  if ($e) {
    let n = $e.provides;
    const s = $e.parent && $e.parent.provides;
    (s === n && (n = $e.provides = Object.create(s)), (n[e] = t));
  }
}
function Xe(e, t, n = !1) {
  const s = Dt();
  if (s || Ot) {
    let r = Ot
      ? Ot._context.provides
      : s
        ? s.parent == null || s.ce
          ? s.vnode.appContext && s.vnode.appContext.provides
          : s.parent.provides
        : void 0;
    if (r && e in r) return r[e];
    if (arguments.length > 1) return n && te(t) ? t.call(s && s.proxy) : t;
  }
}
function hi() {
  return !!(Dt() || Ot);
}
const Zo = Symbol.for("v-scx"),
  el = () => Xe(Zo);
function tl(e, t) {
  return ns(e, null, t);
}
function nl(e, t) {
  return ns(e, null, { flush: "sync" });
}
function bt(e, t, n) {
  return ns(e, t, n);
}
function ns(e, t, n = pe) {
  const { immediate: s, deep: r, flush: i, once: o } = n,
    l = xe({}, n),
    c = (t && s) || (!t && i !== "post");
  let d;
  if (_n) {
    if (i === "sync") {
      const g = el();
      d = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!c) {
      const g = () => {};
      return ((g.stop = st), (g.resume = st), (g.pause = st), g);
    }
  }
  const u = $e;
  l.call = (g, m, $) => Ze(g, u, m, $);
  let A = !1;
  (i === "post"
    ? (l.scheduler = (g) => {
        Ne(g, u && u.suspense);
      })
    : i !== "sync" &&
      ((A = !0),
      (l.scheduler = (g, m) => {
        m ? g() : Vs(g);
      })),
    (l.augmentJob = (g) => {
      (t && (g.flags |= 4),
        A && ((g.flags |= 2), u && ((g.id = u.uid), (g.i = u))));
    }));
  const y = Go(e, t, l);
  return (_n && (d ? d.push(y) : c && y()), y);
}
function sl(e, t, n) {
  const s = this.proxy,
    r = Ee(e) ? (e.includes(".") ? gi(s, e) : () => s[e]) : e.bind(s, s);
  let i;
  te(t) ? (i = t) : ((i = t.handler), (n = t));
  const o = Cn(this),
    l = ns(r, i.bind(s), n);
  return (o(), l);
}
function gi(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let r = 0; r < n.length && s; r++) s = s[n[r]];
    return s;
  };
}
const rl = Symbol("_vte"),
  vi = (e) => e.__isTeleport,
  at = Symbol("_leaveCb"),
  Sn = Symbol("_enterCb");
function il() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: new Map(),
  };
  return (
    Xt(() => {
      e.isMounted = !0;
    }),
    Ei(() => {
      e.isUnmounting = !0;
    }),
    e
  );
}
const We = [Function, Array],
  mi = {
    mode: String,
    appear: Boolean,
    persisted: Boolean,
    onBeforeEnter: We,
    onEnter: We,
    onAfterEnter: We,
    onEnterCancelled: We,
    onBeforeLeave: We,
    onLeave: We,
    onAfterLeave: We,
    onLeaveCancelled: We,
    onBeforeAppear: We,
    onAppear: We,
    onAfterAppear: We,
    onAppearCancelled: We,
  },
  _i = (e) => {
    const t = e.subTree;
    return t.component ? _i(t.component) : t;
  },
  ol = {
    name: "BaseTransition",
    props: mi,
    setup(e, { slots: t }) {
      const n = Dt(),
        s = il();
      return () => {
        const r = t.default && Ci(t.default(), !0);
        if (!r || !r.length) return;
        const i = yi(r),
          o = fe(e),
          { mode: l } = o;
        if (s.isLeaving) return ds(i);
        const c = tr(i);
        if (!c) return ds(i);
        let d = xs(c, o, s, n, (A) => (d = A));
        c.type !== Fe && vn(c, d);
        let u = n.subTree && tr(n.subTree);
        if (u && u.type !== Fe && !$t(u, c) && _i(n).type !== Fe) {
          let A = xs(u, o, s, n);
          if ((vn(u, A), l === "out-in" && c.type !== Fe))
            return (
              (s.isLeaving = !0),
              (A.afterLeave = () => {
                ((s.isLeaving = !1),
                  n.job.flags & 8 || n.update(),
                  delete A.afterLeave,
                  (u = void 0));
              }),
              ds(i)
            );
          l === "in-out" && c.type !== Fe
            ? (A.delayLeave = (y, g, m) => {
                const $ = bi(s, u);
                (($[String(u.key)] = u),
                  (y[at] = () => {
                    (g(),
                      (y[at] = void 0),
                      delete d.delayedLeave,
                      (u = void 0));
                  }),
                  (d.delayedLeave = () => {
                    (m(), delete d.delayedLeave, (u = void 0));
                  }));
              })
            : (u = void 0);
        } else u && (u = void 0);
        return i;
      };
    },
  };
function yi(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Fe) {
        t = n;
        break;
      }
  }
  return t;
}
const ll = ol;
function bi(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return (s || ((s = Object.create(null)), n.set(t.type, s)), s);
}
function xs(e, t, n, s, r) {
  const {
      appear: i,
      mode: o,
      persisted: l = !1,
      onBeforeEnter: c,
      onEnter: d,
      onAfterEnter: u,
      onEnterCancelled: A,
      onBeforeLeave: y,
      onLeave: g,
      onAfterLeave: m,
      onLeaveCancelled: $,
      onBeforeAppear: D,
      onAppear: k,
      onAfterAppear: V,
      onAppearCancelled: W,
    } = t,
    F = String(e.key),
    Y = bi(n, e),
    le = (z, O) => {
      z && Ze(z, s, 9, O);
    },
    Ae = (z, O) => {
      const N = O[1];
      (le(z, O),
        q(z) ? z.every((E) => E.length <= 1) && N() : z.length <= 1 && N());
    },
    ue = {
      mode: o,
      persisted: l,
      beforeEnter(z) {
        let O = c;
        if (!n.isMounted)
          if (i) O = D || c;
          else return;
        z[at] && z[at](!0);
        const N = Y[F];
        (N && $t(e, N) && N.el[at] && N.el[at](), le(O, [z]));
      },
      enter(z) {
        let O = d,
          N = u,
          E = A;
        if (!n.isMounted)
          if (i) ((O = k || d), (N = V || u), (E = W || A));
          else return;
        let ne = !1;
        const M = (z[Sn] = (se) => {
          ne ||
            ((ne = !0),
            se ? le(E, [z]) : le(N, [z]),
            ue.delayedLeave && ue.delayedLeave(),
            (z[Sn] = void 0));
        });
        O ? Ae(O, [z, M]) : M();
      },
      leave(z, O) {
        const N = String(e.key);
        if ((z[Sn] && z[Sn](!0), n.isUnmounting)) return O();
        le(y, [z]);
        let E = !1;
        const ne = (z[at] = (M) => {
          E ||
            ((E = !0),
            O(),
            M ? le($, [z]) : le(m, [z]),
            (z[at] = void 0),
            Y[N] === e && delete Y[N]);
        });
        ((Y[N] = e), g ? Ae(g, [z, ne]) : ne());
      },
      clone(z) {
        const O = xs(z, t, n, s, r);
        return (r && r(O), O);
      },
    };
  return ue;
}
function ds(e) {
  if (ss(e)) return ((e = It(e)), (e.children = null), e);
}
function tr(e) {
  if (!ss(e)) return vi(e.type) && e.children ? yi(e.children) : e;
  if (e.component) return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16) return n[0];
    if (t & 32 && te(n.default)) return n.default();
  }
}
function vn(e, t) {
  e.shapeFlag & 6 && e.component
    ? ((e.transition = t), vn(e.component.subTree, t))
    : e.shapeFlag & 128
      ? ((e.ssContent.transition = t.clone(e.ssContent)),
        (e.ssFallback.transition = t.clone(e.ssFallback)))
      : (e.transition = t);
}
function Ci(e, t = !1, n) {
  let s = [],
    r = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const l = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === Ke
      ? (o.patchFlag & 128 && r++, (s = s.concat(Ci(o.children, t, l))))
      : (t || o.type !== Fe) && s.push(l != null ? It(o, { key: l }) : o);
  }
  if (r > 1) for (let i = 0; i < s.length; i++) s[i].patchFlag = -2;
  return s;
}
function Ii(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Mn = new WeakMap();
function an(e, t, n, s, r = !1) {
  if (q(e)) {
    e.forEach((m, $) => an(m, t && (q(t) ? t[$] : t), n, s, r));
    return;
  }
  if (cn(s) && !r) {
    s.shapeFlag & 512 &&
      s.type.__asyncResolved &&
      s.component.subTree.component &&
      an(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? ls(s.component) : s.el,
    o = r ? null : i,
    { i: l, r: c } = e,
    d = t && t.r,
    u = l.refs === pe ? (l.refs = {}) : l.refs,
    A = l.setupState,
    y = fe(A),
    g = A === pe ? Or : (m) => he(y, m);
  if (d != null && d !== c) {
    if ((nr(t), Ee(d))) ((u[d] = null), g(d) && (A[d] = null));
    else if (Se(d)) {
      d.value = null;
      const m = t;
      m.k && (u[m.k] = null);
    }
  }
  if (te(c)) bn(c, l, 12, [o, u]);
  else {
    const m = Ee(c),
      $ = Se(c);
    if (m || $) {
      const D = () => {
        if (e.f) {
          const k = m ? (g(c) ? A[c] : u[c]) : c.value;
          if (r) q(k) && Os(k, i);
          else if (q(k)) k.includes(i) || k.push(i);
          else if (m) ((u[c] = [i]), g(c) && (A[c] = u[c]));
          else {
            const V = [i];
            ((c.value = V), e.k && (u[e.k] = V));
          }
        } else
          m
            ? ((u[c] = o), g(c) && (A[c] = o))
            : $ && ((c.value = o), e.k && (u[e.k] = o));
      };
      if (o) {
        const k = () => {
          (D(), Mn.delete(e));
        };
        ((k.id = -1), Mn.set(e, k), Ne(k, n));
      } else (nr(e), D());
    }
  }
}
function nr(e) {
  const t = Mn.get(e);
  t && ((t.flags |= 8), Mn.delete(e));
}
qn().requestIdleCallback;
qn().cancelIdleCallback;
const cn = (e) => !!e.type.__asyncLoader,
  ss = (e) => e.type.__isKeepAlive;
function al(e, t) {
  wi(e, "a", t);
}
function cl(e, t) {
  wi(e, "da", t);
}
function wi(e, t, n = $e) {
  const s =
    e.__wdc ||
    (e.__wdc = () => {
      let r = n;
      for (; r; ) {
        if (r.isDeactivated) return;
        r = r.parent;
      }
      return e();
    });
  if ((rs(t, s, n), n)) {
    let r = n.parent;
    for (; r && r.parent; )
      (ss(r.parent.vnode) && ul(s, t, n, r), (r = r.parent));
  }
}
function ul(e, t, n, s) {
  const r = rs(t, e, s, !0);
  Si(() => {
    Os(s[t], r);
  }, n);
}
function rs(e, t, n = $e, s = !1) {
  if (n) {
    const r = n[e] || (n[e] = []),
      i =
        t.__weh ||
        (t.__weh = (...o) => {
          At();
          const l = Cn(n),
            c = Ze(t, n, e, o);
          return (l(), dt(), c);
        });
    return (s ? r.unshift(i) : r.push(i), i);
  }
}
const ht =
    (e) =>
    (t, n = $e) => {
      (!_n || e === "sp") && rs(e, (...s) => t(...s), n);
    },
  fl = ht("bm"),
  Xt = ht("m"),
  Al = ht("bu"),
  dl = ht("u"),
  Ei = ht("bum"),
  Si = ht("um"),
  pl = ht("sp"),
  hl = ht("rtg"),
  gl = ht("rtc");
function vl(e, t = $e) {
  rs("ec", e, t);
}
const ml = Symbol.for("v-ndc");
function _l(e, t, n, s) {
  let r;
  const i = n,
    o = q(e);
  if (o || Ee(e)) {
    const l = o && Lt(e);
    let c = !1,
      d = !1;
    (l && ((c = !Je(e)), (d = pt(e)), (e = Zn(e))), (r = new Array(e.length)));
    for (let u = 0, A = e.length; u < A; u++)
      r[u] = t(c ? (d ? qt(Ye(e[u])) : Ye(e[u])) : e[u], u, void 0, i);
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let l = 0; l < e; l++) r[l] = t(l + 1, l, void 0, i);
  } else if (me(e))
    if (e[Symbol.iterator]) r = Array.from(e, (l, c) => t(l, c, void 0, i));
    else {
      const l = Object.keys(e);
      r = new Array(l.length);
      for (let c = 0, d = l.length; c < d; c++) {
        const u = l[c];
        r[c] = t(e[u], u, c, i);
      }
    }
  else r = [];
  return r;
}
const Bs = (e) => (e ? (Wi(e) ? ls(e) : Bs(e.parent)) : null),
  un = xe(Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Bs(e.parent),
    $root: (e) => Bs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Bi(e),
    $forceUpdate: (e) =>
      e.f ||
      (e.f = () => {
        Vs(e.update);
      }),
    $nextTick: (e) => e.n || (e.n = Us.bind(e.proxy)),
    $watch: (e) => sl.bind(e),
  }),
  ps = (e, t) => e !== pe && !e.__isScriptSetup && he(e, t),
  yl = {
    get({ _: e }, t) {
      if (t === "__v_skip") return !0;
      const {
        ctx: n,
        setupState: s,
        data: r,
        props: i,
        accessCache: o,
        type: l,
        appContext: c,
      } = e;
      if (t[0] !== "$") {
        const y = o[t];
        if (y !== void 0)
          switch (y) {
            case 1:
              return s[t];
            case 2:
              return r[t];
            case 4:
              return n[t];
            case 3:
              return i[t];
          }
        else {
          if (ps(s, t)) return ((o[t] = 1), s[t]);
          if (r !== pe && he(r, t)) return ((o[t] = 2), r[t]);
          if (he(i, t)) return ((o[t] = 3), i[t]);
          if (n !== pe && he(n, t)) return ((o[t] = 4), n[t]);
          Qs && (o[t] = 0);
        }
      }
      const d = un[t];
      let u, A;
      if (d) return (t === "$attrs" && Be(e.attrs, "get", ""), d(e));
      if ((u = l.__cssModules) && (u = u[t])) return u;
      if (n !== pe && he(n, t)) return ((o[t] = 4), n[t]);
      if (((A = c.config.globalProperties), he(A, t))) return A[t];
    },
    set({ _: e }, t, n) {
      const { data: s, setupState: r, ctx: i } = e;
      return ps(r, t)
        ? ((r[t] = n), !0)
        : s !== pe && he(s, t)
          ? ((s[t] = n), !0)
          : he(e.props, t) || (t[0] === "$" && t.slice(1) in e)
            ? !1
            : ((i[t] = n), !0);
    },
    has(
      {
        _: {
          data: e,
          setupState: t,
          accessCache: n,
          ctx: s,
          appContext: r,
          props: i,
          type: o,
        },
      },
      l,
    ) {
      let c;
      return !!(
        n[l] ||
        (e !== pe && l[0] !== "$" && he(e, l)) ||
        ps(t, l) ||
        he(i, l) ||
        he(s, l) ||
        he(un, l) ||
        he(r.config.globalProperties, l) ||
        ((c = o.__cssModules) && c[l])
      );
    },
    defineProperty(e, t, n) {
      return (
        n.get != null
          ? (e._.accessCache[t] = 0)
          : he(n, "value") && this.set(e, t, n.value, null),
        Reflect.defineProperty(e, t, n)
      );
    },
  };
function sr(e) {
  return q(e) ? e.reduce((t, n) => ((t[n] = null), t), {}) : e;
}
let Qs = !0;
function bl(e) {
  const t = Bi(e),
    n = e.proxy,
    s = e.ctx;
  ((Qs = !1), t.beforeCreate && rr(t.beforeCreate, e, "bc"));
  const {
    data: r,
    computed: i,
    methods: o,
    watch: l,
    provide: c,
    inject: d,
    created: u,
    beforeMount: A,
    mounted: y,
    beforeUpdate: g,
    updated: m,
    activated: $,
    deactivated: D,
    beforeDestroy: k,
    beforeUnmount: V,
    destroyed: W,
    unmounted: F,
    render: Y,
    renderTracked: le,
    renderTriggered: Ae,
    errorCaptured: ue,
    serverPrefetch: z,
    expose: O,
    inheritAttrs: N,
    components: E,
    directives: ne,
    filters: M,
  } = t;
  if ((d && Cl(d, s, null), o))
    for (const de in o) {
      const Z = o[de];
      te(Z) && (s[de] = Z.bind(n));
    }
  if (r) {
    const de = r.call(n, n);
    me(de) && (e.data = Js(de));
  }
  if (((Qs = !0), i))
    for (const de in i) {
      const Z = i[de],
        Re = te(Z) ? Z.bind(n, n) : te(Z.get) ? Z.get.bind(n, n) : st,
        ye = !te(Z) && te(Z.set) ? Z.set.bind(n) : st,
        Me = De({ get: Re, set: ye });
      Object.defineProperty(s, de, {
        enumerable: !0,
        configurable: !0,
        get: () => Me.value,
        set: (Ue) => (Me.value = Ue),
      });
    }
  if (l) for (const de in l) xi(l[de], s, n, de);
  if (c) {
    const de = te(c) ? c.call(n) : c;
    Reflect.ownKeys(de).forEach((Z) => {
      kn(Z, de[Z]);
    });
  }
  u && rr(u, e, "c");
  function ee(de, Z) {
    q(Z) ? Z.forEach((Re) => de(Re.bind(n))) : Z && de(Z.bind(n));
  }
  if (
    (ee(fl, A),
    ee(Xt, y),
    ee(Al, g),
    ee(dl, m),
    ee(al, $),
    ee(cl, D),
    ee(vl, ue),
    ee(gl, le),
    ee(hl, Ae),
    ee(Ei, V),
    ee(Si, F),
    ee(pl, z),
    q(O))
  )
    if (O.length) {
      const de = e.exposed || (e.exposed = {});
      O.forEach((Z) => {
        Object.defineProperty(de, Z, {
          get: () => n[Z],
          set: (Re) => (n[Z] = Re),
          enumerable: !0,
        });
      });
    } else e.exposed || (e.exposed = {});
  (Y && e.render === st && (e.render = Y),
    N != null && (e.inheritAttrs = N),
    E && (e.components = E),
    ne && (e.directives = ne),
    z && Ii(e));
}
function Cl(e, t, n = st) {
  q(e) && (e = Ts(e));
  for (const s in e) {
    const r = e[s];
    let i;
    (me(r)
      ? "default" in r
        ? (i = Xe(r.from || s, r.default, !0))
        : (i = Xe(r.from || s))
      : (i = Xe(r)),
      Se(i)
        ? Object.defineProperty(t, s, {
            enumerable: !0,
            configurable: !0,
            get: () => i.value,
            set: (o) => (i.value = o),
          })
        : (t[s] = i));
  }
}
function rr(e, t, n) {
  Ze(q(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function xi(e, t, n, s) {
  let r = s.includes(".") ? gi(n, s) : () => n[s];
  if (Ee(e)) {
    const i = t[e];
    te(i) && bt(r, i);
  } else if (te(e)) bt(r, e.bind(n));
  else if (me(e))
    if (q(e)) e.forEach((i) => xi(i, t, n, s));
    else {
      const i = te(e.handler) ? e.handler.bind(n) : t[e.handler];
      te(i) && bt(r, i, e);
    }
}
function Bi(e) {
  const t = e.type,
    { mixins: n, extends: s } = t,
    {
      mixins: r,
      optionsCache: i,
      config: { optionMergeStrategies: o },
    } = e.appContext,
    l = i.get(t);
  let c;
  return (
    l
      ? (c = l)
      : !r.length && !n && !s
        ? (c = t)
        : ((c = {}),
          r.length && r.forEach((d) => Nn(c, d, o, !0)),
          Nn(c, t, o)),
    me(t) && i.set(t, c),
    c
  );
}
function Nn(e, t, n, s = !1) {
  const { mixins: r, extends: i } = t;
  (i && Nn(e, i, n, !0), r && r.forEach((o) => Nn(e, o, n, !0)));
  for (const o in t)
    if (!(s && o === "expose")) {
      const l = Il[o] || (n && n[o]);
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const Il = {
  data: ir,
  props: or,
  emits: or,
  methods: nn,
  computed: nn,
  beforeCreate: Te,
  created: Te,
  beforeMount: Te,
  mounted: Te,
  beforeUpdate: Te,
  updated: Te,
  beforeDestroy: Te,
  beforeUnmount: Te,
  destroyed: Te,
  unmounted: Te,
  activated: Te,
  deactivated: Te,
  errorCaptured: Te,
  serverPrefetch: Te,
  components: nn,
  directives: nn,
  watch: El,
  provide: ir,
  inject: wl,
};
function ir(e, t) {
  return t
    ? e
      ? function () {
          return xe(
            te(e) ? e.call(this, this) : e,
            te(t) ? t.call(this, this) : t,
          );
        }
      : t
    : e;
}
function wl(e, t) {
  return nn(Ts(e), Ts(t));
}
function Ts(e) {
  if (q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Te(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function nn(e, t) {
  return e ? xe(Object.create(null), e, t) : t;
}
function or(e, t) {
  return e
    ? q(e) && q(t)
      ? [...new Set([...e, ...t])]
      : xe(Object.create(null), sr(e), sr(t ?? {}))
    : t;
}
function El(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = xe(Object.create(null), e);
  for (const s in t) n[s] = Te(e[s], t[s]);
  return n;
}
function Qi() {
  return {
    app: null,
    config: {
      isNativeTag: Or,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  };
}
let Sl = 0;
function xl(e, t) {
  return function (s, r = null) {
    (te(s) || (s = xe({}, s)), r != null && !me(r) && (r = null));
    const i = Qi(),
      o = new WeakSet(),
      l = [];
    let c = !1;
    const d = (i.app = {
      _uid: Sl++,
      _component: s,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: ia,
      get config() {
        return i.config;
      },
      set config(u) {},
      use(u, ...A) {
        return (
          o.has(u) ||
            (u && te(u.install)
              ? (o.add(u), u.install(d, ...A))
              : te(u) && (o.add(u), u(d, ...A))),
          d
        );
      },
      mixin(u) {
        return (i.mixins.includes(u) || i.mixins.push(u), d);
      },
      component(u, A) {
        return A ? ((i.components[u] = A), d) : i.components[u];
      },
      directive(u, A) {
        return A ? ((i.directives[u] = A), d) : i.directives[u];
      },
      mount(u, A, y) {
        if (!c) {
          const g = d._ceVNode || ge(s, r);
          return (
            (g.appContext = i),
            y === !0 ? (y = "svg") : y === !1 && (y = void 0),
            e(g, u, y),
            (c = !0),
            (d._container = u),
            (u.__vue_app__ = d),
            ls(g.component)
          );
        }
      },
      onUnmount(u) {
        l.push(u);
      },
      unmount() {
        c &&
          (Ze(l, d._instance, 16),
          e(null, d._container),
          delete d._container.__vue_app__);
      },
      provide(u, A) {
        return ((i.provides[u] = A), d);
      },
      runWithContext(u) {
        const A = Ot;
        Ot = d;
        try {
          return u();
        } finally {
          Ot = A;
        }
      },
    });
    return d;
  };
}
let Ot = null;
function Bl(e, t, n = pe) {
  const s = Dt(),
    r = ft(t),
    i = Et(t),
    o = Ti(e, r),
    l = ci((c, d) => {
      let u,
        A = pe,
        y;
      return (
        nl(() => {
          const g = e[r];
          Oe(u, g) && ((u = g), d());
        }),
        {
          get() {
            return (c(), n.get ? n.get(u) : u);
          },
          set(g) {
            const m = n.set ? n.set(g) : g;
            if (!Oe(m, u) && !(A !== pe && Oe(g, A))) return;
            const $ = s.vnode.props;
            (($ &&
              (t in $ || r in $ || i in $) &&
              (`onUpdate:${t}` in $ ||
                `onUpdate:${r}` in $ ||
                `onUpdate:${i}` in $)) ||
              ((u = g), d()),
              s.emit(`update:${t}`, m),
              Oe(g, m) && Oe(g, A) && !Oe(m, y) && d(),
              (A = g),
              (y = m));
          },
        }
      );
    });
  return (
    (l[Symbol.iterator] = () => {
      let c = 0;
      return {
        next() {
          return c < 2 ? { value: c++ ? o || pe : l, done: !1 } : { done: !0 };
        },
      };
    }),
    l
  );
}
const Ti = (e, t) =>
  t === "modelValue" || t === "model-value"
    ? e.modelModifiers
    : e[`${t}Modifiers`] || e[`${ft(t)}Modifiers`] || e[`${Et(t)}Modifiers`];
function Ql(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || pe;
  let r = n;
  const i = t.startsWith("update:"),
    o = i && Ti(s, t.slice(7));
  o &&
    (o.trim && (r = n.map((u) => (Ee(u) ? u.trim() : u))),
    o.number && (r = n.map(Ds)));
  let l,
    c = s[(l = as(t))] || s[(l = as(ft(t)))];
  (!c && i && (c = s[(l = as(Et(t)))]), c && Ze(c, e, 6, r));
  const d = s[l + "Once"];
  if (d) {
    if (!e.emitted) e.emitted = {};
    else if (e.emitted[l]) return;
    ((e.emitted[l] = !0), Ze(d, e, 6, r));
  }
}
const Tl = new WeakMap();
function ki(e, t, n = !1) {
  const s = n ? Tl : t.emitsCache,
    r = s.get(e);
  if (r !== void 0) return r;
  const i = e.emits;
  let o = {},
    l = !1;
  if (!te(e)) {
    const c = (d) => {
      const u = ki(d, t, !0);
      u && ((l = !0), xe(o, u));
    };
    (!n && t.mixins.length && t.mixins.forEach(c),
      e.extends && c(e.extends),
      e.mixins && e.mixins.forEach(c));
  }
  return !i && !l
    ? (me(e) && s.set(e, null), null)
    : (q(i) ? i.forEach((c) => (o[c] = null)) : xe(o, i),
      me(e) && s.set(e, o),
      o);
}
function is(e, t) {
  return !e || !Wn(t)
    ? !1
    : ((t = t.slice(2).replace(/Once$/, "")),
      he(e, t[0].toLowerCase() + t.slice(1)) || he(e, Et(t)) || he(e, t));
}
function lr(e) {
  const {
      type: t,
      vnode: n,
      proxy: s,
      withProxy: r,
      propsOptions: [i],
      slots: o,
      attrs: l,
      emit: c,
      render: d,
      renderCache: u,
      props: A,
      data: y,
      setupState: g,
      ctx: m,
      inheritAttrs: $,
    } = e,
    D = Rn(e);
  let k, V;
  try {
    if (n.shapeFlag & 4) {
      const F = r || s,
        Y = F;
      ((k = nt(d.call(Y, F, u, A, g, y, m))), (V = l));
    } else {
      const F = t;
      ((k = nt(
        F.length > 1 ? F(A, { attrs: l, slots: o, emit: c }) : F(A, null),
      )),
        (V = t.props ? l : kl(l)));
    }
  } catch (F) {
    ((fn.length = 0), ts(F, e, 1), (k = ge(Fe)));
  }
  let W = k;
  if (V && $ !== !1) {
    const F = Object.keys(V),
      { shapeFlag: Y } = W;
    F.length &&
      Y & 7 &&
      (i && F.some(Ls) && (V = Fl(V, i)), (W = It(W, V, !1, !0)));
  }
  return (
    n.dirs &&
      ((W = It(W, null, !1, !0)),
      (W.dirs = W.dirs ? W.dirs.concat(n.dirs) : n.dirs)),
    n.transition && vn(W, n.transition),
    (k = W),
    Rn(D),
    k
  );
}
const kl = (e) => {
    let t;
    for (const n in e)
      (n === "class" || n === "style" || Wn(n)) && ((t || (t = {}))[n] = e[n]);
    return t;
  },
  Fl = (e, t) => {
    const n = {};
    for (const s in e) (!Ls(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
    return n;
  };
function $l(e, t, n) {
  const { props: s, children: r, component: i } = e,
    { props: o, children: l, patchFlag: c } = t,
    d = i.emitsOptions;
  if (t.dirs || t.transition) return !0;
  if (n && c >= 0) {
    if (c & 1024) return !0;
    if (c & 16) return s ? ar(s, o, d) : !!o;
    if (c & 8) {
      const u = t.dynamicProps;
      for (let A = 0; A < u.length; A++) {
        const y = u[A];
        if (o[y] !== s[y] && !is(d, y)) return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable)
      ? !0
      : s === o
        ? !1
        : s
          ? o
            ? ar(s, o, d)
            : !0
          : !!o;
  return !1;
}
function ar(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length) return !0;
  for (let r = 0; r < s.length; r++) {
    const i = s[r];
    if (t[i] !== e[i] && !is(n, i)) return !0;
  }
  return !1;
}
function Pl({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if ((s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e))
      (((e = t.vnode).el = n), (t = t.parent));
    else break;
  }
}
const Fi = {},
  $i = () => Object.create(Fi),
  Pi = (e) => Object.getPrototypeOf(e) === Fi;
function Ll(e, t, n, s = !1) {
  const r = {},
    i = $i();
  ((e.propsDefaults = Object.create(null)), Li(e, t, r, i));
  for (const o in e.propsOptions[0]) o in r || (r[o] = void 0);
  (n ? (e.props = s ? r : Do(r)) : e.type.props ? (e.props = r) : (e.props = i),
    (e.attrs = i));
}
function Ol(e, t, n, s) {
  const {
      props: r,
      attrs: i,
      vnode: { patchFlag: o },
    } = e,
    l = fe(r),
    [c] = e.propsOptions;
  let d = !1;
  if ((s || o > 0) && !(o & 16)) {
    if (o & 8) {
      const u = e.vnode.dynamicProps;
      for (let A = 0; A < u.length; A++) {
        let y = u[A];
        if (is(e.emitsOptions, y)) continue;
        const g = t[y];
        if (c)
          if (he(i, y)) g !== i[y] && ((i[y] = g), (d = !0));
          else {
            const m = ft(y);
            r[m] = ks(c, l, m, g, e, !1);
          }
        else g !== i[y] && ((i[y] = g), (d = !0));
      }
    }
  } else {
    Li(e, t, r, i) && (d = !0);
    let u;
    for (const A in l)
      (!t || (!he(t, A) && ((u = Et(A)) === A || !he(t, u)))) &&
        (c
          ? n &&
            (n[A] !== void 0 || n[u] !== void 0) &&
            (r[A] = ks(c, l, A, void 0, e, !0))
          : delete r[A]);
    if (i !== l)
      for (const A in i) (!t || !he(t, A)) && (delete i[A], (d = !0));
  }
  d && ct(e.attrs, "set", "");
}
function Li(e, t, n, s) {
  const [r, i] = e.propsOptions;
  let o = !1,
    l;
  if (t)
    for (let c in t) {
      if (rn(c)) continue;
      const d = t[c];
      let u;
      r && he(r, (u = ft(c)))
        ? !i || !i.includes(u)
          ? (n[u] = d)
          : ((l || (l = {}))[u] = d)
        : is(e.emitsOptions, c) ||
          ((!(c in s) || d !== s[c]) && ((s[c] = d), (o = !0)));
    }
  if (i) {
    const c = fe(n),
      d = l || pe;
    for (let u = 0; u < i.length; u++) {
      const A = i[u];
      n[A] = ks(r, c, A, d[A], e, !he(d, A));
    }
  }
  return o;
}
function ks(e, t, n, s, r, i) {
  const o = e[n];
  if (o != null) {
    const l = he(o, "default");
    if (l && s === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && te(c)) {
        const { propsDefaults: d } = r;
        if (n in d) s = d[n];
        else {
          const u = Cn(r);
          ((s = d[n] = c.call(null, t)), u());
        }
      } else s = c;
      r.ce && r.ce._setProp(n, s);
    }
    o[0] &&
      (i && !l ? (s = !1) : o[1] && (s === "" || s === Et(n)) && (s = !0));
  }
  return s;
}
const Dl = new WeakMap();
function Oi(e, t, n = !1) {
  const s = n ? Dl : t.propsCache,
    r = s.get(e);
  if (r) return r;
  const i = e.props,
    o = {},
    l = [];
  let c = !1;
  if (!te(e)) {
    const u = (A) => {
      c = !0;
      const [y, g] = Oi(A, t, !0);
      (xe(o, y), g && l.push(...g));
    };
    (!n && t.mixins.length && t.mixins.forEach(u),
      e.extends && u(e.extends),
      e.mixins && e.mixins.forEach(u));
  }
  if (!i && !c) return (me(e) && s.set(e, Vt), Vt);
  if (q(i))
    for (let u = 0; u < i.length; u++) {
      const A = ft(i[u]);
      cr(A) && (o[A] = pe);
    }
  else if (i)
    for (const u in i) {
      const A = ft(u);
      if (cr(A)) {
        const y = i[u],
          g = (o[A] = q(y) || te(y) ? { type: y } : xe({}, y)),
          m = g.type;
        let $ = !1,
          D = !0;
        if (q(m))
          for (let k = 0; k < m.length; ++k) {
            const V = m[k],
              W = te(V) && V.name;
            if (W === "Boolean") {
              $ = !0;
              break;
            } else W === "String" && (D = !1);
          }
        else $ = te(m) && m.name === "Boolean";
        ((g[0] = $), (g[1] = D), ($ || he(g, "default")) && l.push(A));
      }
    }
  const d = [o, l];
  return (me(e) && s.set(e, d), d);
}
function cr(e) {
  return e[0] !== "$" && !rn(e);
}
const Ws = (e) => e === "_" || e === "_ctx" || e === "$stable",
  Ks = (e) => (q(e) ? e.map(nt) : [nt(e)]),
  Rl = (e, t, n) => {
    if (t._n) return t;
    const s = Tn((...r) => Ks(t(...r)), n);
    return ((s._c = !1), s);
  },
  Di = (e, t, n) => {
    const s = e._ctx;
    for (const r in e) {
      if (Ws(r)) continue;
      const i = e[r];
      if (te(i)) t[r] = Rl(r, i, s);
      else if (i != null) {
        const o = Ks(i);
        t[r] = () => o;
      }
    }
  },
  Ri = (e, t) => {
    const n = Ks(t);
    e.slots.default = () => n;
  },
  Mi = (e, t, n) => {
    for (const s in t) (n || !Ws(s)) && (e[s] = t[s]);
  },
  Ml = (e, t, n) => {
    const s = (e.slots = $i());
    if (e.vnode.shapeFlag & 32) {
      const r = t._;
      r ? (Mi(s, t, n), n && Jr(s, "_", r, !0)) : Di(t, s);
    } else t && Ri(e, t);
  },
  Nl = (e, t, n) => {
    const { vnode: s, slots: r } = e;
    let i = !0,
      o = pe;
    if (s.shapeFlag & 32) {
      const l = t._;
      (l
        ? n && l === 1
          ? (i = !1)
          : Mi(r, t, n)
        : ((i = !t.$stable), Di(t, r)),
        (o = t));
    } else t && (Ri(e, t), (o = { default: 1 }));
    if (i) for (const l in r) !Ws(l) && o[l] == null && delete r[l];
  },
  Ne = Vl;
function jl(e) {
  return Jl(e);
}
function Jl(e, t) {
  const n = qn();
  n.__VUE__ = !0;
  const {
      insert: s,
      remove: r,
      patchProp: i,
      createElement: o,
      createText: l,
      createComment: c,
      setText: d,
      setElementText: u,
      parentNode: A,
      nextSibling: y,
      setScopeId: g = st,
      insertStaticContent: m,
    } = e,
    $ = (
      a,
      f,
      p,
      b = null,
      _ = null,
      h = null,
      x = void 0,
      I = null,
      C = !!f.dynamicChildren,
    ) => {
      if (a === f) return;
      (a && !$t(a, f) && ((b = U(a)), Ue(a, _, h, !0), (a = null)),
        f.patchFlag === -2 && ((C = !1), (f.dynamicChildren = null)));
      const { type: w, ref: j, shapeFlag: Q } = f;
      switch (w) {
        case os:
          D(a, f, p, b);
          break;
        case Fe:
          k(a, f, p, b);
          break;
        case gs:
          a == null && V(f, p, b, x);
          break;
        case Ke:
          E(a, f, p, b, _, h, x, I, C);
          break;
        default:
          Q & 1
            ? Y(a, f, p, b, _, h, x, I, C)
            : Q & 6
              ? ne(a, f, p, b, _, h, x, I, C)
              : (Q & 64 || Q & 128) && w.process(a, f, p, b, _, h, x, I, C, L);
      }
      j != null && _
        ? an(j, a && a.ref, h, f || a, !f)
        : j == null && a && a.ref != null && an(a.ref, null, h, a, !0);
    },
    D = (a, f, p, b) => {
      if (a == null) s((f.el = l(f.children)), p, b);
      else {
        const _ = (f.el = a.el);
        f.children !== a.children && d(_, f.children);
      }
    },
    k = (a, f, p, b) => {
      a == null ? s((f.el = c(f.children || "")), p, b) : (f.el = a.el);
    },
    V = (a, f, p, b) => {
      [a.el, a.anchor] = m(a.children, f, p, b, a.el, a.anchor);
    },
    W = ({ el: a, anchor: f }, p, b) => {
      let _;
      for (; a && a !== f; ) ((_ = y(a)), s(a, p, b), (a = _));
      s(f, p, b);
    },
    F = ({ el: a, anchor: f }) => {
      let p;
      for (; a && a !== f; ) ((p = y(a)), r(a), (a = p));
      r(f);
    },
    Y = (a, f, p, b, _, h, x, I, C) => {
      if (
        (f.type === "svg" ? (x = "svg") : f.type === "math" && (x = "mathml"),
        a == null)
      )
        le(f, p, b, _, h, x, I, C);
      else {
        const w = a.el && a.el._isVueCE ? a.el : null;
        try {
          (w && w._beginPatch(), z(a, f, _, h, x, I, C));
        } finally {
          w && w._endPatch();
        }
      }
    },
    le = (a, f, p, b, _, h, x, I) => {
      let C, w;
      const { props: j, shapeFlag: Q, transition: T, dirs: J } = a;
      if (
        ((C = a.el = o(a.type, h, j && j.is, j)),
        Q & 8
          ? u(C, a.children)
          : Q & 16 && ue(a.children, C, null, b, _, hs(a, h), x, I),
        J && Bt(a, null, b, "created"),
        Ae(C, a, a.scopeId, x, b),
        j)
      ) {
        for (const re in j)
          re !== "value" && !rn(re) && i(C, re, null, j[re], h, b);
        ("value" in j && i(C, "value", null, j.value, h),
          (w = j.onVnodeBeforeMount) && et(w, b, a));
      }
      J && Bt(a, null, b, "beforeMount");
      const R = Hl(_, T);
      (R && T.beforeEnter(C),
        s(C, f, p),
        ((w = j && j.onVnodeMounted) || R || J) &&
          Ne(() => {
            (w && et(w, b, a), R && T.enter(C), J && Bt(a, null, b, "mounted"));
          }, _));
    },
    Ae = (a, f, p, b, _) => {
      if ((p && g(a, p), b)) for (let h = 0; h < b.length; h++) g(a, b[h]);
      if (_) {
        let h = _.subTree;
        if (
          f === h ||
          (Hi(h.type) && (h.ssContent === f || h.ssFallback === f))
        ) {
          const x = _.vnode;
          Ae(a, x, x.scopeId, x.slotScopeIds, _.parent);
        }
      }
    },
    ue = (a, f, p, b, _, h, x, I, C = 0) => {
      for (let w = C; w < a.length; w++) {
        const j = (a[w] = I ? _t(a[w]) : nt(a[w]));
        $(null, j, f, p, b, _, h, x, I);
      }
    },
    z = (a, f, p, b, _, h, x) => {
      const I = (f.el = a.el);
      let { patchFlag: C, dynamicChildren: w, dirs: j } = f;
      C |= a.patchFlag & 16;
      const Q = a.props || pe,
        T = f.props || pe;
      let J;
      if (
        (p && Qt(p, !1),
        (J = T.onVnodeBeforeUpdate) && et(J, p, f, a),
        j && Bt(f, a, p, "beforeUpdate"),
        p && Qt(p, !0),
        ((Q.innerHTML && T.innerHTML == null) ||
          (Q.textContent && T.textContent == null)) &&
          u(I, ""),
        w
          ? O(a.dynamicChildren, w, I, p, b, hs(f, _), h)
          : x || Z(a, f, I, null, p, b, hs(f, _), h, !1),
        C > 0)
      ) {
        if (C & 16) N(I, Q, T, p, _);
        else if (
          (C & 2 && Q.class !== T.class && i(I, "class", null, T.class, _),
          C & 4 && i(I, "style", Q.style, T.style, _),
          C & 8)
        ) {
          const R = f.dynamicProps;
          for (let re = 0; re < R.length; re++) {
            const G = R[re],
              be = Q[G],
              we = T[G];
            (we !== be || G === "value") && i(I, G, be, we, _, p);
          }
        }
        C & 1 && a.children !== f.children && u(I, f.children);
      } else !x && w == null && N(I, Q, T, p, _);
      ((J = T.onVnodeUpdated) || j) &&
        Ne(() => {
          (J && et(J, p, f, a), j && Bt(f, a, p, "updated"));
        }, b);
    },
    O = (a, f, p, b, _, h, x) => {
      for (let I = 0; I < f.length; I++) {
        const C = a[I],
          w = f[I],
          j =
            C.el && (C.type === Ke || !$t(C, w) || C.shapeFlag & 198)
              ? A(C.el)
              : p;
        $(C, w, j, null, b, _, h, x, !0);
      }
    },
    N = (a, f, p, b, _) => {
      if (f !== p) {
        if (f !== pe)
          for (const h in f) !rn(h) && !(h in p) && i(a, h, f[h], null, _, b);
        for (const h in p) {
          if (rn(h)) continue;
          const x = p[h],
            I = f[h];
          x !== I && h !== "value" && i(a, h, I, x, _, b);
        }
        "value" in p && i(a, "value", f.value, p.value, _);
      }
    },
    E = (a, f, p, b, _, h, x, I, C) => {
      const w = (f.el = a ? a.el : l("")),
        j = (f.anchor = a ? a.anchor : l(""));
      let { patchFlag: Q, dynamicChildren: T, slotScopeIds: J } = f;
      (J && (I = I ? I.concat(J) : J),
        a == null
          ? (s(w, p, b), s(j, p, b), ue(f.children || [], p, j, _, h, x, I, C))
          : Q > 0 &&
              Q & 64 &&
              T &&
              a.dynamicChildren &&
              a.dynamicChildren.length === T.length
            ? (O(a.dynamicChildren, T, p, _, h, x, I),
              (f.key != null || (_ && f === _.subTree)) && Ni(a, f, !0))
            : Z(a, f, p, j, _, h, x, I, C));
    },
    ne = (a, f, p, b, _, h, x, I, C) => {
      ((f.slotScopeIds = I),
        a == null
          ? f.shapeFlag & 512
            ? _.ctx.activate(f, p, b, x, C)
            : M(f, p, b, _, h, x, C)
          : se(a, f, C));
    },
    M = (a, f, p, b, _, h, x) => {
      const I = (a.component = Yl(a, b, _));
      if ((ss(a) && (I.ctx.renderer = L), Zl(I, !1, x), I.asyncDep)) {
        if ((_ && _.registerDep(I, ee, x), !a.el)) {
          const C = (I.subTree = ge(Fe));
          (k(null, C, f, p), (a.placeholder = C.el));
        }
      } else ee(I, a, f, p, _, h, x);
    },
    se = (a, f, p) => {
      const b = (f.component = a.component);
      if ($l(a, f, p))
        if (b.asyncDep && !b.asyncResolved) {
          de(b, f, p);
          return;
        } else ((b.next = f), b.update());
      else ((f.el = a.el), (b.vnode = f));
    },
    ee = (a, f, p, b, _, h, x) => {
      const I = () => {
        if (a.isMounted) {
          let { next: Q, bu: T, u: J, parent: R, vnode: re } = a;
          {
            const ie = ji(a);
            if (ie) {
              (Q && ((Q.el = re.el), de(a, Q, x)),
                ie.asyncDep.then(() => {
                  a.isUnmounted || I();
                }));
              return;
            }
          }
          let G = Q,
            be;
          (Qt(a, !1),
            Q ? ((Q.el = re.el), de(a, Q, x)) : (Q = re),
            T && Qn(T),
            (be = Q.props && Q.props.onVnodeBeforeUpdate) && et(be, R, Q, re),
            Qt(a, !0));
          const we = lr(a),
            Qe = a.subTree;
          ((a.subTree = we),
            $(Qe, we, A(Qe.el), U(Qe), a, _, h),
            (Q.el = we.el),
            G === null && Pl(a, we.el),
            J && Ne(J, _),
            (be = Q.props && Q.props.onVnodeUpdated) &&
              Ne(() => et(be, R, Q, re), _));
        } else {
          let Q;
          const { el: T, props: J } = f,
            { bm: R, m: re, parent: G, root: be, type: we } = a,
            Qe = cn(f);
          (Qt(a, !1),
            R && Qn(R),
            !Qe && (Q = J && J.onVnodeBeforeMount) && et(Q, G, f),
            Qt(a, !0));
          {
            be.ce &&
              be.ce._def.shadowRoot !== !1 &&
              be.ce._injectChildStyle(we);
            const ie = (a.subTree = lr(a));
            ($(null, ie, p, b, a, _, h), (f.el = ie.el));
          }
          if ((re && Ne(re, _), !Qe && (Q = J && J.onVnodeMounted))) {
            const ie = f;
            Ne(() => et(Q, G, ie), _);
          }
          ((f.shapeFlag & 256 ||
            (G && cn(G.vnode) && G.vnode.shapeFlag & 256)) &&
            a.a &&
            Ne(a.a, _),
            (a.isMounted = !0),
            (f = p = b = null));
        }
      };
      a.scope.on();
      const C = (a.effect = new Kr(I));
      a.scope.off();
      const w = (a.update = C.run.bind(C)),
        j = (a.job = C.runIfDirty.bind(C));
      ((j.i = a), (j.id = a.uid), (C.scheduler = () => Vs(j)), Qt(a, !0), w());
    },
    de = (a, f, p) => {
      f.component = a;
      const b = a.vnode.props;
      ((a.vnode = f),
        (a.next = null),
        Ol(a, f.props, b, p),
        Nl(a, f.children, p),
        At(),
        er(a),
        dt());
    },
    Z = (a, f, p, b, _, h, x, I, C = !1) => {
      const w = a && a.children,
        j = a ? a.shapeFlag : 0,
        Q = f.children,
        { patchFlag: T, shapeFlag: J } = f;
      if (T > 0) {
        if (T & 128) {
          ye(w, Q, p, b, _, h, x, I, C);
          return;
        } else if (T & 256) {
          Re(w, Q, p, b, _, h, x, I, C);
          return;
        }
      }
      J & 8
        ? (j & 16 && P(w, _, h), Q !== w && u(p, Q))
        : j & 16
          ? J & 16
            ? ye(w, Q, p, b, _, h, x, I, C)
            : P(w, _, h, !0)
          : (j & 8 && u(p, ""), J & 16 && ue(Q, p, b, _, h, x, I, C));
    },
    Re = (a, f, p, b, _, h, x, I, C) => {
      ((a = a || Vt), (f = f || Vt));
      const w = a.length,
        j = f.length,
        Q = Math.min(w, j);
      let T;
      for (T = 0; T < Q; T++) {
        const J = (f[T] = C ? _t(f[T]) : nt(f[T]));
        $(a[T], J, p, null, _, h, x, I, C);
      }
      w > j ? P(a, _, h, !0, !1, Q) : ue(f, p, b, _, h, x, I, C, Q);
    },
    ye = (a, f, p, b, _, h, x, I, C) => {
      let w = 0;
      const j = f.length;
      let Q = a.length - 1,
        T = j - 1;
      for (; w <= Q && w <= T; ) {
        const J = a[w],
          R = (f[w] = C ? _t(f[w]) : nt(f[w]));
        if ($t(J, R)) $(J, R, p, null, _, h, x, I, C);
        else break;
        w++;
      }
      for (; w <= Q && w <= T; ) {
        const J = a[Q],
          R = (f[T] = C ? _t(f[T]) : nt(f[T]));
        if ($t(J, R)) $(J, R, p, null, _, h, x, I, C);
        else break;
        (Q--, T--);
      }
      if (w > Q) {
        if (w <= T) {
          const J = T + 1,
            R = J < j ? f[J].el : b;
          for (; w <= T; )
            ($(null, (f[w] = C ? _t(f[w]) : nt(f[w])), p, R, _, h, x, I, C),
              w++);
        }
      } else if (w > T) for (; w <= Q; ) (Ue(a[w], _, h, !0), w++);
      else {
        const J = w,
          R = w,
          re = new Map();
        for (w = R; w <= T; w++) {
          const Ce = (f[w] = C ? _t(f[w]) : nt(f[w]));
          Ce.key != null && re.set(Ce.key, w);
        }
        let G,
          be = 0;
        const we = T - R + 1;
        let Qe = !1,
          ie = 0;
        const ae = new Array(we);
        for (w = 0; w < we; w++) ae[w] = 0;
        for (w = J; w <= Q; w++) {
          const Ce = a[w];
          if (be >= we) {
            Ue(Ce, _, h, !0);
            continue;
          }
          let Ve;
          if (Ce.key != null) Ve = re.get(Ce.key);
          else
            for (G = R; G <= T; G++)
              if (ae[G - R] === 0 && $t(Ce, f[G])) {
                Ve = G;
                break;
              }
          Ve === void 0
            ? Ue(Ce, _, h, !0)
            : ((ae[Ve - R] = w + 1),
              Ve >= ie ? (ie = Ve) : (Qe = !0),
              $(Ce, f[Ve], p, null, _, h, x, I, C),
              be++);
        }
        const Yt = Qe ? Ul(ae) : Vt;
        for (G = Yt.length - 1, w = we - 1; w >= 0; w--) {
          const Ce = R + w,
            Ve = f[Ce],
            Rt = f[Ce + 1],
            qs = Ce + 1 < j ? Rt.el || Ji(Rt) : b;
          ae[w] === 0
            ? $(null, Ve, p, qs, _, h, x, I, C)
            : Qe && (G < 0 || w !== Yt[G] ? Me(Ve, p, qs, 2) : G--);
        }
      }
    },
    Me = (a, f, p, b, _ = null) => {
      const { el: h, type: x, transition: I, children: C, shapeFlag: w } = a;
      if (w & 6) {
        Me(a.component.subTree, f, p, b);
        return;
      }
      if (w & 128) {
        a.suspense.move(f, p, b);
        return;
      }
      if (w & 64) {
        x.move(a, f, p, L);
        return;
      }
      if (x === Ke) {
        s(h, f, p);
        for (let Q = 0; Q < C.length; Q++) Me(C[Q], f, p, b);
        s(a.anchor, f, p);
        return;
      }
      if (x === gs) {
        W(a, f, p);
        return;
      }
      if (b !== 2 && w & 1 && I)
        if (b === 0) (I.beforeEnter(h), s(h, f, p), Ne(() => I.enter(h), _));
        else {
          const { leave: Q, delayLeave: T, afterLeave: J } = I,
            R = () => {
              a.ctx.isUnmounted ? r(h) : s(h, f, p);
            },
            re = () => {
              (h._isLeaving && h[at](!0),
                Q(h, () => {
                  (R(), J && J());
                }));
            };
          T ? T(h, R, re) : re();
        }
      else s(h, f, p);
    },
    Ue = (a, f, p, b = !1, _ = !1) => {
      const {
        type: h,
        props: x,
        ref: I,
        children: C,
        dynamicChildren: w,
        shapeFlag: j,
        patchFlag: Q,
        dirs: T,
        cacheIndex: J,
      } = a;
      if (
        (Q === -2 && (_ = !1),
        I != null && (At(), an(I, null, p, a, !0), dt()),
        J != null && (f.renderCache[J] = void 0),
        j & 256)
      ) {
        f.ctx.deactivate(a);
        return;
      }
      const R = j & 1 && T,
        re = !cn(a);
      let G;
      if ((re && (G = x && x.onVnodeBeforeUnmount) && et(G, f, a), j & 6))
        v(a.component, p, b);
      else {
        if (j & 128) {
          a.suspense.unmount(p, b);
          return;
        }
        (R && Bt(a, null, f, "beforeUnmount"),
          j & 64
            ? a.type.remove(a, f, p, L, b)
            : w && !w.hasOnce && (h !== Ke || (Q > 0 && Q & 64))
              ? P(w, f, p, !1, !0)
              : ((h === Ke && Q & 384) || (!_ && j & 16)) && P(C, f, p),
          b && xt(a));
      }
      ((re && (G = x && x.onVnodeUnmounted)) || R) &&
        Ne(() => {
          (G && et(G, f, a), R && Bt(a, null, f, "unmounted"));
        }, p);
    },
    xt = (a) => {
      const { type: f, el: p, anchor: b, transition: _ } = a;
      if (f === Ke) {
        S(p, b);
        return;
      }
      if (f === gs) {
        F(a);
        return;
      }
      const h = () => {
        (r(p), _ && !_.persisted && _.afterLeave && _.afterLeave());
      };
      if (a.shapeFlag & 1 && _ && !_.persisted) {
        const { leave: x, delayLeave: I } = _,
          C = () => x(p, h);
        I ? I(a.el, h, C) : C();
      } else h();
    },
    S = (a, f) => {
      let p;
      for (; a !== f; ) ((p = y(a)), r(a), (a = p));
      r(f);
    },
    v = (a, f, p) => {
      const { bum: b, scope: _, job: h, subTree: x, um: I, m: C, a: w } = a;
      (ur(C),
        ur(w),
        b && Qn(b),
        _.stop(),
        h && ((h.flags |= 8), Ue(x, a, f, p)),
        I && Ne(I, f),
        Ne(() => {
          a.isUnmounted = !0;
        }, f));
    },
    P = (a, f, p, b = !1, _ = !1, h = 0) => {
      for (let x = h; x < a.length; x++) Ue(a[x], f, p, b, _);
    },
    U = (a) => {
      if (a.shapeFlag & 6) return U(a.component.subTree);
      if (a.shapeFlag & 128) return a.suspense.next();
      const f = y(a.anchor || a.el),
        p = f && f[rl];
      return p ? y(p) : f;
    };
  let K = !1;
  const H = (a, f, p) => {
      let b;
      (a == null
        ? f._vnode && (Ue(f._vnode, null, null, !0), (b = f._vnode.component))
        : $(f._vnode || null, a, f, null, null, null, p),
        (f._vnode = a),
        K || ((K = !0), er(b), Ai(), (K = !1)));
    },
    L = {
      p: $,
      um: Ue,
      m: Me,
      r: xt,
      mt: M,
      mc: ue,
      pc: Z,
      pbc: O,
      n: U,
      o: e,
    };
  return { render: H, hydrate: void 0, createApp: xl(H) };
}
function hs({ type: e, props: t }, n) {
  return (n === "svg" && e === "foreignObject") ||
    (n === "mathml" &&
      e === "annotation-xml" &&
      t &&
      t.encoding &&
      t.encoding.includes("html"))
    ? void 0
    : n;
}
function Qt({ effect: e, job: t }, n) {
  n ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5));
}
function Hl(e, t) {
  return (!e || (e && !e.pendingBranch)) && t && !t.persisted;
}
function Ni(e, t, n = !1) {
  const s = e.children,
    r = t.children;
  if (q(s) && q(r))
    for (let i = 0; i < s.length; i++) {
      const o = s[i];
      let l = r[i];
      (l.shapeFlag & 1 &&
        !l.dynamicChildren &&
        ((l.patchFlag <= 0 || l.patchFlag === 32) &&
          ((l = r[i] = _t(r[i])), (l.el = o.el)),
        !n && l.patchFlag !== -2 && Ni(o, l)),
        l.type === os &&
          (l.patchFlag !== -1
            ? (l.el = o.el)
            : (l.__elIndex = i + (e.type === Ke ? 1 : 0))),
        l.type === Fe && !l.el && (l.el = o.el));
    }
}
function Ul(e) {
  const t = e.slice(),
    n = [0];
  let s, r, i, o, l;
  const c = e.length;
  for (s = 0; s < c; s++) {
    const d = e[s];
    if (d !== 0) {
      if (((r = n[n.length - 1]), e[r] < d)) {
        ((t[s] = r), n.push(s));
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        ((l = (i + o) >> 1), e[n[l]] < d ? (i = l + 1) : (o = l));
      d < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), (n[i] = s));
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; ) ((n[i] = o), (o = t[o]));
  return n;
}
function ji(e) {
  const t = e.subTree.component;
  if (t) return t.asyncDep && !t.asyncResolved ? t : ji(t);
}
function ur(e) {
  if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ji(e) {
  if (e.placeholder) return e.placeholder;
  const t = e.component;
  return t ? Ji(t.subTree) : null;
}
const Hi = (e) => e.__isSuspense;
function Vl(e, t) {
  t && t.pendingBranch
    ? q(e)
      ? t.effects.push(...e)
      : t.effects.push(e)
    : Yo(e);
}
const Ke = Symbol.for("v-fgt"),
  os = Symbol.for("v-txt"),
  Fe = Symbol.for("v-cmt"),
  gs = Symbol.for("v-stc"),
  fn = [];
let je = null;
function ce(e = !1) {
  fn.push((je = e ? null : []));
}
function Wl() {
  (fn.pop(), (je = fn[fn.length - 1] || null));
}
let mn = 1;
function jn(e, t = !1) {
  ((mn += e), e < 0 && je && t && (je.hasOnce = !0));
}
function Ui(e) {
  return (
    (e.dynamicChildren = mn > 0 ? je || Vt : null),
    Wl(),
    mn > 0 && je && je.push(e),
    e
  );
}
function ve(e, t, n, s, r, i) {
  return Ui(B(e, t, n, s, r, i, !0));
}
function zs(e, t, n, s, r) {
  return Ui(ge(e, t, n, s, r, !0));
}
function Jn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function $t(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Vi = ({ key: e }) => e ?? null,
  Fn = ({ ref: e, ref_key: t, ref_for: n }) => (
    typeof e == "number" && (e = "" + e),
    e != null
      ? Ee(e) || Se(e) || te(e)
        ? { i: ze, r: e, k: t, f: !!n }
        : e
      : null
  );
function B(
  e,
  t = null,
  n = null,
  s = 0,
  r = null,
  i = e === Ke ? 0 : 1,
  o = !1,
  l = !1,
) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Vi(t),
    ref: t && Fn(t),
    scopeId: pi,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: s,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: ze,
  };
  return (
    l
      ? (Gs(c, n), i & 128 && e.normalize(c))
      : n && (c.shapeFlag |= Ee(n) ? 8 : 16),
    mn > 0 &&
      !o &&
      je &&
      (c.patchFlag > 0 || i & 6) &&
      c.patchFlag !== 32 &&
      je.push(c),
    c
  );
}
const ge = Kl;
function Kl(e, t = null, n = null, s = 0, r = null, i = !1) {
  if (((!e || e === ml) && (e = Fe), Jn(e))) {
    const l = It(e, t, !0);
    return (
      n && Gs(l, n),
      mn > 0 &&
        !i &&
        je &&
        (l.shapeFlag & 6 ? (je[je.indexOf(e)] = l) : je.push(l)),
      (l.patchFlag = -2),
      l
    );
  }
  if ((sa(e) && (e = e.__vccOpts), t)) {
    t = zl(t);
    let { class: l, style: c } = t;
    (l && !Ee(l) && (t.class = Ct(l)),
      me(c) && (es(c) && !q(c) && (c = xe({}, c)), (t.style = Xn(c))));
  }
  const o = Ee(e) ? 1 : Hi(e) ? 128 : vi(e) ? 64 : me(e) ? 4 : te(e) ? 2 : 0;
  return B(e, t, n, s, r, o, i, !0);
}
function zl(e) {
  return e ? (es(e) || Pi(e) ? xe({}, e) : e) : null;
}
function It(e, t, n = !1, s = !1) {
  const { props: r, ref: i, patchFlag: o, children: l, transition: c } = e,
    d = t ? Gl(r || {}, t) : r,
    u = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: e.type,
      props: d,
      key: d && Vi(d),
      ref:
        t && t.ref
          ? n && i
            ? q(i)
              ? i.concat(Fn(t))
              : [i, Fn(t)]
            : Fn(t)
          : i,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: l,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      patchFlag: t && e.type !== Ke ? (o === -1 ? 16 : o | 16) : o,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: c,
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && It(e.ssContent),
      ssFallback: e.ssFallback && It(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce,
    };
  return (c && s && vn(u, c.clone(u)), u);
}
function Ht(e = " ", t = 0) {
  return ge(os, null, e, t);
}
function Le(e = "", t = !1) {
  return t ? (ce(), zs(Fe, null, e)) : ge(Fe, null, e);
}
function nt(e) {
  return e == null || typeof e == "boolean"
    ? ge(Fe)
    : q(e)
      ? ge(Ke, null, e.slice())
      : Jn(e)
        ? _t(e)
        : ge(os, null, String(e));
}
function _t(e) {
  return (e.el === null && e.patchFlag !== -1) || e.memo ? e : It(e);
}
function Gs(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null) t = null;
  else if (q(t)) n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Gs(e, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = t._;
      !r && !Pi(t)
        ? (t._ctx = ze)
        : r === 3 &&
          ze &&
          (ze.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)));
    }
  else
    te(t)
      ? ((t = { default: t, _ctx: ze }), (n = 32))
      : ((t = String(t)), s & 64 ? ((n = 16), (t = [Ht(t)])) : (n = 8));
  ((e.children = t), (e.shapeFlag |= n));
}
function Gl(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const r in s)
      if (r === "class")
        t.class !== s.class && (t.class = Ct([t.class, s.class]));
      else if (r === "style") t.style = Xn([t.style, s.style]);
      else if (Wn(r)) {
        const i = t[r],
          o = s[r];
        o &&
          i !== o &&
          !(q(i) && i.includes(o)) &&
          (t[r] = i ? [].concat(i, o) : o);
      } else r !== "" && (t[r] = s[r]);
  }
  return t;
}
function et(e, t, n, s = null) {
  Ze(e, t, 7, [n, s]);
}
const ql = Qi();
let Xl = 0;
function Yl(e, t, n) {
  const s = e.type,
    r = (t ? t.appContext : e.appContext) || ql,
    i = {
      uid: Xl++,
      vnode: e,
      type: s,
      parent: t,
      appContext: r,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      job: null,
      scope: new vo(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: t ? t.provides : Object.create(r.provides),
      ids: t ? t.ids : ["", 0, 0],
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: Oi(s, r),
      emitsOptions: ki(s, r),
      emit: null,
      emitted: null,
      propsDefaults: pe,
      inheritAttrs: s.inheritAttrs,
      ctx: pe,
      data: pe,
      props: pe,
      attrs: pe,
      slots: pe,
      refs: pe,
      setupState: pe,
      setupContext: null,
      suspense: n,
      suspenseId: n ? n.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
    };
  return (
    (i.ctx = { _: i }),
    (i.root = t ? t.root : i),
    (i.emit = Ql.bind(null, i)),
    e.ce && e.ce(i),
    i
  );
}
let $e = null;
const Dt = () => $e || ze;
let Hn, Fs;
{
  const e = qn(),
    t = (n, s) => {
      let r;
      return (
        (r = e[n]) || (r = e[n] = []),
        r.push(s),
        (i) => {
          r.length > 1 ? r.forEach((o) => o(i)) : r[0](i);
        }
      );
    };
  ((Hn = t("__VUE_INSTANCE_SETTERS__", (n) => ($e = n))),
    (Fs = t("__VUE_SSR_SETTERS__", (n) => (_n = n))));
}
const Cn = (e) => {
    const t = $e;
    return (
      Hn(e),
      e.scope.on(),
      () => {
        (e.scope.off(), Hn(t));
      }
    );
  },
  fr = () => {
    ($e && $e.scope.off(), Hn(null));
  };
function Wi(e) {
  return e.vnode.shapeFlag & 4;
}
let _n = !1;
function Zl(e, t = !1, n = !1) {
  t && Fs(t);
  const { props: s, children: r } = e.vnode,
    i = Wi(e);
  (Ll(e, s, i, t), Ml(e, r, n || t));
  const o = i ? ea(e, t) : void 0;
  return (t && Fs(!1), o);
}
function ea(e, t) {
  const n = e.type;
  ((e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, yl)));
  const { setup: s } = n;
  if (s) {
    At();
    const r = (e.setupContext = s.length > 1 ? na(e) : null),
      i = Cn(e),
      o = bn(s, e, 0, [e.props, r]),
      l = Rr(o);
    if ((dt(), i(), (l || e.sp) && !cn(e) && Ii(e), l)) {
      if ((o.then(fr, fr), t))
        return o
          .then((c) => {
            Ar(e, c);
          })
          .catch((c) => {
            ts(c, e, 0);
          });
      e.asyncDep = o;
    } else Ar(e, o);
  } else Ki(e);
}
function Ar(e, t, n) {
  (te(t)
    ? e.type.__ssrInlineRender
      ? (e.ssrRender = t)
      : (e.render = t)
    : me(t) && (e.setupState = ai(t)),
    Ki(e));
}
function Ki(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || st);
  {
    const r = Cn(e);
    At();
    try {
      bl(e);
    } finally {
      (dt(), r());
    }
  }
}
const ta = {
  get(e, t) {
    return (Be(e, "get", ""), e[t]);
  },
};
function na(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, ta),
    slots: e.slots,
    emit: e.emit,
    expose: t,
  };
}
function ls(e) {
  return e.exposed
    ? e.exposeProxy ||
        (e.exposeProxy = new Proxy(ai(Ro(e.exposed)), {
          get(t, n) {
            if (n in t) return t[n];
            if (n in un) return un[n](e);
          },
          has(t, n) {
            return n in t || n in un;
          },
        }))
    : e.proxy;
}
function sa(e) {
  return te(e) && "__vccOpts" in e;
}
const De = (e, t) => Ko(e, t, _n);
function ra(e, t, n) {
  try {
    jn(-1);
    const s = arguments.length;
    return s === 2
      ? me(t) && !q(t)
        ? Jn(t)
          ? ge(e, null, [t])
          : ge(e, t)
        : ge(e, null, t)
      : (s > 3
          ? (n = Array.prototype.slice.call(arguments, 2))
          : s === 3 && Jn(n) && (n = [n]),
        ge(e, t, n));
  } finally {
    jn(1);
  }
}
const ia = "3.5.26";
let $s;
const dr = typeof window < "u" && window.trustedTypes;
if (dr)
  try {
    $s = dr.createPolicy("vue", { createHTML: (e) => e });
  } catch {}
const zi = $s ? (e) => $s.createHTML(e) : (e) => e,
  oa = "http://www.w3.org/2000/svg",
  la = "http://www.w3.org/1998/Math/MathML",
  lt = typeof document < "u" ? document : null,
  pr = lt && lt.createElement("template"),
  aa = {
    insert: (e, t, n) => {
      t.insertBefore(e, n || null);
    },
    remove: (e) => {
      const t = e.parentNode;
      t && t.removeChild(e);
    },
    createElement: (e, t, n, s) => {
      const r =
        t === "svg"
          ? lt.createElementNS(oa, e)
          : t === "mathml"
            ? lt.createElementNS(la, e)
            : n
              ? lt.createElement(e, { is: n })
              : lt.createElement(e);
      return (
        e === "select" &&
          s &&
          s.multiple != null &&
          r.setAttribute("multiple", s.multiple),
        r
      );
    },
    createText: (e) => lt.createTextNode(e),
    createComment: (e) => lt.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t;
    },
    setElementText: (e, t) => {
      e.textContent = t;
    },
    parentNode: (e) => e.parentNode,
    nextSibling: (e) => e.nextSibling,
    querySelector: (e) => lt.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, "");
    },
    insertStaticContent(e, t, n, s, r, i) {
      const o = n ? n.previousSibling : t.lastChild;
      if (r && (r === i || r.nextSibling))
        for (
          ;
          t.insertBefore(r.cloneNode(!0), n),
            !(r === i || !(r = r.nextSibling));
        );
      else {
        pr.innerHTML = zi(
          s === "svg"
            ? `<svg>${e}</svg>`
            : s === "mathml"
              ? `<math>${e}</math>`
              : e,
        );
        const l = pr.content;
        if (s === "svg" || s === "mathml") {
          const c = l.firstChild;
          for (; c.firstChild; ) l.appendChild(c.firstChild);
          l.removeChild(c);
        }
        t.insertBefore(l, n);
      }
      return [
        o ? o.nextSibling : t.firstChild,
        n ? n.previousSibling : t.lastChild,
      ];
    },
  },
  gt = "transition",
  en = "animation",
  yn = Symbol("_vtc"),
  Gi = {
    name: String,
    type: String,
    css: { type: Boolean, default: !0 },
    duration: [String, Number, Object],
    enterFromClass: String,
    enterActiveClass: String,
    enterToClass: String,
    appearFromClass: String,
    appearActiveClass: String,
    appearToClass: String,
    leaveFromClass: String,
    leaveActiveClass: String,
    leaveToClass: String,
  },
  ca = xe({}, mi, Gi),
  ua = (e) => ((e.displayName = "Transition"), (e.props = ca), e),
  vs = ua((e, { slots: t }) => ra(ll, fa(e), t)),
  Tt = (e, t = []) => {
    q(e) ? e.forEach((n) => n(...t)) : e && e(...t);
  },
  hr = (e) => (e ? (q(e) ? e.some((t) => t.length > 1) : e.length > 1) : !1);
function fa(e) {
  const t = {};
  for (const E in e) E in Gi || (t[E] = e[E]);
  if (e.css === !1) return t;
  const {
      name: n = "v",
      type: s,
      duration: r,
      enterFromClass: i = `${n}-enter-from`,
      enterActiveClass: o = `${n}-enter-active`,
      enterToClass: l = `${n}-enter-to`,
      appearFromClass: c = i,
      appearActiveClass: d = o,
      appearToClass: u = l,
      leaveFromClass: A = `${n}-leave-from`,
      leaveActiveClass: y = `${n}-leave-active`,
      leaveToClass: g = `${n}-leave-to`,
    } = e,
    m = Aa(r),
    $ = m && m[0],
    D = m && m[1],
    {
      onBeforeEnter: k,
      onEnter: V,
      onEnterCancelled: W,
      onLeave: F,
      onLeaveCancelled: Y,
      onBeforeAppear: le = k,
      onAppear: Ae = V,
      onAppearCancelled: ue = W,
    } = t,
    z = (E, ne, M, se) => {
      ((E._enterCancelled = se),
        kt(E, ne ? u : l),
        kt(E, ne ? d : o),
        M && M());
    },
    O = (E, ne) => {
      ((E._isLeaving = !1), kt(E, A), kt(E, g), kt(E, y), ne && ne());
    },
    N = (E) => (ne, M) => {
      const se = E ? Ae : V,
        ee = () => z(ne, E, M);
      (Tt(se, [ne, ee]),
        gr(() => {
          (kt(ne, E ? c : i), it(ne, E ? u : l), hr(se) || vr(ne, s, $, ee));
        }));
    };
  return xe(t, {
    onBeforeEnter(E) {
      (Tt(k, [E]), it(E, i), it(E, o));
    },
    onBeforeAppear(E) {
      (Tt(le, [E]), it(E, c), it(E, d));
    },
    onEnter: N(!1),
    onAppear: N(!0),
    onLeave(E, ne) {
      E._isLeaving = !0;
      const M = () => O(E, ne);
      (it(E, A),
        E._enterCancelled ? (it(E, y), yr(E)) : (yr(E), it(E, y)),
        gr(() => {
          E._isLeaving && (kt(E, A), it(E, g), hr(F) || vr(E, s, D, M));
        }),
        Tt(F, [E, M]));
    },
    onEnterCancelled(E) {
      (z(E, !1, void 0, !0), Tt(W, [E]));
    },
    onAppearCancelled(E) {
      (z(E, !0, void 0, !0), Tt(ue, [E]));
    },
    onLeaveCancelled(E) {
      (O(E), Tt(Y, [E]));
    },
  });
}
function Aa(e) {
  if (e == null) return null;
  if (me(e)) return [ms(e.enter), ms(e.leave)];
  {
    const t = ms(e);
    return [t, t];
  }
}
function ms(e) {
  return co(e);
}
function it(e, t) {
  (t.split(/\s+/).forEach((n) => n && e.classList.add(n)),
    (e[yn] || (e[yn] = new Set())).add(t));
}
function kt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[yn];
  n && (n.delete(t), n.size || (e[yn] = void 0));
}
function gr(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let da = 0;
function vr(e, t, n, s) {
  const r = (e._endId = ++da),
    i = () => {
      r === e._endId && s();
    };
  if (n != null) return setTimeout(i, n);
  const { type: o, timeout: l, propCount: c } = pa(e, t);
  if (!o) return s();
  const d = o + "end";
  let u = 0;
  const A = () => {
      (e.removeEventListener(d, y), i());
    },
    y = (g) => {
      g.target === e && ++u >= c && A();
    };
  (setTimeout(() => {
    u < c && A();
  }, l + 1),
    e.addEventListener(d, y));
}
function pa(e, t) {
  const n = window.getComputedStyle(e),
    s = (m) => (n[m] || "").split(", "),
    r = s(`${gt}Delay`),
    i = s(`${gt}Duration`),
    o = mr(r, i),
    l = s(`${en}Delay`),
    c = s(`${en}Duration`),
    d = mr(l, c);
  let u = null,
    A = 0,
    y = 0;
  t === gt
    ? o > 0 && ((u = gt), (A = o), (y = i.length))
    : t === en
      ? d > 0 && ((u = en), (A = d), (y = c.length))
      : ((A = Math.max(o, d)),
        (u = A > 0 ? (o > d ? gt : en) : null),
        (y = u ? (u === gt ? i.length : c.length) : 0));
  const g =
    u === gt &&
    /\b(?:transform|all)(?:,|$)/.test(s(`${gt}Property`).toString());
  return { type: u, timeout: A, propCount: y, hasTransform: g };
}
function mr(e, t) {
  for (; e.length < t.length; ) e = e.concat(e);
  return Math.max(...t.map((n, s) => _r(n) + _r(e[s])));
}
function _r(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function yr(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function ha(e, t, n) {
  const s = e[yn];
  (s && (t = (t ? [t, ...s] : [...s]).join(" ")),
    t == null
      ? e.removeAttribute("class")
      : n
        ? e.setAttribute("class", t)
        : (e.className = t));
}
const Un = Symbol("_vod"),
  qi = Symbol("_vsh"),
  ga = {
    name: "show",
    beforeMount(e, { value: t }, { transition: n }) {
      ((e[Un] = e.style.display === "none" ? "" : e.style.display),
        n && t ? n.beforeEnter(e) : tn(e, t));
    },
    mounted(e, { value: t }, { transition: n }) {
      n && t && n.enter(e);
    },
    updated(e, { value: t, oldValue: n }, { transition: s }) {
      !t != !n &&
        (s
          ? t
            ? (s.beforeEnter(e), tn(e, !0), s.enter(e))
            : s.leave(e, () => {
                tn(e, !1);
              })
          : tn(e, t));
    },
    beforeUnmount(e, { value: t }) {
      tn(e, t);
    },
  };
function tn(e, t) {
  ((e.style.display = t ? e[Un] : "none"), (e[qi] = !t));
}
const va = Symbol(""),
  ma = /(?:^|;)\s*display\s*:/;
function _a(e, t, n) {
  const s = e.style,
    r = Ee(n);
  let i = !1;
  if (n && !r) {
    if (t)
      if (Ee(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && $n(s, l, "");
        }
      else for (const o in t) n[o] == null && $n(s, o, "");
    for (const o in n) (o === "display" && (i = !0), $n(s, o, n[o]));
  } else if (r) {
    if (t !== n) {
      const o = s[va];
      (o && (n += ";" + o), (s.cssText = n), (i = ma.test(n)));
    }
  } else t && e.removeAttribute("style");
  Un in e && ((e[Un] = i ? s.display : ""), e[qi] && (s.display = "none"));
}
const br = /\s*!important$/;
function $n(e, t, n) {
  if (q(n)) n.forEach((s) => $n(e, t, s));
  else if ((n == null && (n = ""), t.startsWith("--"))) e.setProperty(t, n);
  else {
    const s = ya(e, t);
    br.test(n)
      ? e.setProperty(Et(s), n.replace(br, ""), "important")
      : (e[s] = n);
  }
}
const Cr = ["Webkit", "Moz", "ms"],
  _s = {};
function ya(e, t) {
  const n = _s[t];
  if (n) return n;
  let s = ft(t);
  if (s !== "filter" && s in e) return (_s[t] = s);
  s = jr(s);
  for (let r = 0; r < Cr.length; r++) {
    const i = Cr[r] + s;
    if (i in e) return (_s[t] = i);
  }
  return t;
}
const Ir = "http://www.w3.org/1999/xlink";
function wr(e, t, n, s, r, i = go(t)) {
  s && t.startsWith("xlink:")
    ? n == null
      ? e.removeAttributeNS(Ir, t.slice(6, t.length))
      : e.setAttributeNS(Ir, t, n)
    : n == null || (i && !Hr(n))
      ? e.removeAttribute(t)
      : e.setAttribute(t, i ? "" : wt(n) ? String(n) : n);
}
function Er(e, t, n, s, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? zi(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && !i.includes("-")) {
    const l = i === "OPTION" ? e.getAttribute("value") || "" : e.value,
      c = n == null ? (e.type === "checkbox" ? "on" : "") : String(n);
    ((l !== c || !("_value" in e)) && (e.value = c),
      n == null && e.removeAttribute(t),
      (e._value = n));
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean"
      ? (n = Hr(n))
      : n == null && l === "string"
        ? ((n = ""), (o = !0))
        : l === "number" && ((n = 0), (o = !0));
  }
  try {
    e[t] = n;
  } catch {}
  o && e.removeAttribute(r || t);
}
function jt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function ba(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Sr = Symbol("_vei");
function Ca(e, t, n, s, r = null) {
  const i = e[Sr] || (e[Sr] = {}),
    o = i[t];
  if (s && o) o.value = s;
  else {
    const [l, c] = Ia(t);
    if (s) {
      const d = (i[t] = Sa(s, r));
      jt(e, l, d, c);
    } else o && (ba(e, l, o, c), (i[t] = void 0));
  }
}
const xr = /(?:Once|Passive|Capture)$/;
function Ia(e) {
  let t;
  if (xr.test(e)) {
    t = {};
    let s;
    for (; (s = e.match(xr)); )
      ((e = e.slice(0, e.length - s[0].length)), (t[s[0].toLowerCase()] = !0));
  }
  return [e[2] === ":" ? e.slice(3) : Et(e.slice(2)), t];
}
let ys = 0;
const wa = Promise.resolve(),
  Ea = () => ys || (wa.then(() => (ys = 0)), (ys = Date.now()));
function Sa(e, t) {
  const n = (s) => {
    if (!s._vts) s._vts = Date.now();
    else if (s._vts <= n.attached) return;
    Ze(xa(s, n.value), t, 5, [s]);
  };
  return ((n.value = e), (n.attached = Ea()), n);
}
function xa(e, t) {
  if (q(t)) {
    const n = e.stopImmediatePropagation;
    return (
      (e.stopImmediatePropagation = () => {
        (n.call(e), (e._stopped = !0));
      }),
      t.map((s) => (r) => !r._stopped && s && s(r))
    );
  } else return t;
}
const Br = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    e.charCodeAt(2) > 96 &&
    e.charCodeAt(2) < 123,
  Ba = (e, t, n, s, r, i) => {
    const o = r === "svg";
    t === "class"
      ? ha(e, s, o)
      : t === "style"
        ? _a(e, n, s)
        : Wn(t)
          ? Ls(t) || Ca(e, t, n, s, i)
          : (
                t[0] === "."
                  ? ((t = t.slice(1)), !0)
                  : t[0] === "^"
                    ? ((t = t.slice(1)), !1)
                    : Qa(e, t, s, o)
              )
            ? (Er(e, t, s),
              !e.tagName.includes("-") &&
                (t === "value" || t === "checked" || t === "selected") &&
                wr(e, t, s, o, i, t !== "value"))
            : e._isVueCE && (/[A-Z]/.test(t) || !Ee(s))
              ? Er(e, ft(t), s, i, t)
              : (t === "true-value"
                  ? (e._trueValue = s)
                  : t === "false-value" && (e._falseValue = s),
                wr(e, t, s, o));
  };
function Qa(e, t, n, s) {
  if (s)
    return !!(
      t === "innerHTML" ||
      t === "textContent" ||
      (t in e && Br(t) && te(n))
    );
  if (
    t === "spellcheck" ||
    t === "draggable" ||
    t === "translate" ||
    t === "autocorrect" ||
    (t === "sandbox" && e.tagName === "IFRAME") ||
    t === "form" ||
    (t === "list" && e.tagName === "INPUT") ||
    (t === "type" && e.tagName === "TEXTAREA")
  )
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Br(t) && Ee(n) ? !1 : t in e;
}
const Qr = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return q(t) ? (n) => Qn(t, n) : t;
};
function Ta(e) {
  e.target.composing = !0;
}
function Tr(e) {
  const t = e.target;
  t.composing && ((t.composing = !1), t.dispatchEvent(new Event("input")));
}
const bs = Symbol("_assign");
function kr(e, t, n) {
  return (t && (e = e.trim()), n && (e = Ds(e)), e);
}
const Vn = {
    created(e, { modifiers: { lazy: t, trim: n, number: s } }, r) {
      e[bs] = Qr(r);
      const i = s || (r.props && r.props.type === "number");
      (jt(e, t ? "change" : "input", (o) => {
        o.target.composing || e[bs](kr(e.value, n, i));
      }),
        (n || i) &&
          jt(e, "change", () => {
            e.value = kr(e.value, n, i);
          }),
        t ||
          (jt(e, "compositionstart", Ta),
          jt(e, "compositionend", Tr),
          jt(e, "change", Tr)));
    },
    mounted(e, { value: t }) {
      e.value = t ?? "";
    },
    beforeUpdate(
      e,
      { value: t, oldValue: n, modifiers: { lazy: s, trim: r, number: i } },
      o,
    ) {
      if (((e[bs] = Qr(o)), e.composing)) return;
      const l =
          (i || e.type === "number") && !/^0\d/.test(e.value)
            ? Ds(e.value)
            : e.value,
        c = t ?? "";
      l !== c &&
        ((document.activeElement === e &&
          e.type !== "range" &&
          ((s && t === n) || (r && e.value.trim() === c))) ||
          (e.value = c));
    },
  },
  ka = ["ctrl", "shift", "alt", "meta"],
  Fa = {
    stop: (e) => e.stopPropagation(),
    prevent: (e) => e.preventDefault(),
    self: (e) => e.target !== e.currentTarget,
    ctrl: (e) => !e.ctrlKey,
    shift: (e) => !e.shiftKey,
    alt: (e) => !e.altKey,
    meta: (e) => !e.metaKey,
    left: (e) => "button" in e && e.button !== 0,
    middle: (e) => "button" in e && e.button !== 1,
    right: (e) => "button" in e && e.button !== 2,
    exact: (e, t) => ka.some((n) => e[`${n}Key`] && !t.includes(n)),
  },
  Jt = (e, t) => {
    const n = e._withMods || (e._withMods = {}),
      s = t.join(".");
    return (
      n[s] ||
      (n[s] = (r, ...i) => {
        for (let o = 0; o < t.length; o++) {
          const l = Fa[t[o]];
          if (l && l(r, t)) return;
        }
        return e(r, ...i);
      })
    );
  },
  $a = xe({ patchProp: Ba }, aa);
let Fr;
function Pa() {
  return Fr || (Fr = jl($a));
}
const La = (...e) => {
  const t = Pa().createApp(...e),
    { mount: n } = t;
  return (
    (t.mount = (s) => {
      const r = Da(s);
      if (!r) return;
      const i = t._component;
      (!te(i) && !i.render && !i.template && (i.template = r.innerHTML),
        r.nodeType === 1 && (r.textContent = ""));
      const o = n(r, !1, Oa(r));
      return (
        r instanceof Element &&
          (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")),
        o
      );
    }),
    t
  );
};
function Oa(e) {
  if (e instanceof SVGElement) return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Da(e) {
  return Ee(e) ? document.querySelector(e) : e;
}
const Ra = "/assets/home-TMChJp-E.png",
  Ma = "/assets/laptop-C_B3FxCm.png",
  Na = "/assets/devices-IF7cd_jI.png",
  ja = "/assets/clock-three-DBKwUKZ-.png",
  Ja = "/assets/cloud-back-up-D-ua1BIH.png",
  Ha = "/assets/octagon-exclamation-DVWfzh8U.png",
  Ua = "/assets/shared-bD_OQoBX.png",
  Va = "/assets/star-C4e8WvC3.png",
  Xi = "/assets/trash-BayDE8La.png",
  St = (e, t) => {
    const n = e.__vccOpts || e;
    for (const [s, r] of t) n[s] = r;
    return n;
  },
  Wa = { class: "sidebar-item" },
  Ka = { href: "#", class: "sidebar-link" },
  za = ["src"],
  Ga = { class: "label" },
  qa = {
    __name: "SidebarButton",
    props: { label: String, icon: String },
    setup(e) {
      const t = e,
        n = De(() => {
          switch (t.icon) {
            case "home":
              return Ra;
            case "laptop":
              return Ma;
            case "devices":
              return Na;
            case "clock":
              return ja;
            case "storage":
              return Ja;
            case "exclamation":
              return Ha;
            case "shared":
              return Ua;
            case "star":
              return Va;
            case "trash":
              return Xi;
            default:
              return null;
          }
        });
      return (s, r) => (
        ce(),
        ve("li", Wa, [
          B("a", Ka, [
            n.value
              ? (ce(),
                ve(
                  "img",
                  { key: 0, src: n.value, alt: "Icon", class: "sidebar-icon" },
                  null,
                  8,
                  za,
                ))
              : Le("", !0),
            B("span", Ga, Ge(e.label), 1),
          ]),
        ])
      );
    },
  },
  ot = St(qa, [["__scopeId", "data-v-70930e7e"]]),
  Yi = "/assets/duck-drive-icon-BwsUGiOX.png",
  Xa =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAGXRFWHRTb2Z0d2FyZQB3d3cuaW5rc2NhcGUub3Jnm+48GgAACJ5JREFUeJzt2cFNQzEURcEXRFFpxI1QCHXR1aeEgERimTMjeX/l1bE8A5xgzcx1yFlPugPgD73tHgAAvJ4AAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQND7zKzdI4CH7rsH/MJJWyHrNjPX7hEAwGv5AgCAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAoNvMrN0jgIfuM/Oxe8QPfc7M1+4RAPAfrJm5DjkeFXAAXwAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAEPQNuzhdFhS9B7kAAAAASUVORK5CYII=",
  Ya = "/assets/folder-plus-circle-D92HW7Zh.png",
  Za = "/assets/file-upload-DbEesSdk.png",
  ec = "/assets/folder-upload-DLJrA6r3.png",
  Cs = new WeakMap(),
  tc = (...e) => {
    var t;
    const n = e[0],
      s = (t = Dt()) === null || t === void 0 ? void 0 : t.proxy,
      r = s ?? Wr();
    if (r == null && !hi())
      throw new Error("injectLocal must be called in setup");
    return r && Cs.has(r) && n in Cs.get(r) ? Cs.get(r)[n] : Xe(...e);
  },
  nc = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const sc = Object.prototype.toString,
  rc = (e) => sc.call(e) === "[object Object]",
  sn = () => {};
function Zi(...e) {
  if (e.length !== 1) return Uo(...e);
  const t = e[0];
  return typeof t == "function" ? pn(ci(() => ({ get: t, set: sn }))) : oe(t);
}
function ic(e, t) {
  function n(...s) {
    return new Promise((r, i) => {
      Promise.resolve(
        e(() => t.apply(this, s), { fn: t, thisArg: this, args: s }),
      )
        .then(r)
        .catch(i);
    });
  }
  return n;
}
const eo = (e) => e();
function oc(e = eo, t = {}) {
  const { initialState: n = "active" } = t,
    s = Zi(n === "active");
  function r() {
    s.value = !1;
  }
  function i() {
    s.value = !0;
  }
  const o = (...l) => {
    s.value && e(...l);
  };
  return { isActive: pn(s), pause: r, resume: i, eventFilter: o };
}
function $r(e) {
  return e.endsWith("rem") ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function Is(e) {
  return Array.isArray(e) ? e : [e];
}
function lc(e) {
  return Dt();
}
function ac(e, t, n = {}) {
  const { eventFilter: s = eo, ...r } = n;
  return bt(e, ic(s, t), r);
}
function cc(e, t, n = {}) {
  const { eventFilter: s, initialState: r = "active", ...i } = n,
    {
      eventFilter: o,
      pause: l,
      resume: c,
      isActive: d,
    } = oc(s, { initialState: r });
  return {
    stop: ac(e, t, { ...i, eventFilter: o }),
    pause: l,
    resume: c,
    isActive: d,
  };
}
const uc = cc;
function to(e, t = !0, n) {
  lc() ? Xt(e, n) : t ? e() : Us(e);
}
function fc(e = !1, t = {}) {
  const { truthyValue: n = !0, falsyValue: s = !1 } = t,
    r = Se(e),
    i = Kt(e);
  function o(l) {
    if (arguments.length) return ((i.value = l), i.value);
    {
      const c = He(n);
      return ((i.value = i.value === c ? He(s) : c), i.value);
    }
  }
  return r ? o : [i, o];
}
function Ac(e, t, n) {
  return bt(e, t, { ...n, immediate: !0 });
}
const yt = nc ? window : void 0;
function Ut(e) {
  var t;
  const n = He(e);
  return (t = n?.$el) !== null && t !== void 0 ? t : n;
}
function Gt(...e) {
  const t = (s, r, i, o) => (
      s.addEventListener(r, i, o),
      () => s.removeEventListener(r, i, o)
    ),
    n = De(() => {
      const s = Is(He(e[0])).filter((r) => r != null);
      return s.every((r) => typeof r != "string") ? s : void 0;
    });
  return Ac(
    () => {
      var s, r;
      return [
        (s =
          (r = n.value) === null || r === void 0
            ? void 0
            : r.map((i) => Ut(i))) !== null && s !== void 0
          ? s
          : [yt].filter((i) => i != null),
        Is(He(n.value ? e[1] : e[0])),
        Is(Ie(n.value ? e[2] : e[1])),
        He(n.value ? e[3] : e[2]),
      ];
    },
    ([s, r, i, o], l, c) => {
      if (!s?.length || !r?.length || !i?.length) return;
      const d = rc(o) ? { ...o } : o,
        u = s.flatMap((A) => r.flatMap((y) => i.map((g) => t(A, y, g, d))));
      c(() => {
        u.forEach((A) => A());
      });
    },
    { flush: "post" },
  );
}
function no(e, t, n = {}) {
  const {
    window: s = yt,
    ignore: r = [],
    capture: i = !0,
    detectIframe: o = !1,
    controls: l = !1,
  } = n;
  if (!s) return l ? { stop: sn, cancel: sn, trigger: sn } : sn;
  let c = !0;
  const d = (D) =>
    He(r).some((k) => {
      if (typeof k == "string")
        return Array.from(s.document.querySelectorAll(k)).some(
          (V) => V === D.target || D.composedPath().includes(V),
        );
      {
        const V = Ut(k);
        return V && (D.target === V || D.composedPath().includes(V));
      }
    });
  function u(D) {
    const k = He(D);
    return k && k.$.subTree.shapeFlag === 16;
  }
  function A(D, k) {
    const V = He(D),
      W = V.$.subTree && V.$.subTree.children;
    return W == null || !Array.isArray(W)
      ? !1
      : W.some((F) => F.el === k.target || k.composedPath().includes(F.el));
  }
  const y = (D) => {
    const k = Ut(e);
    if (
      D.target != null &&
      !(!(k instanceof Element) && u(e) && A(e, D)) &&
      !(!k || k === D.target || D.composedPath().includes(k))
    ) {
      if (("detail" in D && D.detail === 0 && (c = !d(D)), !c)) {
        c = !0;
        return;
      }
      t(D);
    }
  };
  let g = !1;
  const m = [
      Gt(
        s,
        "click",
        (D) => {
          g ||
            ((g = !0),
            setTimeout(() => {
              g = !1;
            }, 0),
            y(D));
        },
        { passive: !0, capture: i },
      ),
      Gt(
        s,
        "pointerdown",
        (D) => {
          const k = Ut(e);
          c = !d(D) && !!(k && !D.composedPath().includes(k));
        },
        { passive: !0 },
      ),
      o &&
        Gt(
          s,
          "blur",
          (D) => {
            setTimeout(() => {
              var k;
              const V = Ut(e);
              ((k = s.document.activeElement) === null || k === void 0
                ? void 0
                : k.tagName) === "IFRAME" &&
                !V?.contains(s.document.activeElement) &&
                t(D);
            }, 0);
          },
          { passive: !0 },
        ),
    ].filter(Boolean),
    $ = () => m.forEach((D) => D());
  return l
    ? {
        stop: $,
        cancel: () => {
          c = !1;
        },
        trigger: (D) => {
          ((c = !0), y(D), (c = !1));
        },
      }
    : $;
}
function dc() {
  const e = Kt(!1),
    t = Dt();
  return (
    t &&
      Xt(() => {
        e.value = !0;
      }, t),
    e
  );
}
function pc(e) {
  const t = dc();
  return De(() => (t.value, !!e()));
}
const hc = Symbol("vueuse-ssr-width");
function gc() {
  const e = hi() ? tc(hc, null) : null;
  return typeof e == "number" ? e : void 0;
}
function vc(e, t = {}) {
  const { window: n = yt, ssrWidth: s = gc() } = t,
    r = pc(() => n && "matchMedia" in n && typeof n.matchMedia == "function"),
    i = Kt(typeof s == "number"),
    o = Kt(),
    l = Kt(!1),
    c = (d) => {
      l.value = d.matches;
    };
  return (
    tl(() => {
      if (i.value) {
        ((i.value = !r.value),
          (l.value = He(e)
            .split(",")
            .some((d) => {
              const u = d.includes("not all"),
                A = d.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
                y = d.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
              let g = !!(A || y);
              return (
                A && g && (g = s >= $r(A[1])),
                y && g && (g = s <= $r(y[1])),
                u ? !g : g
              );
            })));
        return;
      }
      r.value && ((o.value = n.matchMedia(He(e))), (l.value = o.value.matches));
    }),
    Gt(o, "change", c, { passive: !0 }),
    De(() => l.value)
  );
}
const xn =
    typeof globalThis < "u"
      ? globalThis
      : typeof window < "u"
        ? window
        : typeof global < "u"
          ? global
          : typeof self < "u"
            ? self
            : {},
  Bn = "__vueuse_ssr_handlers__",
  mc = _c();
function _c() {
  return (Bn in xn || (xn[Bn] = xn[Bn] || {}), xn[Bn]);
}
function so(e, t) {
  return mc[e] || t;
}
function yc(e) {
  return vc("(prefers-color-scheme: dark)", e);
}
function bc(e) {
  return e == null
    ? "any"
    : e instanceof Set
      ? "set"
      : e instanceof Map
        ? "map"
        : e instanceof Date
          ? "date"
          : typeof e == "boolean"
            ? "boolean"
            : typeof e == "string"
              ? "string"
              : typeof e == "object"
                ? "object"
                : Number.isNaN(e)
                  ? "any"
                  : "number";
}
const Cc = {
    boolean: { read: (e) => e === "true", write: (e) => String(e) },
    object: { read: (e) => JSON.parse(e), write: (e) => JSON.stringify(e) },
    number: { read: (e) => Number.parseFloat(e), write: (e) => String(e) },
    any: { read: (e) => e, write: (e) => String(e) },
    string: { read: (e) => e, write: (e) => String(e) },
    map: {
      read: (e) => new Map(JSON.parse(e)),
      write: (e) => JSON.stringify(Array.from(e.entries())),
    },
    set: {
      read: (e) => new Set(JSON.parse(e)),
      write: (e) => JSON.stringify(Array.from(e)),
    },
    date: { read: (e) => new Date(e), write: (e) => e.toISOString() },
  },
  Pr = "vueuse-storage";
function Ic(e, t, n, s = {}) {
  var r;
  const {
      flush: i = "pre",
      deep: o = !0,
      listenToStorageChanges: l = !0,
      writeDefaults: c = !0,
      mergeDefaults: d = !1,
      shallow: u,
      window: A = yt,
      eventFilter: y,
      onError: g = (M) => {
        console.error(M);
      },
      initOnMounted: m,
    } = s,
    $ = (u ? Kt : oe)(typeof t == "function" ? t() : t),
    D = De(() => He(e));
  if (!n)
    try {
      n = so("getDefaultStorage", () => yt?.localStorage)();
    } catch (M) {
      g(M);
    }
  if (!n) return $;
  const k = He(t),
    V = bc(k),
    W = (r = s.serializer) !== null && r !== void 0 ? r : Cc[V],
    { pause: F, resume: Y } = uc($, (M) => O(M), {
      flush: i,
      deep: o,
      eventFilter: y,
    });
  bt(D, () => E(), { flush: i });
  let le = !1;
  const Ae = (M) => {
      (m && !le) || E(M);
    },
    ue = (M) => {
      (m && !le) || ne(M);
    };
  (A &&
    l &&
    (n instanceof Storage
      ? Gt(A, "storage", Ae, { passive: !0 })
      : Gt(A, Pr, ue)),
    m
      ? to(() => {
          ((le = !0), E());
        })
      : E());
  function z(M, se) {
    if (A) {
      const ee = { key: D.value, oldValue: M, newValue: se, storageArea: n };
      A.dispatchEvent(
        n instanceof Storage
          ? new StorageEvent("storage", ee)
          : new CustomEvent(Pr, { detail: ee }),
      );
    }
  }
  function O(M) {
    try {
      const se = n.getItem(D.value);
      if (M == null) (z(se, null), n.removeItem(D.value));
      else {
        const ee = W.write(M);
        se !== ee && (n.setItem(D.value, ee), z(se, ee));
      }
    } catch (se) {
      g(se);
    }
  }
  function N(M) {
    const se = M ? M.newValue : n.getItem(D.value);
    if (se == null)
      return (c && k != null && n.setItem(D.value, W.write(k)), k);
    if (!M && d) {
      const ee = W.read(se);
      return typeof d == "function"
        ? d(ee, k)
        : V === "object" && !Array.isArray(ee)
          ? { ...k, ...ee }
          : ee;
    } else return typeof se != "string" ? se : W.read(se);
  }
  function E(M) {
    if (!(M && M.storageArea !== n)) {
      if (M && M.key == null) {
        $.value = k;
        return;
      }
      if (!(M && M.key !== D.value)) {
        F();
        try {
          const se = W.write($.value);
          (M === void 0 || M?.newValue !== se) && ($.value = N(M));
        } catch (se) {
          g(se);
        } finally {
          M ? Us(Y) : Y();
        }
      }
    }
  }
  function ne(M) {
    E(M.detail);
  }
  return $;
}
const wc =
  "*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";
function Ec(e = {}) {
  const {
      selector: t = "html",
      attribute: n = "class",
      initialValue: s = "auto",
      window: r = yt,
      storage: i,
      storageKey: o = "vueuse-color-scheme",
      listenToStorageChanges: l = !0,
      storageRef: c,
      emitAuto: d,
      disableTransition: u = !0,
    } = e,
    A = { auto: "", light: "light", dark: "dark", ...(e.modes || {}) },
    y = yc({ window: r }),
    g = De(() => (y.value ? "dark" : "light")),
    m =
      c ||
      (o == null
        ? Zi(s)
        : Ic(o, s, i, { window: r, listenToStorageChanges: l })),
    $ = De(() => (m.value === "auto" ? g.value : m.value)),
    D = so("updateHTMLAttrs", (F, Y, le) => {
      const Ae = typeof F == "string" ? r?.document.querySelector(F) : Ut(F);
      if (!Ae) return;
      const ue = new Set(),
        z = new Set();
      let O = null;
      if (Y === "class") {
        const E = le.split(/\s/g);
        Object.values(A)
          .flatMap((ne) => (ne || "").split(/\s/g))
          .filter(Boolean)
          .forEach((ne) => {
            E.includes(ne) ? ue.add(ne) : z.add(ne);
          });
      } else O = { key: Y, value: le };
      if (ue.size === 0 && z.size === 0 && O === null) return;
      let N;
      u &&
        ((N = r.document.createElement("style")),
        N.appendChild(document.createTextNode(wc)),
        r.document.head.appendChild(N));
      for (const E of ue) Ae.classList.add(E);
      for (const E of z) Ae.classList.remove(E);
      (O && Ae.setAttribute(O.key, O.value),
        u && (r.getComputedStyle(N).opacity, document.head.removeChild(N)));
    });
  function k(F) {
    var Y;
    D(t, n, (Y = A[F]) !== null && Y !== void 0 ? Y : F);
  }
  function V(F) {
    e.onChanged ? e.onChanged(F, k) : k(F);
  }
  (bt($, V, { flush: "post", immediate: !0 }), to(() => V($.value)));
  const W = De({
    get() {
      return d ? m.value : $.value;
    },
    set(F) {
      m.value = F;
    },
  });
  return Object.assign(W, { store: m, system: g, state: $ });
}
function Sc(e = {}) {
  const { valueDark: t = "dark", valueLight: n = "" } = e,
    s = Ec({
      ...e,
      onChanged: (i, o) => {
        var l;
        e.onChanged
          ? (l = e.onChanged) === null ||
            l === void 0 ||
            l.call(e, i === "dark", o, i)
          : o(i);
      },
      modes: { dark: t, light: n },
    }),
    r = De(() => s.system.value);
  return De({
    get() {
      return s.value === "dark";
    },
    set(i) {
      const o = i ? "dark" : "light";
      r.value === o ? (s.value = "auto") : (s.value = o);
    },
  });
}
const xc = { class: "header-container" },
  Bc = ["src"],
  Qc = { class: "new-button-container" },
  Tc = ["src"],
  kc = ["src"],
  Fc = ["src"],
  $c = ["src"],
  Pc = {
    __name: "Sidebar",
    setup(e) {
      const t = oe(null),
        n = oe(null),
        s = Xe("refreshFiles", null),
        r = Xe("currentPath", oe("")),
        i = oe(!1),
        o = oe(!1),
        l = oe(null);
      no(l, () => {
        i.value = !1;
      });
      function c() {
        t.value.click();
      }
      function d() {
        n.value.click();
      }
      async function u(g) {
        const m = Array.from(g.target.files);
        if (!m.length) return;
        const $ = new FormData();
        m.forEach((k) => {
          ($.append("files", k), $.append("path", k.webkitRelativePath));
        });
        const D = r && r.value ? `?path=${encodeURIComponent(r.value)}` : "";
        (await fetch(`/api/upload-folder${D}`, { method: "POST", body: $ }),
          s && (await s()),
          (g.target.value = null),
          (i.value = !1));
      }
      async function A(g) {
        const m = g.target.files[0];
        if (!m) return;
        const $ = new FormData();
        $.append("file", m);
        const D = r && r.value ? `?path=${encodeURIComponent(r.value)}` : "";
        (await fetch(`/api/upload${D}`, { method: "POST", body: $ }),
          s && (await s()),
          (g.target.value = null),
          (i.value = !1));
      }
      async function y() {
        const g = prompt("Ange namn för den nya mappen:");
        if (!g) return;
        const m = r && r.value ? `?path=${encodeURIComponent(r.value)}` : "";
        (await fetch(`/api/folders${m}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: g }),
        }),
          s && (await s()),
          (i.value = !1));
      }
      return (g, m) => (
        ce(),
        ve("div", null, [
          B(
            "button",
            {
              class: Ct(["borgir", { open: o.value }]),
              onClick: m[0] || (m[0] = ($) => (o.value = !o.value)),
            },
            [
              ...(m[3] ||
                (m[3] = [
                  B("span", { class: "bar" }, null, -1),
                  B("span", { class: "bar" }, null, -1),
                  B("span", { class: "bar" }, null, -1),
                ])),
            ],
            2,
          ),
          o.value
            ? (ce(),
              ve("div", {
                key: 0,
                class: "sidebar-overlay",
                onClick: m[1] || (m[1] = ($) => (o.value = !1)),
              }))
            : Le("", !0),
          B(
            "aside",
            { class: Ct(["sidebar", { open: o.value }]) },
            [
              B("div", xc, [
                B(
                  "img",
                  { src: Ie(Yi), alt: "Duck drive icon", class: "duck-icon" },
                  null,
                  8,
                  Bc,
                ),
                m[4] || (m[4] = B("h1", null, "Drive", -1)),
              ]),
              B(
                "input",
                {
                  type: "file",
                  ref_key: "fileInput",
                  ref: t,
                  onChange: A,
                  style: { display: "none" },
                },
                null,
                544,
              ),
              B(
                "input",
                {
                  type: "file",
                  ref_key: "folderInput",
                  ref: n,
                  onChange: u,
                  style: { display: "none" },
                  webkitdirectory: "",
                  directory: "",
                  multiple: "",
                },
                null,
                544,
              ),
              B("div", Qc, [
                B(
                  "button",
                  {
                    class: "new-button",
                    onClick: m[2] || (m[2] = ($) => (i.value = !i.value)),
                  },
                  [
                    B(
                      "img",
                      { src: Ie(Xa), alt: "Plus icon", class: "plus-icon" },
                      null,
                      8,
                      Tc,
                    ),
                    m[5] || (m[5] = Ht(" Nytt ", -1)),
                  ],
                ),
                i.value
                  ? (ce(),
                    ve(
                      "div",
                      {
                        key: 0,
                        class: "dropdown-menu",
                        ref_key: "dropdownRef",
                        ref: l,
                      },
                      [
                        B("button", { class: "menu-item", onClick: y }, [
                          B(
                            "img",
                            {
                              src: Ie(Ya),
                              alt: "Add folder icon",
                              class: "icon",
                              width: "20px",
                            },
                            null,
                            8,
                            kc,
                          ),
                          m[6] || (m[6] = Ht(" Ny mapp ", -1)),
                        ]),
                        B("button", { class: "menu-item", onClick: c }, [
                          B(
                            "img",
                            {
                              src: Ie(Za),
                              alt: "File upload icon",
                              class: "icon",
                              width: "20px",
                            },
                            null,
                            8,
                            Fc,
                          ),
                          m[7] || (m[7] = Ht(" Ladda upp fil ", -1)),
                        ]),
                        B("button", { class: "menu-item", onClick: d }, [
                          B(
                            "img",
                            {
                              src: Ie(ec),
                              alt: "Folder upload icon",
                              class: "icon",
                              width: "20px",
                            },
                            null,
                            8,
                            $c,
                          ),
                          m[8] || (m[8] = Ht(" Ladda upp mapp ", -1)),
                        ]),
                      ],
                      512,
                    ))
                  : Le("", !0),
              ]),
              B("nav", null, [
                B("ul", null, [
                  ge(ot, { label: "Startsida", icon: "home" }),
                  ge(ot, { label: "Min Enhet", icon: "laptop" }),
                  ge(ot, { label: "Datorer", icon: "devices" }),
                  m[9] || (m[9] = B("span", { class: "divider" }, null, -1)),
                  ge(ot, { label: "Delas med mig", icon: "shared" }),
                  ge(ot, { label: "Senaste", icon: "clock" }),
                  ge(ot, { label: "Stjärnmärkt", icon: "star" }),
                  m[10] || (m[10] = B("span", { class: "divider" }, null, -1)),
                  ge(ot, { label: "Skräppost", icon: "exclamation" }),
                  ge(ot, { label: "Papperskorgen", icon: "trash" }),
                  ge(ot, { label: "Lagring", icon: "storage" }),
                  m[11] || (m[11] = B("span", { class: "divider" }, null, -1)),
                ]),
              ]),
            ],
            2,
          ),
        ])
      );
    },
  },
  Lc = St(Pc, [["__scopeId", "data-v-8c068cf3"]]);
function Oc(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Pn = { exports: {} },
  Dc = Pn.exports,
  Lr;
function Rc() {
  return (
    Lr ||
      ((Lr = 1),
      (function (e) {
        ((t, n) => {
          e.exports ? (e.exports = n()) : (t.fuzzysort = n());
        })(Dc, (t) => {
          var n = (S, v) => {
              if (!S || !v) return ye;
              var P = m(S);
              ee(v) || (v = g(v));
              var U = P.bitflags;
              return (U & v._bitflags) !== U ? ye : D(P, v);
            },
            s = (S, v, P) => {
              if (!S) return P?.all ? $(v, P) : Re;
              var U = m(S),
                K = U.bitflags,
                H = U.containsSpace,
                L = A(P?.threshold || 0),
                X = P?.limit || de,
                a = 0,
                f = 0,
                p = v.length;
              function b(we) {
                a < X
                  ? (xt.add(we), ++a)
                  : (++f, we._score > xt.peek()._score && xt.replaceTop(we));
              }
              if (P?.key)
                for (var _ = P.key, h = 0; h < p; ++h) {
                  var x = v[h],
                    I = se(x, _);
                  if (I && (ee(I) || (I = g(I)), (K & I._bitflags) === K)) {
                    var C = D(U, I);
                    C !== ye && (C._score < L || ((C.obj = x), b(C)));
                  }
                }
              else if (P?.keys) {
                var w = P.keys,
                  j = w.length;
                e: for (var h = 0; h < p; ++h) {
                  var x = v[h];
                  {
                    for (var Q = 0, T = 0; T < j; ++T) {
                      var _ = w[T],
                        I = se(x, _);
                      if (!I) {
                        ne[T] = Me;
                        continue;
                      }
                      (ee(I) || (I = g(I)), (ne[T] = I), (Q |= I._bitflags));
                    }
                    if ((K & Q) !== K) continue;
                  }
                  if (H)
                    for (let ie = 0; ie < U.spaceSearches.length; ie++)
                      N[ie] = Z;
                  for (var T = 0; T < j; ++T) {
                    if (((I = ne[T]), I === Me)) {
                      M[T] = Me;
                      continue;
                    }
                    if (((M[T] = D(U, I, !1, H)), M[T] === ye)) {
                      M[T] = Me;
                      continue;
                    }
                    if (H)
                      for (let ae = 0; ae < U.spaceSearches.length; ae++) {
                        if (E[ae] > -1e3 && N[ae] > Z) {
                          var J = (N[ae] + E[ae]) / 4;
                          J > N[ae] && (N[ae] = J);
                        }
                        E[ae] > N[ae] && (N[ae] = E[ae]);
                      }
                  }
                  if (H) {
                    for (let ie = 0; ie < U.spaceSearches.length; ie++)
                      if (N[ie] === Z) continue e;
                  } else {
                    var R = !1;
                    for (let ie = 0; ie < j; ie++)
                      if (M[ie]._score !== Z) {
                        R = !0;
                        break;
                      }
                    if (!R) continue;
                  }
                  var re = new c(j);
                  for (let ie = 0; ie < j; ie++) re[ie] = M[ie];
                  if (H) {
                    var G = 0;
                    for (let ie = 0; ie < U.spaceSearches.length; ie++)
                      G += N[ie];
                  } else {
                    var G = Z;
                    for (let ae = 0; ae < j; ae++) {
                      var C = re[ae];
                      if (C._score > -1e3 && G > Z) {
                        var J = (G + C._score) / 4;
                        J > G && (G = J);
                      }
                      C._score > G && (G = C._score);
                    }
                  }
                  if (((re.obj = x), (re._score = G), P?.scoreFn)) {
                    if (((G = P.scoreFn(re)), !G)) continue;
                    ((G = A(G)), (re._score = G));
                  }
                  G < L || b(re);
                }
              } else
                for (var h = 0; h < p; ++h) {
                  var I = v[h];
                  if (I && (ee(I) || (I = g(I)), (K & I._bitflags) === K)) {
                    var C = D(U, I);
                    C !== ye && (C._score < L || b(C));
                  }
                }
              if (a === 0) return Re;
              for (var be = new Array(a), h = a - 1; h >= 0; --h)
                be[h] = xt.poll();
              return ((be.total = a + f), be);
            },
            r = (S, v = "<b>", P = "</b>") => {
              for (
                var U = typeof v == "function" ? v : void 0,
                  K = S.target,
                  H = K.length,
                  L = S.indexes,
                  X = "",
                  a = 0,
                  f = 0,
                  p = !1,
                  b = [],
                  _ = 0;
                _ < H;
                ++_
              ) {
                var h = K[_];
                if (L[f] === _) {
                  if (
                    (++f,
                    p || ((p = !0), U ? (b.push(X), (X = "")) : (X += v)),
                    f === L.length)
                  ) {
                    U
                      ? ((X += h),
                        b.push(U(X, a++)),
                        (X = ""),
                        b.push(K.substr(_ + 1)))
                      : (X += h + P + K.substr(_ + 1));
                    break;
                  }
                } else
                  p && ((p = !1), U ? (b.push(U(X, a++)), (X = "")) : (X += P));
                X += h;
              }
              return U ? b : X;
            },
            i = (S) => {
              typeof S == "number"
                ? (S = "" + S)
                : typeof S != "string" && (S = "");
              var v = W(S);
              return d(S, {
                _targetLower: v._lower,
                _targetLowerCodes: v.lowerCodes,
                _bitflags: v.bitflags,
              });
            },
            o = () => {
              (le.clear(), Ae.clear());
            };
          class l {
            get indexes() {
              return this._indexes
                .slice(0, this._indexes.len)
                .sort((v, P) => v - P);
            }
            set indexes(v) {
              return (this._indexes = v);
            }
            highlight(v, P) {
              return r(this, v, P);
            }
            get score() {
              return u(this._score);
            }
            set score(v) {
              this._score = A(v);
            }
          }
          class c extends Array {
            get score() {
              return u(this._score);
            }
            set score(v) {
              this._score = A(v);
            }
          }
          var d = (S, v) => {
              const P = new l();
              return (
                (P.target = S),
                (P.obj = v.obj ?? ye),
                (P._score = v._score ?? Z),
                (P._indexes = v._indexes ?? []),
                (P._targetLower = v._targetLower ?? ""),
                (P._targetLowerCodes = v._targetLowerCodes ?? ye),
                (P._nextBeginningIndexes = v._nextBeginningIndexes ?? ye),
                (P._bitflags = v._bitflags ?? 0),
                P
              );
            },
            u = (S) =>
              S === Z
                ? 0
                : S > 1
                  ? S
                  : Math.E ** (((-S + 1) ** 0.04307 - 1) * -2),
            A = (S) =>
              S === 0
                ? Z
                : S > 1
                  ? S
                  : 1 - Math.pow(Math.log(S) / -2 + 1, 1 / 0.04307),
            y = (S) => {
              (typeof S == "number"
                ? (S = "" + S)
                : typeof S != "string" && (S = ""),
                (S = S.trim()));
              var v = W(S),
                P = [];
              if (v.containsSpace) {
                var U = S.split(/\s+/);
                U = [...new Set(U)];
                for (var K = 0; K < U.length; K++)
                  if (U[K] !== "") {
                    var H = W(U[K]);
                    P.push({
                      lowerCodes: H.lowerCodes,
                      _lower: U[K].toLowerCase(),
                      containsSpace: !1,
                    });
                  }
              }
              return {
                lowerCodes: v.lowerCodes,
                _lower: v._lower,
                containsSpace: v.containsSpace,
                bitflags: v.bitflags,
                spaceSearches: P,
              };
            },
            g = (S) => {
              if (S.length > 999) return i(S);
              var v = le.get(S);
              return (v !== void 0 || ((v = i(S)), le.set(S, v)), v);
            },
            m = (S) => {
              if (S.length > 999) return y(S);
              var v = Ae.get(S);
              return (v !== void 0 || ((v = y(S)), Ae.set(S, v)), v);
            },
            $ = (S, v) => {
              var P = [];
              P.total = S.length;
              var U = v?.limit || de;
              if (v?.key)
                for (var K = 0; K < S.length; K++) {
                  var H = S[K],
                    L = se(H, v.key);
                  if (L != ye) {
                    ee(L) || (L = g(L));
                    var X = d(L.target, { _score: L._score, obj: H });
                    if ((P.push(X), P.length >= U)) return P;
                  }
                }
              else if (v?.keys)
                for (var K = 0; K < S.length; K++) {
                  for (
                    var H = S[K],
                      a = new c(v.keys.length),
                      f = v.keys.length - 1;
                    f >= 0;
                    --f
                  ) {
                    var L = se(H, v.keys[f]);
                    if (!L) {
                      a[f] = Me;
                      continue;
                    }
                    (ee(L) || (L = g(L)),
                      (L._score = Z),
                      (L._indexes.len = 0),
                      (a[f] = L));
                  }
                  if (((a.obj = H), (a._score = Z), P.push(a), P.length >= U))
                    return P;
                }
              else
                for (var K = 0; K < S.length; K++) {
                  var L = S[K];
                  if (
                    L != ye &&
                    (ee(L) || (L = g(L)),
                    (L._score = Z),
                    (L._indexes.len = 0),
                    P.push(L),
                    P.length >= U)
                  )
                    return P;
                }
              return P;
            },
            D = (S, v, P = !1, U = !1) => {
              if (P === !1 && S.containsSpace) return k(S, v, U);
              for (
                var K = S._lower,
                  H = S.lowerCodes,
                  L = H[0],
                  X = v._targetLowerCodes,
                  a = H.length,
                  f = X.length,
                  h = 0,
                  p = 0,
                  b = 0;
                ;
              ) {
                var _ = L === X[p];
                if (_) {
                  if (((ue[b++] = p), ++h, h === a)) break;
                  L = H[h];
                }
                if ((++p, p >= f)) return ye;
              }
              var h = 0,
                x = !1,
                I = 0,
                C = v._nextBeginningIndexes;
              (C === ye && (C = v._nextBeginningIndexes = Y(v.target)),
                (p = ue[0] === 0 ? 0 : C[ue[0] - 1]));
              var w = 0;
              if (p !== f)
                for (;;)
                  if (p >= f) {
                    if (h <= 0 || (++w, w > 200)) break;
                    --h;
                    var j = z[--I];
                    p = C[j];
                  } else {
                    var _ = H[h] === X[p];
                    if (_) {
                      if (((z[I++] = p), ++h, h === a)) {
                        x = !0;
                        break;
                      }
                      ++p;
                    } else p = C[p];
                  }
              var Q = a <= 1 ? -1 : v._targetLower.indexOf(K, ue[0]),
                T = !!~Q,
                J = T ? Q === 0 || v._nextBeginningIndexes[Q - 1] === Q : !1;
              if (T && !J) {
                for (var R = 0; R < C.length; R = C[R])
                  if (!(R <= Q)) {
                    for (
                      var re = 0;
                      re < a && H[re] === v._targetLowerCodes[R + re];
                      re++
                    );
                    if (re === a) {
                      ((Q = R), (J = !0));
                      break;
                    }
                  }
              }
              var G = (ie) => {
                for (var ae = 0, Yt = 0, Ce = 1; Ce < a; ++Ce)
                  ie[Ce] - ie[Ce - 1] !== 1 && ((ae -= ie[Ce]), ++Yt);
                var Ve = ie[a - 1] - ie[0] - (a - 1);
                if (
                  ((ae -= (12 + Ve) * Yt),
                  ie[0] !== 0 && (ae -= ie[0] * ie[0] * 0.2),
                  !x)
                )
                  ae *= 1e3;
                else {
                  for (var Rt = 1, Ce = C[0]; Ce < f; Ce = C[Ce]) ++Rt;
                  Rt > 24 && (ae *= (Rt - 24) * 10);
                }
                return (
                  (ae -= (f - a) / 2),
                  T && (ae /= 1 + a * a * 1),
                  J && (ae /= 1 + a * a * 1),
                  (ae -= (f - a) / 2),
                  ae
                );
              };
              if (x)
                if (J) {
                  for (var R = 0; R < a; ++R) ue[R] = Q + R;
                  var be = ue,
                    we = G(ue);
                } else
                  var be = z,
                    we = G(z);
              else {
                if (T) for (var R = 0; R < a; ++R) ue[R] = Q + R;
                var be = ue,
                  we = G(be);
              }
              v._score = we;
              for (var R = 0; R < a; ++R) v._indexes[R] = be[R];
              v._indexes.len = a;
              const Qe = new l();
              return (
                (Qe.target = v.target),
                (Qe._score = v._score),
                (Qe._indexes = v._indexes),
                Qe
              );
            },
            k = (S, v, P) => {
              for (
                var U = new Set(),
                  K = 0,
                  H = ye,
                  L = 0,
                  X = S.spaceSearches,
                  a = X.length,
                  f = 0,
                  p = () => {
                    for (let J = f - 1; J >= 0; J--)
                      v._nextBeginningIndexes[O[J * 2 + 0]] = O[J * 2 + 1];
                  },
                  b = !1,
                  T = 0;
                T < a;
                ++T
              ) {
                E[T] = Z;
                var _ = X[T];
                if (((H = D(_, v)), P)) {
                  if (H === ye) continue;
                  b = !0;
                } else if (H === ye) return (p(), ye);
                var h = T === a - 1;
                if (!h) {
                  var x = H._indexes,
                    I = !0;
                  for (let R = 0; R < x.len - 1; R++)
                    if (x[R + 1] - x[R] !== 1) {
                      I = !1;
                      break;
                    }
                  if (I) {
                    var C = x[x.len - 1] + 1,
                      w = v._nextBeginningIndexes[C - 1];
                    for (
                      let R = C - 1;
                      R >= 0 && w === v._nextBeginningIndexes[R];
                      R--
                    )
                      ((v._nextBeginningIndexes[R] = C),
                        (O[f * 2 + 0] = R),
                        (O[f * 2 + 1] = w),
                        f++);
                  }
                }
                ((K += H._score / a),
                  (E[T] = H._score / a),
                  H._indexes[0] < L && (K -= (L - H._indexes[0]) * 2),
                  (L = H._indexes[0]));
                for (var j = 0; j < H._indexes.len; ++j) U.add(H._indexes[j]);
              }
              if (P && !b) return ye;
              p();
              var Q = D(S, v, !0);
              if (Q !== ye && Q._score > K) {
                if (P) for (var T = 0; T < a; ++T) E[T] = Q._score / a;
                return Q;
              }
              (P && (H = v), (H._score = K));
              var T = 0;
              for (let J of U) H._indexes[T++] = J;
              return ((H._indexes.len = T), H);
            },
            V = (S) =>
              S.replace(new RegExp("\\p{Script=Latin}+", "gu"), (v) =>
                v.normalize("NFD"),
              ).replace(/[\u0300-\u036f]/g, ""),
            W = (S) => {
              S = V(S);
              for (
                var v = S.length,
                  P = S.toLowerCase(),
                  U = [],
                  K = 0,
                  H = !1,
                  L = 0;
                L < v;
                ++L
              ) {
                var X = (U[L] = P.charCodeAt(L));
                if (X === 32) {
                  H = !0;
                  continue;
                }
                var a =
                  X >= 97 && X <= 122
                    ? X - 97
                    : X >= 48 && X <= 57
                      ? 26
                      : X <= 127
                        ? 30
                        : 31;
                K |= 1 << a;
              }
              return {
                lowerCodes: U,
                bitflags: K,
                containsSpace: H,
                _lower: P,
              };
            },
            F = (S) => {
              for (
                var v = S.length, P = [], U = 0, K = !1, H = !1, L = 0;
                L < v;
                ++L
              ) {
                var X = S.charCodeAt(L),
                  a = X >= 65 && X <= 90,
                  f = a || (X >= 97 && X <= 122) || (X >= 48 && X <= 57),
                  p = (a && !K) || !H || !f;
                ((K = a), (H = f), p && (P[U++] = L));
              }
              return P;
            },
            Y = (S) => {
              S = V(S);
              for (
                var v = S.length, P = F(S), U = [], K = P[0], H = 0, L = 0;
                L < v;
                ++L
              )
                K > L
                  ? (U[L] = K)
                  : ((K = P[++H]), (U[L] = K === void 0 ? v : K));
              return U;
            },
            le = new Map(),
            Ae = new Map(),
            ue = [],
            z = [],
            O = [],
            N = [],
            E = [],
            ne = [],
            M = [],
            se = (S, v) => {
              var P = S[v];
              if (P !== void 0) return P;
              if (typeof v == "function") return v(S);
              var U = v;
              Array.isArray(v) || (U = v.split("."));
              for (var K = U.length, H = -1; S && ++H < K; ) S = S[U[H]];
              return S;
            },
            ee = (S) => typeof S == "object" && typeof S._bitflags == "number",
            de = 1 / 0,
            Z = -de,
            Re = [];
          Re.total = 0;
          var ye = null,
            Me = i(""),
            Ue = (S) => {
              var v = [],
                P = 0,
                U = {},
                K = (H) => {
                  for (var L = 0, X = v[L], a = 1; a < P; ) {
                    var f = a + 1;
                    ((L = a),
                      f < P && v[f]._score < v[a]._score && (L = f),
                      (v[(L - 1) >> 1] = v[L]),
                      (a = 1 + (L << 1)));
                  }
                  for (
                    var p = (L - 1) >> 1;
                    L > 0 && X._score < v[p]._score;
                    p = ((L = p) - 1) >> 1
                  )
                    v[L] = v[p];
                  v[L] = X;
                };
              return (
                (U.add = (H) => {
                  var L = P;
                  v[P++] = H;
                  for (
                    var X = (L - 1) >> 1;
                    L > 0 && H._score < v[X]._score;
                    X = ((L = X) - 1) >> 1
                  )
                    v[L] = v[X];
                  v[L] = H;
                }),
                (U.poll = (H) => {
                  if (P !== 0) {
                    var L = v[0];
                    return ((v[0] = v[--P]), K(), L);
                  }
                }),
                (U.peek = (H) => {
                  if (P !== 0) return v[0];
                }),
                (U.replaceTop = (H) => {
                  ((v[0] = H), K());
                }),
                U
              );
            },
            xt = Ue();
          return { single: n, go: s, prepare: i, cleanup: o };
        });
      })(Pn)),
    Pn.exports
  );
}
var Mc = Rc();
const Nc = Oc(Mc),
  jc = "/assets/download-D6nI_m55.png",
  Jc = "/assets/picture-DZM-i1Px.png",
  ro = "/assets/headphones-BNfcfics.png",
  Hc = "/assets/file-Ddch_369.png",
  Uc = "/assets/file-pdf-D0N7-B8L.png",
  Vc = "/assets/file-zipper-CzbGIq9D.png",
  Wc = "/assets/clapperboard-ClWhMM8P.png",
  Kc = "/assets/document-BQ_ME61f.png",
  zc = "/assets/pencil-FIqcwr9R.png",
  Gc = "/assets/folder-XttvJZsQ.png",
  qc = { class: "split fileName" },
  Xc = ["src"],
  Yc = { key: 0 },
  Zc = { class: "split" },
  eu = { class: "split" },
  tu = { class: "split icons" },
  nu = ["src"],
  su = ["src"],
  ru = ["src"],
  iu = {
    __name: "FileRow",
    props: {
      file: { type: Object, required: !0 },
      selected: { type: Boolean, required: !0 },
    },
    emits: ["delete", "select", "rename", "visible", "open-folder"],
    setup(e, { emit: t }) {
      const n = t,
        s = e,
        r = oe(!1),
        i = oe(""),
        o = oe(null),
        l = Xe("currentPath", oe(""));
      function c() {
        n("delete", s.file.name);
      }
      function d() {
        n("select", s.file.name);
      }
      function u() {
        (d(), (r.value = !0));
        const W = s.file.name.lastIndexOf(".");
        ((i.value = W > 0 ? s.file.name.substring(0, W) : s.file.name),
          setTimeout(() => {
            (o.value.focus(), o.value.select());
          }, 0));
      }
      function A() {
        ((r.value = !1), (i.value = ""));
      }
      function y(W) {
        W.key === "Enter" ? g() : W.key === "Escape" && A();
      }
      async function g() {
        if (!i.value || i.value === s.file.name) {
          A();
          return;
        }
        (n("rename", s.file.name, i.value), (r.value = !1));
      }
      const m = oe(null);
      async function $(W) {
        try {
          const F = l.value ? `?path=${encodeURIComponent(l.value)}` : "",
            Y = await fetch(`/api/files/${encodeURIComponent(W)}${F}`, {
              credentials: "include",
            });
          if (!Y.ok) throw new Error("Failed to download file");
          const le = await Y.blob(),
            Ae = window.URL.createObjectURL(le);
          ((m.value.href = Ae),
            (m.value.download = W),
            m.value.click(),
            window.URL.revokeObjectURL(Ae));
        } catch (F) {
          console.error("Error downloading file:", F);
        }
      }
      function D() {
        n("visible", s.file);
      }
      function k() {
        s.file.type === "folder" || s.file.isFolder
          ? n("open-folder", s.file)
          : D();
      }
      const V = De(() => {
        switch (s.file.type) {
          case "mp3":
          case "wav":
          case "flac":
          case "aiff":
            return ro;
          case "png":
          case "jpg":
          case "jpeg":
          case "tif":
          case "tiff":
          case "raw":
            return Jc;
          case "pdf":
            return Uc;
          case "zip":
            return Vc;
          case "mp4":
          case "mov":
          case "avi":
            return Wc;
          case "txt":
          case "docx":
          case "doc":
          case "csv":
          case "log":
          case "xml":
          case "md":
          case "json":
            return Kc;
          case "folder":
            return Gc;
          default:
            return Hc;
        }
      });
      return (W, F) => (
        ce(),
        ve(
          "div",
          {
            class: Ct(["file-component file-grid", { selected: e.selected }]),
            onClick: Jt(d, ["stop"]),
            onDblclick: k,
          },
          [
            B("div", qc, [
              B(
                "img",
                { class: "fileIcon", src: V.value, alt: "" },
                null,
                8,
                Xc,
              ),
              r.value
                ? gn(
                    (ce(),
                    ve(
                      "input",
                      {
                        key: 1,
                        ref_key: "inputRef",
                        ref: o,
                        "onUpdate:modelValue":
                          F[0] || (F[0] = (Y) => (i.value = Y)),
                        onClick: F[1] || (F[1] = Jt(() => {}, ["stop"])),
                        onBlur: A,
                        onKeydown: y,
                        class: "filename-input",
                        type: "text",
                      },
                      null,
                      544,
                    )),
                    [[Vn, i.value]],
                  )
                : (ce(), ve("span", Yc, Ge(e.file.name), 1)),
            ]),
            F[3] ||
              (F[3] = B(
                "div",
                { class: "split" },
                [B("span", null, "User icon")],
                -1,
              )),
            B("div", Zc, [B("span", null, Ge(e.file.editDate), 1)]),
            B("div", eu, [B("span", null, Ge(e.file.size), 1)]),
            B("div", tu, [
              B("button", { onClick: Jt(c, ["stop"]), class: "fileBtn" }, [
                B(
                  "img",
                  { class: "fileBtnIcon", src: Ie(Xi), alt: "" },
                  null,
                  8,
                  nu,
                ),
              ]),
              B(
                "button",
                {
                  onClick: F[2] || (F[2] = Jt((Y) => $(e.file.name), ["stop"])),
                  class: "fileBtn",
                },
                [
                  B(
                    "img",
                    { class: "fileBtnIcon", src: Ie(jc), alt: "" },
                    null,
                    8,
                    su,
                  ),
                ],
              ),
              B("button", { onClick: Jt(u, ["stop"]), class: "fileBtn" }, [
                B(
                  "img",
                  { class: "fileBtnIcon", src: Ie(zc), alt: "" },
                  null,
                  8,
                  ru,
                ),
              ]),
            ]),
            B(
              "a",
              { ref_key: "downloadLink", ref: m, style: { display: "none" } },
              null,
              512,
            ),
          ],
          34,
        )
      );
    },
  },
  ou = St(iu, [["__scopeId", "data-v-87db9df2"]]),
  lu = "/assets/white-cross-CkdCFONJ.png",
  au = "/assets/eye-crossed-Dbfk6nar.png",
  cu = { class: "popup-window" },
  uu = { key: 0, class: "loader" },
  fu = ["src"],
  Au = ["src"],
  du = { class: "audioTemplate" },
  pu = ["src"],
  hu = ["src"],
  gu = ["data"],
  vu = { key: 4, class: "text-preview" },
  mu = ["src"],
  _u = {
    __name: "DialogWindow",
    props: { file: { type: Object, required: !0 } },
    emits: ["close"],
    setup(e, { emit: t }) {
      const n = e,
        s = t,
        r = Xe("currentPath", oe("")),
        i = oe(""),
        o = oe(!0);
      function l() {
        s("close");
      }
      function c(u) {
        const A = r.value ? `?path=${encodeURIComponent(r.value)}` : "";
        return `/api/files/${encodeURIComponent(u)}${A}`;
      }
      const d = De(() => {
        switch (n.file.type) {
          case "mp3":
          case "wav":
          case "flac":
          case "aiff":
            return "audio";
          case "png":
          case "jpg":
          case "jpeg":
          case "tif":
          case "tiff":
          case "raw":
            return "picture";
          case "pdf":
            return "pdf";
          case "zip":
            return "zip";
          case "mp4":
          case "mov":
          case "avi":
            return "video";
          case "txt":
          case "csv":
          case "log":
          case "xml":
          case "md":
          case "json":
            return "text";
          default:
            return "cantDisplay";
        }
      });
      return (
        bt(
          () => n.file,
          async (u) => {
            if (!u) return;
            o.value = !0;
            const A = await fetch(c(u.name), { credentials: "include" });
            ((i.value = await A.text()), (o.value = !1));
          },
          { immediate: !0 },
        ),
        (u, A) => (
          ce(),
          ve("div", { class: "overlay", onClick: l }, [
            B("div", cu, [
              o.value
                ? (ce(),
                  ve("div", uu, [
                    ...(A[5] ||
                      (A[5] = [B("div", { class: "spinner" }, null, -1)])),
                  ]))
                : Le("", !0),
              gn(
                B(
                  "div",
                  null,
                  [
                    d.value === "video"
                      ? (ce(),
                        ve(
                          "video",
                          {
                            key: 0,
                            controls: "",
                            src: c(e.file.name),
                            onLoadeddata:
                              A[0] || (A[0] = (y) => (o.value = !1)),
                          },
                          null,
                          40,
                          fu,
                        ))
                      : Le("", !0),
                    d.value === "picture"
                      ? (ce(),
                        ve(
                          "img",
                          {
                            key: 1,
                            class: "imageDisplay",
                            src: c(e.file.name),
                            onLoad: A[1] || (A[1] = (y) => (o.value = !1)),
                          },
                          null,
                          40,
                          Au,
                        ))
                      : Le("", !0),
                    d.value === "audio"
                      ? (ce(),
                        ve(
                          "div",
                          {
                            key: 2,
                            class: "audio",
                            onLoadeddata:
                              A[2] || (A[2] = (y) => (o.value = !1)),
                          },
                          [
                            B("div", du, [
                              B(
                                "img",
                                { src: Ie(ro), alt: "", class: "headphoneImg" },
                                null,
                                8,
                                pu,
                              ),
                            ]),
                            B(
                              "audio",
                              { controls: "", src: c(e.file.name) },
                              null,
                              8,
                              hu,
                            ),
                          ],
                          32,
                        ))
                      : Le("", !0),
                    d.value === "pdf"
                      ? (ce(),
                        ve(
                          "div",
                          {
                            key: 3,
                            class: "pdf",
                            onLoad: A[3] || (A[3] = (y) => (o.value = !1)),
                          },
                          [
                            B(
                              "object",
                              {
                                data: c(e.file.name),
                                width: "800",
                                height: "500",
                              },
                              null,
                              8,
                              gu,
                            ),
                          ],
                          32,
                        ))
                      : Le("", !0),
                    d.value === "text"
                      ? (ce(), ve("pre", vu, Ge(i.value), 1))
                      : Le("", !0),
                    d.value === "cantDisplay"
                      ? (ce(),
                        ve(
                          "div",
                          {
                            key: 5,
                            class: "cantDisplay",
                            onLoad: A[4] || (A[4] = (y) => (o.value = !1)),
                          },
                          [
                            B(
                              "img",
                              {
                                src: Ie(au),
                                alt: "",
                                class: "cantDisplayIcon",
                              },
                              null,
                              8,
                              mu,
                            ),
                            A[6] ||
                              (A[6] = B(
                                "span",
                                null,
                                "This file cannot be displayed",
                                -1,
                              )),
                          ],
                          32,
                        ))
                      : Le("", !0),
                    B(
                      "button",
                      {
                        class: "close",
                        style: Xn({ backgroundImage: `url(${Ie(lu)})` }),
                        onClick: l,
                      },
                      null,
                      4,
                    ),
                  ],
                  512,
                ),
                [[ga, !o.value]],
              ),
            ]),
          ])
        )
      );
    },
  },
  yu = St(_u, [["__scopeId", "data-v-72dd5af5"]]),
  bu = { key: 0 },
  Cu = { key: 0, class: "navigation" },
  Iu = { class: "path-label" },
  wu = { class: "file-list" },
  Eu = {
    __name: "FileArea",
    props: { selectedFile: { type: String, default: null } },
    emits: ["select"],
    setup(e, { expose: t, emit: n }) {
      const s = oe([]),
        r = oe(!1),
        i = oe(null),
        o = oe(!1),
        l = oe(null),
        c = Xe("currentPath", oe("")),
        d = Xe("searchQuery"),
        u = n,
        A = e;
      function y(O) {
        u("select", O);
      }
      async function g(O) {
        (await W(O.target.files), (i.value.value = null));
      }
      function m(O) {
        (O.preventDefault(), (r.value = !0));
      }
      function $() {
        r.value = !1;
      }
      async function D(O) {
        (O.preventDefault(), (r.value = !1));
        const N = O.dataTransfer.items;
        if (N && N.length && N[0].webkitGetAsEntry) {
          const E = [],
            ne = (se, ee = "") =>
              new Promise((de) => {
                se.isFile
                  ? se.file((Z) => {
                      ((Z.relativePath = ee + Z.name), E.push(Z), de());
                    })
                  : se.isDirectory
                    ? se.createReader().readEntries(async (Re) => {
                        for (const ye of Re) await ne(ye, ee + se.name + "/");
                        de();
                      })
                    : de();
              }),
            M = [];
          for (let se = 0; se < N.length; se++) {
            const ee = N[se].webkitGetAsEntry();
            ee && M.push(ne(ee));
          }
          (await Promise.all(M), await W(E, !0));
        } else await W(O.dataTransfer.files);
      }
      async function k() {
        try {
          const O = c.value ? `?path=${encodeURIComponent(c.value)}` : "",
            N = await fetch(`/api/files${O}`, { credentials: "include" });
          if (!N.ok) throw new Error("Failed to fetch files");
          const E = await N.json();
          s.value = E;
        } catch (O) {
          console.error("Error fetching files:", O);
        }
      }
      Xt(() => {
        k();
      });
      async function V(O) {
        try {
          const N = c.value ? `?path=${encodeURIComponent(c.value)}` : "";
          if (
            !(
              await fetch(`/api/files/${O}${N}`, {
                credentials: "include",
                method: "DELETE",
              })
            ).ok
          )
            throw new Error("Failed to delete file");
          await k();
        } catch (N) {
          console.error(N);
        }
      }
      async function W(O, N = !1) {
        if (!O || !O.length) return;
        const E = new FormData();
        for (const M of O)
          N && (M.relativePath || M.webkitRelativePath)
            ? (E.append("files", M),
              E.append("path", M.relativePath || M.webkitRelativePath))
            : E.append("file", M);
        const ne = c.value ? `?path=${encodeURIComponent(c.value)}` : "";
        (await fetch((N ? "/api/upload-folder" : "/api/upload") + ne, {
          method: "POST",
          body: E,
          credentials: "include",
        }),
          await k());
      }
      async function F(O, N) {
        try {
          const E = c.value ? `?path=${encodeURIComponent(c.value)}` : "";
          if (
            !(
              await fetch(`/api/files/${O}${E}`, {
                credentials: "include",
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ newName: N }),
              })
            ).ok
          )
            throw new Error("Failed to rename file");
          await k();
        } catch (E) {
          console.error(E);
        }
      }
      function Y(O) {
        ((l.value = O), (o.value = !0));
      }
      function le() {
        o.value = !1;
      }
      function Ae(O) {
        (O.isFolder || O.type === "folder") &&
          ((c.value = c.value ? `${c.value}/${O.name}` : O.name), k());
      }
      function ue() {
        if (!c.value) return;
        const O = c.value.split("/");
        (O.pop(), (c.value = O.join("/")), k());
      }
      const z = De(() =>
        d.value
          ? Nc.go(d.value, s.value, { key: "name", threshold: -1e4 }).map(
              (N) => N.obj,
            )
          : s.value,
      );
      return (
        t({ fetchFiles: k }),
        (O, N) => (
          ce(),
          ve(
            "section",
            {
              class: Ct(["dropzone-container", { dragging: r.value }]),
              onDragover: m,
              onDragleave: $,
              onDrop: D,
            },
            [
              B(
                "input",
                {
                  ref_key: "fileInput",
                  ref: i,
                  type: "file",
                  multiple: "",
                  class: "hidden-input",
                  onChange: g,
                },
                null,
                544,
              ),
              o.value
                ? (ce(),
                  ve("div", bu, [
                    ge(yu, { onClose: le, file: l.value }, null, 8, ["file"]),
                  ]))
                : Le("", !0),
              B("div", null, [
                Ie(c)
                  ? (ce(),
                    ve("div", Cu, [
                      B("button", { onClick: ue }, "Tillbaka"),
                      B("span", Iu, Ge(Ie(c)), 1),
                    ]))
                  : Le("", !0),
                N[0] ||
                  (N[0] = B(
                    "div",
                    { class: "file-header file-grid" },
                    [
                      B("span", null, "Name"),
                      B("span", { class: "owner-text" }, "Owner"),
                      B("span", null, "Last modified"),
                      B("span", null, "Size"),
                      B("span"),
                    ],
                    -1,
                  )),
                B("div", wu, [
                  (ce(!0),
                  ve(
                    Ke,
                    null,
                    _l(
                      z.value,
                      (E) => (
                        ce(),
                        zs(
                          ou,
                          {
                            key: E.name,
                            file: E,
                            selected: E.name === A.selectedFile,
                            onSelect: y,
                            onDelete: V,
                            onRename: F,
                            onVisible: Y,
                            onOpenFolder: Ae,
                          },
                          null,
                          8,
                          ["file", "selected"],
                        )
                      ),
                    ),
                    128,
                  )),
                ]),
              ]),
            ],
            34,
          )
        )
      );
    },
  },
  Su = St(Eu, [["__scopeId", "data-v-724ddca7"]]),
  xu = "/assets/search-BS5wTmu-.png",
  Bu = { class: "search-bar" },
  Qu = { class: "search-icon" },
  Tu = ["src"],
  ku = {
    __name: "SearchBar",
    props: { modelValue: {}, modelModifiers: {} },
    emits: ["update:modelValue"],
    setup(e) {
      const t = Bl(e, "modelValue");
      return (n, s) => (
        ce(),
        ve("div", Bu, [
          B("span", Qu, [
            B("img", { src: Ie(xu), alt: "Search icon" }, null, 8, Tu),
          ]),
          gn(
            B(
              "input",
              {
                "onUpdate:modelValue": s[0] || (s[0] = (r) => (t.value = r)),
                type: "text",
                placeholder: "Sök på Duck Drive...",
                class: "search-input",
                id: "search-input",
              },
              null,
              512,
            ),
            [[Vn, t.value]],
          ),
        ])
      );
    },
  },
  Fu = St(ku, [["__scopeId", "data-v-ebac9cf6"]]),
  $u = { class: "login-container" },
  Pu = { class: "login-box" },
  Lu = { class: "left-section" },
  Ou = ["src"],
  Du = { class: "right-section" },
  Ru = { class: "input-group" },
  Mu = { class: "input-group" },
  Nu = { class: "button-container" },
  ju = { type: "submit", class: "primary-button" },
  Ju = {
    __name: "LoginForm",
    emits: ["login-success"],
    setup(e, { emit: t }) {
      const n = t,
        s = oe(""),
        r = oe(""),
        i = oe(!1),
        o = oe(""),
        l = oe(!1);
      async function c() {
        ((o.value = ""), (l.value = !1));
        const d = i.value ? "/api/register" : "/api/login";
        try {
          const u = await fetch(d, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify({ username: s.value, password: r.value }),
            }),
            A = await u.json();
          if (!u.ok) {
            ((o.value = A.error), (l.value = !1));
            return;
          }
          i.value
            ? ((l.value = !0),
              (o.value = "Registrering lyckades!"),
              (i.value = !1),
              (s.value = ""),
              (r.value = ""))
            : n("login-success", s.value);
        } catch {
          ((o.value = "Connection error"), (l.value = !1));
        }
      }
      return (d, u) => (
        ce(),
        ve("div", $u, [
          B("div", Pu, [
            B("div", Lu, [
              B(
                "img",
                { src: Ie(Yi), alt: "Duck icon", class: "icon" },
                null,
                8,
                Ou,
              ),
              ge(
                vs,
                { name: "fade", mode: "out-in" },
                {
                  default: Tn(() => [
                    (ce(),
                    ve(
                      "h1",
                      { key: i.value },
                      Ge(i.value ? "Skapa konto" : "Logga in"),
                      1,
                    )),
                  ]),
                  _: 1,
                },
              ),
            ]),
            B("div", Du, [
              B(
                "form",
                { onSubmit: Jt(c, ["prevent"]) },
                [
                  B("div", Ru, [
                    gn(
                      B(
                        "input",
                        {
                          "onUpdate:modelValue":
                            u[0] || (u[0] = (A) => (s.value = A)),
                          type: "text",
                          placeholder: "Användarnamn",
                          required: "",
                          class: "text-input",
                        },
                        null,
                        512,
                      ),
                      [[Vn, s.value]],
                    ),
                  ]),
                  B("div", Mu, [
                    gn(
                      B(
                        "input",
                        {
                          "onUpdate:modelValue":
                            u[1] || (u[1] = (A) => (r.value = A)),
                          type: "password",
                          placeholder: "Lösenord",
                          required: "",
                          class: "text-input",
                        },
                        null,
                        512,
                      ),
                      [[Vn, r.value]],
                    ),
                  ]),
                  o.value
                    ? (ce(),
                      ve(
                        "p",
                        { key: 0, class: Ct(["error", { success: l.value }]) },
                        Ge(o.value),
                        3,
                      ))
                    : Le("", !0),
                  B("div", Nu, [
                    B(
                      "button",
                      {
                        type: "button",
                        onClick: u[2] || (u[2] = (A) => (i.value = !i.value)),
                        class: "secondary-button",
                      },
                      [
                        ge(
                          vs,
                          { name: "fade", mode: "out-in" },
                          {
                            default: Tn(() => [
                              (ce(),
                              ve(
                                "span",
                                { key: i.value },
                                Ge(
                                  i.value
                                    ? "Har du redan ett konto? Logga in"
                                    : "Inget konto? Registrera dig här",
                                ),
                                1,
                              )),
                            ]),
                            _: 1,
                          },
                        ),
                      ],
                    ),
                    B("button", ju, [
                      ge(
                        vs,
                        { name: "fade", mode: "out-in" },
                        {
                          default: Tn(() => [
                            (ce(),
                            ve(
                              "span",
                              { key: i.value },
                              Ge(i.value ? "Registrera" : "Logga in"),
                              1,
                            )),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                  ]),
                ],
                32,
              ),
            ]),
          ]),
        ])
      );
    },
  },
  Hu = St(Ju, [["__scopeId", "data-v-ae1da13c"]]),
  Uu = "/assets/circle-user-DlsOaiCA.png",
  Vu = "/assets/user-logout-Chc_fLdY.png",
  Wu = ["src"],
  Ku = { key: 0, class: "dropdown" },
  zu = ["src"],
  Gu = {
    __name: "UserDropdown",
    setup(e) {
      const t = oe(!1),
        n = oe(null);
      function s() {
        t.value = !t.value;
      }
      no(n, () => {
        t.value = !1;
      });
      async function r() {
        try {
          if (
            !(
              await fetch("/api/logout", {
                method: "POST",
                credentials: "include",
              })
            ).ok
          ) {
            console.error("Logout failed");
            return;
          }
          window.location.reload();
        } catch (i) {
          console.error("Could not logout", i);
        }
      }
      return (i, o) => (
        ce(),
        ve(
          "div",
          { class: "logout-section", ref_key: "dropdownRef", ref: n },
          [
            B(
              "img",
              { src: Ie(Uu), alt: "User icon", class: "user-icon", onClick: s },
              null,
              8,
              Wu,
            ),
            t.value
              ? (ce(),
                ve("div", Ku, [
                  B("button", { class: "userdropdown-button", onClick: r }, [
                    B(
                      "img",
                      {
                        src: Ie(Vu),
                        alt: "Logout icon",
                        class: "dropdown-icon",
                      },
                      null,
                      8,
                      zu,
                    ),
                    o[0] || (o[0] = Ht(" Logga ut ", -1)),
                  ]),
                ]))
              : Le("", !0),
          ],
          512,
        )
      );
    },
  },
  qu = St(Gu, [["__scopeId", "data-v-80a50e63"]]),
  Xu = ["color-scheme"],
  Yu = { class: "content-wrapper" },
  Zu = { class: "header-bar" },
  ef = { class: "switch" },
  tf = { class: "main-content" },
  nf = {
    __name: "App",
    setup(e) {
      const t = oe(null),
        n = oe(""),
        s = oe(null),
        r = oe(!1),
        i = oe(""),
        o = oe(null),
        l = Sc({
          selector: "body",
          attribute: "color-scheme",
          valueDark: "dark",
          valueLight: "light",
        }),
        c = fc(l);
      function d(g) {
        o.value = g;
      }
      function u() {
        o.value = null;
      }
      (kn("refreshFiles", () => {
        t.value && t.value.fetchFiles();
      }),
        kn("searchQuery", n),
        kn("currentPath", i));
      async function A() {
        try {
          const m = await (await fetch("/api/auth/status")).json();
          ((r.value = m.authenticated), (s.value = m.username));
        } catch (g) {
          console.error("auth check failed", g);
        }
      }
      function y(g) {
        ((r.value = !0), (s.value = g));
      }
      return (
        Xt(() => {
          A();
        }),
        (g, m) => (
          ce(),
          ve(
            "div",
            { class: "app-root", "color-scheme": Ie(l) ? "dark" : "light" },
            [
              r.value
                ? (ce(),
                  ve(
                    "div",
                    {
                      key: 1,
                      class: "app-container",
                      onClick: m[2] || (m[2] = ($) => u()),
                    },
                    [
                      ge(Lc),
                      B("div", Yu, [
                        B("div", Zu, [
                          ge(
                            Fu,
                            {
                              modelValue: n.value,
                              "onUpdate:modelValue":
                                m[0] || (m[0] = ($) => (n.value = $)),
                            },
                            null,
                            8,
                            ["modelValue"],
                          ),
                          B("label", ef, [
                            B("input", {
                              type: "checkbox",
                              onClick: m[1] || (m[1] = ($) => Ie(c)()),
                            }),
                            m[3] ||
                              (m[3] = B(
                                "span",
                                { class: "slider round" },
                                null,
                                -1,
                              )),
                          ]),
                          ge(qu),
                        ]),
                        B("main", tf, [
                          ge(
                            Su,
                            {
                              onSelect: d,
                              "selected-file": o.value,
                              "search-query": n.value,
                              ref_key: "fileAreaRef",
                              ref: t,
                            },
                            null,
                            8,
                            ["selected-file", "search-query"],
                          ),
                        ]),
                      ]),
                    ],
                  ))
                : (ce(), zs(Hu, { key: 0, onLoginSuccess: y })),
            ],
            8,
            Xu,
          )
        )
      );
    },
  };
La(nf).mount("#app");
