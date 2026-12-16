import {
    A as e,
    D as t,
    I as n,
    Jn as r,
    Tn as i,
    Wt as a,
    X as o,
    Xt as s,
    Y as c,
    a as l,
    at as u,
    ir as d,
    nt as f,
    q as p,
    r as m,
    rt as h,
    ur as g,
} from './dist-DYbTWcPd.js';
import { t as _ } from './app-B7_LtVGX.js';
var v = { class: `space-y-6` },
    y = [`disabled`],
    b = {
        class: `overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)]`,
    },
    x = { class: `divide-y divide-gray-50` },
    S = { key: 0, class: `flex items-center gap-2` },
    C = [`onClick`],
    w = { key: 1, class: `flex items-center justify-between` },
    T = { class: `flex items-center gap-3` },
    E = { class: `text-sm font-semibold text-gray-800` },
    D = { class: `flex items-center gap-1` },
    O = [`onClick`],
    k = [`onClick`],
    A = {
        key: 0,
        class: `flex flex-col items-center justify-center p-8 text-sm text-gray-400`,
    },
    j = u({
        layout: _,
        __name: `Index`,
        props: { categories: {} },
        setup(u) {
            let _ = l({ name: `` }),
                j = l({ name: `` }),
                M = r(null),
                N = () => {
                    _.post(`/categories`, { onSuccess: () => _.reset() });
                },
                P = (e) => {
                    ((M.value = e.id), (j.name = e.name));
                },
                F = (e) => {
                    j.put(`/categories/${e}`, {
                        onSuccess: () => {
                            M.value = null;
                        },
                    });
                },
                I = (e) => {
                    confirm(
                        `Apakah Anda yakin ingin menghapus kategori ini?`,
                    ) && _.delete(`/categories/${e}`);
                };
            return (r, l) => (
                a(),
                o(
                    n,
                    null,
                    [
                        h(d(m), { title: `Kategori Produk` }),
                        p(`div`, v, [
                            (l[8] ||= p(
                                `div`,
                                { class: `flex items-center justify-between` },
                                [
                                    p(
                                        `h1`,
                                        {
                                            class: `text-xl font-bold text-gray-900`,
                                        },
                                        `Kategori`,
                                    ),
                                ],
                                -1,
                            )),
                            p(
                                `form`,
                                {
                                    onSubmit: e(N, [`prevent`]),
                                    class: `flex items-center gap-2 rounded-[20px] border border-gray-100 bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)]`,
                                },
                                [
                                    (l[3] ||= p(
                                        `div`,
                                        {
                                            class: `flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600`,
                                        },
                                        [
                                            p(
                                                `svg`,
                                                {
                                                    class: `h-5 w-5`,
                                                    fill: `none`,
                                                    stroke: `currentColor`,
                                                    viewBox: `0 0 24 24`,
                                                },
                                                [
                                                    p(`path`, {
                                                        'stroke-linecap': `round`,
                                                        'stroke-linejoin': `round`,
                                                        'stroke-width': `2`,
                                                        d: `M12 6v6m0 0v6m0-6h6m-6 0H6`,
                                                    }),
                                                ],
                                            ),
                                        ],
                                        -1,
                                    )),
                                    i(
                                        p(
                                            `input`,
                                            {
                                                'onUpdate:modelValue': (l[0] ||=
                                                    (e) => (d(_).name = e)),
                                                type: `text`,
                                                placeholder: `Buat kategori baru...`,
                                                required: ``,
                                                class: `flex-1 border-0 bg-transparent text-sm font-medium text-gray-900 placeholder-gray-400 focus:ring-0`,
                                            },
                                            null,
                                            512,
                                        ),
                                        [[t, d(_).name]],
                                    ),
                                    p(
                                        `button`,
                                        {
                                            type: `submit`,
                                            disabled: d(_).processing,
                                            class: `rounded-full px-3 py-2 text-sm font-bold text-blue-600 transition hover:bg-blue-50 disabled:opacity-50`,
                                        },
                                        ` Simpan `,
                                        8,
                                        y,
                                    ),
                                ],
                                32,
                            ),
                            p(`div`, b, [
                                p(`ul`, x, [
                                    (a(!0),
                                    o(
                                        n,
                                        null,
                                        s(
                                            u.categories,
                                            (e) => (
                                                a(),
                                                o(
                                                    `li`,
                                                    {
                                                        key: e.id,
                                                        class: `p-4 transition hover:bg-gray-50`,
                                                    },
                                                    [
                                                        M.value === e.id
                                                            ? (a(),
                                                              o(`div`, S, [
                                                                  i(
                                                                      p(
                                                                          `input`,
                                                                          {
                                                                              'onUpdate:modelValue':
                                                                                  (l[1] ||=
                                                                                      (
                                                                                          e,
                                                                                      ) =>
                                                                                          (d(
                                                                                              j,
                                                                                          ).name =
                                                                                              e)),
                                                                              type: `text`,
                                                                              required: ``,
                                                                              class: `flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:ring-blue-500`,
                                                                          },
                                                                          null,
                                                                          512,
                                                                      ),
                                                                      [
                                                                          [
                                                                              t,
                                                                              d(
                                                                                  j,
                                                                              )
                                                                                  .name,
                                                                          ],
                                                                      ],
                                                                  ),
                                                                  p(
                                                                      `button`,
                                                                      {
                                                                          onClick:
                                                                              (
                                                                                  t,
                                                                              ) =>
                                                                                  F(
                                                                                      e.id,
                                                                                  ),
                                                                          class: `rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700`,
                                                                      },
                                                                      ` Simpan `,
                                                                      8,
                                                                      C,
                                                                  ),
                                                                  p(
                                                                      `button`,
                                                                      {
                                                                          onClick:
                                                                              (l[2] ||=
                                                                                  (
                                                                                      e,
                                                                                  ) =>
                                                                                      (M.value =
                                                                                          null)),
                                                                          class: `rounded-lg bg-gray-200 px-3 py-1.5 text-xs font-bold text-gray-500 hover:bg-gray-300`,
                                                                      },
                                                                      ` Batal `,
                                                                  ),
                                                              ]))
                                                            : (a(),
                                                              o(`div`, w, [
                                                                  p(`div`, T, [
                                                                      (l[4] ||=
                                                                          p(
                                                                              `div`,
                                                                              {
                                                                                  class: `flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-gray-50 text-gray-500`,
                                                                              },
                                                                              [
                                                                                  p(
                                                                                      `svg`,
                                                                                      {
                                                                                          class: `h-5 w-5`,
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
                                                                                                  d: `M4 6h16M4 10h16M4 14h16M4 18h16`,
                                                                                              },
                                                                                          ),
                                                                                      ],
                                                                                  ),
                                                                              ],
                                                                              -1,
                                                                          )),
                                                                      p(
                                                                          `span`,
                                                                          E,
                                                                          g(
                                                                              e.name,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                  ]),
                                                                  p(`div`, D, [
                                                                      p(
                                                                          `button`,
                                                                          {
                                                                              onClick:
                                                                                  (
                                                                                      t,
                                                                                  ) =>
                                                                                      P(
                                                                                          e,
                                                                                      ),
                                                                              class: `flex items-center justify-center rounded-full p-2 text-blue-500 transition hover:bg-blue-50`,
                                                                              title: `Edit`,
                                                                          },
                                                                          [
                                                                              ...(l[5] ||=
                                                                                  [
                                                                                      p(
                                                                                          `svg`,
                                                                                          {
                                                                                              class: `h-5 w-5`,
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
                                                                                                      d: `M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z`,
                                                                                                  },
                                                                                              ),
                                                                                          ],
                                                                                          -1,
                                                                                      ),
                                                                                  ]),
                                                                          ],
                                                                          8,
                                                                          O,
                                                                      ),
                                                                      p(
                                                                          `button`,
                                                                          {
                                                                              onClick:
                                                                                  (
                                                                                      t,
                                                                                  ) =>
                                                                                      I(
                                                                                          e.id,
                                                                                      ),
                                                                              class: `flex items-center justify-center rounded-full p-2 text-red-500 transition hover:bg-red-50`,
                                                                              title: `Hapus`,
                                                                          },
                                                                          [
                                                                              ...(l[6] ||=
                                                                                  [
                                                                                      p(
                                                                                          `svg`,
                                                                                          {
                                                                                              class: `h-5 w-5`,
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
                                                                                                      d: `M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16`,
                                                                                                  },
                                                                                              ),
                                                                                          ],
                                                                                          -1,
                                                                                      ),
                                                                                  ]),
                                                                          ],
                                                                          8,
                                                                          k,
                                                                      ),
                                                                  ]),
                                                              ])),
                                                    ],
                                                )
                                            ),
                                        ),
                                        128,
                                    )),
                                    u.categories.length === 0
                                        ? (a(),
                                          o(`li`, A, [
                                              ...(l[7] ||= [
                                                  p(
                                                      `svg`,
                                                      {
                                                          class: `mb-2 h-12 w-12 text-gray-200`,
                                                          fill: `none`,
                                                          stroke: `currentColor`,
                                                          viewBox: `0 0 24 24`,
                                                      },
                                                      [
                                                          p(`path`, {
                                                              'stroke-linecap': `round`,
                                                              'stroke-linejoin': `round`,
                                                              'stroke-width': `2`,
                                                              d: `M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4`,
                                                          }),
                                                      ],
                                                      -1,
                                                  ),
                                                  f(
                                                      ` Belum ada kategori. `,
                                                      -1,
                                                  ),
                                              ]),
                                          ]))
                                        : c(``, !0),
                                ]),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { j as default };
