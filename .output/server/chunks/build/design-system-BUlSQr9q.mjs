import { _ as _sfc_main$1 } from './Container-smTMnUa3.mjs';
import { e as useHead, j as _sfc_main$2 } from './server.mjs';
import { _ as __nuxt_component_2 } from './MagneticButton-DqG4sDxm.mjs';
import { _ as _sfc_main$3 } from './Badge-JqG9f4y0.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, createVNode, createBlock, openBlock, Fragment, renderList, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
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
  __name: "design-system",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Design System - Houleymatou Diallo"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UContainer = _sfc_main$1;
      const _component_UButton = _sfc_main$2;
      const _component_MagneticButton = __nuxt_component_2;
      const _component_UBadge = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "pt-32 pb-24 bg-white dark:bg-gray-950 min-h-screen transition-colors duration-500" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_UContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-16"${_scopeId}><h1 class="text-4xl font-black mb-4"${_scopeId}>/design-system</h1><p class="text-gray-500"${_scopeId}>The atomic elements of this portfolio.</p></div><section class="mb-20"${_scopeId}><h2 class="text-xs font-black uppercase tracking-widest text-gray-400 mb-8"${_scopeId}>Typography</h2><div class="space-y-8"${_scopeId}><div${_scopeId}><h1 class="text-6xl md:text-8xl font-black tracking-tighter"${_scopeId}>Display H1</h1><p class="text-gray-400 font-mono text-xs mt-2"${_scopeId}>Space Grotesk Black / Tracking -0.05em</p></div><div${_scopeId}><h2 class="text-4xl md:text-5xl font-bold"${_scopeId}>Heading H2</h2><p class="text-gray-400 font-mono text-xs mt-2"${_scopeId}>Space Grotesk Bold</p></div><div${_scopeId}><p class="text-xl md:text-2xl font-light leading-relaxed max-w-2xl"${_scopeId}> Body Large. Used for introductions and major content blocks. Optimized for readability with relaxed leading and lighter weight. </p><p class="text-gray-400 font-mono text-xs mt-2"${_scopeId}>Inter Light</p></div></div></section><section class="mb-20"${_scopeId}><h2 class="text-xs font-black uppercase tracking-widest text-gray-400 mb-8"${_scopeId}>Colors</h2><div class="grid grid-cols-2 md:grid-cols-5 gap-4"${_scopeId}><!--[-->`);
            ssrRenderList([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950], (shade) => {
              _push2(`<div class="space-y-2"${_scopeId}><div class="${ssrRenderClass(`h-20 w-full rounded-2xl bg-primary-${shade} shadow-sm`)}"${_scopeId}></div><div class="text-xs font-mono font-bold text-gray-500"${_scopeId}>Primary-${ssrInterpolate(shade)}</div></div>`);
            });
            _push2(`<!--]--></div></section><section class="mb-20"${_scopeId}><h2 class="text-xs font-black uppercase tracking-widest text-gray-400 mb-8"${_scopeId}>Components</h2><div class="grid md:grid-cols-2 gap-12"${_scopeId}><div class="space-y-6"${_scopeId}><h3 class="font-bold"${_scopeId}>Buttons</h3><div class="flex flex-wrap gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "primary",
              variant: "solid",
              size: "xl"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Solid XL`);
                } else {
                  return [
                    createTextVNode("Solid XL")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "gray",
              variant: "solid",
              size: "xl"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Gray XL`);
                } else {
                  return [
                    createTextVNode("Gray XL")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "primary",
              variant: "ghost",
              size: "xl"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Ghost XL`);
                } else {
                  return [
                    createTextVNode("Ghost XL")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="flex flex-wrap gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_MagneticButton, { variant: "solid" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Magnetic Button`);
                } else {
                  return [
                    createTextVNode("Magnetic Button")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_MagneticButton, { variant: "outline" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Outline`);
                } else {
                  return [
                    createTextVNode("Outline")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div><div class="space-y-6"${_scopeId}><h3 class="font-bold"${_scopeId}>Badges</h3><div class="flex flex-wrap gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UBadge, {
              color: "primary",
              variant: "solid",
              size: "lg"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Primary`);
                } else {
                  return [
                    createTextVNode("Primary")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UBadge, {
              color: "gray",
              variant: "solid",
              size: "lg"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Gray`);
                } else {
                  return [
                    createTextVNode("Gray")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UBadge, {
              color: "green",
              variant: "subtle",
              size: "lg"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Subtle`);
                } else {
                  return [
                    createTextVNode("Subtle")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div></section>`);
          } else {
            return [
              createVNode("div", { class: "mb-16" }, [
                createVNode("h1", { class: "text-4xl font-black mb-4" }, "/design-system"),
                createVNode("p", { class: "text-gray-500" }, "The atomic elements of this portfolio.")
              ]),
              createVNode("section", { class: "mb-20" }, [
                createVNode("h2", { class: "text-xs font-black uppercase tracking-widest text-gray-400 mb-8" }, "Typography"),
                createVNode("div", { class: "space-y-8" }, [
                  createVNode("div", null, [
                    createVNode("h1", { class: "text-6xl md:text-8xl font-black tracking-tighter" }, "Display H1"),
                    createVNode("p", { class: "text-gray-400 font-mono text-xs mt-2" }, "Space Grotesk Black / Tracking -0.05em")
                  ]),
                  createVNode("div", null, [
                    createVNode("h2", { class: "text-4xl md:text-5xl font-bold" }, "Heading H2"),
                    createVNode("p", { class: "text-gray-400 font-mono text-xs mt-2" }, "Space Grotesk Bold")
                  ]),
                  createVNode("div", null, [
                    createVNode("p", { class: "text-xl md:text-2xl font-light leading-relaxed max-w-2xl" }, " Body Large. Used for introductions and major content blocks. Optimized for readability with relaxed leading and lighter weight. "),
                    createVNode("p", { class: "text-gray-400 font-mono text-xs mt-2" }, "Inter Light")
                  ])
                ])
              ]),
              createVNode("section", { class: "mb-20" }, [
                createVNode("h2", { class: "text-xs font-black uppercase tracking-widest text-gray-400 mb-8" }, "Colors"),
                createVNode("div", { class: "grid grid-cols-2 md:grid-cols-5 gap-4" }, [
                  (openBlock(), createBlock(Fragment, null, renderList([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950], (shade) => {
                    return createVNode("div", {
                      key: shade,
                      class: "space-y-2"
                    }, [
                      createVNode("div", {
                        class: `h-20 w-full rounded-2xl bg-primary-${shade} shadow-sm`
                      }, null, 2),
                      createVNode("div", { class: "text-xs font-mono font-bold text-gray-500" }, "Primary-" + toDisplayString(shade), 1)
                    ]);
                  }), 64))
                ])
              ]),
              createVNode("section", { class: "mb-20" }, [
                createVNode("h2", { class: "text-xs font-black uppercase tracking-widest text-gray-400 mb-8" }, "Components"),
                createVNode("div", { class: "grid md:grid-cols-2 gap-12" }, [
                  createVNode("div", { class: "space-y-6" }, [
                    createVNode("h3", { class: "font-bold" }, "Buttons"),
                    createVNode("div", { class: "flex flex-wrap gap-4" }, [
                      createVNode(_component_UButton, {
                        color: "primary",
                        variant: "solid",
                        size: "xl"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Solid XL")
                        ]),
                        _: 1
                      }),
                      createVNode(_component_UButton, {
                        color: "gray",
                        variant: "solid",
                        size: "xl"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Gray XL")
                        ]),
                        _: 1
                      }),
                      createVNode(_component_UButton, {
                        color: "primary",
                        variant: "ghost",
                        size: "xl"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Ghost XL")
                        ]),
                        _: 1
                      })
                    ]),
                    createVNode("div", { class: "flex flex-wrap gap-4" }, [
                      createVNode(_component_MagneticButton, { variant: "solid" }, {
                        default: withCtx(() => [
                          createTextVNode("Magnetic Button")
                        ]),
                        _: 1
                      }),
                      createVNode(_component_MagneticButton, { variant: "outline" }, {
                        default: withCtx(() => [
                          createTextVNode("Outline")
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  createVNode("div", { class: "space-y-6" }, [
                    createVNode("h3", { class: "font-bold" }, "Badges"),
                    createVNode("div", { class: "flex flex-wrap gap-4" }, [
                      createVNode(_component_UBadge, {
                        color: "primary",
                        variant: "solid",
                        size: "lg"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Primary")
                        ]),
                        _: 1
                      }),
                      createVNode(_component_UBadge, {
                        color: "gray",
                        variant: "solid",
                        size: "lg"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Gray")
                        ]),
                        _: 1
                      }),
                      createVNode(_component_UBadge, {
                        color: "green",
                        variant: "subtle",
                        size: "lg"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Subtle")
                        ]),
                        _: 1
                      })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/design-system.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=design-system-BUlSQr9q.mjs.map
