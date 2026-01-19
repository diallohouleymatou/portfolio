import { _ as _sfc_main$1 } from './Container-smTMnUa3.mjs';
import { e as useHead, b as _sfc_main$8 } from './server.mjs';
import { defineComponent, computed, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, createBlock, openBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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

const tools = [
  // Hardware
  {
    name: "ThinkPad T14 Gen 3",
    description: "uses.hardware.laptop_desc",
    category: "Hardware",
    icon: "i-heroicons-computer-desktop"
  },
  {
    name: 'Dell 27" 4K',
    description: "uses.hardware.monitor_desc",
    category: "Hardware",
    icon: "i-heroicons-computer-desktop"
  },
  // OS & Terminal
  {
    name: "Ubuntu 24.10",
    description: "uses.os.ubuntu_desc",
    category: "OS",
    icon: "i-logos-ubuntu"
  },
  {
    name: "Warp Terminal",
    description: "uses.os.warp_desc",
    category: "OS",
    icon: "i-heroicons-command-line"
  },
  // Editor
  {
    name: "JetBrains IDEs",
    description: "uses.editor.jetbrains_desc",
    category: "Editor",
    icon: "i-logos-intellij-idea"
  },
  {
    name: "JetBrains Mono",
    description: "uses.editor.font_desc",
    category: "Editor",
    icon: "i-heroicons-pencil-square"
  },
  // AI Stack
  {
    name: "Gemini 3",
    description: "uses.ai.gemini_desc",
    category: "AI",
    icon: "i-logos-google-gemini"
  },
  {
    name: "Claude 4.5 Opus",
    description: "uses.ai.claude_desc",
    category: "AI",
    icon: "i-simple-icons-anthropic"
  },
  // Stack (Focus on primary stack, removed Nuxt 4 as requested)
  {
    name: "Spring Boot",
    description: "uses.stack.spring_desc",
    category: "Stack",
    icon: "i-logos-spring-icon"
  },
  {
    name: "Odoo",
    description: "uses.stack.odoo_desc",
    category: "Stack",
    icon: "i-simple-icons-odoo"
  },
  {
    name: "Docker & CI/CD",
    description: "uses.stack.devops_desc",
    category: "Stack",
    icon: "i-logos-docker-icon"
  }
];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "software",
  __ssrInlineRender: true,
  setup(__props) {
    const groupedTools = computed(() => {
      return tools.reduce((acc, tool) => {
        if (!acc[tool.category]) {
          acc[tool.category] = [];
        }
        acc[tool.category].push(tool);
        return acc;
      }, {});
    });
    useHead({
      title: "/uses - Houleymatou Diallo"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UContainer = _sfc_main$1;
      const _component_UIcon = _sfc_main$8;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "pt-32 pb-24 bg-gray-50 dark:bg-gray-900/50 min-h-screen" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_UContainer, { class: "max-w-4xl" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-16"${_scopeId}><h1 class="text-4xl lg:text-6xl font-black font-display mb-6 text-gray-900 dark:text-white tracking-tighter"${_scopeId}><span class="text-primary-600 mr-4"${_scopeId}>/</span>${ssrInterpolate(_ctx.$t("uses.title"))}</h1><p class="text-xl lg:text-2xl text-gray-500 dark:text-gray-400 font-light leading-relaxed"${_scopeId}>${ssrInterpolate(_ctx.$t("uses.subtitle"))}</p></div><div class="space-y-16"${_scopeId}><!--[-->`);
            ssrRenderList(unref(groupedTools), (categoryTools, category) => {
              _push2(`<div${_scopeId}><h2 class="text-2xl font-black text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 uppercase tracking-widest"${_scopeId}>${ssrInterpolate(category)}</h2><div class="grid grid-cols-1 md:grid-cols-2 gap-6"${_scopeId}><!--[-->`);
              ssrRenderList(categoryTools, (tool) => {
                _push2(`<div class="group bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary-500 transition-all duration-300 hover:shadow-lg"${_scopeId}><div class="flex items-start gap-4"${_scopeId}><div class="w-12 h-12 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: tool.icon || "i-heroicons-wrench",
                  class: "w-6 h-6"
                }, null, _parent2, _scopeId));
                _push2(`</div><div${_scopeId}><h3 class="text-lg font-bold text-gray-900 dark:text-white mb-1"${_scopeId}>${ssrInterpolate(tool.name)}</h3><p class="text-gray-500 dark:text-gray-400 text-sm font-medium leading-relaxed"${_scopeId}>${ssrInterpolate(_ctx.$t(tool.description))}</p></div></div></div>`);
              });
              _push2(`<!--]--></div></div>`);
            });
            _push2(`<!--]--></div>`);
          } else {
            return [
              createVNode("div", { class: "mb-16" }, [
                createVNode("h1", { class: "text-4xl lg:text-6xl font-black font-display mb-6 text-gray-900 dark:text-white tracking-tighter" }, [
                  createVNode("span", { class: "text-primary-600 mr-4" }, "/"),
                  createTextVNode(toDisplayString(_ctx.$t("uses.title")), 1)
                ]),
                createVNode("p", { class: "text-xl lg:text-2xl text-gray-500 dark:text-gray-400 font-light leading-relaxed" }, toDisplayString(_ctx.$t("uses.subtitle")), 1)
              ]),
              createVNode("div", { class: "space-y-16" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(unref(groupedTools), (categoryTools, category) => {
                  return openBlock(), createBlock("div", { key: category }, [
                    createVNode("h2", { class: "text-2xl font-black text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 uppercase tracking-widest" }, toDisplayString(category), 1),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(categoryTools, (tool) => {
                        return openBlock(), createBlock("div", {
                          key: tool.name,
                          class: "group bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary-500 transition-all duration-300 hover:shadow-lg"
                        }, [
                          createVNode("div", { class: "flex items-start gap-4" }, [
                            createVNode("div", { class: "w-12 h-12 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform" }, [
                              createVNode(_component_UIcon, {
                                name: tool.icon || "i-heroicons-wrench",
                                class: "w-6 h-6"
                              }, null, 8, ["name"])
                            ]),
                            createVNode("div", null, [
                              createVNode("h3", { class: "text-lg font-bold text-gray-900 dark:text-white mb-1" }, toDisplayString(tool.name), 1),
                              createVNode("p", { class: "text-gray-500 dark:text-gray-400 text-sm font-medium leading-relaxed" }, toDisplayString(_ctx.$t(tool.description)), 1)
                            ])
                          ])
                        ]);
                      }), 128))
                    ])
                  ]);
                }), 128))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/uses/software.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=software-owP8eqLr.mjs.map
