import {
    A as e,
    D as t,
    I as n,
    Tn as r,
    Wt as i,
    X as a,
    Xt as o,
    Y as s,
    a as c,
    at as l,
    ir as u,
    q as d,
    r as f,
    rt as p,
    ur as m,
} from './dist-DYbTWcPd.js';
import { t as h } from './app-B7_LtVGX.js';
var g = { class: `space-y-6 pb-20` },
    _ = [`disabled`],
    v = {
        class: `divide-y divide-gray-100 overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)]`,
    },
    y = { class: `flex items-start justify-between` },
    b = { class: `font-bold text-gray-800` },
    x = { class: `mt-0.5 text-[11px] text-gray-500` },
    S = { class: `font-bold text-red-500` },
    C = { class: `mt-2 flex justify-end border-t border-gray-100 pt-2` },
    w = [`onClick`],
    T = { key: 0, class: `p-8 text-center text-sm text-gray-500` },
    E = l({
        layout: h,
        __name: `Index`,
        props: { expenses: {} },
        setup(l) {
            let h = c({
                    description: ``,
                    amount: ``,
                    expense_date: new Date().toISOString().split(`T`)[0],
                }),
                E = () => {
                    h.post(`/expenses`, {
                        onSuccess: () => h.reset(`description`, `amount`),
                    });
                },
                D = (e) => {
                    confirm(`Hapus catatan pengeluaran ini?`) &&
                        c({}).delete(`/expenses/${e}`);
                },
                O = (e) =>
                    new Intl.NumberFormat(`id-ID`, {
                        style: `currency`,
                        currency: `IDR`,
                        maximumFractionDigits: 0,
                    }).format(e),
                k = (e) =>
                    new Date(e).toLocaleDateString(`id-ID`, {
                        year: `numeric`,
                        month: `short`,
                        day: `numeric`,
                    });
            return (c, A) => (
                i(),
                a(
                    n,
                    null,
                    [
                        p(u(f), { title: `Pengeluaran Operasional` }),
                        d(`div`, g, [
                            (A[8] ||= d(
                                `div`,
                                null,
                                [
                                    d(
                                        `h1`,
                                        {
                                            class: `text-xl font-bold text-gray-900`,
                                        },
                                        `Pengeluaran`,
                                    ),
                                    d(
                                        `p`,
                                        { class: `text-xs text-gray-500` },
                                        `Catat biaya operasional harian`,
                                    ),
                                ],
                                -1,
                            )),
                            d(
                                `form`,
                                {
                                    onSubmit: e(E, [`prevent`]),
                                    class: `space-y-4 rounded-[20px] border border-gray-100 bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)]`,
                                },
                                [
                                    (A[6] ||= d(
                                        `h2`,
                                        {
                                            class: `text-sm font-semibold text-gray-800`,
                                        },
                                        ` Tambah Pengeluaran `,
                                        -1,
                                    )),
                                    d(`div`, null, [
                                        (A[3] ||= d(
                                            `label`,
                                            {
                                                class: `mb-1 block text-[11px] font-semibold tracking-wider text-gray-500 uppercase`,
                                            },
                                            `Tanggal`,
                                            -1,
                                        )),
                                        r(
                                            d(
                                                `input`,
                                                {
                                                    'onUpdate:modelValue':
                                                        (A[0] ||= (e) =>
                                                            (u(h).expense_date =
                                                                e)),
                                                    type: `date`,
                                                    required: ``,
                                                    class: `w-full rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500`,
                                                },
                                                null,
                                                512,
                                            ),
                                            [[t, u(h).expense_date]],
                                        ),
                                    ]),
                                    d(`div`, null, [
                                        (A[4] ||= d(
                                            `label`,
                                            {
                                                class: `mb-1 block text-[11px] font-semibold tracking-wider text-gray-500 uppercase`,
                                            },
                                            `Deskripsi / Catatan`,
                                            -1,
                                        )),
                                        r(
                                            d(
                                                `input`,
                                                {
                                                    'onUpdate:modelValue':
                                                        (A[1] ||= (e) =>
                                                            (u(h).description =
                                                                e)),
                                                    type: `text`,
                                                    placeholder: `Contoh: Beli es batu, sedotan`,
                                                    required: ``,
                                                    class: `w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500`,
                                                },
                                                null,
                                                512,
                                            ),
                                            [[t, u(h).description]],
                                        ),
                                    ]),
                                    d(`div`, null, [
                                        (A[5] ||= d(
                                            `label`,
                                            {
                                                class: `mb-1 block text-[11px] font-semibold tracking-wider text-gray-500 uppercase`,
                                            },
                                            `Nominal (Rp)`,
                                            -1,
                                        )),
                                        r(
                                            d(
                                                `input`,
                                                {
                                                    'onUpdate:modelValue':
                                                        (A[2] ||= (e) =>
                                                            (u(h).amount = e)),
                                                    type: `number`,
                                                    placeholder: `Contoh: 15000`,
                                                    required: ``,
                                                    min: `1`,
                                                    class: `w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500`,
                                                },
                                                null,
                                                512,
                                            ),
                                            [[t, u(h).amount]],
                                        ),
                                    ]),
                                    d(
                                        `button`,
                                        {
                                            type: `submit`,
                                            disabled: u(h).processing,
                                            class: `w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50`,
                                        },
                                        ` Simpan Pengeluaran `,
                                        8,
                                        _,
                                    ),
                                ],
                                32,
                            ),
                            d(`div`, v, [
                                (A[7] ||= d(
                                    `div`,
                                    {
                                        class: `flex items-center justify-between border-b border-gray-100 bg-gray-50 p-3`,
                                    },
                                    [
                                        d(
                                            `h3`,
                                            {
                                                class: `text-xs font-bold tracking-wider text-gray-700 uppercase`,
                                            },
                                            ` Riwayat Pengeluaran `,
                                        ),
                                    ],
                                    -1,
                                )),
                                (i(!0),
                                a(
                                    n,
                                    null,
                                    o(
                                        l.expenses,
                                        (e) => (
                                            i(),
                                            a(
                                                `div`,
                                                {
                                                    key: e.id,
                                                    class: `flex flex-col gap-2 p-4 transition hover:bg-gray-50`,
                                                },
                                                [
                                                    d(`div`, y, [
                                                        d(`div`, null, [
                                                            d(
                                                                `h4`,
                                                                b,
                                                                m(
                                                                    e.description,
                                                                ),
                                                                1,
                                                            ),
                                                            d(
                                                                `p`,
                                                                x,
                                                                m(
                                                                    k(
                                                                        e.expense_date,
                                                                    ),
                                                                ),
                                                                1,
                                                            ),
                                                        ]),
                                                        d(
                                                            `span`,
                                                            S,
                                                            `-` +
                                                                m(O(e.amount)),
                                                            1,
                                                        ),
                                                    ]),
                                                    d(`div`, C, [
                                                        d(
                                                            `button`,
                                                            {
                                                                onClick: (t) =>
                                                                    D(e.id),
                                                                class: `rounded-lg bg-red-50 px-2 py-1.5 text-[11px] font-bold text-red-500 transition hover:bg-red-100`,
                                                            },
                                                            ` Hapus `,
                                                            8,
                                                            w,
                                                        ),
                                                    ]),
                                                ],
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                                l.expenses.length === 0
                                    ? (i(),
                                      a(
                                          `div`,
                                          T,
                                          ` Belum ada data pengeluaran. `,
                                      ))
                                    : s(``, !0),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { E as default };
