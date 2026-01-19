import { w as useLocalePath, h as __nuxt_component_0$2, d as __nuxt_component_6, _ as _export_sfc, f as useRoute, u as useI18n, x as useColorMode, a as __nuxt_component_1$1, b as _sfc_main$8 } from './server.mjs';
import { defineComponent, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, createBlock, openBlock, Fragment, renderList, ref, computed, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _sfc_main$5 } from './Container-smTMnUa3.mjs';
import { p as publicAssetsURL } from '../nitro/nitro.mjs';
import 'vue-router';
import '@unhead/addons';
import 'unhead/plugins';
import '@unhead/schema-org/vue';
import 'devalue';
import 'tailwindcss/colors';
import '@iconify/vue';
import 'reka-ui';
import 'tailwind-variants';
import '@vueuse/core';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';
import 'lru-cache';
import '@unocss/core';
import '@unocss/preset-wind3';
import 'consola';
import 'unhead';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'unhead/server';
import 'unhead/utils';
import 'vue-bundle-renderer/runtime';
import '@iconify/utils';
import 'better-sqlite3';
import 'ipx';

const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "MobileNavBar",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const localePath = useLocalePath();
    const { t } = useI18n();
    useColorMode();
    const showNavbar = ref(true);
    const pageTitle = computed(() => {
      if (route.path === localePath("/")) return "Houleymatou";
      if (route.path.includes("projects")) return t("nav.projects");
      if (route.path.includes("playground")) return t("nav.playground");
      if (route.path.includes("about")) return t("nav.about");
      if (route.path.includes("contact")) return t("nav.contact");
      return "Houleymatou";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_6;
      const _component_NuxtImg = __nuxt_component_1$1;
      const _component_ClientOnly = __nuxt_component_0$2;
      _push(`<header${ssrRenderAttrs(mergeProps({
        class: ["fixed top-0 left-0 right-0 z-40 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-200 dark:border-white/5 md:hidden pt-safe transition-transform duration-300", { "-translate-y-full": !unref(showNavbar) }]
      }, _attrs))} data-v-567b4e89><div class="h-14 px-4 flex items-center justify-between" data-v-567b4e89>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        class: "w-8 h-8 rounded-full overflow-hidden border border-gray-200 dark:border-white/10"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtImg, {
              src: "/assets/images/headshot.png",
              class: "w-full h-full object-cover"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_NuxtImg, {
                src: "/assets/images/headshot.png",
                class: "w-full h-full object-cover"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<h1 class="absolute left-1/2 -translate-x-1/2 font-bold text-sm uppercase tracking-widest text-gray-900 dark:text-white" data-v-567b4e89>${ssrInterpolate(unref(pageTitle))}</h1><div class="flex items-center gap-2" data-v-567b4e89>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div></div></header>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/MobileNavBar.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$4, [["__scopeId", "data-v-567b4e89"]]), { __name: "MobileNavBar" });
const _imports_0 = publicAssetsURL("/assets/images/projects/logo.png");
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "AppHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const { locale, setLocale } = useI18n();
    const localePath = useLocalePath();
    const colorMode = useColorMode();
    const isMobileMenuOpen = ref(false);
    const links = [
      { key: "home", path: "/" },
      { key: "projects", path: "/projects" },
      { key: "playground", path: "/playground" },
      { key: "about", path: "/about" },
      { key: "contact", path: "/contact" }
    ];
    const toggleTheme = () => colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
    const toggleLocale = () => setLocale(locale.value === "fr" ? "en" : "fr");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UContainer = _sfc_main$5;
      const _component_NuxtLink = __nuxt_component_6;
      const _component_ClientOnly = __nuxt_component_0$2;
      const _component_UIcon = _sfc_main$8;
      _push(`<div${ssrRenderAttrs(_attrs)}><header class="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-white/5 h-20 transition-all duration-300">`);
      _push(ssrRenderComponent(_component_UContainer, { class: "h-full flex items-center justify-between" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/"),
              class: "flex items-center gap-3 group"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<img${ssrRenderAttr("src", _imports_0)} alt="Logo" class="w-10 h-10 rounded-lg shadow-sm object-contain bg-gray-50 dark:bg-white/5 p-1 group-hover:scale-105 transition-transform"${_scopeId2}><span class="font-display font-bold text-xl tracking-tight text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors"${_scopeId2}> Houleymatou </span>`);
                } else {
                  return [
                    createVNode("img", {
                      src: _imports_0,
                      alt: "Logo",
                      class: "w-10 h-10 rounded-lg shadow-sm object-contain bg-gray-50 dark:bg-white/5 p-1 group-hover:scale-105 transition-transform"
                    }),
                    createVNode("span", { class: "font-display font-bold text-xl tracking-tight text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors" }, " Houleymatou ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<nav class="hidden md:flex items-center gap-8"${_scopeId}><!--[-->`);
            ssrRenderList(links, (link) => {
              _push2(ssrRenderComponent(_component_NuxtLink, {
                key: link.path,
                to: unref(localePath)(link.path),
                class: "text-base font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors",
                "active-class": "text-primary-600 dark:text-white font-semibold"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t(`nav.${link.key}`))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t(`nav.${link.key}`)), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]--></nav><div class="flex items-center gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_ClientOnly, null, {
              fallback: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<button class="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors" aria-label="Toggle Theme"${_scopeId2}><div class="w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded-full"${_scopeId2}></div></button>`);
                } else {
                  return [
                    createVNode("button", {
                      class: "w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors",
                      "aria-label": "Toggle Theme"
                    }, [
                      createVNode("div", { class: "w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded-full" })
                    ])
                  ];
                }
              })
            }, _parent2, _scopeId));
            _push2(`<button aria-label="Switch Language" class="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 font-bold text-xs uppercase transition-colors"${_scopeId}>${ssrInterpolate(unref(locale))}</button><button class="md:hidden p-2 text-gray-600 dark:text-gray-400" aria-label="Toggle Menu"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: unref(isMobileMenuOpen) ? "i-heroicons-x-mark" : "i-heroicons-bars-3",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</button></div>`);
          } else {
            return [
              createVNode(_component_NuxtLink, {
                to: unref(localePath)("/"),
                class: "flex items-center gap-3 group"
              }, {
                default: withCtx(() => [
                  createVNode("img", {
                    src: _imports_0,
                    alt: "Logo",
                    class: "w-10 h-10 rounded-lg shadow-sm object-contain bg-gray-50 dark:bg-white/5 p-1 group-hover:scale-105 transition-transform"
                  }),
                  createVNode("span", { class: "font-display font-bold text-xl tracking-tight text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors" }, " Houleymatou ")
                ]),
                _: 1
              }, 8, ["to"]),
              createVNode("nav", { class: "hidden md:flex items-center gap-8" }, [
                (openBlock(), createBlock(Fragment, null, renderList(links, (link) => {
                  return createVNode(_component_NuxtLink, {
                    key: link.path,
                    to: unref(localePath)(link.path),
                    class: "text-base font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors",
                    "active-class": "text-primary-600 dark:text-white font-semibold"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t(`nav.${link.key}`)), 1)
                    ]),
                    _: 2
                  }, 1032, ["to"]);
                }), 64))
              ]),
              createVNode("div", { class: "flex items-center gap-3" }, [
                createVNode(_component_ClientOnly, null, {
                  fallback: withCtx(() => [
                    createVNode("button", {
                      class: "w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors",
                      "aria-label": "Toggle Theme"
                    }, [
                      createVNode("div", { class: "w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded-full" })
                    ])
                  ]),
                  default: withCtx(() => [
                    createVNode("button", {
                      onClick: toggleTheme,
                      "aria-label": "Toggle Theme",
                      class: "w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
                    }, [
                      createVNode(_component_UIcon, {
                        name: unref(colorMode).value === "dark" ? "i-heroicons-moon" : "i-heroicons-sun",
                        class: "w-5 h-5"
                      }, null, 8, ["name"])
                    ])
                  ]),
                  _: 1
                }),
                createVNode("button", {
                  onClick: toggleLocale,
                  "aria-label": "Switch Language",
                  class: "w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 font-bold text-xs uppercase transition-colors"
                }, toDisplayString(unref(locale)), 1),
                createVNode("button", {
                  class: "md:hidden p-2 text-gray-600 dark:text-gray-400",
                  onClick: ($event) => isMobileMenuOpen.value = !unref(isMobileMenuOpen),
                  "aria-label": "Toggle Menu"
                }, [
                  createVNode(_component_UIcon, {
                    name: unref(isMobileMenuOpen) ? "i-heroicons-x-mark" : "i-heroicons-bars-3",
                    class: "w-6 h-6"
                  }, null, 8, ["name"])
                ], 8, ["onClick"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</header>`);
      if (unref(isMobileMenuOpen)) {
        _push(`<div class="fixed inset-0 z-40 bg-white dark:bg-gray-950 pt-24 px-6 md:hidden transition-all"><nav class="flex flex-col gap-6"><!--[-->`);
        ssrRenderList(links, (link) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: link.path,
            to: unref(localePath)(link.path),
            class: "text-2xl font-bold text-gray-900 dark:text-white",
            onClick: ($event) => isMobileMenuOpen.value = false
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t(`nav.${link.key}`))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t(`nav.${link.key}`)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></nav></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main$3, { __name: "AppHeader" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "MobileTabBar",
  __ssrInlineRender: true,
  setup(__props) {
    const localePath = useLocalePath();
    const route = useRoute();
    const links = [
      { key: "home", path: "/", icon: "i-heroicons-home" },
      { key: "projects", path: "/projects", icon: "i-heroicons-rectangle-stack" },
      { key: "playground", path: "/playground", icon: "i-heroicons-beaker" },
      { key: "about", path: "/about", icon: "i-heroicons-user" },
      { key: "contact", path: "/contact", icon: "i-heroicons-paper-airplane" }
    ];
    const isActive = (path) => route.path === localePath(path);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_6;
      const _component_UIcon = _sfc_main$8;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-xl border-t border-gray-200 dark:border-white/5 md:hidden pb-safe" }, _attrs))} data-v-2b6831e7><div class="flex items-center justify-around px-2 pt-2 pb-1" data-v-2b6831e7><!--[-->`);
      ssrRenderList(links, (link) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: link.path,
          to: unref(localePath)(link.path),
          class: ["flex flex-col items-center gap-1 min-w-[64px] p-1 rounded-xl transition-colors group", unref(route).path !== unref(localePath)(link.path) ? "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200" : ""],
          "active-class": "text-primary-600 dark:text-primary-400"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="relative" data-v-2b6831e7${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: link.icon,
                class: ["w-6 h-6 transition-transform group-active:scale-90", isActive(link.path) ? "scale-110" : ""]
              }, null, _parent2, _scopeId));
              if (isActive(link.path)) {
                _push2(`<span class="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary-600 dark:bg-primary-400 rounded-full" data-v-2b6831e7${_scopeId}></span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><span class="text-[10px] font-medium tracking-wide" data-v-2b6831e7${_scopeId}>${ssrInterpolate(_ctx.$t(`nav.${link.key}`))}</span>`);
            } else {
              return [
                createVNode("div", { class: "relative" }, [
                  createVNode(_component_UIcon, {
                    name: link.icon,
                    class: ["w-6 h-6 transition-transform group-active:scale-90", isActive(link.path) ? "scale-110" : ""]
                  }, null, 8, ["name", "class"]),
                  isActive(link.path) ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary-600 dark:bg-primary-400 rounded-full"
                  })) : createCommentVNode("", true)
                ]),
                createVNode("span", { class: "text-[10px] font-medium tracking-wide" }, toDisplayString(_ctx.$t(`nav.${link.key}`)), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/MobileTabBar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_3 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$2, [["__scopeId", "data-v-2b6831e7"]]), { __name: "MobileTabBar" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BackToTop",
  __ssrInlineRender: true,
  setup(__props) {
    const isVisible = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$8;
      if (unref(isVisible)) {
        _push(`<button${ssrRenderAttrs(mergeProps({
          class: "fixed bottom-24 lg:bottom-8 right-6 z-40 w-12 h-12 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg shadow-primary-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1",
          "aria-label": "Back to top"
        }, _attrs))} data-v-15b382a7>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "i-heroicons-arrow-up",
          class: "w-5 h-5"
        }, null, _parent));
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/BackToTop.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_4 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["__scopeId", "data-v-15b382a7"]]), { __name: "BackToTop" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const localePath = useLocalePath();
    const links = [
      { key: "home", path: "/" },
      { key: "projects", path: "/projects" },
      { key: "playground", path: "/playground" },
      { key: "about", path: "/about" },
      { key: "contact", path: "/contact" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0$2;
      const _component_MobileNavBar = __nuxt_component_1;
      const _component_AppHeader = __nuxt_component_2;
      const _component_MobileTabBar = __nuxt_component_3;
      const _component_BackToTop = __nuxt_component_4;
      const _component_UContainer = _sfc_main$5;
      const _component_NuxtLink = __nuxt_component_6;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex flex-col font-sans text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-950 transition-colors duration-300" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(ssrRenderComponent(_component_MobileNavBar, null, null, _parent));
      _push(`<div class="hidden md:block">`);
      _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
      _push(`</div><main class="flex-grow pt-14 md:pt-20 pb-24 md:pb-0">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main>`);
      _push(ssrRenderComponent(_component_MobileTabBar, null, null, _parent));
      _push(ssrRenderComponent(_component_BackToTop, null, null, _parent));
      _push(`<footer class="hidden md:block py-12 border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950 relative overflow-hidden">`);
      _push(ssrRenderComponent(_component_UContainer, { class: "relative z-10" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="grid md:grid-cols-4 gap-8 mb-8"${_scopeId}><div class="md:col-span-2 space-y-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/"),
              class: "flex items-center gap-3 group w-fit"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="font-display font-bold text-gray-900 dark:text-white text-2xl tracking-tighter"${_scopeId2}> HOULEYMATOU<span class="text-primary-600"${_scopeId2}>.DEV</span></span>`);
                } else {
                  return [
                    createVNode("span", { class: "font-display font-bold text-gray-900 dark:text-white text-2xl tracking-tighter" }, [
                      createTextVNode(" HOULEYMATOU"),
                      createVNode("span", { class: "text-primary-600" }, ".DEV")
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<p class="text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed text-sm"${_scopeId}>${ssrInterpolate(_ctx.$t("hero.description"))}</p></div><div${_scopeId}><h2 class="font-bold text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4"${_scopeId}>${ssrInterpolate(_ctx.$t("footer.navigation"))}</h2><ul class="space-y-3"${_scopeId}><!--[-->`);
            ssrRenderList(links, (link) => {
              _push2(`<li${_scopeId}>`);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(localePath)(link.path),
                class: "text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t(`nav.${link.key}`))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t(`nav.${link.key}`)), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</li>`);
            });
            _push2(`<!--]--></ul></div><div${_scopeId}><h2 class="font-bold text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4"${_scopeId}>${ssrInterpolate(_ctx.$t("footer.contact"))}</h2><ul class="space-y-3"${_scopeId}><li${_scopeId}><a href="mailto:dhouleymatou150@gmail.com" class="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors"${_scopeId}> dhouleymatou150@gmail.com </a></li><li${_scopeId}><a href="https://wa.me/221782775579" target="_blank" class="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors"${_scopeId}> WhatsApp </a></li></ul></div></div><div class="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-100 dark:border-gray-900"${_scopeId}><div class="text-xs text-gray-500 font-medium"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_ClientOnly, null, {}, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "grid md:grid-cols-4 gap-8 mb-8" }, [
                createVNode("div", { class: "md:col-span-2 space-y-4" }, [
                  createVNode(_component_NuxtLink, {
                    to: unref(localePath)("/"),
                    class: "flex items-center gap-3 group w-fit"
                  }, {
                    default: withCtx(() => [
                      createVNode("span", { class: "font-display font-bold text-gray-900 dark:text-white text-2xl tracking-tighter" }, [
                        createTextVNode(" HOULEYMATOU"),
                        createVNode("span", { class: "text-primary-600" }, ".DEV")
                      ])
                    ]),
                    _: 1
                  }, 8, ["to"]),
                  createVNode("p", { class: "text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed text-sm" }, toDisplayString(_ctx.$t("hero.description")), 1)
                ]),
                createVNode("div", null, [
                  createVNode("h2", { class: "font-bold text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4" }, toDisplayString(_ctx.$t("footer.navigation")), 1),
                  createVNode("ul", { class: "space-y-3" }, [
                    (openBlock(), createBlock(Fragment, null, renderList(links, (link) => {
                      return createVNode("li", {
                        key: link.path
                      }, [
                        createVNode(_component_NuxtLink, {
                          to: unref(localePath)(link.path),
                          class: "text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t(`nav.${link.key}`)), 1)
                          ]),
                          _: 2
                        }, 1032, ["to"])
                      ]);
                    }), 64))
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("h2", { class: "font-bold text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4" }, toDisplayString(_ctx.$t("footer.contact")), 1),
                  createVNode("ul", { class: "space-y-3" }, [
                    createVNode("li", null, [
                      createVNode("a", {
                        href: "mailto:dhouleymatou150@gmail.com",
                        class: "text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors"
                      }, " dhouleymatou150@gmail.com ")
                    ]),
                    createVNode("li", null, [
                      createVNode("a", {
                        href: "https://wa.me/221782775579",
                        target: "_blank",
                        class: "text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-white transition-colors"
                      }, " WhatsApp ")
                    ])
                  ])
                ])
              ]),
              createVNode("div", { class: "flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-100 dark:border-gray-900" }, [
                createVNode("div", { class: "text-xs text-gray-500 font-medium" }, [
                  createVNode(_component_ClientOnly, null, {
                    default: withCtx(() => [
                      createTextVNode(" © " + toDisplayString((/* @__PURE__ */ new Date()).getFullYear()) + " Houleymatou Diallo. " + toDisplayString(_ctx.$t("footer.rights")), 1)
                    ]),
                    _: 1
                  })
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</footer></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default-1yKeMdLE.mjs.map
