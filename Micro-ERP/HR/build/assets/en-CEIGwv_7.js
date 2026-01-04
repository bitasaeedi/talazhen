import { g as getDefaultExportFromCjs } from './_commonjsHelpers-D5KtpA0t.js';

function _mergeNamespaces(n, m) {
	for (var i = 0; i < m.length; i++) {
		const e = m[i];
		if (typeof e !== 'string' && !Array.isArray(e)) { for (const k in e) {
			if (k !== 'default' && !(k in n)) {
				const d = Object.getOwnPropertyDescriptor(e, k);
				if (d) {
					Object.defineProperty(n, k, d.get ? d : {
						enumerable: true,
						get: () => e[k]
					});
				}
			}
		} }
	}
	return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: 'Module' }));
}

var en$3 = {exports: {}};

var en$2 = en$3.exports;

var hasRequiredEn;

function requireEn () {
	if (hasRequiredEn) return en$3.exports;
	hasRequiredEn = 1;
	(function (module, exports) {
		!function(e,n){module.exports=n();}(en$2,(function(){return {name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(e){var n=["th","st","nd","rd"],t=e%100;return "["+e+(n[(t-20)%10]||n[t]||n[0])+"]"}}})); 
	} (en$3));
	return en$3.exports;
}

var enExports = requireEn();
const en = /*@__PURE__*/getDefaultExportFromCjs(enExports);

const en$1 = /*#__PURE__*/_mergeNamespaces({
	__proto__: null,
	default: en
}, [enExports]);

export { en$1 as e };
