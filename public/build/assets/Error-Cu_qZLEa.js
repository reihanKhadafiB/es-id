import {
    Cn as e,
    I as t,
    K as n,
    Wt as r,
    X as i,
    at as a,
    i as o,
    ir as s,
    nt as c,
    q as l,
    r as u,
    rt as d,
    ur as f,
} from './dist-DYbTWcPd.js';
import { t as p } from './app-B7_LtVGX.js';
var m = {
        class: `flex min-h-[60vh] flex-col items-center justify-center space-y-6 px-6 text-center`,
    },
    h = {
        class: `relative mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-blue-50 shadow-inner`,
    },
    g = {
        class: `relative z-10 h-16 w-16 text-blue-600`,
        fill: `none`,
        viewBox: `0 0 24 24`,
        'stroke-width': `1.5`,
        stroke: `currentColor`,
    },
    _ = [`d`],
    v = {
        class: `absolute -right-2 -bottom-2 rounded-full bg-white p-2 shadow-md`,
    },
    y = { class: `text-xs font-bold text-gray-800` },
    b = { class: `space-y-3` },
    x = { class: `text-2xl font-extrabold tracking-tight text-gray-900` },
    S = { class: `mx-auto max-w-xs text-sm leading-relaxed text-gray-500` },
    C = { class: `w-full pt-8` },
    w = a({
        layout: p,
        __name: `Error`,
        props: { status: {} },
        setup(a) {
            let p = a,
                w = n(
                    () =>
                        ({
                            503: `Layanan Tidak Tersedia`,
                            500: `Kesalahan Server`,
                            404: `Halaman Tidak Ditemukan`,
                            403: `Akses Ditolak`,
                            401: `Sesi Berakhir`,
                        })[p.status] || `Terjadi Kesalahan`,
                ),
                T = n(
                    () =>
                        ({
                            503: `Maaf, layanan sedang dalam pemeliharaan. Silakan coba beberapa saat lagi.`,
                            500: `Wah, sepertinya ada masalah di peladen (server) kami. Kami sedang memperbaikinya.`,
                            404: `Halaman yang Anda tuju tidak dapat ditemukan. Mungkin tautannya salah atau halaman sudah dihapus.`,
                            403: `Anda tidak memiliki hak akses untuk membuka halaman ini.`,
                            401: `Sesi login Anda telah berakhir. Silakan login kembali untuk melanjutkan.`,
                        })[p.status] ||
                        `Maaf, terjadi kesalahan yang tidak terduga.`,
                ),
                E = n(() => {
                    switch (p.status) {
                        case 404:
                            return `M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z M10 10l2 2m0 0l2 2m-2-2l-2 2m2-2l2-2`;
                        case 500:
                        case 503:
                            return `M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z`;
                        case 403:
                        case 401:
                            return `M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z`;
                        default:
                            return `M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z`;
                    }
                });
            return (n, p) => (
                r(),
                i(
                    t,
                    null,
                    [
                        d(s(u), { title: w.value }, null, 8, [`title`]),
                        l(`div`, m, [
                            l(`div`, h, [
                                (p[0] ||= l(
                                    `div`,
                                    {
                                        class: `absolute inset-0 animate-pulse rounded-full bg-blue-100 opacity-50`,
                                    },
                                    null,
                                    -1,
                                )),
                                (r(),
                                i(`svg`, g, [
                                    l(
                                        `path`,
                                        {
                                            'stroke-linecap': `round`,
                                            'stroke-linejoin': `round`,
                                            d: E.value,
                                        },
                                        null,
                                        8,
                                        _,
                                    ),
                                ])),
                                l(`div`, v, [l(`span`, y, f(a.status), 1)]),
                            ]),
                            l(`div`, b, [
                                l(`h1`, x, f(w.value), 1),
                                l(`p`, S, f(T.value), 1),
                            ]),
                            l(`div`, C, [
                                d(
                                    s(o),
                                    {
                                        href: `/dashboard`,
                                        class: `flex h-14 w-full items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-500 font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:from-blue-700 hover:to-blue-600 active:scale-[0.98]`,
                                    },
                                    {
                                        default: e(() => [
                                            ...(p[1] ||= [
                                                c(` KEMBALI KE BERANDA `, -1),
                                            ]),
                                        ]),
                                        _: 1,
                                    },
                                ),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { w as default };
