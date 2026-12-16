import {
    Cn as e,
    I as t,
    Jn as n,
    K as r,
    Wt as i,
    X as a,
    Xt as o,
    Y as s,
    a as c,
    at as l,
    i as u,
    ir as d,
    nt as f,
    q as p,
    r as m,
    rt as h,
    sr as g,
    tt as _,
    ur as v,
} from './dist-DYbTWcPd.js';
import { t as y } from './app-B7_LtVGX.js';
var b = { class: `flex h-full flex-col space-y-6` },
    x = { class: `flex items-center gap-2 font-semibold text-gray-800` },
    S = { class: `grid grid-cols-2 gap-3` },
    C = [`onClick`],
    w = { class: `relative z-10` },
    T = { class: `mb-1 text-sm leading-snug font-semibold text-gray-800` },
    E = { class: `text-xs font-bold text-blue-600` },
    D = {
        key: 0,
        class: `col-span-2 rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 text-center text-xs text-gray-400 italic`,
    },
    O = {
        key: 0,
        class: `mt-4 flex flex-col items-center rounded-[20px] border border-dashed border-gray-300 bg-white p-8 text-center shadow-sm`,
    },
    k = {
        key: 0,
        class: `fixed right-4 bottom-20 left-4 z-40 flex max-h-[60vh] flex-col rounded-[24px] border border-white/50 bg-white/90 p-4 shadow-[0_-4px_25px_rgba(0,0,0,0.1)] backdrop-blur-md`,
    },
    A = {
        class: `mb-4 flex items-center justify-between border-b border-gray-100 pb-2`,
    },
    j = { class: `flex items-center gap-2` },
    M = { class: `text-sm font-bold text-gray-900` },
    N = { class: `mb-4 flex-1 space-y-3 overflow-y-auto pr-1` },
    P = { class: `flex-1` },
    F = { class: `text-sm font-semibold text-gray-800` },
    I = { class: `text-xs font-medium text-blue-600` },
    L = { class: `flex items-center gap-3` },
    R = {
        class: `flex items-center rounded-full border border-gray-100 bg-white p-0.5 shadow-sm`,
    },
    z = [`onClick`],
    B = { class: `w-6 text-center text-xs font-bold` },
    V = [`onClick`],
    H = { class: `w-16 text-right text-sm font-bold text-gray-900` },
    U = { class: `mb-4` },
    W = { class: `grid grid-cols-2 gap-2` },
    G = [`disabled`],
    K = {
        class: `rounded-full bg-white/20 px-3 py-1 text-sm backdrop-blur-sm`,
    },
    q = l({
        layout: y,
        __name: `Create`,
        props: { categories: {} },
        setup(l) {
            let y = n([]),
                q = (e) => {
                    let t = y.value.find((t) => t.product_id === e.id);
                    t
                        ? (t.qty++, (t.subtotal = t.qty * t.price))
                        : y.value.push({
                              product_id: e.id,
                              product_name: e.name,
                              price: e.price,
                              qty: 1,
                              subtotal: e.price,
                          });
                },
                J = (e, t) => {
                    let n = y.value[e];
                    ((n.qty += t),
                        n.qty <= 0
                            ? y.value.splice(e, 1)
                            : (n.subtotal = n.qty * n.price));
                },
                Y = r(() => y.value.reduce((e, t) => e + t.subtotal, 0)),
                X = c({ total: 0, payment_method: `cash`, items: [] }),
                Z = () => {
                    y.value.length !== 0 &&
                        ((X.total = Y.value),
                        (X.items = y.value),
                        X.post(`/transactions`, {
                            onSuccess: () => {
                                y.value = [];
                            },
                        }));
                },
                Q = (e) =>
                    new Intl.NumberFormat(`id-ID`, {
                        style: `currency`,
                        currency: `IDR`,
                        maximumFractionDigits: 0,
                    }).format(e);
            return (n, r) => (
                i(),
                a(
                    t,
                    null,
                    [
                        h(d(m), { title: `Catat Transaksi` }),
                        p(`div`, b, [
                            (r[13] ||= p(
                                `div`,
                                null,
                                [
                                    p(
                                        `h1`,
                                        {
                                            class: `text-xl font-bold text-gray-900`,
                                        },
                                        `Catat Penjualan`,
                                    ),
                                    p(
                                        `p`,
                                        { class: `text-xs text-gray-500` },
                                        `Pilih menu dari kategori`,
                                    ),
                                ],
                                -1,
                            )),
                            p(
                                `div`,
                                {
                                    class: g([
                                        `flex-1 space-y-6 overflow-y-auto`,
                                        y.value.length > 0
                                            ? `pb-[65vh]`
                                            : `pb-32`,
                                    ]),
                                },
                                [
                                    (i(!0),
                                    a(
                                        t,
                                        null,
                                        o(
                                            l.categories,
                                            (e) => (
                                                i(),
                                                a(
                                                    `div`,
                                                    {
                                                        key: e.id,
                                                        class: `space-y-3`,
                                                    },
                                                    [
                                                        p(`h2`, x, [
                                                            (r[3] ||= p(
                                                                `div`,
                                                                {
                                                                    class: `h-4 w-1.5 rounded-full bg-blue-600`,
                                                                },
                                                                null,
                                                                -1,
                                                            )),
                                                            f(
                                                                ` ` + v(e.name),
                                                                1,
                                                            ),
                                                        ]),
                                                        p(`div`, S, [
                                                            (i(!0),
                                                            a(
                                                                t,
                                                                null,
                                                                o(
                                                                    e.products,
                                                                    (e) => (
                                                                        i(),
                                                                        a(
                                                                            `button`,
                                                                            {
                                                                                key: e.id,
                                                                                onClick:
                                                                                    (
                                                                                        t,
                                                                                    ) =>
                                                                                        q(
                                                                                            e,
                                                                                        ),
                                                                                class: `group relative flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-gray-100 bg-white p-3.5 text-left shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition hover:border-blue-300 active:scale-95`,
                                                                            },
                                                                            [
                                                                                (r[4] ||=
                                                                                    p(
                                                                                        `div`,
                                                                                        {
                                                                                            class: `absolute top-0 right-0 -mt-8 -mr-8 h-16 w-16 rounded-full bg-blue-50 blur-xl transition group-hover:bg-blue-100`,
                                                                                        },
                                                                                        null,
                                                                                        -1,
                                                                                    )),
                                                                                p(
                                                                                    `div`,
                                                                                    w,
                                                                                    [
                                                                                        p(
                                                                                            `p`,
                                                                                            T,
                                                                                            v(
                                                                                                e.name,
                                                                                            ),
                                                                                            1,
                                                                                        ),
                                                                                        p(
                                                                                            `p`,
                                                                                            E,
                                                                                            v(
                                                                                                Q(
                                                                                                    e.price,
                                                                                                ),
                                                                                            ),
                                                                                            1,
                                                                                        ),
                                                                                    ],
                                                                                ),
                                                                                (r[5] ||=
                                                                                    p(
                                                                                        `div`,
                                                                                        {
                                                                                            class: `relative z-10 mt-3 self-end`,
                                                                                        },
                                                                                        [
                                                                                            p(
                                                                                                `div`,
                                                                                                {
                                                                                                    class: `flex h-7 w-7 items-center justify-center rounded-full bg-gray-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white`,
                                                                                                },
                                                                                                [
                                                                                                    p(
                                                                                                        `svg`,
                                                                                                        {
                                                                                                            class: `h-4 w-4`,
                                                                                                            fill: `none`,
                                                                                                            stroke: `currentColor`,
                                                                                                            viewBox: `0 0 24 24`,
                                                                                                        },
                                                                                                        [
                                                                                                            p(
                                                                                                                `path`,
                                                                                                                {
                                                                                                                    'stroke-linecap': `round`,
                                                                                                                    'stroke-linejoin': `round`,
                                                                                                                    'stroke-width': `2`,
                                                                                                                    d: `M12 6v6m0 0v6m0-6h6m-6 0H6`,
                                                                                                                },
                                                                                                            ),
                                                                                                        ],
                                                                                                    ),
                                                                                                ],
                                                                                            ),
                                                                                        ],
                                                                                        -1,
                                                                                    )),
                                                                            ],
                                                                            8,
                                                                            C,
                                                                        )
                                                                    ),
                                                                ),
                                                                128,
                                                            )),
                                                            e.products
                                                                .length === 0
                                                                ? (i(),
                                                                  a(
                                                                      `div`,
                                                                      D,
                                                                      ` Tidak ada produk aktif di kategori ini. `,
                                                                  ))
                                                                : s(``, !0),
                                                        ]),
                                                    ],
                                                )
                                            ),
                                        ),
                                        128,
                                    )),
                                    l.categories.length === 0
                                        ? (i(),
                                          a(`div`, O, [
                                              (r[7] ||= _(
                                                  `<div class="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50"><svg class="h-8 w-8 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg></div><h3 class="mb-1 font-bold text-gray-800">Belum Ada Produk</h3><p class="mb-4 px-4 text-xs text-gray-500"> Silakan tambahkan data di menu Produk terlebih dahulu. </p>`,
                                                  3,
                                              )),
                                              h(
                                                  d(u),
                                                  {
                                                      href: `/categories`,
                                                      class: `rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700`,
                                                  },
                                                  {
                                                      default: e(() => [
                                                          ...(r[6] ||= [
                                                              f(
                                                                  ` Atur Produk Sekarang `,
                                                                  -1,
                                                              ),
                                                          ]),
                                                      ]),
                                                      _: 1,
                                                  },
                                              ),
                                          ]))
                                        : s(``, !0),
                                ],
                                2,
                            ),
                            y.value.length > 0
                                ? (i(),
                                  a(`div`, k, [
                                      p(`div`, A, [
                                          p(`div`, j, [
                                              (r[8] ||= p(
                                                  `div`,
                                                  {
                                                      class: `flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600`,
                                                  },
                                                  [
                                                      p(
                                                          `svg`,
                                                          {
                                                              class: `h-4 w-4`,
                                                              fill: `none`,
                                                              stroke: `currentColor`,
                                                              viewBox: `0 0 24 24`,
                                                          },
                                                          [
                                                              p(`path`, {
                                                                  'stroke-linecap': `round`,
                                                                  'stroke-linejoin': `round`,
                                                                  'stroke-width': `2`,
                                                                  d: `M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z`,
                                                              }),
                                                          ],
                                                      ),
                                                  ],
                                                  -1,
                                              )),
                                              p(
                                                  `h3`,
                                                  M,
                                                  ` Pesanan (` +
                                                      v(
                                                          y.value.reduce(
                                                              (e, t) =>
                                                                  e + t.qty,
                                                              0,
                                                          ),
                                                      ) +
                                                      `) `,
                                                  1,
                                              ),
                                          ]),
                                          p(
                                              `button`,
                                              {
                                                  onClick: (r[0] ||= (e) =>
                                                      (y.value = [])),
                                                  class: `rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-500 transition hover:bg-red-100`,
                                              },
                                              ` Kosongkan `,
                                          ),
                                      ]),
                                      p(`div`, N, [
                                          (i(!0),
                                          a(
                                              t,
                                              null,
                                              o(
                                                  y.value,
                                                  (e, t) => (
                                                      i(),
                                                      a(
                                                          `div`,
                                                          {
                                                              key: e.product_id,
                                                              class: `flex items-center justify-between rounded-xl border border-gray-100/50 bg-gray-50/50 p-2.5`,
                                                          },
                                                          [
                                                              p(`div`, P, [
                                                                  p(
                                                                      `p`,
                                                                      F,
                                                                      v(
                                                                          e.product_name,
                                                                      ),
                                                                      1,
                                                                  ),
                                                                  p(
                                                                      `p`,
                                                                      I,
                                                                      v(
                                                                          Q(
                                                                              e.price,
                                                                          ),
                                                                      ),
                                                                      1,
                                                                  ),
                                                              ]),
                                                              p(`div`, L, [
                                                                  p(`div`, R, [
                                                                      p(
                                                                          `button`,
                                                                          {
                                                                              onClick:
                                                                                  (
                                                                                      e,
                                                                                  ) =>
                                                                                      J(
                                                                                          t,
                                                                                          -1,
                                                                                      ),
                                                                              class: `flex h-6 w-6 items-center justify-center rounded-full font-bold text-gray-500 transition hover:bg-gray-100 hover:text-gray-800`,
                                                                          },
                                                                          ` − `,
                                                                          8,
                                                                          z,
                                                                      ),
                                                                      p(
                                                                          `span`,
                                                                          B,
                                                                          v(
                                                                              e.qty,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      p(
                                                                          `button`,
                                                                          {
                                                                              onClick:
                                                                                  (
                                                                                      e,
                                                                                  ) =>
                                                                                      J(
                                                                                          t,
                                                                                          1,
                                                                                      ),
                                                                              class: `flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-600 transition hover:bg-blue-100`,
                                                                          },
                                                                          ` + `,
                                                                          8,
                                                                          V,
                                                                      ),
                                                                  ]),
                                                                  p(
                                                                      `span`,
                                                                      H,
                                                                      v(
                                                                          Q(
                                                                              e.subtotal,
                                                                          ),
                                                                      ),
                                                                      1,
                                                                  ),
                                                              ]),
                                                          ],
                                                      )
                                                  ),
                                              ),
                                              128,
                                          )),
                                      ]),
                                      p(`div`, U, [
                                          (r[11] ||= p(
                                              `p`,
                                              {
                                                  class: `mb-2 px-1 text-xs font-semibold tracking-wider text-gray-500 uppercase`,
                                              },
                                              ` Metode Pembayaran `,
                                              -1,
                                          )),
                                          p(`div`, W, [
                                              p(
                                                  `button`,
                                                  {
                                                      onClick: (r[1] ||= (e) =>
                                                          (d(X).payment_method =
                                                              `cash`)),
                                                      class: g([
                                                          `flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition`,
                                                          d(X)
                                                              .payment_method ===
                                                          `cash`
                                                              ? `border-blue-600 bg-blue-50 text-blue-700`
                                                              : `border-gray-200 bg-white text-gray-600 hover:bg-gray-50`,
                                                      ]),
                                                  },
                                                  [
                                                      ...(r[9] ||= [
                                                          p(
                                                              `svg`,
                                                              {
                                                                  class: `h-4 w-4`,
                                                                  fill: `none`,
                                                                  stroke: `currentColor`,
                                                                  viewBox: `0 0 24 24`,
                                                              },
                                                              [
                                                                  p(`path`, {
                                                                      'stroke-linecap': `round`,
                                                                      'stroke-linejoin': `round`,
                                                                      'stroke-width': `2`,
                                                                      d: `M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z`,
                                                                  }),
                                                              ],
                                                              -1,
                                                          ),
                                                          f(
                                                              ` Tunai (Cash) `,
                                                              -1,
                                                          ),
                                                      ]),
                                                  ],
                                                  2,
                                              ),
                                              p(
                                                  `button`,
                                                  {
                                                      onClick: (r[2] ||= (e) =>
                                                          (d(X).payment_method =
                                                              `qris`)),
                                                      class: g([
                                                          `flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition`,
                                                          d(X)
                                                              .payment_method ===
                                                          `qris`
                                                              ? `border-blue-600 bg-blue-50 text-blue-700`
                                                              : `border-gray-200 bg-white text-gray-600 hover:bg-gray-50`,
                                                      ]),
                                                  },
                                                  [
                                                      ...(r[10] ||= [
                                                          p(
                                                              `svg`,
                                                              {
                                                                  class: `h-4 w-4`,
                                                                  fill: `none`,
                                                                  stroke: `currentColor`,
                                                                  viewBox: `0 0 24 24`,
                                                              },
                                                              [
                                                                  p(`path`, {
                                                                      'stroke-linecap': `round`,
                                                                      'stroke-linejoin': `round`,
                                                                      'stroke-width': `2`,
                                                                      d: `M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z`,
                                                                  }),
                                                              ],
                                                              -1,
                                                          ),
                                                          f(` QRIS `, -1),
                                                      ]),
                                                  ],
                                                  2,
                                              ),
                                          ]),
                                      ]),
                                      p(
                                          `button`,
                                          {
                                              onClick: Z,
                                              disabled: d(X).processing,
                                              class: `flex w-full items-center justify-between rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3.5 font-bold text-white shadow-md shadow-blue-600/20 transition hover:shadow-lg hover:shadow-blue-600/30 active:scale-[0.98] disabled:opacity-50`,
                                          },
                                          [
                                              (r[12] ||= p(
                                                  `span`,
                                                  null,
                                                  `Bayar Sekarang`,
                                                  -1,
                                              )),
                                              p(`span`, K, v(Q(Y.value)), 1),
                                          ],
                                          8,
                                          G,
                                      ),
                                  ]))
                                : s(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { q as default };
