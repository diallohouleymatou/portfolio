import { defineComponent, withCtx, createVNode, ref, mergeProps, unref, toDisplayString, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrInterpolate } from 'vue/server-renderer';
import { _ as _sfc_main$3 } from './Container-smTMnUa3.mjs';
import { _ as _export_sfc, a as __nuxt_component_1$3, b as _sfc_main$8, d as __nuxt_component_6 } from './server.mjs';
import { _ as __nuxt_component_2 } from './AboutSection-DWsERoOS.mjs';
import { _ as __nuxt_component_1$1 } from './ProjectGrid-CJRsC6oX.mjs';
import { _ as __nuxt_component_1$2 } from './ContactSection-mYg6phot.mjs';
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

const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "SectionReveal",
  __ssrInlineRender: true,
  props: {
    extraClasses: { default: "" }
  },
  setup(__props) {
    const sectionRef = ref(null);
    const isVisible = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "sectionRef",
        ref: sectionRef,
        class: ["min-h-fit w-full flex flex-col justify-center snap-start scroll-mt-16 transition-all duration-1000 ease-out will-change-transform overflow-visible", [
          unref(isVisible) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          __props.extraClasses
        ]]
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SectionReveal.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_0 = Object.assign(_sfc_main$2, { __name: "SectionReveal" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "HomeHero",
  __ssrInlineRender: true,
  setup(__props) {
    const heroText = ref(null);
    const heroVisual = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UContainer = _sfc_main$3;
      const _component_NuxtImg = __nuxt_component_1$3;
      const _component_UIcon = _sfc_main$8;
      const _component_NuxtLink = __nuxt_component_6;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative min-h-screen flex items-center justify-center overflow-hidden py-24 bg-white dark:bg-gray-950" }, _attrs))} data-v-55712fd1><div class="absolute inset-0 pointer-events-none overflow-hidden" data-v-55712fd1><div class="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/5 dark:bg-primary-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" data-v-55712fd1></div><div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/5 dark:bg-orange-500/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3" data-v-55712fd1></div></div>`);
      _push(ssrRenderComponent(_component_UContainer, { class: "relative z-10" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="md:hidden flex flex-col items-center text-center space-y-8 pt-6 pb-12" data-v-55712fd1${_scopeId}><div class="relative" data-v-55712fd1${_scopeId}><div class="absolute inset-0 bg-primary-500/20 blur-2xl rounded-full scale-110" data-v-55712fd1${_scopeId}></div><div class="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-gray-900 shadow-xl" data-v-55712fd1${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtImg, {
              src: "/assets/images/headshot.png",
              alt: "Houleymatou Diallo",
              format: "webp",
              width: "128",
              height: "128",
              class: "w-full h-full object-cover"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 p-2 rounded-full shadow-md border border-gray-100 dark:border-white/10" data-v-55712fd1${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-check-badge",
              class: "w-5 h-5 text-primary-500"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="space-y-2" data-v-55712fd1${_scopeId}><h1 class="text-3xl font-display font-bold text-gray-900 dark:text-white" data-v-55712fd1${_scopeId}> Houleymatou <span class="text-primary-600" data-v-55712fd1${_scopeId}>Diallo</span></h1><p class="text-gray-500 dark:text-gray-400 text-sm font-medium" data-v-55712fd1${_scopeId}>${ssrInterpolate(_ctx.$t("hero.role"))}</p></div><div class="grid grid-cols-3 gap-4 w-full" data-v-55712fd1${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/projects",
              class: "flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 active:scale-95 transition-transform"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400" data-v-55712fd1${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_UIcon, {
                    name: "i-heroicons-briefcase",
                    class: "w-5 h-5"
                  }, null, _parent3, _scopeId2));
                  _push3(`</div><span class="text-xs font-bold text-gray-700 dark:text-gray-300" data-v-55712fd1${_scopeId2}>${ssrInterpolate(_ctx.$t("nav.projects"))}</span>`);
                } else {
                  return [
                    createVNode("div", { class: "w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400" }, [
                      createVNode(_component_UIcon, {
                        name: "i-heroicons-briefcase",
                        class: "w-5 h-5"
                      })
                    ]),
                    createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, toDisplayString(_ctx.$t("nav.projects")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<a href="/assets/files/cv.pdf" target="_blank" class="flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 active:scale-95 transition-transform" data-v-55712fd1${_scopeId}><div class="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400" data-v-55712fd1${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-document-text",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`</div><span class="text-xs font-bold text-gray-700 dark:text-gray-300" data-v-55712fd1${_scopeId}>CV</span></a>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/contact",
              class: "flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 active:scale-95 transition-transform"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400" data-v-55712fd1${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_UIcon, {
                    name: "i-heroicons-chat-bubble-left-right",
                    class: "w-5 h-5"
                  }, null, _parent3, _scopeId2));
                  _push3(`</div><span class="text-xs font-bold text-gray-700 dark:text-gray-300" data-v-55712fd1${_scopeId2}>Contact</span>`);
                } else {
                  return [
                    createVNode("div", { class: "w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400" }, [
                      createVNode(_component_UIcon, {
                        name: "i-heroicons-chat-bubble-left-right",
                        class: "w-5 h-5"
                      })
                    ]),
                    createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, "Contact")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed px-4" data-v-55712fd1${_scopeId}>${ssrInterpolate(_ctx.$t("hero.description"))}</p></div><div class="hidden md:grid lg:grid-cols-12 gap-12 lg:gap-20 items-center" data-v-55712fd1${_scopeId}><div class="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-10" data-v-55712fd1${_scopeId}><div class="space-y-6" data-v-55712fd1${_scopeId}><h1 class="font-display font-bold text-6xl sm:text-7xl md:text-8xl text-gray-900 dark:text-white leading-[1.05] tracking-tight" data-v-55712fd1${_scopeId}> Houleymatou <span class="block text-amber-600 dark:text-amber-400 drop-shadow-sm" data-v-55712fd1${_scopeId}>Diallo.</span></h1></div><div class="space-y-6 max-w-xl" data-v-55712fd1${_scopeId}><p class="text-2xl sm:text-3xl text-gray-800 dark:text-gray-100 font-medium" data-v-55712fd1${_scopeId}>${ssrInterpolate(_ctx.$t("hero.role"))}</p><p class="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-light" data-v-55712fd1${_scopeId}>${ssrInterpolate(_ctx.$t("hero.description"))}</p></div><div class="flex flex-wrap justify-center lg:justify-start gap-5 pt-4" data-v-55712fd1${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/contact",
              class: "px-10 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-bold text-base uppercase tracking-wide hover:scale-105 transition-transform shadow-xl shadow-gray-950/10 dark:shadow-none"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("hero.cta_contact"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("hero.cta_contact")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<a href="/assets/files/cv.pdf" target="_blank" class="px-10 py-4 bg-white dark:bg-transparent text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 rounded-full font-bold text-base uppercase tracking-wide hover:bg-gray-50 dark:hover:bg-white/5 transition-all" data-v-55712fd1${_scopeId}>${ssrInterpolate(_ctx.$t("hero.cta_cv"))}</a></div></div><div class="lg:col-span-5 relative flex justify-center lg:justify-end lg:mr-10" data-v-55712fd1${_scopeId}><div class="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[450px] md:h-[450px]" data-v-55712fd1${_scopeId}><div class="absolute inset-0 rounded-full border-2 border-primary-200 dark:border-primary-800 scale-110 animate-spin-slow dashed-ring opacity-60" data-v-55712fd1${_scopeId}></div><div class="relative w-full h-full rounded-full overflow-hidden border-[6px] border-white dark:border-gray-900 shadow-2xl ring-1 ring-gray-100 dark:ring-gray-800" data-v-55712fd1${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtImg, {
              src: "/assets/images/headshot.png",
              alt: "Houleymatou Diallo",
              format: "webp",
              sizes: "320px sm:640px",
              preload: "",
              fetchpriority: "high",
              width: "450",
              height: "450",
              class: "w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "md:hidden flex flex-col items-center text-center space-y-8 pt-6 pb-12" }, [
                createVNode("div", { class: "relative" }, [
                  createVNode("div", { class: "absolute inset-0 bg-primary-500/20 blur-2xl rounded-full scale-110" }),
                  createVNode("div", { class: "relative w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-gray-900 shadow-xl" }, [
                    createVNode(_component_NuxtImg, {
                      src: "/assets/images/headshot.png",
                      alt: "Houleymatou Diallo",
                      format: "webp",
                      width: "128",
                      height: "128",
                      class: "w-full h-full object-cover"
                    })
                  ]),
                  createVNode("div", { class: "absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 p-2 rounded-full shadow-md border border-gray-100 dark:border-white/10" }, [
                    createVNode(_component_UIcon, {
                      name: "i-heroicons-check-badge",
                      class: "w-5 h-5 text-primary-500"
                    })
                  ])
                ]),
                createVNode("div", { class: "space-y-2" }, [
                  createVNode("h1", { class: "text-3xl font-display font-bold text-gray-900 dark:text-white" }, [
                    createTextVNode(" Houleymatou "),
                    createVNode("span", { class: "text-primary-600" }, "Diallo")
                  ]),
                  createVNode("p", { class: "text-gray-500 dark:text-gray-400 text-sm font-medium" }, toDisplayString(_ctx.$t("hero.role")), 1)
                ]),
                createVNode("div", { class: "grid grid-cols-3 gap-4 w-full" }, [
                  createVNode(_component_NuxtLink, {
                    to: "/projects",
                    class: "flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 active:scale-95 transition-transform"
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400" }, [
                        createVNode(_component_UIcon, {
                          name: "i-heroicons-briefcase",
                          class: "w-5 h-5"
                        })
                      ]),
                      createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, toDisplayString(_ctx.$t("nav.projects")), 1)
                    ]),
                    _: 1
                  }),
                  createVNode("a", {
                    href: "/assets/files/cv.pdf",
                    target: "_blank",
                    class: "flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 active:scale-95 transition-transform"
                  }, [
                    createVNode("div", { class: "w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400" }, [
                      createVNode(_component_UIcon, {
                        name: "i-heroicons-document-text",
                        class: "w-5 h-5"
                      })
                    ]),
                    createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, "CV")
                  ]),
                  createVNode(_component_NuxtLink, {
                    to: "/contact",
                    class: "flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 active:scale-95 transition-transform"
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400" }, [
                        createVNode(_component_UIcon, {
                          name: "i-heroicons-chat-bubble-left-right",
                          class: "w-5 h-5"
                        })
                      ]),
                      createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, "Contact")
                    ]),
                    _: 1
                  })
                ]),
                createVNode("p", { class: "text-sm text-gray-600 dark:text-gray-400 leading-relaxed px-4" }, toDisplayString(_ctx.$t("hero.description")), 1)
              ]),
              createVNode("div", { class: "hidden md:grid lg:grid-cols-12 gap-12 lg:gap-20 items-center" }, [
                createVNode("div", {
                  class: "lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-10",
                  ref_key: "heroText",
                  ref: heroText
                }, [
                  createVNode("div", { class: "space-y-6" }, [
                    createVNode("h1", { class: "font-display font-bold text-6xl sm:text-7xl md:text-8xl text-gray-900 dark:text-white leading-[1.05] tracking-tight" }, [
                      createTextVNode(" Houleymatou "),
                      createVNode("span", { class: "block text-amber-600 dark:text-amber-400 drop-shadow-sm" }, "Diallo.")
                    ])
                  ]),
                  createVNode("div", { class: "space-y-6 max-w-xl" }, [
                    createVNode("p", { class: "text-2xl sm:text-3xl text-gray-800 dark:text-gray-100 font-medium" }, toDisplayString(_ctx.$t("hero.role")), 1),
                    createVNode("p", { class: "text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-light" }, toDisplayString(_ctx.$t("hero.description")), 1)
                  ]),
                  createVNode("div", { class: "flex flex-wrap justify-center lg:justify-start gap-5 pt-4" }, [
                    createVNode(_component_NuxtLink, {
                      to: "/contact",
                      class: "px-10 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-bold text-base uppercase tracking-wide hover:scale-105 transition-transform shadow-xl shadow-gray-950/10 dark:shadow-none"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t("hero.cta_contact")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode("a", {
                      href: "/assets/files/cv.pdf",
                      target: "_blank",
                      class: "px-10 py-4 bg-white dark:bg-transparent text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 rounded-full font-bold text-base uppercase tracking-wide hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
                    }, toDisplayString(_ctx.$t("hero.cta_cv")), 1)
                  ])
                ], 512),
                createVNode("div", {
                  class: "lg:col-span-5 relative flex justify-center lg:justify-end lg:mr-10",
                  ref_key: "heroVisual",
                  ref: heroVisual
                }, [
                  createVNode("div", { class: "relative w-80 h-80 sm:w-96 sm:h-96 md:w-[450px] md:h-[450px]" }, [
                    createVNode("div", { class: "absolute inset-0 rounded-full border-2 border-primary-200 dark:border-primary-800 scale-110 animate-spin-slow dashed-ring opacity-60" }),
                    createVNode("div", { class: "relative w-full h-full rounded-full overflow-hidden border-[6px] border-white dark:border-gray-900 shadow-2xl ring-1 ring-gray-100 dark:ring-gray-800" }, [
                      createVNode(_component_NuxtImg, {
                        src: "/assets/images/headshot.png",
                        alt: "Houleymatou Diallo",
                        format: "webp",
                        sizes: "320px sm:640px",
                        preload: "",
                        fetchpriority: "high",
                        width: "450",
                        height: "450",
                        class: "w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      })
                    ])
                  ])
                ], 512)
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
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HomeHero.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["__scopeId", "data-v-55712fd1"]]), { __name: "HomeHero" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_SectionReveal = __nuxt_component_0;
      const _component_HomeHero = __nuxt_component_1;
      const _component_AboutSection = __nuxt_component_2;
      const _component_ProjectGrid = __nuxt_component_1$1;
      const _component_ContactSection = __nuxt_component_1$2;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_SectionReveal, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_HomeHero, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_HomeHero)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_SectionReveal, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AboutSection, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AboutSection)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_SectionReveal, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_ProjectGrid, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_ProjectGrid)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_SectionReveal, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_ContactSection, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_ContactSection)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-0AFKYe_B.mjs.map
