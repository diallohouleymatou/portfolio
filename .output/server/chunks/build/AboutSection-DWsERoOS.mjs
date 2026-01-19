import { _ as _sfc_main$1 } from './Container-smTMnUa3.mjs';
import { u as useI18n, b as _sfc_main$8 } from './server.mjs';
import { defineComponent, mergeProps, withCtx, unref, createVNode, createBlock, createCommentVNode, openBlock, toDisplayString, Fragment, renderList, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';

const experiences = [
  {
    id: "stellar",
    role: {
      fr: "Consultante Informatique",
      en: "IT Consultant"
    },
    company: "Stellar Consulting",
    period: "Nov 2025 - Présent",
    description: {
      fr: "Développement et personnalisation de solutions Odoo. Supervision de l'infrastructure Microsoft 365 et implémentation de mesures de sécurité avancées (MFA, Surveillance).",
      en: "Development and customization of Odoo solutions. Supervision of Microsoft 365 infrastructure and implementation of advanced security measures (MFA, Monitoring)."
    },
    skills: {
      fr: ["Odoo", "Sécurité", "Microsoft 365", "Infrastructure"],
      en: ["Odoo", "Security", "Microsoft 365", "Infrastructure"]
    }
  },
  {
    id: "megatic",
    role: {
      fr: "Développeuse de Logiciels",
      en: "Software Developer"
    },
    company: "Megatic",
    period: "Nov 2025 - Présent",
    description: {
      fr: "Conception et implémentation de solutions full-stack pour la modernisation de systèmes existants. Analyse, conception et application des bonnes pratiques.",
      en: "Design and implementation of full-stack solutions for modernizing existing systems. Analysis, design, and application of best practices."
    },
    skills: {
      fr: ["Fullstack", "Modernisation", "Analyse"],
      en: ["Fullstack", "Modernization", "Analysis"]
    }
  },
  {
    id: "simen",
    role: {
      fr: "Développeuse de Logiciels",
      en: "Software Developer"
    },
    company: "SIMEN (Ministère de l'Éducation)",
    period: "Sept 2025 - Oct 2025",
    description: {
      fr: "Participation au développement d'une application de gestion scolaire (classes, élèves, notes). Réalisation de tableaux de bord statistiques pour le suivi pédagogique.",
      en: "Participation in the development of a school management application (classes, students, grades). Creation of statistical dashboards for pedagogical tracking."
    },
    skills: {
      fr: ["Gestion Scolaire", "Dashboard", "Fullstack"],
      en: ["School Management", "Dashboard", "Fullstack"]
    }
  },
  {
    id: "volkeno",
    role: {
      fr: "Développeuse Full Stack",
      en: "Full Stack Developer"
    },
    company: "Volkeno",
    period: "Sept 2025 - Oct 2025",
    description: {
      fr: "Développement complet d'une application web en un mois. Backend Node.js, Frontend React. Sécurisation API (JWT) et déploiement CI/CD.",
      en: "Complete development of a web application in one month. Node.js backend, React frontend. API security (JWT) and CI/CD deployment."
    },
    skills: {
      fr: ["Node.js", "React", "JWT", "CI/CD"],
      en: ["Node.js", "React", "JWT", "CI/CD"]
    }
  },
  {
    id: "education",
    role: {
      fr: "Licence en Génie Logiciel",
      en: "Bachelor in Software Engineering"
    },
    company: "Institut Supérieur d'Informatique",
    period: "2023 - 2025",
    description: {
      fr: "Major de promotion. Certificat d'excellence pour performances académiques exceptionnelles.",
      en: "Valedictorian. Certificate of excellence for exceptional academic performance."
    },
    skills: {
      fr: ["Génie Logiciel", "TIC", "Excellence"],
      en: ["Software Engineering", "ICT", "Excellence"]
    },
    icon: "i-heroicons-academic-cap"
  }
];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AboutSection",
  __ssrInlineRender: true,
  props: {
    hideTitle: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const { locale } = useI18n();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UContainer = _sfc_main$1;
      const _component_UIcon = _sfc_main$8;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "relative py-24 bg-white dark:bg-gray-950 overflow-hidden" }, _attrs))}><div class="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"><div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div></div>`);
      _push(ssrRenderComponent(_component_UContainer, { class: "relative z-10" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="grid lg:grid-cols-12 gap-16 lg:gap-24"${_scopeId}><div class="lg:col-span-5 space-y-12 text-center lg:text-left"${_scopeId}>`);
            if (!__props.hideTitle) {
              _push2(`<div class="space-y-6 flex flex-col items-center lg:items-start"${_scopeId}><h2 class="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white tracking-tight"${_scopeId}>${ssrInterpolate(_ctx.$t("about.title"))}</h2><div class="w-20 h-1 bg-primary-500 rounded-full"${_scopeId}></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="prose prose-lg dark:prose-invert text-gray-600 dark:text-gray-400 font-light leading-relaxed mx-auto lg:mx-0"${_scopeId}><p class="text-xl"${_scopeId}>${ssrInterpolate(_ctx.$t("about.description"))}</p><p${_scopeId}>${ssrInterpolate(_ctx.$t("about.from_pixel"))}</p></div><div class="space-y-10"${_scopeId}><h2 class="text-xs font-bold uppercase tracking-[0.2em] text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-white/5 pb-4 text-left"${_scopeId}>${ssrInterpolate(_ctx.$t("about.experience"))}</h2><div class="md:hidden space-y-4"${_scopeId}><!--[-->`);
            ssrRenderList(unref(experiences), (exp) => {
              _push2(`<div class="flex gap-4 p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5"${_scopeId}><div class="w-12 h-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-primary-600 shadow-sm shrink-0"${_scopeId}>`);
              if (exp.icon) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: exp.icon,
                  class: "w-6 h-6"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<span class="text-lg font-bold"${_scopeId}>${ssrInterpolate(exp.company.charAt(0))}</span>`);
              }
              _push2(`</div><div class="space-y-1"${_scopeId}><h3 class="font-bold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(exp.company)}</h3><p class="text-xs font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wide"${_scopeId}>${ssrInterpolate(exp.period)}</p><p class="text-sm text-gray-600 dark:text-gray-400 leading-snug line-clamp-2"${_scopeId}>${ssrInterpolate(exp.role[unref(locale)])}</p></div></div>`);
            });
            _push2(`<!--]--></div><div class="hidden md:block relative pl-10 space-y-16 before:content-[&#39;&#39;] before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[1px] before:bg-gray-200 dark:before:bg-white/10 text-left"${_scopeId}><!--[-->`);
            ssrRenderList(unref(experiences), (exp) => {
              _push2(`<div class="relative group"${_scopeId}><div class="absolute -left-[34px] top-1.5 w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-700 group-hover:bg-primary-500 group-hover:scale-125 transition-all duration-300 z-10 shadow-[0_0_0_4px_rgba(255,255,255,1)] dark:shadow-[0_0_0_4px_rgba(3,7,18,1)]"${_scopeId}></div><div class="space-y-3"${_scopeId}><div class="flex flex-wrap items-baseline gap-x-4 gap-y-1"${_scopeId}><h3 class="text-xl font-bold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(exp.company)}</h3><span class="text-xs font-bold text-primary-600 dark:text-primary-400 tracking-wider uppercase"${_scopeId}>${ssrInterpolate(exp.period)}</span></div><div class="text-lg font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2"${_scopeId}>${ssrInterpolate(exp.role[unref(locale)])} `);
              if (exp.icon) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: exp.icon,
                  class: "w-5 h-5 text-gray-400/50"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><p class="text-base text-gray-500 dark:text-gray-400 leading-relaxed font-light"${_scopeId}>${ssrInterpolate(exp.description[unref(locale)])}</p>`);
              if (exp.skills && exp.skills[unref(locale)].length) {
                _push2(`<div class="flex flex-wrap gap-2 pt-2"${_scopeId}><!--[-->`);
                ssrRenderList(exp.skills[unref(locale)], (skill) => {
                  _push2(`<span class="text-[10px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 px-2 py-1 rounded border border-gray-100 dark:border-white/5"${_scopeId}>${ssrInterpolate(skill)}</span>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
            });
            _push2(`<!--]--></div></div></div><div class="lg:col-span-7 space-y-6"${_scopeId}><h2 class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-6 text-center lg:text-left"${_scopeId}>${ssrInterpolate(_ctx.$t("about.the_system"))}</h2><div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-left"${_scopeId}><div class="md:col-span-2 bg-white dark:bg-gray-900/40 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-primary-300 dark:hover:border-primary-500/50 transition-all shadow-sm group"${_scopeId}><div class="flex items-center gap-3 mb-4"${_scopeId}><div class="p-2 bg-primary-50 dark:bg-primary-950/30 rounded-lg text-primary-600 dark:text-primary-400 shadow-sm border border-primary-100 dark:border-primary-900/50 group-hover:scale-110 transition-transform"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-device-phone-mobile",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><h3 class="font-bold text-lg text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("about.mobile_dev"))}</h3></div><div class="flex flex-wrap gap-3"${_scopeId}><div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-flutter",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xs font-bold text-gray-700 dark:text-gray-300"${_scopeId}>Flutter</span></div><div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-dart",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xs font-bold text-gray-700 dark:text-gray-300"${_scopeId}>Dart</span></div><div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-bolt",
              class: "w-5 h-5 text-amber-500"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xs font-bold text-gray-700 dark:text-gray-300"${_scopeId}>GetX</span></div><div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-firebase",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xs font-bold text-gray-700 dark:text-gray-300"${_scopeId}>Firebase</span></div><div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-cube",
              class: "w-5 h-5 text-yellow-600"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xs font-bold text-gray-700 dark:text-gray-300"${_scopeId}>Hive</span></div></div></div><div class="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all shadow-sm group"${_scopeId}><div class="flex items-center gap-3 mb-4"${_scopeId}><div class="p-2 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-100 dark:border-indigo-900/50 group-hover:scale-110 transition-transform"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-server",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><h3 class="font-bold text-lg text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("about.backend"))}</h3></div><div class="flex flex-col gap-3"${_scopeId}><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-nestjs",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>NestJS</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-laravel",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Laravel</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-nodejs-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Node.js</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-spring-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Spring Boot</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-quarkus-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Quarkus</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-fastapi",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>FastAPI</span></div></div></div><div class="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-emerald-300 dark:hover:border-emerald-500/50 transition-all shadow-sm group"${_scopeId}><div class="flex items-center gap-3 mb-4"${_scopeId}><div class="p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg text-emerald-600 dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-emerald-900/50 group-hover:scale-110 transition-transform"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-circle-stack",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><h3 class="font-bold text-lg text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("about.data"))}</h3></div><div class="flex flex-col gap-3"${_scopeId}><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-postgresql",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>PostgreSQL</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-mysql-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>MySQL</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-simple-icons-prisma",
              class: "w-5 h-5 text-gray-900 dark:text-white"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Prisma</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-mongodb-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>MongoDB</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-redis",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Redis</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-simple-icons-apachecassandra",
              class: "w-5 h-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Cassandra</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-elasticsearch",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Elasticsearch</span></div></div></div><div class="md:col-span-2 bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all shadow-sm group"${_scopeId}><div class="flex items-center gap-3 mb-4"${_scopeId}><div class="p-2 bg-blue-50 dark:bg-blue-950/30 rounded-lg text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-900/50 group-hover:scale-110 transition-transform"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-cloud",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><h3 class="font-bold text-lg text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("about.cloud_devops"))}</h3></div><div class="flex flex-wrap gap-3"${_scopeId}><div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-docker-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xs font-bold text-gray-700 dark:text-gray-200"${_scopeId}>Docker</span></div><div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-terraform-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xs font-bold text-gray-700 dark:text-gray-200"${_scopeId}>Terraform</span></div><div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-azure-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xs font-bold text-gray-700 dark:text-gray-200"${_scopeId}>Azure</span></div><div class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-server-stack",
              class: "w-5 h-5 text-purple-600"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xs font-bold text-gray-700 dark:text-gray-200"${_scopeId}>Koyeb</span></div></div></div><div class="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-violet-300 dark:hover:border-violet-500/50 transition-all shadow-sm group"${_scopeId}><div class="flex items-center gap-3 mb-4"${_scopeId}><div class="p-2 bg-violet-50 dark:bg-violet-950/30 rounded-lg text-violet-600 dark:text-violet-400 shadow-sm border border-violet-100 dark:border-violet-900/50 group-hover:scale-110 transition-transform"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-window",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><h3 class="font-bold text-lg text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("about.frontend"))}</h3></div><div class="flex flex-col gap-3"${_scopeId}><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-vue",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Vue.js</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-angular-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Angular</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-svelte-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Svelte</span></div></div></div><div class="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-pink-300 dark:hover:border-pink-500/50 transition-all shadow-sm group"${_scopeId}><div class="flex items-center gap-3 mb-4"${_scopeId}><div class="p-2 bg-pink-50 dark:bg-pink-950/30 rounded-lg text-pink-600 dark:text-pink-400 shadow-sm border border-pink-100 dark:border-pink-900/50 group-hover:scale-110 transition-transform"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-sparkles",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><h3 class="font-bold text-lg text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("about.ai_automation"))}</h3></div><div class="flex flex-col gap-3"${_scopeId}><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-simple-icons-scikitlearn",
              class: "w-5 h-5 text-orange-500"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>scikit-learn</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-simple-icons-pandas",
              class: "w-5 h-5 text-blue-600"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Pandas</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-google-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>Genkit</span></div><div class="flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-dialogflow",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium text-gray-600 dark:text-gray-300"${_scopeId}>DialogFlow</span></div></div></div><div class="md:col-span-2 bg-gray-950 dark:bg-black p-6 rounded-2xl text-white shadow-2xl border border-gray-800 dark:border-white/10 hover:border-primary-500/50 transition-all group"${_scopeId}><div class="flex items-center justify-between mb-4"${_scopeId}><h3 class="font-display font-bold text-xl text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("about.enterprise"))}</h3>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-building-office",
              class: "w-6 h-6 text-white group-hover:scale-110 transition-transform"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="flex gap-4"${_scopeId}><div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/20 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-simple-icons-odoo",
              class: "w-5 h-5 text-white"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-bold text-white"${_scopeId}>Odoo</span></div><div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/20 transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-logos-docker-icon",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-bold text-white"${_scopeId}>Docker</span></div></div></div></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "grid lg:grid-cols-12 gap-16 lg:gap-24" }, [
                createVNode("div", { class: "lg:col-span-5 space-y-12 text-center lg:text-left" }, [
                  !__props.hideTitle ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "space-y-6 flex flex-col items-center lg:items-start"
                  }, [
                    createVNode("h2", { class: "text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white tracking-tight" }, toDisplayString(_ctx.$t("about.title")), 1),
                    createVNode("div", { class: "w-20 h-1 bg-primary-500 rounded-full" })
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "prose prose-lg dark:prose-invert text-gray-600 dark:text-gray-400 font-light leading-relaxed mx-auto lg:mx-0" }, [
                    createVNode("p", { class: "text-xl" }, toDisplayString(_ctx.$t("about.description")), 1),
                    createVNode("p", null, toDisplayString(_ctx.$t("about.from_pixel")), 1)
                  ]),
                  createVNode("div", { class: "space-y-10" }, [
                    createVNode("h2", { class: "text-xs font-bold uppercase tracking-[0.2em] text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-white/5 pb-4 text-left" }, toDisplayString(_ctx.$t("about.experience")), 1),
                    createVNode("div", { class: "md:hidden space-y-4" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(experiences), (exp) => {
                        return openBlock(), createBlock("div", {
                          key: exp.id,
                          class: "flex gap-4 p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5"
                        }, [
                          createVNode("div", { class: "w-12 h-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-primary-600 shadow-sm shrink-0" }, [
                            exp.icon ? (openBlock(), createBlock(_component_UIcon, {
                              key: 0,
                              name: exp.icon,
                              class: "w-6 h-6"
                            }, null, 8, ["name"])) : (openBlock(), createBlock("span", {
                              key: 1,
                              class: "text-lg font-bold"
                            }, toDisplayString(exp.company.charAt(0)), 1))
                          ]),
                          createVNode("div", { class: "space-y-1" }, [
                            createVNode("h3", { class: "font-bold text-gray-900 dark:text-white" }, toDisplayString(exp.company), 1),
                            createVNode("p", { class: "text-xs font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wide" }, toDisplayString(exp.period), 1),
                            createVNode("p", { class: "text-sm text-gray-600 dark:text-gray-400 leading-snug line-clamp-2" }, toDisplayString(exp.role[unref(locale)]), 1)
                          ])
                        ]);
                      }), 128))
                    ]),
                    createVNode("div", { class: "hidden md:block relative pl-10 space-y-16 before:content-[''] before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[1px] before:bg-gray-200 dark:before:bg-white/10 text-left" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(experiences), (exp) => {
                        return openBlock(), createBlock("div", {
                          key: exp.id,
                          class: "relative group"
                        }, [
                          createVNode("div", { class: "absolute -left-[34px] top-1.5 w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-700 group-hover:bg-primary-500 group-hover:scale-125 transition-all duration-300 z-10 shadow-[0_0_0_4px_rgba(255,255,255,1)] dark:shadow-[0_0_0_4px_rgba(3,7,18,1)]" }),
                          createVNode("div", { class: "space-y-3" }, [
                            createVNode("div", { class: "flex flex-wrap items-baseline gap-x-4 gap-y-1" }, [
                              createVNode("h3", { class: "text-xl font-bold text-gray-900 dark:text-white" }, toDisplayString(exp.company), 1),
                              createVNode("span", { class: "text-xs font-bold text-primary-600 dark:text-primary-400 tracking-wider uppercase" }, toDisplayString(exp.period), 1)
                            ]),
                            createVNode("div", { class: "text-lg font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2" }, [
                              createTextVNode(toDisplayString(exp.role[unref(locale)]) + " ", 1),
                              exp.icon ? (openBlock(), createBlock(_component_UIcon, {
                                key: 0,
                                name: exp.icon,
                                class: "w-5 h-5 text-gray-400/50"
                              }, null, 8, ["name"])) : createCommentVNode("", true)
                            ]),
                            createVNode("p", { class: "text-base text-gray-500 dark:text-gray-400 leading-relaxed font-light" }, toDisplayString(exp.description[unref(locale)]), 1),
                            exp.skills && exp.skills[unref(locale)].length ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "flex flex-wrap gap-2 pt-2"
                            }, [
                              (openBlock(true), createBlock(Fragment, null, renderList(exp.skills[unref(locale)], (skill) => {
                                return openBlock(), createBlock("span", {
                                  key: skill,
                                  class: "text-[10px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 px-2 py-1 rounded border border-gray-100 dark:border-white/5"
                                }, toDisplayString(skill), 1);
                              }), 128))
                            ])) : createCommentVNode("", true)
                          ])
                        ]);
                      }), 128))
                    ])
                  ])
                ]),
                createVNode("div", { class: "lg:col-span-7 space-y-6" }, [
                  createVNode("h2", { class: "text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-6 text-center lg:text-left" }, toDisplayString(_ctx.$t("about.the_system")), 1),
                  createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4 text-left" }, [
                    createVNode("div", { class: "md:col-span-2 bg-white dark:bg-gray-900/40 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-primary-300 dark:hover:border-primary-500/50 transition-all shadow-sm group" }, [
                      createVNode("div", { class: "flex items-center gap-3 mb-4" }, [
                        createVNode("div", { class: "p-2 bg-primary-50 dark:bg-primary-950/30 rounded-lg text-primary-600 dark:text-primary-400 shadow-sm border border-primary-100 dark:border-primary-900/50 group-hover:scale-110 transition-transform" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-device-phone-mobile",
                            class: "w-6 h-6"
                          })
                        ]),
                        createVNode("h3", { class: "font-bold text-lg text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("about.mobile_dev")), 1)
                      ]),
                      createVNode("div", { class: "flex flex-wrap gap-3" }, [
                        createVNode("div", { class: "flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-flutter",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, "Flutter")
                        ]),
                        createVNode("div", { class: "flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-dart",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, "Dart")
                        ]),
                        createVNode("div", { class: "flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-bolt",
                            class: "w-5 h-5 text-amber-500"
                          }),
                          createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, "GetX")
                        ]),
                        createVNode("div", { class: "flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-firebase",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, "Firebase")
                        ]),
                        createVNode("div", { class: "flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-cube",
                            class: "w-5 h-5 text-yellow-600"
                          }),
                          createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-300" }, "Hive")
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all shadow-sm group" }, [
                      createVNode("div", { class: "flex items-center gap-3 mb-4" }, [
                        createVNode("div", { class: "p-2 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-100 dark:border-indigo-900/50 group-hover:scale-110 transition-transform" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-server",
                            class: "w-6 h-6"
                          })
                        ]),
                        createVNode("h3", { class: "font-bold text-lg text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("about.backend")), 1)
                      ]),
                      createVNode("div", { class: "flex flex-col gap-3" }, [
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-nestjs",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "NestJS")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-laravel",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Laravel")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-nodejs-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Node.js")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-spring-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Spring Boot")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-quarkus-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Quarkus")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-fastapi",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "FastAPI")
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-emerald-300 dark:hover:border-emerald-500/50 transition-all shadow-sm group" }, [
                      createVNode("div", { class: "flex items-center gap-3 mb-4" }, [
                        createVNode("div", { class: "p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg text-emerald-600 dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-emerald-900/50 group-hover:scale-110 transition-transform" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-circle-stack",
                            class: "w-6 h-6"
                          })
                        ]),
                        createVNode("h3", { class: "font-bold text-lg text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("about.data")), 1)
                      ]),
                      createVNode("div", { class: "flex flex-col gap-3" }, [
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-postgresql",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "PostgreSQL")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-mysql-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "MySQL")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-simple-icons-prisma",
                            class: "w-5 h-5 text-gray-900 dark:text-white"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Prisma")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-mongodb-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "MongoDB")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-redis",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Redis")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-simple-icons-apachecassandra",
                            class: "w-5 h-5 text-blue-500"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Cassandra")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-elasticsearch",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Elasticsearch")
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "md:col-span-2 bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all shadow-sm group" }, [
                      createVNode("div", { class: "flex items-center gap-3 mb-4" }, [
                        createVNode("div", { class: "p-2 bg-blue-50 dark:bg-blue-950/30 rounded-lg text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-900/50 group-hover:scale-110 transition-transform" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-cloud",
                            class: "w-6 h-6"
                          })
                        ]),
                        createVNode("h3", { class: "font-bold text-lg text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("about.cloud_devops")), 1)
                      ]),
                      createVNode("div", { class: "flex flex-wrap gap-3" }, [
                        createVNode("div", { class: "flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-docker-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-200" }, "Docker")
                        ]),
                        createVNode("div", { class: "flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-terraform-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-200" }, "Terraform")
                        ]),
                        createVNode("div", { class: "flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-azure-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-200" }, "Azure")
                        ]),
                        createVNode("div", { class: "flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5 shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-server-stack",
                            class: "w-5 h-5 text-purple-600"
                          }),
                          createVNode("span", { class: "text-xs font-bold text-gray-700 dark:text-gray-200" }, "Koyeb")
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-violet-300 dark:hover:border-violet-500/50 transition-all shadow-sm group" }, [
                      createVNode("div", { class: "flex items-center gap-3 mb-4" }, [
                        createVNode("div", { class: "p-2 bg-violet-50 dark:bg-violet-950/30 rounded-lg text-violet-600 dark:text-violet-400 shadow-sm border border-violet-100 dark:border-violet-900/50 group-hover:scale-110 transition-transform" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-window",
                            class: "w-6 h-6"
                          })
                        ]),
                        createVNode("h3", { class: "font-bold text-lg text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("about.frontend")), 1)
                      ]),
                      createVNode("div", { class: "flex flex-col gap-3" }, [
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-vue",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Vue.js")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-angular-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Angular")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-svelte-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Svelte")
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-pink-300 dark:hover:border-pink-500/50 transition-all shadow-sm group" }, [
                      createVNode("div", { class: "flex items-center gap-3 mb-4" }, [
                        createVNode("div", { class: "p-2 bg-pink-50 dark:bg-pink-950/30 rounded-lg text-pink-600 dark:text-pink-400 shadow-sm border border-pink-100 dark:border-pink-900/50 group-hover:scale-110 transition-transform" }, [
                          createVNode(_component_UIcon, {
                            name: "i-heroicons-sparkles",
                            class: "w-6 h-6"
                          })
                        ]),
                        createVNode("h3", { class: "font-bold text-lg text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("about.ai_automation")), 1)
                      ]),
                      createVNode("div", { class: "flex flex-col gap-3" }, [
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-simple-icons-scikitlearn",
                            class: "w-5 h-5 text-orange-500"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "scikit-learn")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-simple-icons-pandas",
                            class: "w-5 h-5 text-blue-600"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Pandas")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-google-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "Genkit")
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 p-1 rounded hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-dialogflow",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, "DialogFlow")
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "md:col-span-2 bg-gray-950 dark:bg-black p-6 rounded-2xl text-white shadow-2xl border border-gray-800 dark:border-white/10 hover:border-primary-500/50 transition-all group" }, [
                      createVNode("div", { class: "flex items-center justify-between mb-4" }, [
                        createVNode("h3", { class: "font-display font-bold text-xl text-white" }, toDisplayString(_ctx.$t("about.enterprise")), 1),
                        createVNode(_component_UIcon, {
                          name: "i-heroicons-building-office",
                          class: "w-6 h-6 text-white group-hover:scale-110 transition-transform"
                        })
                      ]),
                      createVNode("div", { class: "flex gap-4" }, [
                        createVNode("div", { class: "flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/20 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-simple-icons-odoo",
                            class: "w-5 h-5 text-white"
                          }),
                          createVNode("span", { class: "text-sm font-bold text-white" }, "Odoo")
                        ]),
                        createVNode("div", { class: "flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/20 transition-colors" }, [
                          createVNode(_component_UIcon, {
                            name: "i-logos-docker-icon",
                            class: "w-5 h-5"
                          }),
                          createVNode("span", { class: "text-sm font-bold text-white" }, "Docker")
                        ])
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
      _push(`</section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AboutSection.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main, { __name: "AboutSection" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=AboutSection-DWsERoOS.mjs.map
