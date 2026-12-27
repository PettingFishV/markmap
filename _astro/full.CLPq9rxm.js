import{C as e,Ft as p,It as x,K,M,O,P,_,dt as m,et as y,it as k,pt as d,yt as f}from"./create-subscriber.CxpbjFtP.js";import{t}from"./toast.BH8FXMX4.js";import{E,N,P as g,_ as v,a,b,l,n,r}from"./client.U1PbJqSF.js";import{n as C,r as w}from"./common.Dpt277aL.js";import{a as T,c,n as D,s,u}from"./sample.BYisz-NQ.js";var A=g(`<meta name="color-scheme"/>`),j=g(`<a class="corner-link" target="_blank" rel="noopener"><img src="/favicon.png" width="16" height="16" alt=""/> Open in markmap</a>`),i=g(`<main class="full"><!> <!></main> <!>`,1);function h(g,h){x(h,!0);let o=()=>r(C,`$isDarkMode`,F),[F,I]=n(),L=P(void 0),R=P(d({toolbar:[...s]})),z=P(!1),B=P(!0),V=P(`/full`),H=K(()=>e(z)?{label:`Open in markmap`,image:`/favicon.png`,onClick(){window.open(e(V),`_blank`,`noopener`)}}:{label:`markmap`,image:`/favicon.png`,onClick(){location.assign(`/`)}}),U=K(()=>o()?`Use light mode`:`Use dark mode`);async function W(){w(),await O(),e(L)?.getElement()?.shadowRoot?.querySelector(`button[aria-label="${e(U)}"]`)?.focus()}let G=K(()=>[{label:`Edit this map`,icon:`M3 13l1-3 7-7 2 2-7 7z`,onClick(){location.assign(`/editor`+window.location.hash)}},{label:e(U),icon:o()?`M10.7 8a2.7 2.7 0 1 1-5.4 0a2.7 2.7 0 0 1 5.4 0zM8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1`:`M13.5 10A6 6 0 0 1 6 2.5a6 6 0 1 0 7.5 7.5z`,onClick:W}]);E(()=>{let p=new URLSearchParams(window.location.search);M(R,c(p),!0),M(z,window.self!==window.top),M(B,!e(z)&&!p.has(`tools`),!0),e(R).theme&&C.set(e(R).theme===`dark`);let{dispose:x}=T(({text:p,fold:x,focus:K})=>{M(V,window.location.origin+`/full`+window.location.hash),e(L)?.show(p??`---
markmap:
  layout: two-sided
  wrapWidth: 240
---

# markmap

## Write Markdown

- Headings and lists become **branches**
- \`code\`, ~~strikes~~, ==highlights== and [links](https://markmap.js.org)
- [x] Task lists
- [ ] Images <img src="/favicon.png" width="20" height="20" alt="Logo">
- Math like $e^{i\\pi} + 1 = 0$

## Keep the details

- Other text becomes a note

  Click the dot beside this label. Paragraphs, tables and code stay out of the map until you need them.

  | Block | Shown in    |
  | ----- | ----------- |
  | Table | the popover |

  \`\`\`js
  const { root } = parse(markdown);
  Markmap.create(svg, root);
  \`\`\`

## Shape it

- Layouts
  - Tree
  - Two-sided
  - Org chart
- Themes
  - Classic
  - Cards
  - Minimal
- Set them in the frontmatter, or with the controls above

## Explore <!-- markmap: fold -->

- Click a circle to fold a branch
- Ctrl or Cmd + click to fold or unfold everything below it
- Double-click a node to jump to its Markdown
- Move the cursor to find it on the map

## Share

- Links carry the whole document
- Export as SVG, PNG or HTML
`,{fold:x,focus:K})});return x});var S=i();v(`m29lsx`,e=>{var p=A();_(()=>l(p,`content`,o()?`dark`:`light`)),N(e,p)});var q=k(S),J=y(q);{let p=K(()=>e(R).toolbar!==!1),x=K(()=>e(R).toolbar?[e(H),...e(R).toolbar]:[]),O=K(()=>e(B)?e(G):[]);a(D(J,{get toolbar(){return e(p)},get items(){return e(x)},get tools(){return e(O)},onReady:function(e){e.addEventListener(`fold`,e=>{let{detail:p}=e,x=new URLSearchParams(window.location.hash.replace(/^#\??/,``)),K=[...[`m`,`d`].filter(e=>x.has(e)).map(e=>`${e}=${x.get(e)}`),u({fold:[...p]})].filter(Boolean).join(`&`),{pathname:M,search:O}=window.location;history.replaceState(history.state,``,K?`#${K}`:M+O)})}}),e=>M(L,e,!0),()=>e(L))}var Y=m(J,2),X=p=>{var x=j();_(()=>l(x,`href`,e(V))),N(p,x)};b(Y,p=>{e(R).toolbar===!1&&p(X)}),f(q);var Z=m(q,2);t(Z,{}),N(g,S),p(),I()}export{h as default};