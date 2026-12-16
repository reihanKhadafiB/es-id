import {
    A as e,
    D as t,
    E as n,
    I as r,
    Jn as i,
    Tn as a,
    Wt as o,
    X as s,
    Xt as c,
    Y as l,
    a as u,
    at as d,
    ir as f,
    nt as p,
    q as m,
    r as h,
    rt as g,
    ur as _,
} from './dist-DYbTWcPd.js';
import { t as v } from './app-B7_LtVGX.js';
var y = { class: `space-y-6` },
    b = [`value`],
    x = [`disabled`],
    S = {
        class: `divide-y divide-gray-100 overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)]`,
    },
    C = { key: 0, class: `flex flex-col gap-2` },
    w = [`value`],
    T = { class: `mt-1 flex gap-2` },
    E = [`onClick`],
    D = { key: 1 },
    O = { class: `flex items-start justify-between` },
    k = { class: `font-bold text-gray-800` },
    A = { class: `mt-0.5 text-[11px] text-gray-500` },
    j = { class: `font-bold text-blue-600` },
    M = {
        class: `mt-3 flex items-center justify-between border-t border-gray-100/60 pt-3`,
    },
    N = {
        class: `flex cursor-pointer items-center gap-2 text-[12px] font-medium text-gray-600`,
    },
    P = [`checked`, `onChange`],
    F = { class: `flex items-center gap-2` },
    I = [`onClick`],
    L = [`onClick`],
    R = { key: 0, class: `p-8 text-center text-sm text-gray-500` },
    z = d({
        layout: v,
        __name: `Index`,
        props: { products: {}, categories: {} },
        setup(d) {
            let v = u({ category_id: ``, name: ``, price: ``, is_active: !0 }),
                z = u({ category_id: ``, name: ``, price: ``, is_active: !0 }),
                B = i(null),
                V = () => {
                    v.post(`/products`, {
                        onSuccess: () => v.reset(`name`, `price`),
                    });
                },
                H = (e) => {
                    ((B.value = e.id),
                        (z.category_id = e.category_id),
                        (z.name = e.name),
                        (z.price = e.price),
                        (z.is_active = e.is_active));
                },
                U = (e) => {
                    z.put(`/products/${e}`, {
                        onSuccess: () => {
                            B.value = null;
                        },
                    });
                },
                W = (e) => {
                    u({ ...e, is_active: !e.is_active }).put(
                        `/products/${e.id}`,
                    );
                },
                G = (e) => {
                    confirm(`Apakah Anda yakin ingin menghapus produk ini?`) &&
                        u({}).delete(`/products/${e}`);
                },
                K = (e) =>
                    new Intl.NumberFormat(`id-ID`, {
                        style: `currency`,
                        currency: `IDR`,
                        maximumFractionDigits: 0,
                    }).format(e);
            return (i, u) => (
                o(),
                s(
                    r,
                    null,
                    [
                        g(f(h), { title: `Manajemen Produk` }),
                        m(`div`, y, [
                            (u[10] ||= m(
                                `div`,
                                { class: `flex items-center justify-between` },
                                [
                                    m(
                                        `h1`,
                                        {
                                            class: `text-xl font-bold text-gray-900`,
                                        },
                                        `Produk`,
                                    ),
                                ],
                                -1,
                            )),
                            m(
                                `form`,
                                {
                                    onSubmit: e(V, [`prevent`]),
                                    class: `space-y-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm`,
                                },
                                [
                                    (u[8] ||= m(
                                        `h2`,
                                        {
                                            class: `text-sm font-semibold text-gray-800`,
                                        },
                                        ` Tambah Produk Baru `,
                                        -1,
                                    )),
                                    m(`div`, null, [
                                        a(
                                            m(
                                                `select`,
                                                {
                                                    'onUpdate:modelValue':
                                                        (u[0] ||= (e) =>
                                                            (f(v).category_id =
                                                                e)),
                                                    required: ``,
                                                    class: `w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500`,
                                                },
                                                [
                                                    (u[7] ||= m(
                                                        `option`,
                                                        {
                                                            value: ``,
                                                            disabled: ``,
                                                        },
                                                        `Pilih Kategori`,
                                                        -1,
                                                    )),
                                                    (o(!0),
                                                    s(
                                                        r,
                                                        null,
                                                        c(
                                                            d.categories,
                                                            (e) => (
                                                                o(),
                                                                s(
                                                                    `option`,
                                                                    {
                                                                        key: e.id,
                                                                        value: e.id,
                                                                    },
                                                                    _(e.name),
                                                                    9,
                                                                    b,
                                                                )
                                                            ),
                                                        ),
                                                        128,
                                                    )),
                                                ],
                                                512,
                                            ),
                                            [[n, f(v).category_id]],
                                        ),
                                    ]),
                                    m(`div`, null, [
                                        a(
                                            m(
                                                `input`,
                                                {
                                                    'onUpdate:modelValue':
                                                        (u[1] ||= (e) =>
                                                            (f(v).name = e)),
                                                    type: `text`,
                                                    placeholder: `Nama Produk`,
                                                    required: ``,
                                                    class: `w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500`,
                                                },
                                                null,
                                                512,
                                            ),
                                            [[t, f(v).name]],
                                        ),
                                    ]),
                                    m(`div`, null, [
                                        a(
                                            m(
                                                `input`,
                                                {
                                                    'onUpdate:modelValue':
                                                        (u[2] ||= (e) =>
                                                            (f(v).price = e)),
                                                    type: `number`,
                                                    placeholder: `Harga (Rp)`,
                                                    required: ``,
                                                    min: `0`,
                                                    class: `w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500`,
                                                },
                                                null,
                                                512,
                                            ),
                                            [[t, f(v).price]],
                                        ),
                                    ]),
                                    m(
                                        `button`,
                                        {
                                            type: `submit`,
                                            disabled: f(v).processing,
                                            class: `w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50`,
                                        },
                                        ` Simpan Produk `,
                                        8,
                                        x,
                                    ),
                                ],
                                32,
                            ),
                            m(`div`, S, [
                                (o(!0),
                                s(
                                    r,
                                    null,
                                    c(
                                        d.products,
                                        (e) => (
                                            o(),
                                            s(
                                                `div`,
                                                {
                                                    key: e.id,
                                                    class: `flex flex-col gap-2 p-4 transition hover:bg-gray-50`,
                                                },
                                                [
                                                    B.value === e.id
                                                        ? (o(),
                                                          s(`div`, C, [
                                                              a(
                                                                  m(
                                                                      `select`,
                                                                      {
                                                                          'onUpdate:modelValue':
                                                                              (u[3] ||=
                                                                                  (
                                                                                      e,
                                                                                  ) =>
                                                                                      (f(
                                                                                          z,
                                                                                      ).category_id =
                                                                                          e)),
                                                                          class: `w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:ring-blue-500`,
                                                                      },
                                                                      [
                                                                          (o(
                                                                              !0,
                                                                          ),
                                                                          s(
                                                                              r,
                                                                              null,
                                                                              c(
                                                                                  d.categories,
                                                                                  (
                                                                                      e,
                                                                                  ) => (
                                                                                      o(),
                                                                                      s(
                                                                                          `option`,
                                                                                          {
                                                                                              key: e.id,
                                                                                              value: e.id,
                                                                                          },
                                                                                          _(
                                                                                              e.name,
                                                                                          ),
                                                                                          9,
                                                                                          w,
                                                                                      )
                                                                                  ),
                                                                              ),
                                                                              128,
                                                                          )),
                                                                      ],
                                                                      512,
                                                                  ),
                                                                  [
                                                                      [
                                                                          n,
                                                                          f(z)
                                                                              .category_id,
                                                                      ],
                                                                  ],
                                                              ),
                                                              a(
                                                                  m(
                                                                      `input`,
                                                                      {
                                                                          'onUpdate:modelValue':
                                                                              (u[4] ||=
                                                                                  (
                                                                                      e,
                                                                                  ) =>
                                                                                      (f(
                                                                                          z,
                                                                                      ).name =
                                                                                          e)),
                                                                          type: `text`,
                                                                          class: `w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:ring-blue-500`,
                                                                      },
                                                                      null,
                                                                      512,
                                                                  ),
                                                                  [
                                                                      [
                                                                          t,
                                                                          f(z)
                                                                              .name,
                                                                      ],
                                                                  ],
                                                              ),
                                                              a(
                                                                  m(
                                                                      `input`,
                                                                      {
                                                                          'onUpdate:modelValue':
                                                                              (u[5] ||=
                                                                                  (
                                                                                      e,
                                                                                  ) =>
                                                                                      (f(
                                                                                          z,
                                                                                      ).price =
                                                                                          e)),
                                                                          type: `number`,
                                                                          class: `w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:ring-blue-500`,
                                                                      },
                                                                      null,
                                                                      512,
                                                                  ),
                                                                  [
                                                                      [
                                                                          t,
                                                                          f(z)
                                                                              .price,
                                                                      ],
                                                                  ],
                                                              ),
                                                              m(`div`, T, [
                                                                  m(
                                                                      `button`,
                                                                      {
                                                                          onClick:
                                                                              (
                                                                                  t,
                                                                              ) =>
                                                                                  U(
                                                                                      e.id,
                                                                                  ),
                                                                          class: `flex-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700`,
                                                                      },
                                                                      ` Simpan `,
                                                                      8,
                                                                      E,
                                                                  ),
                                                                  m(
                                                                      `button`,
                                                                      {
                                                                          onClick:
                                                                              (u[6] ||=
                                                                                  (
                                                                                      e,
                                                                                  ) =>
                                                                                      (B.value =
                                                                                          null)),
                                                                          class: `flex-1 rounded-lg bg-gray-200 px-3 py-1.5 text-xs font-bold text-gray-500 hover:bg-gray-300`,
                                                                      },
                                                                      ` Batal `,
                                                                  ),
                                                              ]),
                                                          ]))
                                                        : (o(),
                                                          s(`div`, D, [
                                                              m(`div`, O, [
                                                                  m(
                                                                      `div`,
                                                                      null,
                                                                      [
                                                                          m(
                                                                              `h3`,
                                                                              k,
                                                                              _(
                                                                                  e.name,
                                                                              ),
                                                                              1,
                                                                          ),
                                                                          m(
                                                                              `p`,
                                                                              A,
                                                                              _(
                                                                                  e
                                                                                      .category
                                                                                      .name,
                                                                              ),
                                                                              1,
                                                                          ),
                                                                      ],
                                                                  ),
                                                                  m(
                                                                      `span`,
                                                                      j,
                                                                      _(
                                                                          K(
                                                                              e.price,
                                                                          ),
                                                                      ),
                                                                      1,
                                                                  ),
                                                              ]),
                                                              m(`div`, M, [
                                                                  m(
                                                                      `label`,
                                                                      N,
                                                                      [
                                                                          m(
                                                                              `input`,
                                                                              {
                                                                                  type: `checkbox`,
                                                                                  checked:
                                                                                      e.is_active,
                                                                                  onChange:
                                                                                      (
                                                                                          t,
                                                                                      ) =>
                                                                                          W(
                                                                                              e,
                                                                                          ),
                                                                                  class: `rounded border-gray-300 text-blue-600 focus:ring-blue-500`,
                                                                              },
                                                                              null,
                                                                              40,
                                                                              P,
                                                                          ),
                                                                          (u[9] ||=
                                                                              p(
                                                                                  ` Aktif Dijual `,
                                                                                  -1,
                                                                              )),
                                                                      ],
                                                                  ),
                                                                  m(`div`, F, [
                                                                      m(
                                                                          `button`,
                                                                          {
                                                                              onClick:
                                                                                  (
                                                                                      t,
                                                                                  ) =>
                                                                                      H(
                                                                                          e,
                                                                                      ),
                                                                              class: `rounded-lg bg-blue-50 px-2 py-1.5 text-[11px] font-bold text-blue-500 transition hover:bg-blue-100`,
                                                                          },
                                                                          ` Edit `,
                                                                          8,
                                                                          I,
                                                                      ),
                                                                      m(
                                                                          `button`,
                                                                          {
                                                                              onClick:
                                                                                  (
                                                                                      t,
                                                                                  ) =>
                                                                                      G(
                                                                                          e.id,
                                                                                      ),
                                                                              class: `rounded-lg bg-red-50 px-2 py-1.5 text-[11px] font-bold text-red-500 transition hover:bg-red-100`,
                                                                          },
                                                                          ` Hapus `,
                                                                          8,
                                                                          L,
                                                                      ),
                                                                  ]),
                                                              ]),
                                                          ])),
                                                ],
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                                d.products.length === 0
                                    ? (o(),
                                      s(
                                          `div`,
                                          R,
                                          ` Belum ada produk. Tambahkan kategori terlebih dahulu. `,
                                      ))
                                    : l(``, !0),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { z as default };
