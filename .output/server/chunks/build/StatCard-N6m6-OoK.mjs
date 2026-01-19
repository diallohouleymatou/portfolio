import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "StatCard",
  __ssrInlineRender: true,
  props: {
    label: {},
    value: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm" }, _attrs))}><div class="text-3xl font-black text-primary-600 mb-2 tracking-tighter">${ssrInterpolate(__props.value)}</div><div class="text-sm font-bold text-gray-500 uppercase tracking-widest">${ssrInterpolate(__props.label)}</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/content/StatCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const StatCard = Object.assign(_sfc_main, { __name: "StatCard" });

export { StatCard as default };
//# sourceMappingURL=StatCard-N6m6-OoK.mjs.map
