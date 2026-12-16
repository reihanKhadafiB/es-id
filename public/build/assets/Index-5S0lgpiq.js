import {
    Cn as e,
    I as t,
    Wt as n,
    X as r,
    Xt as i,
    Y as a,
    at as o,
    i as s,
    ir as c,
    nt as l,
    q as u,
    r as d,
    rt as f,
    sr as p,
    ur as m,
} from './dist-DYbTWcPd.js';
import { t as h } from './app-B7_LtVGX.js';
var g = { class: `flex h-full flex-col space-y-6` },
    _ = { class: `flex items-start justify-between` },
    v = [`href`],
    y = { class: `flex rounded-xl bg-gray-200 p-1` },
    b = { class: `space-y-4 pb-16` },
    x = { class: `mb-2 flex items-center justify-between` },
    S = { class: `font-bold text-gray-800` },
    C = {
        class: `rounded bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700`,
    },
    w = { class: `mt-2 flex flex-col gap-2 border-t border-gray-50 pt-2` },
    T = { class: `flex items-end justify-between` },
    E = { class: `text-sm font-semibold text-gray-800` },
    D = { class: `flex items-end justify-between` },
    O = { class: `text-sm font-semibold text-red-500` },
    k = {
        class: `flex items-end justify-between border-t border-dashed border-gray-200 pt-2`,
    },
    A = { class: `text-xl font-bold text-green-600` },
    j = { key: 0, class: `mt-3 border-t border-gray-100 pt-3` },
    M = { class: `flex flex-wrap gap-2` },
    N = { class: `ml-1 font-bold` },
    P = { key: 0, class: `p-8 text-center text-sm text-gray-500` },
    F = o({
        layout: h,
        __name: `Index`,
        props: { reports: {}, period: {} },
        setup(o) {
            let h = o,
                F = (e) =>
                    new Intl.NumberFormat(`id-ID`, {
                        style: `currency`,
                        currency: `IDR`,
                        maximumFractionDigits: 0,
                    }).format(e),
                I = (e) => {
                    let t = new Date(e);
                    if (h.period === `monthly`)
                        return t.toLocaleDateString(`id-ID`, {
                            year: `numeric`,
                            month: `long`,
                        });
                    if (h.period === `weekly`) {
                        let e = new Date(t);
                        return (
                            e.setDate(t.getDate() + 6),
                            `${t.toLocaleDateString(`id-ID`, { day: `numeric`, month: `short` })} - ${e.toLocaleDateString(`id-ID`, { day: `numeric`, month: `short` })}`
                        );
                    }
                    return t.toLocaleDateString(`id-ID`, {
                        weekday: `short`,
                        day: `numeric`,
                        month: `short`,
                        year: `numeric`,
                    });
                },
                L = [
                    { value: `daily`, label: `Harian` },
                    { value: `weekly`, label: `Mingguan` },
                    { value: `monthly`, label: `Bulanan` },
                ];
            return (h, R) => (
                n(),
                r(
                    t,
                    null,
                    [
                        f(c(d), { title: `Laporan Penjualan` }),
                        u(`div`, g, [
                            u(`div`, _, [
                                (R[1] ||= u(
                                    `div`,
                                    null,
                                    [
                                        u(
                                            `h1`,
                                            {
                                                class: `text-xl font-bold text-gray-900`,
                                            },
                                            `Laporan`,
                                        ),
                                        u(
                                            `p`,
                                            { class: `text-xs text-gray-500` },
                                            ` Rekap penjualan & pengeluaran `,
                                        ),
                                    ],
                                    -1,
                                )),
                                u(
                                    `a`,
                                    {
                                        href:
                                            `/reports/export?period=` +
                                            o.period,
                                        target: `_blank`,
                                        class: `flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-green-700`,
                                    },
                                    [
                                        ...(R[0] ||= [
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
                                            l(` Export Excel `, -1),
                                        ]),
                                    ],
                                    8,
                                    v,
                                ),
                            ]),
                            u(`div`, y, [
                                (n(),
                                r(
                                    t,
                                    null,
                                    i(L, (t) =>
                                        f(
                                            c(s),
                                            {
                                                key: t.value,
                                                href:
                                                    `/reports?period=` +
                                                    t.value,
                                                class: p([
                                                    `flex-1 rounded-lg py-2 text-center text-sm font-medium transition`,
                                                    o.period === t.value
                                                        ? `bg-white text-gray-900 shadow-sm`
                                                        : `text-gray-500 hover:text-gray-700`,
                                                ]),
                                            },
                                            {
                                                default: e(() => [
                                                    l(m(t.label), 1),
                                                ]),
                                                _: 2,
                                            },
                                            1032,
                                            [`href`, `class`],
                                        ),
                                    ),
                                    64,
                                )),
                            ]),
                            u(`div`, b, [
                                (n(!0),
                                r(
                                    t,
                                    null,
                                    i(
                                        o.reports,
                                        (e) => (
                                            n(),
                                            r(
                                                `div`,
                                                {
                                                    key: e.date,
                                                    class: `rounded-2xl border border-gray-100 bg-white p-4 shadow-sm`,
                                                },
                                                [
                                                    u(`div`, x, [
                                                        u(
                                                            `h3`,
                                                            S,
                                                            m(I(e.date)),
                                                            1,
                                                        ),
                                                        u(
                                                            `span`,
                                                            C,
                                                            m(
                                                                e.total_transactions,
                                                            ) + ` Transaksi`,
                                                            1,
                                                        ),
                                                    ]),
                                                    u(`div`, w, [
                                                        u(`div`, T, [
                                                            (R[2] ||= u(
                                                                `span`,
                                                                {
                                                                    class: `text-xs tracking-wider text-gray-500 uppercase`,
                                                                },
                                                                `Pendapatan`,
                                                                -1,
                                                            )),
                                                            u(
                                                                `span`,
                                                                E,
                                                                m(
                                                                    F(
                                                                        e.total_revenue,
                                                                    ),
                                                                ),
                                                                1,
                                                            ),
                                                        ]),
                                                        u(`div`, D, [
                                                            (R[3] ||= u(
                                                                `span`,
                                                                {
                                                                    class: `text-xs tracking-wider text-gray-500 uppercase`,
                                                                },
                                                                `Pengeluaran`,
                                                                -1,
                                                            )),
                                                            u(
                                                                `span`,
                                                                O,
                                                                `-` +
                                                                    m(
                                                                        F(
                                                                            e.total_expenses,
                                                                        ),
                                                                    ),
                                                                1,
                                                            ),
                                                        ]),
                                                        u(`div`, k, [
                                                            (R[4] ||= u(
                                                                `span`,
                                                                {
                                                                    class: `text-[11px] font-bold tracking-wider text-gray-600 uppercase`,
                                                                },
                                                                `Laba Bersih`,
                                                                -1,
                                                            )),
                                                            u(
                                                                `span`,
                                                                A,
                                                                m(
                                                                    F(
                                                                        e.net_profit,
                                                                    ),
                                                                ),
                                                                1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    Object.keys(e.breakdown)
                                                        .length > 0
                                                        ? (n(),
                                                          r(`div`, j, [
                                                              (R[5] ||= u(
                                                                  `p`,
                                                                  {
                                                                      class: `mb-2 text-xs font-semibold text-gray-600`,
                                                                  },
                                                                  ` Rincian Produk Terjual: `,
                                                                  -1,
                                                              )),
                                                              u(`div`, M, [
                                                                  (n(!0),
                                                                  r(
                                                                      t,
                                                                      null,
                                                                      i(
                                                                          e.breakdown,
                                                                          (
                                                                              e,
                                                                              t,
                                                                          ) => (
                                                                              n(),
                                                                              r(
                                                                                  `span`,
                                                                                  {
                                                                                      key: t,
                                                                                      class: `inline-flex items-center rounded border border-gray-200 bg-gray-50 px-2 py-1 text-[11px] text-gray-700`,
                                                                                  },
                                                                                  [
                                                                                      l(
                                                                                          m(
                                                                                              t,
                                                                                          ) +
                                                                                              ` `,
                                                                                          1,
                                                                                      ),
                                                                                      u(
                                                                                          `span`,
                                                                                          N,
                                                                                          `x` +
                                                                                              m(
                                                                                                  e,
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
                                                          ]))
                                                        : a(``, !0),
                                                ],
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                                o.reports.length === 0
                                    ? (n(),
                                      r(
                                          `div`,
                                          P,
                                          ` Tidak ada data laporan untuk periode ini. `,
                                      ))
                                    : a(``, !0),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { F as default };
