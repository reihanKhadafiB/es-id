import {
    I as e,
    Wt as t,
    X as n,
    Xt as r,
    Y as i,
    a,
    at as o,
    fr as s,
    ir as c,
    nt as l,
    q as u,
    r as d,
    rt as f,
    sr as p,
    ur as m,
} from './dist-DYbTWcPd.js';
import { t as h } from './app-B7_LtVGX.js';
var g = { class: `space-y-4 pb-20` },
    _ = { class: `flex items-start justify-between` },
    v = [`href`],
    y = { class: `scrollbar-hide -mx-4 overflow-x-auto px-4` },
    b = { class: `flex gap-2` },
    x = [`onClick`],
    S = {
        class: `overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)]`,
    },
    C = { class: `divide-y divide-gray-100` },
    w = { class: `flex items-center justify-between` },
    T = { class: `flex items-start gap-3` },
    E = { class: `mt-1` },
    D = {
        key: 0,
        class: `flex h-8 w-8 items-center justify-center rounded-full bg-green-50 text-green-600`,
    },
    O = {
        key: 1,
        class: `flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500`,
    },
    k = { class: `flex items-center gap-2` },
    A = { class: `text-[13px] font-semibold text-gray-900` },
    j = {
        key: 0,
        class: `rounded bg-blue-100 px-1.5 py-0.5 text-[9px] font-bold text-blue-700 uppercase`,
    },
    M = {
        key: 1,
        class: `rounded bg-gray-100 px-1.5 py-0.5 text-[9px] font-bold text-gray-600 uppercase`,
    },
    N = { class: `mt-0.5 text-[11px] text-gray-500` },
    P = { key: 0, class: `mt-0.5 text-[10px] font-medium text-red-500` },
    F = { class: `flex flex-col items-end text-right` },
    I = [`onClick`],
    L = { class: `mt-3 pl-11` },
    R = { class: `space-y-1 rounded-lg bg-gray-50 p-2.5 text-[11px]` },
    z = { class: `text-gray-400` },
    B = { class: `font-medium` },
    V = {
        key: 0,
        class: `flex flex-col items-center p-8 text-center text-sm text-gray-400`,
    },
    H = o({
        layout: h,
        __name: `Index`,
        props: { transactions: {}, selectedMonth: {}, availableMonths: {} },
        setup(o) {
            let h = (e) => {
                    s.get(
                        `/transactions`,
                        { month: e.target.value },
                        { preserveState: !0 },
                    );
                },
                H = (e) => {
                    confirm(
                        `Apakah Anda yakin ingin MEMBATALKAN transaksi ini? Data tidak akan dihapus tetapi tidak akan dihitung di laporan.`,
                    ) && a({}).put(`/transactions/${e}/void`);
                },
                U = (e) =>
                    new Intl.NumberFormat(`id-ID`, {
                        style: `currency`,
                        currency: `IDR`,
                        maximumFractionDigits: 0,
                    }).format(e),
                W = (e) =>
                    new Date(e).toLocaleString(`id-ID`, {
                        year: `numeric`,
                        month: `short`,
                        day: `numeric`,
                        hour: `2-digit`,
                        minute: `2-digit`,
                    }),
                G = (e) => {
                    let [t, n] = e.split(`-`);
                    return new Date(
                        parseInt(t),
                        parseInt(n) - 1,
                        1,
                    ).toLocaleDateString(`id-ID`, {
                        month: `long`,
                        year: `numeric`,
                    });
                };
            return (a, s) => (
                t(),
                n(
                    e,
                    null,
                    [
                        f(c(d), { title: `Riwayat Transaksi` }),
                        u(`div`, g, [
                            u(`div`, _, [
                                (s[1] ||= u(
                                    `div`,
                                    null,
                                    [
                                        u(
                                            `h1`,
                                            {
                                                class: `text-xl font-bold text-gray-900`,
                                            },
                                            ` Mutasi Transaksi `,
                                        ),
                                        u(
                                            `p`,
                                            { class: `text-xs text-gray-500` },
                                            ` Histori penjualan dan pembatalan `,
                                        ),
                                    ],
                                    -1,
                                )),
                                u(
                                    `a`,
                                    {
                                        href:
                                            `/transactions/export?month=` +
                                            o.selectedMonth,
                                        target: `_blank`,
                                        class: `flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-green-700`,
                                    },
                                    [
                                        ...(s[0] ||= [
                                            u(
                                                `svg`,
                                                {
                                                    class: `h-4 w-4`,
                                                    fill: `none`,
                                                    stroke: `currentColor`,
                                                    viewBox: `0 0 24 24`,
                                                },
                                                [
                                                    u(`path`, {
                                                        'stroke-linecap': `round`,
                                                        'stroke-linejoin': `round`,
                                                        'stroke-width': `2`,
                                                        d: `M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z`,
                                                    }),
                                                ],
                                                -1,
                                            ),
                                            l(` Export `, -1),
                                        ]),
                                    ],
                                    8,
                                    v,
                                ),
                            ]),
                            u(`div`, y, [
                                u(`div`, b, [
                                    (t(!0),
                                    n(
                                        e,
                                        null,
                                        r(
                                            o.availableMonths,
                                            (e) => (
                                                t(),
                                                n(
                                                    `button`,
                                                    {
                                                        key: e,
                                                        onClick: (t) =>
                                                            h({
                                                                target: {
                                                                    value: e,
                                                                },
                                                            }),
                                                        class: p([
                                                            `rounded-full border px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-all duration-200`,
                                                            o.selectedMonth ===
                                                            e
                                                                ? `border-blue-600 bg-blue-600 text-white shadow-md`
                                                                : `border-gray-200 bg-white text-gray-600 hover:bg-gray-50`,
                                                        ]),
                                                    },
                                                    m(G(e)),
                                                    11,
                                                    x,
                                                )
                                            ),
                                        ),
                                        128,
                                    )),
                                ]),
                            ]),
                            u(`div`, S, [
                                u(`div`, C, [
                                    (t(!0),
                                    n(
                                        e,
                                        null,
                                        r(
                                            o.transactions,
                                            (a) => (
                                                t(),
                                                n(
                                                    `div`,
                                                    {
                                                        key: a.id,
                                                        class: `relative p-4 transition-colors hover:bg-gray-50`,
                                                    },
                                                    [
                                                        u(`div`, w, [
                                                            u(`div`, T, [
                                                                u(`div`, E, [
                                                                    a.status ===
                                                                    `voided`
                                                                        ? (t(),
                                                                          n(
                                                                              `div`,
                                                                              O,
                                                                              [
                                                                                  ...(s[3] ||=
                                                                                      [
                                                                                          u(
                                                                                              `svg`,
                                                                                              {
                                                                                                  class: `h-4 w-4`,
                                                                                                  fill: `none`,
                                                                                                  stroke: `currentColor`,
                                                                                                  viewBox: `0 0 24 24`,
                                                                                              },
                                                                                              [
                                                                                                  u(
                                                                                                      `path`,
                                                                                                      {
                                                                                                          'stroke-linecap': `round`,
                                                                                                          'stroke-linejoin': `round`,
                                                                                                          'stroke-width': `2`,
                                                                                                          d: `M6 18L18 6M6 6l12 12`,
                                                                                                      },
                                                                                                  ),
                                                                                              ],
                                                                                              -1,
                                                                                          ),
                                                                                      ]),
                                                                              ],
                                                                          ))
                                                                        : (t(),
                                                                          n(
                                                                              `div`,
                                                                              D,
                                                                              [
                                                                                  ...(s[2] ||=
                                                                                      [
                                                                                          u(
                                                                                              `svg`,
                                                                                              {
                                                                                                  class: `h-4 w-4`,
                                                                                                  fill: `none`,
                                                                                                  stroke: `currentColor`,
                                                                                                  viewBox: `0 0 24 24`,
                                                                                              },
                                                                                              [
                                                                                                  u(
                                                                                                      `path`,
                                                                                                      {
                                                                                                          'stroke-linecap': `round`,
                                                                                                          'stroke-linejoin': `round`,
                                                                                                          'stroke-width': `2`,
                                                                                                          d: `M7 11l5-5m0 0l5 5m-5-5v12`,
                                                                                                      },
                                                                                                  ),
                                                                                              ],
                                                                                              -1,
                                                                                          ),
                                                                                      ]),
                                                                              ],
                                                                          )),
                                                                ]),
                                                                u(`div`, null, [
                                                                    u(
                                                                        `div`,
                                                                        k,
                                                                        [
                                                                            u(
                                                                                `p`,
                                                                                A,
                                                                                ` Penjualan #ESID-` +
                                                                                    m(
                                                                                        String(
                                                                                            a.id,
                                                                                        ).padStart(
                                                                                            5,
                                                                                            `0`,
                                                                                        ),
                                                                                    ),
                                                                                1,
                                                                            ),
                                                                            a.payment_method ===
                                                                            `qris`
                                                                                ? (t(),
                                                                                  n(
                                                                                      `span`,
                                                                                      j,
                                                                                      `QRIS`,
                                                                                  ))
                                                                                : (t(),
                                                                                  n(
                                                                                      `span`,
                                                                                      M,
                                                                                      `CASH`,
                                                                                  )),
                                                                        ],
                                                                    ),
                                                                    u(
                                                                        `p`,
                                                                        N,
                                                                        m(
                                                                            W(
                                                                                a.created_at,
                                                                            ),
                                                                        ),
                                                                        1,
                                                                    ),
                                                                    a.status ===
                                                                    `voided`
                                                                        ? (t(),
                                                                          n(
                                                                              `p`,
                                                                              P,
                                                                              ` Batal: ` +
                                                                                  m(
                                                                                      W(
                                                                                          a.voided_at,
                                                                                      ),
                                                                                  ),
                                                                              1,
                                                                          ))
                                                                        : i(
                                                                              ``,
                                                                              !0,
                                                                          ),
                                                                ]),
                                                            ]),
                                                            u(`div`, F, [
                                                                u(
                                                                    `p`,
                                                                    {
                                                                        class: p(
                                                                            [
                                                                                `text-sm font-bold`,
                                                                                a.status ===
                                                                                `voided`
                                                                                    ? `text-gray-400 line-through`
                                                                                    : `text-green-600`,
                                                                            ],
                                                                        ),
                                                                    },
                                                                    ` +` +
                                                                        m(
                                                                            U(
                                                                                a.total,
                                                                            ),
                                                                        ),
                                                                    3,
                                                                ),
                                                                a.status ===
                                                                `voided`
                                                                    ? i(``, !0)
                                                                    : (t(),
                                                                      n(
                                                                          `button`,
                                                                          {
                                                                              key: 0,
                                                                              onClick:
                                                                                  (
                                                                                      e,
                                                                                  ) =>
                                                                                      H(
                                                                                          a.id,
                                                                                      ),
                                                                              class: `mt-1 text-[14px] font-medium text-red-500 hover:underline`,
                                                                          },
                                                                          ` Batalkan `,
                                                                          8,
                                                                          I,
                                                                      )),
                                                            ]),
                                                        ]),
                                                        u(`div`, L, [
                                                            u(`div`, R, [
                                                                (t(!0),
                                                                n(
                                                                    e,
                                                                    null,
                                                                    r(
                                                                        a.items,
                                                                        (e) => (
                                                                            t(),
                                                                            n(
                                                                                `div`,
                                                                                {
                                                                                    key: e.id,
                                                                                    class: `flex justify-between text-gray-600`,
                                                                                },
                                                                                [
                                                                                    u(
                                                                                        `span`,
                                                                                        null,
                                                                                        [
                                                                                            u(
                                                                                                `span`,
                                                                                                z,
                                                                                                m(
                                                                                                    e.qty,
                                                                                                ) +
                                                                                                    `x`,
                                                                                                1,
                                                                                            ),
                                                                                            l(
                                                                                                ` ` +
                                                                                                    m(
                                                                                                        e.product_name,
                                                                                                    ),
                                                                                                1,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                    u(
                                                                                        `span`,
                                                                                        B,
                                                                                        m(
                                                                                            U(
                                                                                                e.subtotal,
                                                                                            ),
                                                                                        ),
                                                                                        1,
                                                                                    ),
                                                                                ],
                                                                            )
                                                                        ),
                                                                    ),
                                                                    128,
                                                                )),
                                                            ]),
                                                        ]),
                                                    ],
                                                )
                                            ),
                                        ),
                                        128,
                                    )),
                                    o.transactions.length === 0
                                        ? (t(),
                                          n(`div`, V, [
                                              ...(s[4] ||= [
                                                  u(
                                                      `svg`,
                                                      {
                                                          class: `mb-3 h-12 w-12 text-gray-300`,
                                                          fill: `none`,
                                                          stroke: `currentColor`,
                                                          viewBox: `0 0 24 24`,
                                                      },
                                                      [
                                                          u(`path`, {
                                                              'stroke-linecap': `round`,
                                                              'stroke-linejoin': `round`,
                                                              'stroke-width': `2`,
                                                              d: `M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z`,
                                                          }),
                                                      ],
                                                      -1,
                                                  ),
                                                  l(
                                                      ` Belum ada riwayat mutasi. `,
                                                      -1,
                                                  ),
                                              ]),
                                          ]))
                                        : i(``, !0),
                                ]),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { H as default };
