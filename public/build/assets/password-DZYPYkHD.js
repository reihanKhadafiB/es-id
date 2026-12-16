import { J as e, Wt as t, at as n, ir as r, sr as i } from './dist-DYbTWcPd.js';
import { t as a } from './utils-CnTRepNJ.js';
import { n as o, t as s } from './wayfinder-Dp7PqxvV.js';
import { l as c } from './app-B7_LtVGX.js';
var l = n({
        __name: `Spinner`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(n) {
            let o = n;
            return (n, s) => (
                t(),
                e(
                    r(c),
                    {
                        role: `status`,
                        'aria-label': `Loading`,
                        class: i(r(a)(`size-4 animate-spin`, o.class)),
                    },
                    null,
                    8,
                    [`class`],
                )
            );
        },
    }),
    u = (e) => ({ url: u.url(e), method: `post` });
((u.definition = { methods: [`post`], url: `/user/confirm-password` }),
    (u.url = (e) => u.definition.url + o(e)),
    (u.post = (e) => ({ url: u.url(e), method: `post` })));
var d = (e) => ({ action: u.url(e), method: `post` });
((d.post = (e) => ({ action: u.url(e), method: `post` })), (u.form = d));
var f = { store: Object.assign(u, u) },
    p = (e) => ({ url: p.url(e), method: `get` });
((p.definition = { methods: [`get`, `head`], url: `/forgot-password` }),
    (p.url = (e) => p.definition.url + o(e)),
    (p.get = (e) => ({ url: p.url(e), method: `get` })),
    (p.head = (e) => ({ url: p.url(e), method: `head` })));
var m = (e) => ({ action: p.url(e), method: `get` });
((m.get = (e) => ({ action: p.url(e), method: `get` })),
    (m.head = (e) => ({
        action: p.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (p.form = m));
var h = (e, t) => ({ url: h.url(e, t), method: `get` });
((h.definition = { methods: [`get`, `head`], url: `/reset-password/{token}` }),
    (h.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { token: e }),
            Array.isArray(e) && (e = { token: e[0] }),
            (e = s(e)));
        let n = { token: e.token };
        return (
            h.definition.url
                .replace(`{token}`, n.token.toString())
                .replace(/\/+$/, ``) + o(t)
        );
    }),
    (h.get = (e, t) => ({ url: h.url(e, t), method: `get` })),
    (h.head = (e, t) => ({ url: h.url(e, t), method: `head` })));
var g = (e, t) => ({ action: h.url(e, t), method: `get` });
((g.get = (e, t) => ({ action: h.url(e, t), method: `get` })),
    (g.head = (e, t) => ({
        action: h.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (h.form = g));
var _ = (e) => ({ url: _.url(e), method: `post` });
((_.definition = { methods: [`post`], url: `/forgot-password` }),
    (_.url = (e) => _.definition.url + o(e)),
    (_.post = (e) => ({ url: _.url(e), method: `post` })));
var v = (e) => ({ action: _.url(e), method: `post` });
((v.post = (e) => ({ action: _.url(e), method: `post` })), (_.form = v));
var y = (e) => ({ url: y.url(e), method: `post` });
((y.definition = { methods: [`post`], url: `/reset-password` }),
    (y.url = (e) => y.definition.url + o(e)),
    (y.post = (e) => ({ url: y.url(e), method: `post` })));
var b = (e) => ({ action: y.url(e), method: `post` });
((b.post = (e) => ({ action: y.url(e), method: `post` })), (y.form = b));
var x = (e) => ({ url: x.url(e), method: `get` });
((x.definition = { methods: [`get`, `head`], url: `/user/confirm-password` }),
    (x.url = (e) => x.definition.url + o(e)),
    (x.get = (e) => ({ url: x.url(e), method: `get` })),
    (x.head = (e) => ({ url: x.url(e), method: `head` })));
var S = (e) => ({ action: x.url(e), method: `get` });
((S.get = (e) => ({ action: x.url(e), method: `get` })),
    (S.head = (e) => ({
        action: x.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (x.form = S));
var C = (e) => ({ url: C.url(e), method: `get` });
((C.definition = {
    methods: [`get`, `head`],
    url: `/user/confirmed-password-status`,
}),
    (C.url = (e) => C.definition.url + o(e)),
    (C.get = (e) => ({ url: C.url(e), method: `get` })),
    (C.head = (e) => ({ url: C.url(e), method: `head` })));
var w = (e) => ({ action: C.url(e), method: `get` });
((w.get = (e) => ({ action: C.url(e), method: `get` })),
    (w.head = (e) => ({
        action: C.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (C.form = w),
    Object.assign(p, p),
    Object.assign(h, h),
    Object.assign(_, _),
    Object.assign(y, y),
    Object.assign(x, f),
    Object.assign(C, C));
export { l as i, p as n, y as r, _ as t };
