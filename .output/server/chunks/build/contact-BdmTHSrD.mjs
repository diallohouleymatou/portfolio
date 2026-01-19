import { _ as _sfc_main$1 } from './Container-smTMnUa3.mjs';
import { _ as __nuxt_component_1 } from './ContactSection-mYg6phot.mjs';
import { defineComponent, ref, mergeProps, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { f as useRoute, e as useHead } from './server.mjs';
import 'reka-ui';
import '../nitro/nitro.mjs';
import 'lru-cache';
import '@unocss/core';
import '@unocss/preset-wind3';
import 'devalue';
import 'consola';
import 'unhead';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'vue-router';
import 'node:url';
import 'unhead/server';
import 'unhead/plugins';
import 'unhead/utils';
import 'vue-bundle-renderer/runtime';
import '@iconify/utils';
import 'better-sqlite3';
import 'ipx';
import '@unhead/addons';
import '@unhead/schema-org/vue';
import 'tailwindcss/colors';
import '@iconify/vue';
import 'tailwind-variants';
import '@vueuse/core';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "contact",
  __ssrInlineRender: true,
  setup(__props) {
    ref(false);
    useRoute();
    useHead({
      title: "Contact - Houleymatou Diallo"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UContainer = _sfc_main$1;
      const _component_ContactSection = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative py-20 bg-white dark:bg-gray-950 min-h-[80vh] overflow-hidden" }, _attrs))}><div class="absolute inset-0 z-0 opacity-30 dark:opacity-10 pointer-events-none"><div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div><div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-100/50 dark:bg-orange-900/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div></div>`);
      _push(ssrRenderComponent(_component_UContainer, { class: "relative z-10" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-16 text-center md:text-left"${_scopeId}><h1 class="text-6xl md:text-7xl font-display font-bold text-gray-900 dark:text-white mb-6 tracking-tighter"${_scopeId}>${ssrInterpolate(_ctx.$t("pages.contact.title"))}</h1><p class="text-xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed"${_scopeId}>${ssrInterpolate(_ctx.$t("contact.description"))}</p></div>`);
            _push2(ssrRenderComponent(_component_ContactSection, { "hide-title": true }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("div", { class: "mb-16 text-center md:text-left" }, [
                createVNode("h1", { class: "text-6xl md:text-7xl font-display font-bold text-gray-900 dark:text-white mb-6 tracking-tighter" }, toDisplayString(_ctx.$t("pages.contact.title")), 1),
                createVNode("p", { class: "text-xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed" }, toDisplayString(_ctx.$t("contact.description")), 1)
              ]),
              createVNode(_component_ContactSection, { "hide-title": true })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=contact-BdmTHSrD.mjs.map
