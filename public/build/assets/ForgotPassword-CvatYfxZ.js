import {
    Cn as e,
    I as t,
    J as n,
    Qt as r,
    Wt as i,
    X as a,
    Y as o,
    at as s,
    cr as c,
    ht as l,
    i as u,
    ir as d,
    n as f,
    nt as p,
    q as m,
    r as h,
    rt as g,
    ur as _,
} from './dist-DYbTWcPd.js';
import { a as v } from './app-B7_LtVGX.js';
import { t as y } from './InputError-CHw3YbG1.js';
import { i as b, t as x } from './password-DZYPYkHD.js';
var S = {
        key: 0,
        class: `mb-4 text-center text-sm font-medium text-green-600`,
    },
    C = { class: `space-y-6` },
    w = { class: `grid gap-2` },
    T = { class: `my-6 flex items-center justify-start` },
    E = [`disabled`],
    D = { key: 1 },
    O = { class: `space-x-1 text-center text-sm text-gray-500` },
    k = s({
        layout: {
            title: `Forgot password`,
            description: `Enter your email to receive a password reset link`,
        },
        __name: `ForgotPassword`,
        props: { status: {} },
        setup(s) {
            return (k, A) => {
                let j = r(`Label`),
                    M = r(`Input`);
                return (
                    i(),
                    a(
                        t,
                        null,
                        [
                            g(d(h), { title: `Forgot password` }),
                            s.status
                                ? (i(), a(`div`, S, _(s.status), 1))
                                : o(``, !0),
                            m(`div`, C, [
                                g(
                                    d(f),
                                    c(l(d(x).form())),
                                    {
                                        default: e(
                                            ({ errors: t, processing: r }) => [
                                                m(`div`, w, [
                                                    g(
                                                        j,
                                                        { for: `email` },
                                                        {
                                                            default: e(() => [
                                                                ...(A[0] ||= [
                                                                    p(
                                                                        `Email address`,
                                                                        -1,
                                                                    ),
                                                                ]),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                    g(M, {
                                                        id: `email`,
                                                        type: `email`,
                                                        name: `email`,
                                                        autocomplete: `off`,
                                                        autofocus: ``,
                                                        placeholder: `email@example.com`,
                                                    }),
                                                    g(
                                                        y,
                                                        { message: t.email },
                                                        null,
                                                        8,
                                                        [`message`],
                                                    ),
                                                ]),
                                                m(`div`, T, [
                                                    m(
                                                        `button`,
                                                        {
                                                            type: `submit`,
                                                            class: `flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:from-blue-700 hover:to-blue-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70`,
                                                            disabled: r,
                                                            'data-test': `email-password-reset-link-button`,
                                                        },
                                                        [
                                                            r
                                                                ? (i(),
                                                                  n(d(b), {
                                                                      key: 0,
                                                                      class: `h-5 w-5 text-white`,
                                                                  }))
                                                                : (i(),
                                                                  a(
                                                                      `span`,
                                                                      D,
                                                                      `Kirim Link Reset Password`,
                                                                  )),
                                                        ],
                                                        8,
                                                        E,
                                                    ),
                                                ]),
                                            ],
                                        ),
                                        _: 1,
                                    },
                                    16,
                                ),
                                m(`div`, O, [
                                    (A[2] ||= m(
                                        `span`,
                                        null,
                                        `Atau, kembali ke`,
                                        -1,
                                    )),
                                    g(
                                        d(u),
                                        {
                                            href: d(v)(),
                                            class: `font-semibold text-blue-600 hover:text-blue-800 underline underline-offset-4`,
                                        },
                                        {
                                            default: e(() => [
                                                ...(A[1] ||= [
                                                    p(`halaman login`, -1),
                                                ]),
                                            ]),
                                            _: 1,
                                        },
                                        8,
                                        [`href`],
                                    ),
                                ]),
                            ]),
                        ],
                        64,
                    )
                );
            };
        },
    });
export { k as default };
