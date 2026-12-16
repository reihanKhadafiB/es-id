import {
    At as e,
    Cn as t,
    Ht as n,
    I as r,
    J as i,
    Jn as a,
    Rt as o,
    Wt as s,
    X as c,
    Y as l,
    at as u,
    i as d,
    ir as f,
    n as p,
    nt as m,
    q as h,
    r as g,
    rt as _,
    ur as v,
} from './dist-DYbTWcPd.js';
import { n as y } from './wayfinder-Dp7PqxvV.js';
import { t as b } from './InputError-CHw3YbG1.js';
import { i as x, n as S } from './password-DZYPYkHD.js';
import { t as C } from './dist-CqREJl01.js';
var w = (e) => ({ url: w.url(e), method: `post` });
((w.definition = { methods: [`post`], url: `/login` }),
    (w.url = (e) => w.definition.url + y(e)),
    (w.post = (e) => ({ url: w.url(e), method: `post` })));
var T = (e) => ({ action: w.url(e), method: `post` });
((T.post = (e) => ({ action: w.url(e), method: `post` })),
    (w.form = T),
    Object.assign(w, w));
var E = {
        key: 0,
        class: `mb-6 rounded-lg bg-green-50 p-3 text-center text-sm font-medium text-green-600`,
    },
    D = { class: `flex flex-col gap-1.5` },
    O = { class: `flex flex-col gap-1.5` },
    k = { class: `relative` },
    A = [`type`],
    j = [`aria-label`],
    M = {
        key: 0,
        xmlns: `http://www.w3.org/2000/svg`,
        class: `h-5 w-5`,
        fill: `none`,
        viewBox: `0 0 24 24`,
        stroke: `currentColor`,
        'stroke-width': `2`,
    },
    N = {
        key: 1,
        xmlns: `http://www.w3.org/2000/svg`,
        class: `h-5 w-5`,
        fill: `none`,
        viewBox: `0 0 24 24`,
        stroke: `currentColor`,
        'stroke-width': `2`,
    },
    P = { class: `mt-1 flex justify-end` },
    F = [`disabled`],
    I = { key: 1, class: `text-[15px] tracking-wide` },
    L = [`disabled`],
    R = {
        key: 1,
        class: `h-6 w-6 text-indigo-600`,
        fill: `none`,
        stroke: `currentColor`,
        viewBox: `0 0 24 24`,
    },
    z = { key: 2, class: `text-[15px] tracking-wide` },
    B = { key: 0, class: `text-center text-xs font-medium text-red-600` },
    V = u({
        layout: {
            title: `Masuk ke ES.ID`,
            description: `Silakan masukkan kredensial Anda untuk melanjutkan`,
        },
        __name: `Login`,
        props: { status: {}, canResetPassword: { type: Boolean } },
        setup(u) {
            let y = a(!1),
                T = (e) => {
                    (e.stopImmediatePropagation(),
                        history.pushState(null, ``, window.location.href));
                };
            (o(() => {
                (history.pushState(null, ``, window.location.href),
                    window.addEventListener(`popstate`, T, !0));
            }),
                n(() => {
                    window.removeEventListener(`popstate`, T, !0);
                }));
            let V = a(!1),
                H = a(``),
                U = async () => {
                    ((V.value = !0), (H.value = ``));
                    try {
                        (await C.verify(), (window.location.href = `/`));
                    } catch (e) {
                        e.message
                            ? (H.value = e.message)
                            : (H.value = `Gagal login dengan biometrik. Pastikan perangkat sudah didaftarkan.`);
                    } finally {
                        V.value = !1;
                    }
                };
            return (n, a) => (
                s(),
                c(
                    r,
                    null,
                    [
                        _(f(g), { title: `Log in` }),
                        u.status
                            ? (s(), c(`div`, E, v(u.status), 1))
                            : l(``, !0),
                        _(
                            f(p),
                            e(f(w).form(), {
                                'reset-on-success': [`password`],
                                class: `mt-2 flex flex-col gap-5`,
                            }),
                            {
                                default: t(({ errors: e, processing: n }) => [
                                    h(`div`, D, [
                                        (a[1] ||= h(
                                            `label`,
                                            {
                                                for: `phone_number`,
                                                class: `ml-1 text-xs font-bold tracking-wider text-gray-700 uppercase`,
                                            },
                                            `Nomor Telepon`,
                                            -1,
                                        )),
                                        (a[2] ||= h(
                                            `input`,
                                            {
                                                id: `phone_number`,
                                                type: `tel`,
                                                name: `phone_number`,
                                                required: ``,
                                                autofocus: ``,
                                                tabindex: 1,
                                                autocomplete: `tel`,
                                                placeholder: `081234567890`,
                                                class: `h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none`,
                                            },
                                            null,
                                            -1,
                                        )),
                                        _(
                                            b,
                                            {
                                                message: e.phone_number,
                                                class: `ml-1`,
                                            },
                                            null,
                                            8,
                                            [`message`],
                                        ),
                                    ]),
                                    h(`div`, O, [
                                        (a[6] ||= h(
                                            `label`,
                                            {
                                                for: `password`,
                                                class: `ml-1 text-xs font-bold tracking-wider text-gray-700 uppercase`,
                                            },
                                            `Kata Sandi`,
                                            -1,
                                        )),
                                        h(`div`, k, [
                                            h(
                                                `input`,
                                                {
                                                    id: `password`,
                                                    type: y.value
                                                        ? `text`
                                                        : `password`,
                                                    name: `password`,
                                                    required: ``,
                                                    tabindex: 2,
                                                    autocomplete: `current-password`,
                                                    placeholder: `••••••••`,
                                                    class: `h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 pr-12 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none`,
                                                },
                                                null,
                                                8,
                                                A,
                                            ),
                                            h(
                                                `button`,
                                                {
                                                    type: `button`,
                                                    onClick: (a[0] ||= (e) =>
                                                        (y.value = !y.value)),
                                                    class: `absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 hover:text-gray-600 focus:outline-none`,
                                                    tabindex: 3,
                                                    'aria-label': y.value
                                                        ? `Sembunyikan kata sandi`
                                                        : `Tampilkan kata sandi`,
                                                },
                                                [
                                                    y.value
                                                        ? (s(),
                                                          c(`svg`, N, [
                                                              ...(a[4] ||= [
                                                                  h(
                                                                      `path`,
                                                                      {
                                                                          'stroke-linecap': `round`,
                                                                          'stroke-linejoin': `round`,
                                                                          d: `M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21`,
                                                                      },
                                                                      null,
                                                                      -1,
                                                                  ),
                                                              ]),
                                                          ]))
                                                        : (s(),
                                                          c(`svg`, M, [
                                                              ...(a[3] ||= [
                                                                  h(
                                                                      `path`,
                                                                      {
                                                                          'stroke-linecap': `round`,
                                                                          'stroke-linejoin': `round`,
                                                                          d: `M15 12a3 3 0 11-6 0 3 3 0 016 0z`,
                                                                      },
                                                                      null,
                                                                      -1,
                                                                  ),
                                                                  h(
                                                                      `path`,
                                                                      {
                                                                          'stroke-linecap': `round`,
                                                                          'stroke-linejoin': `round`,
                                                                          d: `M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z`,
                                                                      },
                                                                      null,
                                                                      -1,
                                                                  ),
                                                              ]),
                                                          ])),
                                                ],
                                                8,
                                                j,
                                            ),
                                        ]),
                                        _(
                                            b,
                                            {
                                                message: e.password,
                                                class: `ml-1`,
                                            },
                                            null,
                                            8,
                                            [`message`],
                                        ),
                                        h(`div`, P, [
                                            u.canResetPassword
                                                ? (s(),
                                                  i(
                                                      f(d),
                                                      {
                                                          key: 0,
                                                          href: f(S)(),
                                                          class: `text-xs font-semibold text-blue-600 hover:text-blue-800 underline-offset-4 hover:underline`,
                                                          tabindex: 5,
                                                      },
                                                      {
                                                          default: t(() => [
                                                              ...(a[5] ||= [
                                                                  m(
                                                                      ` Lupa kata sandi? `,
                                                                      -1,
                                                                  ),
                                                              ]),
                                                          ]),
                                                          _: 1,
                                                      },
                                                      8,
                                                      [`href`],
                                                  ))
                                                : l(``, !0),
                                        ]),
                                    ]),
                                    h(
                                        `button`,
                                        {
                                            type: `submit`,
                                            class: `mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:from-blue-700 hover:to-blue-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70`,
                                            tabindex: 4,
                                            disabled: n,
                                            'data-test': `login-button`,
                                        },
                                        [
                                            n
                                                ? (s(),
                                                  i(f(x), {
                                                      key: 0,
                                                      class: `h-5 w-5 text-white`,
                                                  }))
                                                : (s(), c(`span`, I, `MASUK`)),
                                        ],
                                        8,
                                        F,
                                    ),
                                    (a[8] ||= h(
                                        `div`,
                                        {
                                            class: `relative my-2 flex items-center`,
                                        },
                                        [
                                            h(`div`, {
                                                class: `flex-grow border-t border-gray-200`,
                                            }),
                                            h(
                                                `span`,
                                                {
                                                    class: `mx-4 flex-shrink-0 text-xs font-semibold text-gray-400 uppercase`,
                                                },
                                                `Atau`,
                                            ),
                                            h(`div`, {
                                                class: `flex-grow border-t border-gray-200`,
                                            }),
                                        ],
                                        -1,
                                    )),
                                    h(
                                        `button`,
                                        {
                                            type: `button`,
                                            onClick: U,
                                            disabled: V.value,
                                            class: `flex h-14 w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white font-bold text-gray-800 shadow-sm transition-all hover:bg-gray-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70`,
                                        },
                                        [
                                            V.value
                                                ? (s(),
                                                  i(f(x), {
                                                      key: 0,
                                                      class: `h-5 w-5 text-gray-600`,
                                                  }))
                                                : (s(),
                                                  c(`svg`, R, [
                                                      ...(a[7] ||= [
                                                          h(
                                                              `path`,
                                                              {
                                                                  'stroke-linecap': `round`,
                                                                  'stroke-linejoin': `round`,
                                                                  'stroke-width': `2`,
                                                                  d: `M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4`,
                                                              },
                                                              null,
                                                              -1,
                                                          ),
                                                      ]),
                                                  ])),
                                            V.value
                                                ? l(``, !0)
                                                : (s(),
                                                  c(
                                                      `span`,
                                                      z,
                                                      `Login dengan Biometrik / Face ID`,
                                                  )),
                                        ],
                                        8,
                                        L,
                                    ),
                                    H.value
                                        ? (s(), c(`div`, B, v(H.value), 1))
                                        : l(``, !0),
                                ]),
                                _: 1,
                            },
                            16,
                        ),
                    ],
                    64,
                )
            );
        },
    });
export { V as default };
