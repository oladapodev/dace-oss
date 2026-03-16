<template>
  <div
    class="min-h-screen bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.18),transparent_35%),linear-gradient(180deg,#fffafc_0%,#fffdf9_45%,#fff 100%)] px-4 py-8 text-slate-900"
  >
    <div class="mx-auto flex w-full max-w-5xl flex-col gap-6 lg:flex-row">
      <section
        class="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur lg:flex-1"
      >
        <p class="text-xs font-semibold uppercase tracking-[0.28em] text-rose-400">
          DACE Control Plane
        </p>
        <h1 class="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-slate-950">
          Create one private DACE for your relationship.
        </h1>
        <p class="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Sign in with Google on <span class="font-semibold text-slate-900">dace.lol</span>, claim
          your subdomain, set the two chat names and PINs once, then launch straight into your own
          DACE.
        </p>

        <div class="mt-8 grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
          <div class="rounded-2xl border border-rose-100 bg-rose-50/80 p-4">
            <p class="font-semibold text-slate-900">1. Own the space</p>
            <p class="mt-2">
              Google sign-in controls who can create the tenant before the subdomain ever goes live.
            </p>
          </div>
          <div class="rounded-2xl border border-amber-100 bg-amber-50/80 p-4">
            <p class="font-semibold text-slate-900">2. Preload the chat</p>
            <p class="mt-2">
              The dashboard collects both names and the two 4-digit PINs for the initial bootstrap.
            </p>
          </div>
          <div class="rounded-2xl border border-sky-100 bg-sky-50/80 p-4">
            <p class="font-semibold text-slate-900">3. Open your link</p>
            <p class="mt-2">
              Once provisioning finishes, both people log in on the tenant app with their PINs.
            </p>
          </div>
        </div>
      </section>

      <section
        class="w-full max-w-xl rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
      >
        <div v-if="pending" class="grid min-h-[420px] place-items-center text-sm text-slate-500">
          Loading your dashboard...
        </div>

        <template v-else-if="!dashboard?.authenticated">
          <p class="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">Beta Access</p>
          <h2 class="mt-3 text-2xl font-semibold text-slate-950">Sign in to claim your DACE.</h2>
          <p class="mt-3 text-sm leading-6 text-slate-600">
            The beta control plane uses Google sign-in only. That gives each account exactly one
            subdomain and prevents someone else from taking it first.
          </p>
          <button
            type="button"
            class="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            @click="startGoogleSignIn"
          >
            Continue with Google
          </button>
        </template>

        <template v-else>
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-center gap-3">
              <img
                v-if="dashboard.user?.picture"
                :src="dashboard.user.picture"
                :alt="dashboard.user.name"
                class="h-12 w-12 rounded-full border border-slate-200 object-cover"
              />
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Signed in as
                </p>
                <p class="text-base font-semibold text-slate-950">{{ dashboard.user?.name }}</p>
                <p class="text-sm text-slate-500">{{ dashboard.user?.email }}</p>
              </div>
            </div>
            <button
              type="button"
              class="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
              @click="logout"
            >
              Sign out
            </button>
          </div>

          <div
            v-if="dashboard.tenant && dashboard.tenant.status !== 'failed'"
            class="mt-8 rounded-3xl border border-slate-200 bg-slate-50/80 p-5"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Your DACE
                </p>
                <p class="mt-2 text-xl font-semibold text-slate-950">
                  {{ formatTenantHost(dashboard.tenant.subdomain) }}
                </p>
                <p class="mt-2 text-sm text-slate-600">
                  Status:
                  <span class="font-semibold capitalize text-slate-900">{{
                    dashboard.tenant.status
                  }}</span>
                </p>
              </div>
              <a
                v-if="dashboard.tenantUrl && dashboard.tenant.status === 'active'"
                :href="dashboard.tenantUrl"
                class="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Open DACE
              </a>
            </div>

            <p
              v-if="dashboard.tenant.provisioningError"
              class="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
            >
              {{ dashboard.tenant.provisioningError }}
            </p>

            <div class="mt-4 text-sm text-slate-600">
              <p>
                Chat names:
                <span class="font-semibold text-slate-900">
                  {{ dashboard.tenant.firstName }} &amp; {{ dashboard.tenant.secondName }}
                </span>
              </p>
              <p v-if="dashboard.tenant.status === 'active'" class="mt-2">
                Your tenant is live. Both people can now log in on the tenant app using the 4-digit
                PINs that were entered during setup.
              </p>
            </div>

            <div
              v-if="lastProvisioningResult && dashboard.tenant.status === 'active'"
              class="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
            >
              Save these setup PINs now:
              <span class="font-semibold">{{ lastProvisioningResult.firstPin }}</span>
              and
              <span class="font-semibold">{{ lastProvisioningResult.secondPin }}</span
              >. They are not shown again after you leave this page.
            </div>
          </div>

          <div
            v-if="dashboard.tenant?.status === 'failed'"
            class="mt-8 rounded-3xl border border-rose-200 bg-rose-50/70 p-5"
          >
            <p class="text-sm font-semibold text-rose-900">
              Provisioning hit an error, but you can retry.
            </p>
            <p class="mt-2 text-sm leading-6 text-rose-700">
              Re-enter the two PINs below and we will retry the same subdomain with the stored chat
              names.
            </p>
          </div>

          <div
            v-if="!dashboard.tenant && dashboard.legacyTenant"
            class="mt-8 rounded-3xl border border-sky-200 bg-sky-50/70 p-5"
          >
            <p class="text-sm font-semibold text-sky-950">Your original DACE is ready to attach.</p>
            <p class="mt-2 text-sm leading-6 text-sky-800">
              We found a legacy DACE instance for this Google account at
              <span class="font-semibold">{{ formatTenantHost(dashboard.legacyTenant.subdomain) }}</span>.
              Claim it first so
              <span class="font-semibold">dace.lol</span>
              can stay reserved for the control plane.
            </p>
            <button
              type="button"
              class="mt-4 inline-flex items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              :disabled="claimingLegacy"
              @click="claimLegacyTenant"
            >
              {{ claimingLegacy ? 'Claiming your original DACE...' : 'Claim my original DACE' }}
            </button>
          </div>

          <form
            v-if="
              (!dashboard.tenant && !dashboard.legacyTenant) ||
              dashboard.tenant?.status === 'failed'
            "
            class="mt-8 space-y-5"
            @submit.prevent="provisionTenant"
          >
            <div class="space-y-2">
              <label class="text-sm font-medium text-slate-700" for="subdomain">Subdomain</label>
              <div
                class="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
              >
                <input
                  id="subdomain"
                  v-model="form.subdomain"
                  type="text"
                  inputmode="text"
                  autocomplete="off"
                  spellcheck="false"
                  class="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  placeholder="alex-jamie"
                />
                <span class="text-sm font-medium text-slate-400">{{ tenantHostSuffix }}</span>
              </div>
            </div>

            <div class="grid gap-4 md:grid-cols-2">
              <div class="space-y-2">
                <label class="text-sm font-medium text-slate-700" for="first-name"
                  >First chat name</label
                >
                <input
                  id="first-name"
                  v-model="form.firstName"
                  type="text"
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  placeholder="David"
                />
              </div>
              <div class="space-y-2">
                <label class="text-sm font-medium text-slate-700" for="first-pin"
                  >First 4-digit PIN</label
                >
                <input
                  id="first-pin"
                  v-model="form.firstPin"
                  type="password"
                  inputmode="numeric"
                  maxlength="4"
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  placeholder="1234"
                />
              </div>
              <div class="space-y-2">
                <label class="text-sm font-medium text-slate-700" for="second-name"
                  >Second chat name</label
                >
                <input
                  id="second-name"
                  v-model="form.secondName"
                  type="text"
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  placeholder="Grace"
                />
              </div>
              <div class="space-y-2">
                <label class="text-sm font-medium text-slate-700" for="second-pin"
                  >Second 4-digit PIN</label
                >
                <input
                  id="second-pin"
                  v-model="form.secondPin"
                  type="password"
                  inputmode="numeric"
                  maxlength="4"
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  placeholder="5678"
                />
              </div>
            </div>

            <p
              v-if="formError"
              class="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
            >
              {{ formError }}
            </p>

            <button
              type="submit"
              class="inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              :disabled="submitting"
            >
              {{ submitting ? 'Provisioning your DACE...' : 'Create my DACE' }}
            </button>
          </form>
        </template>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import type { ControlPlaneUser, TenantRecord } from '../../types/control-plane';

type DashboardPayload = {
  authenticated: boolean;
  legacyTenant: TenantRecord | null;
  legacyTenantUrl: string | null;
  loginPath: string;
  tenant: TenantRecord | null;
  tenantUrl: string | null;
  user: ControlPlaneUser | null;
};

type ProvisionResponse = {
  ok: true;
  tenant: TenantRecord;
  tenantUrl: string;
};

type ClaimLegacyResponse = {
  ok: true;
  tenant: TenantRecord;
  tenantUrl: string;
};

const {
  data: dashboard,
  pending,
  refresh,
} = await useFetch<DashboardPayload>('/api/control-plane/dashboard');

const form = reactive({
  subdomain: '',
  firstName: '',
  firstPin: '',
  secondName: '',
  secondPin: '',
});

const submitting = ref(false);
const claimingLegacy = ref(false);
const formError = ref('');
const lastProvisioningResult = ref<{
  firstPin: string;
  secondPin: string;
  tenantUrl: string;
} | null>(null);
const requestUrl = useRequestURL();
const tenantHostSuffix = computed(() => {
  const host = requestUrl.host;
  if (!host) {
    return '.dace.lol';
  }

  if (
    requestUrl.hostname === 'localhost' ||
    requestUrl.hostname === '127.0.0.1' ||
    requestUrl.hostname.endsWith('.localhost') ||
    requestUrl.hostname.endsWith('.127.0.0.1')
  ) {
    return `.${host}`;
  }

  return '.dace.lol';
});

watch(
  dashboard,
  (nextDashboard) => {
    if (nextDashboard?.tenant) {
      form.subdomain = nextDashboard.tenant.subdomain;
      form.firstName = nextDashboard.tenant.firstName ?? '';
      form.secondName = nextDashboard.tenant.secondName ?? '';
    }
  },
  { immediate: true }
);

const startGoogleSignIn = () => {
  window.location.href = dashboard.value?.loginPath ?? '/api/auth/google/start';
};

const formatTenantHost = (subdomain: string) => `${subdomain}${tenantHostSuffix.value}`;

const logout = async () => {
  await $fetch('/api/auth/logout', { method: 'POST' });
  lastProvisioningResult.value = null;
  await refresh();
};

const claimLegacyTenant = async () => {
  formError.value = '';
  claimingLegacy.value = true;

  try {
    await $fetch<ClaimLegacyResponse>('/api/control-plane/claim-legacy', {
      method: 'POST',
    });
    await refresh();
  } catch (error) {
    formError.value = error instanceof Error ? error.message : 'Legacy claim failed.';
  } finally {
    claimingLegacy.value = false;
  }
};

const provisionTenant = async () => {
  formError.value = '';
  submitting.value = true;

  try {
    const response = await $fetch<ProvisionResponse>('/api/control-plane/provision', {
      method: 'POST',
      body: {
        subdomain: form.subdomain,
        firstName: form.firstName,
        firstPin: form.firstPin,
        secondName: form.secondName,
        secondPin: form.secondPin,
      },
    });

    lastProvisioningResult.value = {
      firstPin: form.firstPin,
      secondPin: form.secondPin,
      tenantUrl: response.tenantUrl,
    };
    await refresh();
  } catch (error) {
    formError.value = error instanceof Error ? error.message : 'Provisioning failed.';
  } finally {
    submitting.value = false;
  }
};
</script>
