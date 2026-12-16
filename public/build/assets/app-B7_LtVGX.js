const __vite__mapDeps = (
    i,
    m = __vite__mapDeps,
    d = m.f ||
        (m.f = [
            'assets/Index-BfJ14eJx.js',
            'assets/dist-DYbTWcPd.js',
            'assets/Dashboard-CkgHOi-4.js',
            'assets/Error-Cu_qZLEa.js',
            'assets/Index-CiGfJVNT.js',
            'assets/Index-CBUXRzVV.js',
            'assets/Index-5S0lgpiq.js',
            'assets/Create-BAThdRgo.js',
            'assets/Index-DCQ5K0Ve.js',
            'assets/Welcome-DyUlr-zG.js',
            'assets/ForgotPassword-CvatYfxZ.js',
            'assets/InputError-CHw3YbG1.js',
            'assets/password-DZYPYkHD.js',
            'assets/utils-CnTRepNJ.js',
            'assets/wayfinder-Dp7PqxvV.js',
            'assets/Login-h71n41lG.js',
            'assets/dist-CqREJl01.js',
            'assets/ResetPassword-DLHotB-0.js',
            'assets/Label-BvrSO6ii.js',
            'assets/createLucideIcon-B2HUAZTc.js',
            'assets/Appearance-CviFUINx.js',
            'assets/Heading-Cf3bqUJ1.js',
            'assets/Security-D7ccaWZL.js',
        ]),
) => i.map((i) => d[i]);
import {
    $ as e,
    $n as t,
    $t as n,
    A as r,
    An as i,
    At as a,
    B as o,
    Bn as s,
    Bt as c,
    C as l,
    Cn as u,
    Ct as d,
    D as f,
    Dn as p,
    Dt as m,
    E as h,
    En as g,
    Et as _,
    F as v,
    Fn as y,
    Ft as b,
    G as x,
    Gn as S,
    Gt as C,
    H as w,
    Hn as T,
    Ht as E,
    I as D,
    In as ee,
    It as te,
    J as O,
    Jn as k,
    Jt as ne,
    K as A,
    Kn as re,
    Kt as ie,
    L as ae,
    Ln as oe,
    Lt as se,
    M as ce,
    Mn as le,
    Mt as ue,
    N as de,
    Nn as fe,
    Nt as pe,
    O as me,
    On as he,
    Ot as ge,
    P as _e,
    Pn as ve,
    Pt as ye,
    Q as be,
    Qn as xe,
    Qt as Se,
    R as Ce,
    Rn as we,
    Rt as Te,
    S as Ee,
    Sn as De,
    St as Oe,
    T as ke,
    Tn as Ae,
    Tt as je,
    U as Me,
    Un as Ne,
    Ut as Pe,
    V as Fe,
    Vn as Ie,
    Vt as Le,
    W as Re,
    Wn as ze,
    Wt as j,
    X as M,
    Xn as Be,
    Xt as Ve,
    Y as N,
    Yn as He,
    Yt as Ue,
    Z as We,
    Zn as Ge,
    Zt as P,
    _ as Ke,
    _n as qe,
    _t as Je,
    an as Ye,
    ar as Xe,
    at as F,
    b as Ze,
    bn as Qe,
    bt as $e,
    c as et,
    cn as tt,
    cr as I,
    ct as nt,
    d as rt,
    dn as it,
    dr as at,
    dt as ot,
    en as st,
    er as ct,
    et as lt,
    f as ut,
    fn as dt,
    fr as ft,
    ft as pt,
    g as mt,
    gn as ht,
    gt,
    h as _t,
    hn as vt,
    ht as yt,
    i as bt,
    in as xt,
    ir as L,
    it as St,
    j as Ct,
    jn as wt,
    jt as R,
    k as Tt,
    kn as Et,
    kt as Dt,
    l as Ot,
    ln as kt,
    lr as At,
    lt as jt,
    m as Mt,
    mn as Nt,
    mt as Pt,
    nn as Ft,
    nr as z,
    nt as It,
    o as Lt,
    on as Rt,
    or as zt,
    ot as Bt,
    p as Vt,
    pn as Ht,
    pt as Ut,
    q as B,
    qn as Wt,
    qt as Gt,
    rn as Kt,
    rr as qt,
    rt as V,
    s as Jt,
    sn as Yt,
    sr as H,
    st as Xt,
    t as Zt,
    tn as Qt,
    tr as $t,
    tt as en,
    u as tn,
    un as nn,
    ur as U,
    ut as rn,
    v as an,
    vn as W,
    vt as on,
    w as sn,
    wn as cn,
    wt as ln,
    x as un,
    xn as dn,
    xt as fn,
    y as pn,
    yn as G,
    yt as mn,
    z as hn,
    zn as gn,
    zt as _n,
} from './dist-DYbTWcPd.js';
import { n as vn, r as yn, t as K } from './utils-CnTRepNJ.js';
import { t as q } from './createLucideIcon-B2HUAZTc.js';
import { n as bn } from './wayfinder-Dp7PqxvV.js';
var xn = Object.defineProperty,
    Sn = (e, t) => {
        let n = {};
        for (var r in e) xn(n, r, { get: e[r], enumerable: !0 });
        return (t || xn(n, Symbol.toStringTag, { value: `Module` }), n);
    },
    Cn = `modulepreload`,
    wn = function (e) {
        return `/build/` + e;
    },
    Tn = {},
    En = function (e, t, n) {
        let r = Promise.resolve();
        if (t && t.length > 0) {
            let e = document.getElementsByTagName(`link`),
                i = document.querySelector(`meta[property=csp-nonce]`),
                a = i?.nonce || i?.getAttribute(`nonce`);
            function o(e) {
                return Promise.all(
                    e.map((e) =>
                        Promise.resolve(e).then(
                            (e) => ({ status: `fulfilled`, value: e }),
                            (e) => ({ status: `rejected`, reason: e }),
                        ),
                    ),
                );
            }
            function s(e) {
                return import.meta.resolve
                    ? import.meta.resolve(e)
                    : new URL(e, import.meta.url).href;
            }
            r = o(
                t.map((t) => {
                    if (((t = wn(t, n)), (t = s(t)), t in Tn)) return;
                    Tn[t] = !0;
                    let r = t.endsWith(`.css`);
                    for (let n = e.length - 1; n >= 0; n--) {
                        let i = e[n];
                        if (i.href === t && (!r || i.rel === `stylesheet`))
                            return;
                    }
                    let i = document.createElement(`link`);
                    if (
                        ((i.rel = r ? `stylesheet` : Cn),
                        r || (i.as = `script`),
                        (i.crossOrigin = ``),
                        (i.href = t),
                        a && i.setAttribute(`nonce`, a),
                        document.head.appendChild(i),
                        r)
                    )
                        return new Promise((e, n) => {
                            (i.addEventListener(`load`, e),
                                i.addEventListener(`error`, () =>
                                    n(Error(`Unable to preload CSS for ${t}`)),
                                ));
                        });
                }),
            );
        }
        function i(e) {
            let t = new Event(`vite:preloadError`, { cancelable: !0 });
            if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
                throw e;
        }
        return r.then((t) => {
            for (let e of t || []) e.status === `rejected` && i(e.reason);
            return e().catch(i);
        });
    },
    Dn = Sn({
        BaseTransition: () => Ct,
        BaseTransitionPropsValidators: () => ce,
        Comment: () => de,
        DeprecationTypes: () => null,
        EffectScope: () => he,
        ErrorCodes: () => _e,
        ErrorTypeStrings: () => v,
        Fragment: () => D,
        KeepAlive: () => ae,
        ReactiveEffect: () => Et,
        Static: () => Ce,
        Suspense: () => hn,
        Teleport: () => o,
        Text: () => Fe,
        TrackOpTypes: () => i,
        Transition: () => Jt,
        TransitionGroup: () => et,
        TriggerOpTypes: () => wt,
        VueElement: () => Ot,
        assertNumber: () => w,
        callWithAsyncErrorHandling: () => Me,
        callWithErrorHandling: () => Re,
        camelize: () => Xe,
        capitalize: () => zt,
        cloneVNode: () => x,
        compatUtils: () => null,
        compile: () => On,
        computed: () => A,
        createApp: () => tn,
        createBlock: () => O,
        createCommentVNode: () => N,
        createElementBlock: () => M,
        createElementVNode: () => B,
        createHydrationRenderer: () => We,
        createPropsRestProxy: () => be,
        createRenderer: () => e,
        createSSRApp: () => rt,
        createSlots: () => lt,
        createStaticVNode: () => en,
        createTextVNode: () => It,
        createVNode: () => V,
        customRef: () => le,
        defineAsyncComponent: () => St,
        defineComponent: () => F,
        defineCustomElement: () => ut,
        defineEmits: () => Bt,
        defineExpose: () => Xt,
        defineModel: () => nt,
        defineOptions: () => jt,
        defineProps: () => rn,
        defineSSRCustomElement: () => Vt,
        defineSlots: () => ot,
        devtools: () => pt,
        effect: () => fe,
        effectScope: () => ve,
        getCurrentInstance: () => Ut,
        getCurrentScope: () => y,
        getCurrentWatcher: () => ee,
        getTransitionRawChildren: () => Pt,
        guardReactiveProps: () => yt,
        h: () => gt,
        handleError: () => Je,
        hasInjectionContext: () => on,
        hydrate: () => Mt,
        hydrateOnIdle: () => mn,
        hydrateOnInteraction: () => $e,
        hydrateOnMediaQuery: () => fn,
        hydrateOnVisible: () => Oe,
        initCustomFormatter: () => d,
        initDirectivesForSSR: () => _t,
        inject: () => ln,
        isMemoSame: () => je,
        isProxy: () => oe,
        isReactive: () => we,
        isReadonly: () => gn,
        isRef: () => s,
        isRuntimeOnly: () => _,
        isShallow: () => Ie,
        isVNode: () => m,
        markRaw: () => T,
        mergeDefaults: () => ge,
        mergeModels: () => Dt,
        mergeProps: () => a,
        nextTick: () => R,
        nodeOps: () => mt,
        normalizeClass: () => H,
        normalizeProps: () => I,
        normalizeStyle: () => At,
        onActivated: () => ue,
        onBeforeMount: () => pe,
        onBeforeUnmount: () => ye,
        onBeforeUpdate: () => b,
        onDeactivated: () => te,
        onErrorCaptured: () => se,
        onMounted: () => Te,
        onRenderTracked: () => _n,
        onRenderTriggered: () => c,
        onScopeDispose: () => Ne,
        onServerPrefetch: () => Le,
        onUnmounted: () => E,
        onUpdated: () => Pe,
        onWatcherCleanup: () => ze,
        openBlock: () => j,
        patchProp: () => Ke,
        popScopeId: () => C,
        provide: () => ie,
        proxyRefs: () => S,
        pushScopeId: () => Gt,
        queuePostFlushCb: () => ne,
        reactive: () => re,
        readonly: () => Wt,
        ref: () => k,
        registerRuntimeCompiler: () => Ue,
        render: () => an,
        renderList: () => Ve,
        renderSlot: () => P,
        resolveComponent: () => Se,
        resolveDirective: () => n,
        resolveDynamicComponent: () => st,
        resolveFilter: () => null,
        resolveTransitionHooks: () => Qt,
        setBlockTracking: () => Ft,
        setDevtoolsHook: () => Kt,
        setTransitionHooks: () => xt,
        shallowReactive: () => He,
        shallowReadonly: () => Be,
        shallowRef: () => Ge,
        ssrContextKey: () => Ye,
        ssrUtils: () => Rt,
        stop: () => xe,
        toDisplayString: () => U,
        toHandlerKey: () => at,
        toHandlers: () => Yt,
        toRaw: () => t,
        toRef: () => ct,
        toRefs: () => $t,
        toValue: () => z,
        transformVNodeArgs: () => tt,
        triggerRef: () => qt,
        unref: () => L,
        useAttrs: () => kt,
        useCssModule: () => pn,
        useCssVars: () => Ze,
        useHost: () => un,
        useId: () => nn,
        useModel: () => it,
        useSSRContext: () => dt,
        useShadowRoot: () => Ee,
        useSlots: () => Ht,
        useTemplateRef: () => Nt,
        useTransitionState: () => vt,
        vModelCheckbox: () => l,
        vModelDynamic: () => sn,
        vModelRadio: () => ke,
        vModelSelect: () => h,
        vModelText: () => f,
        vShow: () => me,
        version: () => ht,
        warn: () => qe,
        watch: () => W,
        watchEffect: () => G,
        watchPostEffect: () => Qe,
        watchSyncEffect: () => dn,
        withAsyncContext: () => De,
        withCtx: () => u,
        withDefaults: () => cn,
        withDirectives: () => Ae,
        withKeys: () => Tt,
        withMemo: () => g,
        withModifiers: () => r,
        withScopeId: () => p,
    }),
    On = () => {};
function kn(e) {
    if (!(typeof window > `u`)) {
        if (e === `system`) {
            let e = window.matchMedia(`(prefers-color-scheme: dark)`).matches
                ? `dark`
                : `light`;
            document.documentElement.classList.toggle(`dark`, e === `dark`);
        } else document.documentElement.classList.toggle(`dark`, e === `dark`);
    }
}
var An = (e, t, n = 365) => {
        if (typeof document > `u`) return;
        let r = n * 24 * 60 * 60;
        document.cookie = `${e}=${t};path=/;max-age=${r};SameSite=Lax`;
    },
    jn = () =>
        typeof window > `u`
            ? null
            : window.matchMedia(`(prefers-color-scheme: dark)`),
    Mn = () =>
        typeof window > `u` ? null : localStorage.getItem(`appearance`),
    Nn = () =>
        typeof window > `u`
            ? !1
            : window.matchMedia(`(prefers-color-scheme: dark)`).matches,
    Pn = () => {
        kn(Mn() || `system`);
    };
function Fn() {
    typeof window > `u` ||
        (kn(Mn() || `system`), jn()?.addEventListener(`change`, Pn));
}
var In = k(`system`);
function Ln() {
    Te(() => {
        let e = localStorage.getItem(`appearance`);
        e && (In.value = e);
    });
    let e = A(() =>
        In.value === `system` ? (Nn() ? `dark` : `light`) : In.value,
    );
    function t(e) {
        ((In.value = e),
            localStorage.setItem(`appearance`, e),
            An(`appearance`, e),
            kn(e));
    }
    return { appearance: In, resolvedAppearance: e, updateAppearance: t };
}
var Rn = (e) => (typeof e == `boolean` ? `${e}` : e === 0 ? `0` : e),
    zn = yn,
    Bn = (e, t) => (n) => {
        if (t?.variants == null) return zn(e, n?.class, n?.className);
        let { variants: r, defaultVariants: i } = t,
            a = Object.keys(r).map((e) => {
                let t = n?.[e],
                    a = i?.[e];
                if (t === null) return null;
                let o = Rn(t) || Rn(a);
                return r[e][o];
            }),
            o =
                n &&
                Object.entries(n).reduce((e, t) => {
                    let [n, r] = t;
                    return (r === void 0 || (e[n] = r), e);
                }, {});
        return zn(
            e,
            a,
            t?.compoundVariants?.reduce((e, t) => {
                let { class: n, className: r, ...a } = t;
                return Object.entries(a).every((e) => {
                    let [t, n] = e;
                    return Array.isArray(n)
                        ? n.includes({ ...i, ...o }[t])
                        : { ...i, ...o }[t] === n;
                })
                    ? [...e, n, r]
                    : e;
            }, []),
            n?.class,
            n?.className,
        );
    };
function Vn(e, t) {
    let n = typeof e == `string` && !t ? `${e}Context` : t,
        r = Symbol(n);
    return [
        (t) => {
            let n = ln(r, t);
            if (n || n === null) return n;
            throw Error(
                `Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(`, `)}` : `\`${e}\``}`,
            );
        },
        (e) => (ie(r, e), e),
    ];
}
function J() {
    let e = document.activeElement;
    if (e == null) return null;
    for (
        ;
        e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;
    )
        e = e.shadowRoot.activeElement;
    return e;
}
function Hn(e, t, n) {
    let r = n.originalEvent.target,
        i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
    (t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i));
}
function Un(e) {
    return e == null;
}
function Wn(e, t) {
    return y() ? (Ne(e, t), !0) : !1;
}
function Gn() {
    let e = new Set(),
        t = (t) => {
            e.delete(t);
        };
    return {
        on: (n) => {
            e.add(n);
            let r = () => t(n);
            return (Wn(r), { off: r });
        },
        off: t,
        trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
        clear: () => {
            e.clear();
        },
    };
}
function Kn(e) {
    let t = !1,
        n,
        r = ve(!0);
    return (...i) => ((t ||= ((n = r.run(() => e(...i))), !0)), n);
}
var Y = typeof window < `u` && typeof document < `u`;
typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
var qn = (e) => e !== void 0,
    Jn = Object.prototype.toString,
    Yn = (e) => Jn.call(e) === `[object Object]`,
    Xn = Zn();
function Zn() {
    var e, t;
    return (
        Y &&
        !!((e = window) != null && (e = e.navigator) != null && e.userAgent) &&
        (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) ||
            (((t = window) == null || (t = t.navigator) == null
                ? void 0
                : t.maxTouchPoints) > 2 &&
                /iPad|Macintosh/.test(window?.navigator.userAgent)))
    );
}
function Qn(e) {
    return Array.isArray(e) ? e : [e];
}
function $n(e) {
    return e || Ut();
}
function er(e) {
    if (!Y) return e;
    let t = 0,
        n,
        r,
        i = () => {
            (--t, r && t <= 0 && (r.stop(), (n = void 0), (r = void 0)));
        };
    return (...a) => (
        (t += 1),
        r || ((r = ve(!0)), (n = r.run(() => e(...a)))),
        Wn(i),
        n
    );
}
function tr(e, t = 1e4) {
    return le((n, r) => {
        let i = z(e),
            a,
            o = () =>
                setTimeout(() => {
                    ((i = z(e)), r());
                }, z(t));
        return (
            Wn(() => {
                clearTimeout(a);
            }),
            {
                get() {
                    return (n(), i);
                },
                set(e) {
                    ((i = e), r(), clearTimeout(a), (a = o()));
                },
            }
        );
    });
}
function nr(e, t) {
    $n(t) && ye(e, t);
}
function rr(e, t, n = {}) {
    let { immediate: r = !0, immediateCallback: i = !1 } = n,
        a = Ge(!1),
        o;
    function s() {
        o &&= (clearTimeout(o), void 0);
    }
    function c() {
        ((a.value = !1), s());
    }
    function l(...n) {
        (i && e(),
            s(),
            (a.value = !0),
            (o = setTimeout(() => {
                ((a.value = !1), (o = void 0), e(...n));
            }, z(t))));
    }
    return (
        r && ((a.value = !0), Y && l()),
        Wn(c),
        { isPending: Be(a), start: l, stop: c }
    );
}
function ir(e, t, n) {
    return W(e, t, { ...n, immediate: !0 });
}
var ar = Y ? window : void 0;
(Y && window.document, Y && window.navigator, Y && window.location);
function or(e) {
    let t = z(e);
    return t?.$el ?? t;
}
function sr(...e) {
    let t = (e, t, n, r) => (
            e.addEventListener(t, n, r),
            () => e.removeEventListener(t, n, r)
        ),
        n = A(() => {
            let t = Qn(z(e[0])).filter((e) => e != null);
            return t.every((e) => typeof e != `string`) ? t : void 0;
        });
    return ir(
        () => [
            n.value?.map((e) => or(e)) ?? [ar].filter((e) => e != null),
            Qn(z(n.value ? e[1] : e[0])),
            Qn(L(n.value ? e[2] : e[1])),
            z(n.value ? e[3] : e[2]),
        ],
        ([e, n, r, i], a, o) => {
            if (!e?.length || !n?.length || !r?.length) return;
            let s = Yn(i) ? { ...i } : i,
                c = e.flatMap((e) =>
                    n.flatMap((n) => r.map((r) => t(e, n, r, s))),
                );
            o(() => {
                c.forEach((e) => e());
            });
        },
        { flush: `post` },
    );
}
function cr() {
    let e = Ge(!1),
        t = Ut();
    return (
        t &&
            Te(() => {
                e.value = !0;
            }, t),
        e
    );
}
function lr(e) {
    return typeof e == `function`
        ? e
        : typeof e == `string`
          ? (t) => t.key === e
          : Array.isArray(e)
            ? (t) => e.includes(t.key)
            : () => !0;
}
function ur(...e) {
    let t,
        n,
        r = {};
    e.length === 3
        ? ((t = e[0]), (n = e[1]), (r = e[2]))
        : e.length === 2
          ? typeof e[1] == `object`
              ? ((t = !0), (n = e[0]), (r = e[1]))
              : ((t = e[0]), (n = e[1]))
          : ((t = !0), (n = e[0]));
    let {
            target: i = ar,
            eventName: a = `keydown`,
            passive: o = !1,
            dedupe: s = !1,
        } = r,
        c = lr(t);
    return sr(
        i,
        a,
        (e) => {
            (e.repeat && z(s)) || (c(e) && n(e));
        },
        o,
    );
}
function dr(e) {
    return JSON.parse(JSON.stringify(e));
}
function fr(e, t, n, r = {}) {
    var i, a;
    let {
            clone: o = !1,
            passive: s = !1,
            eventName: c,
            deep: l = !1,
            defaultValue: u,
            shouldEmit: d,
        } = r,
        f = Ut(),
        p =
            n ||
            f?.emit ||
            (f == null || (i = f.$emit) == null ? void 0 : i.bind(f)) ||
            (f == null || (a = f.proxy) == null || (a = a.$emit) == null
                ? void 0
                : a.bind(f?.proxy)),
        m = c;
    ((t ||= `modelValue`), (m ||= `update:${t.toString()}`));
    let h = (e) => (o ? (typeof o == `function` ? o(e) : dr(e)) : e),
        g = () => (qn(e[t]) ? h(e[t]) : u),
        _ = (e) => {
            d ? d(e) && p(m, e) : p(m, e);
        };
    if (s) {
        let n = k(g()),
            r = !1;
        return (
            W(
                () => e[t],
                (e) => {
                    r || ((r = !0), (n.value = h(e)), R(() => (r = !1)));
                },
            ),
            W(
                n,
                (n) => {
                    !r && (n !== e[t] || l) && _(n);
                },
                { deep: l },
            ),
            n
        );
    }
    return A({
        get() {
            return g();
        },
        set(e) {
            _(e);
        },
    });
}
function pr(e) {
    return e ? e.flatMap((e) => (e.type === D ? pr(e.children) : [e])) : [];
}
var mr = [`INPUT`, `TEXTAREA`];
function hr(e, t, n, r = {}) {
    if (!t || (r.enableIgnoredElement && mr.includes(t.nodeName))) return null;
    let {
            arrowKeyOptions: i = `both`,
            attributeName: a = `[data-reka-collection-item]`,
            itemsArray: o = [],
            loop: s = !0,
            dir: c = `ltr`,
            preventScroll: l = !0,
            focus: u = !1,
        } = r,
        [d, f, p, m, h, g] = [
            e.key === `ArrowRight`,
            e.key === `ArrowLeft`,
            e.key === `ArrowUp`,
            e.key === `ArrowDown`,
            e.key === `Home`,
            e.key === `End`,
        ],
        _ = p || m,
        v = d || f;
    if (
        !h &&
        !g &&
        ((!_ && !v) || (i === `vertical` && v) || (i === `horizontal` && _))
    )
        return null;
    let y = n ? Array.from(n.querySelectorAll(a)) : o;
    if (!y.length) return null;
    l && e.preventDefault();
    let b = null;
    return (
        v || _
            ? (b = gr(y, t, {
                  goForward: _ ? m : c === `ltr` ? d : f,
                  loop: s,
              }))
            : h
              ? (b = y.at(0) || null)
              : g && (b = y.at(-1) || null),
        u && b?.focus(),
        b
    );
}
function gr(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
    if (--r === 0) return null;
    let i = e.indexOf(t),
        a;
    if (
        ((a =
            i === -1
                ? n.goForward
                    ? 0
                    : e.length - 1
                : n.goForward
                  ? i + 1
                  : i - 1),
        !n.loop && (a < 0 || a >= e.length))
    )
        return null;
    let o = e[(a + e.length) % e.length];
    return o
        ? o.hasAttribute(`disabled`) && o.getAttribute(`disabled`) !== `false`
            ? gr(e, o, n, r)
            : o
        : null;
}
var [_r, vr] = Vn(`ConfigProvider`),
    yr = re({
        layersRoot: new Set(),
        layersWithOutsidePointerEventsDisabled: new Set(),
        originalBodyPointerEvents: void 0,
        branches: new Set(),
    });
function br(e) {
    if (typeof e != `object` || !e) return !1;
    let t = Object.getPrototypeOf(e);
    return (t !== null &&
        t !== Object.prototype &&
        Object.getPrototypeOf(t) !== null) ||
        Symbol.iterator in e
        ? !1
        : Symbol.toStringTag in e
          ? Object.prototype.toString.call(e) === `[object Module]`
          : !0;
}
function xr(e, t, n = `.`, r) {
    if (!br(t)) return xr(e, {}, n, r);
    let i = { ...t };
    for (let t of Object.keys(e)) {
        if (t === `__proto__` || t === `constructor`) continue;
        let a = e[t];
        a != null &&
            ((r && r(i, t, a, n)) ||
                (i[t] =
                    Array.isArray(a) && Array.isArray(i[t])
                        ? [...a, ...i[t]]
                        : br(a) && br(i[t])
                          ? xr(a, i[t], (n ? `${n}.` : ``) + t.toString(), r)
                          : a));
    }
    return i;
}
function Sr(e) {
    return (...t) => t.reduce((t, n) => xr(t, n, ``, e), {});
}
var Cr = Sr(),
    wr = er(() => {
        let e = k(new Map()),
            t = k(),
            n = A(() => {
                for (let t of e.value.values()) if (t) return !0;
                return !1;
            }),
            r = _r({ scrollBody: k(!0) }),
            i = null,
            a = () => {
                ((document.body.style.paddingRight = ``),
                    (document.body.style.marginRight = ``),
                    yr.layersWithOutsidePointerEventsDisabled.size === 0 &&
                        (document.body.style.pointerEvents = ``),
                    document.documentElement.style.removeProperty(
                        `--scrollbar-width`,
                    ),
                    (document.body.style.overflow = t.value ?? ``),
                    Xn && i?.(),
                    (t.value = void 0));
            };
        return (
            W(
                n,
                (e, o) => {
                    if (!Y) return;
                    if (!e) {
                        o && a();
                        return;
                    }
                    t.value === void 0 &&
                        (t.value = document.body.style.overflow);
                    let s =
                            window.innerWidth -
                            document.documentElement.clientWidth,
                        c = { padding: s, margin: 0 },
                        l = r.scrollBody?.value
                            ? typeof r.scrollBody.value == `object`
                                ? Cr(
                                      {
                                          padding:
                                              r.scrollBody.value.padding === !0
                                                  ? s
                                                  : r.scrollBody.value.padding,
                                          margin:
                                              r.scrollBody.value.margin === !0
                                                  ? s
                                                  : r.scrollBody.value.margin,
                                      },
                                      c,
                                  )
                                : c
                            : { padding: 0, margin: 0 };
                    (s > 0 &&
                        ((document.body.style.paddingRight =
                            typeof l.padding == `number`
                                ? `${l.padding}px`
                                : String(l.padding)),
                        (document.body.style.marginRight =
                            typeof l.margin == `number`
                                ? `${l.margin}px`
                                : String(l.margin)),
                        document.documentElement.style.setProperty(
                            `--scrollbar-width`,
                            `${s}px`,
                        ),
                        (document.body.style.overflow = `hidden`)),
                        Xn &&
                            (i = sr(document, `touchmove`, (e) => Dr(e), {
                                passive: !1,
                            })),
                        R(() => {
                            n.value &&
                                ((document.body.style.pointerEvents = `none`),
                                (document.body.style.overflow = `hidden`));
                        }));
                },
                { immediate: !0, flush: `sync` },
            ),
            e
        );
    });
function Tr(e) {
    let t = Math.random().toString(36).substring(2, 7),
        n = wr();
    n.value.set(t, e ?? !1);
    let r = A({
        get: () => n.value.get(t) ?? !1,
        set: (e) => n.value.set(t, e),
    });
    return (
        nr(() => {
            n.value.delete(t);
        }),
        r
    );
}
function Er(e) {
    let t = window.getComputedStyle(e);
    if (
        t.overflowX === `scroll` ||
        t.overflowY === `scroll` ||
        (t.overflowX === `auto` && e.clientWidth < e.scrollWidth) ||
        (t.overflowY === `auto` && e.clientHeight < e.scrollHeight)
    )
        return !0;
    {
        let t = e.parentNode;
        return !(t instanceof Element) || t.tagName === `BODY` ? !1 : Er(t);
    }
}
function Dr(e) {
    let t = e || window.event,
        n = t.target;
    return n instanceof Element && Er(n)
        ? !1
        : t.touches.length > 1 ||
              (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
function Or(e) {
    let t = _r({ dir: k(`ltr`) });
    return A(() => e?.value || t.dir?.value || `ltr`);
}
function kr(e) {
    let t = Ut(),
        n = t?.type.emits,
        r = {};
    return (
        n?.length ||
            console.warn(
                `No emitted event found. Please check component: ${t?.type.__name}`,
            ),
        n?.forEach((t) => {
            r[at(Xe(t))] = (...n) => e(t, ...n);
        }),
        r
    );
}
var Ar = 0;
function jr() {
    G((e) => {
        if (!Y) return;
        let t = document.querySelectorAll(`[data-reka-focus-guard]`);
        (document.body.insertAdjacentElement(`afterbegin`, t[0] ?? Mr()),
            document.body.insertAdjacentElement(`beforeend`, t[1] ?? Mr()),
            Ar++,
            e(() => {
                (Ar === 1 &&
                    document
                        .querySelectorAll(`[data-reka-focus-guard]`)
                        .forEach((e) => e.remove()),
                    Ar--);
            }));
    });
}
function Mr() {
    let e = document.createElement(`span`);
    return (
        e.setAttribute(`data-reka-focus-guard`, ``),
        (e.tabIndex = 0),
        (e.style.outline = `none`),
        (e.style.opacity = `0`),
        (e.style.position = `fixed`),
        (e.style.pointerEvents = `none`),
        e
    );
}
function X() {
    let e = Ut(),
        t = k(),
        n = A(() => r());
    Pe(() => {
        n.value !== r() && qt(t);
    });
    function r() {
        return t.value &&
            `$el` in t.value &&
            [`#text`, `#comment`].includes(t.value.$el.nodeName)
            ? t.value.$el.nextElementSibling
            : or(t);
    }
    let i = Object.assign({}, e.exposed),
        a = {};
    for (let t in e.props)
        Object.defineProperty(a, t, {
            enumerable: !0,
            configurable: !0,
            get: () => e.props[t],
        });
    if (Object.keys(i).length > 0)
        for (let e in i)
            Object.defineProperty(a, e, {
                enumerable: !0,
                configurable: !0,
                get: () => i[e],
            });
    (Object.defineProperty(a, '$el', {
        enumerable: !0,
        configurable: !0,
        get: () => e.vnode.el,
    }),
        (e.exposed = a));
    function o(n) {
        if (
            ((t.value = n),
            n &&
                (Object.defineProperty(a, '$el', {
                    enumerable: !0,
                    configurable: !0,
                    get: () => (n instanceof Element ? n : n.$el),
                }),
                !(n instanceof Element) && !Object.hasOwn(n, `$el`)))
        ) {
            let t = n.$.exposed,
                r = Object.assign({}, a);
            for (let e in t)
                Object.defineProperty(r, e, {
                    enumerable: !0,
                    configurable: !0,
                    get: () => t[e],
                });
            e.exposed = r;
        }
    }
    return { forwardRef: o, currentRef: t, currentElement: n };
}
function Nr(e) {
    let t = Ut(),
        n = Object.keys(t?.type.props ?? {}).reduce((e, n) => {
            let r = (t?.type.props[n]).default;
            return (r !== void 0 && (e[n] = r), e);
        }, {}),
        r = ct(e);
    return A(() => {
        let e = {},
            i = t?.vnode.props ?? {};
        return (
            Object.keys(i).forEach((t) => {
                e[Xe(t)] = i[t];
            }),
            Object.keys({ ...n, ...e }).reduce(
                (e, t) => (r.value[t] !== void 0 && (e[t] = r.value[t]), e),
                {},
            )
        );
    });
}
function Pr(e, t) {
    let n = Nr(e),
        r = t ? kr(t) : {};
    return A(() => ({ ...n.value, ...r }));
}
function Fr(e, t) {
    let n = tr(!1, 300);
    Wn(() => {
        n.value = !1;
    });
    let r = k(null),
        i = Gn();
    function a() {
        ((r.value = null), (n.value = !1));
    }
    function o(e, t) {
        if (!t) return;
        let i = e.currentTarget,
            a = { x: e.clientX, y: e.clientY },
            o = Lr(a, Ir(a, i.getBoundingClientRect()), 1),
            s = Rr(t.getBoundingClientRect()),
            c = Br([...o, ...s]);
        ((r.value = c), (n.value = !0));
    }
    return (
        G((n) => {
            if (e.value && t.value) {
                let r = (e) => o(e, t.value),
                    i = (t) => o(t, e.value);
                (e.value.addEventListener(`pointerleave`, r),
                    t.value.addEventListener(`pointerleave`, i),
                    n(() => {
                        (e.value?.removeEventListener(`pointerleave`, r),
                            t.value?.removeEventListener(`pointerleave`, i));
                    }));
            }
        }),
        G((n) => {
            if (r.value) {
                let o = (n) => {
                    if (!r.value || !(n.target instanceof Element)) return;
                    let o = n.target,
                        s = { x: n.clientX, y: n.clientY },
                        c = e.value?.contains(o) || t.value?.contains(o),
                        l = !zr(s, r.value),
                        u = !!o.closest(`[data-grace-area-trigger]`);
                    c ? a() : (l || u) && (a(), i.trigger());
                };
                (e.value?.ownerDocument.addEventListener(`pointermove`, o),
                    n(() =>
                        e.value?.ownerDocument.removeEventListener(
                            `pointermove`,
                            o,
                        ),
                    ));
            }
        }),
        { isPointerInTransit: n, onPointerExit: i.on }
    );
}
function Ir(e, t) {
    let n = Math.abs(t.top - e.y),
        r = Math.abs(t.bottom - e.y),
        i = Math.abs(t.right - e.x),
        a = Math.abs(t.left - e.x);
    switch (Math.min(n, r, i, a)) {
        case a:
            return `left`;
        case i:
            return `right`;
        case n:
            return `top`;
        case r:
            return `bottom`;
        default:
            throw Error(`unreachable`);
    }
}
function Lr(e, t, n = 5) {
    let r = [];
    switch (t) {
        case `top`:
            r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
            break;
        case `bottom`:
            r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
            break;
        case `left`:
            r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
            break;
        case `right`:
            r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
    }
    return r;
}
function Rr(e) {
    let { top: t, right: n, bottom: r, left: i } = e;
    return [
        { x: i, y: t },
        { x: n, y: t },
        { x: n, y: r },
        { x: i, y: r },
    ];
}
function zr(e, t) {
    let { x: n, y: r } = e,
        i = !1;
    for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
        let o = t[e].x,
            s = t[e].y,
            c = t[a].x,
            l = t[a].y;
        s > r != l > r && n < ((c - o) * (r - s)) / (l - s) + o && (i = !i);
    }
    return i;
}
function Br(e) {
    let t = e.slice();
    return (
        t.sort((e, t) =>
            e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y),
        ),
        Vr(t)
    );
}
function Vr(e) {
    if (e.length <= 1) return e.slice();
    let t = [];
    for (let n = 0; n < e.length; n++) {
        let r = e[n];
        for (; t.length >= 2;) {
            let e = t.at(-1),
                n = t[t.length - 2];
            if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
            else break;
        }
        t.push(r);
    }
    t.pop();
    let n = [];
    for (let t = e.length - 1; t >= 0; t--) {
        let r = e[t];
        for (; n.length >= 2;) {
            let e = n.at(-1),
                t = n[n.length - 2];
            if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
            else break;
        }
        n.push(r);
    }
    return (
        n.pop(),
        t.length === 1 &&
        n.length === 1 &&
        t[0].x === n[0].x &&
        t[0].y === n[0].y
            ? t
            : t.concat(n)
    );
}
var Hr = function (e) {
        return typeof document > `u`
            ? null
            : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
    },
    Ur = new WeakMap(),
    Wr = new WeakMap(),
    Gr = {},
    Kr = 0,
    qr = function (e) {
        return e && (e.host || qr(e.parentNode));
    },
    Jr = function (e, t) {
        return t
            .map(function (t) {
                if (e.contains(t)) return t;
                var n = qr(t);
                return n && e.contains(n)
                    ? n
                    : (console.error(
                          `aria-hidden`,
                          t,
                          `in not contained inside`,
                          e,
                          `. Doing nothing`,
                      ),
                      null);
            })
            .filter(function (e) {
                return !!e;
            });
    },
    Yr = function (e, t, n, r) {
        var i = Jr(t, Array.isArray(e) ? e : [e]);
        Gr[n] || (Gr[n] = new WeakMap());
        var a = Gr[n],
            o = [],
            s = new Set(),
            c = new Set(i),
            l = function (e) {
                !e || s.has(e) || (s.add(e), l(e.parentNode));
            };
        i.forEach(l);
        var u = function (e) {
            !e ||
                c.has(e) ||
                Array.prototype.forEach.call(e.children, function (e) {
                    if (s.has(e)) u(e);
                    else
                        try {
                            var t = e.getAttribute(r),
                                i = t !== null && t !== `false`,
                                c = (Ur.get(e) || 0) + 1,
                                l = (a.get(e) || 0) + 1;
                            (Ur.set(e, c),
                                a.set(e, l),
                                o.push(e),
                                c === 1 && i && Wr.set(e, !0),
                                l === 1 && e.setAttribute(n, `true`),
                                i || e.setAttribute(r, `true`));
                        } catch (t) {
                            console.error(
                                `aria-hidden: cannot operate on `,
                                e,
                                t,
                            );
                        }
                });
        };
        return (
            u(t),
            s.clear(),
            Kr++,
            function () {
                (o.forEach(function (e) {
                    var t = Ur.get(e) - 1,
                        i = a.get(e) - 1;
                    (Ur.set(e, t),
                        a.set(e, i),
                        t || (Wr.has(e) || e.removeAttribute(r), Wr.delete(e)),
                        i || e.removeAttribute(n));
                }),
                    Kr--,
                    Kr ||
                        ((Ur = new WeakMap()),
                        (Ur = new WeakMap()),
                        (Wr = new WeakMap()),
                        (Gr = {})));
            }
        );
    },
    Xr = function (e, t, n) {
        n === void 0 && (n = `data-aria-hidden`);
        var r = Array.from(Array.isArray(e) ? e : [e]),
            i = t || Hr(e);
        return i
            ? (r.push.apply(
                  r,
                  Array.from(i.querySelectorAll(`[aria-live], script`)),
              ),
              Yr(r, i, n, `aria-hidden`))
            : function () {
                  return null;
              };
    };
function Zr(e) {
    let t;
    (W(
        () => or(e),
        (e) => {
            let n = !1;
            try {
                n = !!e?.closest(`[popover]:not(:popover-open)`);
            } catch {}
            e && !n ? (t = Xr(e)) : t && t();
        },
    ),
        E(() => {
            t && t();
        }));
}
var Qr = 0;
function $r(e, t = `reka`) {
    if (e) return e;
    let n,
        r = _r({ useId: void 0 });
    return (
        (n = r.useId ? r.useId() : `useId` in Dn ? nn?.() : `${++Qr}`),
        t ? `${t}-${n}` : n
    );
}
function ei(e) {
    let t = k(),
        n = A(() => t.value?.width ?? 0),
        r = A(() => t.value?.height ?? 0),
        i;
    return (
        Te(() => {
            let n = or(e);
            n
                ? ((t.value = { width: n.offsetWidth, height: n.offsetHeight }),
                  (i = new ResizeObserver((e) => {
                      if (!Array.isArray(e) || !e.length) return;
                      let r = e[0],
                          i,
                          a;
                      if (`borderBoxSize` in r) {
                          let e = r.borderBoxSize,
                              t = Array.isArray(e) ? e[0] : e;
                          ((i = t.inlineSize), (a = t.blockSize));
                      } else ((i = n.offsetWidth), (a = n.offsetHeight));
                      t.value = { width: i, height: a };
                  })),
                  i.observe(n, { box: `border-box` }))
                : (t.value = void 0);
        }),
        E(() => {
            (i?.disconnect(), (i = void 0));
        }),
        { width: n, height: r }
    );
}
function ti(e, t) {
    let n = k(e);
    function r(e) {
        return t[n.value][e] ?? n.value;
    }
    return {
        state: n,
        dispatch: (e) => {
            n.value = r(e);
        },
    };
}
function ni(e) {
    let t = tr(``, 1e3);
    return {
        search: t,
        handleTypeaheadSearch: (n, r) => {
            if (((t.value += n), e)) e(n);
            else {
                let e = J(),
                    n = r.map((e) => ({
                        ...e,
                        textValue:
                            e.value?.textValue ??
                            e.ref.textContent?.trim() ??
                            ``,
                    })),
                    i = n.find((t) => t.ref === e),
                    a = ii(
                        n.map((e) => e.textValue),
                        t.value,
                        i?.textValue,
                    ),
                    o = n.find((e) => e.textValue === a);
                return (o && o.ref.focus(), o?.ref);
            }
        },
        resetTypeahead: () => {
            t.value = ``;
        },
    };
}
function ri(e, t) {
    return e.map((n, r) => e[(t + r) % e.length]);
}
function ii(e, t, n) {
    let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t,
        i = n ? e.indexOf(n) : -1,
        a = ri(e, Math.max(i, 0));
    r.length === 1 && (a = a.filter((e) => e !== n));
    let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
    return o === n ? void 0 : o;
}
function ai(e, t) {
    let n = k({}),
        r = k(`none`),
        i = k(e),
        a = e.value ? `mounted` : `unmounted`,
        o,
        s = t.value?.ownerDocument.defaultView ?? ar,
        { state: c, dispatch: l } = ti(a, {
            mounted: {
                UNMOUNT: `unmounted`,
                ANIMATION_OUT: `unmountSuspended`,
            },
            unmountSuspended: { MOUNT: `mounted`, ANIMATION_END: `unmounted` },
            unmounted: { MOUNT: `mounted` },
        }),
        u = (e) => {
            if (Y) {
                let n = new CustomEvent(e, { bubbles: !1, cancelable: !1 });
                t.value?.dispatchEvent(n);
            }
        };
    W(
        e,
        async (e, i) => {
            let a = i !== e;
            if ((await R(), a)) {
                let a = r.value,
                    o = oi(t.value);
                e
                    ? (l(`MOUNT`), u(`enter`), o === `none` && u(`after-enter`))
                    : o === `none` ||
                        o === `undefined` ||
                        n.value?.display === `none`
                      ? (l(`UNMOUNT`), u(`leave`), u(`after-leave`))
                      : i && a !== o
                        ? (l(`ANIMATION_OUT`), u(`leave`))
                        : (l(`UNMOUNT`), u(`after-leave`));
            }
        },
        { immediate: !0 },
    );
    let d = (e) => {
            if (e.target !== t.value) return;
            let n = oi(t.value),
                r = n.includes(CSS.escape(e.animationName)),
                a = c.value === `mounted` ? `enter` : `leave`;
            if (r && (u(`after-${a}`), l(`ANIMATION_END`), !i.value)) {
                let e = t.value.style.animationFillMode;
                ((t.value.style.animationFillMode = `forwards`),
                    (o = s?.setTimeout(() => {
                        t.value?.style.animationFillMode === `forwards` &&
                            (t.value.style.animationFillMode = e);
                    })));
            }
            n === `none` && l(`ANIMATION_END`);
        },
        f = (e) => {
            e.target === t.value && (r.value = oi(t.value));
        },
        p = W(
            t,
            (e, t) => {
                e
                    ? ((n.value = getComputedStyle(e)),
                      e.addEventListener(`animationstart`, f),
                      e.addEventListener(`animationcancel`, d),
                      e.addEventListener(`animationend`, d))
                    : (l(`ANIMATION_END`),
                      o !== void 0 && s?.clearTimeout(o),
                      t?.removeEventListener(`animationstart`, f),
                      t?.removeEventListener(`animationcancel`, d),
                      t?.removeEventListener(`animationend`, d));
            },
            { immediate: !0 },
        ),
        m = W(c, () => {
            let e = oi(t.value);
            r.value = c.value === `mounted` ? e : `none`;
        });
    return (
        E(() => {
            (p(),
                m(),
                t.value &&
                    (t.value.removeEventListener(`animationstart`, f),
                    t.value.removeEventListener(`animationcancel`, d),
                    t.value.removeEventListener(`animationend`, d)),
                o !== void 0 && s?.clearTimeout(o));
        }),
        {
            isPresent: A(() =>
                [`mounted`, `unmountSuspended`].includes(c.value),
            ),
        }
    );
}
function oi(e) {
    return (e && getComputedStyle(e).animationName) || `none`;
}
var si = F({
        name: `Presence`,
        props: {
            present: { type: Boolean, required: !0 },
            forceMount: { type: Boolean },
        },
        slots: {},
        setup(e, { slots: t, expose: n }) {
            let { present: r, forceMount: i } = $t(e),
                a = k(),
                { isPresent: o } = ai(r, a);
            n({ present: o });
            let s = t.default({ present: o.value });
            s = pr(s || []);
            let c = Ut();
            if (s && s?.length > 1) {
                let e = c?.parent?.type.name
                    ? `<${c.parent.type.name} />`
                    : `component`;
                throw Error(
                    [
                        `Detected an invalid children for \`${e}\` for  \`Presence\` component.`,
                        ``,
                        'Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.',
                        `You can apply a few solutions:`,
                        [
                            'Provide a single child element so that `presence` directive attach correctly.',
                            `Ensure the first child is an actual element instead of a raw text node or comment node.`,
                        ].map((e) => `  - ${e}`).join(`
`),
                    ].join(`
`),
                );
            }
            return () =>
                i.value || r.value || o.value
                    ? gt(t.default({ present: o.value })[0], {
                          ref: (e) => {
                              let t = or(e);
                              return (
                                  t?.hasAttribute === void 0 ||
                                      (t?.hasAttribute(
                                          `data-reka-popper-content-wrapper`,
                                      )
                                          ? (a.value = t.firstElementChild)
                                          : (a.value = t)),
                                  t
                              );
                          },
                      })
                    : null;
        },
    }),
    ci = F({
        name: `PrimitiveSlot`,
        inheritAttrs: !1,
        setup(e, { attrs: t, slots: n }) {
            return () => {
                if (!n.default) return null;
                let e = pr(n.default()),
                    r = e.findIndex((e) => e.type !== de);
                if (r === -1) return e;
                let i = e[r];
                delete i.props?.ref;
                let o = i.props ? a(t, i.props) : t,
                    s = x({ ...i, props: {} }, o);
                return e.length === 1 ? s : ((e[r] = s), e);
            };
        },
    }),
    li = [`area`, `img`, `input`],
    Z = F({
        name: `Primitive`,
        inheritAttrs: !1,
        props: {
            asChild: { type: Boolean, default: !1 },
            as: { type: [String, Object], default: `div` },
        },
        setup(e, { attrs: t, slots: n }) {
            let r = e.asChild ? `template` : e.as;
            return typeof r == `string` && li.includes(r)
                ? () => gt(r, t)
                : r === `template`
                  ? () => gt(ci, t, { default: n.default })
                  : () => gt(e.as, t, { default: n.default });
        },
    });
function ui() {
    let e = k();
    return {
        primitiveElement: e,
        currentElement: A(() =>
            [`#text`, `#comment`].includes(e.value?.$el.nodeName)
                ? e.value?.$el.nextElementSibling
                : or(e),
        ),
    };
}
var [di, fi] = Vn(`DialogRoot`),
    pi = F({
        inheritAttrs: !1,
        __name: `DialogRoot`,
        props: {
            open: { type: Boolean, required: !1, default: void 0 },
            defaultOpen: { type: Boolean, required: !1, default: !1 },
            modal: { type: Boolean, required: !1, default: !0 },
            unmountOnHide: { type: Boolean, required: !1, default: !0 },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = fr(n, `open`, t, {
                    defaultValue: n.defaultOpen,
                    passive: n.open === void 0,
                }),
                i = k(),
                a = k(),
                { modal: o, unmountOnHide: s } = $t(n);
            return (
                fi({
                    open: r,
                    modal: o,
                    unmountOnHide: s,
                    openModal: () => {
                        r.value = !0;
                    },
                    onOpenChange: (e) => {
                        r.value = e;
                    },
                    onOpenToggle: () => {
                        r.value = !r.value;
                    },
                    contentId: ``,
                    titleId: ``,
                    descriptionId: ``,
                    triggerElement: i,
                    contentElement: a,
                }),
                (e, t) =>
                    P(e.$slots, `default`, {
                        open: L(r),
                        close: () => (r.value = !1),
                    })
            );
        },
    }),
    mi = F({
        __name: `DialogClose`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e;
            X();
            let n = di();
            return (e, r) => (
                j(),
                O(
                    L(Z),
                    a(t, {
                        type: e.as === `button` ? `button` : void 0,
                        onClick: (r[0] ||= (e) => L(n).onOpenChange(!1)),
                    }),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                    [`type`],
                )
            );
        },
    }),
    hi = `dismissableLayer.pointerDownOutside`,
    gi = `dismissableLayer.focusOutside`;
function _i(e, t) {
    if (!(t instanceof Element)) return !1;
    let n = t.closest(`[data-dismissable-layer]`),
        r =
            e.dataset.dismissableLayer === ``
                ? e
                : e.querySelector(`[data-dismissable-layer]`),
        i = Array.from(
            e.ownerDocument.querySelectorAll(`[data-dismissable-layer]`),
        );
    return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function vi(e, t, n = !0) {
    let r = t?.value?.ownerDocument ?? globalThis?.document,
        i = k(!1),
        a = k(() => {});
    return (
        G((o) => {
            if (!Y || !z(n)) return;
            let s = async (n) => {
                    let o = n.target;
                    if (!(!t?.value || !o)) {
                        if (_i(t.value, o)) {
                            i.value = !1;
                            return;
                        }
                        if (n.target && !i.value) {
                            let t = { originalEvent: n };
                            function i() {
                                Hn(hi, e, t);
                            }
                            n.pointerType === `touch`
                                ? (r.removeEventListener(`click`, a.value),
                                  (a.value = i),
                                  r.addEventListener(`click`, a.value, {
                                      once: !0,
                                  }))
                                : i();
                        } else r.removeEventListener(`click`, a.value);
                        i.value = !1;
                    }
                },
                c = window.setTimeout(() => {
                    r.addEventListener(`pointerdown`, s);
                }, 0);
            o(() => {
                (window.clearTimeout(c),
                    r.removeEventListener(`pointerdown`, s),
                    r.removeEventListener(`click`, a.value));
            });
        }),
        {
            onPointerDownCapture: () => {
                z(n) && (i.value = !0);
            },
        }
    );
}
function yi(e, t, n = !0) {
    let r = t?.value?.ownerDocument ?? globalThis?.document,
        i = k(!1);
    return (
        G((a) => {
            if (!Y || !z(n)) return;
            let o = async (n) => {
                if (!t?.value) return;
                (await R(), await R());
                let r = n.target;
                !t.value ||
                    !r ||
                    _i(t.value, r) ||
                    (n.target && !i.value && Hn(gi, e, { originalEvent: n }));
            };
            (r.addEventListener(`focusin`, o),
                a(() => r.removeEventListener(`focusin`, o)));
        }),
        {
            onFocusCapture: () => {
                z(n) && (i.value = !0);
            },
            onBlurCapture: () => {
                z(n) && (i.value = !1);
            },
        }
    );
}
var bi = F({
        __name: `DismissableLayer`,
        props: {
            disableOutsidePointerEvents: {
                type: Boolean,
                required: !1,
                default: !1,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !1, default: !0 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `dismiss`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { forwardRef: i, currentElement: a } = X(),
                o = A(() => a.value?.ownerDocument ?? globalThis.document),
                s = A(() => yr.layersRoot),
                c = A(() =>
                    a.value ? Array.from(s.value).indexOf(a.value) : -1,
                ),
                l = A(() => yr.layersWithOutsidePointerEventsDisabled.size > 0),
                d = A(() => {
                    let e = Array.from(s.value),
                        [t] = [
                            ...yr.layersWithOutsidePointerEventsDisabled,
                        ].slice(-1),
                        n = e.indexOf(t);
                    return c.value >= n;
                }),
                f = vi(
                    async (e) => {
                        let t = [...yr.branches].some((t) =>
                            t?.contains(e.target),
                        );
                        !n.present ||
                            !d.value ||
                            t ||
                            (r(`pointerDownOutside`, e),
                            r(`interactOutside`, e),
                            await R(),
                            e.defaultPrevented || r(`dismiss`));
                    },
                    a,
                    () => n.present,
                ),
                p = yi((e) => {
                    let t = [...yr.branches].some((t) => t?.contains(e.target));
                    !n.present ||
                        t ||
                        (r(`focusOutside`, e),
                        r(`interactOutside`, e),
                        e.defaultPrevented || r(`dismiss`));
                }, a);
            return (
                ur(`Escape`, (e) => {
                    n.present &&
                        c.value === s.value.size - 1 &&
                        (r(`escapeKeyDown`, e),
                        e.defaultPrevented || r(`dismiss`));
                }),
                W(
                    [a, () => n.disableOutsidePointerEvents, () => n.present],
                    ([e, t, n], r, i) => {
                        !e ||
                            !n ||
                            (t &&
                                (yr.layersWithOutsidePointerEventsDisabled
                                    .size === 0 &&
                                    ((yr.originalBodyPointerEvents =
                                        o.value.body.style.pointerEvents),
                                    (o.value.body.style.pointerEvents = `none`)),
                                yr.layersWithOutsidePointerEventsDisabled.add(
                                    e,
                                ),
                                i(() => {
                                    (yr.layersWithOutsidePointerEventsDisabled.delete(
                                        e,
                                    ),
                                        yr
                                            .layersWithOutsidePointerEventsDisabled
                                            .size === 0 &&
                                            !Un(yr.originalBodyPointerEvents) &&
                                            (o.value.body.style.pointerEvents =
                                                yr.originalBodyPointerEvents));
                                })));
                    },
                    { immediate: !0 },
                ),
                W(
                    [a, () => n.present],
                    ([e, t], n, r) => {
                        !e ||
                            !t ||
                            (s.value.add(e),
                            r(() => {
                                s.value.delete(e);
                            }));
                    },
                    { immediate: !0 },
                ),
                G((e) => {
                    e(() => {
                        a.value &&
                            (s.value.delete(a.value),
                            yr.layersWithOutsidePointerEventsDisabled.delete(
                                a.value,
                            ));
                    });
                }),
                (e, t) => (
                    j(),
                    O(
                        L(Z),
                        {
                            ref: L(i),
                            'as-child': e.asChild,
                            as: e.as,
                            'data-dismissable-layer': ``,
                            style: At({
                                pointerEvents: l.value
                                    ? d.value
                                        ? `auto`
                                        : `none`
                                    : void 0,
                            }),
                            onFocusCapture: L(p).onFocusCapture,
                            onBlurCapture: L(p).onBlurCapture,
                            onPointerdownCapture: L(f).onPointerDownCapture,
                        },
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        8,
                        [
                            `as-child`,
                            `as`,
                            `style`,
                            `onFocusCapture`,
                            `onBlurCapture`,
                            `onPointerdownCapture`,
                        ],
                    )
                )
            );
        },
    }),
    xi = Kn(() => k([]));
function Si() {
    let e = xi();
    return {
        add(t) {
            let n = e.value[0];
            (t !== n && n?.pause(),
                (e.value = Ci(e.value, t)),
                e.value.unshift(t));
        },
        remove(t) {
            ((e.value = Ci(e.value, t)), e.value[0]?.resume());
        },
    };
}
function Ci(e, t) {
    let n = [...e],
        r = n.indexOf(t);
    return (r !== -1 && n.splice(r, 1), n);
}
var wi = `focusScope.autoFocusOnMount`,
    Ti = `focusScope.autoFocusOnUnmount`,
    Ei = { bubbles: !1, cancelable: !0 };
function Di(e, { select: t = !1 } = {}) {
    let n = J();
    for (let r of e) if ((Ni(r, { select: t }), J() !== n)) return !0;
}
function Oi(e) {
    let t = ki(e);
    return [Ai(t, e), Ai(t.reverse(), e)];
}
function ki(e) {
    let t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: (e) => {
                let t = e.tagName === `INPUT` && e.type === `hidden`;
                return e.disabled || e.hidden || t
                    ? NodeFilter.FILTER_SKIP
                    : e.tabIndex >= 0
                      ? NodeFilter.FILTER_ACCEPT
                      : NodeFilter.FILTER_SKIP;
            },
        });
    for (; n.nextNode();) t.push(n.currentNode);
    return t;
}
function Ai(e, t) {
    for (let n of e) if (!ji(n, { upTo: t })) return n;
}
function ji(e, { upTo: t }) {
    if (getComputedStyle(e).visibility === `hidden`) return !0;
    for (; e;) {
        if (t !== void 0 && e === t) return !1;
        if (getComputedStyle(e).display === `none`) return !0;
        e = e.parentElement;
    }
    return !1;
}
function Mi(e) {
    return e instanceof HTMLInputElement && `select` in e;
}
function Ni(e, { select: t = !1 } = {}) {
    if (e && e.focus) {
        let n = J();
        (e.focus({ preventScroll: !0 }), e !== n && Mi(e) && t && e.select());
    }
}
var Pi = F({
        __name: `FocusScope`,
        props: {
            loop: { type: Boolean, required: !1, default: !1 },
            trapped: { type: Boolean, required: !1, default: !1 },
            present: { type: Boolean, required: !1, default: !0 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`mountAutoFocus`, `unmountAutoFocus`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { currentRef: i, currentElement: a } = X(),
                o = k(null),
                s = Si(),
                c = re({
                    paused: !1,
                    pause() {
                        this.paused = !0;
                    },
                    resume() {
                        this.paused = !1;
                    },
                });
            G((e) => {
                if (!Y) return;
                let t = a.value;
                if (!n.trapped) return;
                function r(e) {
                    if (c.paused || !t) return;
                    let n = e.target;
                    t.contains(n) ? (o.value = n) : Ni(o.value, { select: !0 });
                }
                function i(e) {
                    if (c.paused || !t) return;
                    let n = e.relatedTarget;
                    n !== null &&
                        (t.contains(n) || Ni(o.value, { select: !0 }));
                }
                function s(e) {
                    let n = o.value;
                    if (n === null || !e.some((e) => e.removedNodes.length > 0))
                        return;
                    let r = J();
                    (r && t.contains(r)) || t.contains(n) || Ni(t);
                }
                (document.addEventListener(`focusin`, r),
                    document.addEventListener(`focusout`, i));
                let l = new MutationObserver(s);
                (t && l.observe(t, { childList: !0, subtree: !0 }),
                    e(() => {
                        (document.removeEventListener(`focusin`, r),
                            document.removeEventListener(`focusout`, i),
                            l.disconnect());
                    }));
            });
            function l(e, t) {
                let n = new CustomEvent(wi, Ei),
                    i = (e) => r(`mountAutoFocus`, e);
                (e.addEventListener(wi, i),
                    e.dispatchEvent(n),
                    e.removeEventListener(wi, i),
                    n.defaultPrevented ||
                        (Di(ki(e), { select: !0 }), J() === t && Ni(e)));
            }
            (G(async (e) => {
                let t = a.value;
                if ((await R(), !t)) return;
                n.present !== !1 && s.add(c);
                let i = J();
                (!t.contains(i) && n.present !== !1 && l(t, i),
                    e(() => {
                        let e = new CustomEvent(Ti, Ei),
                            n = (e) => {
                                r(`unmountAutoFocus`, e);
                            };
                        (t.addEventListener(Ti, n),
                            t.dispatchEvent(e),
                            t.setAttribute(`data-focus-scope-unmounting`, ``),
                            setTimeout(() => {
                                (e.defaultPrevented ||
                                    Ni(i ?? document.body, { select: !0 }),
                                    t.removeEventListener(Ti, n),
                                    s.remove(c),
                                    t.removeAttribute(
                                        `data-focus-scope-unmounting`,
                                    ));
                            }, 0));
                    }));
            }),
                W(
                    () => n.present,
                    async (e, t) => {
                        if (!Y) return;
                        if (e === !1 && t === !0) {
                            s.remove(c);
                            return;
                        }
                        if (e !== !0 || t !== !1) return;
                        (s.add(c), await R());
                        let n = a.value;
                        if (!n) return;
                        let r = J();
                        n.contains(r) || l(n, r);
                    },
                ));
            function d(e) {
                if ((!n.loop && !n.trapped) || c.paused) return;
                let t =
                        e.key === `Tab` &&
                        !e.altKey &&
                        !e.ctrlKey &&
                        !e.metaKey,
                    r = J();
                if (t && r) {
                    let t = e.currentTarget,
                        [i, a] = Oi(t);
                    i && a
                        ? !e.shiftKey && r === a
                            ? (e.preventDefault(),
                              n.loop && Ni(i, { select: !0 }))
                            : e.shiftKey &&
                              r === i &&
                              (e.preventDefault(),
                              n.loop && Ni(a, { select: !0 }))
                        : r === t && e.preventDefault();
                }
            }
            return (e, t) => (
                j(),
                O(
                    L(Z),
                    {
                        ref_key: `currentRef`,
                        ref: i,
                        tabindex: `-1`,
                        'as-child': e.asChild,
                        as: e.as,
                        onKeydown: d,
                    },
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    8,
                    [`as-child`, `as`],
                )
            );
        },
    }),
    Fi = `menu.itemSelect`,
    Ii = [`Enter`, ` `],
    Li = [`ArrowDown`, `PageUp`, `Home`],
    Ri = [`ArrowUp`, `PageDown`, `End`],
    zi = [...Li, ...Ri];
([...Ii], [...Ii]);
function Bi(e) {
    return e ? `open` : `closed`;
}
function Vi(e) {
    let t = J();
    for (let n of e) if (n === t || (n.focus(), J() !== t)) return;
}
function Hi(e, t) {
    let { x: n, y: r } = e,
        i = !1;
    for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
        let o = t[e].x,
            s = t[e].y,
            c = t[a].x,
            l = t[a].y;
        s > r != l > r && n < ((c - o) * (r - s)) / (l - s) + o && (i = !i);
    }
    return i;
}
function Ui(e, t) {
    return t ? Hi({ x: e.clientX, y: e.clientY }, t) : !1;
}
function Wi(e) {
    return e.pointerType === `mouse`;
}
var Gi = F({
        __name: `DialogContentImpl`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            trapFocus: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = di(),
                { forwardRef: o, currentElement: s } = X();
            return (
                (i.titleId ||= $r(void 0, `reka-dialog-title`)),
                (i.descriptionId ||= $r(void 0, `reka-dialog-description`)),
                Te(() => {
                    ((i.contentElement = s),
                        J() !== document.body &&
                            (i.triggerElement.value = J()));
                }),
                (e, t) => (
                    j(),
                    O(
                        L(Pi),
                        {
                            'as-child': ``,
                            loop: ``,
                            trapped: n.trapFocus,
                            present: n.present,
                            onMountAutoFocus: (t[5] ||= (e) =>
                                r(`openAutoFocus`, e)),
                            onUnmountAutoFocus: (t[6] ||= (e) =>
                                r(`closeAutoFocus`, e)),
                        },
                        {
                            default: u(() => [
                                V(
                                    L(bi),
                                    a(
                                        {
                                            id: L(i).contentId,
                                            ref: L(o),
                                            as: e.as,
                                            'as-child': e.asChild,
                                            present: n.present,
                                            'disable-outside-pointer-events':
                                                e.disableOutsidePointerEvents,
                                            role: `dialog`,
                                            'aria-describedby':
                                                L(i).descriptionId,
                                            'aria-labelledby': L(i).titleId,
                                            'data-state': L(Bi)(
                                                L(i).open.value,
                                            ),
                                        },
                                        e.$attrs,
                                        {
                                            onDismiss: (t[0] ||= (e) =>
                                                L(i).onOpenChange(!1)),
                                            onEscapeKeyDown: (t[1] ||= (e) =>
                                                r(`escapeKeyDown`, e)),
                                            onFocusOutside: (t[2] ||= (e) =>
                                                r(`focusOutside`, e)),
                                            onInteractOutside: (t[3] ||= (e) =>
                                                r(`interactOutside`, e)),
                                            onPointerDownOutside: (t[4] ||= (
                                                e,
                                            ) => r(`pointerDownOutside`, e)),
                                        },
                                    ),
                                    {
                                        default: u(() => [
                                            P(e.$slots, `default`),
                                        ]),
                                        _: 3,
                                    },
                                    16,
                                    [
                                        `id`,
                                        `as`,
                                        `as-child`,
                                        `present`,
                                        `disable-outside-pointer-events`,
                                        `aria-describedby`,
                                        `aria-labelledby`,
                                        `data-state`,
                                    ],
                                ),
                            ]),
                            _: 3,
                        },
                        8,
                        [`trapped`, `present`],
                    )
                )
            );
        },
    }),
    Ki = F({
        __name: `DialogContentModal`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            trapFocus: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: {
                type: Boolean,
                required: !1,
                default: !0,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !0 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = di(),
                o = kr(r),
                { forwardRef: s, currentElement: c } = X();
            Zr(A(() => (n.present ? c.value : void 0)));
            let l = A(() => {
                let { present: e, ...t } = n;
                return t;
            });
            return (
                W(
                    () => n.present,
                    (e, t) => {
                        !e && t && i.triggerElement.value?.focus();
                    },
                ),
                (e, t) => (
                    j(),
                    O(
                        Gi,
                        a(
                            { ...l.value, ...L(o) },
                            {
                                ref: L(s),
                                present: e.present,
                                'trap-focus': L(i).open.value,
                                'disable-outside-pointer-events':
                                    n.disableOutsidePointerEvents,
                                onCloseAutoFocus: (t[0] ||= (e) => {
                                    e.defaultPrevented ||
                                        (e.preventDefault(),
                                        L(i).triggerElement.value?.focus());
                                }),
                                onPointerDownOutside: (t[1] ||= (e) => {
                                    let t = e.detail.originalEvent,
                                        n = t.button === 0 && t.ctrlKey === !0;
                                    (t.button === 2 || n) && e.preventDefault();
                                }),
                                onFocusOutside: (t[2] ||= (e) => {
                                    e.preventDefault();
                                }),
                            },
                        ),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                        [
                            `present`,
                            `trap-focus`,
                            `disable-outside-pointer-events`,
                        ],
                    )
                )
            );
        },
    }),
    qi = F({
        __name: `DialogContentNonModal`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            trapFocus: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !0 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = kr(t);
            X();
            let i = di(),
                o = k(!1),
                s = k(!1),
                c = A(() => {
                    let { present: e, ...t } = n;
                    return t;
                });
            return (
                W(
                    () => n.present,
                    (e, t) => {
                        !e &&
                            t &&
                            (o.value || i.triggerElement.value?.focus(),
                            (o.value = !1),
                            (s.value = !1));
                    },
                ),
                (e, t) => (
                    j(),
                    O(
                        Gi,
                        a(
                            { ...c.value, ...L(r) },
                            {
                                present: e.present,
                                'trap-focus': !1,
                                'disable-outside-pointer-events': !1,
                                onCloseAutoFocus: (t[0] ||= (e) => {
                                    (e.defaultPrevented ||
                                        (o.value ||
                                            L(i).triggerElement.value?.focus(),
                                        e.preventDefault()),
                                        (o.value = !1),
                                        (s.value = !1));
                                }),
                                onInteractOutside: (t[1] ||= (e) => {
                                    e.defaultPrevented ||
                                        ((o.value = !0),
                                        e.detail.originalEvent.type ===
                                            `pointerdown` && (s.value = !0));
                                    let t = e.target;
                                    (L(i).triggerElement.value?.contains(t) &&
                                        e.preventDefault(),
                                        e.detail.originalEvent.type ===
                                            `focusin` &&
                                            s.value &&
                                            e.preventDefault());
                                }),
                            },
                        ),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                        [`present`],
                    )
                )
            );
        },
    }),
    Ji = F({
        __name: `DialogContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: {
                type: Boolean,
                required: !1,
                default: void 0,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = di(),
                o = kr(r),
                { forwardRef: s } = X();
            return (e, t) => (
                j(),
                O(
                    L(si),
                    {
                        present: e.forceMount || L(i).open.value,
                        'force-mount':
                            e.forceMount || !L(i).unmountOnHide.value,
                    },
                    {
                        default: u(({ present: t }) => [
                            L(i).modal.value
                                ? Ae(
                                      (j(),
                                      O(
                                          Ki,
                                          a(
                                              {
                                                  key: 0,
                                                  ref: L(s),
                                                  present:
                                                      L(i).unmountOnHide
                                                          .value || t,
                                              },
                                              { ...n, ...L(o), ...e.$attrs },
                                          ),
                                          {
                                              default: u(() => [
                                                  P(e.$slots, `default`),
                                              ]),
                                              _: 2,
                                          },
                                          1040,
                                          [`present`],
                                      )),
                                      [[me, L(i).unmountOnHide.value || t]],
                                  )
                                : Ae(
                                      (j(),
                                      O(
                                          qi,
                                          a(
                                              {
                                                  key: 1,
                                                  ref: L(s),
                                                  present:
                                                      L(i).unmountOnHide
                                                          .value || t,
                                              },
                                              { ...n, ...L(o), ...e.$attrs },
                                          ),
                                          {
                                              default: u(() => [
                                                  P(e.$slots, `default`),
                                              ]),
                                              _: 2,
                                          },
                                          1040,
                                          [`present`],
                                      )),
                                      [[me, L(i).unmountOnHide.value || t]],
                                  ),
                        ]),
                        _: 3,
                    },
                    8,
                    [`present`, `force-mount`],
                )
            );
        },
    }),
    Yi = F({
        __name: `DialogDescription`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `p` },
        },
        setup(e) {
            let t = e;
            X();
            let n = di();
            return (e, r) => (
                j(),
                O(
                    L(Z),
                    a(t, { id: L(n).descriptionId }),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                    [`id`],
                )
            );
        },
    }),
    Xi = F({
        __name: `DialogOverlayImpl`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !1, default: !0 },
        },
        setup(e) {
            let t = e,
                n = di(),
                i = Tr(t.present);
            return (
                W(
                    () => t.present,
                    (e) => (i.value = e),
                ),
                X(),
                (e, t) => (
                    j(),
                    O(
                        L(Z),
                        {
                            as: e.as,
                            'as-child': e.asChild,
                            'data-state': L(n).open.value ? `open` : `closed`,
                            style: { 'pointer-events': `auto` },
                            onPointerdown: (t[0] ||= r(() => {}, [
                                `left`,
                                `self`,
                                `prevent`,
                            ])),
                        },
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        8,
                        [`as`, `as-child`, `data-state`],
                    )
                )
            );
        },
    }),
    Zi = F({
        __name: `DialogOverlay`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = di(),
                { forwardRef: n } = X();
            return (e, r) =>
                L(t)?.modal.value
                    ? (j(),
                      O(
                          L(si),
                          {
                              key: 0,
                              present: e.forceMount || L(t).open.value,
                              'force-mount':
                                  e.forceMount || !L(t).unmountOnHide.value,
                          },
                          {
                              default: u(({ present: r }) => [
                                  Ae(
                                      V(
                                          Xi,
                                          a(e.$attrs, {
                                              ref: L(n),
                                              as: e.as,
                                              'as-child': e.asChild,
                                              present:
                                                  L(t).unmountOnHide.value || r,
                                          }),
                                          {
                                              default: u(() => [
                                                  P(e.$slots, `default`),
                                              ]),
                                              _: 2,
                                          },
                                          1040,
                                          [`as`, `as-child`, `present`],
                                      ),
                                      [[me, L(t).unmountOnHide.value || r]],
                                  ),
                              ]),
                              _: 3,
                          },
                          8,
                          [`present`, `force-mount`],
                      ))
                    : N(`v-if`, !0);
        },
    }),
    Qi = F({
        __name: `Teleport`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e,
                n = _r({}),
                r = A(() => t.to ?? n.teleportTo?.value ?? `body`),
                i = cr();
            return (e, t) =>
                L(i) || e.forceMount
                    ? (j(),
                      O(
                          o,
                          {
                              key: 0,
                              to: r.value,
                              disabled: e.disabled,
                              defer: e.defer,
                          },
                          [P(e.$slots, `default`)],
                          8,
                          [`to`, `disabled`, `defer`],
                      ))
                    : N(`v-if`, !0);
        },
    }),
    $i = F({
        __name: `DialogPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(Qi),
                    I(yt(t)),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    ea = F({
        __name: `DialogTitle`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `h2` },
        },
        setup(e) {
            let t = e,
                n = di();
            return (
                X(),
                (e, r) => (
                    j(),
                    O(
                        L(Z),
                        a(t, { id: L(n).titleId }),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                        [`id`],
                    )
                )
            );
        },
    }),
    ta = `data-reka-collection-item`;
function na(e = {}) {
    let { key: t = ``, isProvider: n = !1 } = e,
        r = `${t}CollectionProvider`,
        i;
    if (n) {
        let e = k(new Map());
        ((i = { collectionRef: k(), itemMap: e }), ie(r, i));
    } else i = ln(r);
    let a = (e = !1) => {
            let t = i.collectionRef.value;
            if (!t) return [];
            let n = Array.from(t.querySelectorAll(`[${ta}]`)),
                r = new Map(n.map((e, t) => [e, t])),
                a = Array.from(i.itemMap.value.values()).sort(
                    (e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1),
                );
            return e ? a : a.filter((e) => e.ref.dataset.disabled !== ``);
        },
        o = F({
            name: `CollectionSlot`,
            inheritAttrs: !1,
            setup(e, { slots: t, attrs: n }) {
                let { primitiveElement: r, currentElement: a } = ui();
                return (
                    W(a, () => {
                        i.collectionRef.value = a.value;
                    }),
                    () => gt(ci, { ref: r, ...n }, t)
                );
            },
        }),
        s = F({
            name: `CollectionItem`,
            inheritAttrs: !1,
            props: { value: { validator: () => !0 } },
            setup(e, { slots: t, attrs: n }) {
                let { primitiveElement: r, currentElement: a } = ui();
                return (
                    G((t) => {
                        if (a.value) {
                            let n = T(a.value);
                            (i.itemMap.value.set(n, {
                                ref: a.value,
                                value: e.value,
                            }),
                                t(() => i.itemMap.value.delete(n)));
                        }
                    }),
                    () => gt(ci, { ...n, [ta]: ``, ref: r }, t)
                );
            },
        });
    return {
        getItems: a,
        reactiveItems: A(() => Array.from(i.itemMap.value.values())),
        itemMapSize: A(() => i.itemMap.value.size),
        CollectionSlot: o,
        CollectionItem: s,
    };
}
var ra = F({
        __name: `VisuallyHidden`,
        props: {
            feature: { type: String, required: !1, default: `focusable` },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            return (e, t) => (
                j(),
                O(
                    L(Z),
                    {
                        as: e.as,
                        'as-child': e.asChild,
                        'aria-hidden':
                            e.feature === `focusable` ||
                            e.feature === `fully-hidden`
                                ? `true`
                                : void 0,
                        'data-hidden':
                            e.feature === `fully-hidden` ? `` : void 0,
                        tabindex: e.feature === `fully-hidden` ? `-1` : void 0,
                        style: {
                            position: `absolute`,
                            border: 0,
                            width: `1px`,
                            height: `1px`,
                            padding: 0,
                            margin: `-1px`,
                            overflow: `hidden`,
                            clip: `rect(0, 0, 0, 0)`,
                            clipPath: `inset(50%)`,
                            whiteSpace: `nowrap`,
                            wordWrap: `normal`,
                            top: `-1px`,
                            left: `-1px`,
                        },
                    },
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    8,
                    [
                        `as`,
                        `as-child`,
                        `aria-hidden`,
                        `data-hidden`,
                        `tabindex`,
                    ],
                )
            );
        },
    }),
    ia = `rovingFocusGroup.onEntryFocus`,
    aa = { bubbles: !1, cancelable: !0 };
function oa(e, t = !1) {
    let n = J();
    for (let r of e)
        if (r === n || (r.focus({ preventScroll: t }), J() !== n)) return;
}
var [sa, ca] = Vn(`PopperRoot`),
    la = F({
        inheritAttrs: !1,
        __name: `PopperRoot`,
        setup(e) {
            let t = k();
            return (
                ca({ anchor: t, onAnchorChange: (e) => (t.value = e) }),
                (e, t) => P(e.$slots, `default`)
            );
        },
    }),
    ua = F({
        __name: `PopperAnchor`,
        props: {
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e,
                { forwardRef: n, currentElement: r } = X(),
                i = sa();
            return (
                Qe(() => {
                    i.onAnchorChange(t.reference ?? r.value);
                }),
                (e, t) => (
                    j(),
                    O(
                        L(Z),
                        { ref: L(n), as: e.as, 'as-child': e.asChild },
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        8,
                        [`as`, `as-child`],
                    )
                )
            );
        },
    }),
    da = { key: 0, d: `M0 0L6 6L12 0` },
    fa = {
        key: 1,
        d: `M0 0L4.58579 4.58579C5.36683 5.36683 6.63316 5.36684 7.41421 4.58579L12 0`,
    },
    pa = F({
        __name: `Arrow`,
        props: {
            width: { type: Number, required: !1, default: 10 },
            height: { type: Number, required: !1, default: 5 },
            rounded: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `svg` },
        },
        setup(e) {
            let t = e;
            return (
                X(),
                (e, n) => (
                    j(),
                    O(
                        L(Z),
                        a(t, {
                            width: e.width,
                            height: e.height,
                            viewBox: e.asChild ? void 0 : `0 0 12 6`,
                            preserveAspectRatio: e.asChild ? void 0 : `none`,
                        }),
                        {
                            default: u(() => [
                                P(e.$slots, `default`, {}, () => [
                                    e.rounded
                                        ? (j(), M(`path`, fa))
                                        : (j(), M(`path`, da)),
                                ]),
                            ]),
                            _: 3,
                        },
                        16,
                        [`width`, `height`, `viewBox`, `preserveAspectRatio`],
                    )
                )
            );
        },
    });
function ma(e) {
    return e !== null;
}
function ha(e) {
    return {
        name: `transformOrigin`,
        options: e,
        fn(t) {
            let { placement: n, rects: r, middlewareData: i } = t,
                a = i.arrow?.centerOffset !== 0,
                o = a ? 0 : e.arrowWidth,
                s = a ? 0 : e.arrowHeight,
                [c, l] = ga(n),
                u = {
                    start: e.dir === `rtl` ? `100%` : `0%`,
                    center: `50%`,
                    end: e.dir === `rtl` ? `0%` : `100%`,
                }[l],
                d = { start: `0%`, center: `50%`, end: `100%` }[l],
                f = (i.arrow?.x ?? 0) + o / 2,
                p = (i.arrow?.y ?? 0) + s / 2,
                m = ``,
                h = ``;
            return (
                c === `bottom`
                    ? ((m = a ? u : `${f}px`), (h = `${-s}px`))
                    : c === `top`
                      ? ((m = a ? u : `${f}px`),
                        (h = `${r.floating.height + s}px`))
                      : c === `right`
                        ? ((m = `${-s}px`), (h = a ? d : `${p}px`))
                        : c === `left` &&
                          ((m = `${r.floating.width + s}px`),
                          (h = a ? d : `${p}px`)),
                { data: { x: m, y: h } }
            );
        },
    };
}
function ga(e) {
    let [t, n = `center`] = e.split(`-`);
    return [t, n];
}
var _a = [`top`, `right`, `bottom`, `left`],
    va = Math.min,
    ya = Math.max,
    ba = Math.round,
    xa = Math.floor,
    Sa = (e) => ({ x: e, y: e }),
    Ca = { left: `right`, right: `left`, bottom: `top`, top: `bottom` };
function wa(e, t, n) {
    return ya(e, va(t, n));
}
function Ta(e, t) {
    return typeof e == `function` ? e(t) : e;
}
function Ea(e) {
    return e.split(`-`)[0];
}
function Da(e) {
    return e.split(`-`)[1];
}
function Oa(e) {
    return e === `x` ? `y` : `x`;
}
function ka(e) {
    return e === `y` ? `height` : `width`;
}
function Aa(e) {
    let t = e[0];
    return t === `t` || t === `b` ? `y` : `x`;
}
function ja(e) {
    return Oa(Aa(e));
}
function Ma(e, t, n) {
    n === void 0 && (n = !1);
    let r = Da(e),
        i = ja(e),
        a = ka(i),
        o =
            i === `x`
                ? r === (n ? `end` : `start`)
                    ? `right`
                    : `left`
                : r === `start`
                  ? `bottom`
                  : `top`;
    return (t.reference[a] > t.floating[a] && (o = Va(o)), [o, Va(o)]);
}
function Na(e) {
    let t = Va(e);
    return [Pa(e), t, Pa(t)];
}
function Pa(e) {
    return e.includes(`start`)
        ? e.replace(`start`, `end`)
        : e.replace(`end`, `start`);
}
var Fa = [`left`, `right`],
    Ia = [`right`, `left`],
    La = [`top`, `bottom`],
    Ra = [`bottom`, `top`];
function za(e, t, n) {
    switch (e) {
        case `top`:
        case `bottom`:
            return n ? (t ? Ia : Fa) : t ? Fa : Ia;
        case `left`:
        case `right`:
            return t ? La : Ra;
        default:
            return [];
    }
}
function Ba(e, t, n, r) {
    let i = Da(e),
        a = za(Ea(e), n === `start`, r);
    return (
        i && ((a = a.map((e) => e + `-` + i)), t && (a = a.concat(a.map(Pa)))),
        a
    );
}
function Va(e) {
    let t = Ea(e);
    return Ca[t] + e.slice(t.length);
}
function Ha(e) {
    return {
        top: e.top ?? 0,
        right: e.right ?? 0,
        bottom: e.bottom ?? 0,
        left: e.left ?? 0,
    };
}
function Ua(e) {
    return typeof e == `number`
        ? { top: e, right: e, bottom: e, left: e }
        : Ha(e);
}
function Wa(e) {
    let { x: t, y: n, width: r, height: i } = e;
    return {
        width: r,
        height: i,
        top: n,
        left: t,
        right: t + r,
        bottom: n + i,
        x: t,
        y: n,
    };
}
function Ga(e, t, n) {
    let { reference: r, floating: i } = e,
        a = Aa(t),
        o = ja(t),
        s = ka(o),
        c = Ea(t),
        l = a === `y`,
        u = r.x + r.width / 2 - i.width / 2,
        d = r.y + r.height / 2 - i.height / 2,
        f = r[s] / 2 - i[s] / 2,
        p;
    switch (c) {
        case `top`:
            p = { x: u, y: r.y - i.height };
            break;
        case `bottom`:
            p = { x: u, y: r.y + r.height };
            break;
        case `right`:
            p = { x: r.x + r.width, y: d };
            break;
        case `left`:
            p = { x: r.x - i.width, y: d };
            break;
        default:
            p = { x: r.x, y: r.y };
    }
    let m = Da(t);
    return (m && (p[o] += f * (m === `end` ? 1 : -1) * (n && l ? -1 : 1)), p);
}
async function Ka(e, t) {
    t === void 0 && (t = {});
    let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e,
        {
            boundary: c = `clippingAncestors`,
            rootBoundary: l = `viewport`,
            elementContext: u = `floating`,
            altBoundary: d = !1,
            padding: f = 0,
        } = Ta(t, e),
        p = Ua(f),
        m = o[d ? (u === `floating` ? `reference` : `floating`) : u],
        h = Wa(
            await i.getClippingRect({
                element:
                    ((await (i.isElement == null ? void 0 : i.isElement(m))) ??
                    !0)
                        ? m
                        : m.contextElement ||
                          (await (i.getDocumentElement == null
                              ? void 0
                              : i.getDocumentElement(o.floating))),
                boundary: c,
                rootBoundary: l,
                strategy: s,
            }),
        ),
        g =
            u === `floating`
                ? {
                      x: n,
                      y: r,
                      width: a.floating.width,
                      height: a.floating.height,
                  }
                : a.reference,
        _ = await (i.getOffsetParent == null
            ? void 0
            : i.getOffsetParent(o.floating)),
        v = ((await (i.isElement == null ? void 0 : i.isElement(_))) &&
            (await (i.getScale == null ? void 0 : i.getScale(_)))) || {
            x: 1,
            y: 1,
        },
        y = Wa(
            i.convertOffsetParentRelativeRectToViewportRelativeRect
                ? await i.convertOffsetParentRelativeRectToViewportRelativeRect(
                      { elements: o, rect: g, offsetParent: _, strategy: s },
                  )
                : g,
        );
    return {
        top: (h.top - y.top + p.top) / v.y,
        bottom: (y.bottom - h.bottom + p.bottom) / v.y,
        left: (h.left - y.left + p.left) / v.x,
        right: (y.right - h.right + p.right) / v.x,
    };
}
var qa = 50,
    Ja = async (e, t, n) => {
        let {
                placement: r = `bottom`,
                strategy: i = `absolute`,
                middleware: a = [],
                platform: o,
            } = n,
            s = o.detectOverflow ? o : { ...o, detectOverflow: Ka },
            c = await (o.isRTL == null ? void 0 : o.isRTL(t)),
            l = await o.getElementRects({
                reference: e,
                floating: t,
                strategy: i,
            }),
            { x: u, y: d } = Ga(l, r, c),
            f = r,
            p = 0,
            m = {};
        for (let n = 0; n < a.length; n++) {
            let h = a[n];
            if (!h) continue;
            let { name: g, fn: _ } = h,
                {
                    x: v,
                    y,
                    data: b,
                    reset: x,
                } = await _({
                    x: u,
                    y: d,
                    initialPlacement: r,
                    placement: f,
                    strategy: i,
                    middlewareData: m,
                    rects: l,
                    platform: s,
                    elements: { reference: e, floating: t },
                });
            ((u = v ?? u),
                (d = y ?? d),
                (m[g] = { ...m[g], ...b }),
                x &&
                    p < qa &&
                    (p++,
                    typeof x == `object` &&
                        (x.placement && (f = x.placement),
                        x.rects &&
                            (l =
                                x.rects === !0
                                    ? await o.getElementRects({
                                          reference: e,
                                          floating: t,
                                          strategy: i,
                                      })
                                    : x.rects),
                        ({ x: u, y: d } = Ga(l, f, c))),
                    (n = -1)));
        }
        return { x: u, y: d, placement: f, strategy: i, middlewareData: m };
    },
    Ya = (e) => ({
        name: `arrow`,
        options: e,
        async fn(t) {
            let {
                    x: n,
                    y: r,
                    placement: i,
                    rects: a,
                    platform: o,
                    elements: s,
                    middlewareData: c,
                } = t,
                { element: l, padding: u = 0 } = Ta(e, t) || {};
            if (l == null) return {};
            let d = Ua(u),
                f = { x: n, y: r },
                p = ja(i),
                m = ka(p),
                h = await o.getDimensions(l),
                g = p === `y`,
                _ = g ? `top` : `left`,
                v = g ? `bottom` : `right`,
                y = g ? `clientHeight` : `clientWidth`,
                b = a.reference[m] + a.reference[p] - f[p] - a.floating[m],
                x = f[p] - a.reference[p],
                S = await (o.getOffsetParent == null
                    ? void 0
                    : o.getOffsetParent(l)),
                C = S ? S[y] : 0;
            (!C || !(await (o.isElement == null ? void 0 : o.isElement(S)))) &&
                (C = s.floating[y] || a.floating[m]);
            let w = b / 2 - x / 2,
                T = C / 2 - h[m] / 2 - 1,
                E = va(d[_], T),
                D = va(d[v], T),
                ee = C - h[m] - D,
                te = C / 2 - h[m] / 2 + w,
                O = wa(E, te, ee),
                k =
                    !c.arrow &&
                    Da(i) != null &&
                    te !== O &&
                    a.reference[m] / 2 - (te < E ? E : D) - h[m] / 2 < 0,
                ne = k ? (te < E ? te - E : te - ee) : 0;
            return {
                [p]: f[p] + ne,
                data: {
                    [p]: O,
                    centerOffset: te - O - ne,
                    ...(k && { alignmentOffset: ne }),
                },
                reset: k,
            };
        },
    }),
    Xa = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                name: `flip`,
                options: e,
                async fn(t) {
                    var n;
                    let {
                            placement: r,
                            middlewareData: i,
                            rects: a,
                            initialPlacement: o,
                            platform: s,
                            elements: c,
                        } = t,
                        {
                            mainAxis: l = !0,
                            crossAxis: u = !0,
                            fallbackPlacements: d,
                            fallbackStrategy: f = `bestFit`,
                            fallbackAxisSideDirection: p = `none`,
                            flipAlignment: m = !0,
                            ...h
                        } = Ta(e, t);
                    if ((n = i.arrow) != null && n.alignmentOffset) return {};
                    let g = Ea(r),
                        _ = Aa(o),
                        v = Ea(o) === o,
                        y = await (s.isRTL == null
                            ? void 0
                            : s.isRTL(c.floating)),
                        b = d || (v || !m ? [Va(o)] : Na(o)),
                        x = p !== `none`;
                    !d && x && b.push(...Ba(o, m, p, y));
                    let S = [o, ...b],
                        C = await s.detectOverflow(t, h),
                        w = [],
                        T = i.flip?.overflows || [];
                    if ((l && w.push(C[g]), u)) {
                        let e = Ma(r, a, y);
                        w.push(C[e[0]], C[e[1]]);
                    }
                    if (
                        ((T = [...T, { placement: r, overflows: w }]),
                        !w.every((e) => e <= 0))
                    ) {
                        let e = (i.flip?.index || 0) + 1,
                            t = S[e];
                        if (
                            t &&
                            (u !== `alignment` ||
                                _ === Aa(t) ||
                                T.every(
                                    (e) =>
                                        Aa(e.placement) !== _ ||
                                        e.overflows[0] > 0,
                                ))
                        )
                            return {
                                data: { index: e, overflows: T },
                                reset: { placement: t },
                            };
                        let n = T.filter((e) => e.overflows[0] <= 0).sort(
                            (e, t) => e.overflows[1] - t.overflows[1],
                        )[0]?.placement;
                        if (!n)
                            switch (f) {
                                case `bestFit`: {
                                    let e = T.filter((e) => {
                                        if (x) {
                                            let t = Aa(e.placement);
                                            return t === _ || t === `y`;
                                        }
                                        return !0;
                                    })
                                        .map((e) => [
                                            e.placement,
                                            e.overflows
                                                .filter((e) => e > 0)
                                                .reduce((e, t) => e + t, 0),
                                        ])
                                        .sort((e, t) => e[1] - t[1])[0]?.[0];
                                    e && (n = e);
                                    break;
                                }
                                case `initialPlacement`:
                                    n = o;
                            }
                        if (r !== n) return { reset: { placement: n } };
                    }
                    return {};
                },
            }
        );
    };
function Za(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width,
    };
}
function Qa(e) {
    return _a.some((t) => e[t] >= 0);
}
var $a = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                name: `hide`,
                options: e,
                async fn(t) {
                    let { rects: n, platform: r } = t,
                        { strategy: i = `referenceHidden`, ...a } = Ta(e, t);
                    switch (i) {
                        case `referenceHidden`: {
                            let e = Za(
                                await r.detectOverflow(t, {
                                    ...a,
                                    elementContext: `reference`,
                                }),
                                n.reference,
                            );
                            return {
                                data: {
                                    referenceHiddenOffsets: e,
                                    referenceHidden: Qa(e),
                                },
                            };
                        }
                        case `escaped`: {
                            let e = Za(
                                await r.detectOverflow(t, {
                                    ...a,
                                    altBoundary: !0,
                                }),
                                n.floating,
                            );
                            return {
                                data: { escapedOffsets: e, escaped: Qa(e) },
                            };
                        }
                        default:
                            return {};
                    }
                },
            }
        );
    },
    eo = new Set([`left`, `top`]);
async function to(e, t) {
    let { placement: n, platform: r, elements: i } = e,
        a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)),
        o = Ea(n),
        s = Da(n),
        c = Aa(n) === `y`,
        l = eo.has(o) ? -1 : 1,
        u = a && c ? -1 : 1,
        d = Ta(t, e),
        {
            mainAxis: f,
            crossAxis: p,
            alignmentAxis: m,
        } = typeof d == `number`
            ? { mainAxis: d, crossAxis: 0, alignmentAxis: null }
            : {
                  mainAxis: d.mainAxis || 0,
                  crossAxis: d.crossAxis || 0,
                  alignmentAxis: d.alignmentAxis,
              };
    return (
        s && typeof m == `number` && (p = s === `end` ? m * -1 : m),
        c ? { x: p * u, y: f * l } : { x: f * l, y: p * u }
    );
}
var no = function (e) {
        return (
            e === void 0 && (e = 0),
            {
                name: `offset`,
                options: e,
                async fn(t) {
                    var n;
                    let { x: r, y: i, placement: a, middlewareData: o } = t,
                        s = await to(t, e);
                    return a === o.offset?.placement &&
                        (n = o.arrow) != null &&
                        n.alignmentOffset
                        ? {}
                        : {
                              x: r + s.x,
                              y: i + s.y,
                              data: { ...s, placement: a },
                          };
                },
            }
        );
    },
    ro = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                name: `shift`,
                options: e,
                async fn(t) {
                    let { x: n, y: r, placement: i, platform: a } = t,
                        {
                            mainAxis: o = !0,
                            crossAxis: s = !1,
                            limiter: c = {
                                fn: (e) => {
                                    let { x: t, y: n } = e;
                                    return { x: t, y: n };
                                },
                            },
                            ...l
                        } = Ta(e, t),
                        u = { x: n, y: r },
                        d = await a.detectOverflow(t, l),
                        f = Aa(i),
                        p = Oa(f),
                        m = u[p],
                        h = u[f],
                        g = (e, t) =>
                            wa(
                                t + d[e === `y` ? `top` : `left`],
                                t,
                                t - d[e === `y` ? `bottom` : `right`],
                            );
                    (o && (m = g(p, m)), s && (h = g(f, h)));
                    let _ = c.fn({ ...t, [p]: m, [f]: h });
                    return {
                        ..._,
                        data: {
                            x: _.x - n,
                            y: _.y - r,
                            enabled: { [p]: o, [f]: s },
                        },
                    };
                },
            }
        );
    },
    io = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                options: e,
                fn(t) {
                    let {
                            x: n,
                            y: r,
                            placement: i,
                            rects: a,
                            middlewareData: o,
                        } = t,
                        {
                            offset: s = 0,
                            mainAxis: c = !0,
                            crossAxis: l = !0,
                        } = Ta(e, t),
                        u = { x: n, y: r },
                        d = Aa(i),
                        f = Oa(d),
                        p = u[f],
                        m = u[d],
                        h = Ta(s, t),
                        g =
                            typeof h == `number`
                                ? { mainAxis: h, crossAxis: 0 }
                                : {
                                      mainAxis: h.mainAxis ?? 0,
                                      crossAxis: h.crossAxis ?? 0,
                                  };
                    if (c) {
                        let e = f === `y` ? `height` : `width`,
                            t = a.reference[f] - a.floating[e] + g.mainAxis,
                            n = a.reference[f] + a.reference[e] - g.mainAxis;
                        p < t ? (p = t) : p > n && (p = n);
                    }
                    if (l) {
                        let e = f === `y` ? `width` : `height`,
                            t = eo.has(Ea(i)),
                            n =
                                a.reference[d] -
                                a.floating[e] +
                                ((t && o.offset?.[d]) || 0) +
                                (t ? 0 : g.crossAxis),
                            r =
                                a.reference[d] +
                                a.reference[e] +
                                (t ? 0 : o.offset?.[d] || 0) -
                                (t ? g.crossAxis : 0);
                        m < n ? (m = n) : m > r && (m = r);
                    }
                    return { [f]: p, [d]: m };
                },
            }
        );
    },
    ao = function (e) {
        return (
            e === void 0 && (e = {}),
            {
                name: `size`,
                options: e,
                async fn(t) {
                    let {
                            placement: n,
                            rects: r,
                            platform: i,
                            elements: a,
                        } = t,
                        { apply: o = () => {}, ...s } = Ta(e, t),
                        c = await i.detectOverflow(t, s),
                        l = Ea(n),
                        u = Da(n),
                        d = Aa(n) === `y`,
                        { width: f, height: p } = r.floating,
                        m,
                        h;
                    l === `top` || l === `bottom`
                        ? ((m = l),
                          (h =
                              u ===
                              ((await (i.isRTL == null
                                  ? void 0
                                  : i.isRTL(a.floating)))
                                  ? `start`
                                  : `end`)
                                  ? `left`
                                  : `right`))
                        : ((h = l), (m = u === `end` ? `top` : `bottom`));
                    let g = p - c.top - c.bottom,
                        _ = f - c.left - c.right,
                        v = va(p - c[m], g),
                        y = va(f - c[h], _),
                        b = t.middlewareData.shift,
                        x = !b,
                        S = v,
                        C = y;
                    (b != null && b.enabled.x && (C = _),
                        b != null && b.enabled.y && (S = g),
                        x &&
                            !u &&
                            (d
                                ? (C = f - 2 * ya(c.left, c.right))
                                : (S = p - 2 * ya(c.top, c.bottom))),
                        await o({
                            ...t,
                            availableWidth: C,
                            availableHeight: S,
                        }));
                    let w = await i.getDimensions(a.floating);
                    return f !== w.width || p !== w.height
                        ? { reset: { rects: !0 } }
                        : {};
                },
            }
        );
    };
function oo() {
    return typeof window < `u`;
}
function so(e) {
    return uo(e) ? (e.nodeName || ``).toLowerCase() : `#document`;
}
function co(e) {
    var t;
    return (
        (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
        window
    );
}
function lo(e) {
    return ((uo(e) ? e.ownerDocument : e.document) || window.document)
        ?.documentElement;
}
function uo(e) {
    return oo() ? e instanceof Node || e instanceof co(e).Node : !1;
}
function fo(e) {
    return oo() ? e instanceof Element || e instanceof co(e).Element : !1;
}
function po(e) {
    return oo()
        ? e instanceof HTMLElement || e instanceof co(e).HTMLElement
        : !1;
}
function mo(e) {
    return !oo() || typeof ShadowRoot > `u`
        ? !1
        : e instanceof ShadowRoot || e instanceof co(e).ShadowRoot;
}
function ho(e) {
    let { overflow: t, overflowX: n, overflowY: r, display: i } = Eo(e);
    return (
        /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
        i !== `inline` &&
        i !== `contents`
    );
}
function go(e) {
    return /^(table|td|th)$/.test(so(e));
}
function _o(e) {
    try {
        if (e.matches(`:popover-open`)) return !0;
    } catch {}
    try {
        return e.matches(`:modal`);
    } catch {
        return !1;
    }
}
var vo = /transform|translate|scale|rotate|perspective|filter/,
    yo = /paint|layout|strict|content/,
    bo = (e) => !!e && e !== `none`,
    xo;
function So(e) {
    let t = fo(e) ? Eo(e) : e;
    return (
        bo(t.transform) ||
        bo(t.translate) ||
        bo(t.scale) ||
        bo(t.rotate) ||
        bo(t.perspective) ||
        (!wo() && (bo(t.backdropFilter) || bo(t.filter))) ||
        vo.test(t.willChange || ``) ||
        yo.test(t.contain || ``)
    );
}
function Co(e) {
    let t = Oo(e);
    for (; po(t) && !To(t);) {
        if (So(t)) return t;
        if (_o(t)) return null;
        t = Oo(t);
    }
    return null;
}
function wo() {
    return (
        (xo ??=
            typeof CSS < `u` &&
            CSS.supports &&
            CSS.supports(`-webkit-backdrop-filter`, `none`)),
        xo
    );
}
function To(e) {
    return /^(html|body|#document)$/.test(so(e));
}
function Eo(e) {
    return co(e).getComputedStyle(e);
}
function Do(e) {
    return fo(e)
        ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
        : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function Oo(e) {
    if (so(e) === `html`) return e;
    let t = e.assignedSlot || e.parentNode || (mo(e) && e.host) || lo(e);
    return mo(t) ? t.host : t;
}
function ko(e) {
    let t = Oo(e);
    return To(t) ? (e.ownerDocument || e).body : po(t) && ho(t) ? t : ko(t);
}
function Ao(e, t, n) {
    (t === void 0 && (t = []), n === void 0 && (n = !0));
    let r = ko(e),
        i = r === e.ownerDocument?.body,
        a = co(r);
    if (i) {
        let e = jo(a);
        return t.concat(
            a,
            a.visualViewport || [],
            ho(r) ? r : [],
            e && n ? Ao(e) : [],
        );
    }
    return t.concat(r, Ao(r, [], n));
}
function jo(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Mo(e) {
    let t = Eo(e),
        n = parseFloat(t.width) || 0,
        r = parseFloat(t.height) || 0,
        i = po(e),
        a = i ? e.offsetWidth : n,
        o = i ? e.offsetHeight : r,
        s = ba(n) !== a || ba(r) !== o;
    return (s && ((n = a), (r = o)), { width: n, height: r, $: s });
}
function No(e) {
    return fo(e) ? e : e.contextElement;
}
function Po(e) {
    let t = No(e);
    if (!po(t)) return Sa(1);
    let n = t.getBoundingClientRect(),
        { width: r, height: i, $: a } = Mo(t),
        o = (a ? ba(n.width) : n.width) / r,
        s = (a ? ba(n.height) : n.height) / i;
    return (
        (!o || !Number.isFinite(o)) && (o = 1),
        (!s || !Number.isFinite(s)) && (s = 1),
        { x: o, y: s }
    );
}
var Fo = Sa(0);
function Io(e) {
    let t = co(e);
    return !wo() || !t.visualViewport
        ? Fo
        : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function Lo(e, t, n) {
    return (t === void 0 && (t = !1), !!n && t && n === co(e));
}
function Ro(e, t, n, r) {
    (t === void 0 && (t = !1), n === void 0 && (n = !1));
    let i = e.getBoundingClientRect(),
        a = No(e),
        o = Sa(1);
    t && (r ? fo(r) && (o = Po(r)) : (o = Po(e)));
    let s = Lo(a, n, r) ? Io(a) : Sa(0),
        c = (i.left + s.x) / o.x,
        l = (i.top + s.y) / o.y,
        u = i.width / o.x,
        d = i.height / o.y;
    if (a && r) {
        let e = co(a),
            t = fo(r) ? co(r) : r,
            n = e,
            i = jo(n);
        for (; i && t !== n;) {
            let e = Po(i),
                t = i.getBoundingClientRect(),
                r = Eo(i),
                a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x,
                o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
            ((c *= e.x),
                (l *= e.y),
                (u *= e.x),
                (d *= e.y),
                (c += a),
                (l += o),
                (n = co(i)),
                (i = jo(n)));
        }
    }
    return Wa({ width: u, height: d, x: c, y: l });
}
function zo(e, t) {
    let n = Do(e).scrollLeft;
    return t ? t.left + n : Ro(lo(e)).left + n;
}
function Bo(e, t) {
    let n = e.getBoundingClientRect();
    return { x: n.left + t.scrollLeft - zo(e, n), y: n.top + t.scrollTop };
}
function Vo(e) {
    let { elements: t, rect: n, offsetParent: r, strategy: i } = e,
        a = i === `fixed`,
        o = lo(r),
        s = t ? _o(t.floating) : !1;
    if (r === o || (s && a)) return n;
    let c = { scrollLeft: 0, scrollTop: 0 },
        l = Sa(1),
        u = Sa(0),
        d = po(r);
    if ((d || !a) && ((so(r) !== `body` || ho(o)) && (c = Do(r)), d)) {
        let e = Ro(r);
        ((l = Po(r)), (u.x = e.x + r.clientLeft), (u.y = e.y + r.clientTop));
    }
    let f = o && !d && !a ? Bo(o, c) : Sa(0);
    return {
        width: n.width * l.x,
        height: n.height * l.y,
        x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
        y: n.y * l.y - c.scrollTop * l.y + u.y + f.y,
    };
}
function Ho(e) {
    return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Uo(e) {
    let t = Do(e),
        n = e.ownerDocument.body,
        r = ya(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth),
        i = ya(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight),
        a = -t.scrollLeft + zo(e),
        o = -t.scrollTop;
    return (
        Eo(n).direction === `rtl` &&
            (a += ya(e.clientWidth, n.clientWidth) - r),
        { width: r, height: i, x: a, y: o }
    );
}
var Wo = 25;
function Go(e, t, n) {
    n === void 0 && (n = `viewport`);
    let r = n === `layoutViewport`,
        i = co(e),
        a = lo(e),
        o = i.visualViewport,
        s = a.clientWidth,
        c = a.clientHeight,
        l = 0,
        u = 0;
    if (o) {
        let e = !wo() || t === `fixed`;
        r
            ? e || ((l = -o.offsetLeft), (u = -o.offsetTop))
            : ((s = o.width),
              (c = o.height),
              e && ((l = o.offsetLeft), (u = o.offsetTop)));
    }
    if (zo(a) <= 0) {
        let e = a.ownerDocument,
            t = e.body,
            n = getComputedStyle(t),
            r =
                (e.compatMode === `CSS1Compat` &&
                    parseFloat(n.marginLeft) + parseFloat(n.marginRight)) ||
                0,
            i = Math.abs(a.clientWidth - t.clientWidth - r),
            o =
                getComputedStyle(a).scrollbarGutter === `stable both-edges`
                    ? i / 2
                    : i;
        o <= Wo && (s -= o);
    }
    return { width: s, height: c, x: l, y: u };
}
function Ko(e, t) {
    let n = Ro(e, !0, t === `fixed`),
        r = n.top + e.clientTop,
        i = n.left + e.clientLeft,
        a = Po(e);
    return {
        width: e.clientWidth * a.x,
        height: e.clientHeight * a.y,
        x: i * a.x,
        y: r * a.y,
    };
}
function qo(e, t, n) {
    let r;
    if (t === `viewport` || t === `layoutViewport`) r = Go(e, n, t);
    else if (t === `document`) r = Uo(lo(e));
    else if (fo(t)) r = Ko(t, n);
    else {
        let n = Io(e);
        r = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
    }
    return Wa(r);
}
function Jo(e, t) {
    let n = t.get(e);
    if (n) return n;
    let r = Ao(e, [], !1).filter((e) => fo(e) && so(e) !== `body`),
        i = null,
        a = Eo(e).position === `fixed`,
        o = a ? Oo(e) : e;
    for (; fo(o) && !To(o);) {
        let e = Eo(o),
            t = So(o),
            n = i ? i.position : a ? `fixed` : ``;
        (!t && (n === `fixed` || (n === `absolute` && e.position === `static`))
            ? (r = r.filter((e) => e !== o))
            : (i = e),
            (o = Oo(o)));
    }
    return (t.set(e, r), r);
}
function Yo(e) {
    let { element: t, boundary: n, rootBoundary: r, strategy: i } = e,
        a = [
            ...(n === `clippingAncestors`
                ? _o(t)
                    ? []
                    : Jo(t, this._c)
                : [].concat(n)),
            r,
        ],
        o = qo(t, a[0], i),
        s = o.top,
        c = o.right,
        l = o.bottom,
        u = o.left;
    for (let e = 1; e < a.length; e++) {
        let n = qo(t, a[e], i);
        ((s = ya(n.top, s)),
            (c = va(n.right, c)),
            (l = va(n.bottom, l)),
            (u = ya(n.left, u)));
    }
    return { width: c - u, height: l - s, x: u, y: s };
}
function Xo(e) {
    let { width: t, height: n } = Mo(e);
    return { width: t, height: n };
}
function Zo(e, t, n) {
    let r = po(t),
        i = lo(t),
        a = n === `fixed`,
        o = Ro(e, !0, a, t),
        s = { scrollLeft: 0, scrollTop: 0 },
        c = Sa(0);
    if ((r || !a) && ((so(t) !== `body` || ho(i)) && (s = Do(t)), r)) {
        let e = Ro(t, !0, a, t);
        ((c.x = e.x + t.clientLeft), (c.y = e.y + t.clientTop));
    }
    !r && i && (c.x = zo(i));
    let l = i && !r && !a ? Bo(i, s) : Sa(0);
    return {
        x: o.left + s.scrollLeft - c.x - l.x,
        y: o.top + s.scrollTop - c.y - l.y,
        width: o.width,
        height: o.height,
    };
}
function Qo(e) {
    return Eo(e).position === `static`;
}
function $o(e, t) {
    if (!po(e) || Eo(e).position === `fixed`) return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return (lo(e) === n && (n = n.ownerDocument.body), n);
}
function es(e, t) {
    let n = co(e);
    if (_o(e)) return n;
    if (!po(e)) {
        let t = Oo(e);
        for (; t && !To(t);) {
            if (fo(t) && !Qo(t)) return t;
            t = Oo(t);
        }
        return n;
    }
    let r = $o(e, t);
    for (; r && go(r) && Qo(r);) r = $o(r, t);
    return r && To(r) && Qo(r) && !So(r) ? n : r || Co(e) || n;
}
var ts = async function (e) {
    let t = this.getOffsetParent || es,
        n = this.getDimensions,
        r = await n(e.floating);
    return {
        reference: Zo(e.reference, await t(e.floating), e.strategy),
        floating: { x: 0, y: 0, width: r.width, height: r.height },
    };
};
function ns(e) {
    return Eo(e).direction === `rtl`;
}
var rs = {
    convertOffsetParentRelativeRectToViewportRelativeRect: Vo,
    getDocumentElement: lo,
    getClippingRect: Yo,
    getOffsetParent: es,
    getElementRects: ts,
    getClientRects: Ho,
    getDimensions: Xo,
    getScale: Po,
    isElement: fo,
    isRTL: ns,
};
function is(e, t) {
    return (
        e.x === t.x &&
        e.y === t.y &&
        e.width === t.width &&
        e.height === t.height
    );
}
function as(e, t, n) {
    let r = null,
        i,
        a = lo(e);
    function o() {
        var e;
        (clearTimeout(i), (e = r) == null || e.disconnect(), (r = null));
    }
    function s(n, c) {
        (n === void 0 && (n = !1), c === void 0 && (c = 1), o());
        let l = e.getBoundingClientRect(),
            { left: u, top: d, width: f, height: p } = l;
        if ((n || t(), !f || !p)) return;
        let m = xa(d),
            h = xa(a.clientWidth - (u + f)),
            g = xa(a.clientHeight - (d + p)),
            _ = xa(u),
            v = {
                rootMargin: -m + `px ` + -h + `px ` + -g + `px ` + -_ + `px`,
                threshold: ya(0, va(1, c)) || 1,
            },
            y = !0;
        function b(t) {
            let n = t[0].intersectionRatio;
            if (!is(l, e.getBoundingClientRect())) return s();
            if (n !== c) {
                if (!y) return s();
                n
                    ? s(!1, n)
                    : (i = setTimeout(() => {
                          s(!1, 1e-7);
                      }, 1e3));
            }
            y = !1;
        }
        try {
            r = new IntersectionObserver(b, { ...v, root: a.ownerDocument });
        } catch {
            r = new IntersectionObserver(b, v);
        }
        r.observe(e);
    }
    let c = co(e),
        l = () => s(n);
    return (
        c.addEventListener(`resize`, l),
        s(!0),
        () => {
            (c.removeEventListener(`resize`, l), o());
        }
    );
}
function os(e, t, n, r) {
    r === void 0 && (r = {});
    let {
            ancestorScroll: i = !0,
            ancestorResize: a = !0,
            elementResize: o = typeof ResizeObserver == `function`,
            layoutShift: s = typeof IntersectionObserver == `function`,
            animationFrame: c = !1,
        } = r,
        l = No(e),
        u = i || a ? [...(l ? Ao(l) : []), ...(t ? Ao(t) : [])] : [];
    u.forEach((e) => {
        (i && e.addEventListener(`scroll`, n),
            a && e.addEventListener(`resize`, n));
    });
    let d = l && s ? as(l, n, a) : null,
        f = -1,
        p = null;
    o &&
        ((p = new ResizeObserver((e) => {
            let [r] = e;
            (r &&
                r.target === l &&
                p &&
                t &&
                (p.unobserve(t),
                cancelAnimationFrame(f),
                (f = requestAnimationFrame(() => {
                    var e;
                    (e = p) == null || e.observe(t);
                }))),
                n());
        })),
        l && !c && p.observe(l),
        t && p.observe(t));
    let m,
        h = c ? Ro(e) : null;
    c && g();
    function g() {
        let t = Ro(e);
        (h && !is(h, t) && n(), (h = t), (m = requestAnimationFrame(g)));
    }
    return (
        n(),
        () => {
            var e;
            (u.forEach((e) => {
                (i && e.removeEventListener(`scroll`, n),
                    a && e.removeEventListener(`resize`, n));
            }),
                d?.(),
                (e = p) == null || e.disconnect(),
                (p = null),
                c && cancelAnimationFrame(m));
        }
    );
}
var ss = no,
    cs = ro,
    ls = Xa,
    us = ao,
    ds = $a,
    fs = Ya,
    ps = io,
    ms = (e, t, n) => {
        let r = new Map(),
            i = n ?? {},
            a = { ...rs, ...i.platform, _c: r };
        return Ja(e, t, { ...i, platform: a });
    };
function hs(e) {
    return typeof e == `object` && !!e && `$el` in e;
}
function gs(e) {
    if (hs(e)) {
        let t = e.$el;
        return uo(t) && so(t) === `#comment` ? null : t;
    }
    return e;
}
function _s(e) {
    return typeof e == `function` ? e() : L(e);
}
function vs(e) {
    return {
        name: `arrow`,
        options: e,
        fn(t) {
            let n = gs(_s(e.element));
            return n == null
                ? {}
                : fs({ element: n, padding: e.padding }).fn(t);
        },
    };
}
function ys(e) {
    return typeof window > `u`
        ? 1
        : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function bs(e, t) {
    let n = ys(e);
    return Math.round(t * n) / n;
}
function xs(e, t, n) {
    n === void 0 && (n = {});
    let r = n.whileElementsMounted,
        i = A(() => _s(n.open) ?? !0),
        a = A(() => _s(n.middleware)),
        o = A(() => _s(n.placement) ?? `bottom`),
        s = A(() => _s(n.strategy) ?? `absolute`),
        c = A(() => _s(n.transform) ?? !0),
        l = A(() => gs(e.value)),
        u = A(() => gs(t.value)),
        d = k(0),
        f = k(0),
        p = k(s.value),
        m = k(o.value),
        h = Ge({}),
        g = k(!1),
        _ = A(() => {
            let e = { position: p.value, left: `0`, top: `0` };
            if (!u.value) return e;
            let t = bs(u.value, d.value),
                n = bs(u.value, f.value);
            return c.value
                ? {
                      ...e,
                      transform: `translate(` + t + `px, ` + n + `px)`,
                      ...(ys(u.value) >= 1.5 && { willChange: `transform` }),
                  }
                : { position: p.value, left: t + `px`, top: n + `px` };
        }),
        v;
    function b() {
        if (l.value == null || u.value == null) return;
        let e = i.value;
        ms(l.value, u.value, {
            middleware: a.value,
            placement: o.value,
            strategy: s.value,
        }).then((t) => {
            ((d.value = t.x),
                (f.value = t.y),
                (p.value = t.strategy),
                (m.value = t.placement),
                (h.value = t.middlewareData),
                (g.value = e !== !1));
        });
    }
    function x() {
        typeof v == `function` && (v(), (v = void 0));
    }
    function S() {
        if ((x(), r === void 0)) {
            b();
            return;
        }
        if (l.value != null && u.value != null) {
            v = r(l.value, u.value, b);
            return;
        }
    }
    function C() {
        i.value || (g.value = !1);
    }
    return (
        W([a, o, s, i], b, { flush: `sync` }),
        W([l, u], S, { flush: `sync` }),
        W(i, C, { flush: `sync` }),
        y() && Ne(x),
        {
            x: Be(d),
            y: Be(f),
            strategy: Be(p),
            placement: Be(m),
            middlewareData: Be(h),
            isPositioned: Be(g),
            floatingStyles: _,
            update: b,
        }
    );
}
var Ss = [`dir`],
    Cs = {
        side: `bottom`,
        sideOffset: 0,
        sideFlip: !0,
        align: `center`,
        alignOffset: 0,
        alignFlip: !0,
        arrowPadding: 0,
        hideShiftedArrow: !0,
        avoidCollisions: !0,
        collisionBoundary: () => [],
        collisionPadding: 0,
        sticky: `partial`,
        hideWhenDetached: !1,
        positionStrategy: `fixed`,
        updatePositionStrategy: `optimized`,
        prioritizePosition: !1,
    },
    [ws, Ts] = Vn(`PopperContent`),
    Es = F({
        inheritAttrs: !1,
        __name: `PopperContent`,
        props: ge(
            {
                memoDependencies: { type: Array, required: !1 },
                side: { type: null, required: !1 },
                sideOffset: { type: Number, required: !1 },
                sideFlip: { type: Boolean, required: !1 },
                align: { type: null, required: !1 },
                alignOffset: { type: Number, required: !1 },
                alignFlip: { type: Boolean, required: !1 },
                avoidCollisions: { type: Boolean, required: !1 },
                collisionBoundary: { type: null, required: !1 },
                collisionPadding: { type: [Number, Object], required: !1 },
                arrowPadding: { type: Number, required: !1 },
                hideShiftedArrow: { type: Boolean, required: !1 },
                sticky: { type: String, required: !1 },
                hideWhenDetached: { type: Boolean, required: !1 },
                positionStrategy: { type: String, required: !1 },
                updatePositionStrategy: { type: String, required: !1 },
                disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
                prioritizePosition: { type: Boolean, required: !1 },
                reference: { type: null, required: !1 },
                dir: { type: String, required: !1 },
                asChild: { type: Boolean, required: !1 },
                as: { type: null, required: !1 },
            },
            { ...Cs },
        ),
        emits: [`placed`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = sa(),
                { forwardRef: o, currentElement: s } = X(),
                c = Or(A(() => n.dir)),
                l = k(),
                d = k(),
                { width: f, height: p } = ei(d),
                m = A(
                    () => n.side + (n.align === `center` ? `` : `-${n.align}`),
                ),
                h = A(() =>
                    typeof n.collisionPadding == `number`
                        ? n.collisionPadding
                        : {
                              top: 0,
                              right: 0,
                              bottom: 0,
                              left: 0,
                              ...n.collisionPadding,
                          },
                ),
                _ = A(() =>
                    Array.isArray(n.collisionBoundary)
                        ? n.collisionBoundary
                        : [n.collisionBoundary],
                ),
                v = A(() => ({
                    padding: h.value,
                    boundary: _.value.filter(ma),
                    altBoundary: _.value.length > 0,
                })),
                y = A(() => ({ mainAxis: n.sideFlip, crossAxis: n.alignFlip })),
                b = A(() => [
                    ss({
                        mainAxis: n.sideOffset + p.value,
                        alignmentAxis: n.alignOffset,
                    }),
                    n.prioritizePosition &&
                        n.avoidCollisions &&
                        ls({ ...v.value, ...y.value }),
                    n.avoidCollisions &&
                        cs({
                            mainAxis: !0,
                            crossAxis: !!n.prioritizePosition,
                            limiter: n.sticky === `partial` ? ps() : void 0,
                            ...v.value,
                        }),
                    !n.prioritizePosition &&
                        n.avoidCollisions &&
                        ls({ ...v.value, ...y.value }),
                    us({
                        ...v.value,
                        apply: ({
                            elements: e,
                            rects: t,
                            availableWidth: n,
                            availableHeight: r,
                        }) => {
                            let { width: i, height: a } = t.reference,
                                o = e.floating.style;
                            (o.setProperty(
                                `--reka-popper-available-width`,
                                `${n}px`,
                            ),
                                o.setProperty(
                                    `--reka-popper-available-height`,
                                    `${r}px`,
                                ),
                                o.setProperty(
                                    `--reka-popper-anchor-width`,
                                    `${i}px`,
                                ),
                                o.setProperty(
                                    `--reka-popper-anchor-height`,
                                    `${a}px`,
                                ));
                        },
                    }),
                    d.value &&
                        vs({ element: d.value, padding: n.arrowPadding }),
                    ha({
                        arrowWidth: f.value,
                        arrowHeight: p.value,
                        dir: c.value,
                    }),
                    n.hideWhenDetached &&
                        ds({ strategy: `referenceHidden`, ...v.value }),
                ]),
                {
                    floatingStyles: x,
                    placement: S,
                    isPositioned: C,
                    middlewareData: w,
                    update: T,
                } = xs(
                    A(() => n.reference ?? i.anchor.value),
                    l,
                    {
                        strategy: n.positionStrategy,
                        placement: m,
                        whileElementsMounted: (...e) =>
                            os(...e, {
                                layoutShift: !n.disableUpdateOnLayoutShift,
                                animationFrame:
                                    n.updatePositionStrategy === `always`,
                            }),
                        middleware: b,
                    },
                ),
                E = A(() => ga(S.value)[0]),
                D = A(() => ga(S.value)[1]);
            Qe(() => {
                C.value && r(`placed`);
            });
            let ee = A(() => {
                    let e = w.value.arrow?.centerOffset !== 0;
                    return n.hideShiftedArrow && e;
                }),
                te = k(``);
            return (
                G(() => {
                    s.value &&
                        (te.value = window.getComputedStyle(s.value).zIndex);
                }),
                Ts({
                    placedSide: E,
                    onArrowChange: (e) => (d.value = e),
                    arrowX: A(() => w.value.arrow?.x ?? 0),
                    arrowY: A(() => w.value.arrow?.y ?? 0),
                    shouldHideArrow: ee,
                }),
                (e, t) => (
                    j(),
                    M(
                        `div`,
                        {
                            ref_key: `floatingRef`,
                            ref: l,
                            'data-reka-popper-content-wrapper': ``,
                            dir: L(c),
                            style: At({
                                ...L(x),
                                transform: L(C)
                                    ? L(x).transform
                                    : `translate(0, -200%)`,
                                minWidth: `max-content`,
                                zIndex: te.value,
                                '--reka-popper-transform-origin': [
                                    L(w).transformOrigin?.x,
                                    L(w).transformOrigin?.y,
                                ].join(` `),
                                ...(L(w).hide?.referenceHidden && {
                                    visibility: `hidden`,
                                    pointerEvents: `none`,
                                }),
                            }),
                        },
                        [
                            n.memoDependencies
                                ? g(
                                      [
                                          n.asChild,
                                          n.as,
                                          E.value,
                                          D.value,
                                          L(C),
                                          ...Object.values(e.$attrs),
                                          ...n.memoDependencies,
                                      ],
                                      () => (
                                          j(),
                                          O(
                                              L(Z),
                                              a(
                                                  { key: 0, ref: L(o) },
                                                  e.$attrs,
                                                  {
                                                      'as-child': n.asChild,
                                                      as: n.as,
                                                      'data-side': E.value,
                                                      'data-align': D.value,
                                                      style: {
                                                          animation: L(C)
                                                              ? void 0
                                                              : `none`,
                                                      },
                                                  },
                                              ),
                                              {
                                                  default: u(() => [
                                                      P(e.$slots, `default`),
                                                  ]),
                                                  _: 3,
                                              },
                                              16,
                                              [
                                                  `as-child`,
                                                  `as`,
                                                  `data-side`,
                                                  `data-align`,
                                                  `style`,
                                              ],
                                          )
                                      ),
                                      t,
                                      0,
                                  )
                                : (j(),
                                  O(
                                      L(Z),
                                      a({ key: 1, ref: L(o) }, e.$attrs, {
                                          'as-child': n.asChild,
                                          as: n.as,
                                          'data-side': E.value,
                                          'data-align': D.value,
                                          dir: L(c),
                                          style: {
                                              animation: L(C) ? void 0 : `none`,
                                          },
                                      }),
                                      {
                                          default: u(() => [
                                              P(e.$slots, `default`),
                                          ]),
                                          _: 3,
                                      },
                                      16,
                                      [
                                          `as-child`,
                                          `as`,
                                          `data-side`,
                                          `data-align`,
                                          `dir`,
                                          `style`,
                                      ],
                                  )),
                        ],
                        12,
                        Ss,
                    )
                )
            );
        },
    }),
    Ds = { top: `bottom`, right: `left`, bottom: `top`, left: `right` },
    Os = F({
        inheritAttrs: !1,
        __name: `PopperArrow`,
        props: {
            width: { type: Number, required: !1 },
            height: { type: Number, required: !1 },
            rounded: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `svg` },
        },
        setup(e) {
            let { forwardRef: t } = X(),
                n = ws(),
                r = A(() => Ds[n.placedSide.value]);
            return (e, i) => (
                j(),
                M(
                    `span`,
                    {
                        ref: (e) => {
                            L(n).onArrowChange(e ?? void 0);
                        },
                        style: At({
                            position: `absolute`,
                            left: L(n).arrowX?.value
                                ? `${L(n).arrowX?.value}px`
                                : void 0,
                            top: L(n).arrowY?.value
                                ? `${L(n).arrowY?.value}px`
                                : void 0,
                            [r.value]: 0,
                            transformOrigin: {
                                top: ``,
                                right: `0 0`,
                                bottom: `center 0`,
                                left: `100% 0`,
                            }[L(n).placedSide.value],
                            transform: {
                                top: `translateY(100%)`,
                                right: `translateY(50%) rotate(90deg) translateX(-50%)`,
                                bottom: `rotate(180deg)`,
                                left: `translateY(50%) rotate(-90deg) translateX(50%)`,
                            }[L(n).placedSide.value],
                            visibility: L(n).shouldHideArrow.value
                                ? `hidden`
                                : void 0,
                        }),
                    },
                    [
                        V(
                            pa,
                            a(e.$attrs, {
                                ref: L(t),
                                style: { display: `block` },
                                as: e.as,
                                'as-child': e.asChild,
                                rounded: e.rounded,
                                width: e.width,
                                height: e.height,
                            }),
                            {
                                default: u(() => [P(e.$slots, `default`)]),
                                _: 3,
                            },
                            16,
                            [`as`, `as-child`, `rounded`, `width`, `height`],
                        ),
                    ],
                    4,
                )
            );
        },
    }),
    [ks, As] = Vn(`AvatarRoot`),
    js = F({
        __name: `AvatarRoot`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            return (
                X(),
                As({ imageLoadingStatus: k(`idle`) }),
                (e, t) => (
                    j(),
                    O(
                        L(Z),
                        { 'as-child': e.asChild, as: e.as },
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        8,
                        [`as-child`, `as`],
                    )
                )
            );
        },
    }),
    Ms = F({
        __name: `AvatarFallback`,
        props: {
            delayMs: { type: Number, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            let t = e,
                n = ks();
            X();
            let r = k(t.delayMs === void 0);
            return (
                G((e) => {
                    if (t.delayMs && Y) {
                        let n = window.setTimeout(() => {
                            r.value = !0;
                        }, t.delayMs);
                        e(() => {
                            window.clearTimeout(n);
                        });
                    }
                }),
                (e, t) =>
                    r.value && L(n).imageLoadingStatus.value !== `loaded`
                        ? (j(),
                          O(
                              L(Z),
                              { key: 0, 'as-child': e.asChild, as: e.as },
                              {
                                  default: u(() => [P(e.$slots, `default`)]),
                                  _: 3,
                              },
                              8,
                              [`as-child`, `as`],
                          ))
                        : N(`v-if`, !0)
            );
        },
    });
function Ns(e, t) {
    return e
        ? t
            ? (e.src !== t && (e.src = t),
              e.complete && e.naturalWidth > 0 ? `loaded` : `loading`)
            : `error`
        : `idle`;
}
function Ps(e, { referrerPolicy: t, crossOrigin: n } = {}) {
    let r = k(!1),
        i = k(null),
        a = A(() =>
            r.value
                ? (!i.value && Y && (i.value = new window.Image()), i.value)
                : null,
        ),
        o = k(Ns(a.value, e.value)),
        s = (e) => () => {
            r.value && (o.value = e);
        };
    return (
        Te(() => {
            ((r.value = !0),
                G((r) => {
                    let i = a.value;
                    if (!i) return;
                    o.value = Ns(i, e.value);
                    let c = s(`loaded`),
                        l = s(`error`);
                    (i.addEventListener(`load`, c),
                        i.addEventListener(`error`, l),
                        t?.value && (i.referrerPolicy = t.value),
                        typeof n?.value == `string` &&
                            (i.crossOrigin = n.value),
                        r(() => {
                            (i.removeEventListener(`load`, c),
                                i.removeEventListener(`error`, l));
                        }));
                }));
        }),
        E(() => {
            r.value = !1;
        }),
        o
    );
}
var Fs = F({
        __name: `AvatarImage`,
        props: {
            src: { type: String, required: !0 },
            referrerPolicy: { type: null, required: !1 },
            crossOrigin: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `img` },
        },
        emits: [`loadingStatusChange`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { src: i, referrerPolicy: a, crossOrigin: o } = $t(n);
            X();
            let s = ks(),
                c = Ps(i, { referrerPolicy: a, crossOrigin: o });
            return (
                W(
                    c,
                    (e) => {
                        (r(`loadingStatusChange`, e),
                            e !== `idle` && (s.imageLoadingStatus.value = e));
                    },
                    { immediate: !0 },
                ),
                (e, t) =>
                    Ae(
                        (j(),
                        O(
                            L(Z),
                            {
                                role: `img`,
                                'as-child': e.asChild,
                                as: e.as,
                                src: L(i),
                                referrerpolicy: L(a),
                                crossorigin: L(o),
                            },
                            {
                                default: u(() => [P(e.$slots, `default`)]),
                                _: 3,
                            },
                            8,
                            [
                                `as-child`,
                                `as`,
                                `src`,
                                `referrerpolicy`,
                                `crossorigin`,
                            ],
                        )),
                        [[me, L(c) === `loaded`]],
                    )
            );
        },
    }),
    [Is, Ls] = Vn(`RovingFocusGroup`),
    Rs = F({
        __name: `RovingFocusGroup`,
        props: {
            orientation: { type: String, required: !1, default: void 0 },
            dir: { type: String, required: !1 },
            loop: { type: Boolean, required: !1, default: !1 },
            currentTabStopId: { type: [String, null], required: !1 },
            defaultCurrentTabStopId: { type: String, required: !1 },
            preventScrollOnEntryFocus: {
                type: Boolean,
                required: !1,
                default: !1,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`entryFocus`, `update:currentTabStopId`],
        setup(e, { expose: t, emit: n }) {
            let r = e,
                i = n,
                { loop: a, orientation: o, dir: s } = $t(r),
                c = Or(s),
                l = fr(r, `currentTabStopId`, i, {
                    defaultValue: r.defaultCurrentTabStopId,
                    passive: r.currentTabStopId === void 0,
                }),
                d = k(!1),
                f = k(!1),
                p = k(0),
                { getItems: m, CollectionSlot: h } = na({ isProvider: !0 });
            function g(e) {
                let t = !f.value;
                if (
                    e.currentTarget &&
                    e.target === e.currentTarget &&
                    t &&
                    !d.value
                ) {
                    let t = new CustomEvent(ia, aa);
                    if (
                        (e.currentTarget.dispatchEvent(t),
                        i(`entryFocus`, t),
                        !t.defaultPrevented)
                    ) {
                        let e = m()
                            .map((e) => e.ref)
                            .filter((e) => e.dataset.disabled !== ``);
                        oa(
                            [
                                e.find(
                                    (e) => e.getAttribute(`data-active`) === ``,
                                ),
                                e.find(
                                    (e) =>
                                        e.getAttribute(`data-highlighted`) ===
                                        ``,
                                ),
                                e.find((e) => e.id === l.value),
                                ...e,
                            ].filter(Boolean),
                            r.preventScrollOnEntryFocus,
                        );
                    }
                }
                f.value = !1;
            }
            function _() {
                setTimeout(() => {
                    f.value = !1;
                }, 1);
            }
            return (
                t({ getItems: m }),
                Ls({
                    loop: a,
                    dir: c,
                    orientation: o,
                    currentTabStopId: l,
                    onItemFocus: (e) => {
                        l.value = e;
                    },
                    onItemShiftTab: () => {
                        d.value = !0;
                    },
                    onFocusableItemAdd: () => {
                        p.value++;
                    },
                    onFocusableItemRemove: () => {
                        p.value--;
                    },
                }),
                (e, t) => (
                    j(),
                    O(L(h), null, {
                        default: u(() => [
                            V(
                                L(Z),
                                {
                                    tabindex: d.value || p.value === 0 ? -1 : 0,
                                    'data-orientation': L(o),
                                    as: e.as,
                                    'as-child': e.asChild,
                                    dir: L(c),
                                    style: { outline: `none` },
                                    onMousedown: (t[0] ||= (e) =>
                                        (f.value = !0)),
                                    onMouseup: _,
                                    onFocus: g,
                                    onBlur: (t[1] ||= (e) => (d.value = !1)),
                                },
                                {
                                    default: u(() => [P(e.$slots, `default`)]),
                                    _: 3,
                                },
                                8,
                                [
                                    `tabindex`,
                                    `data-orientation`,
                                    `as`,
                                    `as-child`,
                                    `dir`,
                                ],
                            ),
                        ]),
                        _: 3,
                    })
                )
            );
        },
    }),
    zs = F({
        __name: `MenuAnchor`,
        props: {
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(ua),
                    I(yt(t)),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    });
function Bs() {
    let e = k(!1);
    return (
        Te(() => {
            (sr(
                `keydown`,
                () => {
                    e.value = !0;
                },
                { capture: !0, passive: !0 },
            ),
                sr(
                    [`pointerdown`, `pointermove`],
                    () => {
                        e.value = !1;
                    },
                    { capture: !0, passive: !0 },
                ));
        }),
        e
    );
}
var Vs = er(Bs),
    [Hs, Us] = Vn([`MenuRoot`, `MenuSub`], `MenuContext`),
    [Ws, Gs] = Vn(`MenuRoot`),
    Ks = F({
        __name: `MenuRoot`,
        props: {
            open: { type: Boolean, required: !1, default: !1 },
            dir: { type: String, required: !1 },
            modal: { type: Boolean, required: !1, default: !0 },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { modal: i, dir: a } = $t(n),
                o = Or(a),
                s = fr(n, `open`, r),
                c = k(),
                l = Vs();
            return (
                Us({
                    open: s,
                    onOpenChange: (e) => {
                        s.value = e;
                    },
                    content: c,
                    onContentChange: (e) => {
                        c.value = e;
                    },
                }),
                Gs({
                    onClose: () => {
                        s.value = !1;
                    },
                    isUsingKeyboardRef: l,
                    dir: o,
                    modal: i,
                }),
                (e, t) => (
                    j(),
                    O(L(la), null, {
                        default: u(() => [P(e.$slots, `default`)]),
                        _: 3,
                    })
                )
            );
        },
    }),
    [qs, Js] = Vn(`MenuContent`),
    Ys = F({
        __name: `MenuContentImpl`,
        props: ge(
            {
                loop: { type: Boolean, required: !1 },
                disableOutsidePointerEvents: { type: Boolean, required: !1 },
                disableOutsideScroll: { type: Boolean, required: !1 },
                trapFocus: { type: Boolean, required: !1 },
                memoDependencies: { type: Array, required: !1 },
                side: { type: null, required: !1 },
                sideOffset: { type: Number, required: !1 },
                sideFlip: { type: Boolean, required: !1 },
                align: { type: null, required: !1 },
                alignOffset: { type: Number, required: !1 },
                alignFlip: { type: Boolean, required: !1 },
                avoidCollisions: { type: Boolean, required: !1 },
                collisionBoundary: { type: null, required: !1 },
                collisionPadding: { type: [Number, Object], required: !1 },
                arrowPadding: { type: Number, required: !1 },
                hideShiftedArrow: { type: Boolean, required: !1 },
                sticky: { type: String, required: !1 },
                hideWhenDetached: { type: Boolean, required: !1 },
                positionStrategy: { type: String, required: !1 },
                updatePositionStrategy: { type: String, required: !1 },
                disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
                prioritizePosition: { type: Boolean, required: !1 },
                reference: { type: null, required: !1 },
                asChild: { type: Boolean, required: !1 },
                as: { type: null, required: !1 },
            },
            { ...Cs },
        ),
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `entryFocus`,
            `openAutoFocus`,
            `closeAutoFocus`,
            `dismiss`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = Hs(),
                a = Ws(),
                {
                    trapFocus: o,
                    disableOutsidePointerEvents: s,
                    loop: c,
                } = $t(n);
            (jr(), Tr(s.value));
            let l = k(``),
                d = k(0),
                f = k(0),
                p = k(null),
                m = k(`right`),
                h = k(0),
                g = k(null),
                _ = k(),
                { forwardRef: v, currentElement: y } = X(),
                { handleTypeaheadSearch: b } = ni(),
                x = k();
            function S(e) {
                let t = hr(e, x.value || J(), y.value, {
                    loop: c.value,
                    arrowKeyOptions: `vertical`,
                    dir: a?.dir.value,
                    focus: !1,
                    attributeName: `[data-reka-collection-item]:not([data-disabled])`,
                });
                t && ((x.value = t), t.scrollIntoView({ block: `nearest` }));
            }
            function C() {
                x.value && x.value.click();
            }
            let w = k(),
                T = k();
            (W(x, (e) => {
                if (T.value && (e === void 0 || e !== T.value.trigger.value)) {
                    if (e === void 0) return;
                    (T.value.onOpenChange(!1), (T.value = void 0));
                }
            }),
                W(y, (e) => {
                    i.onContentChange(e);
                }),
                E(() => {
                    window.clearTimeout(d.value);
                }));
            function D(e) {
                return m.value === p.value?.side && Ui(e, p.value?.area);
            }
            async function ee(e) {
                (r(`openAutoFocus`, e),
                    !e.defaultPrevented &&
                        (e.preventDefault(),
                        y.value?.focus({ preventScroll: !0 })));
            }
            function te(e) {
                if (e.defaultPrevented) return;
                let t = e.target,
                    n =
                        t.closest(`[data-reka-menu-content]`) ===
                        e.currentTarget,
                    r = [`input`, `textarea`].includes(t.tagName.toLowerCase()),
                    i = e.ctrlKey || e.altKey || e.metaKey,
                    o = e.key.length === 1,
                    s = hr(e, J(), y.value, {
                        loop: c.value,
                        arrowKeyOptions: `vertical`,
                        dir: a?.dir.value,
                        focus: !0,
                        attributeName: `[data-reka-collection-item]:not([data-disabled])`,
                    });
                if (s) return s?.focus();
                if (e.code === `Space`) return;
                let l = _.value?.getItems() ?? [];
                if (
                    (n &&
                        (e.key === `Tab` && a.modal.value && e.preventDefault(),
                        !i && o && !r && b(e.key, l)),
                    e.target !== y.value || !zi.includes(e.key))
                )
                    return;
                e.preventDefault();
                let u = [...l.map((e) => e.ref)];
                (Ri.includes(e.key) && u.reverse(), Vi(u));
            }
            function ne(e) {
                e?.currentTarget?.contains?.(e.target) ||
                    (window.clearTimeout(d.value), (l.value = ``));
            }
            function A(e) {
                if (!Wi(e)) return;
                let t = e.target,
                    n = h.value !== e.clientX;
                if (e?.currentTarget?.contains(t) && n) {
                    let t = e.clientX > h.value ? `right` : `left`;
                    ((m.value = t), (h.value = e.clientX));
                }
            }
            function re(e) {
                Wi(e) && w.value && w.value.focus();
            }
            return (
                Js({
                    onItemEnter: (e) => !!D(e),
                    onItemLeave: (e) =>
                        D(e)
                            ? !0
                            : ([`INPUT`, `TEXTAREA`].includes(
                                  J()?.tagName || ``,
                              ) || y.value?.focus(),
                              (g.value = null),
                              !1),
                    onTriggerLeave: (e) => !!D(e),
                    searchRef: l,
                    highlightedElement: x,
                    onKeydownNavigation: S,
                    onKeydownEnter: C,
                    filterElement: w,
                    onFilterElementChange: (e) => {
                        w.value = e;
                    },
                    activeSubmenuContext: T,
                    pointerGraceTimerRef: f,
                    onPointerGraceIntentChange: (e) => {
                        p.value = e;
                    },
                }),
                (e, t) => (
                    j(),
                    O(
                        L(Pi),
                        {
                            'as-child': ``,
                            trapped: L(o),
                            onMountAutoFocus: ee,
                            onUnmountAutoFocus: (t[7] ||= (e) =>
                                r(`closeAutoFocus`, e)),
                        },
                        {
                            default: u(() => [
                                V(
                                    L(bi),
                                    {
                                        'as-child': ``,
                                        'disable-outside-pointer-events': L(s),
                                        onEscapeKeyDown: (t[2] ||= (e) =>
                                            r(`escapeKeyDown`, e)),
                                        onPointerDownOutside: (t[3] ||= (e) =>
                                            r(`pointerDownOutside`, e)),
                                        onFocusOutside: (t[4] ||= (e) =>
                                            r(`focusOutside`, e)),
                                        onInteractOutside: (t[5] ||= (e) =>
                                            r(`interactOutside`, e)),
                                        onDismiss: (t[6] ||= (e) =>
                                            r(`dismiss`)),
                                    },
                                    {
                                        default: u(() => [
                                            V(
                                                L(Rs),
                                                {
                                                    ref_key: `rovingFocusGroupRef`,
                                                    ref: _,
                                                    'current-tab-stop-id':
                                                        g.value,
                                                    'onUpdate:currentTabStopId':
                                                        (t[0] ||= (e) =>
                                                            (g.value = e)),
                                                    'as-child': ``,
                                                    orientation: `vertical`,
                                                    dir: L(a).dir.value,
                                                    loop: L(c),
                                                    onEntryFocus: (t[1] ||= (
                                                        e,
                                                    ) => {
                                                        (r(`entryFocus`, e),
                                                            L(a)
                                                                .isUsingKeyboardRef
                                                                .value ||
                                                                e.preventDefault());
                                                    }),
                                                },
                                                {
                                                    default: u(() => [
                                                        V(
                                                            L(Es),
                                                            {
                                                                ref: L(v),
                                                                role: `menu`,
                                                                as: e.as,
                                                                'as-child':
                                                                    e.asChild,
                                                                'aria-orientation': `vertical`,
                                                                'data-reka-menu-content': ``,
                                                                'data-state': L(
                                                                    Bi,
                                                                )(
                                                                    L(i).open
                                                                        .value,
                                                                ),
                                                                dir: L(a).dir
                                                                    .value,
                                                                side: e.side,
                                                                'side-offset':
                                                                    e.sideOffset,
                                                                align: e.align,
                                                                'align-offset':
                                                                    e.alignOffset,
                                                                'avoid-collisions':
                                                                    e.avoidCollisions,
                                                                'collision-boundary':
                                                                    e.collisionBoundary,
                                                                'collision-padding':
                                                                    e.collisionPadding,
                                                                'arrow-padding':
                                                                    e.arrowPadding,
                                                                'prioritize-position':
                                                                    e.prioritizePosition,
                                                                'position-strategy':
                                                                    e.positionStrategy,
                                                                'update-position-strategy':
                                                                    e.updatePositionStrategy,
                                                                sticky: e.sticky,
                                                                'hide-when-detached':
                                                                    e.hideWhenDetached,
                                                                reference:
                                                                    e.reference,
                                                                onKeydown: te,
                                                                onBlur: ne,
                                                                onPointermove:
                                                                    A,
                                                                onPointerenter:
                                                                    re,
                                                            },
                                                            {
                                                                default: u(
                                                                    () => [
                                                                        P(
                                                                            e.$slots,
                                                                            `default`,
                                                                        ),
                                                                    ],
                                                                ),
                                                                _: 3,
                                                            },
                                                            8,
                                                            [
                                                                `as`,
                                                                `as-child`,
                                                                `data-state`,
                                                                `dir`,
                                                                `side`,
                                                                `side-offset`,
                                                                `align`,
                                                                `align-offset`,
                                                                `avoid-collisions`,
                                                                `collision-boundary`,
                                                                `collision-padding`,
                                                                `arrow-padding`,
                                                                `prioritize-position`,
                                                                `position-strategy`,
                                                                `update-position-strategy`,
                                                                `sticky`,
                                                                `hide-when-detached`,
                                                                `reference`,
                                                            ],
                                                        ),
                                                    ]),
                                                    _: 3,
                                                },
                                                8,
                                                [
                                                    `current-tab-stop-id`,
                                                    `dir`,
                                                    `loop`,
                                                ],
                                            ),
                                        ]),
                                        _: 3,
                                    },
                                    8,
                                    [`disable-outside-pointer-events`],
                                ),
                            ]),
                            _: 3,
                        },
                        8,
                        [`trapped`],
                    )
                )
            );
        },
    }),
    Xs = F({
        inheritAttrs: !1,
        __name: `MenuItemImpl`,
        props: {
            disabled: { type: Boolean, required: !1 },
            textValue: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e,
                n = qs(),
                { forwardRef: r, currentElement: i } = X(),
                { CollectionItem: o } = na(),
                s = k(!1),
                c = A(
                    () =>
                        s.value ||
                        (i.value != null &&
                            n.highlightedElement.value === i.value),
                );
            async function l(e) {
                if (!(e.defaultPrevented || !Wi(e))) {
                    if (t.disabled) n.onItemLeave(e);
                    else if (!n.onItemEnter(e)) {
                        let t = e.currentTarget;
                        ((n.highlightedElement.value = t),
                            [`INPUT`, `TEXTAREA`].includes(
                                J()?.tagName || ``,
                            ) || t.focus({ preventScroll: !0 }));
                    }
                }
            }
            async function d(e) {
                (await R(),
                    !e.defaultPrevented &&
                        Wi(e) &&
                        n.highlightedElement.value === i.value &&
                        !n.onItemLeave(e) &&
                        n.highlightedElement.value === i.value &&
                        (n.highlightedElement.value = void 0));
            }
            return (e, t) => (
                j(),
                O(
                    L(o),
                    { value: { textValue: e.textValue } },
                    {
                        default: u(() => [
                            V(
                                L(Z),
                                a(
                                    {
                                        ref: L(r),
                                        role: `menuitem`,
                                        tabindex: `-1`,
                                    },
                                    e.$attrs,
                                    {
                                        as: e.as,
                                        'as-child': e.asChild,
                                        'aria-disabled': e.disabled || void 0,
                                        'data-disabled': e.disabled
                                            ? ``
                                            : void 0,
                                        'data-highlighted': c.value
                                            ? ``
                                            : void 0,
                                        onPointermove: l,
                                        onPointerleave: d,
                                        onFocus: (t[0] ||= async (t) => {
                                            (await R(),
                                                !(
                                                    t.defaultPrevented ||
                                                    e.disabled
                                                ) &&
                                                    ((s.value = !0),
                                                    (L(
                                                        n,
                                                    ).highlightedElement.value =
                                                        t.currentTarget)));
                                        }),
                                        onBlur: (t[1] ||= async (e) => {
                                            (await R(),
                                                !e.defaultPrevented &&
                                                    (s.value = !1));
                                        }),
                                    },
                                ),
                                {
                                    default: u(() => [P(e.$slots, `default`)]),
                                    _: 3,
                                },
                                16,
                                [
                                    `as`,
                                    `as-child`,
                                    `aria-disabled`,
                                    `data-disabled`,
                                    `data-highlighted`,
                                ],
                            ),
                        ]),
                        _: 3,
                    },
                    8,
                    [`value`],
                )
            );
        },
    }),
    Zs = F({
        __name: `MenuItem`,
        props: {
            disabled: { type: Boolean, required: !1 },
            textValue: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`select`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { forwardRef: i, currentElement: o } = X(),
                s = Ws(),
                c = qs(),
                l = k(!1);
            async function d() {
                let e = o.value;
                if (!n.disabled && e) {
                    let e = new CustomEvent(Fi, {
                        bubbles: !0,
                        cancelable: !0,
                    });
                    (r(`select`, e),
                        await R(),
                        e.defaultPrevented ? (l.value = !1) : s.onClose());
                }
            }
            return (e, t) => (
                j(),
                O(
                    Xs,
                    a(n, {
                        ref: L(i),
                        onClick: d,
                        onPointerdown: (t[0] ||= () => {
                            l.value = !0;
                        }),
                        onPointerup: (t[1] ||= async (e) => {
                            (await R(),
                                !e.defaultPrevented &&
                                    (l.value || e.currentTarget?.click()));
                        }),
                        onKeydown: (t[2] ||= async (t) => {
                            let n = L(c).searchRef.value !== ``;
                            e.disabled ||
                                (n && t.key === ` `) ||
                                (L(Ii).includes(t.key) &&
                                    (t.currentTarget?.click(),
                                    t.preventDefault()));
                        }),
                    }),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Qs = F({
        __name: `MenuRootContentModal`,
        props: {
            loop: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `entryFocus`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                i = t,
                o = Pr(n, i),
                s = Hs(),
                { forwardRef: c, currentElement: l } = X();
            return (
                Zr(l),
                (e, t) => (
                    j(),
                    O(
                        Ys,
                        a(L(o), {
                            ref: L(c),
                            'trap-focus': L(s).open.value,
                            'disable-outside-pointer-events': L(s).open.value,
                            'disable-outside-scroll': !0,
                            onDismiss: (t[0] ||= (e) => L(s).onOpenChange(!1)),
                            onFocusOutside: (t[1] ||= r(
                                (e) => i(`focusOutside`, e),
                                [`prevent`],
                            )),
                        }),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                        [`trap-focus`, `disable-outside-pointer-events`],
                    )
                )
            );
        },
    }),
    $s = F({
        __name: `MenuRootContentNonModal`,
        props: {
            loop: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `entryFocus`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = Pr(e, t),
                r = Hs();
            return (e, t) => (
                j(),
                O(
                    Ys,
                    a(L(n), {
                        'trap-focus': !1,
                        'disable-outside-pointer-events': !1,
                        'disable-outside-scroll': !1,
                        onDismiss: (t[0] ||= (e) => L(r).onOpenChange(!1)),
                    }),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    ec = F({
        __name: `MenuContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            loop: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `entryFocus`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = Pr(e, t),
                r = Hs(),
                i = Ws();
            return (e, t) => (
                j(),
                O(
                    L(si),
                    { present: e.forceMount || L(r).open.value },
                    {
                        default: u(() => [
                            L(i).modal.value
                                ? (j(),
                                  O(
                                      Qs,
                                      I(
                                          a(
                                              { key: 0 },
                                              { ...e.$attrs, ...L(n) },
                                          ),
                                      ),
                                      {
                                          default: u(() => [
                                              P(e.$slots, `default`),
                                          ]),
                                          _: 3,
                                      },
                                      16,
                                  ))
                                : (j(),
                                  O(
                                      $s,
                                      I(
                                          a(
                                              { key: 1 },
                                              { ...e.$attrs, ...L(n) },
                                          ),
                                      ),
                                      {
                                          default: u(() => [
                                              P(e.$slots, `default`),
                                          ]),
                                          _: 3,
                                      },
                                      16,
                                  )),
                        ]),
                        _: 3,
                    },
                    8,
                    [`present`],
                )
            );
        },
    }),
    [tc, nc] = Vn(`MenuGroup`),
    rc = F({
        __name: `MenuGroup`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e,
                n = $r(void 0, `reka-menu-group`);
            return (
                nc({ id: n }),
                (e, r) => (
                    j(),
                    O(
                        L(Z),
                        a({ role: `group` }, t, { 'aria-labelledby': L(n) }),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                        [`aria-labelledby`],
                    )
                )
            );
        },
    }),
    ic = F({
        __name: `MenuLabel`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `div` },
        },
        setup(e) {
            let t = e,
                n = tc({ id: `` });
            return (e, r) => (
                j(),
                O(
                    L(Z),
                    a(t, { id: L(n).id || void 0 }),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                    [`id`],
                )
            );
        },
    }),
    ac = F({
        __name: `MenuPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(Qi),
                    I(yt(t)),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    oc = F({
        __name: `MenuSeparator`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(Z),
                    a(t, {
                        role: `separator`,
                        'aria-orientation': `horizontal`,
                    }),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    [sc, cc] = Vn(`DropdownMenuRoot`),
    lc = F({
        __name: `DropdownMenuRoot`,
        props: {
            defaultOpen: { type: Boolean, required: !1 },
            open: { type: Boolean, required: !1, default: void 0 },
            dir: { type: String, required: !1 },
            modal: { type: Boolean, required: !1, default: !0 },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = t;
            X();
            let i = fr(n, `open`, r, {
                    defaultValue: n.defaultOpen,
                    passive: n.open === void 0,
                }),
                a = k(),
                { modal: o, dir: c } = $t(n),
                l = Or(c);
            return (
                cc({
                    open: i,
                    onOpenChange: (e) => {
                        i.value = e;
                    },
                    onOpenToggle: () => {
                        i.value = !i.value;
                    },
                    triggerId: ``,
                    triggerElement: a,
                    contentId: ``,
                    modal: o,
                    dir: l,
                }),
                (e, t) => (
                    j(),
                    O(
                        L(Ks),
                        {
                            open: L(i),
                            'onUpdate:open': (t[0] ||= (e) =>
                                s(i) ? (i.value = e) : null),
                            dir: L(l),
                            modal: L(o),
                        },
                        {
                            default: u(() => [
                                P(e.$slots, `default`, { open: L(i) }),
                            ]),
                            _: 3,
                        },
                        8,
                        [`open`, `dir`, `modal`],
                    )
                )
            );
        },
    }),
    uc = F({
        __name: `DropdownMenuContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            loop: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = Pr(e, t);
            X();
            let r = sc(),
                i = k(!1);
            function o(e) {
                e.defaultPrevented ||
                    (i.value ||
                        setTimeout(() => {
                            r.triggerElement.value?.focus();
                        }, 0),
                    (i.value = !1),
                    e.preventDefault());
            }
            return (
                (r.contentId ||= $r(void 0, `reka-dropdown-menu-content`)),
                (e, t) => (
                    j(),
                    O(
                        L(ec),
                        a(L(n), {
                            id: L(r).contentId,
                            'aria-labelledby': L(r)?.triggerId,
                            style: {
                                '--reka-dropdown-menu-content-transform-origin': `var(--reka-popper-transform-origin)`,
                                '--reka-dropdown-menu-content-available-width': `var(--reka-popper-available-width)`,
                                '--reka-dropdown-menu-content-available-height': `var(--reka-popper-available-height)`,
                                '--reka-dropdown-menu-trigger-width': `var(--reka-popper-anchor-width)`,
                                '--reka-dropdown-menu-trigger-height': `var(--reka-popper-anchor-height)`,
                            },
                            onCloseAutoFocus: o,
                            onInteractOutside: (t[0] ||= (e) => {
                                if (e.defaultPrevented) return;
                                let t = e.detail.originalEvent,
                                    n = t.button === 0 && t.ctrlKey === !0,
                                    a = t.button === 2 || n;
                                ((!L(r).modal.value || a) && (i.value = !0),
                                    L(r).triggerElement.value?.contains(
                                        e.target,
                                    ) && e.preventDefault());
                            }),
                        }),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                        [`id`, `aria-labelledby`],
                    )
                )
            );
        },
    }),
    dc = F({
        __name: `DropdownMenuGroup`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (
                X(),
                (e, n) => (
                    j(),
                    O(
                        L(rc),
                        I(yt(t)),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    fc = F({
        __name: `DropdownMenuItem`,
        props: {
            disabled: { type: Boolean, required: !1 },
            textValue: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`select`],
        setup(e, { emit: t }) {
            let n = e,
                r = kr(t);
            return (
                X(),
                (e, t) => (
                    j(),
                    O(
                        L(Zs),
                        I(yt({ ...n, ...L(r) })),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    pc = F({
        __name: `DropdownMenuLabel`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (
                X(),
                (e, n) => (
                    j(),
                    O(
                        L(ic),
                        I(yt(t)),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    mc = F({
        __name: `DropdownMenuPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(ac),
                    I(yt(t)),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    hc = F({
        __name: `DropdownMenuSeparator`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            return (
                X(),
                (e, n) => (
                    j(),
                    O(
                        L(oc),
                        I(yt(t)),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    gc = F({
        __name: `DropdownMenuTrigger`,
        props: {
            disabled: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e,
                n = sc(),
                { forwardRef: r, currentElement: i } = X();
            return (
                Te(() => {
                    n.triggerElement = i;
                }),
                (n.triggerId ||= $r(void 0, `reka-dropdown-menu-trigger`)),
                (e, i) => (
                    j(),
                    O(
                        L(zs),
                        { 'as-child': `` },
                        {
                            default: u(() => [
                                V(
                                    L(Z),
                                    {
                                        id: L(n).triggerId,
                                        ref: L(r),
                                        type:
                                            e.as === `button`
                                                ? `button`
                                                : void 0,
                                        'as-child': t.asChild,
                                        as: e.as,
                                        'aria-haspopup': `menu`,
                                        'aria-expanded': L(n).open.value,
                                        'aria-controls': L(n).open.value
                                            ? L(n).contentId
                                            : void 0,
                                        'data-disabled': e.disabled
                                            ? ``
                                            : void 0,
                                        disabled: e.disabled,
                                        'data-state': L(n).open.value
                                            ? `open`
                                            : `closed`,
                                        onClick: (i[0] ||= async (t) => {
                                            !e.disabled &&
                                                t.button === 0 &&
                                                t.ctrlKey === !1 &&
                                                (L(n)?.onOpenToggle(),
                                                await R(),
                                                L(n).open.value &&
                                                    t.preventDefault());
                                        }),
                                        onKeydown: (i[1] ||= Tt(
                                            (t) => {
                                                e.disabled ||
                                                    ([`Enter`, ` `].includes(
                                                        t.key,
                                                    ) && L(n).onOpenToggle(),
                                                    t.key === `ArrowDown` &&
                                                        L(n).onOpenChange(!0),
                                                    [
                                                        `Enter`,
                                                        ` `,
                                                        `ArrowDown`,
                                                    ].includes(t.key) &&
                                                        t.preventDefault());
                                            },
                                            [`enter`, `space`, `arrow-down`],
                                        )),
                                    },
                                    {
                                        default: u(() => [
                                            P(e.$slots, `default`),
                                        ]),
                                        _: 3,
                                    },
                                    8,
                                    [
                                        `id`,
                                        `type`,
                                        `as-child`,
                                        `as`,
                                        `aria-expanded`,
                                        `aria-controls`,
                                        `data-disabled`,
                                        `disabled`,
                                        `data-state`,
                                    ],
                                ),
                            ]),
                            _: 3,
                        },
                    )
                )
            );
        },
    }),
    _c = F({
        __name: `TooltipArrow`,
        props: {
            width: { type: Number, required: !1, default: 10 },
            height: { type: Number, required: !1, default: 5 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `svg` },
        },
        setup(e) {
            let t = e;
            return (
                X(),
                (e, n) => (
                    j(),
                    O(
                        L(Os),
                        I(yt(t)),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    [vc, yc] = Vn(`TooltipProvider`),
    bc = F({
        inheritAttrs: !1,
        __name: `TooltipProvider`,
        props: {
            delayDuration: { type: Number, required: !1, default: 700 },
            skipDelayDuration: { type: Number, required: !1, default: 300 },
            disableHoverableContent: {
                type: Boolean,
                required: !1,
                default: !1,
            },
            disableClosingTrigger: { type: Boolean, required: !1 },
            disabled: { type: Boolean, required: !1 },
            ignoreNonKeyboardFocus: {
                type: Boolean,
                required: !1,
                default: !1,
            },
            content: { type: Object, required: !1 },
        },
        setup(e) {
            let {
                delayDuration: t,
                skipDelayDuration: n,
                disableHoverableContent: r,
                disableClosingTrigger: i,
                ignoreNonKeyboardFocus: a,
                disabled: o,
                content: s,
            } = $t(e);
            X();
            let c = k(!0),
                l = k(!1),
                { start: u, stop: d } = rr(
                    () => {
                        c.value = !0;
                    },
                    n,
                    { immediate: !1 },
                );
            return (
                yc({
                    isOpenDelayed: c,
                    delayDuration: t,
                    onOpen() {
                        (d(), (c.value = !1));
                    },
                    onClose() {
                        u();
                    },
                    isPointerInTransitRef: l,
                    disableHoverableContent: r,
                    disableClosingTrigger: i,
                    disabled: o,
                    ignoreNonKeyboardFocus: a,
                    content: s,
                }),
                (e, t) => P(e.$slots, `default`)
            );
        },
    }),
    xc = `tooltip.open`,
    [Sc, Cc] = Vn(`TooltipRoot`),
    wc = F({
        __name: `TooltipRoot`,
        props: {
            defaultOpen: { type: Boolean, required: !1, default: !1 },
            open: { type: Boolean, required: !1, default: void 0 },
            delayDuration: { type: Number, required: !1, default: void 0 },
            disableHoverableContent: {
                type: Boolean,
                required: !1,
                default: void 0,
            },
            disableClosingTrigger: {
                type: Boolean,
                required: !1,
                default: void 0,
            },
            disabled: { type: Boolean, required: !1, default: void 0 },
            ignoreNonKeyboardFocus: {
                type: Boolean,
                required: !1,
                default: void 0,
            },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = t;
            X();
            let i = vc(),
                a = A(
                    () =>
                        n.disableHoverableContent ??
                        i.disableHoverableContent.value,
                ),
                o = A(
                    () =>
                        n.disableClosingTrigger ??
                        i.disableClosingTrigger.value,
                ),
                s = A(() => n.disabled ?? i.disabled.value),
                c = A(() => n.delayDuration ?? i.delayDuration.value),
                l = A(
                    () =>
                        n.ignoreNonKeyboardFocus ??
                        i.ignoreNonKeyboardFocus.value,
                ),
                d = fr(n, `open`, r, {
                    defaultValue: n.defaultOpen,
                    passive: n.open === void 0,
                });
            W(d, (e) => {
                i.onClose &&
                    (e
                        ? (i.onOpen(),
                          document.dispatchEvent(new CustomEvent(xc)))
                        : i.onClose());
            });
            let f = k(!1),
                p = k(),
                m = A(() =>
                    d.value
                        ? f.value
                            ? `delayed-open`
                            : `instant-open`
                        : `closed`,
                ),
                { start: h, stop: g } = rr(
                    () => {
                        ((f.value = !0), (d.value = !0));
                    },
                    c,
                    { immediate: !1 },
                );
            function _() {
                (g(), (f.value = !1), (d.value = !0));
            }
            function v() {
                (g(), (d.value = !1));
            }
            function y() {
                h();
            }
            return (
                Cc({
                    contentId: ``,
                    open: d,
                    stateAttribute: m,
                    trigger: p,
                    onTriggerChange(e) {
                        p.value = e;
                    },
                    onTriggerEnter() {
                        i.isOpenDelayed.value ? y() : _();
                    },
                    onTriggerLeave() {
                        a.value ? v() : g();
                    },
                    onOpen: _,
                    onClose: v,
                    disableHoverableContent: a,
                    disableClosingTrigger: o,
                    disabled: s,
                    ignoreNonKeyboardFocus: l,
                }),
                (e, t) => (
                    j(),
                    O(L(la), null, {
                        default: u(() => [
                            P(e.$slots, `default`, { open: L(d) }),
                        ]),
                        _: 3,
                    })
                )
            );
        },
    }),
    Tc = F({
        __name: `TooltipContentImpl`,
        props: {
            ariaLabel: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1, default: void 0 },
            as: { type: null, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            avoidCollisions: { type: Boolean, required: !1, default: void 0 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1, default: void 0 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
        },
        emits: [`escapeKeyDown`, `pointerDownOutside`],
        setup(e, { emit: t }) {
            let n = e,
                i = t,
                o = Sc(),
                s = vc(),
                { forwardRef: c, currentElement: l } = X(),
                d = A(() => n.ariaLabel || l.value?.textContent),
                f = A(() => {
                    let { ariaLabel: e, ...t } = n;
                    return Cr(t, s.content.value ?? {}, {
                        side: `top`,
                        sideOffset: 0,
                        align: `center`,
                        avoidCollisions: !0,
                        collisionBoundary: [],
                        collisionPadding: 0,
                        arrowPadding: 0,
                        sticky: `partial`,
                        hideWhenDetached: !1,
                    });
                });
            return (
                Te(() => {
                    (sr(
                        window,
                        `scroll`,
                        (e) => {
                            e.target?.contains(o.trigger.value) && o.onClose();
                        },
                        { capture: !0 },
                    ),
                        sr(document, xc, o.onClose));
                }),
                (e, t) => (
                    j(),
                    O(
                        L(bi),
                        {
                            'as-child': ``,
                            'disable-outside-pointer-events': !1,
                            onEscapeKeyDown: (t[0] ||= (e) =>
                                i(`escapeKeyDown`, e)),
                            onPointerDownOutside: (t[1] ||= (e) => {
                                (L(o).disableClosingTrigger.value &&
                                    L(o).trigger.value?.contains(e.target) &&
                                    e.preventDefault(),
                                    i(`pointerDownOutside`, e));
                            }),
                            onFocusOutside: (t[2] ||= r(() => {}, [`prevent`])),
                            onDismiss: (t[3] ||= (e) => L(o).onClose()),
                        },
                        {
                            default: u(() => [
                                V(
                                    L(Es),
                                    a(
                                        {
                                            ref: L(c),
                                            'data-state':
                                                L(o).stateAttribute.value,
                                        },
                                        { ...e.$attrs, ...f.value },
                                        {
                                            style: {
                                                '--reka-tooltip-content-transform-origin': `var(--reka-popper-transform-origin)`,
                                                '--reka-tooltip-content-available-width': `var(--reka-popper-available-width)`,
                                                '--reka-tooltip-content-available-height': `var(--reka-popper-available-height)`,
                                                '--reka-tooltip-trigger-width': `var(--reka-popper-anchor-width)`,
                                                '--reka-tooltip-trigger-height': `var(--reka-popper-anchor-height)`,
                                            },
                                        },
                                    ),
                                    {
                                        default: u(() => [
                                            P(e.$slots, `default`),
                                            V(
                                                L(ra),
                                                {
                                                    id: L(o).contentId,
                                                    role: `tooltip`,
                                                },
                                                {
                                                    default: u(() => [
                                                        It(U(d.value), 1),
                                                    ]),
                                                    _: 1,
                                                },
                                                8,
                                                [`id`],
                                            ),
                                        ]),
                                        _: 3,
                                    },
                                    16,
                                    [`data-state`],
                                ),
                            ]),
                            _: 3,
                        },
                    )
                )
            );
        },
    }),
    Ec = F({
        __name: `TooltipContentHoverable`,
        props: {
            ariaLabel: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
        },
        setup(e) {
            let t = Nr(e),
                { forwardRef: n, currentElement: r } = X(),
                { trigger: i, onClose: o } = Sc(),
                s = vc(),
                { isPointerInTransit: c, onPointerExit: l } = Fr(i, r);
            return (
                (s.isPointerInTransitRef = c),
                l(() => {
                    o();
                }),
                (e, r) => (
                    j(),
                    O(
                        Tc,
                        a({ ref: L(n) }, L(t)),
                        { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    Dc = F({
        __name: `TooltipContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            ariaLabel: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
        },
        emits: [`escapeKeyDown`, `pointerDownOutside`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = Sc(),
                o = Pr(n, r),
                { forwardRef: s } = X();
            return (e, t) => (
                j(),
                O(
                    L(si),
                    { present: e.forceMount || L(i).open.value },
                    {
                        default: u(() => [
                            (j(),
                            O(
                                st(
                                    L(i).disableHoverableContent.value
                                        ? Tc
                                        : Ec,
                                ),
                                a({ ref: L(s) }, L(o)),
                                {
                                    default: u(() => [P(e.$slots, `default`)]),
                                    _: 3,
                                },
                                16,
                            )),
                        ]),
                        _: 3,
                    },
                    8,
                    [`present`],
                )
            );
        },
    }),
    Oc = F({
        __name: `TooltipPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(Qi),
                    I(yt(t)),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    kc = F({
        __name: `TooltipTrigger`,
        props: {
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e,
                n = Sc(),
                r = vc();
            n.contentId ||= $r(void 0, `reka-tooltip-content`);
            let { forwardRef: i, currentElement: o } = X(),
                s = k(!1),
                c = k(!1),
                l = A(() =>
                    n.disabled.value
                        ? {}
                        : {
                              click: _,
                              focus: h,
                              pointermove: p,
                              pointerleave: m,
                              pointerdown: f,
                              blur: g,
                          },
                );
            Te(() => {
                n.onTriggerChange(o.value);
            });
            function d() {
                setTimeout(() => {
                    s.value = !1;
                }, 1);
            }
            function f() {
                (n.open && !n.disableClosingTrigger.value && n.onClose(),
                    (s.value = !0),
                    document.addEventListener(`pointerup`, d, { once: !0 }));
            }
            function p(e) {
                e.pointerType !== `touch` &&
                    !c.value &&
                    !r.isPointerInTransitRef.value &&
                    (n.onTriggerEnter(), (c.value = !0));
            }
            function m() {
                (n.onTriggerLeave(), (c.value = !1));
            }
            function h(e) {
                s.value ||
                    (n.ignoreNonKeyboardFocus.value &&
                        !e.target.matches?.(`:focus-visible`)) ||
                    n.onOpen();
            }
            function g() {
                n.onClose();
            }
            function _() {
                n.disableClosingTrigger.value || n.onClose();
            }
            return (e, r) => (
                j(),
                O(
                    L(ua),
                    { 'as-child': ``, reference: e.reference },
                    {
                        default: u(() => [
                            V(
                                L(Z),
                                a(
                                    {
                                        ref: L(i),
                                        'aria-describedby': L(n).open.value
                                            ? L(n).contentId
                                            : void 0,
                                        'data-state': L(n).stateAttribute.value,
                                        as: e.as,
                                        'as-child': t.asChild,
                                        'data-grace-area-trigger': ``,
                                    },
                                    Yt(l.value),
                                ),
                                {
                                    default: u(() => [P(e.$slots, `default`)]),
                                    _: 3,
                                },
                                16,
                                [
                                    `aria-describedby`,
                                    `data-state`,
                                    `as`,
                                    `as-child`,
                                ],
                            ),
                        ]),
                        _: 3,
                    },
                    8,
                    [`reference`],
                )
            );
        },
    }),
    Ac = F({
        __name: `Sheet`,
        props: {
            open: { type: Boolean },
            defaultOpen: { type: Boolean },
            modal: { type: Boolean },
            unmountOnHide: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = Pr(e, t);
            return (e, t) => (
                j(),
                O(
                    L(pi),
                    a({ 'data-slot': `sheet` }, L(n)),
                    {
                        default: u((t) => [P(e.$slots, `default`, I(yt(t)))]),
                        _: 3,
                    },
                    16,
                )
            );
        },
    }),
    jc = q({
        name: `book-open`,
        size: 24,
        node: [
            [`path`, { d: `M12 5v16`, key: `1f6ucr` }],
            [
                `path`,
                {
                    d: `M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,
                    key: `1fyvmf`,
                },
            ],
        ],
    }),
    Mc = q({
        name: `chevron-right`,
        size: 24,
        node: [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]],
    }),
    Nc = q({
        name: `chevrons-up-down`,
        size: 24,
        node: [
            [`path`, { d: `m7 15 5 5 5-5`, key: `1hf1tw` }],
            [`path`, { d: `m7 9 5-5 5 5`, key: `sgt6xg` }],
        ],
    }),
    Pc = q({
        name: `circle-check`,
        size: 24,
        node: [
            [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
            [`path`, { d: `m16 9-5.5 5.5L8 12`, key: `xofnsj` }],
        ],
        aliases: [`check-circle-2`],
    }),
    Fc = q({
        name: `folder-git-2`,
        size: 24,
        node: [
            [`path`, { d: `M18 19a5 5 0 0 1-5-5v8`, key: `sz5oeg` }],
            [
                `path`,
                {
                    d: `M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5`,
                    key: `1w6njk`,
                },
            ],
            [`circle`, { cx: `13`, cy: `12`, r: `2`, key: `1j92g6` }],
            [`circle`, { cx: `20`, cy: `19`, r: `2`, key: `1obnsp` }],
        ],
    }),
    Ic = q({
        name: `info`,
        size: 24,
        node: [
            [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
            [`path`, { d: `M12 16v-4`, key: `1dtifu` }],
            [`path`, { d: `M12 8h.01`, key: `e9boi3` }],
        ],
    }),
    Lc = q({
        name: `layout-grid`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    width: `7`,
                    height: `7`,
                    x: `3`,
                    y: `3`,
                    rx: `1`,
                    key: `1g98yp`,
                },
            ],
            [
                `rect`,
                {
                    width: `7`,
                    height: `7`,
                    x: `14`,
                    y: `3`,
                    rx: `1`,
                    key: `6d4xhi`,
                },
            ],
            [
                `rect`,
                {
                    width: `7`,
                    height: `7`,
                    x: `14`,
                    y: `14`,
                    rx: `1`,
                    key: `nxv5o0`,
                },
            ],
            [
                `rect`,
                {
                    width: `7`,
                    height: `7`,
                    x: `3`,
                    y: `14`,
                    rx: `1`,
                    key: `1bb6yr`,
                },
            ],
        ],
    }),
    Rc = q({
        name: `loader-circle`,
        size: 24,
        node: [[`path`, { d: `M21 12a9 9 0 1 1-6.219-8.56`, key: `13zald` }]],
        aliases: [`loader-2`],
    }),
    zc = q({
        name: `log-out`,
        size: 24,
        node: [
            [`path`, { d: `m16 17 5-5-5-5`, key: `1bji2h` }],
            [`path`, { d: `M21 12H9`, key: `dn1m92` }],
            [
                `path`,
                { d: `M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`, key: `1uf3rs` },
            ],
        ],
    }),
    Bc = q({
        name: `octagon-x`,
        size: 24,
        node: [
            [`path`, { d: `m15 9-6 6`, key: `1uzhvr` }],
            [
                `path`,
                {
                    d: `M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z`,
                    key: `2d38gg`,
                },
            ],
            [`path`, { d: `m9 9 6 6`, key: `z0biqf` }],
        ],
        aliases: [`x-octagon`],
    }),
    Vc = q({
        name: `panel-left-close`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    width: `18`,
                    height: `18`,
                    x: `3`,
                    y: `3`,
                    rx: `2`,
                    key: `afitv7`,
                },
            ],
            [`path`, { d: `M9 3v18`, key: `fh3hqa` }],
            [`path`, { d: `m16 15-3-3 3-3`, key: `14y99z` }],
        ],
        aliases: [`sidebar-close`],
    }),
    Hc = q({
        name: `panel-left-open`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    width: `18`,
                    height: `18`,
                    x: `3`,
                    y: `3`,
                    rx: `2`,
                    key: `afitv7`,
                },
            ],
            [`path`, { d: `M9 3v18`, key: `fh3hqa` }],
            [`path`, { d: `m14 9 3 3-3 3`, key: `8010ee` }],
        ],
        aliases: [`sidebar-open`],
    }),
    Uc = q({
        name: `settings`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,
                    key: `1i5ecw`,
                },
            ],
            [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
        ],
    }),
    Wc = q({
        name: `triangle-alert`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,
                    key: `wmoenq`,
                },
            ],
            [`path`, { d: `M12 9v4`, key: `juzpu7` }],
            [`path`, { d: `M12 17h.01`, key: `p32p05` }],
        ],
        aliases: [`alert-triangle`],
    }),
    Gc = q({
        name: `x`,
        size: 24,
        node: [
            [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
            [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
        ],
    });
function Kc(e) {
    return y() ? (Ne(e), !0) : !1;
}
var qc = new WeakMap(),
    Jc = (...e) => {
        let t = e[0],
            n = Ut()?.proxy;
        if (n == null && !on())
            throw Error(`injectLocal must be called in setup`);
        return n && qc.has(n) && t in qc.get(n) ? qc.get(n)[t] : ln(...e);
    };
function Yc(e) {
    if (!s(e)) return re(e);
    let t = new Proxy(
        {},
        {
            get(t, n, r) {
                return L(Reflect.get(e.value, n, r));
            },
            set(t, n, r) {
                return (
                    s(e.value[n]) && !s(r)
                        ? (e.value[n].value = r)
                        : (e.value[n] = r),
                    !0
                );
            },
            deleteProperty(t, n) {
                return Reflect.deleteProperty(e.value, n);
            },
            has(t, n) {
                return Reflect.has(e.value, n);
            },
            ownKeys() {
                return Object.keys(e.value);
            },
            getOwnPropertyDescriptor() {
                return { enumerable: !0, configurable: !0 };
            },
        },
    );
    return re(t);
}
function Xc(e) {
    return Yc(A(e));
}
function Zc(e, ...t) {
    let n = t.flat(),
        r = n[0];
    return Xc(() =>
        Object.fromEntries(
            typeof r == `function`
                ? Object.entries($t(e)).filter(([e, t]) => !r(z(t), e))
                : Object.entries($t(e)).filter((e) => !n.includes(e[0])),
        ),
    );
}
var Qc = typeof window < `u` && typeof document < `u`;
typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
var $c = (e) => e !== void 0,
    el = Object.prototype.toString,
    tl = (e) => el.call(e) === `[object Object]`;
function nl(e) {
    return e.endsWith(`rem`) ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function rl(e) {
    return Array.isArray(e) ? e : [e];
}
function il(e, t, n) {
    return W(e, t, { ...n, immediate: !0 });
}
var al = Qc ? window : void 0,
    ol = Qc ? window.document : void 0;
(Qc && window.navigator, Qc && window.location);
function sl(e) {
    let t = z(e);
    return t?.$el ?? t;
}
function cl(...e) {
    let t = [],
        n = () => {
            (t.forEach((e) => e()), (t.length = 0));
        },
        r = (e, t, n, r) => (
            e.addEventListener(t, n, r),
            () => e.removeEventListener(t, n, r)
        ),
        i = A(() => {
            let t = rl(z(e[0])).filter((e) => e != null);
            return t.every((e) => typeof e != `string`) ? t : void 0;
        }),
        a = il(
            () => [
                i.value?.map((e) => sl(e)) ?? [al].filter((e) => e != null),
                rl(z(i.value ? e[1] : e[0])),
                rl(L(i.value ? e[2] : e[1])),
                z(i.value ? e[3] : e[2]),
            ],
            ([e, i, a, o]) => {
                if ((n(), !e?.length || !i?.length || !a?.length)) return;
                let s = tl(o) ? { ...o } : o;
                t.push(
                    ...e.flatMap((e) =>
                        i.flatMap((t) => a.map((n) => r(e, t, n, s))),
                    ),
                );
            },
            { flush: `post` },
        );
    return (
        Kc(n),
        () => {
            (a(), n());
        }
    );
}
function ll() {
    let e = Ge(!1),
        t = Ut();
    return (
        t &&
            Te(() => {
                e.value = !0;
            }, t),
        e
    );
}
function ul(e) {
    let t = ll();
    return A(() => (t.value, !!e()));
}
var dl = Symbol(`vueuse-ssr-width`);
function fl() {
    let e = on() ? Jc(dl, null) : null;
    return typeof e == `number` ? e : void 0;
}
function pl(e, t = {}) {
    let { window: n = al, ssrWidth: r = fl() } = t,
        i = ul(
            () => n && `matchMedia` in n && typeof n.matchMedia == `function`,
        ),
        a = Ge(typeof r == `number`),
        o = Ge(),
        s = Ge(!1);
    return (
        G(() => {
            if (a.value) {
                a.value = !i.value;
                let t = z(e).split(`,`);
                s.value = t.some((e) => {
                    let t = e.includes(`not all`),
                        n = e.match(
                            /\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/,
                        ),
                        i = e.match(
                            /\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/,
                        ),
                        a = !!(n || i);
                    return (
                        n && a && (a = r >= nl(n[1])),
                        i && a && (a = r <= nl(i[1])),
                        t ? !a : a
                    );
                });
                return;
            }
            i.value &&
                ((o.value = n.matchMedia(z(e))), (s.value = o.value.matches));
        }),
        cl(
            o,
            `change`,
            (e) => {
                s.value = e.matches;
            },
            { passive: !0 },
        ),
        A(() => s.value)
    );
}
function ml(e) {
    return JSON.parse(JSON.stringify(e));
}
function hl(e, t, n, r = {}) {
    let {
            clone: i = !1,
            passive: a = !1,
            eventName: o,
            deep: s = !1,
            defaultValue: c,
            shouldEmit: l,
        } = r,
        u = Ut(),
        d =
            n ||
            u?.emit ||
            u?.$emit?.bind(u) ||
            u?.proxy?.$emit?.bind(u?.proxy),
        f = o;
    ((t ||= `modelValue`), (f ||= `update:${t.toString()}`));
    let p = (e) => (i ? (typeof i == `function` ? i(e) : ml(e)) : e),
        m = () => ($c(e[t]) ? p(e[t]) : c),
        h = (e) => {
            l ? l(e) && d(f, e) : d(f, e);
        };
    if (a) {
        let n = m(),
            r = k(n),
            i = !1;
        return (
            W(
                () => e[t],
                (e) => {
                    i || ((i = !0), (r.value = p(e)), R(() => (i = !1)));
                },
            ),
            W(
                r,
                (n) => {
                    !i && (n !== e[t] || s) && h(n);
                },
                { deep: s },
            ),
            r
        );
    }
    return A({
        get() {
            return m();
        },
        set(e) {
            h(e);
        },
    });
}
var gl = F({
        __name: `SheetOverlay`,
        props: {
            forceMount: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = Zc(t, `class`);
            return (e, r) => (
                j(),
                O(
                    L(Zi),
                    a(
                        {
                            'data-slot': `sheet-overlay`,
                            class: L(K)(
                                `data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80`,
                                t.class,
                            ),
                        },
                        L(n),
                    ),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    _l = F({
        inheritAttrs: !1,
        __name: `SheetContent`,
        props: {
            class: { type: [Boolean, null, String, Object, Array] },
            side: { default: `right` },
            forceMount: { type: Boolean },
            disableOutsidePointerEvents: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = Pr(Zc(n, `class`, `side`), r);
            return (t, r) => (
                j(),
                O(L($i), null, {
                    default: u(() => [
                        V(gl),
                        V(
                            L(Ji),
                            a(
                                {
                                    'data-slot': `sheet-content`,
                                    class: L(K)(
                                        `bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500`,
                                        e.side === `right` &&
                                            `data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm`,
                                        e.side === `left` &&
                                            `data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm`,
                                        e.side === `top` &&
                                            `data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b`,
                                        e.side === `bottom` &&
                                            `data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t`,
                                        n.class,
                                    ),
                                },
                                { ...t.$attrs, ...L(i) },
                            ),
                            {
                                default: u(() => [
                                    P(t.$slots, `default`),
                                    V(
                                        L(mi),
                                        {
                                            class: `ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none`,
                                        },
                                        {
                                            default: u(() => [
                                                V(L(Gc), { class: `size-4` }),
                                                (r[0] ||= B(
                                                    `span`,
                                                    { class: `sr-only` },
                                                    `Close`,
                                                    -1,
                                                )),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                                _: 3,
                            },
                            16,
                            [`class`],
                        ),
                    ]),
                    _: 3,
                })
            );
        },
    }),
    vl = F({
        __name: `SheetDescription`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = Zc(t, `class`);
            return (e, r) => (
                j(),
                O(
                    L(Yi),
                    a(
                        {
                            'data-slot': `sheet-description`,
                            class: L(K)(
                                `text-muted-foreground text-sm`,
                                t.class,
                            ),
                        },
                        L(n),
                    ),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    yl = F({
        __name: `SheetHeader`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `div`,
                    {
                        'data-slot': `sheet-header`,
                        class: H(L(K)(`flex flex-col gap-1.5 p-4`, t.class)),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    bl = F({
        __name: `SheetTitle`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = Zc(t, `class`);
            return (e, r) => (
                j(),
                O(
                    L(ea),
                    a(
                        {
                            'data-slot': `sheet-title`,
                            class: L(K)(
                                `text-foreground font-semibold`,
                                t.class,
                            ),
                        },
                        L(n),
                    ),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    xl = `sidebar_state`,
    Sl = 604800,
    Cl = `16rem`,
    wl = `18rem`,
    Tl = `3rem`,
    [El, Dl] = Vn(`Sidebar`),
    Ol = { class: `flex h-full w-full flex-col` },
    kl = [`data-state`, `data-collapsible`, `data-variant`, `data-side`],
    Al = {
        'data-sidebar': `sidebar`,
        class: `bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm`,
    },
    jl = F({
        inheritAttrs: !1,
        __name: `Sidebar`,
        props: {
            side: { default: `left` },
            variant: { default: `sidebar` },
            collapsible: { default: `offcanvas` },
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                {
                    isMobile: n,
                    state: r,
                    openMobile: i,
                    setOpenMobile: o,
                } = El();
            return (s, c) =>
                e.collapsible === `none`
                    ? (j(),
                      M(
                          `div`,
                          a(
                              {
                                  key: 0,
                                  'data-slot': `sidebar`,
                                  class: L(K)(
                                      `bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col`,
                                      t.class,
                                  ),
                              },
                              s.$attrs,
                          ),
                          [P(s.$slots, `default`)],
                          16,
                      ))
                    : L(n)
                      ? (j(),
                        O(
                            L(Ac),
                            a({ key: 1, open: L(i) }, s.$attrs, {
                                'onUpdate:open': L(o),
                            }),
                            {
                                default: u(() => [
                                    V(
                                        L(_l),
                                        {
                                            'data-sidebar': `sidebar`,
                                            'data-slot': `sidebar`,
                                            'data-mobile': `true`,
                                            side: e.side,
                                            class: `bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden`,
                                            style: At({
                                                '--sidebar-width': L(wl),
                                            }),
                                        },
                                        {
                                            default: u(() => [
                                                V(
                                                    yl,
                                                    { class: `sr-only` },
                                                    {
                                                        default: u(() => [
                                                            V(bl, null, {
                                                                default: u(
                                                                    () => [
                                                                        ...(c[0] ||=
                                                                            [
                                                                                It(
                                                                                    `Sidebar`,
                                                                                    -1,
                                                                                ),
                                                                            ]),
                                                                    ],
                                                                ),
                                                                _: 1,
                                                            }),
                                                            V(vl, null, {
                                                                default: u(
                                                                    () => [
                                                                        ...(c[1] ||=
                                                                            [
                                                                                It(
                                                                                    `Displays the mobile sidebar.`,
                                                                                    -1,
                                                                                ),
                                                                            ]),
                                                                    ],
                                                                ),
                                                                _: 1,
                                                            }),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                B(`div`, Ol, [
                                                    P(s.$slots, `default`),
                                                ]),
                                            ]),
                                            _: 3,
                                        },
                                        8,
                                        [`side`, `style`],
                                    ),
                                ]),
                                _: 3,
                            },
                            16,
                            [`open`, `onUpdate:open`],
                        ))
                      : (j(),
                        M(
                            `div`,
                            {
                                key: 2,
                                class: `group peer text-sidebar-foreground hidden md:block`,
                                'data-slot': `sidebar`,
                                'data-state': L(r),
                                'data-collapsible':
                                    L(r) === `collapsed` ? e.collapsible : ``,
                                'data-variant': e.variant,
                                'data-side': e.side,
                            },
                            [
                                B(
                                    `div`,
                                    {
                                        class: H(
                                            L(K)(
                                                `relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear`,
                                                `group-data-[collapsible=offcanvas]:w-0`,
                                                `group-data-[side=right]:rotate-180`,
                                                e.variant === `floating` ||
                                                    e.variant === `inset`
                                                    ? `group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]`
                                                    : `group-data-[collapsible=icon]:w-(--sidebar-width-icon)`,
                                            ),
                                        ),
                                    },
                                    null,
                                    2,
                                ),
                                B(
                                    `div`,
                                    a(
                                        {
                                            class: L(K)(
                                                `fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex`,
                                                e.side === `left`
                                                    ? `left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]`
                                                    : `right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]`,
                                                e.variant === `floating` ||
                                                    e.variant === `inset`
                                                    ? `p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]`
                                                    : `group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l`,
                                                t.class,
                                            ),
                                        },
                                        s.$attrs,
                                    ),
                                    [B(`div`, Al, [P(s.$slots, `default`)])],
                                    16,
                                ),
                            ],
                            8,
                            kl,
                        ));
        },
    }),
    Ml = F({
        __name: `SidebarContent`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `div`,
                    {
                        'data-slot': `sidebar-content`,
                        'data-sidebar': `content`,
                        class: H(
                            L(K)(
                                `flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden`,
                                t.class,
                            ),
                        ),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Nl = F({
        __name: `SidebarFooter`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `div`,
                    {
                        'data-slot': `sidebar-footer`,
                        'data-sidebar': `footer`,
                        class: H(L(K)(`flex flex-col gap-2 p-2`, t.class)),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Pl = F({
        __name: `SidebarGroup`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `div`,
                    {
                        'data-slot': `sidebar-group`,
                        'data-sidebar': `group`,
                        class: H(
                            L(K)(
                                `relative flex w-full min-w-0 flex-col p-2`,
                                t.class,
                            ),
                        ),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Fl = F({
        __name: `SidebarGroupContent`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `div`,
                    {
                        'data-slot': `sidebar-group-content`,
                        'data-sidebar': `group-content`,
                        class: H(L(K)(`w-full text-sm`, t.class)),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Il = F({
        __name: `SidebarGroupLabel`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e;
            return (n, r) => (
                j(),
                O(
                    L(Z),
                    {
                        'data-slot': `sidebar-group-label`,
                        'data-sidebar': `group-label`,
                        as: e.as,
                        'as-child': e.asChild,
                        class: H(
                            L(K)(
                                `text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0`,
                                `group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0`,
                                t.class,
                            ),
                        ),
                    },
                    { default: u(() => [P(n.$slots, `default`)]), _: 3 },
                    8,
                    [`as`, `as-child`, `class`],
                )
            );
        },
    }),
    Ll = F({
        __name: `SidebarHeader`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `div`,
                    {
                        'data-slot': `sidebar-header`,
                        'data-sidebar': `header`,
                        class: H(L(K)(`flex flex-col gap-2 p-2`, t.class)),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Rl = F({
        __name: `SidebarInset`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `main`,
                    {
                        'data-slot': `sidebar-inset`,
                        class: H(
                            L(K)(
                                `bg-background relative flex w-full flex-1 flex-col`,
                                `md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2`,
                                t.class,
                            ),
                        ),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    zl = F({
        __name: `SidebarMenu`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `ul`,
                    {
                        'data-slot': `sidebar-menu`,
                        'data-sidebar': `menu`,
                        class: H(
                            L(K)(`flex w-full min-w-0 flex-col gap-1`, t.class),
                        ),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Bl = F({
        __name: `Tooltip`,
        props: {
            defaultOpen: { type: Boolean },
            open: { type: Boolean },
            delayDuration: {},
            disableHoverableContent: { type: Boolean },
            disableClosingTrigger: { type: Boolean },
            disabled: { type: Boolean },
            ignoreNonKeyboardFocus: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = Pr(e, t);
            return (e, t) => (
                j(),
                O(
                    L(wc),
                    a({ 'data-slot': `tooltip` }, L(n)),
                    {
                        default: u((t) => [P(e.$slots, `default`, I(yt(t)))]),
                        _: 3,
                    },
                    16,
                )
            );
        },
    }),
    Vl = F({
        inheritAttrs: !1,
        __name: `TooltipContent`,
        props: {
            forceMount: { type: Boolean },
            ariaLabel: {},
            asChild: { type: Boolean },
            as: {},
            side: {},
            sideOffset: { default: 4 },
            align: {},
            alignOffset: {},
            avoidCollisions: { type: Boolean },
            collisionBoundary: {},
            collisionPadding: {},
            arrowPadding: {},
            sticky: {},
            hideWhenDetached: { type: Boolean },
            positionStrategy: {},
            updatePositionStrategy: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [`escapeKeyDown`, `pointerDownOutside`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = Pr(Zc(n, `class`), r);
            return (e, t) => (
                j(),
                O(L(Oc), null, {
                    default: u(() => [
                        V(
                            L(Dc),
                            a(
                                { 'data-slot': `tooltip-content` },
                                { ...L(i), ...e.$attrs },
                                {
                                    class: L(K)(
                                        `bg-foreground text-background animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md px-3 py-1.5 text-xs text-balance`,
                                        n.class,
                                    ),
                                },
                            ),
                            {
                                default: u(() => [
                                    P(e.$slots, `default`),
                                    V(L(_c), {
                                        class: `bg-foreground fill-foreground z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]`,
                                    }),
                                ]),
                                _: 3,
                            },
                            16,
                            [`class`],
                        ),
                    ]),
                    _: 3,
                })
            );
        },
    }),
    Hl = F({
        __name: `TooltipTrigger`,
        props: { reference: {}, asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(kc),
                    a({ 'data-slot': `tooltip-trigger` }, t),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Ul = F({
        __name: `SidebarMenuButtonChild`,
        props: {
            variant: { default: `default` },
            size: { default: `default` },
            isActive: { type: Boolean },
            class: { type: [Boolean, null, String, Object, Array] },
            asChild: { type: Boolean },
            as: { default: `button` },
        },
        setup(e) {
            let t = e;
            return (n, r) => (
                j(),
                O(
                    L(Z),
                    a(
                        {
                            'data-slot': `sidebar-menu-button`,
                            'data-sidebar': `menu-button`,
                            'data-size': e.size,
                            'data-active': e.isActive,
                            class: L(K)(
                                L(Xl)({ variant: e.variant, size: e.size }),
                                t.class,
                            ),
                            as: e.as,
                            'as-child': e.asChild,
                        },
                        n.$attrs,
                    ),
                    { default: u(() => [P(n.$slots, `default`)]), _: 3 },
                    16,
                    [`data-size`, `data-active`, `class`, `as`, `as-child`],
                )
            );
        },
    }),
    Wl = F({
        inheritAttrs: !1,
        __name: `SidebarMenuButton`,
        props: {
            variant: { default: `default` },
            size: { default: `default` },
            isActive: { type: Boolean },
            class: { type: [Boolean, null, String, Object, Array] },
            asChild: { type: Boolean },
            as: { default: `button` },
            tooltip: {},
        },
        setup(e) {
            let t = e,
                { isMobile: n, state: r } = El(),
                i = Zc(t, `tooltip`);
            return (t, o) =>
                e.tooltip
                    ? (j(),
                      O(
                          L(Bl),
                          { key: 1 },
                          {
                              default: u(() => [
                                  V(
                                      L(Hl),
                                      { 'as-child': `` },
                                      {
                                          default: u(() => [
                                              V(
                                                  Ul,
                                                  I(
                                                      yt({
                                                          ...L(i),
                                                          ...t.$attrs,
                                                      }),
                                                  ),
                                                  {
                                                      default: u(() => [
                                                          P(
                                                              t.$slots,
                                                              `default`,
                                                          ),
                                                      ]),
                                                      _: 3,
                                                  },
                                                  16,
                                              ),
                                          ]),
                                          _: 3,
                                      },
                                  ),
                                  V(
                                      L(Vl),
                                      {
                                          side: `right`,
                                          align: `center`,
                                          hidden: L(r) !== `collapsed` || L(n),
                                      },
                                      {
                                          default: u(() => [
                                              typeof e.tooltip == `string`
                                                  ? (j(),
                                                    M(
                                                        D,
                                                        { key: 0 },
                                                        [It(U(e.tooltip), 1)],
                                                        64,
                                                    ))
                                                  : (j(),
                                                    O(st(e.tooltip), {
                                                        key: 1,
                                                    })),
                                          ]),
                                          _: 1,
                                      },
                                      8,
                                      [`hidden`],
                                  ),
                              ]),
                              _: 3,
                          },
                      ))
                    : (j(),
                      O(
                          Ul,
                          I(a({ key: 0 }, { ...L(i), ...t.$attrs })),
                          { default: u(() => [P(t.$slots, `default`)]), _: 3 },
                          16,
                      ));
        },
    }),
    Gl = F({
        __name: `SidebarMenuItem`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `li`,
                    {
                        'data-slot': `sidebar-menu-item`,
                        'data-sidebar': `menu-item`,
                        class: H(L(K)(`group/menu-item relative`, t.class)),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Kl = F({
        __name: `SidebarProvider`,
        props: {
            defaultOpen: {
                type: Boolean,
                default: !ol?.cookie.includes(`${xl}=false`),
            },
            open: { type: Boolean, default: void 0 },
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = pl(`(max-width: 768px)`),
                o = k(!1),
                s = hl(n, `open`, r, {
                    defaultValue: n.defaultOpen ?? !1,
                    passive: n.open === void 0,
                });
            function c(e) {
                ((s.value = e),
                    (document.cookie = `${xl}=${s.value}; path=/; max-age=${Sl}`));
            }
            function l(e) {
                o.value = e;
            }
            function d() {
                return i.value ? l(!o.value) : c(!s.value);
            }
            return (
                cl(`keydown`, (e) => {
                    e.key === `b` &&
                        (e.metaKey || e.ctrlKey) &&
                        (e.preventDefault(), d());
                }),
                Dl({
                    state: A(() => (s.value ? `expanded` : `collapsed`)),
                    open: s,
                    setOpen: c,
                    isMobile: i,
                    openMobile: o,
                    setOpenMobile: l,
                    toggleSidebar: d,
                }),
                (e, t) => (
                    j(),
                    O(
                        L(bc),
                        { 'delay-duration': 0 },
                        {
                            default: u(() => [
                                B(
                                    `div`,
                                    a(
                                        {
                                            'data-slot': `sidebar-wrapper`,
                                            style: {
                                                '--sidebar-width': L(Cl),
                                                '--sidebar-width-icon': L(Tl),
                                            },
                                            class: L(K)(
                                                `group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full`,
                                                n.class,
                                            ),
                                        },
                                        e.$attrs,
                                    ),
                                    [P(e.$slots, `default`)],
                                    16,
                                ),
                            ]),
                            _: 3,
                        },
                    )
                )
            );
        },
    }),
    ql = F({
        __name: `Button`,
        props: {
            variant: {},
            size: {},
            class: { type: [Boolean, null, String, Object, Array] },
            asChild: { type: Boolean },
            as: { default: `button` },
        },
        setup(e) {
            let t = e;
            return (n, r) => (
                j(),
                O(
                    L(Z),
                    {
                        'data-slot': `button`,
                        'data-variant': e.variant,
                        'data-size': e.size,
                        as: e.as,
                        'as-child': e.asChild,
                        class: H(
                            L(K)(
                                L(Jl)({ variant: e.variant, size: e.size }),
                                t.class,
                            ),
                        ),
                    },
                    { default: u(() => [P(n.$slots, `default`)]), _: 3 },
                    8,
                    [`data-variant`, `data-size`, `as`, `as-child`, `class`],
                )
            );
        },
    }),
    Jl = Bn(
        `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive`,
        {
            variants: {
                variant: {
                    default: `bg-primary text-primary-foreground hover:bg-primary/90`,
                    destructive: `bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60`,
                    outline: `border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50`,
                    secondary: `bg-secondary text-secondary-foreground hover:bg-secondary/80`,
                    ghost: `hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50`,
                    link: `text-primary underline-offset-4 hover:underline`,
                },
                size: {
                    default: `h-9 px-4 py-2 has-[>svg]:px-3`,
                    sm: `h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5`,
                    lg: `h-10 rounded-md px-6 has-[>svg]:px-4`,
                    icon: `size-9`,
                    'icon-sm': `size-8`,
                    'icon-lg': `size-10`,
                },
            },
            defaultVariants: { variant: `default`, size: `default` },
        },
    ),
    Yl = F({
        __name: `SidebarTrigger`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e,
                { isMobile: n, state: r, toggleSidebar: i } = El();
            return (e, a) => (
                j(),
                O(
                    L(ql),
                    {
                        'data-sidebar': `trigger`,
                        'data-slot': `sidebar-trigger`,
                        variant: `ghost`,
                        size: `icon`,
                        class: H(L(K)(`h-7 w-7`, t.class)),
                        onClick: L(i),
                    },
                    {
                        default: u(() => [
                            L(n) || L(r) === `collapsed`
                                ? (j(), O(L(Hc), { key: 0 }))
                                : (j(), O(L(Vc), { key: 1 })),
                            (a[0] ||= B(
                                `span`,
                                { class: `sr-only` },
                                `Toggle sidebar`,
                                -1,
                            )),
                        ]),
                        _: 1,
                    },
                    8,
                    [`class`, `onClick`],
                )
            );
        },
    }),
    Xl = Bn(
        `peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0`,
        {
            variants: {
                variant: {
                    default: `hover:bg-sidebar-accent hover:text-sidebar-accent-foreground`,
                    outline: `bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]`,
                },
                size: {
                    default: `h-8 text-sm`,
                    sm: `h-7 text-xs`,
                    lg: `h-12 text-sm group-data-[collapsible=icon]:p-0!`,
                },
            },
            defaultVariants: { variant: `default`, size: `default` },
        },
    ),
    Zl = F({
        __name: `AppContent`,
        props: { variant: { default: `sidebar` }, class: {} },
        setup(e) {
            let t = e,
                n = A(() => t.class);
            return (e, r) =>
                t.variant === `sidebar`
                    ? (j(),
                      O(
                          L(Rl),
                          { key: 0, class: H(n.value) },
                          { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                          8,
                          [`class`],
                      ))
                    : (j(),
                      M(
                          `main`,
                          {
                              key: 1,
                              class: H([
                                  `mx-auto flex h-full w-full max-w-7xl flex-1 flex-col gap-4 rounded-xl`,
                                  n.value,
                              ]),
                          },
                          [P(e.$slots, `default`)],
                          2,
                      ));
        },
    }),
    Ql = { key: 0, class: `flex min-h-screen w-full flex-col` },
    $l = F({
        __name: `AppShell`,
        props: { variant: { default: `sidebar` } },
        setup(e) {
            let t = Lt().props.sidebarOpen;
            return (n, r) =>
                e.variant === `header`
                    ? (j(), M(`div`, Ql, [P(n.$slots, `default`)]))
                    : (j(),
                      O(
                          L(Kl),
                          { key: 1, 'default-open': L(t) },
                          { default: u(() => [P(n.$slots, `default`)]), _: 3 },
                          8,
                          [`default-open`],
                      ));
        },
    }),
    eu = { class: `ml-1 grid flex-1 text-left text-sm` },
    tu = { class: `mb-0.5 truncate leading-tight font-semibold` },
    nu = F({
        __name: `AppLogo`,
        setup(e) {
            let t = Lt().props.name;
            return (e, n) => (
                j(),
                M(
                    D,
                    null,
                    [
                        (n[0] ||= B(
                            `div`,
                            {
                                class: `flex aspect-square size-8 items-center justify-center overflow-hidden rounded-md bg-white/10`,
                            },
                            [
                                B(`img`, {
                                    src: `/esid.png`,
                                    alt: `Logo`,
                                    class: `size-full object-contain`,
                                }),
                            ],
                            -1,
                        )),
                        B(`div`, eu, [B(`span`, tu, U(L(t)), 1)]),
                    ],
                    64,
                )
            );
        },
    }),
    ru = [`href`],
    iu = F({
        __name: `NavFooter`,
        props: { items: {}, class: {} },
        setup(e) {
            return (t, n) => (
                j(),
                O(
                    L(Pl),
                    {
                        class: H(
                            `group-data-[collapsible=icon]:p-0 ${t.$props.class || ``}`,
                        ),
                    },
                    {
                        default: u(() => [
                            V(L(Fl), null, {
                                default: u(() => [
                                    V(L(zl), null, {
                                        default: u(() => [
                                            (j(!0),
                                            M(
                                                D,
                                                null,
                                                Ve(
                                                    e.items,
                                                    (e) => (
                                                        j(),
                                                        O(
                                                            L(Gl),
                                                            { key: e.title },
                                                            {
                                                                default: u(
                                                                    () => [
                                                                        V(
                                                                            L(
                                                                                Wl,
                                                                            ),
                                                                            {
                                                                                class: `text-neutral-600 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-neutral-100`,
                                                                                'as-child': ``,
                                                                            },
                                                                            {
                                                                                default:
                                                                                    u(
                                                                                        () => [
                                                                                            B(
                                                                                                `a`,
                                                                                                {
                                                                                                    href: L(
                                                                                                        vn,
                                                                                                    )(
                                                                                                        e.href,
                                                                                                    ),
                                                                                                    target: `_blank`,
                                                                                                    rel: `noopener noreferrer`,
                                                                                                },
                                                                                                [
                                                                                                    (j(),
                                                                                                    O(
                                                                                                        st(
                                                                                                            e.icon,
                                                                                                        ),
                                                                                                    )),
                                                                                                    B(
                                                                                                        `span`,
                                                                                                        null,
                                                                                                        U(
                                                                                                            e.title,
                                                                                                        ),
                                                                                                        1,
                                                                                                    ),
                                                                                                ],
                                                                                                8,
                                                                                                ru,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                _: 2,
                                                                            },
                                                                            1024,
                                                                        ),
                                                                    ],
                                                                ),
                                                                _: 2,
                                                            },
                                                            1024,
                                                        )
                                                    ),
                                                ),
                                                128,
                                            )),
                                        ]),
                                        _: 1,
                                    }),
                                ]),
                                _: 1,
                            }),
                        ]),
                        _: 1,
                    },
                    8,
                    [`class`],
                )
            );
        },
    }),
    au = Lt(),
    ou = A(
        () =>
            new URL(
                au.url,
                typeof window < `u`
                    ? window.location.origin
                    : `http://localhost`,
            ).pathname,
    );
function su() {
    function e(e, t, n = !1) {
        let r = t ?? ou.value,
            i = vn(e),
            a = (e) => (n ? r.startsWith(e) : e === r);
        if (!i.startsWith(`http`)) return a(i);
        try {
            return a(new URL(i).pathname);
        } catch {
            return !1;
        }
    }
    function t(t, n) {
        return e(t, n, !0);
    }
    function n(t, n, r = null) {
        return e(t) ? n : r;
    }
    return {
        currentUrl: Wt(ou),
        isCurrentUrl: e,
        isCurrentOrParentUrl: t,
        whenCurrentUrl: n,
    };
}
var cu = F({
        __name: `NavMain`,
        props: { items: {} },
        setup(e) {
            let { isCurrentUrl: t } = su();
            return (n, r) => (
                j(),
                O(
                    L(Pl),
                    { class: `px-2 py-0` },
                    {
                        default: u(() => [
                            V(L(Il), null, {
                                default: u(() => [
                                    ...(r[0] ||= [It(`Platform`, -1)]),
                                ]),
                                _: 1,
                            }),
                            V(L(zl), null, {
                                default: u(() => [
                                    (j(!0),
                                    M(
                                        D,
                                        null,
                                        Ve(
                                            e.items,
                                            (e) => (
                                                j(),
                                                O(
                                                    L(Gl),
                                                    { key: e.title },
                                                    {
                                                        default: u(() => [
                                                            V(
                                                                L(Wl),
                                                                {
                                                                    'as-child': ``,
                                                                    'is-active':
                                                                        L(t)(
                                                                            e.href,
                                                                        ),
                                                                    tooltip:
                                                                        e.title,
                                                                },
                                                                {
                                                                    default: u(
                                                                        () => [
                                                                            V(
                                                                                L(
                                                                                    bt,
                                                                                ),
                                                                                {
                                                                                    href: e.href,
                                                                                },
                                                                                {
                                                                                    default:
                                                                                        u(
                                                                                            () => [
                                                                                                (j(),
                                                                                                O(
                                                                                                    st(
                                                                                                        e.icon,
                                                                                                    ),
                                                                                                )),
                                                                                                B(
                                                                                                    `span`,
                                                                                                    null,
                                                                                                    U(
                                                                                                        e.title,
                                                                                                    ),
                                                                                                    1,
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                    _: 2,
                                                                                },
                                                                                1032,
                                                                                [
                                                                                    `href`,
                                                                                ],
                                                                            ),
                                                                        ],
                                                                    ),
                                                                    _: 2,
                                                                },
                                                                1032,
                                                                [
                                                                    `is-active`,
                                                                    `tooltip`,
                                                                ],
                                                            ),
                                                        ]),
                                                        _: 2,
                                                    },
                                                    1024,
                                                )
                                            ),
                                        ),
                                        128,
                                    )),
                                ]),
                                _: 1,
                            }),
                        ]),
                        _: 1,
                    },
                )
            );
        },
    }),
    lu = F({
        __name: `DropdownMenu`,
        props: {
            defaultOpen: { type: Boolean },
            open: { type: Boolean },
            dir: {},
            modal: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = Pr(e, t);
            return (e, t) => (
                j(),
                O(
                    L(lc),
                    a({ 'data-slot': `dropdown-menu` }, L(n)),
                    {
                        default: u((t) => [P(e.$slots, `default`, I(yt(t)))]),
                        _: 3,
                    },
                    16,
                )
            );
        },
    }),
    uu = F({
        inheritAttrs: !1,
        __name: `DropdownMenuContent`,
        props: {
            forceMount: { type: Boolean },
            loop: { type: Boolean },
            memoDependencies: {},
            side: {},
            sideOffset: { default: 4 },
            sideFlip: { type: Boolean },
            align: {},
            alignOffset: {},
            alignFlip: { type: Boolean },
            avoidCollisions: { type: Boolean },
            collisionBoundary: {},
            collisionPadding: {},
            arrowPadding: {},
            hideShiftedArrow: { type: Boolean },
            sticky: {},
            hideWhenDetached: { type: Boolean },
            positionStrategy: {},
            updatePositionStrategy: {},
            disableUpdateOnLayoutShift: { type: Boolean },
            prioritizePosition: { type: Boolean },
            reference: {},
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = Pr(Zc(n, `class`), r);
            return (e, t) => (
                j(),
                O(L(mc), null, {
                    default: u(() => [
                        V(
                            L(uc),
                            a(
                                { 'data-slot': `dropdown-menu-content` },
                                { ...e.$attrs, ...L(i) },
                                {
                                    class: L(K)(
                                        `bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--reka-dropdown-menu-content-available-height) min-w-[8rem] origin-(--reka-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md`,
                                        n.class,
                                    ),
                                },
                            ),
                            {
                                default: u(() => [P(e.$slots, `default`)]),
                                _: 3,
                            },
                            16,
                            [`class`],
                        ),
                    ]),
                    _: 3,
                })
            );
        },
    }),
    du = F({
        __name: `DropdownMenuGroup`,
        props: { asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(dc),
                    a({ 'data-slot': `dropdown-menu-group` }, t),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    fu = F({
        __name: `DropdownMenuItem`,
        props: {
            disabled: { type: Boolean },
            textValue: {},
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
            inset: { type: Boolean },
            variant: { default: `default` },
        },
        setup(e) {
            let t = e,
                n = Nr(Zc(t, `inset`, `variant`, `class`));
            return (r, i) => (
                j(),
                O(
                    L(fc),
                    a(
                        {
                            'data-slot': `dropdown-menu-item`,
                            'data-inset': e.inset ? `` : void 0,
                            'data-variant': e.variant,
                        },
                        L(n),
                        {
                            class: L(K)(
                                `focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
                                t.class,
                            ),
                        },
                    ),
                    { default: u(() => [P(r.$slots, `default`)]), _: 3 },
                    16,
                    [`data-inset`, `data-variant`, `class`],
                )
            );
        },
    }),
    pu = F({
        __name: `DropdownMenuLabel`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
            inset: { type: Boolean },
        },
        setup(e) {
            let t = e,
                n = Nr(Zc(t, `class`, `inset`));
            return (r, i) => (
                j(),
                O(
                    L(pc),
                    a(
                        {
                            'data-slot': `dropdown-menu-label`,
                            'data-inset': e.inset ? `` : void 0,
                        },
                        L(n),
                        {
                            class: L(K)(
                                `px-2 py-1.5 text-sm font-medium data-[inset]:pl-8`,
                                t.class,
                            ),
                        },
                    ),
                    { default: u(() => [P(r.$slots, `default`)]), _: 3 },
                    16,
                    [`data-inset`, `class`],
                )
            );
        },
    }),
    mu = F({
        __name: `DropdownMenuSeparator`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = Zc(t, `class`);
            return (e, r) => (
                j(),
                O(
                    L(hc),
                    a({ 'data-slot': `dropdown-menu-separator` }, L(n), {
                        class: L(K)(`bg-border -mx-1 my-1 h-px`, t.class),
                    }),
                    null,
                    16,
                    [`class`],
                )
            );
        },
    }),
    hu = F({
        __name: `DropdownMenuTrigger`,
        props: {
            disabled: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
        },
        setup(e) {
            let t = Nr(e);
            return (e, n) => (
                j(),
                O(
                    L(gc),
                    a({ 'data-slot': `dropdown-menu-trigger` }, L(t)),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    gu = F({
        __name: `Avatar`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(js),
                    {
                        'data-slot': `avatar`,
                        class: H(
                            L(K)(
                                `relative flex size-8 shrink-0 overflow-hidden rounded-full`,
                                t.class,
                            ),
                        ),
                    },
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    8,
                    [`class`],
                )
            );
        },
    }),
    _u = F({
        __name: `AvatarFallback`,
        props: {
            delayMs: {},
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e,
                n = Zc(t, `class`);
            return (e, r) => (
                j(),
                O(
                    L(Ms),
                    a({ 'data-slot': `avatar-fallback` }, L(n), {
                        class: L(K)(
                            `bg-muted flex size-full items-center justify-center rounded-full`,
                            t.class,
                        ),
                    }),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    vu = F({
        __name: `AvatarImage`,
        props: {
            src: {},
            referrerPolicy: {},
            crossOrigin: {},
            asChild: { type: Boolean },
            as: {},
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(Fs),
                    a({ 'data-slot': `avatar-image` }, t, {
                        class: `aspect-square size-full`,
                    }),
                    { default: u(() => [P(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    });
function yu(e) {
    return Array.from(e)[0] ?? ``;
}
function bu(e) {
    if (!e) return ``;
    let t = e.trim().split(/\s+/u).filter(Boolean);
    return t.length === 0
        ? ``
        : t.length === 1
          ? yu(t[0]).toUpperCase()
          : `${yu(t[0])}${yu(t[t.length - 1])}`.toUpperCase();
}
function xu() {
    return { getInitials: bu };
}
var Su = { class: `grid flex-1 text-left text-sm leading-tight` },
    Cu = { class: `truncate font-medium` },
    wu = { key: 0, class: `text-muted-foreground truncate text-xs` },
    Tu = F({
        __name: `UserInfo`,
        props: { user: {}, showEmail: { type: Boolean, default: !1 } },
        setup(e) {
            let t = e,
                { getInitials: n } = xu(),
                r = A(() => t.user.avatar && t.user.avatar !== ``);
            return (t, i) => (
                j(),
                M(
                    D,
                    null,
                    [
                        V(
                            L(gu),
                            { class: `h-8 w-8 overflow-hidden rounded-lg` },
                            {
                                default: u(() => [
                                    r.value
                                        ? (j(),
                                          O(
                                              L(vu),
                                              {
                                                  key: 0,
                                                  src: e.user.avatar,
                                                  alt: e.user.name,
                                              },
                                              null,
                                              8,
                                              [`src`, `alt`],
                                          ))
                                        : N(``, !0),
                                    V(
                                        L(_u),
                                        {
                                            class: `rounded-lg text-black dark:text-white`,
                                        },
                                        {
                                            default: u(() => [
                                                It(U(L(n)(e.user.name)), 1),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                                _: 1,
                            },
                        ),
                        B(`div`, Su, [
                            B(`span`, Cu, U(e.user.name), 1),
                            e.showEmail
                                ? (j(), M(`span`, wu, U(e.user.email), 1))
                                : N(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    }),
    Eu = (e) => ({ url: Eu.url(e), method: `get` });
((Eu.definition = { methods: [`get`, `head`], url: `/login` }),
    (Eu.url = (e) => Eu.definition.url + bn(e)),
    (Eu.get = (e) => ({ url: Eu.url(e), method: `get` })),
    (Eu.head = (e) => ({ url: Eu.url(e), method: `head` })));
var Du = (e) => ({ action: Eu.url(e), method: `get` });
((Du.get = (e) => ({ action: Eu.url(e), method: `get` })),
    (Du.head = (e) => ({
        action: Eu.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Eu.form = Du));
var Ou = (e) => ({ url: Ou.url(e), method: `post` });
((Ou.definition = { methods: [`post`], url: `/logout` }),
    (Ou.url = (e) => Ou.definition.url + bn(e)),
    (Ou.post = (e) => ({ url: Ou.url(e), method: `post` })));
var ku = (e) => ({ action: Ou.url(e), method: `post` });
((ku.post = (e) => ({ action: Ou.url(e), method: `post` })), (Ou.form = ku));
var Au = (e) => ({ url: Au.url(e), method: `get` });
((Au.definition = { methods: [`get`, `head`], url: `/` }),
    (Au.url = (e) => Au.definition.url + bn(e)),
    (Au.get = (e) => ({ url: Au.url(e), method: `get` })),
    (Au.head = (e) => ({ url: Au.url(e), method: `head` })));
var ju = (e) => ({ action: Au.url(e), method: `get` });
((ju.get = (e) => ({ action: Au.url(e), method: `get` })),
    (ju.head = (e) => ({
        action: Au.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Au.form = ju));
var Q = (e) => ({ url: Q.url(e), method: `get` });
((Q.definition = { methods: [`get`, `head`], url: `/dashboard` }),
    (Q.url = (e) => Q.definition.url + bn(e)),
    (Q.get = (e) => ({ url: Q.url(e), method: `get` })),
    (Q.head = (e) => ({ url: Q.url(e), method: `head` })));
var Mu = (e) => ({ action: Q.url(e), method: `get` });
((Mu.get = (e) => ({ action: Q.url(e), method: `get` })),
    (Mu.head = (e) => ({
        action: Q.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Q.form = Mu));
var $ = (e) => ({ url: $.url(e), method: `get` });
(($.definition = { methods: [`get`, `head`], url: `/settings/security` }),
    ($.url = (e) => $.definition.url + bn(e)),
    ($.get = (e) => ({ url: $.url(e), method: `get` })),
    ($.head = (e) => ({ url: $.url(e), method: `head` })));
var Nu = (e) => ({ action: $.url(e), method: `get` });
((Nu.get = (e) => ({ action: $.url(e), method: `get` })),
    (Nu.head = (e) => ({
        action: $.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    ($.form = Nu),
    Object.assign($, $));
var Pu = { class: `flex items-center gap-2 px-1 py-1.5 text-left text-sm` },
    Fu = F({
        __name: `UserMenuContent`,
        props: { user: {} },
        setup(e) {
            let t = () => {
                ft.flushAll();
            };
            return (n, r) => (
                j(),
                M(
                    D,
                    null,
                    [
                        V(
                            L(pu),
                            { class: `p-0 font-normal` },
                            {
                                default: u(() => [
                                    B(`div`, Pu, [
                                        V(
                                            Tu,
                                            { user: e.user, 'show-email': !0 },
                                            null,
                                            8,
                                            [`user`],
                                        ),
                                    ]),
                                ]),
                                _: 1,
                            },
                        ),
                        V(L(mu)),
                        V(L(du), null, {
                            default: u(() => [
                                V(
                                    L(fu),
                                    { 'as-child': !0 },
                                    {
                                        default: u(() => [
                                            V(
                                                L(bt),
                                                {
                                                    class: `block w-full cursor-pointer`,
                                                    href: L($)(),
                                                    prefetch: ``,
                                                },
                                                {
                                                    default: u(() => [
                                                        V(L(Uc), {
                                                            class: `mr-2 h-4 w-4`,
                                                        }),
                                                        (r[0] ||= It(
                                                            ` Settings `,
                                                            -1,
                                                        )),
                                                    ]),
                                                    _: 1,
                                                },
                                                8,
                                                [`href`],
                                            ),
                                        ]),
                                        _: 1,
                                    },
                                ),
                            ]),
                            _: 1,
                        }),
                        V(L(mu)),
                        V(
                            L(fu),
                            { 'as-child': !0 },
                            {
                                default: u(() => [
                                    V(
                                        L(bt),
                                        {
                                            class: `block w-full cursor-pointer`,
                                            href: L(Ou)(),
                                            onClick: t,
                                            as: `button`,
                                            'data-test': `logout-button`,
                                        },
                                        {
                                            default: u(() => [
                                                V(L(zc), {
                                                    class: `mr-2 h-4 w-4`,
                                                }),
                                                (r[1] ||= It(` Log out `, -1)),
                                            ]),
                                            _: 1,
                                        },
                                        8,
                                        [`href`],
                                    ),
                                ]),
                                _: 1,
                            },
                        ),
                    ],
                    64,
                )
            );
        },
    }),
    Iu = F({
        __name: `NavUser`,
        setup(e) {
            let t = Lt(),
                n = A(() => t.props.auth.user),
                { isMobile: r, state: i } = El();
            return (e, t) => (
                j(),
                O(L(zl), null, {
                    default: u(() => [
                        V(L(Gl), null, {
                            default: u(() => [
                                V(L(lu), null, {
                                    default: u(() => [
                                        V(
                                            L(hu),
                                            { 'as-child': `` },
                                            {
                                                default: u(() => [
                                                    V(
                                                        L(Wl),
                                                        {
                                                            size: `lg`,
                                                            class: `data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground`,
                                                            'data-test': `sidebar-menu-button`,
                                                        },
                                                        {
                                                            default: u(() => [
                                                                V(
                                                                    Tu,
                                                                    {
                                                                        user: n.value,
                                                                    },
                                                                    null,
                                                                    8,
                                                                    [`user`],
                                                                ),
                                                                V(L(Nc), {
                                                                    class: `ml-auto size-4`,
                                                                }),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        V(
                                            L(uu),
                                            {
                                                class: `w-(--reka-dropdown-menu-trigger-width) min-w-56 rounded-lg`,
                                                side: L(r)
                                                    ? `bottom`
                                                    : L(i) === `collapsed`
                                                      ? `left`
                                                      : `bottom`,
                                                align: `end`,
                                                'side-offset': 4,
                                            },
                                            {
                                                default: u(() => [
                                                    V(
                                                        Fu,
                                                        { user: n.value },
                                                        null,
                                                        8,
                                                        [`user`],
                                                    ),
                                                ]),
                                                _: 1,
                                            },
                                            8,
                                            [`side`],
                                        ),
                                    ]),
                                    _: 1,
                                }),
                            ]),
                            _: 1,
                        }),
                    ]),
                    _: 1,
                })
            );
        },
    }),
    Lu = F({
        __name: `AppSidebar`,
        setup(e) {
            let t = [{ title: `Dashboard`, href: Q(), icon: Lc }],
                n = [
                    {
                        title: `Repository`,
                        href: `https://github.com/laravel/vue-starter-kit`,
                        icon: Fc,
                    },
                    {
                        title: `Documentation`,
                        href: `https://laravel.com/docs/starter-kits#vue`,
                        icon: jc,
                    },
                ];
            return (e, r) => (
                j(),
                M(
                    D,
                    null,
                    [
                        V(
                            L(jl),
                            { collapsible: `icon`, variant: `inset` },
                            {
                                default: u(() => [
                                    V(L(Ll), null, {
                                        default: u(() => [
                                            V(L(zl), null, {
                                                default: u(() => [
                                                    V(L(Gl), null, {
                                                        default: u(() => [
                                                            V(
                                                                L(Wl),
                                                                {
                                                                    size: `lg`,
                                                                    'as-child': ``,
                                                                },
                                                                {
                                                                    default: u(
                                                                        () => [
                                                                            V(
                                                                                L(
                                                                                    bt,
                                                                                ),
                                                                                {
                                                                                    href: L(
                                                                                        Q,
                                                                                    )(),
                                                                                },
                                                                                {
                                                                                    default:
                                                                                        u(
                                                                                            () => [
                                                                                                V(
                                                                                                    nu,
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                    _: 1,
                                                                                },
                                                                                8,
                                                                                [
                                                                                    `href`,
                                                                                ],
                                                                            ),
                                                                        ],
                                                                    ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ]),
                                                        _: 1,
                                                    }),
                                                ]),
                                                _: 1,
                                            }),
                                        ]),
                                        _: 1,
                                    }),
                                    V(L(Ml), null, {
                                        default: u(() => [V(cu, { items: t })]),
                                        _: 1,
                                    }),
                                    V(L(Nl), null, {
                                        default: u(() => [
                                            V(iu, { items: n }),
                                            V(Iu),
                                        ]),
                                        _: 1,
                                    }),
                                ]),
                                _: 1,
                            },
                        ),
                        P(e.$slots, `default`),
                    ],
                    64,
                )
            );
        },
    }),
    Ru = F({
        __name: `Breadcrumb`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `nav`,
                    {
                        'aria-label': `breadcrumb`,
                        'data-slot': `breadcrumb`,
                        class: H(t.class),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    zu = F({
        __name: `BreadcrumbItem`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `li`,
                    {
                        'data-slot': `breadcrumb-item`,
                        class: H(
                            L(K)(`inline-flex items-center gap-1.5`, t.class),
                        ),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Bu = F({
        __name: `BreadcrumbLink`,
        props: {
            asChild: { type: Boolean },
            as: { default: `a` },
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(e) {
            let t = e;
            return (n, r) => (
                j(),
                O(
                    L(Z),
                    {
                        'data-slot': `breadcrumb-link`,
                        as: e.as,
                        'as-child': e.asChild,
                        class: H(
                            L(K)(
                                `hover:text-foreground transition-colors`,
                                t.class,
                            ),
                        ),
                    },
                    { default: u(() => [P(n.$slots, `default`)]), _: 3 },
                    8,
                    [`as`, `as-child`, `class`],
                )
            );
        },
    }),
    Vu = F({
        __name: `BreadcrumbList`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `ol`,
                    {
                        'data-slot': `breadcrumb-list`,
                        class: H(
                            L(K)(
                                `text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5`,
                                t.class,
                            ),
                        ),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Hu = F({
        __name: `BreadcrumbPage`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `span`,
                    {
                        'data-slot': `breadcrumb-page`,
                        role: `link`,
                        'aria-disabled': `true`,
                        'aria-current': `page`,
                        class: H(L(K)(`text-foreground font-normal`, t.class)),
                    },
                    [P(e.$slots, `default`)],
                    2,
                )
            );
        },
    }),
    Uu = F({
        __name: `BreadcrumbSeparator`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                M(
                    `li`,
                    {
                        'data-slot': `breadcrumb-separator`,
                        role: `presentation`,
                        'aria-hidden': `true`,
                        class: H(L(K)(`[&>svg]:size-3.5`, t.class)),
                    },
                    [P(e.$slots, `default`, {}, () => [V(L(Mc))])],
                    2,
                )
            );
        },
    }),
    Wu = F({
        __name: `Breadcrumbs`,
        props: { breadcrumbs: {} },
        setup(e) {
            return (t, n) => (
                j(),
                O(L(Ru), null, {
                    default: u(() => [
                        V(L(Vu), null, {
                            default: u(() => [
                                (j(!0),
                                M(
                                    D,
                                    null,
                                    Ve(
                                        e.breadcrumbs,
                                        (t, n) => (
                                            j(),
                                            M(
                                                D,
                                                { key: n },
                                                [
                                                    V(
                                                        L(zu),
                                                        null,
                                                        {
                                                            default: u(() => [
                                                                n ===
                                                                e.breadcrumbs
                                                                    .length -
                                                                    1
                                                                    ? (j(),
                                                                      O(
                                                                          L(Hu),
                                                                          {
                                                                              key: 0,
                                                                          },
                                                                          {
                                                                              default:
                                                                                  u(
                                                                                      () => [
                                                                                          It(
                                                                                              U(
                                                                                                  t.title,
                                                                                              ),
                                                                                              1,
                                                                                          ),
                                                                                      ],
                                                                                  ),
                                                                              _: 2,
                                                                          },
                                                                          1024,
                                                                      ))
                                                                    : (j(),
                                                                      O(
                                                                          L(Bu),
                                                                          {
                                                                              key: 1,
                                                                              'as-child': ``,
                                                                          },
                                                                          {
                                                                              default:
                                                                                  u(
                                                                                      () => [
                                                                                          V(
                                                                                              L(
                                                                                                  bt,
                                                                                              ),
                                                                                              {
                                                                                                  href: t.href,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      u(
                                                                                                          () => [
                                                                                                              It(
                                                                                                                  U(
                                                                                                                      t.title,
                                                                                                                  ),
                                                                                                                  1,
                                                                                                              ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1032,
                                                                                              [
                                                                                                  `href`,
                                                                                              ],
                                                                                          ),
                                                                                      ],
                                                                                  ),
                                                                              _: 2,
                                                                          },
                                                                          1024,
                                                                      )),
                                                            ]),
                                                            _: 2,
                                                        },
                                                        1024,
                                                    ),
                                                    n ===
                                                    e.breadcrumbs.length - 1
                                                        ? N(``, !0)
                                                        : (j(),
                                                          O(L(Uu), { key: 0 })),
                                                ],
                                                64,
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                            ]),
                            _: 1,
                        }),
                    ]),
                    _: 1,
                })
            );
        },
    }),
    Gu = {
        class: `border-sidebar-border/70 flex h-16 shrink-0 items-center gap-2 border-b px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4`,
    },
    Ku = { class: `flex items-center gap-2` },
    qu = F({
        __name: `AppSidebarHeader`,
        props: { breadcrumbs: { default: () => [] } },
        setup(e) {
            return (t, n) => (
                j(),
                M(`header`, Gu, [
                    B(`div`, Ku, [
                        V(L(Yl), { class: `-ml-1` }),
                        e.breadcrumbs && e.breadcrumbs.length > 0
                            ? (j(),
                              O(
                                  Wu,
                                  { key: 0, breadcrumbs: e.breadcrumbs },
                                  null,
                                  8,
                                  [`breadcrumbs`],
                              ))
                            : N(``, !0),
                    ]),
                ])
            );
        },
    }),
    Ju = 1,
    Yu = new (class {
        subscribers;
        toasts;
        dismissedToasts;
        constructor() {
            ((this.subscribers = []),
                (this.toasts = []),
                (this.dismissedToasts = new Set()));
        }
        subscribe = (e) => (
            this.subscribers.push(e),
            () => {
                let t = this.subscribers.indexOf(e);
                this.subscribers.splice(t, 1);
            }
        );
        publish = (e) => {
            this.subscribers.forEach((t) => t(e));
        };
        addToast = (e) => {
            (this.publish(e), (this.toasts = [...this.toasts, e]));
        };
        create = (e) => {
            let { message: t, ...n } = e,
                r =
                    typeof e.id == `number` || (e.id && e.id?.length > 0)
                        ? e.id
                        : Ju++,
                i = this.toasts.find((e) => e.id === r),
                a = e.dismissible === void 0 || e.dismissible;
            return (
                this.dismissedToasts.has(r) && this.dismissedToasts.delete(r),
                i
                    ? (this.toasts = this.toasts.map((n) =>
                          n.id === r
                              ? (this.publish({ ...n, ...e, id: r, title: t }),
                                { ...n, ...e, id: r, dismissible: a, title: t })
                              : n,
                      ))
                    : this.addToast({ title: t, ...n, dismissible: a, id: r }),
                r
            );
        };
        dismiss = (e) => (
            e
                ? (this.dismissedToasts.add(e),
                  requestAnimationFrame(() =>
                      this.subscribers.forEach((t) =>
                          t({ id: e, dismiss: !0 }),
                      ),
                  ))
                : this.toasts.forEach((e) => {
                      this.subscribers.forEach((t) =>
                          t({ id: e.id, dismiss: !0 }),
                      );
                  }),
            e
        );
        message = (e, t) => this.create({ ...t, message: e, type: `default` });
        error = (e, t) => this.create({ ...t, type: `error`, message: e });
        success = (e, t) => this.create({ ...t, type: `success`, message: e });
        info = (e, t) => this.create({ ...t, type: `info`, message: e });
        warning = (e, t) => this.create({ ...t, type: `warning`, message: e });
        loading = (e, t) => this.create({ ...t, type: `loading`, message: e });
        promise = (e, t) => {
            if (!t) return;
            let n;
            t.loading !== void 0 &&
                (n = this.create({
                    ...t,
                    promise: e,
                    type: `loading`,
                    message: t.loading,
                    description:
                        typeof t.description == `function`
                            ? void 0
                            : t.description,
                }));
            let r = Promise.resolve(e instanceof Function ? e() : e),
                i = n !== void 0,
                a,
                o = r
                    .then(async (e) => {
                        if (((a = [`resolve`, e]), m(e)))
                            ((i = !1),
                                this.create({
                                    id: n,
                                    type: `default`,
                                    message: e,
                                }));
                        else if (Zu(e) && !e.ok) {
                            i = !1;
                            let r =
                                    typeof t.error == `function`
                                        ? await t.error(
                                              `HTTP error! status: ${e.status}`,
                                          )
                                        : t.error,
                                a =
                                    typeof t.description == `function`
                                        ? await t.description(
                                              `HTTP error! status: ${e.status}`,
                                          )
                                        : t.description,
                                o =
                                    typeof r == `object` && !m(r)
                                        ? r
                                        : { message: r || ``, id: n || `` };
                            this.create({
                                id: n,
                                type: `error`,
                                description: a,
                                ...o,
                            });
                        } else if (e instanceof Error) {
                            i = !1;
                            let r =
                                    typeof t.error == `function`
                                        ? await t.error(e)
                                        : t.error,
                                a =
                                    typeof t.description == `function`
                                        ? await t.description(e)
                                        : t.description,
                                o =
                                    typeof r == `object` && !m(r)
                                        ? r
                                        : { message: r || ``, id: n || `` };
                            this.create({
                                id: n,
                                type: `error`,
                                description: a,
                                ...o,
                            });
                        } else if (t.success !== void 0) {
                            i = !1;
                            let r =
                                    typeof t.success == `function`
                                        ? await t.success(e)
                                        : t.success,
                                a =
                                    typeof t.description == `function`
                                        ? await t.description(e)
                                        : t.description,
                                o =
                                    typeof r == `object` && !m(r)
                                        ? r
                                        : { message: r || ``, id: n || `` };
                            this.create({
                                id: n,
                                type: `success`,
                                description: a,
                                ...o,
                            });
                        }
                    })
                    .catch(async (e) => {
                        if (((a = [`reject`, e]), t.error !== void 0)) {
                            i = !1;
                            let r =
                                    typeof t.error == `function`
                                        ? await t.error(e)
                                        : t.error,
                                a =
                                    typeof t.description == `function`
                                        ? await t.description(e)
                                        : t.description,
                                o =
                                    typeof r == `object` && !m(r)
                                        ? r
                                        : { message: r || ``, id: n || `` };
                            this.create({
                                id: n,
                                type: `error`,
                                description: a,
                                ...o,
                            });
                        }
                    })
                    .finally(() => {
                        (i && (this.dismiss(n), (n = void 0)), t.finally?.());
                    }),
                s = () =>
                    new Promise((e, t) =>
                        o
                            .then(() => (a[0] === `reject` ? t(a[1]) : e(a[1])))
                            .catch(t),
                    );
            return typeof n != `string` && typeof n != `number`
                ? { unwrap: s }
                : Object.assign(n, { unwrap: s });
        };
        custom = (e, t) => {
            let n = t?.id || Ju++,
                r = this.toasts.find((e) => e.id === n),
                i = t?.dismissible === void 0 || t.dismissible;
            return (
                this.dismissedToasts.has(n) && this.dismissedToasts.delete(n),
                r
                    ? (this.toasts = this.toasts.map((r) =>
                          r.id === n
                              ? (this.publish({
                                    ...r,
                                    component: e,
                                    dismissible: i,
                                    id: n,
                                    ...t,
                                }),
                                {
                                    ...r,
                                    component: e,
                                    dismissible: i,
                                    id: n,
                                    ...t,
                                })
                              : r,
                      ))
                    : this.addToast({
                          component: e,
                          dismissible: i,
                          id: n,
                          ...t,
                      }),
                n
            );
        };
        getActiveToasts = () =>
            this.toasts.filter((e) => !this.dismissedToasts.has(e.id));
    })();
function Xu(e, t) {
    let n = t?.id || Ju++;
    return (Yu.create({ message: e, id: n, type: `default`, ...t }), n);
}
var Zu = (e) =>
        e &&
        typeof e == `object` &&
        `ok` in e &&
        typeof e.ok == `boolean` &&
        `status` in e &&
        typeof e.status == `number`,
    Qu = Object.assign(
        Xu,
        {
            success: Yu.success,
            info: Yu.info,
            warning: Yu.warning,
            error: Yu.error,
            custom: Yu.custom,
            message: Yu.message,
            promise: Yu.promise,
            dismiss: Yu.dismiss,
            loading: Yu.loading,
        },
        { getHistory: () => Yu.toasts, getToasts: () => Yu.getActiveToasts() },
    );
function $u(e) {
    return e.label !== void 0;
}
var ed = 3,
    td = `24px`,
    nd = `16px`,
    rd = 4e3,
    id = 356,
    ad = 14,
    od = 45,
    sd = 200;
function cd() {
    let e = k(!1);
    return (
        G(() => {
            let t = () => {
                e.value = document.hidden;
            };
            return (
                document.addEventListener(`visibilitychange`, t),
                () => window.removeEventListener(`visibilitychange`, t)
            );
        }),
        { isDocumentHidden: e }
    );
}
function ld(...e) {
    return e.filter(Boolean).join(` `);
}
function ud(e) {
    let [t, n] = e.split(`-`),
        r = [];
    return (t && r.push(t), n && r.push(n), r);
}
function dd(e, t) {
    let n = {};
    return (
        [e, t].forEach((e, t) => {
            let r = t === 1,
                i = r ? `--mobile-offset` : `--offset`,
                a = r ? nd : td;
            function o(e) {
                [`top`, `right`, `bottom`, `left`].forEach((t) => {
                    n[`${i}-${t}`] = typeof e == `number` ? `${e}px` : e;
                });
            }
            typeof e == `number` || typeof e == `string`
                ? o(e)
                : typeof e == `object`
                  ? [`top`, `right`, `bottom`, `left`].forEach((t) => {
                        e[t] === void 0
                            ? (n[`${i}-${t}`] = a)
                            : (n[`${i}-${t}`] =
                                  typeof e[t] == `number` ? `${e[t]}px` : e[t]);
                    })
                  : o(a);
        }),
        n
    );
}
var fd = [
        `data-rich-colors`,
        `data-styled`,
        `data-mounted`,
        `data-promise`,
        `data-swiped`,
        `data-removed`,
        `data-visible`,
        `data-y-position`,
        `data-x-position`,
        `data-index`,
        `data-front`,
        `data-swiping`,
        `data-dismissible`,
        `data-type`,
        `data-invert`,
        `data-swipe-out`,
        `data-swipe-direction`,
        `data-expanded`,
        `data-testid`,
    ],
    pd = [`aria-label`, `data-disabled`, `data-close-button-position`],
    md = F({
        __name: `Toast`,
        props: {
            toast: {},
            toasts: {},
            index: {},
            swipeDirections: {},
            expanded: { type: Boolean },
            invert: { type: Boolean },
            heights: {},
            gap: {},
            position: {},
            closeButtonPosition: {},
            visibleToasts: {},
            expandByDefault: { type: Boolean },
            closeButton: { type: Boolean },
            interacting: { type: Boolean },
            style: {},
            cancelButtonStyle: {},
            actionButtonStyle: {},
            duration: {},
            class: {},
            unstyled: { type: Boolean },
            descriptionClass: {},
            loadingIcon: {},
            classes: {},
            icons: {},
            closeButtonAriaLabel: {},
            defaultRichColors: { type: Boolean },
        },
        emits: [`update:heights`, `update:height`, `removeToast`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = k(null),
                o = k(null),
                s = k(!1),
                c = k(!1),
                l = k(!1),
                u = k(!1),
                d = k(!1),
                f = k(0),
                p = k(0),
                m = k(n.toast.duration || n.duration || rd),
                h = k(null),
                g = k(null),
                _ = A(() => n.index === 0),
                v = A(() => n.index + 1 <= n.visibleToasts),
                y = A(() => n.toast.type),
                b = A(() => n.toast.dismissible !== !1),
                x = A(() => n.toast.class || ``),
                S = A(() => n.descriptionClass || ``),
                C = A(() => {
                    let e = n.toast.position || n.position,
                        t = n.heights
                            .filter((t) => t.position === e)
                            .findIndex((e) => e.toastId === n.toast.id);
                    return t >= 0 ? t : 0;
                }),
                w = A(() => {
                    let e = n.toast.position || n.position;
                    return n.heights
                        .filter((t) => t.position === e)
                        .reduce(
                            (e, t, n) => (n >= C.value ? e : e + t.height),
                            0,
                        );
                }),
                T = A(() => C.value * n.gap + w.value || 0),
                E = A(() => n.toast.closeButton ?? n.closeButton),
                ee = A(() => n.toast.duration || n.duration || rd),
                te = k(0),
                ne = k(0),
                re = k(null),
                ie = A(() => n.position.split(`-`)),
                ae = A(() => ie.value[0]),
                oe = A(() => ie.value[1]),
                se = A(() => typeof n.toast.title != `string`),
                ce = A(() => typeof n.toast.description != `string`),
                { isDocumentHidden: le } = cd(),
                ue = A(() => y.value && y.value === `loading`);
            (Te(() => {
                ((s.value = !0), (m.value = ee.value));
            }),
                G(async () => {
                    if (!s.value || !g.value) return;
                    await R();
                    let e = g.value,
                        t = e.style.height;
                    e.style.height = `auto`;
                    let i = e.getBoundingClientRect().height;
                    ((e.style.height = t),
                        (p.value = i),
                        r(`update:height`, {
                            toastId: n.toast.id,
                            height: i,
                            position: n.toast.position || n.position,
                        }));
                }));
            function de() {
                ((c.value = !0),
                    (f.value = T.value),
                    setTimeout(() => {
                        r(`removeToast`, n.toast);
                    }, sd));
            }
            function fe() {
                if (ue.value || !b.value) return {};
                (de(), n.toast.onDismiss?.(n.toast));
            }
            function pe(e) {
                e.button !== 2 &&
                    (ue.value ||
                        !b.value ||
                        ((h.value = new Date()),
                        (f.value = T.value),
                        e.target.setPointerCapture(e.pointerId),
                        e.target.tagName !== `BUTTON` &&
                            ((l.value = !0),
                            (re.value = { x: e.clientX, y: e.clientY }))));
            }
            function me() {
                if (u.value || !b.value) return;
                re.value = null;
                let e = Number(
                        g.value?.style
                            .getPropertyValue(`--swipe-amount-x`)
                            .replace(`px`, ``) || 0,
                    ),
                    t = Number(
                        g.value?.style
                            .getPropertyValue(`--swipe-amount-y`)
                            .replace(`px`, ``) || 0,
                    ),
                    r = new Date().getTime() - (h.value?.getTime() || 0),
                    a = i.value === `x` ? e : t,
                    s = Math.abs(a) / r;
                if (Math.abs(a) >= od || s > 0.11) {
                    ((f.value = T.value),
                        n.toast.onDismiss?.(n.toast),
                        i.value === `x`
                            ? (o.value = e > 0 ? `right` : `left`)
                            : (o.value = t > 0 ? `down` : `up`),
                        de(),
                        (u.value = !0));
                    return;
                }
                (g.value?.style.setProperty(`--swipe-amount-x`, `0px`),
                    g.value?.style.setProperty(`--swipe-amount-y`, `0px`),
                    (d.value = !1),
                    (l.value = !1),
                    (i.value = null));
            }
            function he(e) {
                if (
                    !re.value ||
                    !b.value ||
                    (window?.getSelection()?.toString()?.length ?? !1)
                )
                    return;
                let t = e.clientY - re.value.y,
                    r = e.clientX - re.value.x,
                    a = n.swipeDirections ?? ud(n.position);
                !i.value &&
                    (Math.abs(r) > 1 || Math.abs(t) > 1) &&
                    (i.value = Math.abs(r) > Math.abs(t) ? `x` : `y`);
                let o = { x: 0, y: 0 },
                    s = (e) => 1 / (1.5 + Math.abs(e) / 20);
                if (i.value === `y`) {
                    if (a.includes(`top`) || a.includes(`bottom`)) {
                        if (
                            (a.includes(`top`) && t < 0) ||
                            (a.includes(`bottom`) && t > 0)
                        )
                            o.y = t;
                        else {
                            let e = t * s(t);
                            o.y = Math.abs(e) < Math.abs(t) ? e : t;
                        }
                    }
                } else if (
                    i.value === `x` &&
                    (a.includes(`left`) || a.includes(`right`))
                ) {
                    if (
                        (a.includes(`left`) && r < 0) ||
                        (a.includes(`right`) && r > 0)
                    )
                        o.x = r;
                    else {
                        let e = r * s(r);
                        o.x = Math.abs(e) < Math.abs(r) ? e : r;
                    }
                }
                ((Math.abs(o.x) > 0 || Math.abs(o.y) > 0) && (d.value = !0),
                    g.value?.style.setProperty(`--swipe-amount-x`, `${o.x}px`),
                    g.value?.style.setProperty(`--swipe-amount-y`, `${o.y}px`));
            }
            (Te(() => {
                if (((s.value = !0), !g.value)) return;
                let e = g.value.getBoundingClientRect().height;
                p.value = e;
                let t = [
                    {
                        toastId: n.toast.id,
                        height: e,
                        position: n.toast.position,
                    },
                    ...n.heights,
                ];
                r(`update:heights`, t);
            }),
                ye(() => {
                    g.value && r(`removeToast`, n.toast);
                }),
                G((e) => {
                    if (
                        (n.toast.promise && y.value === `loading`) ||
                        n.toast.duration === 1 / 0 ||
                        n.toast.type === `loading`
                    )
                        return;
                    let t;
                    (n.expanded || n.interacting || le.value
                        ? (() => {
                              if (ne.value < te.value) {
                                  let e = new Date().getTime() - te.value;
                                  m.value -= e;
                              }
                              ne.value = new Date().getTime();
                          })()
                        : m.value !== 1 / 0 &&
                          ((te.value = new Date().getTime()),
                          (t = setTimeout(() => {
                              (n.toast.onAutoClose?.(n.toast), de());
                          }, m.value))),
                        e(() => {
                            clearTimeout(t);
                        }));
                }),
                W(
                    () => n.toast.delete,
                    (e) => {
                        e !== void 0 &&
                            e &&
                            (de(), n.toast.onDismiss?.(n.toast));
                    },
                    { deep: !0 },
                ));
            function ge() {
                ((l.value = !1), (i.value = null), (re.value = null));
            }
            return (e, t) => (
                j(),
                M(
                    `li`,
                    {
                        tabindex: `0`,
                        ref_key: `toastRef`,
                        ref: g,
                        class: H(
                            L(ld)(
                                n.class,
                                x.value,
                                e.classes?.toast,
                                e.toast.classes?.toast,
                                e.classes?.[y.value],
                                e.toast?.classes?.[y.value],
                            ),
                        ),
                        'data-sonner-toast': ``,
                        'data-rich-colors':
                            e.toast.richColors ?? e.defaultRichColors,
                        'data-styled': !(
                            e.toast.component ||
                            e.toast?.unstyled ||
                            e.unstyled
                        ),
                        'data-mounted': s.value,
                        'data-promise': !!e.toast.promise,
                        'data-swiped': d.value,
                        'data-removed': c.value,
                        'data-visible': v.value,
                        'data-y-position': ae.value,
                        'data-x-position': oe.value,
                        'data-index': e.index,
                        'data-front': _.value,
                        'data-swiping': l.value,
                        'data-dismissible': b.value,
                        'data-type': y.value,
                        'data-invert': e.toast.invert || e.invert,
                        'data-swipe-out': u.value,
                        'data-swipe-direction': o.value,
                        'data-expanded': !!(
                            e.expanded ||
                            (e.expandByDefault && s.value)
                        ),
                        'data-testid': e.toast.testId,
                        style: At({
                            '--index': e.index,
                            '--toasts-before': e.index,
                            '--z-index': e.toasts.length - e.index,
                            '--offset': `${c.value ? f.value : T.value}px`,
                            '--initial-height': e.expandByDefault
                                ? `auto`
                                : `${p.value}px`,
                            ...e.style,
                            ...n.toast.style,
                        }),
                        onDragend: ge,
                        onPointerdown: pe,
                        onPointerup: me,
                        onPointermove: he,
                    },
                    [
                        E.value && !e.toast.component && y.value !== `loading`
                            ? (j(),
                              M(
                                  `button`,
                                  {
                                      key: 0,
                                      'aria-label':
                                          e.closeButtonAriaLabel ||
                                          `Close toast`,
                                      'data-disabled': ue.value,
                                      'data-close-button': `true`,
                                      'data-close-button-position':
                                          e.closeButtonPosition,
                                      class: H(
                                          L(ld)(
                                              e.classes?.closeButton,
                                              e.toast?.classes?.closeButton,
                                          ),
                                      ),
                                      onClick: fe,
                                  },
                                  [
                                      e.icons?.close
                                          ? (j(),
                                            O(st(e.icons?.close), { key: 0 }))
                                          : P(e.$slots, `close-icon`, {
                                                key: 1,
                                            }),
                                  ],
                                  10,
                                  pd,
                              ))
                            : N(`v-if`, !0),
                        e.toast.component
                            ? (j(),
                              O(
                                  st(e.toast.component),
                                  a({ key: 1 }, e.toast.componentProps, {
                                      onCloseToast: fe,
                                      isPaused:
                                          e.$props.expanded ||
                                          e.$props.interacting ||
                                          L(le),
                                  }),
                                  null,
                                  16,
                                  [`isPaused`],
                              ))
                            : (j(),
                              M(
                                  D,
                                  { key: 2 },
                                  [
                                      y.value !== 'default' ||
                                      e.toast.icon ||
                                      e.toast.promise
                                          ? (j(),
                                            M(
                                                `div`,
                                                {
                                                    key: 0,
                                                    'data-icon': ``,
                                                    class: H(
                                                        L(ld)(
                                                            e.classes?.icon,
                                                            e.toast?.classes
                                                                ?.icon,
                                                        ),
                                                    ),
                                                },
                                                [
                                                    e.toast.icon
                                                        ? (j(),
                                                          O(st(e.toast.icon), {
                                                              key: 0,
                                                          }))
                                                        : (j(),
                                                          M(
                                                              D,
                                                              { key: 1 },
                                                              [
                                                                  y.value ===
                                                                  `loading`
                                                                      ? P(
                                                                            e.$slots,
                                                                            `loading-icon`,
                                                                            {
                                                                                key: 0,
                                                                            },
                                                                        )
                                                                      : y.value ===
                                                                          `success`
                                                                        ? P(
                                                                              e.$slots,
                                                                              `success-icon`,
                                                                              {
                                                                                  key: 1,
                                                                              },
                                                                          )
                                                                        : y.value ===
                                                                            `error`
                                                                          ? P(
                                                                                e.$slots,
                                                                                `error-icon`,
                                                                                {
                                                                                    key: 2,
                                                                                },
                                                                            )
                                                                          : y.value ===
                                                                              `warning`
                                                                            ? P(
                                                                                  e.$slots,
                                                                                  `warning-icon`,
                                                                                  {
                                                                                      key: 3,
                                                                                  },
                                                                              )
                                                                            : y.value ===
                                                                                `info`
                                                                              ? P(
                                                                                    e.$slots,
                                                                                    `info-icon`,
                                                                                    {
                                                                                        key: 4,
                                                                                    },
                                                                                )
                                                                              : N(
                                                                                    `v-if`,
                                                                                    !0,
                                                                                ),
                                                              ],
                                                              64,
                                                          )),
                                                ],
                                                2,
                                            ))
                                          : N(`v-if`, !0),
                                      B(
                                          `div`,
                                          {
                                              'data-content': ``,
                                              class: H(
                                                  L(ld)(
                                                      e.classes?.content,
                                                      e.toast?.classes?.content,
                                                  ),
                                              ),
                                          },
                                          [
                                              B(
                                                  `div`,
                                                  {
                                                      'data-title': ``,
                                                      class: H(
                                                          L(ld)(
                                                              e.classes?.title,
                                                              e.toast.classes
                                                                  ?.title,
                                                          ),
                                                      ),
                                                  },
                                                  [
                                                      se.value
                                                          ? (j(),
                                                            O(
                                                                st(
                                                                    e.toast
                                                                        .title,
                                                                ),
                                                                I(
                                                                    a(
                                                                        {
                                                                            key: 0,
                                                                        },
                                                                        e.toast
                                                                            .componentProps,
                                                                    ),
                                                                ),
                                                                null,
                                                                16,
                                                            ))
                                                          : (j(),
                                                            M(
                                                                D,
                                                                { key: 1 },
                                                                [
                                                                    It(
                                                                        U(
                                                                            e
                                                                                .toast
                                                                                .title,
                                                                        ),
                                                                        1,
                                                                    ),
                                                                ],
                                                                64,
                                                            )),
                                                  ],
                                                  2,
                                              ),
                                              e.toast.description
                                                  ? (j(),
                                                    M(
                                                        `div`,
                                                        {
                                                            key: 0,
                                                            'data-description': ``,
                                                            class: H(
                                                                L(ld)(
                                                                    e.descriptionClass,
                                                                    S.value,
                                                                    e.classes
                                                                        ?.description,
                                                                    e.toast
                                                                        .classes
                                                                        ?.description,
                                                                ),
                                                            ),
                                                        },
                                                        [
                                                            ce.value
                                                                ? (j(),
                                                                  O(
                                                                      st(
                                                                          e
                                                                              .toast
                                                                              .description,
                                                                      ),
                                                                      I(
                                                                          a(
                                                                              {
                                                                                  key: 0,
                                                                              },
                                                                              e
                                                                                  .toast
                                                                                  .componentProps,
                                                                          ),
                                                                      ),
                                                                      null,
                                                                      16,
                                                                  ))
                                                                : (j(),
                                                                  M(
                                                                      D,
                                                                      {
                                                                          key: 1,
                                                                      },
                                                                      [
                                                                          It(
                                                                              U(
                                                                                  e
                                                                                      .toast
                                                                                      .description,
                                                                              ),
                                                                              1,
                                                                          ),
                                                                      ],
                                                                      64,
                                                                  )),
                                                        ],
                                                        2,
                                                    ))
                                                  : N(`v-if`, !0),
                                          ],
                                          2,
                                      ),
                                      e.toast.cancel
                                          ? (j(),
                                            M(
                                                `button`,
                                                {
                                                    key: 1,
                                                    style: At(
                                                        e.toast
                                                            .cancelButtonStyle ||
                                                            e.cancelButtonStyle,
                                                    ),
                                                    class: H(
                                                        L(ld)(
                                                            e.classes
                                                                ?.cancelButton,
                                                            e.toast.classes
                                                                ?.cancelButton,
                                                        ),
                                                    ),
                                                    'data-button': ``,
                                                    'data-cancel': ``,
                                                    onClick: (t[0] ||= (t) => {
                                                        L($u)(e.toast.cancel) &&
                                                            b.value &&
                                                            (e.toast.cancel.onClick?.(
                                                                t,
                                                            ),
                                                            de());
                                                    }),
                                                },
                                                U(
                                                    L($u)(e.toast.cancel)
                                                        ? e.toast.cancel?.label
                                                        : e.toast.cancel,
                                                ),
                                                7,
                                            ))
                                          : N(`v-if`, !0),
                                      e.toast.action
                                          ? (j(),
                                            M(
                                                `button`,
                                                {
                                                    key: 2,
                                                    style: At(
                                                        e.toast
                                                            .actionButtonStyle ||
                                                            e.actionButtonStyle,
                                                    ),
                                                    class: H(
                                                        L(ld)(
                                                            e.classes
                                                                ?.actionButton,
                                                            e.toast.classes
                                                                ?.actionButton,
                                                        ),
                                                    ),
                                                    'data-button': ``,
                                                    'data-action': ``,
                                                    onClick: (t[1] ||= (t) => {
                                                        L($u)(e.toast.action) &&
                                                            (e.toast.action.onClick?.(
                                                                t,
                                                            ),
                                                            !t.defaultPrevented &&
                                                                de());
                                                    }),
                                                },
                                                U(
                                                    L($u)(e.toast.action)
                                                        ? e.toast.action?.label
                                                        : e.toast.action,
                                                ),
                                                7,
                                            ))
                                          : N(`v-if`, !0),
                                  ],
                                  64,
                              )),
                    ],
                    46,
                    fd,
                )
            );
        },
    }),
    hd = (e, t) => {
        let n = e.__vccOpts || e;
        for (let [e, r] of t) n[e] = r;
        return n;
    },
    gd = {},
    _d = {
        xmlns: `http://www.w3.org/2000/svg`,
        width: `12`,
        height: `12`,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        'stoke-width': `1.5`,
        'stroke-linecap': `round`,
        'stroke-linejoin': `round`,
    };
function vd(e, t) {
    return (
        j(),
        M(
            `svg`,
            _d,
            (t[0] ||= [
                B(`line`, { x1: `18`, y1: `6`, x2: `6`, y2: `18` }, null, -1),
                B(`line`, { x1: `6`, y1: `6`, x2: `18`, y2: `18` }, null, -1),
            ]),
        )
    );
}
var yd = hd(gd, [[`render`, vd]]),
    bd = [`data-visible`],
    xd = { class: `sonner-spinner` },
    Sd = F({
        __name: `Loader`,
        props: { visible: { type: Boolean } },
        setup(e) {
            let t = Array(12).fill(0);
            return (e, n) => (
                j(),
                M(
                    `div`,
                    {
                        class: `sonner-loading-wrapper`,
                        'data-visible': e.visible,
                    },
                    [
                        B(`div`, xd, [
                            (j(!0),
                            M(
                                D,
                                null,
                                Ve(
                                    L(t),
                                    (e) => (
                                        j(),
                                        M(`div`, {
                                            key: `spinner-bar-${e}`,
                                            class: `sonner-loading-bar`,
                                        })
                                    ),
                                ),
                                128,
                            )),
                        ]),
                    ],
                    8,
                    bd,
                )
            );
        },
    }),
    Cd = {},
    wd = {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 20 20`,
        fill: `currentColor`,
        height: `20`,
        width: `20`,
    };
function Td(e, t) {
    return (
        j(),
        M(
            `svg`,
            wd,
            (t[0] ||= [
                B(
                    `path`,
                    {
                        'fill-rule': `evenodd`,
                        d: `M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z`,
                        'clip-rule': `evenodd`,
                    },
                    null,
                    -1,
                ),
            ]),
        )
    );
}
var Ed = hd(Cd, [[`render`, Td]]),
    Dd = {},
    Od = {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 20 20`,
        fill: `currentColor`,
        height: `20`,
        width: `20`,
    };
function kd(e, t) {
    return (
        j(),
        M(
            `svg`,
            Od,
            (t[0] ||= [
                B(
                    `path`,
                    {
                        'fill-rule': `evenodd`,
                        d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z`,
                        'clip-rule': `evenodd`,
                    },
                    null,
                    -1,
                ),
            ]),
        )
    );
}
var Ad = hd(Dd, [[`render`, kd]]),
    jd = {},
    Md = {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 24 24`,
        fill: `currentColor`,
        height: `20`,
        width: `20`,
    };
function Nd(e, t) {
    return (
        j(),
        M(
            `svg`,
            Md,
            (t[0] ||= [
                B(
                    `path`,
                    {
                        'fill-rule': `evenodd`,
                        d: `M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z`,
                        'clip-rule': `evenodd`,
                    },
                    null,
                    -1,
                ),
            ]),
        )
    );
}
var Pd = hd(jd, [[`render`, Nd]]),
    Fd = {},
    Id = {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 20 20`,
        fill: `currentColor`,
        height: `20`,
        width: `20`,
    };
function Ld(e, t) {
    return (
        j(),
        M(
            `svg`,
            Id,
            (t[0] ||= [
                B(
                    `path`,
                    {
                        'fill-rule': `evenodd`,
                        d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z`,
                        'clip-rule': `evenodd`,
                    },
                    null,
                    -1,
                ),
            ]),
        )
    );
}
var Rd = hd(Fd, [[`render`, Ld]]),
    zd = [`aria-label`],
    Bd = [
        `data-sonner-theme`,
        `dir`,
        `data-theme`,
        `data-rich-colors`,
        `data-y-position`,
        `data-x-position`,
    ],
    Vd = typeof window < `u` && typeof document < `u`;
function Hd() {
    if (typeof window > `u` || typeof document > `u`) return `ltr`;
    let e = document.documentElement.getAttribute(`dir`);
    return e === `auto` || !e
        ? window.getComputedStyle(document.documentElement).direction
        : e;
}
var Ud = F({
        name: `Toaster`,
        inheritAttrs: !1,
        __name: `Toaster`,
        props: {
            id: {},
            invert: { type: Boolean, default: !1 },
            theme: { default: `light` },
            position: { default: `bottom-right` },
            closeButtonPosition: { default: `top-left` },
            hotkey: { default: () => [`altKey`, `KeyT`] },
            richColors: { type: Boolean, default: !1 },
            expand: { type: Boolean, default: !1 },
            duration: {},
            gap: { default: ad },
            visibleToasts: { default: ed },
            closeButton: { type: Boolean, default: !1 },
            toastOptions: { default: () => ({}) },
            class: { default: `` },
            style: {},
            offset: { default: td },
            mobileOffset: { default: nd },
            dir: { default: `auto` },
            swipeDirections: {},
            icons: {},
            containerAriaLabel: { default: `Notifications` },
        },
        setup(e) {
            let t = e,
                n = kt(),
                r = k([]),
                i = A(() =>
                    t.id
                        ? r.value.filter((e) => e.toasterId === t.id)
                        : r.value.filter((e) => !e.toasterId),
                );
            function o(e, t) {
                return i.value.filter(
                    (n) => (!n.position && t === 0) || n.position === e,
                );
            }
            let s = A(() => {
                    let e = i.value
                        .filter((e) => e.position)
                        .map((e) => e.position);
                    return e.length > 0
                        ? Array.from(new Set([t.position].concat(e)))
                        : [t.position];
                }),
                c = A(() => {
                    let e = {};
                    return (
                        s.value.forEach((t) => {
                            e[t] = r.value.filter((e) => e.position === t);
                        }),
                        e
                    );
                }),
                l = k([]),
                d = k({}),
                f = k(!1);
            G(() => {
                s.value.forEach((e) => {
                    e in d.value || (d.value[e] = !1);
                });
            });
            let p = k(
                    t.theme === `system`
                        ? typeof window < `u` &&
                          window.matchMedia &&
                          window.matchMedia(`(prefers-color-scheme: dark)`)
                              .matches
                            ? `dark`
                            : `light`
                        : t.theme,
                ),
                m = k(null),
                h = k(null),
                g = k(!1),
                _ = t.hotkey
                    .join(`+`)
                    .replace(/Key/g, ``)
                    .replace(/Digit/g, ``);
            function v(e) {
                (r.value.find((t) => t.id === e.id)?.delete || Yu.dismiss(e.id),
                    (r.value = r.value.filter(({ id: t }) => t !== e.id)),
                    setTimeout(() => {
                        r.value.find((t) => t.id === e.id) ||
                            (l.value = l.value.filter(
                                (t) => t.toastId !== e.id,
                            ));
                    }, 250));
            }
            function y(e) {
                g.value &&
                    !e.currentTarget?.contains?.(e.relatedTarget) &&
                    ((g.value = !1),
                    (h.value &&= (h.value.focus({ preventScroll: !0 }), null)));
            }
            function b(e) {
                (e.target instanceof HTMLElement &&
                    e.target.dataset.dismissible === `false`) ||
                    g.value ||
                    ((g.value = !0), (h.value = e.relatedTarget));
            }
            function x(e) {
                (e.target &&
                    e.target instanceof HTMLElement &&
                    e.target.dataset.dismissible === `false`) ||
                    (f.value = !0);
            }
            (G((e) => {
                e(
                    Yu.subscribe((e) => {
                        if (e.dismiss) {
                            requestAnimationFrame(() => {
                                r.value = r.value.map((t) =>
                                    t.id === e.id ? { ...t, delete: !0 } : t,
                                );
                            });
                            return;
                        }
                        R(() => {
                            let t = r.value.findIndex((t) => t.id === e.id);
                            t === -1
                                ? (r.value = [e, ...r.value])
                                : (r.value = [
                                      ...r.value.slice(0, t),
                                      { ...r.value[t], ...e },
                                      ...r.value.slice(t + 1),
                                  ]);
                        });
                    }),
                );
            }),
                G((e) => {
                    if (typeof window > `u`) return;
                    if (t.theme !== `system`) {
                        p.value = t.theme;
                        return;
                    }
                    let n = window.matchMedia(`(prefers-color-scheme: dark)`),
                        r = (e) => {
                            p.value = e ? `dark` : `light`;
                        };
                    r(n.matches);
                    let i = (e) => {
                        r(e.matches);
                    };
                    try {
                        n.addEventListener(`change`, i);
                    } catch {
                        n.addListener(i);
                    }
                    e(() => {
                        try {
                            n.removeEventListener(`change`, i);
                        } catch {
                            n.removeListener(i);
                        }
                    });
                }),
                G(() => {
                    m.value &&
                        h.value &&
                        (h.value.focus({ preventScroll: !0 }),
                        (h.value = null),
                        (g.value = !1));
                }),
                G(() => {
                    r.value.length <= 1 &&
                        Object.keys(d.value).forEach((e) => {
                            d.value[e] = !1;
                        });
                }),
                G((e) => {
                    function n(e) {
                        let n = t.hotkey.every((t) => e[t] || e.code === t),
                            r = Array.isArray(m.value) ? m.value[0] : m.value;
                        n &&
                            (s.value.forEach((e) => {
                                d.value[e] = !0;
                            }),
                            r?.focus());
                        let i =
                            document.activeElement === m.value ||
                            r?.contains(document.activeElement);
                        e.code === `Escape` &&
                            i &&
                            s.value.forEach((e) => {
                                d.value[e] = !1;
                            });
                    }
                    Vd &&
                        (document.addEventListener(`keydown`, n),
                        e(() => {
                            document.removeEventListener(`keydown`, n);
                        }));
                }));
            function S(e) {
                let t = e.currentTarget,
                    n =
                        t.getAttribute(`data-y-position`) +
                        `-` +
                        t.getAttribute(`data-x-position`);
                d.value[n] = !0;
            }
            function C(e) {
                if (!f.value) {
                    let t = e.currentTarget,
                        n =
                            t.getAttribute(`data-y-position`) +
                            `-` +
                            t.getAttribute(`data-x-position`);
                    d.value[n] = !1;
                }
            }
            function w() {
                Object.keys(d.value).forEach((e) => {
                    d.value[e] = !1;
                });
            }
            function T() {
                f.value = !1;
            }
            function E(e) {
                l.value = e;
            }
            function ee(e) {
                let t = l.value.findIndex((t) => t.toastId === e.toastId);
                if (t !== -1) l.value[t] = e;
                else {
                    let t = l.value.findIndex((t) => t.position === e.position);
                    t === -1 ? l.value.unshift(e) : l.value.splice(t, 0, e);
                }
            }
            return (e, r) => (
                j(),
                M(
                    D,
                    null,
                    [
                        N(
                            ` Remove item from normal navigation flow, only available via hotkey `,
                        ),
                        B(
                            `section`,
                            {
                                'aria-label': `${e.containerAriaLabel} ${L(_)}`,
                                tabIndex: -1,
                                'aria-live': `polite`,
                                'aria-relevant': `additions text`,
                                'aria-atomic': `false`,
                            },
                            [
                                (j(!0),
                                M(
                                    D,
                                    null,
                                    Ve(
                                        s.value,
                                        (r, i) => (
                                            j(),
                                            M(
                                                `ol`,
                                                a(
                                                    {
                                                        key: r,
                                                        ref_for: !0,
                                                        ref_key: `listRef`,
                                                        ref: m,
                                                        'data-sonner-toaster': ``,
                                                        'data-sonner-theme':
                                                            p.value,
                                                        class: t.class,
                                                        dir:
                                                            e.dir === `auto`
                                                                ? Hd()
                                                                : e.dir,
                                                        tabIndex: -1,
                                                        'data-theme': e.theme,
                                                        'data-rich-colors':
                                                            e.richColors,
                                                        'data-y-position':
                                                            r.split(`-`)[0],
                                                        'data-x-position':
                                                            r.split(`-`)[1],
                                                        style: {
                                                            '--front-toast-height': `${l.value[0]?.height || 0}px`,
                                                            '--width': `${L(id)}px`,
                                                            '--gap': `${e.gap}px`,
                                                            ...e.style,
                                                            ...L(n).style,
                                                            ...L(dd)(
                                                                e.offset,
                                                                e.mobileOffset,
                                                            ),
                                                        },
                                                    },
                                                    { ref_for: !0 },
                                                    e.$attrs,
                                                    {
                                                        onBlur: y,
                                                        onFocus: b,
                                                        onMouseenter: S,
                                                        onMousemove: S,
                                                        onMouseleave: C,
                                                        onDragend: w,
                                                        onPointerdown: x,
                                                        onPointerup: T,
                                                    },
                                                ),
                                                [
                                                    (j(!0),
                                                    M(
                                                        D,
                                                        null,
                                                        Ve(
                                                            o(r, i),
                                                            (n, i) => (
                                                                j(),
                                                                O(
                                                                    md,
                                                                    {
                                                                        key: n.id,
                                                                        heights:
                                                                            l.value,
                                                                        icons: e.icons,
                                                                        index: i,
                                                                        toast: n,
                                                                        defaultRichColors:
                                                                            e.richColors,
                                                                        duration:
                                                                            e
                                                                                .toastOptions
                                                                                ?.duration ??
                                                                            e.duration,
                                                                        class: H(
                                                                            e
                                                                                .toastOptions
                                                                                ?.class ??
                                                                                ``,
                                                                        ),
                                                                        descriptionClass:
                                                                            e
                                                                                .toastOptions
                                                                                ?.descriptionClass,
                                                                        invert: e.invert,
                                                                        visibleToasts:
                                                                            e.visibleToasts,
                                                                        closeButton:
                                                                            e
                                                                                .toastOptions
                                                                                ?.closeButton ??
                                                                            e.closeButton,
                                                                        interacting:
                                                                            f.value,
                                                                        position:
                                                                            r,
                                                                        closeButtonPosition:
                                                                            e
                                                                                .toastOptions
                                                                                ?.closeButtonPosition ??
                                                                            e.closeButtonPosition,
                                                                        style: At(
                                                                            e
                                                                                .toastOptions
                                                                                ?.style,
                                                                        ),
                                                                        unstyled:
                                                                            e
                                                                                .toastOptions
                                                                                ?.unstyled,
                                                                        classes:
                                                                            e
                                                                                .toastOptions
                                                                                ?.classes,
                                                                        cancelButtonStyle:
                                                                            e
                                                                                .toastOptions
                                                                                ?.cancelButtonStyle,
                                                                        actionButtonStyle:
                                                                            e
                                                                                .toastOptions
                                                                                ?.actionButtonStyle,
                                                                        'close-button-aria-label':
                                                                            e
                                                                                .toastOptions
                                                                                ?.closeButtonAriaLabel,
                                                                        toasts: c
                                                                            .value[
                                                                            r
                                                                        ],
                                                                        expandByDefault:
                                                                            e.expand,
                                                                        gap: e.gap,
                                                                        expanded:
                                                                            d
                                                                                .value[
                                                                                r
                                                                            ] ||
                                                                            !1,
                                                                        swipeDirections:
                                                                            t.swipeDirections,
                                                                        'onUpdate:heights':
                                                                            E,
                                                                        'onUpdate:height':
                                                                            ee,
                                                                        onRemoveToast:
                                                                            v,
                                                                    },
                                                                    {
                                                                        'close-icon':
                                                                            u(
                                                                                () => [
                                                                                    P(
                                                                                        e.$slots,
                                                                                        `close-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            V(
                                                                                                yd,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'loading-icon':
                                                                            u(
                                                                                () => [
                                                                                    P(
                                                                                        e.$slots,
                                                                                        `loading-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            V(
                                                                                                Sd,
                                                                                                {
                                                                                                    visible:
                                                                                                        n.type ===
                                                                                                        `loading`,
                                                                                                },
                                                                                                null,
                                                                                                8,
                                                                                                [
                                                                                                    `visible`,
                                                                                                ],
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'success-icon':
                                                                            u(
                                                                                () => [
                                                                                    P(
                                                                                        e.$slots,
                                                                                        `success-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            V(
                                                                                                Ed,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'error-icon':
                                                                            u(
                                                                                () => [
                                                                                    P(
                                                                                        e.$slots,
                                                                                        `error-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            V(
                                                                                                Rd,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'warning-icon':
                                                                            u(
                                                                                () => [
                                                                                    P(
                                                                                        e.$slots,
                                                                                        `warning-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            V(
                                                                                                Pd,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        'info-icon':
                                                                            u(
                                                                                () => [
                                                                                    P(
                                                                                        e.$slots,
                                                                                        `info-icon`,
                                                                                        {},
                                                                                        () => [
                                                                                            V(
                                                                                                Ad,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 2,
                                                                    },
                                                                    1032,
                                                                    [
                                                                        `heights`,
                                                                        `icons`,
                                                                        `index`,
                                                                        `toast`,
                                                                        `defaultRichColors`,
                                                                        `duration`,
                                                                        `class`,
                                                                        `descriptionClass`,
                                                                        `invert`,
                                                                        `visibleToasts`,
                                                                        `closeButton`,
                                                                        `interacting`,
                                                                        `position`,
                                                                        `closeButtonPosition`,
                                                                        `style`,
                                                                        `unstyled`,
                                                                        `classes`,
                                                                        `cancelButtonStyle`,
                                                                        `actionButtonStyle`,
                                                                        `close-button-aria-label`,
                                                                        `toasts`,
                                                                        `expandByDefault`,
                                                                        `gap`,
                                                                        `expanded`,
                                                                        `swipeDirections`,
                                                                    ],
                                                                )
                                                            ),
                                                        ),
                                                        128,
                                                    )),
                                                ],
                                                16,
                                                Bd,
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                            ],
                            8,
                            zd,
                        ),
                    ],
                    2112,
                )
            );
        },
    }),
    Wd = F({
        __name: `Sonner`,
        props: {
            id: {},
            invert: { type: Boolean },
            theme: {},
            position: {},
            closeButtonPosition: {},
            hotkey: {},
            richColors: { type: Boolean },
            expand: { type: Boolean },
            duration: {},
            gap: {},
            visibleToasts: {},
            closeButton: { type: Boolean },
            toastOptions: {},
            class: {},
            style: {},
            offset: {},
            mobileOffset: {},
            dir: {},
            swipeDirections: {},
            icons: {},
            containerAriaLabel: {},
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                j(),
                O(
                    L(Ud),
                    a(
                        {
                            class: L(K)(`toaster group`, t.class),
                            style: {
                                '--normal-bg': `var(--popover)`,
                                '--normal-text': `var(--popover-foreground)`,
                                '--normal-border': `var(--border)`,
                                '--border-radius': `var(--radius)`,
                            },
                        },
                        t,
                    ),
                    {
                        'success-icon': u(() => [
                            V(L(Pc), { class: `size-4` }),
                        ]),
                        'info-icon': u(() => [V(L(Ic), { class: `size-4` })]),
                        'warning-icon': u(() => [
                            V(L(Wc), { class: `size-4` }),
                        ]),
                        'error-icon': u(() => [V(L(Bc), { class: `size-4` })]),
                        'loading-icon': u(() => [
                            B(`div`, null, [
                                V(L(Rc), { class: `size-4 animate-spin` }),
                            ]),
                        ]),
                        'close-icon': u(() => [V(L(Gc), { class: `size-4` })]),
                        _: 1,
                    },
                    16,
                    [`class`],
                )
            );
        },
    }),
    Gd = F({
        __name: `AppSidebarLayout`,
        props: { breadcrumbs: { default: () => [] } },
        setup(e) {
            return (t, n) => (
                j(),
                O(
                    $l,
                    { variant: `sidebar` },
                    {
                        default: u(() => [
                            V(Lu),
                            V(
                                Zl,
                                {
                                    variant: `sidebar`,
                                    class: `min-w-0 overflow-x-clip`,
                                },
                                {
                                    default: u(() => [
                                        V(
                                            qu,
                                            { breadcrumbs: e.breadcrumbs },
                                            null,
                                            8,
                                            [`breadcrumbs`],
                                        ),
                                        P(t.$slots, `default`),
                                    ]),
                                    _: 3,
                                },
                            ),
                            V(L(Wd)),
                        ]),
                        _: 3,
                    },
                )
            );
        },
    }),
    Kd = F({
        __name: `AppLayout`,
        props: { breadcrumbs: { default: () => [] } },
        setup(e) {
            return (t, n) => (
                j(),
                O(
                    Gd,
                    { breadcrumbs: e.breadcrumbs },
                    { default: u(() => [P(t.$slots, `default`)]), _: 3 },
                    8,
                    [`breadcrumbs`],
                )
            );
        },
    }),
    qd = {
        class: `relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-indigo-900 font-sans`,
    },
    Jd = {
        class: `relative z-10 flex w-full flex-1 flex-col items-center justify-center p-8`,
    },
    Yd = {
        class: `relative z-10 w-full max-w-md rounded-t-[32px] bg-white p-8 shadow-[0_-10px_40px_rgba(0,0,0,0.15)] md:mb-10 md:rounded-[32px]`,
    },
    Xd = { class: `mb-8 space-y-2 text-center md:text-left` },
    Zd = { class: `text-2xl font-bold tracking-tight text-gray-900` },
    Qd = { class: `text-sm font-medium text-gray-500` },
    $d = F({
        __name: `AuthSimpleLayout`,
        props: { title: {}, description: {} },
        setup(e) {
            return (t, n) => (
                j(),
                M(`div`, qd, [
                    (n[3] ||= B(
                        `div`,
                        {
                            class: `absolute -top-32 -left-32 h-96 w-96 rounded-full bg-white opacity-5 blur-3xl`,
                        },
                        null,
                        -1,
                    )),
                    (n[4] ||= B(
                        `div`,
                        {
                            class: `absolute top-1/4 -right-20 h-64 w-64 rounded-full bg-blue-400 opacity-20 blur-2xl`,
                        },
                        null,
                        -1,
                    )),
                    B(`div`, Jd, [
                        V(
                            L(bt),
                            {
                                href: L(Au)(),
                                class: `flex flex-col items-center gap-4 transition-transform duration-300 hover:scale-105`,
                            },
                            {
                                default: u(() => [
                                    ...(n[0] ||= [
                                        B(
                                            `div`,
                                            {
                                                class: `flex h-24 w-24 items-center justify-center rounded-[24px] border border-white/20 bg-white/10 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md`,
                                            },
                                            [
                                                B(`img`, {
                                                    src: `/esid.png`,
                                                    alt: `ES.ID Logo`,
                                                    class: `h-full w-full object-contain drop-shadow-lg`,
                                                }),
                                            ],
                                            -1,
                                        ),
                                        B(
                                            `h1`,
                                            {
                                                class: `text-3xl font-extrabold tracking-tight text-white drop-shadow-md`,
                                            },
                                            ` ES.ID `,
                                            -1,
                                        ),
                                    ]),
                                ]),
                                _: 1,
                            },
                            8,
                            [`href`],
                        ),
                        (n[1] ||= B(
                            `p`,
                            {
                                class: `mt-3 max-w-xs text-center text-sm font-medium text-blue-100/80`,
                            },
                            ` Sistem Kasir Pintar & Modern `,
                            -1,
                        )),
                    ]),
                    B(`div`, Yd, [
                        (n[2] ||= B(
                            `div`,
                            {
                                class: `mx-auto mb-8 h-1.5 w-12 rounded-full bg-gray-200 md:hidden`,
                            },
                            null,
                            -1,
                        )),
                        B(`div`, Xd, [
                            B(`h2`, Zd, U(e.title), 1),
                            B(`p`, Qd, U(e.description), 1),
                        ]),
                        P(t.$slots, `default`),
                    ]),
                ])
            );
        },
    }),
    ef = F({
        __name: `AuthLayout`,
        props: { title: { default: `` }, description: { default: `` } },
        setup(e) {
            return (t, n) => (
                j(),
                O(
                    $d,
                    { title: e.title, description: e.description },
                    { default: u(() => [P(t.$slots, `default`)]), _: 3 },
                    8,
                    [`title`, `description`],
                )
            );
        },
    }),
    tf = {
        class: `relative flex min-h-screen flex-col bg-gray-50 pb-28 font-sans text-gray-900`,
    },
    nf = {
        class: `relative z-40 flex items-center justify-between px-5 pt-8 pb-4 text-white`,
    },
    rf = { class: `flex items-center gap-2` },
    af = { class: `relative z-10 mt-4 flex flex-1 flex-col` },
    of = {
        class: `flex-1 rounded-t-3xl bg-gray-50 px-4 pt-6 shadow-[0_-8px_15px_rgba(0,0,0,0.05)]`,
    },
    sf = {
        key: 0,
        class: `fixed right-4 bottom-4 left-4 z-50 rounded-[24px] border border-gray-100/50 bg-white/95 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md`,
    },
    cf = { class: `flex h-16 items-center justify-around px-2` },
    lf = [`d`],
    uf = {
        key: 0,
        class: `absolute -bottom-1 h-1 w-1 rounded-full bg-blue-600`,
    },
    df = F({
        __name: `MobileAppLayout`,
        setup(e) {
            let t = Lt(),
                n = A(() => {
                    let e = t.url;
                    return [
                        {
                            name: `Dashboard`,
                            href: `/dashboard`,
                            icon: `M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6`,
                            current: e.startsWith(`/dashboard`),
                        },
                        {
                            name: `Catat`,
                            href: `/transactions/create`,
                            icon: `M12 6v6m0 0v6m0-6h6m-6 0H6`,
                            current: e.startsWith(`/transactions/create`),
                        },
                        {
                            name: `Riwayat`,
                            href: `/transactions`,
                            icon: `M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4`,
                            current: e === `/transactions`,
                        },
                        {
                            name: `Laporan`,
                            href: `/reports`,
                            icon: `M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z`,
                            current: e.startsWith(`/reports`),
                        },
                    ];
                });
            return (e, r) => (
                j(),
                M(`div`, tf, [
                    (r[4] ||= B(
                        `div`,
                        {
                            class: `absolute top-0 left-0 z-0 h-56 w-full overflow-hidden rounded-b-[2.5rem] bg-gradient-to-br from-blue-800 via-blue-700 to-indigo-900 shadow-lg`,
                        },
                        [
                            B(`div`, {
                                class: `absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white opacity-5 blur-2xl`,
                            }),
                            B(`div`, {
                                class: `absolute top-12 -left-12 h-32 w-32 rounded-full bg-blue-400 opacity-20 blur-xl`,
                            }),
                        ],
                        -1,
                    )),
                    B(`header`, nf, [
                        (r[3] ||= en(
                            `<div class="flex items-center gap-1"><div class="flex h-14 w-14 items-center justify-center"><img src="/esid.png" alt="ES.ID Logo" class="h-full w-full object-contain drop-shadow-lg"></div><div class="flex flex-col justify-center"><span class="text-2xl font-extrabold tracking-tight text-white drop-shadow-md">ES.ID</span></div></div>`,
                            1,
                        )),
                        B(`div`, rf, [
                            L(t).url.startsWith(`/settings`)
                                ? (j(),
                                  O(
                                      L(bt),
                                      {
                                          key: 0,
                                          href: `/dashboard`,
                                          class: `flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 text-white shadow-sm backdrop-blur-md transition-all hover:bg-white/20`,
                                      },
                                      {
                                          default: u(() => [
                                              ...(r[0] ||= [
                                                  B(
                                                      `svg`,
                                                      {
                                                          class: `h-4 w-4`,
                                                          fill: `none`,
                                                          stroke: `currentColor`,
                                                          viewBox: `0 0 24 24`,
                                                      },
                                                      [
                                                          B(`path`, {
                                                              'stroke-linecap': `round`,
                                                              'stroke-linejoin': `round`,
                                                              'stroke-width': `2`,
                                                              d: `M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6`,
                                                          }),
                                                      ],
                                                      -1,
                                                  ),
                                              ]),
                                          ]),
                                          _: 1,
                                      },
                                  ))
                                : (j(),
                                  O(
                                      L(bt),
                                      {
                                          key: 1,
                                          href: `/settings/security`,
                                          class: `flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 text-white shadow-sm backdrop-blur-md transition-all hover:bg-white/20`,
                                      },
                                      {
                                          default: u(() => [
                                              ...(r[1] ||= [
                                                  B(
                                                      `svg`,
                                                      {
                                                          class: `h-4 w-4`,
                                                          fill: `none`,
                                                          stroke: `currentColor`,
                                                          viewBox: `0 0 24 24`,
                                                      },
                                                      [
                                                          B(`path`, {
                                                              'stroke-linecap': `round`,
                                                              'stroke-linejoin': `round`,
                                                              'stroke-width': `2`,
                                                              d: `M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z`,
                                                          }),
                                                          B(`path`, {
                                                              'stroke-linecap': `round`,
                                                              'stroke-linejoin': `round`,
                                                              'stroke-width': `2`,
                                                              d: `M15 12a3 3 0 11-6 0 3 3 0 016 0z`,
                                                          }),
                                                      ],
                                                      -1,
                                                  ),
                                              ]),
                                          ]),
                                          _: 1,
                                      },
                                  )),
                            V(
                                L(bt),
                                {
                                    href: `/logout`,
                                    method: `post`,
                                    as: `button`,
                                    class: `flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-md transition-all hover:bg-white/20`,
                                },
                                {
                                    default: u(() => [
                                        ...(r[2] ||= [
                                            B(
                                                `svg`,
                                                {
                                                    class: `h-4 w-4`,
                                                    fill: `none`,
                                                    stroke: `currentColor`,
                                                    viewBox: `0 0 24 24`,
                                                },
                                                [
                                                    B(`path`, {
                                                        'stroke-linecap': `round`,
                                                        'stroke-linejoin': `round`,
                                                        'stroke-width': `2`,
                                                        d: `M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1`,
                                                    }),
                                                ],
                                                -1,
                                            ),
                                            It(` Logout `, -1),
                                        ]),
                                    ]),
                                    _: 1,
                                },
                            ),
                        ]),
                    ]),
                    B(`main`, af, [B(`div`, of, [P(e.$slots, `default`)])]),
                    L(t).url.startsWith(`/settings`)
                        ? N(``, !0)
                        : (j(),
                          M(`nav`, sf, [
                              B(`div`, cf, [
                                  (j(!0),
                                  M(
                                      D,
                                      null,
                                      Ve(
                                          n.value,
                                          (e) => (
                                              j(),
                                              O(
                                                  L(bt),
                                                  {
                                                      key: e.name,
                                                      href: e.href,
                                                      class: H([
                                                          `group relative flex h-full w-full flex-col items-center justify-center text-[10px] transition-all duration-300`,
                                                          e.current
                                                              ? `font-bold text-blue-700`
                                                              : `font-medium text-gray-400 hover:text-blue-500`,
                                                      ]),
                                                  },
                                                  {
                                                      default: u(() => [
                                                          B(
                                                              `div`,
                                                              {
                                                                  class: H([
                                                                      `mb-0.5 flex flex-col items-center justify-center rounded-[14px] px-4 py-1.5 transition-all duration-300`,
                                                                      e.current
                                                                          ? `bg-blue-50/80 text-blue-700 shadow-inner`
                                                                          : `bg-transparent text-gray-400 group-hover:text-blue-500`,
                                                                  ]),
                                                              },
                                                              [
                                                                  (j(),
                                                                  M(
                                                                      `svg`,
                                                                      {
                                                                          class: H(
                                                                              [
                                                                                  `h-6 w-6 transition-transform duration-300`,
                                                                                  e.current
                                                                                      ? `scale-110 drop-shadow-sm`
                                                                                      : `group-hover:scale-105`,
                                                                              ],
                                                                          ),
                                                                          fill: `none`,
                                                                          stroke: `currentColor`,
                                                                          viewBox: `0 0 24 24`,
                                                                      },
                                                                      [
                                                                          B(
                                                                              `path`,
                                                                              {
                                                                                  'stroke-linecap': `round`,
                                                                                  'stroke-linejoin': `round`,
                                                                                  'stroke-width': `2`,
                                                                                  d: e.icon,
                                                                              },
                                                                              null,
                                                                              8,
                                                                              lf,
                                                                          ),
                                                                      ],
                                                                      2,
                                                                  )),
                                                              ],
                                                              2,
                                                          ),
                                                          B(
                                                              `span`,
                                                              null,
                                                              U(e.name),
                                                              1,
                                                          ),
                                                          e.current
                                                              ? (j(),
                                                                M(`div`, uf))
                                                              : N(``, !0),
                                                      ]),
                                                      _: 2,
                                                  },
                                                  1032,
                                                  [`href`, `class`],
                                              )
                                          ),
                                      ),
                                      128,
                                  )),
                              ]),
                          ])),
                    V(L(Wd), {
                        position: `bottom-center`,
                        richColors: ``,
                        theme: `light`,
                    }),
                ])
            );
        },
    });
function ff() {
    ft.on(`flash`, (e) => {
        let t = e.detail?.flash?.toast;
        t && Qu[t.type](t.message);
    });
}
var pf = `ES.ID`;
(Zt({
    resolve: async (e, t) => {
        let n = Object.assign({
                './pages/Categories/Index.vue': () =>
                    En(
                        () => import(`./Index-BfJ14eJx.js`),
                        __vite__mapDeps([0, 1]),
                    ),
                './pages/Dashboard.vue': () =>
                    En(
                        () => import(`./Dashboard-CkgHOi-4.js`),
                        __vite__mapDeps([2, 1]),
                    ),
                './pages/Error.vue': () =>
                    En(
                        () => import(`./Error-Cu_qZLEa.js`),
                        __vite__mapDeps([3, 1]),
                    ),
                './pages/Expenses/Index.vue': () =>
                    En(
                        () => import(`./Index-CiGfJVNT.js`),
                        __vite__mapDeps([4, 1]),
                    ),
                './pages/Products/Index.vue': () =>
                    En(
                        () => import(`./Index-CBUXRzVV.js`),
                        __vite__mapDeps([5, 1]),
                    ),
                './pages/Reports/Index.vue': () =>
                    En(
                        () => import(`./Index-5S0lgpiq.js`),
                        __vite__mapDeps([6, 1]),
                    ),
                './pages/Transactions/Create.vue': () =>
                    En(
                        () => import(`./Create-BAThdRgo.js`),
                        __vite__mapDeps([7, 1]),
                    ),
                './pages/Transactions/Index.vue': () =>
                    En(
                        () => import(`./Index-DCQ5K0Ve.js`),
                        __vite__mapDeps([8, 1]),
                    ),
                './pages/Welcome.vue': () =>
                    En(
                        () => import(`./Welcome-DyUlr-zG.js`),
                        __vite__mapDeps([9, 1]),
                    ),
                './pages/auth/ForgotPassword.vue': () =>
                    En(
                        () => import(`./ForgotPassword-CvatYfxZ.js`),
                        __vite__mapDeps([10, 1, 11, 12, 13, 14]),
                    ),
                './pages/auth/Login.vue': () =>
                    En(
                        () => import(`./Login-h71n41lG.js`),
                        __vite__mapDeps([15, 1, 14, 11, 12, 13, 16]),
                    ),
                './pages/auth/ResetPassword.vue': () =>
                    En(
                        () => import(`./ResetPassword-DLHotB-0.js`),
                        __vite__mapDeps([17, 1, 18, 13, 19, 11, 12, 14]),
                    ),
                './pages/settings/Appearance.vue': () =>
                    En(
                        () => import(`./Appearance-CviFUINx.js`),
                        __vite__mapDeps([20, 1, 19, 14, 21]),
                    ),
                './pages/settings/Security.vue': () =>
                    En(
                        () => import(`./Security-D7ccaWZL.js`),
                        __vite__mapDeps([22, 1, 18, 13, 19, 14, 11, 16, 21]),
                    ),
            }),
            r = await (n[`./pages/${e}.vue`] || n[`./Pages/${e}.vue`])?.();
        if (!r) throw Error(`Page not found: ${e}`);
        return r.default ?? r;
    },
    title: (e) => (e ? `${e} - ${pf}` : pf),
    layout: (e) => {
        switch (!0) {
            case e === `Welcome`:
                return null;
            case e.startsWith(`auth/`):
                return ef;
            case e.startsWith(`settings/`):
                return df;
            default:
                return Kd;
        }
    },
    progress: { color: `#4B5563` },
}),
    Fn(),
    ff());
export {
    Eu as a,
    Zc as c,
    X as d,
    Ln as f,
    Q as i,
    Rc as l,
    Qu as n,
    ql as o,
    $ as r,
    hl as s,
    df as t,
    Z as u,
};
