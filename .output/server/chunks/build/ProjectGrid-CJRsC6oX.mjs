import { _ as _sfc_main$2 } from './Container-smTMnUa3.mjs';
import { b as _sfc_main$8, a as __nuxt_component_1$1, d as __nuxt_component_6 } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, unref, createVNode, toDisplayString, createBlock, openBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ProjectCard",
  __ssrInlineRender: true,
  props: {
    project: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_6;
      const _component_NuxtImg = __nuxt_component_1$1;
      const _component_UIcon = _sfc_main$8;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "group relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-primary-200 dark:hover:border-primary-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: __props.project.caseStudy || __props.project.link,
        class: "block h-full flex flex-col"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-800"${_scopeId}>`);
            if (__props.project.image) {
              _push2(ssrRenderComponent(_component_NuxtImg, {
                src: __props.project.image,
                alt: __props.project.title,
                format: "webp",
                class: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<div class="w-full h-full flex items-center justify-center text-gray-300"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "i-heroicons-photo",
                class: "w-12 h-12"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            }
            _push2(`<div class="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/10 transition-colors duration-300"${_scopeId}></div></div><div class="p-6 flex-1 flex flex-col"${_scopeId}><div class="flex justify-between items-start mb-4"${_scopeId}><div${_scopeId}><h3 class="font-display font-bold text-xl text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors"${_scopeId}>${ssrInterpolate(__props.project.title)}</h3><p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed"${_scopeId}>${ssrInterpolate(_ctx.$t(__props.project.description))}</p></div><div class="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-arrow-up-right",
              class: "w-4 h-4 text-gray-500 group-hover:text-primary-600 transition-colors"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="mt-auto pt-4 flex flex-wrap gap-2"${_scopeId}><!--[-->`);
            ssrRenderList(__props.project.tech.slice(0, 3), (tech) => {
              _push2(`<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 group-hover:border-primary-100 dark:group-hover:border-primary-900/50 transition-colors"${_scopeId}>${ssrInterpolate(tech)}</span>`);
            });
            _push2(`<!--]--></div></div>`);
          } else {
            return [
              createVNode("div", { class: "relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-800" }, [
                __props.project.image ? (openBlock(), createBlock(_component_NuxtImg, {
                  key: 0,
                  src: __props.project.image,
                  alt: __props.project.title,
                  format: "webp",
                  class: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
                  key: 1,
                  class: "w-full h-full flex items-center justify-center text-gray-300"
                }, [
                  createVNode(_component_UIcon, {
                    name: "i-heroicons-photo",
                    class: "w-12 h-12"
                  })
                ])),
                createVNode("div", { class: "absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/10 transition-colors duration-300" })
              ]),
              createVNode("div", { class: "p-6 flex-1 flex flex-col" }, [
                createVNode("div", { class: "flex justify-between items-start mb-4" }, [
                  createVNode("div", null, [
                    createVNode("h3", { class: "font-display font-bold text-xl text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" }, toDisplayString(__props.project.title), 1),
                    createVNode("p", { class: "text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed" }, toDisplayString(_ctx.$t(__props.project.description)), 1)
                  ]),
                  createVNode("div", { class: "w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30 transition-colors" }, [
                    createVNode(_component_UIcon, {
                      name: "i-heroicons-arrow-up-right",
                      class: "w-4 h-4 text-gray-500 group-hover:text-primary-600 transition-colors"
                    })
                  ])
                ]),
                createVNode("div", { class: "mt-auto pt-4 flex flex-wrap gap-2" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.project.tech.slice(0, 3), (tech) => {
                    return openBlock(), createBlock("span", {
                      key: tech,
                      class: "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 group-hover:border-primary-100 dark:group-hover:border-primary-900/50 transition-colors"
                    }, toDisplayString(tech), 1);
                  }), 128))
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
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProjectCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_3 = Object.assign(_sfc_main$1, { __name: "ProjectCard" });
const projects = [
  {
    id: "cycle_flow",
    title: "CycleFlow",
    description: "projects_data.cycle_flow.description",
    type: "mobile",
    tech: ["Flutter", "NestJS", "Prisma", "PostgreSQL"],
    image: "/assets/images/projects/cycle-flow.png",
    // Placeholder
    repo: "https://github.com/diallohouleymatou/cycle-flow-frontend",
    year: "2024",
    icon: "i-heroicons-device-phone-mobile"
  },
  {
    id: "gs_academie",
    title: "GSAcademie",
    description: "projects_data.gs_academie.description",
    type: "web",
    tech: ["PHP", "CodeIgniter", "MySQL", "Bootstrap"],
    image: "/assets/images/projects/gsacademie.png",
    isConfidential: true,
    requestAccess: true,
    year: "2023",
    icon: "i-heroicons-academic-cap"
  },
  {
    id: "signalement_senegal",
    title: "SunuSignal",
    description: "projects_data.signalement_senegal.description",
    type: "backend",
    tech: ["Laravel", "JWT", "MySQL", "API REST"],
    image: "/assets/images/projects/sunu-signal.png",
    repo: "https://github.com/diallohouleymatou/SignalementProjet",
    year: "2023",
    icon: "i-heroicons-megaphone"
  },
  {
    id: "odoo_sabs",
    title: "SABS Odoo Module",
    description: "projects_data.odoo_sabs.description",
    type: "odoo",
    tech: ["Python", "Odoo 17", "XML", "QWeb"],
    image: "/assets/images/projects/sabs.png",
    year: "2024",
    icon: "i-simple-icons-odoo"
  },
  {
    id: "cine_critique",
    title: "CineCritique API",
    description: "projects_data.cine_critique.description",
    type: "backend",
    tech: ["Node.js", "Express", "MongoDB", "Mongoose"],
    image: "/assets/images/projects/cinecritique.png",
    repo: "https://github.com/diallohouleymatou/cinecritique",
    year: "2024",
    icon: "i-heroicons-film"
  }
];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ProjectGrid",
  __ssrInlineRender: true,
  setup(__props) {
    const currentFilter = ref("all");
    const filters = ["all", "web", "mobile", "odoo", "tool"];
    const filteredProjects = computed(() => {
      if (currentFilter.value === "all") return projects;
      return projects.filter((p) => p.type === currentFilter.value);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UContainer = _sfc_main$2;
      const _component_UIcon = _sfc_main$8;
      const _component_NuxtImg = __nuxt_component_1$1;
      const _component_ProjectCard = __nuxt_component_3;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "pb-24 bg-transparent transition-colors duration-500" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_UContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h2 class="sr-only"${_scopeId}>${ssrInterpolate(_ctx.$t("nav.projects"))}</h2><div class="flex flex-col md:flex-row justify-end items-center mb-8"${_scopeId}><div class="flex flex-wrap gap-2 bg-gray-100 dark:bg-gray-900 p-1.5 rounded-xl"${_scopeId}><!--[-->`);
            ssrRenderList(filters, (filter) => {
              _push2(`<button class="${ssrRenderClass([unref(currentFilter) === filter ? "bg-white dark:bg-gray-800 text-primary-600 shadow-sm" : "text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300", "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300"])}"${_scopeId}>${ssrInterpolate(_ctx.$t(`filters.${filter}`))}</button>`);
            });
            _push2(`<!--]--></div></div><div class="md:hidden space-y-8"${_scopeId}><!--[-->`);
            ssrRenderList(unref(filteredProjects), (project) => {
              _push2(`<div class="flex flex-col gap-3"${_scopeId}><div class="flex items-center gap-3 px-1"${_scopeId}><div class="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: project.icon || "i-heroicons-code-bracket",
                class: "w-4 h-4 text-gray-700 dark:text-gray-300"
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="flex flex-col"${_scopeId}><span class="text-sm font-bold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(project.title)}</span><span class="text-[10px] text-gray-500 uppercase tracking-wide"${_scopeId}>${ssrInterpolate(project.type)}</span></div></div><div class="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gray-100 dark:border-white/5 shadow-sm"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_NuxtImg, {
                src: project.image,
                alt: project.title,
                class: "w-full h-full object-cover",
                loading: "lazy"
              }, null, _parent2, _scopeId));
              _push2(`<div class="absolute top-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-md rounded-lg text-white text-xs font-medium border border-white/10"${_scopeId}>${ssrInterpolate(project.year)}</div></div><div class="px-1 space-y-2"${_scopeId}><p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2"${_scopeId}>${ssrInterpolate(_ctx.$t(project.description))}</p><div class="flex gap-2 overflow-x-auto pb-2 no-scrollbar"${_scopeId}><!--[-->`);
              ssrRenderList(project.tech.slice(0, 3), (tag) => {
                _push2(`<span class="px-2 py-1 bg-gray-100 dark:bg-white/5 rounded-md text-[10px] font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap"${_scopeId}> #${ssrInterpolate(tag)}</span>`);
              });
              _push2(`<!--]--></div></div></div>`);
            });
            _push2(`<!--]--></div><div class="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"${_scopeId}><!--[-->`);
            ssrRenderList(unref(filteredProjects), (project) => {
              _push2(ssrRenderComponent(_component_ProjectCard, {
                key: project.id,
                project,
                class: "h-full"
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]--></div>`);
          } else {
            return [
              createVNode("h2", { class: "sr-only" }, toDisplayString(_ctx.$t("nav.projects")), 1),
              createVNode("div", { class: "flex flex-col md:flex-row justify-end items-center mb-8" }, [
                createVNode("div", { class: "flex flex-wrap gap-2 bg-gray-100 dark:bg-gray-900 p-1.5 rounded-xl" }, [
                  (openBlock(), createBlock(Fragment, null, renderList(filters, (filter) => {
                    return createVNode("button", {
                      key: filter,
                      class: ["px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300", unref(currentFilter) === filter ? "bg-white dark:bg-gray-800 text-primary-600 shadow-sm" : "text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"],
                      onClick: ($event) => currentFilter.value = filter
                    }, toDisplayString(_ctx.$t(`filters.${filter}`)), 11, ["onClick"]);
                  }), 64))
                ])
              ]),
              createVNode("div", { class: "md:hidden space-y-8" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(unref(filteredProjects), (project) => {
                  return openBlock(), createBlock("div", {
                    key: project.id,
                    class: "flex flex-col gap-3"
                  }, [
                    createVNode("div", { class: "flex items-center gap-3 px-1" }, [
                      createVNode("div", { class: "w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center" }, [
                        createVNode(_component_UIcon, {
                          name: project.icon || "i-heroicons-code-bracket",
                          class: "w-4 h-4 text-gray-700 dark:text-gray-300"
                        }, null, 8, ["name"])
                      ]),
                      createVNode("div", { class: "flex flex-col" }, [
                        createVNode("span", { class: "text-sm font-bold text-gray-900 dark:text-white" }, toDisplayString(project.title), 1),
                        createVNode("span", { class: "text-[10px] text-gray-500 uppercase tracking-wide" }, toDisplayString(project.type), 1)
                      ])
                    ]),
                    createVNode("div", { class: "relative aspect-[4/3] rounded-2xl overflow-hidden border border-gray-100 dark:border-white/5 shadow-sm" }, [
                      createVNode(_component_NuxtImg, {
                        src: project.image,
                        alt: project.title,
                        class: "w-full h-full object-cover",
                        loading: "lazy"
                      }, null, 8, ["src", "alt"]),
                      createVNode("div", { class: "absolute top-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-md rounded-lg text-white text-xs font-medium border border-white/10" }, toDisplayString(project.year), 1)
                    ]),
                    createVNode("div", { class: "px-1 space-y-2" }, [
                      createVNode("p", { class: "text-sm text-gray-600 dark:text-gray-400 line-clamp-2" }, toDisplayString(_ctx.$t(project.description)), 1),
                      createVNode("div", { class: "flex gap-2 overflow-x-auto pb-2 no-scrollbar" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(project.tech.slice(0, 3), (tag) => {
                          return openBlock(), createBlock("span", {
                            key: tag,
                            class: "px-2 py-1 bg-gray-100 dark:bg-white/5 rounded-md text-[10px] font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap"
                          }, " #" + toDisplayString(tag), 1);
                        }), 128))
                      ])
                    ])
                  ]);
                }), 128))
              ]),
              createVNode("div", { class: "hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(unref(filteredProjects), (project) => {
                  return openBlock(), createBlock(_component_ProjectCard, {
                    key: project.id,
                    project,
                    class: "h-full"
                  }, null, 8, ["project"]);
                }), 128))
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProjectGrid.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_1 = Object.assign(_sfc_main, { __name: "ProjectGrid" });

export { __nuxt_component_1 as _ };
//# sourceMappingURL=ProjectGrid-CJRsC6oX.mjs.map
