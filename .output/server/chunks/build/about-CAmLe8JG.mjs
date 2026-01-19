import { _ as _sfc_main$1 } from './Container-smTMnUa3.mjs';
import { _ as __nuxt_component_2 } from './AboutSection-DWsERoOS.mjs';
import { mergeProps, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { _ as _export_sfc } from './server.mjs';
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

const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_UContainer = _sfc_main$1;
  const _component_AboutSection = __nuxt_component_2;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "pt-10" }, _attrs))}>`);
  _push(ssrRenderComponent(_component_UContainer, { class: "mb-12 text-center lg:text-left" }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<h1 class="text-6xl md:text-7xl font-display font-bold text-gray-900 dark:text-white mb-6 tracking-tighter"${_scopeId}>${ssrInterpolate(_ctx.$t("pages.about.title"))}</h1><p class="text-xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed"${_scopeId}>${ssrInterpolate(_ctx.$t("pages.about.subtitle"))}</p>`);
      } else {
        return [
          createVNode("h1", { class: "text-6xl md:text-7xl font-display font-bold text-gray-900 dark:text-white mb-6 tracking-tighter" }, toDisplayString(_ctx.$t("pages.about.title")), 1),
          createVNode("p", { class: "text-xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed" }, toDisplayString(_ctx.$t("pages.about.subtitle")), 1)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_AboutSection, { "hide-title": true }, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const about = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { about as default };
//# sourceMappingURL=about-CAmLe8JG.mjs.map
