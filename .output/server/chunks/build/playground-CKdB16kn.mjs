import { _ as _sfc_main$1 } from './Container-smTMnUa3.mjs';
import { _ as _export_sfc, e as useHead, b as _sfc_main$8 } from './server.mjs';
import { defineComponent, mergeProps, withCtx, createVNode, toDisplayString, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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
  __name: "playground",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Playground - Houleymatou Diallo"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UContainer = _sfc_main$1;
      const _component_UIcon = _sfc_main$8;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative py-20 bg-white dark:bg-gray-950 min-h-[80vh] overflow-hidden" }, _attrs))} data-v-042adb19><div class="absolute inset-0 z-0 opacity-30 dark:opacity-10 pointer-events-none" data-v-042adb19><div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" data-v-042adb19></div><div class="absolute top-1/4 left-0 w-[600px] h-[600px] bg-primary-100/40 dark:bg-primary-900/10 rounded-full blur-[120px] -translate-x-1/2" data-v-042adb19></div></div>`);
      _push(ssrRenderComponent(_component_UContainer, { class: "relative z-10" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-20 text-center lg:text-left" data-v-042adb19${_scopeId}><h1 class="text-6xl md:text-7xl font-display font-bold mb-6 text-gray-900 dark:text-white tracking-tighter" data-v-042adb19${_scopeId}>${ssrInterpolate(_ctx.$t("pages.playground.title"))}</h1><p class="text-2xl text-gray-500 dark:text-gray-400 max-w-2xl font-light mx-auto lg:mx-0" data-v-042adb19${_scopeId}>${ssrInterpolate(_ctx.$t("pages.playground.subtitle"))}</p></div><div class="space-y-32" data-v-042adb19${_scopeId}><section class="grid lg:grid-cols-2 gap-16 items-center group perspective-1000" data-v-042adb19${_scopeId}><div class="relative h-[500px] flex items-center justify-center transition-transform duration-500 hover:rotate-y-12 preserve-3d" data-v-042adb19${_scopeId}><div class="absolute inset-0 bg-primary-500/20 dark:bg-primary-500/10 blur-3xl rounded-full transform scale-75" data-v-042adb19${_scopeId}></div><div class="relative w-[280px] h-[580px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden flex flex-col z-10" data-v-042adb19${_scopeId}><div class="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-20" data-v-042adb19${_scopeId}></div><div class="flex-1 bg-gray-950 p-6 relative overflow-hidden" data-v-042adb19${_scopeId}><div class="w-12 h-12 rounded-full bg-primary-500/20 mb-8 mt-8 flex items-center justify-center" data-v-042adb19${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-heart",
              class: "w-6 h-6 text-primary-500"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="h-8 w-3/4 bg-gray-800 rounded-lg mb-4" data-v-042adb19${_scopeId}></div><div class="h-4 w-1/2 bg-gray-800/50 rounded-lg mb-12" data-v-042adb19${_scopeId}></div><div class="flex items-end gap-2 h-32 mb-8" data-v-042adb19${_scopeId}><div class="w-full bg-primary-500/20 rounded-t-lg h-[40%]" data-v-042adb19${_scopeId}></div><div class="w-full bg-primary-500/40 rounded-t-lg h-[70%]" data-v-042adb19${_scopeId}></div><div class="w-full bg-primary-500 rounded-t-lg h-[50%]" data-v-042adb19${_scopeId}></div><div class="w-full bg-primary-500/30 rounded-t-lg h-[80%]" data-v-042adb19${_scopeId}></div></div><div class="space-y-3" data-v-042adb19${_scopeId}><div class="h-16 w-full bg-gray-900 rounded-xl border border-gray-800 flex items-center px-4 gap-3" data-v-042adb19${_scopeId}><div class="w-8 h-8 rounded-full bg-gray-800" data-v-042adb19${_scopeId}></div><div class="h-2 w-20 bg-gray-800 rounded" data-v-042adb19${_scopeId}></div></div><div class="h-16 w-full bg-gray-900 rounded-xl border border-gray-800 flex items-center px-4 gap-3" data-v-042adb19${_scopeId}><div class="w-8 h-8 rounded-full bg-gray-800" data-v-042adb19${_scopeId}></div><div class="h-2 w-20 bg-gray-800 rounded" data-v-042adb19${_scopeId}></div></div></div></div></div><div class="absolute -right-12 bottom-20 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 animate-float z-20" data-v-042adb19${_scopeId}><div class="flex items-center gap-4" data-v-042adb19${_scopeId}><div class="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500" data-v-042adb19${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-check",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><div data-v-042adb19${_scopeId}><div class="text-xs font-bold uppercase tracking-wider text-gray-400" data-v-042adb19${_scopeId}>${ssrInterpolate(_ctx.$t("pages.playground.prediction"))}</div><div class="text-lg font-bold" data-v-042adb19${_scopeId}>${ssrInterpolate(_ctx.$t("pages.playground.accuracy"))}</div></div></div></div></div><div class="space-y-8" data-v-042adb19${_scopeId}><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 text-xs font-bold uppercase tracking-wider" data-v-042adb19${_scopeId}><span class="w-2 h-2 rounded-full bg-primary-500" data-v-042adb19${_scopeId}></span> ${ssrInterpolate(_ctx.$t("pages.playground.featured"))}</div><h2 class="text-5xl font-bold text-gray-900 dark:text-white" data-v-042adb19${_scopeId}>CycleFlow</h2><p class="text-xl text-gray-500 leading-relaxed" data-v-042adb19${_scopeId}>${ssrInterpolate(_ctx.$t("pages.playground.cycle_flow_desc"))}</p><div class="grid grid-cols-2 gap-4" data-v-042adb19${_scopeId}><div class="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800" data-v-042adb19${_scopeId}><div class="text-2xl font-bold text-gray-900 dark:text-white mb-1" data-v-042adb19${_scopeId}>${ssrInterpolate(_ctx.$t("pages.playground.flutter_label"))}</div><div class="text-sm text-gray-500" data-v-042adb19${_scopeId}>${ssrInterpolate(_ctx.$t("pages.playground.flutter_desc"))}</div></div><div class="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800" data-v-042adb19${_scopeId}><div class="text-2xl font-bold text-gray-900 dark:text-white mb-1" data-v-042adb19${_scopeId}>${ssrInterpolate(_ctx.$t("pages.playground.nestjs_label"))}</div><div class="text-sm text-gray-500" data-v-042adb19${_scopeId}>${ssrInterpolate(_ctx.$t("pages.playground.nestjs_desc"))}</div></div></div></div></section></div>`);
          } else {
            return [
              createVNode("div", { class: "mb-20 text-center lg:text-left" }, [
                createVNode("h1", { class: "text-6xl md:text-7xl font-display font-bold mb-6 text-gray-900 dark:text-white tracking-tighter" }, toDisplayString(_ctx.$t("pages.playground.title")), 1),
                createVNode("p", { class: "text-2xl text-gray-500 dark:text-gray-400 max-w-2xl font-light mx-auto lg:mx-0" }, toDisplayString(_ctx.$t("pages.playground.subtitle")), 1)
              ]),
              createVNode("div", { class: "space-y-32" }, [
                createVNode("section", { class: "grid lg:grid-cols-2 gap-16 items-center group perspective-1000" }, [
                  createVNode("div", { class: "relative h-[500px] flex items-center justify-center transition-transform duration-500 hover:rotate-y-12 preserve-3d" }, [
                    createVNode("div", { class: "absolute inset-0 bg-primary-500/20 dark:bg-primary-500/10 blur-3xl rounded-full transform scale-75" }),
                    createVNode("div", { class: "relative w-[280px] h-[580px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden flex flex-col z-10" }, [
                      createVNode("div", { class: "absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-20" }),
                      createVNode("div", { class: "flex-1 bg-gray-950 p-6 relative overflow-hidden" }, [
                        createVNode("div", { class: "w-12 h-12 rounded-full bg-primary-500/20 mb-8 mt-8 flex items-center justify-center" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-heart",
                            class: "w-6 h-6 text-primary-500"
                          })
                        ]),
                        createVNode("div", { class: "h-8 w-3/4 bg-gray-800 rounded-lg mb-4" }),
                        createVNode("div", { class: "h-4 w-1/2 bg-gray-800/50 rounded-lg mb-12" }),
                        createVNode("div", { class: "flex items-end gap-2 h-32 mb-8" }, [
                          createVNode("div", { class: "w-full bg-primary-500/20 rounded-t-lg h-[40%]" }),
                          createVNode("div", { class: "w-full bg-primary-500/40 rounded-t-lg h-[70%]" }),
                          createVNode("div", { class: "w-full bg-primary-500 rounded-t-lg h-[50%]" }),
                          createVNode("div", { class: "w-full bg-primary-500/30 rounded-t-lg h-[80%]" })
                        ]),
                        createVNode("div", { class: "space-y-3" }, [
                          createVNode("div", { class: "h-16 w-full bg-gray-900 rounded-xl border border-gray-800 flex items-center px-4 gap-3" }, [
                            createVNode("div", { class: "w-8 h-8 rounded-full bg-gray-800" }),
                            createVNode("div", { class: "h-2 w-20 bg-gray-800 rounded" })
                          ]),
                          createVNode("div", { class: "h-16 w-full bg-gray-900 rounded-xl border border-gray-800 flex items-center px-4 gap-3" }, [
                            createVNode("div", { class: "w-8 h-8 rounded-full bg-gray-800" }),
                            createVNode("div", { class: "h-2 w-20 bg-gray-800 rounded" })
                          ])
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "absolute -right-12 bottom-20 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 animate-float z-20" }, [
                      createVNode("div", { class: "flex items-center gap-4" }, [
                        createVNode("div", { class: "w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-check",
                            class: "w-6 h-6"
                          })
                        ]),
                        createVNode("div", null, [
                          createVNode("div", { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, toDisplayString(_ctx.$t("pages.playground.prediction")), 1),
                          createVNode("div", { class: "text-lg font-bold" }, toDisplayString(_ctx.$t("pages.playground.accuracy")), 1)
                        ])
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "space-y-8" }, [
                    createVNode("div", { class: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 text-xs font-bold uppercase tracking-wider" }, [
                      createVNode("span", { class: "w-2 h-2 rounded-full bg-primary-500" }),
                      createTextVNode(" " + toDisplayString(_ctx.$t("pages.playground.featured")), 1)
                    ]),
                    createVNode("h2", { class: "text-5xl font-bold text-gray-900 dark:text-white" }, "CycleFlow"),
                    createVNode("p", { class: "text-xl text-gray-500 leading-relaxed" }, toDisplayString(_ctx.$t("pages.playground.cycle_flow_desc")), 1),
                    createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                      createVNode("div", { class: "p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800" }, [
                        createVNode("div", { class: "text-2xl font-bold text-gray-900 dark:text-white mb-1" }, toDisplayString(_ctx.$t("pages.playground.flutter_label")), 1),
                        createVNode("div", { class: "text-sm text-gray-500" }, toDisplayString(_ctx.$t("pages.playground.flutter_desc")), 1)
                      ]),
                      createVNode("div", { class: "p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800" }, [
                        createVNode("div", { class: "text-2xl font-bold text-gray-900 dark:text-white mb-1" }, toDisplayString(_ctx.$t("pages.playground.nestjs_label")), 1),
                        createVNode("div", { class: "text-sm text-gray-500" }, toDisplayString(_ctx.$t("pages.playground.nestjs_desc")), 1)
                      ])
                    ])
                  ])
                ])
              ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/playground.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const playground = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-042adb19"]]);

export { playground as default };
//# sourceMappingURL=playground-CKdB16kn.mjs.map
