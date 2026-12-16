<script setup lang="ts">
import { Form, Head, Link } from '@inertiajs/vue3';
import InputError from '@/components/InputError.vue';
import TextLink from '@/components/TextLink.vue';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

import { onMounted, onUnmounted, ref } from 'vue';
import { Passkeys } from '@laravel/passkeys';

const showPassword = ref(false);

// Two-layer back-button guard for PWA / Android:
//
// Layer 1 (server): FortifyServiceProvider overrides LogoutResponse to return
//   Inertia::location('/login'), which forces window.location.href on the client.
//   This breaks the Inertia SPA session so its page cache is cleared.
//
// Layer 2 (client): We listen in the CAPTURE phase so this handler runs before
//   Inertia's own popstate handler. stopImmediatePropagation() prevents Inertia
//   from restoring a protected page from history.state, and pushState keeps the
//   user on the login page until they swipe far enough to exit the PWA.
const preventBack = (event: PopStateEvent) => {
    event.stopImmediatePropagation();
    history.pushState(null, '', window.location.href);
};

onMounted(() => {
    history.pushState(null, '', window.location.href);
    window.addEventListener('popstate', preventBack, true); // capture phase
});

onUnmounted(() => {
    window.removeEventListener('popstate', preventBack, true);
});

defineOptions({
    layout: {
        title: 'Masuk ke ES.ID',
        description: 'Silakan masukkan kredensial Anda untuk melanjutkan',
    },
});

defineProps<{
    status?: string;
    canResetPassword: boolean;
}>();

const isLoggingInWithPasskey = ref(false);
const passkeyError = ref('');

const loginWithPasskey = async () => {
    isLoggingInWithPasskey.value = true;
    passkeyError.value = '';

    try {
        await Passkeys.verify();
        window.location.href = '/';
    } catch (e: any) {
        if (e.message) {
            passkeyError.value = e.message;
        } else {
            passkeyError.value =
                'Gagal login dengan biometrik. Pastikan perangkat sudah didaftarkan.';
        }
    } finally {
        isLoggingInWithPasskey.value = false;
    }
};
</script>

<template>
    <Head title="Log in" />

    <div
        v-if="status"
        class="mb-6 rounded-lg bg-green-50 p-3 text-center text-sm font-medium text-green-600"
    >
        {{ status }}
    </div>

    <Form
        v-bind="store.form()"
        :reset-on-success="['password']"
        v-slot="{ errors, processing }"
        class="mt-2 flex flex-col gap-5"
    >
        <!-- Phone Number Field -->
        <div class="flex flex-col gap-1.5">
            <label
                for="phone_number"
                class="ml-1 text-xs font-bold tracking-wider text-gray-700 uppercase"
                >Nomor Telepon</label
            >
            <input
                id="phone_number"
                type="tel"
                name="phone_number"
                required
                autofocus
                :tabindex="1"
                autocomplete="tel"
                placeholder="081234567890"
                class="h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <InputError :message="errors.phone_number" class="ml-1" />
        </div>

        <!-- Password Field -->
        <div class="flex flex-col gap-1.5">
            <label
                for="password"
                class="ml-1 text-xs font-bold tracking-wider text-gray-700 uppercase"
                >Kata Sandi</label
            >
            <div class="relative">
                <input
                    id="password"
                    :type="showPassword ? 'text' : 'password'"
                    name="password"
                    required
                    :tabindex="2"
                    autocomplete="current-password"
                    placeholder="••••••••"
                    class="h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 pr-12 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <button
                    type="button"
                    @click="showPassword = !showPassword"
                    class="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 hover:text-gray-600 focus:outline-none"
                    :tabindex="3"
                    :aria-label="
                        showPassword
                            ? 'Sembunyikan kata sandi'
                            : 'Tampilkan kata sandi'
                    "
                >
                    <!-- Eye icon (show password) -->
                    <svg
                        v-if="!showPassword"
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                    </svg>
                    <!-- Eye-off icon (hide password) -->
                    <svg
                        v-else
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                    </svg>
                </button>
            </div>
            <InputError :message="errors.password" class="ml-1" />

            <div class="mt-1 flex justify-end">
                <Link
                    v-if="canResetPassword"
                    :href="request()"
                    class="text-xs font-semibold text-blue-600 underline-offset-4 hover:text-blue-800 hover:underline"
                    :tabindex="5"
                >
                    Lupa kata sandi?
                </Link>
            </div>
        </div>

        <!-- Login Button -->
        <button
            type="submit"
            class="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:from-blue-700 hover:to-blue-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            :tabindex="4"
            :disabled="processing"
            data-test="login-button"
        >
            <Spinner v-if="processing" class="h-5 w-5 text-white" />
            <span v-else class="text-[15px] tracking-wide">MASUK</span>
        </button>

        <div class="relative my-2 flex items-center">
            <div class="flex-grow border-t border-gray-200"></div>
            <span
                class="mx-4 flex-shrink-0 text-xs font-semibold text-gray-400 uppercase"
                >Atau</span
            >
            <div class="flex-grow border-t border-gray-200"></div>
        </div>

        <!-- Biometric Button -->
        <button
            type="button"
            @click="loginWithPasskey"
            :disabled="isLoggingInWithPasskey"
            class="flex h-14 w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white font-bold text-gray-800 shadow-sm transition-all hover:bg-gray-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
            <Spinner
                v-if="isLoggingInWithPasskey"
                class="h-5 w-5 text-gray-600"
            />
            <svg
                v-else
                class="h-6 w-6 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
                ></path>
            </svg>
            <span
                v-if="!isLoggingInWithPasskey"
                class="text-[15px] tracking-wide"
                >Login dengan Biometrik / Face ID</span
            >
        </button>
        <div
            v-if="passkeyError"
            class="text-center text-xs font-medium text-red-600"
        >
            {{ passkeyError }}
        </div>
    </Form>
</template>
