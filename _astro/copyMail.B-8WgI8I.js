import{r as c}from"./index.WFquGv8Z.js";var l={exports:{}},a={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p;function v(){if(p)return a;p=1;var t=Symbol.for("react.transitional.element"),i=Symbol.for("react.fragment");function o(n,r,e){var s=null;if(e!==void 0&&(s=""+e),r.key!==void 0&&(s=""+r.key),"key"in r){e={};for(var u in r)u!=="key"&&(e[u]=r[u])}else e=r;return r=e.ref,{$$typeof:t,type:n,key:s,ref:r!==void 0?r:null,props:e}}return a.Fragment=i,a.jsx=o,a.jsxs=o,a}var x;function f(){return x||(x=1,l.exports=v()),l.exports}var d=f();function R({email:t="TM4715@nyu.edu"}){const[i,o]=c.useState(!1),n=async()=>{try{await navigator.clipboard.writeText(t),o(!0),setTimeout(()=>o(!1),1800)}catch(r){console.error("clipboard write failed:",r)}};return d.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[d.jsx("a",{href:`mailto:${t}`,className:"text-[17px] font-medium text-[var(--pale)] underline decoration-[var(--ring)] underline-offset-4 transition-colors hover:decoration-[var(--pale)]",children:t}),d.jsx("button",{onClick:n,"aria-label":`Copy ${t} to the clipboard`,className:"cursor-pointer rounded-full border border-[var(--ring)] px-3 py-1 text-[12.5px] font-semibold text-[var(--dim)] transition-colors hover:border-[var(--pale)] hover:text-[var(--pale)]",children:i?"Copied":"Copy"})]})}export{R as default};
