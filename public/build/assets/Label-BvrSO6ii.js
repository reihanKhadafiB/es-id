import {
    At as e,
    Bn as t,
    Cn as n,
    D as r,
    J as i,
    Jn as a,
    Tn as o,
    Wt as s,
    X as c,
    Zt as l,
    at as u,
    ir as d,
    mn as f,
    q as p,
    rt as m,
    sr as h,
} from './dist-DYbTWcPd.js';
import { t as g } from './utils-CnTRepNJ.js';
import { t as _ } from './createLucideIcon-B2HUAZTc.js';
import { c as v, d as y, s as b, u as x } from './app-B7_LtVGX.js';
var S = u({
        __name: `Label`,
        props: {
            for: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `label` },
        },
        setup(t) {
            let r = t;
            return (
                y(),
                (t, a) => (
                    s(),
                    i(
                        d(x),
                        e(r, {
                            onMousedown: (a[0] ||= (e) => {
                                !e.defaultPrevented &&
                                    e.detail > 1 &&
                                    e.preventDefault();
                            }),
                        }),
                        { default: n(() => [l(t.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    C = _({
        name: `eye-off`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,
                    key: `ct8e1f`,
                },
            ],
            [
                `path`,
                { d: `M14.084 14.158a3 3 0 0 1-4.242-4.242`, key: `151rxh` },
            ],
            [
                `path`,
                {
                    d: `M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,
                    key: `13bj9a`,
                },
            ],
            [`path`, { d: `m2 2 20 20`, key: `1ooewy` }],
        ],
    }),
    w = _({
        name: `eye`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,
                    key: `1nclc0`,
                },
            ],
            [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
        ],
    }),
    T = u({
        __name: `Input`,
        props: {
            defaultValue: {},
            modelValue: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [`update:modelValue`],
        setup(e, { emit: n }) {
            let i = e,
                a = b(i, `modelValue`, n, {
                    passive: !0,
                    defaultValue: i.defaultValue,
                });
            return (e, n) =>
                o(
                    (s(),
                    c(
                        `input`,
                        {
                            'onUpdate:modelValue': (n[0] ||= (e) =>
                                t(a) ? (a.value = e) : null),
                            'data-slot': `input`,
                            class: h(
                                d(g)(
                                    `file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm`,
                                    `focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]`,
                                    `aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive`,
                                    i.class,
                                ),
                            ),
                        },
                        null,
                        2,
                    )),
                    [[r, d(a)]],
                );
        },
    }),
    E = { class: `relative` },
    D = [`aria-label`],
    O = u({
        inheritAttrs: !1,
        __name: `PasswordInput`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(t, { expose: n }) {
            let r = t,
                o = a(!1),
                l = f(`inputRef`);
            return (
                n({ $el: l, focus: () => l.value?.$el?.focus() }),
                (t, n) => (
                    s(),
                    c(`div`, E, [
                        m(
                            d(T),
                            e(
                                {
                                    ref_key: `inputRef`,
                                    ref: l,
                                    type: o.value ? `text` : `password`,
                                    class: d(g)(`pr-10`, r.class),
                                },
                                t.$attrs,
                            ),
                            null,
                            16,
                            [`type`, `class`],
                        ),
                        p(
                            `button`,
                            {
                                type: `button`,
                                onClick: (n[0] ||= (e) => (o.value = !o.value)),
                                class: h(
                                    d(g)(
                                        `text-muted-foreground hover:text-foreground focus-visible:ring-ring absolute inset-y-0 right-0 flex items-center rounded-r-md px-3 focus-visible:ring-[3px] focus-visible:outline-none`,
                                    ),
                                ),
                                'aria-label': o.value
                                    ? `Hide password`
                                    : `Show password`,
                                tabindex: -1,
                            },
                            [
                                o.value
                                    ? (s(),
                                      i(d(C), { key: 0, class: `size-4` }))
                                    : (s(),
                                      i(d(w), { key: 1, class: `size-4` })),
                            ],
                            10,
                            D,
                        ),
                    ])
                )
            );
        },
    }),
    k = u({
        __name: `Label`,
        props: {
            for: {},
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(t) {
            let r = t,
                a = v(r, `class`);
            return (t, o) => (
                s(),
                i(
                    d(S),
                    e({ 'data-slot': `label` }, d(a), {
                        class: d(g)(
                            `flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50`,
                            r.class,
                        ),
                    }),
                    { default: n(() => [l(t.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    });
export { O as n, T as r, k as t };
