import {
    A as e,
    Cn as t,
    D as n,
    I as r,
    Jn as i,
    K as a,
    Tn as o,
    Wt as s,
    X as c,
    Y as l,
    a as u,
    at as d,
    ir as f,
    nt as p,
    o as m,
    q as h,
    r as g,
    rt as _,
    sr as v,
    ur as y,
} from './dist-DYbTWcPd.js';
import { n as b, t as x } from './Label-BvrSO6ii.js';
import { n as S } from './wayfinder-Dp7PqxvV.js';
import { n as C, r as w } from './app-B7_LtVGX.js';
import { t as T } from './InputError-CHw3YbG1.js';
import { t as E } from './dist-CqREJl01.js';
import { t as D } from './Heading-Cf3bqUJ1.js';
var O = (e) => ({ url: O.url(e), method: `get` });
((O.definition = { methods: [`get`, `head`], url: `/settings/profile` }),
    (O.url = (e) => O.definition.url + S(e)),
    (O.get = (e) => ({ url: O.url(e), method: `get` })),
    (O.head = (e) => ({ url: O.url(e), method: `head` })));
var k = (e) => ({ action: O.url(e), method: `get` });
((k.get = (e) => ({ action: O.url(e), method: `get` })),
    (k.head = (e) => ({
        action: O.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (O.form = k));
var A = (e) => ({ url: A.url(e), method: `patch` });
((A.definition = { methods: [`patch`], url: `/settings/profile` }),
    (A.url = (e) => A.definition.url + S(e)),
    (A.patch = (e) => ({ url: A.url(e), method: `patch` })));
var j = (e) => ({
    action: A.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((j.patch = (e) => ({
    action: A.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (A.form = j));
var M = (e) => ({ url: M.url(e), method: `delete` });
((M.definition = { methods: [`delete`], url: `/settings/profile` }),
    (M.url = (e) => M.definition.url + S(e)),
    (M.delete = (e) => ({ url: M.url(e), method: `delete` })));
var N = (e) => ({
    action: M.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((N.delete = (e) => ({
    action: M.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (M.form = N));
var P = { edit: O, update: A, destroy: M },
    F = (e) => ({ url: F.url(e), method: `get` });
((F.definition = { methods: [`get`, `head`], url: `/settings/security` }),
    (F.url = (e) => F.definition.url + S(e)),
    (F.get = (e) => ({ url: F.url(e), method: `get` })),
    (F.head = (e) => ({ url: F.url(e), method: `head` })));
var I = (e) => ({ action: F.url(e), method: `get` });
((I.get = (e) => ({ action: F.url(e), method: `get` })),
    (I.head = (e) => ({
        action: F.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (F.form = I));
var L = (e) => ({ url: L.url(e), method: `put` });
((L.definition = { methods: [`put`], url: `/settings/password` }),
    (L.url = (e) => L.definition.url + S(e)),
    (L.put = (e) => ({ url: L.url(e), method: `put` })));
var R = (e) => ({
    action: L.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((R.put = (e) => ({
    action: L.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (L.form = R));
var z = { edit: F, update: L },
    B = { class: `space-y-6` },
    V = { class: `flex flex-col gap-1.5` },
    H = { class: `flex flex-col gap-1.5` },
    U = { class: `mt-2` },
    W = [`disabled`],
    G = { class: `mt-8 space-y-6 border-t border-gray-200 pt-8` },
    K = { class: `flex flex-col gap-1.5` },
    q = { class: `flex flex-col gap-1.5` },
    J = { class: `flex flex-col gap-1.5` },
    Y = { class: `mt-2` },
    X = [`disabled`],
    Z = { class: `mt-8 space-y-6 border-t border-gray-200 pt-8` },
    Q = { class: `mt-4 flex flex-col gap-3` },
    $ = [`disabled`],
    ee = {
        key: 0,
        class: `h-6 w-6 text-indigo-600`,
        fill: `none`,
        stroke: `currentColor`,
        viewBox: `0 0 24 24`,
    },
    te = { key: 1, class: `text-[15px] tracking-wide` },
    ne = { key: 2, class: `text-[15px] tracking-wide` },
    re = d({
        layout: { breadcrumbs: [{ title: `Pengaturan Akun`, href: w() }] },
        __name: `Security`,
        props: { passwordRules: {} },
        setup(d) {
            let S = d,
                w = m(),
                O = a(() => w.props.auth.user),
                k = u({
                    name: O.value.name,
                    phone_number: O.value.phone_number,
                }),
                A = () => {
                    k.patch(P.update.url(), {
                        preserveScroll: !0,
                        onSuccess: () => C.success(`Profil berhasil disimpan!`),
                        onError: () =>
                            C.error(
                                `Gagal menyimpan profil, periksa kembali data Anda.`,
                            ),
                    });
                },
                j = u({
                    current_password: ``,
                    password: ``,
                    password_confirmation: ``,
                }),
                M = () => {
                    j.put(z.update.url(), {
                        preserveScroll: !0,
                        onSuccess: () => {
                            (j.reset(),
                                C.success(`Kata sandi berhasil diganti!`));
                        },
                        onError: () => {
                            (C.error(
                                `Gagal mengganti kata sandi, periksa kembali data yang Anda masukkan.`,
                            ),
                                j.reset(`password`, `password_confirmation`),
                                j.errors.current_password
                                    ? document
                                          .getElementById(`current_password`)
                                          ?.focus()
                                    : j.errors.password &&
                                      document
                                          .getElementById(`password`)
                                          ?.focus());
                        },
                    });
                },
                N = i(!1),
                F = i(``),
                I = i(!1),
                L = async () => {
                    ((N.value = !0), (F.value = ``), (I.value = !1));
                    try {
                        (await E.register({ name: `Perangkat Ini` }),
                            (F.value = `Perangkat berhasil didaftarkan untuk login Biometrik!`));
                    } catch (e) {
                        ((I.value = !0),
                            e.message
                                ? (F.value = e.message)
                                : (F.value = `Gagal mendaftarkan perangkat. Pastikan browser Anda mendukung WebAuthn.`));
                    } finally {
                        N.value = !1;
                    }
                };
            return (i, a) => (
                s(),
                c(
                    r,
                    null,
                    [
                        _(f(g), { title: `Pengaturan Akun` }),
                        (a[11] ||= h(
                            `h1`,
                            { class: `sr-only` },
                            `Pengaturan Akun`,
                            -1,
                        )),
                        h(`div`, B, [
                            _(D, {
                                variant: `small`,
                                title: `Profil Pengguna`,
                                description: `Ubah nama atau nomor telepon yang digunakan untuk login`,
                            }),
                            h(
                                `form`,
                                {
                                    onSubmit: e(A, [`prevent`]),
                                    class: `space-y-6`,
                                },
                                [
                                    h(`div`, V, [
                                        _(
                                            f(x),
                                            {
                                                for: `name`,
                                                class: `ml-1 text-xs font-bold tracking-wider text-gray-700 uppercase`,
                                            },
                                            {
                                                default: t(() => [
                                                    ...(a[5] ||= [
                                                        p(`Nama Lengkap`, -1),
                                                    ]),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        o(
                                            h(
                                                `input`,
                                                {
                                                    id: `name`,
                                                    class: `h-14 w-full rounded-2xl border border-gray-200 bg-white px-5 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none`,
                                                    name: `name`,
                                                    'onUpdate:modelValue':
                                                        (a[0] ||= (e) =>
                                                            (f(k).name = e)),
                                                    required: ``,
                                                    autocomplete: `name`,
                                                    placeholder: `Nama Lengkap`,
                                                },
                                                null,
                                                512,
                                            ),
                                            [[n, f(k).name]],
                                        ),
                                        _(
                                            T,
                                            {
                                                class: `ml-1`,
                                                message: f(k).errors.name,
                                            },
                                            null,
                                            8,
                                            [`message`],
                                        ),
                                    ]),
                                    h(`div`, H, [
                                        _(
                                            f(x),
                                            {
                                                for: `phone_number`,
                                                class: `ml-1 text-xs font-bold tracking-wider text-gray-700 uppercase`,
                                            },
                                            {
                                                default: t(() => [
                                                    ...(a[6] ||= [
                                                        p(`Nomor Telepon`, -1),
                                                    ]),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        o(
                                            h(
                                                `input`,
                                                {
                                                    id: `phone_number`,
                                                    type: `tel`,
                                                    class: `h-14 w-full rounded-2xl border border-gray-200 bg-white px-5 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none`,
                                                    name: `phone_number`,
                                                    'onUpdate:modelValue':
                                                        (a[1] ||= (e) =>
                                                            (f(k).phone_number =
                                                                e)),
                                                    required: ``,
                                                    autocomplete: `tel`,
                                                    placeholder: `081234567890`,
                                                },
                                                null,
                                                512,
                                            ),
                                            [[n, f(k).phone_number]],
                                        ),
                                        _(
                                            T,
                                            {
                                                class: `ml-1`,
                                                message:
                                                    f(k).errors.phone_number,
                                            },
                                            null,
                                            8,
                                            [`message`],
                                        ),
                                    ]),
                                    h(`div`, U, [
                                        h(
                                            `button`,
                                            {
                                                type: `submit`,
                                                disabled: f(k).processing,
                                                'data-test': `update-profile-button`,
                                                class: `flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:from-blue-700 hover:to-blue-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70`,
                                            },
                                            ` SIMPAN PERUBAHAN PROFIL `,
                                            8,
                                            W,
                                        ),
                                    ]),
                                ],
                                32,
                            ),
                            h(`div`, G, [
                                _(D, {
                                    variant: `small`,
                                    title: `Ganti Kata Sandi`,
                                    description: `Pastikan akun Anda menggunakan kata sandi yang panjang dan acak agar tetap aman`,
                                }),
                                h(
                                    `form`,
                                    {
                                        onSubmit: e(M, [`prevent`]),
                                        class: `space-y-6`,
                                    },
                                    [
                                        h(`div`, K, [
                                            _(
                                                f(x),
                                                {
                                                    for: `current_password`,
                                                    class: `ml-1 text-xs font-bold tracking-wider text-gray-700 uppercase`,
                                                },
                                                {
                                                    default: t(() => [
                                                        ...(a[7] ||= [
                                                            p(
                                                                `Kata Sandi Saat Ini`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            _(
                                                b,
                                                {
                                                    id: `current_password`,
                                                    name: `current_password`,
                                                    class: `h-14 w-full rounded-2xl border border-gray-200 bg-white px-5 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-200 dark:bg-white dark:text-gray-900 dark:placeholder:text-gray-400`,
                                                    autocomplete: `current-password`,
                                                    placeholder: `••••••••`,
                                                    modelValue:
                                                        f(j).current_password,
                                                    'onUpdate:modelValue':
                                                        (a[2] ||= (e) =>
                                                            (f(
                                                                j,
                                                            ).current_password =
                                                                e)),
                                                },
                                                null,
                                                8,
                                                [`modelValue`],
                                            ),
                                            _(
                                                T,
                                                {
                                                    class: `ml-1`,
                                                    message:
                                                        f(j).errors
                                                            .current_password,
                                                },
                                                null,
                                                8,
                                                [`message`],
                                            ),
                                        ]),
                                        h(`div`, q, [
                                            _(
                                                f(x),
                                                {
                                                    for: `password`,
                                                    class: `ml-1 text-xs font-bold tracking-wider text-gray-700 uppercase`,
                                                },
                                                {
                                                    default: t(() => [
                                                        ...(a[8] ||= [
                                                            p(
                                                                `Kata Sandi Baru`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            _(
                                                b,
                                                {
                                                    id: `password`,
                                                    name: `password`,
                                                    class: `h-14 w-full rounded-2xl border border-gray-200 bg-white px-5 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-200 dark:bg-white dark:text-gray-900 dark:placeholder:text-gray-400`,
                                                    autocomplete: `new-password`,
                                                    placeholder: `••••••••`,
                                                    passwordrules:
                                                        S.passwordRules,
                                                    modelValue: f(j).password,
                                                    'onUpdate:modelValue':
                                                        (a[3] ||= (e) =>
                                                            (f(j).password =
                                                                e)),
                                                },
                                                null,
                                                8,
                                                [`passwordrules`, `modelValue`],
                                            ),
                                            _(
                                                T,
                                                {
                                                    class: `ml-1`,
                                                    message:
                                                        f(j).errors.password,
                                                },
                                                null,
                                                8,
                                                [`message`],
                                            ),
                                        ]),
                                        h(`div`, J, [
                                            _(
                                                f(x),
                                                {
                                                    for: `password_confirmation`,
                                                    class: `ml-1 text-xs font-bold tracking-wider text-gray-700 uppercase`,
                                                },
                                                {
                                                    default: t(() => [
                                                        ...(a[9] ||= [
                                                            p(
                                                                `Konfirmasi Kata Sandi`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            _(
                                                b,
                                                {
                                                    id: `password_confirmation`,
                                                    name: `password_confirmation`,
                                                    class: `h-14 w-full rounded-2xl border border-gray-200 bg-white px-5 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-200 dark:bg-white dark:text-gray-900 dark:placeholder:text-gray-400`,
                                                    autocomplete: `new-password`,
                                                    placeholder: `••••••••`,
                                                    passwordrules:
                                                        S.passwordRules,
                                                    modelValue:
                                                        f(j)
                                                            .password_confirmation,
                                                    'onUpdate:modelValue':
                                                        (a[4] ||= (e) =>
                                                            (f(
                                                                j,
                                                            ).password_confirmation =
                                                                e)),
                                                },
                                                null,
                                                8,
                                                [`passwordrules`, `modelValue`],
                                            ),
                                            _(
                                                T,
                                                {
                                                    class: `ml-1`,
                                                    message:
                                                        f(j).errors
                                                            .password_confirmation,
                                                },
                                                null,
                                                8,
                                                [`message`],
                                            ),
                                        ]),
                                        h(`div`, Y, [
                                            h(
                                                `button`,
                                                {
                                                    type: `submit`,
                                                    disabled: f(j).processing,
                                                    'data-test': `update-password-button`,
                                                    class: `flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:from-blue-700 hover:to-blue-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70`,
                                                },
                                                ` GANTI KATA SANDI `,
                                                8,
                                                X,
                                            ),
                                        ]),
                                    ],
                                    32,
                                ),
                            ]),
                            h(`div`, Z, [
                                _(D, {
                                    variant: `small`,
                                    title: `Biometric Login (Face ID / Fingerprint)`,
                                    description: `Daftarkan perangkat ini agar Anda bisa login dengan aman dan cepat menggunakan wajah atau sidik jari tanpa perlu memasukkan kata sandi.`,
                                }),
                                h(`div`, Q, [
                                    h(
                                        `button`,
                                        {
                                            onClick: L,
                                            type: `button`,
                                            disabled: N.value,
                                            class: `flex h-14 w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white font-bold text-gray-800 shadow-sm transition-all hover:bg-gray-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70`,
                                        },
                                        [
                                            N.value
                                                ? l(``, !0)
                                                : (s(),
                                                  c(`svg`, ee, [
                                                      ...(a[10] ||= [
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
                                            N.value
                                                ? (s(),
                                                  c(
                                                      `span`,
                                                      ne,
                                                      `Mendaftarkan...`,
                                                  ))
                                                : (s(),
                                                  c(
                                                      `span`,
                                                      te,
                                                      `Daftarkan Face ID / Sidik Jari`,
                                                  )),
                                        ],
                                        8,
                                        $,
                                    ),
                                    F.value
                                        ? (s(),
                                          c(
                                              `div`,
                                              {
                                                  key: 0,
                                                  class: v([
                                                      `mt-2 text-center text-sm font-medium`,
                                                      I.value
                                                          ? `text-red-600`
                                                          : `text-green-600`,
                                                  ]),
                                              },
                                              y(F.value),
                                              3,
                                          ))
                                        : l(``, !0),
                                ]),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { re as default };
