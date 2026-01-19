import { _ as _sfc_main$1 } from './Container-smTMnUa3.mjs';
import { b as _sfc_main$8, g as useState } from './server.mjs';
import { defineComponent, ref, reactive, mergeProps, withCtx, unref, createVNode, toDisplayString, withModifiers, withDirectives, vModelText, inject, nextTick, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';

const toastMaxInjectionKey = /* @__PURE__ */ Symbol("nuxt-ui.toast-max");
function useToast() {
  const toasts = useState("toasts", () => []);
  const max = inject(toastMaxInjectionKey, void 0);
  const running = ref(false);
  const queue = [];
  const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  async function processQueue() {
    if (running.value || queue.length === 0) {
      return;
    }
    running.value = true;
    while (queue.length > 0) {
      const toast = queue.shift();
      await nextTick();
      toasts.value = [...toasts.value, toast].slice(-(max?.value ?? 5));
    }
    running.value = false;
  }
  function add(toast) {
    const body = {
      id: generateId(),
      open: true,
      ...toast
    };
    queue.push(body);
    processQueue();
    return body;
  }
  function update(id, toast) {
    const index = toasts.value.findIndex((t) => t.id === id);
    if (index !== -1) {
      toasts.value[index] = {
        ...toasts.value[index],
        ...toast
      };
    }
  }
  function remove(id) {
    const index = toasts.value.findIndex((t) => t.id === id);
    if (index !== -1) {
      toasts.value[index] = {
        ...toasts.value[index],
        open: false
      };
    }
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== id);
    }, 200);
  }
  function clear() {
    toasts.value = [];
  }
  return {
    toasts,
    add,
    update,
    remove,
    clear
  };
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ContactSection",
  __ssrInlineRender: true,
  props: {
    hideTitle: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const loading = ref(false);
    const toast = useToast();
    const form = reactive({ name: "", email: "", message: "" });
    const onSubmit = async () => {
      if (!form.name || !form.email || !form.message) return;
      loading.value = true;
      await new Promise((r) => setTimeout(r, 1e3));
      toast.add({ title: "Success", description: "Message sent successfully" });
      loading.value = false;
      form.name = "";
      form.email = "";
      form.message = "";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UContainer = _sfc_main$1;
      const _component_UIcon = _sfc_main$8;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "py-24 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-white/5" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_UContainer, { class: "max-w-5xl" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center"${_scopeId}><div class="space-y-10 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"${_scopeId}><div class="space-y-6"${_scopeId}><h2 class="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white leading-tight"${_scopeId}>${ssrInterpolate(_ctx.$t("contact.title"))}</h2><p class="text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-light"${_scopeId}>${ssrInterpolate(_ctx.$t("contact.description"))}</p></div><div class="space-y-4 w-full md:w-auto"${_scopeId}><a href="mailto:dhouleymatou150@gmail.com" class="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors group"${_scopeId}><div class="w-12 h-12 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center text-gray-900 dark:text-white shadow-sm group-hover:text-primary-600"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-heroicons-envelope",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><span class="text-base font-semibold text-gray-900 dark:text-white"${_scopeId}>dhouleymatou150@gmail.com</span></a><a href="https://wa.me/221782775579" target="_blank" class="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:bg-green-50 dark:hover:bg-green-900/10 transition-colors group"${_scopeId}><div class="w-12 h-12 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center text-gray-900 dark:text-white shadow-sm group-hover:text-green-600"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "i-simple-icons-whatsapp",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><span class="text-base font-semibold text-gray-900 dark:text-white"${_scopeId}>+221 78 277 55 79</span></a></div></div><div class="bg-gray-50 dark:bg-black p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-2xl dark:shadow-none order-1 lg:order-2 w-full"${_scopeId}><form class="space-y-6"${_scopeId}><div class="space-y-2"${_scopeId}><label class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 ml-1"${_scopeId}>${ssrInterpolate(_ctx.$t("contact.form.name"))}</label><input${ssrRenderAttr("value", unref(form).name)} type="text" class="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"${ssrRenderAttr("placeholder", _ctx.$t("contact.form.placeholder_name"))}${_scopeId}></div><div class="space-y-2"${_scopeId}><label class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 ml-1"${_scopeId}>${ssrInterpolate(_ctx.$t("contact.form.email"))}</label><input${ssrRenderAttr("value", unref(form).email)} type="email" class="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="email@example.com"${_scopeId}></div><div class="space-y-2"${_scopeId}><label class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 ml-1"${_scopeId}>${ssrInterpolate(_ctx.$t("contact.form.message"))}</label><textarea rows="4" class="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"${ssrRenderAttr("placeholder", _ctx.$t("contact.form.placeholder_message"))}${_scopeId}>${ssrInterpolate(unref(form).message)}</textarea></div><button type="submit" class="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold py-5 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all hover:scale-[1.02] shadow-xl shadow-gray-900/20 dark:shadow-white/5"${_scopeId}>${ssrInterpolate(unref(loading) ? "..." : _ctx.$t("contact.form.send"))}</button></form></div></div>`);
          } else {
            return [
              createVNode("div", { class: "grid lg:grid-cols-2 gap-12 lg:gap-24 items-center" }, [
                createVNode("div", { class: "space-y-10 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1" }, [
                  createVNode("div", { class: "space-y-6" }, [
                    createVNode("h2", { class: "font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white leading-tight" }, toDisplayString(_ctx.$t("contact.title")), 1),
                    createVNode("p", { class: "text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-light" }, toDisplayString(_ctx.$t("contact.description")), 1)
                  ]),
                  createVNode("div", { class: "space-y-4 w-full md:w-auto" }, [
                    createVNode("a", {
                      href: "mailto:dhouleymatou150@gmail.com",
                      class: "flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors group"
                    }, [
                      createVNode("div", { class: "w-12 h-12 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center text-gray-900 dark:text-white shadow-sm group-hover:text-primary-600" }, [
                        createVNode(_component_UIcon, {
                          name: "i-heroicons-envelope",
                          class: "w-6 h-6"
                        })
                      ]),
                      createVNode("span", { class: "text-base font-semibold text-gray-900 dark:text-white" }, "dhouleymatou150@gmail.com")
                    ]),
                    createVNode("a", {
                      href: "https://wa.me/221782775579",
                      target: "_blank",
                      class: "flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:bg-green-50 dark:hover:bg-green-900/10 transition-colors group"
                    }, [
                      createVNode("div", { class: "w-12 h-12 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center text-gray-900 dark:text-white shadow-sm group-hover:text-green-600" }, [
                        createVNode(_component_UIcon, {
                          name: "i-simple-icons-whatsapp",
                          class: "w-6 h-6"
                        })
                      ]),
                      createVNode("span", { class: "text-base font-semibold text-gray-900 dark:text-white" }, "+221 78 277 55 79")
                    ])
                  ])
                ]),
                createVNode("div", { class: "bg-gray-50 dark:bg-black p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-2xl dark:shadow-none order-1 lg:order-2 w-full" }, [
                  createVNode("form", {
                    class: "space-y-6",
                    onSubmit: withModifiers(onSubmit, ["prevent"])
                  }, [
                    createVNode("div", { class: "space-y-2" }, [
                      createVNode("label", { class: "text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 ml-1" }, toDisplayString(_ctx.$t("contact.form.name")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).name = $event,
                        type: "text",
                        class: "w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all",
                        placeholder: _ctx.$t("contact.form.placeholder_name")
                      }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                        [vModelText, unref(form).name]
                      ])
                    ]),
                    createVNode("div", { class: "space-y-2" }, [
                      createVNode("label", { class: "text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 ml-1" }, toDisplayString(_ctx.$t("contact.form.email")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).email = $event,
                        type: "email",
                        class: "w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all",
                        placeholder: "email@example.com"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).email]
                      ])
                    ]),
                    createVNode("div", { class: "space-y-2" }, [
                      createVNode("label", { class: "text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 ml-1" }, toDisplayString(_ctx.$t("contact.form.message")), 1),
                      withDirectives(createVNode("textarea", {
                        "onUpdate:modelValue": ($event) => unref(form).message = $event,
                        rows: "4",
                        class: "w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none",
                        placeholder: _ctx.$t("contact.form.placeholder_message")
                      }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                        [vModelText, unref(form).message]
                      ])
                    ]),
                    createVNode("button", {
                      type: "submit",
                      class: "w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold py-5 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all hover:scale-[1.02] shadow-xl shadow-gray-900/20 dark:shadow-white/5"
                    }, toDisplayString(unref(loading) ? "..." : _ctx.$t("contact.form.send")), 1)
                  ], 32)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ContactSection.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_1 = Object.assign(_sfc_main, { __name: "ContactSection" });

export { __nuxt_component_1 as _ };
//# sourceMappingURL=ContactSection-mYg6phot.mjs.map
