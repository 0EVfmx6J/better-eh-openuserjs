// ==UserScript==
// @name Better EH
// @name:zh-CN Better EH 画廊浏览器
// @namespace better-eh
// @version 2.1.0
// @license MIT
// @homepageURL https://github.com/0EVfmx6J/better-eh
// @description A gallery browser for E-Hentai, ExHentai and nHentai on desktop and iOS
// @description:zh-CN 适用于桌面 Tampermonkey 和 iOS Userscripts 的 E-Hentai、ExHentai 和 nHentai 画廊浏览器。
// @match *://e-hentai.org/*
// @match *://exhentai.org/*
// @match *://upld.e-hentai.org/*
// @match *://nhentai.net/*
// @run-at document-end
// @noframes
// @grant GM.getValue
// @grant GM.setValue
// @grant GM.xmlHttpRequest
// @connect e-hentai.org
// @connect exhentai.org
// @connect ehgt.org
// @connect hath.network
// @connect nhentai.net
// @connect github.com
// @connect release-assets.githubusercontent.com
// ==/UserScript==

/*
 * Better EH 将以下依赖和授权说明一起放进单文件用户脚本。
 *
 * EH 标签翻译来自 EhTagTranslation Database 贡献者，版本为 v7.30120.1。
 * https://github.com/EhTagTranslation/Database — CC BY-NC-SA 3.0 CN
 * https://creativecommons.org/licenses/by-nc-sa/3.0/cn/
 * EH 标签频次由 mokurin000/e-hentai-tag-count 提供，使用时直接读取 GitHub Releases。
 * https://github.com/mokurin000/e-hentai-tag-count
 * nHentai 标签翻译来自 lgou2w / L2 Studio，使用 @l2studio/nhentai-tags 0.3.5。
 * https://github.com/l2studio/nhentai-tags — 软件包采用 Apache-2.0，翻译数据采用 CC BY-SA 3.0。
 * https://creativecommons.org/licenses/by-sa/3.0/ — 中文标签按需加载。
 *
 * @hpke/common includes code based on noble-curves (https://github.com/paulmillr/noble-curves).
 * Original files:
 * https://github.com/paulmillr/noble-curves/blob/b9d49d2b41d550571a0c5be443ecb62109fa3373/src/utils.ts
 * https://github.com/paulmillr/noble-curves/blob/b9d49d2b41d550571a0c5be443ecb62109fa3373/src/abstract/modular.ts
 * https://github.com/paulmillr/noble-curves/blob/b9d49d2b41d550571a0c5be443ecb62109fa3373/src/abstract/curve.ts
 * https://github.com/paulmillr/noble-curves/blob/b9d49d2b41d550571a0c5be443ecb62109fa3373/src/abstract/montgomery.ts
 * https://github.com/paulmillr/noble-curves/blob/b9d49d2b41d550571a0c5be443ecb62109fa3373/src/ed25519.ts
 * X25519/X448 timing hardening:
 * https://github.com/paulmillr/noble-curves/commit/c9a8031720412fad1006b4683dbffdf33d2cedf5
 *
 * @hpke/common@1.13.0 (MIT) — https://github.com/dajiaji/hpke-js
 * MIT License
 *
 * Copyright (c) 2024 Ajitomi Daisuke
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * @hpke/core@1.10.1 (MIT) — https://github.com/dajiaji/hpke-js
 * MIT License
 *
 * Copyright (c) 2023 Ajitomi Daisuke
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * @hpke/dhkem-x25519@1.8.1 (MIT) — https://github.com/dajiaji/hpke-js
 * MIT License
 *
 * Copyright (c) 2023 Ajitomi Daisuke
 * Copyright (c) 2022 Paul Miller (https://paulmillr.com)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * @lucide/vue@1.75.0 (ISC) — https://github.com/lucide-icons/lucide
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * @tanstack/virtual-core@3.19.11 (MIT) — https://github.com/TanStack/virtual
 * @tanstack/vue-virtual@3.13.52 (MIT) — https://github.com/TanStack/virtual
 * MIT License
 *
 * Copyright (c) 2021-present Tanner Linsley
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * @vue/reactivity@3.5.45 (MIT) — https://github.com/vuejs/core
 * @vue/runtime-core@3.5.45 (MIT) — https://github.com/vuejs/core
 * @vue/runtime-dom@3.5.45 (MIT) — https://github.com/vuejs/core
 * @vue/shared@3.5.45 (MIT) — https://github.com/vuejs/core
 * The MIT License (MIT)
 *
 * Copyright (c) 2018-present, Yuxi (Evan) You
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 *
 * @vueuse/core@15.0.0 (MIT) — https://github.com/vueuse/vueuse
 * @vueuse/shared@15.0.0 (MIT) — https://github.com/vueuse/vueuse
 * MIT License
 *
 * Copyright (c) 2019-PRESENT Anthony Fu<https://github.com/antfu>
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * es-toolkit@1.53.2 (MIT) — https://github.com/toss/es-toolkit
 * MIT License
 *
 * Copyright (c) 2024 Viva Republica, Inc.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * es-toolkit@1.53.2 (MIT) — https://github.com/toss/es-toolkit
 * es-toolkit
 *
 * Parts of the test suite and compatibility layer in es-toolkit/compat are
 * derived from Lodash (https://github.com/lodash/lodash).
 *
 * Lodash copyright notice and MIT permission notice:
 *
 * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
 *
 * Based on Underscore.js, copyright Jeremy Ashkenas,
 * DocumentCloud and Investigative Reporters & Editors <http://underscorejs.org/>
 *
 * This software consists of voluntary contributions made by many
 * individuals. For exact contribution history, see the revision history
 * available at https://github.com/lodash/lodash
 *
 * The following license applies to all parts of this software except as
 * documented below:
 *
 * ====
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 *
 * fflate@0.8.3 (MIT) — https://github.com/101arrowz/fflate
 * MIT License
 *
 * Copyright (c) 2026 Arjun Barrett
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * idb@8.0.4 (ISC) — git://github.com/jakearchibald/idb
 * ISC License (ISC)
 * Copyright (c) 2016, Jake Archibald <jaffathecake@gmail.com>
 *
 * Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * pinia@4.1.0 (MIT) — https://github.com/vuejs/pinia
 * vue-router@5.6.1 (MIT) — https://github.com/vuejs/router
 * The MIT License (MIT)
 *
 * Copyright (c) 2019-present Eduardo San Martin Morote
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * tailwindcss@4.3.5 (MIT) — https://github.com/tailwindlabs/tailwindcss
 * MIT License
 *
 * Copyright (c) Tailwind Labs, Inc.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * @license @lucide/vue v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 *
 * @vue/reactivity v3.5.45
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 *
 * @vue/runtime-core v3.5.45
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 *
 * @vue/runtime-dom v3.5.45
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 *
 * @vue/shared v3.5.45
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 *
 * noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com)
 *
 * pinia v4.1.0
 * (c) 2026 Eduardo San Martin Morote
 * @license MIT
 *
 * tailwindcss v4.3.5 | MIT License | https://tailwindcss.com
 *
 * vue-router v5.6.1
 * (c) 2026 Eduardo San Martin Morote
 * @license MIT
 */

(function () {
"use strict";
var BetterEhVendor=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=Object.create,n=Object.defineProperty,r=Object.getOwnPropertyDescriptor,i=Object.getOwnPropertyNames,a=Object.getPrototypeOf,o=Object.prototype.hasOwnProperty,s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),c=(e,t,a,s)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var c=i(t),l=0,u=c.length,d;l<u;l++)d=c[l],!o.call(e,d)&&d!==a&&n(e,d,{get:(e=>t[e]).bind(null,d),enumerable:!(s=r(t,d))||s.enumerable});return e},l=(e,r,i)=>(i=e==null?{}:t(a(e)),c(r||!e||!e.__esModule||!o.call(e,`default`)?n(i,`default`,{value:e,enumerable:!0}):i,e)),u=/* @__PURE__ */ (e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")}),d=Uint8Array,f=Uint16Array,p=Int32Array,m=new d([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),h=new d([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),g=new d([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_=function(e,t){for(var n=new f(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new p(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},v=_(m,2),y=v.b,b=v.r;y[28]=258,b[258]=28;var x=_(h,0),S=x.b;x.r;for(var C=new f(32768),w=0;w<32768;++w){var T=(w&43690)>>1|(w&21845)<<1;T=(T&52428)>>2|(T&13107)<<2,T=(T&61680)>>4|(T&3855)<<4,C[w]=((T&65280)>>8|(T&255)<<8)>>1}for(var E=(function(e,t,n){for(var r=e.length,i=0,a=new f(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new f(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new f(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,p=d|(1<<u)-1;d<=p;++d)s[C[d]>>c]=l}else for(s=new f(r),i=0;i<r;++i)e[i]&&(s[i]=C[o[e[i]-1]++]>>15-e[i]);return s}),D=new d(288),w=0;w<144;++w)D[w]=8;for(var w=144;w<256;++w)D[w]=9;for(var w=256;w<280;++w)D[w]=7;for(var w=280;w<288;++w)D[w]=8;for(var ee=new d(32),w=0;w<32;++w)ee[w]=5;var te=/*#__PURE__*/ E(D,9,1),ne=/*#__PURE__*/ E(ee,5,1),O=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},re=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},ie=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},ae=function(e){return(e+7)/8|0},oe=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new d(e.subarray(t,n))},se=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],ce=function(e,t,n){var r=Error(t||se[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,ce),!n)throw r;return r},le=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new d(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new d(i*3));var l=function(e){var t=n.length;if(e>t){var r=new d(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,f=t.p||0,p=t.b||0,_=t.l,v=t.d,b=t.m,x=t.n,C=i*8;do{if(!_){u=re(e,f,1);var w=re(e,f+1,3);if(f+=3,!w){var T=ae(f)+4,D=e[T-4]|e[T-3]<<8,ee=T+D;if(ee>i){c&&ce(0);break}s&&l(p+D),n.set(e.subarray(T,ee),p),t.b=p+=D,t.p=f=ee*8,t.f=u;continue}if(w==1)_=te,v=ne,b=9,x=5;else if(w==2){var se=re(e,f,31)+257,le=re(e,f+10,15)+4,ue=se+re(e,f+5,31)+1;f+=14;for(var de=new d(ue),fe=new d(19),k=0;k<le;++k)fe[g[k]]=re(e,f+k*3,7);f+=le*3;for(var pe=O(fe),me=(1<<pe)-1,he=E(fe,pe,1),k=0;k<ue;){var ge=he[re(e,f,me)];f+=ge&15;var T=ge>>4;if(T<16)de[k++]=T;else{var _e=0,ve=0;for(T==16?(ve=3+re(e,f,3),f+=2,_e=de[k-1]):T==17?(ve=3+re(e,f,7),f+=3):T==18&&(ve=11+re(e,f,127),f+=7);ve--;)de[k++]=_e}}var ye=de.subarray(0,se),be=de.subarray(se);b=O(ye),x=O(be),_=E(ye,b,1),v=E(be,x,1)}else ce(1);if(f>C){c&&ce(0);break}}s&&l(p+131072);for(var xe=(1<<b)-1,Se=(1<<x)-1,Ce=f;;Ce=f){var _e=_[ie(e,f)&xe],we=_e>>4;if(f+=_e&15,f>C){c&&ce(0);break}if(_e||ce(2),we<256)n[p++]=we;else if(we==256){Ce=f,_=null;break}else{var Te=we-254;if(we>264){var k=we-257,Ee=m[k];Te=re(e,f,(1<<Ee)-1)+y[k],f+=Ee}var De=v[ie(e,f)&Se],Oe=De>>4;De||ce(3),f+=De&15;var be=S[Oe];if(Oe>3){var Ee=h[Oe];be+=ie(e,f)&(1<<Ee)-1,f+=Ee}if(f>C){c&&ce(0);break}s&&l(p+131072);var ke=p+Te;if(p<be){var Ae=a-be,je=Math.min(be,ke);for(Ae+p<0&&ce(3);p<je;++p)n[p]=r[Ae+p]}for(;p<ke;++p)n[p]=n[p-be]}}t.l=_,t.p=Ce,t.b=p,t.f=u,_&&(u=1,t.m=b,t.d=v,t.n=x)}while(!u);return p!=n.length&&o?oe(n,0,p):n.subarray(0,p)},ue=/*#__PURE__*/ new d(0),de=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&ce(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},fe=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};function k(e,t){var n=de(e);return n+8>e.length&&ce(6,`invalid gzip data`),le(e.subarray(n,-8),{i:2},t&&t.out||new d(fe(e)),t&&t.dictionary)}var pe=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{pe.decode(ue,{stream:!0})}catch{}function me(e,t){let n=/* @__PURE__ */ new Map;for(let r=0;r<e.length;r++){let i=e[r],a=t(i,r,e);n.has(a)||n.set(a,i)}return Array.from(n.values())}var he=typeof globalThis==`object`&&globalThis||typeof window==`object`&&window||typeof self==`object`&&self||typeof global==`object`&&global||(function(){return this})(),ge=he.DOMException===void 0?Error:he.DOMException,_e=class extends ge{constructor(e=`The operation was aborted`){super(e)}};function ve(e,{signal:t}={}){return new Promise((n,r)=>{let i=()=>{r(new _e)},a=()=>{clearTimeout(o),i()};if(t?.aborted)return i();let o=setTimeout(()=>{t?.removeEventListener(`abort`,a),n()},e);t?.addEventListener(`abort`,a,{once:!0})})}var ye=(e,t)=>t.some(t=>e instanceof t),be,xe;function Se(){return be||=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction]}function Ce(){return xe||=[`advance`,`continue`,`continuePrimaryKey`].map(e=>IDBCursor.prototype[e])}var we=/* @__PURE__ */ new WeakMap,Te=/* @__PURE__ */ new WeakMap,Ee=/* @__PURE__ */ new WeakMap;function De(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(Ne(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return Ee.set(t,e),t}function Oe(e){if(we.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});we.set(e,t)}var ke={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return we.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Ne(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function Ae(e){ke=e(ke)}function je(e){return Ce().includes(e)?function(...t){return e.apply(Pe(this),t),Ne(this.request)}:function(...t){return Ne(e.apply(Pe(this),t))}}function Me(e){return typeof e==`function`?je(e):(e instanceof IDBTransaction&&Oe(e),ye(e,Se())?new Proxy(e,ke):e)}function Ne(e){if(e instanceof IDBRequest)return De(e);if(Te.has(e))return Te.get(e);let t=Me(e);return Object.is(t,e)||(Te.set(e,t),Ee.set(t,e)),t}var Pe=e=>Ee.get(e);function Fe(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=Ne(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(Ne(o.result),e.oldVersion,e.newVersion,Ne(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var Ie=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],Le=[`put`,`add`,`delete`,`clear`],Re={};function ze(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(Re[t])return Re[t];let n=t.replace(/FromIndex$/,``),r=t!==n,i=Le.includes(n);return!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Ie.includes(n))?void 0:Re[t]=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]}}Ae(e=>({...e,get:(t,n,r)=>ze(t,n)||e.get(t,n,r),has:(t,n)=>!!ze(t,n)||e.has(t,n)}));var Be=[`advance`,`continue`,`continuePrimaryKey`],Ve={},He=/* @__PURE__ */ new WeakMap,Ue=/* @__PURE__ */ new WeakMap,We={get(e,t){if(!Be.includes(t))return e[t];let n=Ve[t];return n||=Ve[t]=function(...e){He.set(this,Ue.get(this)[t](...e))},n}};async function*Ge(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,We);for(Ue.set(n,t),Ee.set(n,Pe(t));t;)yield n,t=await(He.get(n)||t.continue()),He.delete(n)}function Ke(e,t){return t===Symbol.asyncIterator&&ye(e,[IDBIndex,IDBObjectStore,IDBCursor])||t===`iterate`&&ye(e,[IDBIndex,IDBObjectStore])}Ae(e=>({...e,get(t,n,r){return Ke(t,n)?Ge:e.get(t,n,r)},has(t,n){return Ke(t,n)||e.has(t,n)}}));var qe=class extends Error{constructor(e){let t;t=e instanceof Error?e.message:typeof e==`string`?e:``,super(t),this.name=this.constructor.name}},Je=class extends qe{},Ye=class extends qe{},Xe=class extends qe{},Ze=class extends qe{},Qe=class extends qe{},$e=class extends qe{},et=class extends qe{},tt=class extends qe{},nt=class extends qe{},rt=class extends qe{},it=class extends qe{},at=ot(globalThis,{});function ot(e,t){return new Proxy(e,{get(n,r,i){return r in t?t[r]:e[r]},set(n,r,i){return r in t&&delete t[r],e[r]=i,!0},deleteProperty(n,r){let i=!1;return r in t&&(delete t[r],i=!0),r in e&&(delete e[r],i=!0),i},ownKeys(n){let r=Reflect.ownKeys(e),i=Reflect.ownKeys(t),a=new Set(i);return[...r.filter(e=>!a.has(e)),...i]},defineProperty(n,r,i){return r in t&&delete t[r],Reflect.defineProperty(e,r,i),!0},getOwnPropertyDescriptor(n,r){return r in t?Reflect.getOwnPropertyDescriptor(t,r):Reflect.getOwnPropertyDescriptor(e,r)},has(n,r){return r in t||r in e}})}async function st(){if(at!==void 0&&globalThis.crypto!==void 0)return globalThis.crypto.subtle;try{let{webcrypto:e}=await Promise.resolve().then(()=>/* @__PURE__ */ l(pt()));return e.subtle}catch(e){throw new it(e)}}var ct=class{constructor(){Object.defineProperty(this,"_api",{enumerable:!0,configurable:!0,writable:!0,value:void 0})}async _setup(){this._api===void 0&&(this._api=await st())}},A=/* @__PURE__ */ new Uint8Array,lt=0n,ut=1n,dt=2n,ft=/* @__PURE__ */ new Uint8Array([75,69,77,0,0]),pt=/* @__PURE__ */ s(((e,t)=>{t.exports={}})),mt=e=>typeof e==`object`&&!!e&&typeof e.privateKey==`object`&&typeof e.publicKey==`object`;function ht(e,t){if(t<=0)throw Error(`i2Osp: too small size`);if(e>=256**t)throw Error(`i2Osp: too large integer`);let n=new Uint8Array(t);for(let r=0;r<t&&e;r++)n[t-(r+1)]=e%256,e=Math.floor(e/256);return n}function gt(...e){let t=0;for(let n of e)t+=n.length;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n}function _t(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=atob(t),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return r}var vt;function yt(){if(vt)return vt;if(at!==void 0&&globalThis.crypto!==void 0)return vt=globalThis.crypto,vt;try{if(typeof u==`function`){let{webcrypto:e}=pt();return vt=e,vt}}catch{}throw Error(`crypto.getRandomValues must be defined`)}async function bt(){try{return yt()}catch{try{let{webcrypto:e}=await Promise.resolve().then(()=>/* @__PURE__ */ l(pt()));return vt=e,vt}catch{throw Error(`failed to load Crypto`)}}}function xt(e,t){if(e.byteLength!==t.byteLength)throw Error(`xor: different length inputs`);let n=new Uint8Array(e.byteLength);for(let r=0;r<e.byteLength;r++)n[r]=e[r]^t[r];return n}var St=/* @__PURE__ */ new Uint8Array([72,80,75,69,45,118,49]);function Ct(e){return new Uint8Array(j(e))}function j(e){return e instanceof ArrayBuffer?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength).slice().buffer:new Uint8Array(e).slice().buffer}var wt=class extends ct{constructor(e){super(),Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:1}),Object.defineProperty(this,"hashSize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"_suiteId",{enumerable:!0,configurable:!0,writable:!0,value:A}),Object.defineProperty(this,"algHash",{enumerable:!0,configurable:!0,writable:!0,value:{name:`HMAC`,hash:`SHA-256`,length:256}}),Object.defineProperty(this,"_fallbackExtract",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._fallbackExtract=e}init(e){this._suiteId=e}buildLabeledIkm(e,t){return this._checkInit(),gt(St,this._suiteId,e,t)}buildLabeledInfo(e,t,n){return this._checkInit(),gt(new Uint8Array([n>>8,n]),St,this._suiteId,e,t)}async extract(e,t){await this._setup();let n=e.byteLength===0?new ArrayBuffer(this.hashSize):j(e),r=j(t);if(n.byteLength!==this.hashSize&&this._fallbackExtract!==void 0)return this._fallbackExtract(new Uint8Array(n),new Uint8Array(r)).buffer;let i=await this._api.importKey(`raw`,n,{name:this.algHash.name,hash:this.algHash.hash},!1,[`sign`]);return await this._api.sign(`HMAC`,i,r)}async expand(e,t,n){if(await this._setup(),n>255*this.hashSize)throw Error(`Entropy limit reached`);let r=j(e),i=await this._api.importKey(`raw`,r,this.algHash,!1,[`sign`]),a=new Uint8Array(n),o=A,s=Ct(t);for(let e=1,t=0;t<a.length;e++){let n=new Uint8Array(o.length+s.length+1);n.set(o),n.set(s,o.length),n[n.length-1]=e,o=new Uint8Array(await this._api.sign(`HMAC`,i,n));let r=o.subarray(0,Math.min(o.length,a.length-t));a.set(r,t),t+=r.length}return a.buffer}async extractAndExpand(e,t,n,r){await this._setup();let i=j(t),a=await this._api.importKey(`raw`,i,`HKDF`,!1,[`deriveBits`]);return await this._api.deriveBits({name:`HKDF`,hash:this.algHash.hash,salt:j(e),info:j(n)},a,r*8)}async labeledExtract(e,t,n){return await this.extract(e,this.buildLabeledIkm(t,n))}async labeledExpand(e,t,n,r){return await this.expand(e,this.buildLabeledInfo(t,n,r),r)}_checkInit(){if(this._suiteId===A)throw Error(`Not initialized. Call init()`)}},Tt=class extends wt{constructor(){super(...arguments),Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:1}),Object.defineProperty(this,"hashSize",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"algHash",{enumerable:!0,configurable:!0,writable:!0,value:{name:`HMAC`,hash:`SHA-256`,length:256}})}},Et=/* @__PURE__ */ new Uint8Array([101,97,101,95,112,114,107]),Dt=/* @__PURE__ */ new Uint8Array([115,104,97,114,101,100,95,115,101,99,114,101,116]),Ot=class{constructor(e,t,n){Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"secretSize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"encSize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"publicKeySize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"privateKeySize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"_prim",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_kdf",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.id=e,this._prim=t,this._kdf=n;let r=new Uint8Array(ft);r.set(ht(this.id,2),3),this._kdf.init(r)}async serializePublicKey(e){return await this._prim.serializePublicKey(e)}async deserializePublicKey(e){return await this._prim.deserializePublicKey(j(e))}async serializePrivateKey(e){return await this._prim.serializePrivateKey(e)}async deserializePrivateKey(e){return await this._prim.deserializePrivateKey(j(e))}async importKey(e,t,n=!0){return await this._prim.importKey(e,t,n)}async generateKeyPair(){return await this._prim.generateKeyPair()}async deriveKeyPair(e){let t=j(e);if(t.byteLength>8192)throw new Je(`Too long ikm`);return await this._prim.deriveKeyPair(t)}async encap(e){let t;t=e.ekm===void 0?await this.generateKeyPair():mt(e.ekm)?e.ekm:await this.deriveKeyPair(e.ekm);let n=await this._prim.serializePublicKey(t.publicKey),r=await this._prim.serializePublicKey(e.recipientPublicKey),i=A,a=A,o=A;try{a=new Uint8Array(await this._prim.dh(t.privateKey,e.recipientPublicKey)),i=a;let s=A;if(e.senderKey!==void 0){let t=mt(e.senderKey)?e.senderKey.privateKey:e.senderKey;o=new Uint8Array(await this._prim.dh(t,e.recipientPublicKey)),i=gt(a,o),a.fill(0),o.fill(0);let n=mt(e.senderKey)?e.senderKey.publicKey:await this._prim.derivePublicKey(e.senderKey);s=new Uint8Array(await this._prim.serializePublicKey(n))}let c=gt(new Uint8Array(n),new Uint8Array(r),s);return{enc:n,sharedSecret:await this._generateSharedSecret(i,c)}}catch(e){throw new Ze(e)}finally{i.fill(0),a.fill(0),o.fill(0)}}async decap(e){let t=j(e.enc),n=await this._prim.deserializePublicKey(t),r=mt(e.recipientKey)?e.recipientKey.privateKey:e.recipientKey,i=mt(e.recipientKey)?e.recipientKey.publicKey:await this._prim.derivePublicKey(e.recipientKey),a=await this._prim.serializePublicKey(i),o=A,s=A,c=A;try{s=new Uint8Array(await this._prim.dh(r,n)),o=s;let i=A;e.senderPublicKey!==void 0&&(c=new Uint8Array(await this._prim.dh(r,e.senderPublicKey)),o=gt(s,c),s.fill(0),c.fill(0),i=new Uint8Array(await this._prim.serializePublicKey(e.senderPublicKey)));let l=gt(new Uint8Array(t),new Uint8Array(a),i);return await this._generateSharedSecret(o,l)}catch(e){throw new Qe(e)}finally{o.fill(0),s.fill(0),c.fill(0)}}async _generateSharedSecret(e,t){let n=this._kdf.buildLabeledIkm(Et,e);try{let e=this._kdf.buildLabeledInfo(Dt,t,this.secretSize);return await this._kdf.extractAndExpand(A,n,e,this.secretSize)}finally{n.fill(0)}}},kt=[`deriveBits`],At=/* @__PURE__ */ new Uint8Array([100,107,112,95,112,114,107]),jt=/* @__PURE__ */ new Uint8Array([115,107]),Mt=class{constructor(e,t,n,r=[]){Object.defineProperty(this,"key",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"type",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"extractable",{enumerable:!0,configurable:!0,writable:!0,value:!0}),Object.defineProperty(this,"algorithm",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"usages",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.key=t,this.type=n,this.algorithm={name:e},this.usages=r,n===`public`&&(this.usages=[])}},Nt=class{constructor(e,t,n,r){Object.defineProperty(this,"_algName",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_curve",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_hkdf",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_nPk",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_nSk",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._algName=e,this._nPk=t,this._nSk=t,this._curve=n,this._hkdf=r}serializePublicKey(e){try{return Promise.resolve(e.key.buffer)}catch(e){return Promise.reject(new Ye(e))}}async deserializePublicKey(e){try{return await this._importRawKey(j(e),!0)}catch(e){throw new Xe(e)}}serializePrivateKey(e){try{return Promise.resolve(e.key.buffer)}catch(e){return Promise.reject(new Ye(e))}}async deserializePrivateKey(e){try{return await this._importRawKey(j(e),!1)}catch(e){throw new Xe(e)}}async importKey(e,t,n){try{if(e===`raw`)return await this._importRawKey(t,n);if(t instanceof ArrayBuffer)throw Error(`Invalid jwk key format`);return await this._importJWK(t,n)}catch(e){throw new Xe(e)}}async generateKeyPair(){try{let e;try{e=this._curve.utils.randomSecretKey()}catch{let t=await bt(),n=new Uint8Array(this._nSk);t.getRandomValues(n),e=n}let t=new Mt(this._algName,e,`private`,kt),n=this._curve.getPublicKey(e);return{publicKey:new Mt(this._algName,n,`public`),privateKey:t}}catch(e){throw new it(e)}}async deriveKeyPair(e){try{let t=j(e),n=await this._hkdf.labeledExtract(A.buffer,At,new Uint8Array(t)),r=await this._hkdf.labeledExpand(n,jt,A,this._nSk),i=new Mt(this._algName,new Uint8Array(r),`private`,kt);return{privateKey:i,publicKey:await this.derivePublicKey(i)}}catch(e){throw new rt(e)}}derivePublicKey(e){try{let t=this._curve.getPublicKey(e.key);return Promise.resolve(new Mt(this._algName,t,`public`))}catch(e){return Promise.reject(new Xe(e))}}dh(e,t){try{return Promise.resolve(this._curve.getSharedSecret(e.key,t.key).buffer)}catch(e){return Promise.reject(new Ye(e))}}_importRawKey(e,t){return new Promise((n,r)=>{t&&e.byteLength!==this._nPk&&r(/* @__PURE__ */ Error(`Invalid length of the key`)),!t&&e.byteLength!==this._nSk&&r(/* @__PURE__ */ Error(`Invalid length of the key`)),n(new Mt(this._algName,new Uint8Array(e),t?`public`:`private`,t?[]:kt))})}_importJWK(e,t){return new Promise((n,r)=>{e.kty!==`OKP`&&r(/* @__PURE__ */ Error(`Invalid kty: ${e.kty}`)),e.crv!==this._algName&&r(/* @__PURE__ */ Error(`Invalid crv: ${e.crv}`)),t?(e.d!==void 0&&r(/* @__PURE__ */ Error("Invalid key: `d` should not be set")),typeof e.x!=`string`&&r(/* @__PURE__ */ Error("Invalid key: `x` not found")),n(new Mt(this._algName,_t(e.x),`public`))):(typeof e.d!=`string`&&r(/* @__PURE__ */ Error("Invalid key: `d` not found")),n(new Mt(this._algName,_t(e.d),`private`,kt)))})}},Pt=[`encrypt`,`decrypt`];function Ft(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`}function It(e,t=``){if(!Number.isSafeInteger(e)||e<0){let n=t&&`"${t}" `;throw Error(`${n}expected integer >0, got ${e}`)}}function Lt(e,t,n=``){let r=Ft(e),i=e?.length,a=t!==void 0;if(!r||a&&i!==t){let o=n&&`"${n}" `,s=a?` of length ${t}`:``,c=r?`length=${i}`:`type=${typeof e}`;throw Error(o+`expected Uint8Array`+s+`, got `+c)}return e}function Rt(e){if(typeof e==`bigint`){if(!Ht(e))throw Error(`positive bigint expected, got `+e)}else It(e);return e}(/* @__PURE__ */ new Uint8Array((/* @__PURE__ */ new Uint32Array([287454020])).buffer))[0];function zt(e){Lt(e);let t=lt;for(let n=e.length-1;n>=0;n--)t=t<<8n|BigInt(e[n]);return t}function Bt(e,t){It(t);let n=BigInt(Rt(e)),r=new Uint8Array(t);for(let e=0;e<t;e++)r[e]=Number(n&255n),n>>=8n;if(n!==0n)throw Error(`number too large`);return r}function Vt(e){return Uint8Array.from(e)}function Ht(e){return typeof e==`bigint`&&0n<=e}function Ut(e,t,n){return Ht(e)&&Ht(t)&&Ht(n)&&t<=e&&e<n}function Wt(e,t,n,r){if(!Ut(t,n,r))throw Error(`expected valid `+e+`: `+n+` <= n < `+r+`, got `+t)}function Gt(e=32){return yt().getRandomValues(new Uint8Array(e))}
 
function Kt(e,t){let n=e%t;return n>=0n?n:t+n}function qt(e,t,n){let r=e;for(;t-->lt;)r*=r,r%=n;return r}function Jt(e,t){return function(n){let r=e(n);return{secretKey:r,publicKey:t(r)}}}
 
function Yt(e,t){return e+t-(t>>ut<<ut)}function Xt(e){let t=6n*e;return(n,r,i)=>{let a=r+i,o=((t+i-r)*n+r)%e;return{x_2:o,x_3:a-o}}}function Zt(e){if(!e||typeof e!=`object`)throw Error(`expected valid options object`);for(let t of[`adjustScalarBytes`,`powPminus2`]){let n=typeof e[t];if(n!==`function`)throw Error(`param "${t}" is invalid: expected function, got ${n}`)}return Object.freeze({...e})}function Qt(e){let{P:t,type:n,adjustScalarBytes:r,powPminus2:i,randomBytes:a}=Zt(e),o=n===`x25519`;if(!o&&n!==`x448`)throw Error(`invalid type`);let s=a||Gt,c=o?255:448,l=Xt(t),u=o?32:56,d=o?9n:5n,f=o?121665n:39081n,p=o?dt**254n:dt**447n,m=p+(o?8n*dt**251n-ut:4n*dt**445n-ut)+ut,h=e=>Kt(e,t),g=_(d);function _(e){return Bt(h(e),u)}let v=o?(ut<<255n)-ut:lt;function y(e){Lt(e,u,`uCoordinate`);let t=zt(e);return o&&(t&=v),h(t)}function b(e){return zt(r(Vt(Lt(e,u,`scalar`))))}let x=new Set(o?[lt,ut,t-ut,325606250916557431795983626356110631294008115727848805560023387167927233504n,39382357235489614581723060781553021112529911719440698176882885853963445705823n]:[lt,ut,t-ut]);function S(e,t){let n=y(t);if(x.has(n))throw Error(`invalid private or public key received`);let r=D(n,b(e));if(r===0n)throw Error(`invalid private or public key received`);return _(r)}let C=h(d);function w(e){let t=D(C,b(e));if(t===0n)throw Error(`invalid private or public key received`);return _(t)}let T=w,E=S;function D(e,n){Wt(`u`,e,lt,t),Wt(`scalar`,n,p,m);let r=n,a=e,o=ut,s=lt,u=e,d=ut,g=r^r>>ut;for(let e=c-1;e>=0;e--){let n=Yt(t,g>>BigInt(e));({x_2:o,x_3:u}=l(n,o,u)),{x_2:s,x_3:d}=l(n,s,d);let r=o+s,i=h(r*r),c=o-s,p=h(c*c),m=i-p,_=u+d,v=u-d,y=h(v*r),b=h(_*c),x=y+b,S=y-b;u=h(x*x),d=h(a*h(S*S)),o=h(i*p),s=h(m*(i+f*m))}let _=Yt(t,r);({x_2:o,x_3:u}=l(_,o,u)),{x_2:s,x_3:d}=l(_,s,d);let v=i(s);return h(o*v)}let ee={secretKey:u,publicKey:u,seed:u},te=e=>(e===void 0&&(e=s(u)),Lt(e,ee.seed,`seed`),e),ne={randomSecretKey:te};return Object.freeze({keygen:Jt(te,T),getSharedSecret:E,getPublicKey:T,scalarMult:S,scalarMultBase:w,utils:ne,GuBytes:g.slice(),lengths:ee})}
 
var $t=1n,en=2n,tn=3n,nn=5n,rn=57896044618658097711785492504343953926634992332820282019728792003956564819949n;function an(e){let t=10n,n=80n,r=rn,i=e*e%r*e%r,a=qt(qt(i,en,r)*i%r,$t,r)*e%r,o=qt(a,nn,r)*a%r,s=qt(o,t,r)*o%r,c=qt(s,20n,r)*s%r,l=qt(c,40n,r)*c%r;return{pow_p_5_8:qt(qt(qt(qt(l,n,r)*l%r,n,r)*l%r,t,r)*o%r,en,r)*e%r,b2:i}}function on(e){return e[0]&=248,e[31]&=127,e[31]|=64,e}var sn=/* @__PURE__ */ (()=>{let e=rn;return Qt({P:e,type:`x25519`,powPminus2:t=>{let{pow_p_5_8:n,b2:r}=an(t);return Kt(qt(n,tn,e)*r,e)},adjustScalarBytes:on})})(),cn=class extends ct{constructor(e){super(),Object.defineProperty(this,"_rawKey",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_key",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._rawKey=j(e)}async seal(e,t,n){await this._setupKey();let r={name:`AES-GCM`,iv:j(e),additionalData:j(n)};return await this._api.encrypt(r,this._key,j(t))}async open(e,t,n){await this._setupKey();let r={name:`AES-GCM`,iv:j(e),additionalData:j(n)};return await this._api.decrypt(r,this._key,j(t))}async _setupKey(){if(this._key!==void 0)return;await this._setup();let e=await this._importKey(this._rawKey);new Uint8Array(this._rawKey).fill(0),this._key=e}async _importKey(e){return await this._api.importKey(`raw`,e,{name:`AES-GCM`},!0,Pt)}},ln=class{constructor(){Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:1}),Object.defineProperty(this,"keySize",{enumerable:!0,configurable:!0,writable:!0,value:16}),Object.defineProperty(this,"nonceSize",{enumerable:!0,configurable:!0,writable:!0,value:12}),Object.defineProperty(this,"tagSize",{enumerable:!0,configurable:!0,writable:!0,value:16})}createEncryptionContext(e){return new cn(e)}},un=new Uint8Array([115,101,99]),dn=class{constructor(e,t){Object.defineProperty(this,"exporterSecret",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_kdf",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._kdf=e,this.exporterSecret=t}seal(e,t){return Promise.reject(new it(`Not supported`))}open(e,t){return Promise.reject(new it(`Not supported`))}async export(e,t){let n=j(e);if(n.byteLength>8192)throw new Je(`Too long exporter context`);try{return await this._kdf.labeledExpand(this.exporterSecret,un,new Uint8Array(n),t)}catch(e){throw new $e(e)}}},fn=class extends dn{},pn=class extends dn{constructor(e,t,n){super(e,t),Object.defineProperty(this,"enc",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.enc=n}},mn=class extends dn{constructor(e,t){super(e,t.exporterSecret),Object.defineProperty(this,"_ctx",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._ctx={key:t.aead.createEncryptionContext(t.key),baseNonce:t.baseNonce,seq:t.seq}}computeNonce(e){let t=ht(e.seq,e.baseNonce.byteLength);return xt(e.baseNonce,t).buffer}incrementSeq(e){if(e.seq>2**53-1)throw new nt(`Message limit reached`);e.seq+=1}},hn=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},gn=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},_n,vn=class{constructor(){_n.set(this,Promise.resolve())}async lock(){let e,t=new Promise(t=>{e=t}),n=hn(this,_n,`f`);return gn(this,_n,t,`f`),await n,e}};_n=/* @__PURE__ */ new WeakMap;var yn=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},bn=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},xn,Sn=class extends mn{constructor(){super(...arguments),xn.set(this,void 0)}async open(e,t=A.buffer){bn(this,xn,yn(this,xn,`f`)??new vn,`f`);let n=await yn(this,xn,`f`).lock(),r;try{r=await this._ctx.key.open(this.computeNonce(this._ctx),j(e),j(t))}catch(e){throw new tt(e)}finally{n()}return this.incrementSeq(this._ctx),r}};xn=/* @__PURE__ */ new WeakMap;var Cn=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},wn=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},Tn,En=class extends mn{constructor(e,t,n){super(e,t),Object.defineProperty(this,"enc",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Tn.set(this,void 0),this.enc=n}async seal(e,t=A.buffer){wn(this,Tn,Cn(this,Tn,`f`)??new vn,`f`);let n=await Cn(this,Tn,`f`).lock(),r;try{r=await this._ctx.key.seal(this.computeNonce(this._ctx),j(e),j(t))}catch(e){throw new et(e)}finally{n()}return this.incrementSeq(this._ctx),r}};Tn=/* @__PURE__ */ new WeakMap;function Dn(e){if(`auth`in e&&e.auth===!1)throw new it(`Auth and AuthPSK modes are not supported by this KEM`)}var On=new Uint8Array([98,97,115,101,95,110,111,110,99,101]),kn=new Uint8Array([101,120,112]),An=new Uint8Array([105,110,102,111,95,104,97,115,104]),jn=new Uint8Array([107,101,121]),Mn=new Uint8Array([112,115,107,95,105,100,95,104,97,115,104]),Nn=new Uint8Array([115,101,99,114,101,116]),Pn=new Uint8Array([72,80,75,69,0,0,0,0,0,0]),Fn=class extends ct{constructor(e){if(super(),Object.defineProperty(this,"_kem",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_kdf",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_aead",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_suiteId",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),typeof e.kem==`number`)throw new Je(`KemId cannot be used`);if(this._kem=e.kem,typeof e.kdf==`number`)throw new Je(`KdfId cannot be used`);if(this._kdf=e.kdf,typeof e.aead==`number`)throw new Je(`AeadId cannot be used`);this._aead=e.aead,this._suiteId=new Uint8Array(Pn),this._suiteId.set(ht(this._kem.id,2),4),this._suiteId.set(ht(this._kdf.id,2),6),this._suiteId.set(ht(this._aead.id,2),8),this._kdf.init(this._suiteId)}get kem(){return this._kem}get kdf(){return this._kdf}get aead(){return this._aead}async createSenderContext(e){e.senderKey!==void 0&&Dn(this._kem),this._validateInputLength(e),await this._setup();let t=await this._kem.encap(e),n=(e.psk===void 0?0:1)|(e.senderKey===void 0?0:2);return await this._keyScheduleS(n,t.sharedSecret,t.enc,e)}async createRecipientContext(e){e.senderPublicKey!==void 0&&Dn(this._kem),this._validateInputLength(e),await this._setup();let t=await this._kem.decap(e),n=(e.psk===void 0?0:1)|(e.senderPublicKey===void 0?0:2);return await this._keyScheduleR(n,t,e)}async seal(e,t,n=A.buffer){let r=await this.createSenderContext(e);return{ct:await r.seal(t,n),enc:r.enc}}async open(e,t,n=A.buffer){return await(await this.createRecipientContext(e)).open(t,n)}async _keySchedule(e,t,n){let r=n.psk===void 0?A:Ct(n.psk.id),i=await this._kdf.labeledExtract(A,Mn,r),a=n.info===void 0?A:Ct(n.info),o=await this._kdf.labeledExtract(A,An,a),s=gt(new Uint8Array([e]),new Uint8Array(i),new Uint8Array(o)),c=n.psk===void 0?A:Ct(n.psk.key),l=this._kdf.buildLabeledIkm(Nn,c),u=this._kdf.buildLabeledInfo(kn,s,this._kdf.hashSize),d=await this._kdf.extractAndExpand(t,l,u,this._kdf.hashSize);if(this._aead.id===65535)return{aead:this._aead,exporterSecret:d};let f=this._kdf.buildLabeledInfo(jn,s,this._aead.keySize),p=await this._kdf.extractAndExpand(t,l,f,this._aead.keySize),m=this._kdf.buildLabeledInfo(On,s,this._aead.nonceSize),h=await this._kdf.extractAndExpand(t,l,m,this._aead.nonceSize);return{aead:this._aead,exporterSecret:d,key:p,baseNonce:new Uint8Array(h),seq:0}}async _keyScheduleS(e,t,n,r){let i=await this._keySchedule(e,t,r);return i.key===void 0?new pn(this._kdf,i.exporterSecret,n):new En(this._kdf,i,n)}async _keyScheduleR(e,t,n){let r=await this._keySchedule(e,t,n);return r.key===void 0?new fn(this._kdf,r.exporterSecret):new Sn(this._kdf,r)}_validateInputLength(e){if(e.info!==void 0&&e.info.byteLength>268435456)throw new Je(`Too long info`);if(e.psk!==void 0){if(e.psk.key.byteLength<32)throw new Je(`PSK must have at least 32 bytes`);if(e.psk.key.byteLength>8192)throw new Je(`Too long psk.key`);if(e.psk.id.byteLength>8192)throw new Je(`Too long psk.id`)}}},In=class extends Fn{},Ln=class extends Tt{},Rn=class extends Tt{},zn=class extends Nt{constructor(e){super(`X25519`,32,sn,e)}derive(e,t){try{return Promise.resolve(this._curve.getSharedSecret(e,t))}catch(e){return Promise.reject(new Ye(e))}}},Bn=class extends Ot{constructor(){let e=new Rn;super(32,new zn(e),e),Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"secretSize",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"encSize",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"publicKeySize",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"privateKeySize",{enumerable:!0,configurable:!0,writable:!0,value:32})}};


// @__NO_SIDE_EFFECTS__
function Vn(e){let t=/* @__PURE__ */ Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var M={},Hn=[],Un=()=>{},Wn=()=>!1,Gn=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Kn=e=>e.startsWith(`onUpdate:`),N=Object.assign,qn=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},Jn=Object.prototype.hasOwnProperty,P=(e,t)=>Jn.call(e,t),F=Array.isArray,Yn=e=>tr(e)===`[object Map]`,Xn=e=>tr(e)===`[object Set]`,Zn=e=>tr(e)===`[object Date]`,I=e=>typeof e==`function`,L=e=>typeof e==`string`,Qn=e=>typeof e==`symbol`,R=e=>typeof e==`object`&&!!e,$n=e=>(R(e)||I(e))&&I(e.then)&&I(e.catch),er=Object.prototype.toString,tr=e=>er.call(e),nr=e=>tr(e).slice(8,-1),rr=e=>tr(e)===`[object Object]`,ir=e=>L(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,ar=/* @__PURE__ */ Vn(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),or=e=>{let t=/* @__PURE__ */ Object.create(null);return(n=>t[n]||(t[n]=e(n)))},sr=/-\w/g,z=/* @__PURE__ */ or(e=>e.replace(sr,e=>e.slice(1).toUpperCase())),cr=/\B([A-Z])/g,lr=/* @__PURE__ */ or(e=>e.replace(cr,`-$1`).toLowerCase()),ur=/* @__PURE__ */ or(e=>e.charAt(0).toUpperCase()+e.slice(1)),dr=/* @__PURE__ */ or(e=>e?`on${ur(e)}`:``),B=(e,t)=>!Object.is(e,t),fr=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},pr=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},mr=e=>{let t=parseFloat(e);return isNaN(t)?e:t},hr=e=>{let t=L(e)?Number(e):NaN;return isNaN(t)?e:t},gr,_r=()=>gr||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function vr(e){if(F(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=L(r)?Sr(r):vr(r);if(i)for(let e in i)t[e]=i[e]}return t}if(L(e)||R(e))return e}var yr=/;(?![^(]*\))/g,br=/:([^]+)/,xr=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Sr(e){let t={};return e.replace(xr,e=>e.startsWith(`/*`)?``:e).split(yr).forEach(e=>{if(e){let n=e.split(br);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function Cr(e){let t=``;if(L(e))t=e;else if(F(e))for(let n=0;n<e.length;n++){let r=Cr(e[n]);r&&(t+=r+` `)}else if(R(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var wr=/* @__PURE__ */ Vn(`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`);function Tr(e){return!!e||e===``}function Er(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=Ar(e[i],t[i],n);return r}function Dr(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&Ar(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function Or(e,t,n){let r=Yn(e),i=Yn(t);if(r||i||(r=Xn(e),i=Xn(t),r||i))return r&&i?Dr(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=e.hasOwnProperty(r),a=t.hasOwnProperty(r);if(i&&!a||!i&&a||!Ar(e[r],t[r],n))return!1}return String(e)===String(t)}function kr(e,t,n,r){n||=[/* @__PURE__ */ new Map,/* @__PURE__ */ new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function Ar(e,t,n){if(e===t)return!0;let r=Zn(e),i=Zn(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=Qn(e),i=Qn(t),r||i?e===t:(r=F(e),i=F(t),r||i?r&&i?kr(e,t,n,Er):!1:(r=R(e),i=R(t),r||i?!r||!i?!1:kr(e,t,n,Or):String(e)===String(t))))}function jr(e,t){return e.findIndex(e=>Ar(e,t))}var Mr=e=>!!(e&&e.__v_isRef===!0),Nr=e=>L(e)?e:e==null?``:F(e)||R(e)&&(e.toString===er||!I(e.toString))?Mr(e)?Nr(e.value):JSON.stringify(e,Pr,2):String(e),Pr=(e,t)=>Mr(t)?Pr(e,t.value):Yn(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[Fr(t,r)+` =>`]=n,e),{})}:Xn(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Fr(e))}:Qn(t)?Fr(t):R(t)&&!F(t)&&!rr(t)?String(t):t,Fr=(e,t=``)=>Qn(e)?`Symbol(${e.description??t})`:e,V,Ir=class{constructor(e=!1){


this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&V&&(V.active?(this.parent=V,this.index=(V.scopes||(V.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=V;try{return V=this,e()}finally{V=t}}}on(){++this._on===1&&(this.prevScope=V,V=this)}off(){if(this._on>0&&--this._on===0){if(V===this)V=this.prevScope;else{let e=V;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Lr(e){return new Ir(e)}function Rr(){return V}function zr(e,t=!1){V&&(V.active?V.cleanups.push(e):e())}var H,Br=/* @__PURE__ */ new WeakSet,Vr=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,V&&(V.active?V.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Br.has(this)&&(Br.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Gr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,ii(this),Jr(this);let e=H,t=ei;H=this,ei=!0;try{return this.fn()}finally{Yr(this),H=e,ei=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Qr(e);this.deps=this.depsTail=void 0,ii(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Br.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Xr(this)&&this.run()}get dirty(){return Xr(this)}},Hr=0,Ur,Wr;function Gr(e,t=!1){e.flags|=8,t?(e.next=Wr,Wr=e):(e.next=Ur,Ur=e)}function Kr(){Hr++}function qr(){if(--Hr>0)return;if(Wr){let e=Wr;for(Wr=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Ur;){let t=Ur;for(Ur=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Jr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Yr(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Qr(r),$r(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Xr(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Zr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Zr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===ai)||(e.globalVersion=ai,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Xr(e))))return;e.flags|=2;let t=e.dep,n=H,r=ei;H=e,ei=!0;try{Jr(e);let n=e.fn(e._value);(t.version===0||B(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{H=n,ei=r,Yr(e),e.flags&=-3}}function Qr(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Qr(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function $r(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var ei=!0,ti=[];function ni(){ti.push(ei),ei=!1}function ri(){let e=ti.pop();ei=e===void 0||e}function ii(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=H;H=void 0;try{t()}finally{H=e}}}var ai=0,oi=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},si=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!H||!ei||H===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==H)t=this.activeLink=new oi(H,this),H.deps?(t.prevDep=H.depsTail,H.depsTail.nextDep=t,H.depsTail=t):H.deps=H.depsTail=t,ci(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=H.depsTail,t.nextDep=void 0,H.depsTail.nextDep=t,H.depsTail=t,H.deps===t&&(H.deps=e)}return t}trigger(e){this.version++,ai++,this.notify(e)}notify(e){Kr();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{qr()}}};function ci(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)ci(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var li=/* @__PURE__ */ new WeakMap,ui=/* @__PURE__ */ Symbol(``),di=/* @__PURE__ */ Symbol(``),fi=/* @__PURE__ */ Symbol(``);function U(e,t,n){if(ei&&H){let t=li.get(e);t||li.set(e,t=/* @__PURE__ */ new Map);let r=t.get(n);r||(t.set(n,r=new si),r.map=t,r.key=n),r.track()}}function pi(e,t,n,r,i,a){let o=li.get(e);if(!o){ai++;return}let s=e=>{e&&e.trigger()};if(Kr(),t===`clear`)o.forEach(s);else{let i=F(e),a=i&&ir(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===fi||!Qn(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(fi)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(ui)),Yn(e)&&s(o.get(di)));break;case`delete`:i||(s(o.get(ui)),Yn(e)&&s(o.get(di)));break;case`set`:Yn(e)&&s(o.get(ui))}}qr()}function mi(e,t){let n=li.get(e);return n&&n.get(t)}function hi(e){let t=/* @__PURE__ */ W(e);return t===e||(U(t,`iterate`,fi),/* @__PURE__ */ ia(e))?t:/* @__PURE__ */ ra(e)?/* @__PURE__ */ na(e)?t.map(e=>ca(sa(e))):t.map(ca):t.map(sa)}function gi(e){return U(e=/* @__PURE__ */ W(e),`iterate`,fi),e}function _i(e,t){return/* @__PURE__ */ ra(e)?ca(/* @__PURE__ */ na(e)?sa(t):t):sa(t)}var vi={__proto__:null,[Symbol.iterator](){return yi(this,Symbol.iterator,e=>_i(this,e))},concat(...e){return hi(this).concat(...e.map(e=>F(e)?hi(e):e))},entries(){return yi(this,`entries`,e=>(e[1]=_i(this,e[1]),e))},every(e,t){return Si(this,`every`,e,t,void 0,arguments)},filter(e,t){return Si(this,`filter`,e,t,e=>e.map(e=>_i(this,e)),arguments)},find(e,t){return Si(this,`find`,e,t,e=>_i(this,e),arguments)},findIndex(e,t){return Si(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return Si(this,`findLast`,e,t,e=>_i(this,e),arguments)},findLastIndex(e,t){return Si(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return Si(this,`forEach`,e,t,void 0,arguments)},includes(...e){return wi(this,`includes`,e)},indexOf(...e){return wi(this,`indexOf`,e)},join(e){return hi(this).join(e)},lastIndexOf(...e){return wi(this,`lastIndexOf`,e)},map(e,t){return Si(this,`map`,e,t,void 0,arguments)},pop(){return Ti(this,`pop`)},push(...e){return Ti(this,`push`,e)},reduce(e,...t){return Ci(this,`reduce`,e,t)},reduceRight(e,...t){return Ci(this,`reduceRight`,e,t)},shift(){return Ti(this,`shift`)},some(e,t){return Si(this,`some`,e,t,void 0,arguments)},splice(...e){return Ti(this,`splice`,e)},toReversed(){return hi(this).toReversed()},toSorted(e){return hi(this).toSorted(e)},toSpliced(...e){return hi(this).toSpliced(...e)},unshift(...e){return Ti(this,`unshift`,e)},values(){return yi(this,`values`,e=>_i(this,e))}};function yi(e,t,n){let r=gi(e),i=r[t],a=i.call(r);if(r!==e&&!/* @__PURE__ */ ia(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>bi(a.next(),n),i!==xi[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>bi(a._next(),n)}return a}function bi(e,t){return e.done||(e.value=t(e.value)),e}var xi=Array.prototype;function Si(e,t,n,r,i,a){let o=gi(e),s=o!==e&&!/* @__PURE__ */ ia(e),c=o[t];if(c!==xi[t]){let t=c.apply(e,a);return s?sa(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,_i(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function Ci(e,t,n,r){let i=gi(e),a=i!==e&&!/* @__PURE__ */ ia(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=_i(e,t)),n.call(this,t,_i(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?_i(e,c):c}function wi(e,t,n){let r=/* @__PURE__ */ W(e);U(r,`iterate`,fi);let i=r[t](...n);return(i===-1||i===!1)&&/* @__PURE__ */ aa(n[0])?(n[0]=/* @__PURE__ */ W(n[0]),r[t](...n)):i}function Ti(e,t,n=[]){ni(),Kr();let r=(/* @__PURE__ */ W(e))[t].apply(e,n);return qr(),ri(),r}var Ei=/* @__PURE__ */ Vn(`__proto__,__v_isRef,__isVue`),Di=/* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(Qn));function Oi(e){Qn(e)||(e=String(e));let t=/* @__PURE__ */ W(this);return U(t,`has`,e),t.hasOwnProperty(e)}var ki=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Yi:Ji:i?qi:Ki).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=F(e);if(!r){let e;if(a&&(e=vi[t]))return e;if(t===`hasOwnProperty`)return Oi}let o=Reflect.get(e,t,/* @__PURE__ */ G(e)?e:n);if((Qn(t)?Di.has(t):Ei(t))||(r||U(e,`get`,t),i))return o;if(/* @__PURE__ */ G(o)){let e=a&&ir(t)?o:o.value;return r&&R(e)?/* @__PURE__ */ $i(e):e}return R(o)?r?/* @__PURE__ */ $i(o):/* @__PURE__ */ Zi(o):o}},Ai=class extends ki{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=F(e)&&ir(t);if(!this._isShallow){let e=/* @__PURE__ */ ra(i);if(!/* @__PURE__ */ ia(n)&&!/* @__PURE__ */ ra(n)&&(i=/* @__PURE__ */ W(i),n=/* @__PURE__ */ W(n)),!a&&/* @__PURE__ */ G(i)&&!/* @__PURE__ */ G(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:P(e,t),s=Reflect.set(e,t,n,/* @__PURE__ */ G(e)?e:r);return e===/* @__PURE__ */ W(r)&&s&&(o?B(n,i)&&pi(e,`set`,t,n,i):pi(e,`add`,t,n)),s}deleteProperty(e,t){let n=P(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&pi(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return Qn(t)&&Di.has(t)||U(e,`has`,t),n}ownKeys(e){return U(e,`iterate`,F(e)?`length`:ui),Reflect.ownKeys(e)}},ji=class extends ki{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},Mi=/* @__PURE__ */ new Ai,Ni=/* @__PURE__ */ new ji,Pi=/* @__PURE__ */ new Ai(!0),Fi=/* @__PURE__ */ new ji(!0),Ii=e=>e,Li=e=>Reflect.getPrototypeOf(e);function Ri(e,t,n){return function(...r){let i=this.__v_raw,a=/* @__PURE__ */ W(i),o=Yn(a),s=e===`entries`||e===Symbol.iterator&&o,c=e===`keys`&&o,l=i[e](...r),u=n?Ii:t?ca:sa;return!t&&U(a,`iterate`,c?di:ui),N(Object.create(l),{next(){let{value:e,done:t}=l.next();return t?{value:e,done:t}:{value:s?[u(e[0]),u(e[1])]:u(e),done:t}}})}}function zi(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Bi(e,t){let n={get(n){let r=this.__v_raw,i=/* @__PURE__ */ W(r),a=/* @__PURE__ */ W(n);e||(B(n,a)&&U(i,`get`,n),U(i,`get`,a));let{has:o}=Li(i),s=t?Ii:e?ca:sa;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&U(/* @__PURE__ */ W(t),`iterate`,ui),t.size},has(t){let n=this.__v_raw,r=/* @__PURE__ */ W(n),i=/* @__PURE__ */ W(t);return e||(B(t,i)&&U(r,`has`,t),U(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=/* @__PURE__ */ W(a),s=t?Ii:e?ca:sa;return!e&&U(o,`iterate`,ui),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return N(n,e?{add:zi(`add`),set:zi(`set`),delete:zi(`delete`),clear:zi(`clear`)}:{add(e){let n=/* @__PURE__ */ W(this),r=Li(n),i=/* @__PURE__ */ W(e),a=!t&&!/* @__PURE__ */ ia(e)&&!/* @__PURE__ */ ra(e)?i:e;return r.has.call(n,a)||B(e,a)&&r.has.call(n,e)||B(i,a)&&r.has.call(n,i)||(n.add(a),pi(n,`add`,a,a)),this},set(e,n){t||/* @__PURE__ */ ia(n)||/* @__PURE__ */ ra(n)||(n=/* @__PURE__ */ W(n));let r=/* @__PURE__ */ W(this),{has:i,get:a}=Li(r),o=i.call(r,e);o||=(e=/* @__PURE__ */ W(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?B(n,s)&&pi(r,`set`,e,n,s):pi(r,`add`,e,n),this},delete(e){let t=/* @__PURE__ */ W(this),{has:n,get:r}=Li(t),i=n.call(t,e);i||=(e=/* @__PURE__ */ W(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&pi(t,`delete`,e,void 0,a),o},clear(){let e=/* @__PURE__ */ W(this),t=e.size!==0,n=e.clear();return t&&pi(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Ri(r,e,t)}),n}function Vi(e,t){let n=Bi(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(P(n,i)&&i in r?n:r,i,a)}var Hi={get:/* @__PURE__ */ Vi(!1,!1)},Ui={get:/* @__PURE__ */ Vi(!1,!0)},Wi={get:/* @__PURE__ */ Vi(!0,!1)},Gi={get:/* @__PURE__ */ Vi(!0,!0)},Ki=/* @__PURE__ */ new WeakMap,qi=/* @__PURE__ */ new WeakMap,Ji=/* @__PURE__ */ new WeakMap,Yi=/* @__PURE__ */ new WeakMap;function Xi(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}// @__NO_SIDE_EFFECTS__
function Zi(e){return/* @__PURE__ */ ra(e)?e:ta(e,!1,Mi,Hi,Ki)}// @__NO_SIDE_EFFECTS__
function Qi(e){return ta(e,!1,Pi,Ui,qi)}// @__NO_SIDE_EFFECTS__
function $i(e){return ta(e,!0,Ni,Wi,Ji)}// @__NO_SIDE_EFFECTS__
function ea(e){return ta(e,!0,Fi,Gi,Yi)}function ta(e,t,n,r,i){if(!R(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=Xi(nr(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}// @__NO_SIDE_EFFECTS__
function na(e){return/* @__PURE__ */ ra(e)?/* @__PURE__ */ na(e.__v_raw):!!(e&&e.__v_isReactive)}// @__NO_SIDE_EFFECTS__
function ra(e){return!!(e&&e.__v_isReadonly)}// @__NO_SIDE_EFFECTS__
function ia(e){return!!(e&&e.__v_isShallow)}// @__NO_SIDE_EFFECTS__
function aa(e){return e?!!e.__v_raw:!1}// @__NO_SIDE_EFFECTS__
function W(e){let t=e&&e.__v_raw;return t?/* @__PURE__ */ W(t):e}function oa(e){return!P(e,`__v_skip`)&&Object.isExtensible(e)&&pr(e,`__v_skip`,!0),e}var sa=e=>R(e)?/* @__PURE__ */ Zi(e):e,ca=e=>R(e)?/* @__PURE__ */ $i(e):e;// @__NO_SIDE_EFFECTS__
function G(e){return e?e.__v_isRef===!0:!1}// @__NO_SIDE_EFFECTS__
function la(e){return ua(e,!1)}// @__NO_SIDE_EFFECTS__
function K(e){return ua(e,!0)}function ua(e,t){return/* @__PURE__ */ G(e)?e:new da(e,t)}var da=class{constructor(e,t){this.dep=new si,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:/* @__PURE__ */ W(e),this._value=t?e:sa(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||/* @__PURE__ */ ia(e)||/* @__PURE__ */ ra(e);e=n?e:/* @__PURE__ */ W(e),B(e,t)&&(this._rawValue=e,this._value=n?e:sa(e),this.dep.trigger())}};function fa(e){e.dep&&e.dep.trigger()}function pa(e){return/* @__PURE__ */ G(e)?e.value:e}function q(e){return I(e)?e():pa(e)}var ma={get:(e,t,n)=>t===`__v_raw`?e:pa(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return/* @__PURE__ */ G(i)&&!/* @__PURE__ */ G(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function ha(e){return/* @__PURE__ */ na(e)?e:new Proxy(e,ma)}var ga=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new si,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function _a(e){return new ga(e)}// @__NO_SIDE_EFFECTS__
function va(e){let t=F(e)?Array(e.length):{};for(let n in e)t[n]=Sa(e,n);return t}var ya=class{constructor(e,t,n){this._object=e,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0,this._key=Qn(t)?t:String(t),this._raw=/* @__PURE__ */ W(e);let r=!0,i=e;if(!F(e)||Qn(this._key)||!ir(this._key))do r=!/* @__PURE__ */ aa(i)||/* @__PURE__ */ ia(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=pa(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&/* @__PURE__ */ G(this._raw[this._key])){let t=this._object[this._key];if(/* @__PURE__ */ G(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return mi(this._raw,this._key)}},ba=class{constructor(e){this._getter=e,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}};// @__NO_SIDE_EFFECTS__
function xa(e,t,n){return/* @__PURE__ */ G(e)?e:I(e)?new ba(e):R(e)&&arguments.length>1?Sa(e,t,n):/* @__PURE__ */ la(e)}function Sa(e,t,n){return new ya(e,t,n)}var Ca=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new si(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=ai-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&H!==this)return Gr(this,!0),!0}get value(){let e=this.dep.track();return Zr(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};// @__NO_SIDE_EFFECTS__
function wa(e,t,n=!1){let r,i;return I(e)?r=e:(r=e.get,i=e.set),new Ca(r,i,n)}var Ta={},Ea=/* @__PURE__ */ new WeakMap,Da=void 0;function Oa(e,t=!1,n=Da){if(n){let t=Ea.get(n);t||Ea.set(n,t=[]),t.push(e)}}function ka(e,t,n=M){let{immediate:r,deep:i,once:a,scheduler:o,augmentJob:s,call:c}=n,l=e=>i?e:/* @__PURE__ */ ia(e)||i===!1||i===0?Aa(e,1):Aa(e),u,d,f,p,m=!1,h=!1;if(/* @__PURE__ */ G(e)?(d=()=>e.value,m=/* @__PURE__ */ ia(e)):/* @__PURE__ */ na(e)?(d=()=>l(e),m=!0):F(e)?(h=!0,m=e.some(e=>/* @__PURE__ */ na(e)||/* @__PURE__ */ ia(e)),d=()=>e.map(e=>{if(/* @__PURE__ */ G(e))return e.value;if(/* @__PURE__ */ na(e))return l(e);if(I(e))return c?c(e,2):e()})):d=I(e)?t?c?()=>c(e,2):e:()=>{if(f){ni();try{f()}finally{ri()}}let t=Da;Da=u;try{return c?c(e,3,[p]):e(p)}finally{Da=t}}:Un,t&&i){let e=d,t=i===!0?1/0:i;d=()=>Aa(e(),t)}let g=Rr(),_=()=>{u.stop(),g&&g.active&&qn(g.effects,u)};if(a&&t){let e=t;t=(...t)=>{try{return e(...t)}finally{_()}}}let v=h?Array(e.length).fill(Ta):Ta,y=e=>{if(u.flags&1&&(u.dirty||e)){if(t){let n=u.run();if(e||i||m||(h?n.some((e,t)=>B(e,v[t])):B(n,v))){let e=Da;ni();try{f&&f(),Da=u;let e=[n,v===Ta?void 0:h&&v[0]===Ta?[]:v,p];v=n,c?c(t,3,e):t(...e)}finally{Da=e,ri()}}}else u.run()}};return s&&s(y),u=new Vr(d),u.scheduler=o?()=>o(y,!1):y,p=e=>Oa(e,!1,u),f=u.onStop=()=>{let e=Ea.get(u);if(e){if(c)c(e,4);else for(let t of e)t();Ea.delete(u)}},t?r?y(!0):v=u.run():o?o(y.bind(null,!0),!0):u.run(),_.pause=u.pause.bind(u),_.resume=u.resume.bind(u),_.stop=_,_}function Aa(e,t=1/0,n){if(t<=0||!R(e)||e.__v_skip||(n||=/* @__PURE__ */ new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,/* @__PURE__ */ G(e))Aa(e.value,t,n);else if(F(e))for(let r=0;r<e.length;r++)Aa(e[r],t,n);else if(Xn(e)||Yn(e))e.forEach(e=>{Aa(e,t,n)});else if(rr(e)){for(let r in e)Aa(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&Aa(e[r],t,n)}return e}


function ja(e,t,n,r){try{return r?e(...r):e()}catch(e){Na(e,t,n)}}function Ma(e,t,n,r){if(I(e)){let i=ja(e,t,n,r);return i&&$n(i)&&i.catch(e=>{Na(e,t,n,void 0,!0)}),i}if(F(e)){let i=[];for(let a=0;a<e.length;a++)i.push(Ma(e[a],t,n,r));return i}}function Na(e,t,n,r=!0,i=!1){let a=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||M;if(t){let r=t.parent,a=t.proxy,s=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t&&!r.isUnmounted&&(!i||r.scope.active)){for(let n=0;n<t.length;n++)if(t[n](e,a,s)===!1)return}r=r.parent}if(o){ni(),ja(o,null,10,[e,a,s]),ri();return}}Pa(e,n,a,r,s)}function Pa(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var Fa=[],Ia=-1,La=[],Ra=null,za=0,Ba=/* @__PURE__ */ Promise.resolve(),Va=null;function Ha(e){let t=Va||Ba;return e?t.then(this?e.bind(this):e):t}function Ua(e){let t=Ia+1,n=Fa.length;for(;t<n;){let r=t+n>>>1,i=Fa[r],a=Za(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function Wa(e){if(!(e.flags&1)){let t=Za(e),n=Fa[Fa.length-1];!n||!(e.flags&2)&&t>=Za(n)?Fa.push(e):Fa.splice(Ua(t),0,e),e.flags|=1,Ga()}}function Ga(){Va||=Ba.then(Qa)}function Ka(e){if(!F(e))Ra&&e.id===-1?Ra.splice(za+1,0,e):e.flags&1||(La.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)La.push(e[t]);Ga()}function qa(e,t,n,r=Ia+1){for(;r<Fa.length;r++){let n=Fa[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;Fa.splice(r,1),r=e?r-1:Ia,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Ja(e,t,n=0){if(La.length){let e=La,r=0;if(t){e=[];for(let i=0;i<La.length;i++){let a=La[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?La[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>Za(e)-Za(t));if(La.length=r,Ra){for(let e=0;e<i.length;e++)Ra.push(i[e]);return}for(Ra=i,za=0;za<Ra.length;za++){let e=Ra[za];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}Ra=null,za=0}}var Ya=!1;function Xa(e,t){if(Ya){e();return}let n=t===void 0?void 0:new Set(La);e(),Ya=!0;try{qa(void 0,t),Ja(void 0,n,t)}finally{Ya=!1}}var Za=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Qa(e){try{for(Ia=0;Ia<Fa.length;Ia++){let e=Fa[Ia];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ja(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Ia<Fa.length;Ia++){let e=Fa[Ia];e&&(e.flags&=-2)}Ia=-1,Fa.length=0,Ja(e),Va=null,(Fa.length||La.length)&&Qa(e)}}var J=null,$a=null;function eo(e){let t=J;return J=e,$a=e&&e.type.__scopeId||null,t}function to(e,t=J,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Zc(-1);let i=eo(t),a=Kc.length,o;try{o=e(...n)}finally{for(let e=Kc.length;e>a;e--)Yc();eo(i),r._d&&Zc(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function no(e,t){if(J===null)return e;let n=Il(J),r=e.dirs||=[];for(let e=0;e<t.length;e++){let[i,a,o,s=M]=t[e];i&&(I(i)&&(i={mounted:i,updated:i}),i.deep&&Aa(a),r.push({dir:i,instance:n,value:a,oldValue:void 0,arg:o,modifiers:s}))}return e}function ro(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let s=0;s<a.length;s++){let c=a[s];o?c.oldValue=o[s].value:r===`mounted`&&c.oldValue!==void 0&&(c=N({},c,{oldValue:void 0}));let l=c.dir[r];l&&(ni(),Ma(l,n,8,[e.el,c,i,t]),ri())}}function io(e,t){if(xl){let n=xl.provides,r=xl.parent&&xl.parent.provides;r===n&&(n=xl.provides=Object.create(r)),n[e]=t}}function ao(e,t,n=!1){let r=Sl();if(r||Xs){let i=Xs?Xs._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&I(t)?t.call(r&&r.proxy):t}}function oo(){return!!(Sl()||Xs)}var so=/* @__PURE__ */ Symbol.for(`v-scx`),co=()=>ao(so);function lo(e,t){return po(e,null,t)}function uo(e,t){return po(e,null,{flush:`sync`})}function fo(e,t,n){return po(e,t,n)}function po(e,t,n=M){let{immediate:r,deep:i,flush:a,once:o}=n,s=N({},n),c=t&&r||!t&&a!==`post`,l;if(Ol){if(a===`sync`){let e=co();l=e.__watcherHandles||=[]}else if(!c){let e=()=>{};return e.stop=Un,e.resume=Un,e.pause=Un,e}}let u=xl;s.call=(e,t,n)=>Ma(e,u,t,n);let d=!1;a===`post`?s.scheduler=e=>{e.i=u,kc(e,u&&u.suspense)}:a!==`sync`&&(d=!0,s.scheduler=(e,t)=>{t?e():Wa(e)}),s.augmentJob=e=>{t&&(e.flags|=4),d&&(e.flags|=2,u&&(e.id=u.uid,e.i=u))};let f=ka(e,t,s);return Ol&&(l?l.push(f):c&&f()),f}function mo(e,t,n){let r=this.proxy,i=L(e)?e.includes(`.`)?ho(r,e):()=>r[e]:e.bind(r,r),a;I(t)?a=t:(a=t.handler,n=t);let o=Tl(this),s=po(i,a.bind(r),n);return o(),s}function ho(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var go=/* @__PURE__ */ new WeakMap,_o=/* @__PURE__ */ Symbol(`_vte`),vo=e=>e.__isTeleport,yo=e=>e&&(e.disabled||e.disabled===``),bo=e=>e&&(e.defer||e.defer===``),xo=e=>typeof SVGElement<`u`&&e instanceof SVGElement,So=e=>typeof MathMLElement==`function`&&e instanceof MathMLElement,Co=(e,t)=>{let n=e&&e.to;return L(n)?t?t(n):null:n},wo={name:`Teleport`,__isTeleport:!0,process(e,t,n,r,i,a,o,s,c,l){let{mc:u,pc:d,pbc:f,o:{insert:p,querySelector:m,createText:h,createComment:g,parentNode:_}}=l,v=yo(t.props),{dynamicChildren:y}=t,b=(e,t,n)=>{e.shapeFlag&16&&u(e.children,t,n,i,a,o,s,c)},x=(e=t)=>{let n=yo(e.props),r=e.target=Co(e.props,m),a=ko(r,e,h,p);r&&(o!==`svg`&&xo(r)?o=`svg`:o!==`mathml`&&So(r)&&(o=`mathml`),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=/* @__PURE__ */ new Set)).add(r),n||(b(e,r,a),Oo(e,!1)))},S=e=>{let t=()=>{if(go.get(e)===t){if(go.delete(e),yo(e.props)){let t=_(e.el)||n;b(e,t,e.anchor),Oo(e,!0)}x(e)}};go.set(e,t),kc(t,a)};if(e==null){let e=t.el=h(``),i=t.anchor=h(``);if(p(e,n,r),p(i,n,r),bo(t.props)||a&&a.pendingBranch){S(t);return}v&&(b(t,n,i),Oo(t,!0)),x()}else{t.el=e.el;let r=t.anchor=e.anchor,u=go.get(e);if(u){u.flags|=8,go.delete(e),S(t);return}t.targetStart=e.targetStart;let p=t.target=e.target,h=t.targetAnchor=e.targetAnchor,g=yo(e.props),_=g?n:p,b=g?r:h;if(o===`svg`||xo(p)?o=`svg`:(o===`mathml`||So(p))&&(o=`mathml`),y?(f(e.dynamicChildren,y,_,i,a,o,s),Fc(e,t,!0)):c||d(e,t,_,b,i,a,o,s,!1),v)g?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):To(t,n,r,l,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let e=Co(t.props,m);e&&(t.target=e,To(t,e,null,l,0))}else g&&To(t,p,h,l,1);Oo(t,v)}},remove(e,t,n,{um:r,o:{remove:i}},a){let{shapeFlag:o,children:s,anchor:c,targetStart:l,targetAnchor:u,target:d,props:f}=e,p=yo(f),m=a||!p,h=go.get(e);if(h&&(h.flags|=8,go.delete(e)),d&&(i(l),i(u)),a&&i(c),!h&&(p||d)&&o&16)for(let e=0;e<s.length;e++){let i=s[e];r(i,t,n,m,!!i.dynamicChildren)}},move:To,hydrate:Eo};function To(e,t,n,{o:{insert:r},m:i},a=2){a===0&&(e.targetStart&&r(e.targetStart,t,n),r(e.targetAnchor,t,n),n=e.targetAnchor);let{el:o,anchor:s,shapeFlag:c,children:l,props:u}=e,d=a===2;if(d&&r(o,t,n),!go.has(e)&&(!d||yo(u))&&c&16)for(let e=0;e<l.length;e++)i(l[e],t,n,2);d&&r(s,t,n)}function Eo(e,t,n,r,i,a,{o:{nextSibling:o,parentNode:s,querySelector:c,insert:l,createText:u}},d){function f(e,n){let r=n;for(;r;){if(r&&r.nodeType===8){if(r.data===`teleport start anchor`)t.targetStart=r;else if(r.data===`teleport anchor`){t.targetAnchor=r,e._lpa=t.targetAnchor&&o(t.targetAnchor);break}}r=o(r)}}function p(e,t){t.anchor=d(o(e),t,s(e),n,r,i,a)}let m=t.target=Co(t.props,c),h=yo(t.props);if(m){let c=m._lpa||m.firstChild;t.shapeFlag&16&&(h?(p(e,t),f(m,c),t.targetAnchor||ko(m,t,u,l,s(e)===m?e:null)):(t.anchor=o(e),f(m,c),t.targetAnchor||ko(m,t,u,l),d(c&&o(c),t,m,n,r,i,a))),Oo(t,h)}else h&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}var Do=wo;function Oo(e,t){let n=e.ctx;if(n&&n.ut){let r,i;for(t?(r=e.el,i=e.anchor):(r=e.targetStart,i=e.targetAnchor);r&&r!==i;)r.nodeType===1&&r.setAttribute(`data-v-owner`,n.uid),r=r.nextSibling;n.ut()}}function ko(e,t,n,r,i=null){let a=t.targetStart=n(``),o=t.targetAnchor=n(``);return a[_o]=o,e&&(r(a,e,i),r(o,e,i)),o}var Ao=/* @__PURE__ */ Symbol(`_leaveCb`),jo=/* @__PURE__ */ Symbol(`_enterCb`);function Mo(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:/* @__PURE__ */ new Map};return cs(()=>{e.isMounted=!0}),ds(()=>{e.isUnmounting=!0}),e}var No=[Function,Array],Po={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:No,onEnter:No,onAfterEnter:No,onEnterCancelled:No,onBeforeLeave:No,onLeave:No,onAfterLeave:No,onLeaveCancelled:No,onBeforeAppear:No,onAppear:No,onAfterAppear:No,onAppearCancelled:No},Fo={name:`BaseTransition`,props:Po,setup(e,{slots:t}){let n=Sl(),r=Mo();return()=>{let i=t.default&&Uo(t.default(),!0),a=i&&i.length?Io(i):n.subTree?dl():void 0;if(!a)return;let o=/* @__PURE__ */ W(e),{mode:s}=o;if(r.isLeaving)return Bo(a);let c=Vo(a);if(!c)return Bo(a);let l=zo(c,o,r,n);c.type!==Y&&Ho(c,l);let u=n.subTree&&Vo(n.subTree);if(u&&u.type!==Y&&!nl(u,c)&&Wo(n.subTree)){let e=zo(u,o,r,n);if(Ho(u,e),s===`out-in`&&c.type!==Y)return r.isLeaving=!0,e.afterLeave=()=>{if(r.isLeaving=!1,!(n.job.flags&8)){if(n.effect.flags&2){let e=()=>{n.job.flags&8||n.update()};e.i=n,Wa(e)}else n.update()}delete e.afterLeave,u=void 0},Bo(a);s===`in-out`&&c.type!==Y?e.delayLeave=(e,t,n)=>{let i=Ro(r,u);i[String(u.key)]=u,e[Ao]=()=>{t(),e[Ao]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{n(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&=void 0;return a}}};function Io(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==Y){t=n;break}}return t}var Lo=Fo;function Ro(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=/* @__PURE__ */ Object.create(null),n.set(t.type,r)),r}function zo(e,t,n,r){let{appear:i,mode:a,persisted:o=!1,onBeforeEnter:s,onEnter:c,onAfterEnter:l,onEnterCancelled:u,onBeforeLeave:d,onLeave:f,onAfterLeave:p,onLeaveCancelled:m,onBeforeAppear:h,onAppear:g,onAfterAppear:_,onAppearCancelled:v}=t,y=String(e.key),b=Ro(n,e),x=(e,t)=>{e&&Ma(e,r,9,t)},S=(e,t)=>{let n=t[1];x(e,t),F(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},C={mode:a,persisted:o,beforeEnter(t){let r=s;if(!n.isMounted){if(i)r=h||s;else return}t[Ao]&&t[Ao](!0);let a=b[y];if(a&&nl(e,a)){let e=a.el[Ao];if(!e){let t=Wo(a);e=t&&t.el[Ao]}e&&e()}x(r,[t])},enter(t){if(b[y]===e)return;let r=c,a=l,o=u;if(!n.isMounted){if(i)r=g||c,a=_||l,o=v||u;else return}let s=!1;t[jo]=e=>{s||(s=!0,x(e?o:a,[t]),C.delayedLeave&&C.delayedLeave(),t[jo]=void 0)};let d=t[jo].bind(null,!1);r?S(r,[t,d]):d()},leave(t,r){let i=String(e.key);if(t[jo]&&t[jo](!0),n.isUnmounting)return r();x(d,[t]);let a=!1;t[Ao]=n=>{a||(a=!0,r(),x(n?m:p,[t]),t[Ao]=void 0,b[i]===e&&delete b[i])};let o=t[Ao].bind(null,!1);b[i]=e,f?S(f,[t,o]):o()},clone(e){let i=zo(e,t,n,r);return i.afterLeave=()=>{C.afterLeave&&C.afterLeave()},i.delayLeave=(e,t,n)=>{C.delayLeave?C.delayLeave(e,t,n):n()},i.delayedLeave=()=>{C.delayedLeave&&C.delayedLeave()},i}};return C}function Bo(e){if(es(e))return e=ll(e),e.children=null,e}function Vo(e){if(!es(e))return vo(e.type)&&e.children?Io(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&I(n.default))return n.default()}}function Ho(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;Ho(vo(n.type)&&Vo(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&Ho(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===Uc&&F(e.children)){let n=ic(e.children,!1);n&&Ho(n,t)}}function Uo(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===Uc?(o.patchFlag&128&&i++,r=r.concat(Uo(o.children,t,s))):(t||o.type!==Y)&&r.push(s==null?o:ll(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function Wo(e){if(e.component)return Wo(e.component.subTree);if(e.type===Uc){let t=F(e.children)&&ic(e.children,!1);return t?Wo(t):void 0}if(e.type!==Y)return e}// @__NO_SIDE_EFFECTS__
function Go(e,t){return I(e)?/* @__PURE__ */ N({name:e.name},t,{setup:e}):e}function Ko(){let e=Sl();return e?(e.appContext.config.idPrefix||`v`)+`-`+e.ids[0]+e.ids[1]++:``}function qo(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function Jo(e){let t=Sl(),n=/* @__PURE__ */ K(null);if(t){let r=t.refs===M?t.refs={}:t.refs;Object.defineProperty(r,e,{enumerable:!0,get:()=>n.value,set:e=>n.value=e})}return n}function Yo(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var Xo=/* @__PURE__ */ new WeakMap;function Zo(e,t,n,r,i=!1){if(F(e)){e.forEach((e,a)=>Zo(e,t&&(F(t)?t[a]:t),n,r,i));return}if($o(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Zo(e,t,n,r.component.subTree);return}let a=r.shapeFlag&4?Il(r.component):r.el,o=i?null:a,{i:s,r:c}=e,l=t&&t.r,u=s.refs===M?s.refs={}:s.refs,d=s.setupState,f=/* @__PURE__ */ W(d),p=d===M?Wn:e=>!Yo(u,e)&&P(f,e),m=(e,t)=>!(t&&Yo(u,t));if(l!=null&&l!==c){if(Qo(t),L(l))u[l]=null,p(l)&&(d[l]=null);else if(/* @__PURE__ */ G(l)){let e=t;m(l,e.k)&&(l.value=null),e.k&&(u[e.k]=null)}}if(I(c))ja(c,s,12,[o,u]);else{let t=L(c),r=/* @__PURE__ */ G(c);if(t||r){let s=()=>{if(e.f){let n=t?p(c)?d[c]:u[c]:m(c)||!e.k?c.value:u[e.k];if(i)F(n)&&qn(n,a);else if(F(n))n.includes(a)||n.push(a);else if(t)u[c]=[a],p(c)&&(d[c]=u[c]);else{let t=[a];m(c,e.k)&&(c.value=t),e.k&&(u[e.k]=t)}}else t?(u[c]=o,p(c)&&(d[c]=o)):r&&(m(c,e.k)&&(c.value=o),e.k&&(u[e.k]=o))};if(o){let t=()=>{s(),Xo.delete(e)};t.id=-1,Xo.set(e,t),kc(t,n)}else Qo(e),s()}}}function Qo(e){let t=Xo.get(e);t&&(t.flags|=8,Xo.delete(e))}_r().requestIdleCallback,_r().cancelIdleCallback;var $o=e=>!!e.type.__asyncLoader,es=e=>e.type.__isKeepAlive;function ts(e,t){rs(e,`a`,t)}function ns(e,t){rs(e,`da`,t)}function rs(e,t,n=xl){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(as(t,r,n),n){let e=n.parent;for(;e&&e.parent;)es(e.parent.vnode)&&is(r,t,n,e),e=e.parent}}function is(e,t,n,r){let i=as(t,e,r,!0),a=as(`um`,()=>qn(r[t],i),n);a.flags=16}function as(e,t,n=xl,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{ni();let i=Tl(n),a=Ma(t,n,e,r);return i(),ri(),a};return r?i.unshift(a):i.push(a),a}}var os=e=>(t,n=xl)=>{Ol&&e!==`sp`||as(e,(...e)=>t(...e),n)},ss=os(`bm`),cs=os(`m`),ls=os(`bu`),us=os(`u`),ds=os(`bum`),fs=os(`um`),ps=os(`sp`),ms=os(`rtg`),hs=os(`rtc`);function gs(e,t=xl){as(`ec`,e,t)}var _s=`components`,vs=/* @__PURE__ */ Symbol.for(`v-ndc`);function ys(e){return L(e)?bs(_s,e,!1)||e:e||vs}function bs(e,t,n=!0,r=!1){let i=J||xl;if(i){let n=i.type;if(e===_s){let e=Ll(n,!1);if(e&&(e===t||e===z(t)||e===ur(z(t))))return n}let a=xs(i[e]||n[e],t)||xs(i.appContext[e],t);return!a&&r?n:a}}function xs(e,t){return e&&(e[t]||e[z(t)]||e[ur(z(t))])}function Ss(e,t,n,r){let i,a=n&&n[r],o=F(e);if(o||L(e)){let n=o&&/* @__PURE__ */ na(e),r=!1,s=!1;n&&(r=!/* @__PURE__ */ ia(e),s=/* @__PURE__ */ ra(e),e=gi(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?ca(sa(e[n])):sa(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(R(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}function Cs(e,t){for(let n=0;n<t.length;n++){let r=t[n];if(F(r))for(let t=0;t<r.length;t++)e[r[t].name]=r[t].fn;else r&&(e[r.name]=r.key?(...e)=>{let t=r.fn(...e);return t&&(t.key=r.key),t}:r.fn)}return e}function ws(e,t,n,r,i,a){if(n??={},J.ce||J.parent&&$o(J.parent)&&J.parent.ce){let e=a!=null&&n.key==null?N({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),Jc(),el(Uc,null,[ol(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let s=Kc.length;Jc();let c;try{let i=o&&Ts(o(n)),s=n.key||a||i&&i.key;c=el(Uc,{key:(s&&!Qn(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=Kc.length;e>s;e--)Yc();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&c.scopeId&&(c.slotScopeIds=[c.scopeId+`-s`]),c}function Ts(e){return e.some(e=>!tl(e)||!(e.type===Y||e.type===Uc&&!Ts(e.children)))?e:null}var Es=e=>e?Dl(e)?Il(e):Es(e.parent):null,Ds=/* @__PURE__ */ N(/* @__PURE__ */ Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Es(e.parent),$root:e=>Es(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Ls(e),$forceUpdate:e=>e.f||=()=>{Wa(e.update)},$nextTick:e=>e.n||=Ha.bind(e.proxy),$watch:e=>mo.bind(e)}),Os=(e,t)=>e!==M&&!e.__isScriptSetup&&P(e,t),ks={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:r,data:i,props:a,accessCache:o,type:s,appContext:c}=e;if(t[0]!==`$`){let e=o[t];if(e!==void 0)switch(e){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return a[t]}else if(Os(r,t))return o[t]=1,r[t];else if(i!==M&&P(i,t))return o[t]=2,i[t];else if(P(a,t))return o[t]=3,a[t];else if(n!==M&&P(n,t))return o[t]=4,n[t];else Ms&&(o[t]=0)}let l=Ds[t],u,d;if(l)return t===`$attrs`&&U(e.attrs,`get`,``),l(e);if((u=s.__cssModules)&&(u=u[t]))return u;if(n!==M&&P(n,t))return o[t]=4,n[t];if(d=c.config.globalProperties,P(d,t))return d[t]},set({_:e},t,n){let{data:r,setupState:i,ctx:a}=e;return Os(i,t)?(i[t]=n,!0):r!==M&&P(r,t)?(r[t]=n,!0):P(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,props:a,type:o}},s){let c;return!!(n[s]||e!==M&&s[0]!==`$`&&P(e,s)||Os(t,s)||P(a,s)||P(r,s)||P(Ds,s)||P(i.config.globalProperties,s)||(c=o.__cssModules)&&c[s])},defineProperty(e,t,n){return n.get==null?P(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function As(e){return F(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}function js(e,t){return!e||!t?e||t:F(e)&&F(t)?e.concat(t):N({},As(e),As(t))}var Ms=!0;function Ns(e){let t=Ls(e),n=e.proxy,r=e.ctx;Ms=!1,t.beforeCreate&&Fs(t.beforeCreate,e,`bc`);let{data:i,computed:a,methods:o,watch:s,provide:c,inject:l,created:u,beforeMount:d,mounted:f,beforeUpdate:p,updated:m,activated:h,deactivated:g,beforeDestroy:_,beforeUnmount:v,destroyed:y,unmounted:b,render:x,renderTracked:S,renderTriggered:C,errorCaptured:w,serverPrefetch:T,expose:E,inheritAttrs:D,components:ee,directives:te,filters:ne}=t;if(l&&Ps(l,r,null),o)for(let e in o){let t=o[e];I(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);R(t)&&(e.data=/* @__PURE__ */ Zi(t))}if(Ms=!0,a)for(let e in a){let t=a[e],i=X({get:I(t)?t.bind(n,n):I(t.get)?t.get.bind(n,n):Un,set:!I(t)&&I(t.set)?t.set.bind(n):Un});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e})}if(s)for(let e in s)Is(s[e],r,n,e);if(c){let e=I(c)?c.call(n):c;Reflect.ownKeys(e).forEach(t=>{io(t,e[t])})}u&&Fs(u,e,`c`);function O(e,t){F(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(O(ss,d),O(cs,f),O(ls,p),O(us,m),O(ts,h),O(ns,g),O(gs,w),O(hs,S),O(ms,C),O(ds,v),O(fs,b),O(ps,T),F(E)){if(E.length){let t=e.exposed||={};E.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}x&&e.render===Un&&(e.render=x),D!=null&&(e.inheritAttrs=D),ee&&(e.components=ee),te&&(e.directives=te),T&&qo(e)}function Ps(e,t,n=Un){F(e)&&(e=Hs(e));for(let n in e){let r=e[n],i;i=R(r)?`default`in r?ao(r.from||n,r.default,!0):ao(r.from||n):ao(r),/* @__PURE__ */ G(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function Fs(e,t,n){Ma(F(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Is(e,t,n,r){let i=r.includes(`.`)?ho(n,r):()=>n[r];if(L(e)){let n=t[e];I(n)&&fo(i,n)}else if(I(e))fo(i,e.bind(n));else if(R(e)){if(F(e))e.forEach(e=>Is(e,t,n,r));else{let r=I(e.handler)?e.handler.bind(n):t[e.handler];I(r)&&fo(i,r,e)}}}function Ls(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Rs(c,e,o,!0)),Rs(c,t,o)),R(t)&&a.set(t,c),c}function Rs(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Rs(e,a,n,!0),i&&i.forEach(t=>Rs(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=zs[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var zs={data:Bs,props:Gs,emits:Gs,methods:Ws,computed:Ws,beforeCreate:Us,created:Us,beforeMount:Us,mounted:Us,beforeUpdate:Us,updated:Us,beforeDestroy:Us,beforeUnmount:Us,destroyed:Us,unmounted:Us,activated:Us,deactivated:Us,errorCaptured:Us,serverPrefetch:Us,components:Ws,directives:Ws,watch:Ks,provide:Bs,inject:Vs};function Bs(e,t){return t?e?function(){return N(I(e)?e.call(this,this):e,I(t)?t.call(this,this):t)}:t:e}function Vs(e,t){return Ws(Hs(e),Hs(t))}function Hs(e){if(F(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Us(e,t){return e?[...new Set([].concat(e,t))]:t}function Ws(e,t){return e?N(/* @__PURE__ */ Object.create(null),e,t):t}function Gs(e,t){return e?F(e)&&F(t)?[.../* @__PURE__ */ new Set([...e,...t])]:N(/* @__PURE__ */ Object.create(null),As(e),As(t??{})):t}function Ks(e,t){if(!e)return t;if(!t)return e;let n=N(/* @__PURE__ */ Object.create(null),e);for(let r in t)n[r]=Us(e[r],t[r]);return n}function qs(){return{app:null,config:{isNativeTag:Wn,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:/* @__PURE__ */ Object.create(null),optionsCache:/* @__PURE__ */ new WeakMap,propsCache:/* @__PURE__ */ new WeakMap,emitsCache:/* @__PURE__ */ new WeakMap}}var Js=0;function Ys(e,t){return function(n,r=null){I(n)||(n=N({},n)),r!=null&&!R(r)&&(r=null);let i=qs(),a=/* @__PURE__ */ new WeakSet,o=[],s=!1,c=i.app={_uid:Js++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Bl,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&I(e.install)?(a.add(e),e.install(c,...t)):I(e)&&(a.add(e),e(c,...t))),c},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),c},component(e,t){return t?(i.components[e]=t,c):i.components[e]},directive(e,t){return t?(i.directives[e]=t,c):i.directives[e]},mount(a,o,l){if(!s){let u=c._ceVNode||ol(n,r);return u.appContext=i,l===!0?l=`svg`:l===!1&&(l=void 0),o&&t?t(u,a):e(u,a,l),s=!0,c._container=a,a.__vue_app__=c,Il(u.component)}},onUnmount(e){o.push(e)},unmount(){s&&(Ma(o,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return i.provides[e]=t,c},runWithContext(e){let t=Xs;Xs=c;try{return e()}finally{Xs=t}}};return c}}var Xs=null;function Zs(e,t,n=M){let r=Sl(),i=z(t),a=lr(t),o=Qs(e,i),s=_a((o,s)=>{let c,l=M,u;return uo(()=>{let t=e[i];B(c,t)&&(c=t,s())}),{get(){return o(),n.get?n.get(c):c},set(e){let o=n.set?n.set(e):e;if(!B(o,c)&&!(l!==M&&B(e,l)))return;let d=r.vnode.props,f=!!(d&&(t in d||i in d||a in d)&&(`onUpdate:${t}`in d||`onUpdate:${i}`in d||`onUpdate:${a}`in d));f||(c=e,s()),r.emit(`update:${t}`,o),B(e,l)&&(B(e,o)&&!B(o,u)||f&&l!==M&&!B(o,c))&&s(),l=e,u=o}}});return s[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?o||M:s,done:!1}:{done:!0}}}},s}var Qs=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${z(t)}Modifiers`]||e[`${lr(t)}Modifiers`];function $s(e,t,...n){if(e.isUnmounted)return;let r=e.vnode.props||M,i=n,a=t.startsWith(`update:`),o=a&&Qs(r,t.slice(7));o&&(o.trim&&(i=n.map(e=>L(e)?e.trim():e)),o.number&&(i=i.map(mr)));let s,c=r[s=dr(t)]||r[s=dr(z(t))];!c&&a&&(c=r[s=dr(lr(t))]),c&&Ma(c,e,6,i);let l=r[s+`Once`];if(l){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,Ma(l,e,6,i)}}var ec=/* @__PURE__ */ new WeakMap;function tc(e,t,n=!1){let r=n?ec:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},s=!1;if(!I(e)){let r=e=>{let n=tc(e,t,!0);n&&(s=!0,N(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!s?(R(e)&&r.set(e,null),null):(F(a)?a.forEach(e=>o[e]=null):N(o,a),R(e)&&r.set(e,o),o)}function nc(e,t){return!e||!Gn(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),P(e,t[0].toLowerCase()+t.slice(1))||P(e,lr(t))||P(e,t))}function rc(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:o,attrs:s,emit:c,render:l,renderCache:u,props:d,data:f,setupState:p,ctx:m,inheritAttrs:h}=e,g=eo(e),_,v;try{if(n.shapeFlag&4){let e=i||r,t=e;_=fl(l.call(t,e,u,d,p,f,m)),v=s}else{let e=t;_=fl(e.length>1?e(d,{attrs:s,slots:o,emit:c}):e(d,null)),v=t.props?s:ac(s)}}catch(t){Kc.length=0,Na(t,e,1),_=ol(Y)}let y=_;if(v&&h!==!1){let e=Object.keys(v),{shapeFlag:t}=y;e.length&&t&7&&(a&&e.some(Kn)&&(v=oc(v,a)),y=ll(y,v,!1,!0))}return n.dirs&&(y=ll(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(n.dirs):n.dirs),n.transition&&Ho(vo(y.type)&&Vo(y)||y,n.transition),_=y,eo(g),_}function ic(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(tl(r)){if(r.type!==Y||r.children===`v-if`){if(n)return;n=r}}else return}return n}var ac=e=>{let t;for(let n in e)(n===`class`||n===`style`||Gn(n))&&((t||={})[n]=e[n]);return t},oc=(e,t)=>{let n={};for(let r in e)Kn(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function sc(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?cc(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(lc(o,r,n)&&!nc(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||cc(r,o,l):!!o;return!1}function cc(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!P(e,a)||lc(t,e,a)&&!nc(n,a))return!0}return!1}function lc(e,t,n){let r=e[n],i=t[n];return n===`style`&&R(r)&&R(i)?!Ar(r,i):r!==i}function uc({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var dc={},fc=()=>Object.create(dc),pc=e=>Object.getPrototypeOf(e)===dc;function mc(e,t,n,r=!1){let i={},a=fc();e.propsDefaults=/* @__PURE__ */ Object.create(null),gc(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:/* @__PURE__ */ Qi(i):e.type.props?i:a,e.attrs=a}function hc(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=/* @__PURE__ */ W(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(nc(e.emitsOptions,o))continue;let u=t[o];if(c){if(P(a,o))u!==a[o]&&(a[o]=u,l=!0);else{let t=z(o);i[t]=_c(c,s,t,u,e,!1)}}else u!==a[o]&&(a[o]=u,l=!0)}}}else{gc(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(P(t,a)||(r=lr(a))!==a&&P(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=_c(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&P(t,e)||(delete a[e],l=!0)}l&&pi(e.attrs,`set`,``)}function gc(e,t,n,r){let[i,a]=e.propsOptions,o=!1,s;if(t)for(let c in t){if(ar(c))continue;let l=t[c],u;i&&P(i,u=z(c))?!a||!a.includes(u)?n[u]=l:(s||={})[u]=l:nc(e.emitsOptions,c)||c in r&&l===r[c]||(r[c]=l,o=!0)}if(a){let t=/* @__PURE__ */ W(n),r=s||M;for(let o=0;o<a.length;o++){let s=a[o];n[s]=_c(i,t,s,r[s],e,!P(r,s))}}return o}function _c(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=P(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&I(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=Tl(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===lr(n))&&(r=!0))}return r}var vc=/* @__PURE__ */ new WeakMap;function yc(e,t,n=!1){let r=n?vc:t.propsCache,i=r.get(e);if(i)return i;let a=e.props,o={},s=[],c=!1;if(!I(e)){let r=e=>{c=!0;let[n,r]=yc(e,t,!0);N(o,n),r&&s.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!a&&!c)return R(e)&&r.set(e,Hn),Hn;if(F(a))for(let e=0;e<a.length;e++){let t=z(a[e]);bc(t)&&(o[t]=M)}else if(a)for(let e in a){let t=z(e);if(bc(t)){let n=a[e],r=o[t]=F(n)||I(n)?{type:n}:N({},n),i=r.type,c=!1,l=!0;if(F(i))for(let e=0;e<i.length;++e){let t=i[e],n=I(t)&&t.name;if(n===`Boolean`){c=!0;break}n===`String`&&(l=!1)}else c=I(i)&&i.name===`Boolean`;r[0]=c,r[1]=l,(c||P(r,`default`))&&s.push(t)}}let l=[o,s];return R(e)&&r.set(e,l),l}function bc(e){return e[0]!==`$`&&!ar(e)}var xc=e=>e===`_`||e===`_ctx`||e===`$stable`,Sc=e=>F(e)?e.map(fl):[fl(e)],Cc=(e,t,n)=>{if(t._n)return t;let r=to((...e)=>Sc(t(...e)),n);return r._c=!1,r},wc=(e,t,n)=>{let r=e._ctx;for(let n in e){if(xc(n))continue;let i=e[n];if(I(i))t[n]=Cc(n,i,r);else if(i!=null){let e=Sc(i);t[n]=()=>e}}},Tc=(e,t)=>{let n=Sc(t);e.slots.default=()=>n},Ec=(e,t,n)=>{for(let r in t)(n||!xc(r))&&(e[r]=t[r])},Dc=(e,t,n)=>{let r=e.slots=fc();if(e.vnode.shapeFlag&32){let e=t._;e?(Ec(r,t,n),n&&pr(r,`_`,e,!0)):wc(t,r)}else t&&Tc(e,t)},Oc=(e,t,n)=>{let{vnode:r,slots:i}=e,a=!0,o=M;if(r.shapeFlag&32){let e=t._;e?n&&e===1?a=!1:Ec(i,t,n):(a=!t.$stable,wc(t,i)),o=t}else t&&(Tc(e,t),o={default:1});if(a)for(let e in i)!xc(e)&&o[e]==null&&delete i[e]},kc=Hc;function Ac(e){return jc(e)}function jc(e,t){let n=_r();n.__VUE__=!0;let{insert:r,remove:i,patchProp:a,createElement:o,createText:s,createComment:c,setText:l,setElementText:u,parentNode:d,nextSibling:f,setScopeId:p=Un,insertStaticContent:m}=e,h=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!nl(e,t)&&(r=pe(e),le(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===Hn&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case Wc:g(e,t,n,r);break;case Y:_(e,t,n,r);break;case Gc:e??v(t,n,r,o);break;case Uc:ee(e,t,n,r,i,a,o,s,c);break;default:d&1?x(e,t,n,r,i,a,o,s,c):d&6?te(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,he)}u!=null&&i?Zo(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&Zo(e.ref,null,a,e,!0)},g=(e,t,n,i)=>{if(e==null)r(t.el=s(t.children),n,i);else{let n=t.el=e.el;t.children!==e.children&&l(n,t.children)}},_=(e,t,n,i)=>{e==null?r(t.el=c(t.children||``),n,i):t.el=e.el},v=(e,t,n,r)=>{[e.el,e.anchor]=m(e.children,t,n,r,e.el,e.anchor)},y=({el:e,anchor:t},n,i)=>{let a;for(;e&&e!==t;)a=f(e),r(e,n,i),e=a;r(t,n,i)},b=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=f(e),i(e),e=n;i(t)},x=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)S(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),T(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},S=(e,t,n,i,s,c,l,d)=>{let f,p,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(f=e.el=o(e.type,c,m&&m.is,m),h&8?u(f,e.children):h&16&&w(e.children,f,null,i,s,Mc(e,c),l,d),_&&ro(e,null,i,`created`),C(f,e,e.scopeId,l,i),m){for(let e in m)e!==`value`&&!ar(e)&&a(f,e,null,m[e],c,i);`value`in m&&a(f,`value`,null,m.value,c),(p=m.onVnodeBeforeMount)&&gl(p,i,e)}_&&ro(e,null,i,`beforeMount`);let v=Pc(s,g);v?g.beforeEnter(f):g&&!g.persisted&&(f[Vc]=!0),r(f,t,n),((p=m&&m.onVnodeMounted)||v||_)&&kc(()=>{try{p&&gl(p,i,e),v&&g.enter(f),_&&ro(e,null,i,`mounted`)}finally{}},s)},C=(e,t,n,r,i)=>{if(n&&p(e,n),r)for(let t=0;t<r.length;t++)p(e,r[t]);if(i){let n=i.subTree;if(t===n||Bc(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;C(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},w=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?pl(e[l]):fl(e[l]);h(null,c,t,n,r,i,a,o,s)}},T=(e,t,n,r,i,o,s)=>{let c=t.el=e.el,{patchFlag:l,dynamicChildren:d,dirs:f}=t;l|=e.patchFlag&16;let p=e.props||M,m=t.props||M,h;if(n&&Nc(n,!1),(h=m.onVnodeBeforeUpdate)&&gl(h,n,t,e),f&&ro(t,e,n,`beforeUpdate`),n&&Nc(n,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(l=0,s=!1,d=null),(p.innerHTML&&m.innerHTML==null||p.textContent&&m.textContent==null)&&u(c,``),d?E(e.dynamicChildren,d,c,n,r,Mc(t,i),o):s||ae(e,t,c,null,n,r,Mc(t,i),o,!1),l>0){if(l&16)D(c,p,m,n,i);else if(l&2&&p.class!==m.class&&a(c,`class`,null,m.class,i),l&4&&a(c,`style`,p.style,m.style,i),l&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],o=p[r],s=m[r];(s!==o||r===`value`)&&a(c,r,o,s,i,n)}}l&1&&e.children!==t.children&&u(c,t.children)}else!s&&d==null&&D(c,p,m,n,i);((h=m.onVnodeUpdated)||f)&&kc(()=>{h&&gl(h,n,t,e),f&&ro(t,e,n,`updated`)},r)},E=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||zc(c),f=u&&(c.type===Uc||!nl(c,l)||c.shapeFlag&198)?d(u):n;h(c,l,f,null,r,i,a,o,!0)}},D=(e,t,n,r,i)=>{if(t!==n){if(t!==M)for(let o in t)!ar(o)&&!(o in n)&&a(e,o,t[o],null,i,r);for(let o in n){if(ar(o))continue;let s=n[o],c=t[o];s!==c&&o!==`value`&&a(e,o,c,s,i,r)}`value`in n&&a(e,`value`,t.value,n.value,i)}},ee=(e,t,n,i,a,o,c,l,u)=>{let d=t.el=e?e.el:s(``),f=t.anchor=e?e.anchor:s(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(l=l?l.concat(h):h),e==null?(r(d,n,i),r(f,n,i),w(t.children||[],n,f,a,o,c,l,u)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(E(e.dynamicChildren,m,n,a,o,c,l),(t.key!=null||a&&t===a.subTree)&&Fc(e,t,!0)):ae(e,t,n,f,a,o,c,l,u)},te=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):ne(t,n,r,i,a,o,c):O(e,t,c)},ne=(e,t,n,r,i,a,o)=>{let s=e.component=bl(e,r,i);if(es(e)&&(s.ctx.renderer=he),kl(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,re,o,a),!e.el){let r=s.subTree=ol(Y);_(null,r,t,n),e.placeholder=r.el}}else re(s,e,t,n,i,a,o)},O=(e,t,n)=>{let r=t.component=e.component;if(sc(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,ie(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},re=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=Lc(e);if(n){t&&(t.el=c.el,ie(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?kc(t,i):l())};t.flags=48,kc(t,i)});return}}let u=t,f;Nc(e,!1),t?(t.el=c.el,ie(e,t,o)):t=c,n&&fr(n),(f=t.props&&t.props.onVnodeBeforeUpdate)&&gl(f,s,t,c),Nc(e,!0);let p=rc(e),m=e.subTree;e.subTree=p,h(m,p,d(m.el||zc(m)),pe(m),e,i,a),t.el=p.el,u===null&&uc(e,p.el),r&&kc(r,i),(f=t.props&&t.props.onVnodeUpdated)&&kc(()=>gl(f,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=$o(t);if(Nc(e,!1),l&&fr(l),!m&&(o=c&&c.onVnodeBeforeMount)&&gl(o,d,t),Nc(e,!0),s&&_e){let t=()=>{e.subTree=rc(e),_e(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=rc(e);h(null,o,n,r,e,i,a),t.el=o.el}if(u&&kc(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;kc(()=>gl(o,d,e),i)}(t.shapeFlag&256||d&&$o(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&kc(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Vr(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>Wa(u),Nc(e,!0),l()},ie=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,hc(e,t.props,r,n),Oc(e,t.children,n),ni(),qa(e),ri()},ae=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,d=e?e.shapeFlag:0,f=t.children,{patchFlag:p,shapeFlag:m}=t;if(p>0){if(p&128){se(l,f,n,r,i,a,o,s,c);return}if(p&256){oe(l,f,n,r,i,a,o,s,c);return}}m&8?(d&16&&k(l,i,a),f!==l&&u(n,f)):d&16?m&16?se(l,f,n,r,i,a,o,s,c):k(l,i,a,!0):(d&8&&u(n,``),m&16&&w(f,n,r,i,a,o,s,c))},oe=(e,t,n,r,i,a,o,s,c)=>{e||=Hn,t||=Hn;let l=e.length,u=t.length,d=Math.min(l,u),f=0;for(;f<d;f++){let r=t[f]=c?pl(t[f]):fl(t[f]);h(e[f],r,n,null,i,a,o,s,c)}l>u?k(e,i,a,!0,!1,d):w(t,n,r,i,a,o,s,c,d)},se=(e,t,n,r,i,a,o,s,c)=>{let l=0,u=t.length,d=e.length-1,f=u-1;for(;l<=d&&l<=f;){let r=e[l],u=t[l]=c?pl(t[l]):fl(t[l]);if(nl(r,u))h(r,u,n,null,i,a,o,s,c);else break;l++}for(;l<=d&&l<=f;){let r=e[d],l=t[f]=c?pl(t[f]):fl(t[f]);if(nl(r,l))h(r,l,n,null,i,a,o,s,c);else break;d--,f--}if(l>d){if(l<=f){let e=f+1,d=e<u?t[e].el:r;for(;l<=f;)h(null,t[l]=c?pl(t[l]):fl(t[l]),n,d,i,a,o,s,c),l++}}else if(l>f)for(;l<=d;)le(e[l],i,a,!0),l++;else{let p=l,m=l,g=/* @__PURE__ */ new Map;for(l=m;l<=f;l++){let e=t[l]=c?pl(t[l]):fl(t[l]);e.key!=null&&g.set(e.key,l)}let _,v=0,y=f-m+1,b=!1,x=0,S=Array(y);for(l=0;l<y;l++)S[l]=0;for(l=p;l<=d;l++){let r=e[l];if(v>=y){le(r,i,a,!0);continue}let u;if(r.key!=null)u=g.get(r.key);else for(_=m;_<=f;_++)if(S[_-m]===0&&nl(r,t[_])){u=_;break}u===void 0?le(r,i,a,!0):(S[u-m]=l+1,u>=x?x=u:b=!0,h(r,t[u],n,null,i,a,o,s,c),v++)}let C=b?Ic(S):Hn;for(_=C.length-1,l=y-1;l>=0;l--){let e=m+l,d=t[e],f=t[e+1],p=e+1<u?f.el||zc(f):r;S[l]===0?h(null,d,n,p,i,a,o,s,c):b&&(_<0||l!==C[_]?ce(d,n,p,2):_--)}}},ce=(e,t,n,a,o=null)=>{let{el:s,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)ce(e.component.subTree,t,n,a);else if(d&128)e.suspense.move(t,n,a);else if(d&64)c.move(e,t,n,he);else if(c===Uc){r(s,t,n);for(let e=0;e<u.length;e++)ce(u[e],t,n,a);r(e.anchor,t,n)}else if(c===Gc)y(e,t,n);else if(a!==2&&d&1&&l){if(a===0)l.persisted&&!s[Ao]?r(s,t,n):(l.beforeEnter(s),r(s,t,n),kc(()=>l.enter(s),o));else{let{leave:a,delayLeave:o,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?i(s):r(s,t,n)},d=()=>{let e=s._isLeaving||!!s[Ao];s._isLeaving&&s[Ao](!0),l.persisted&&!e?u():a(s,()=>{u(),c&&c()})};o?o(s,u,d):d()}}else r(s,t,n)},le=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(ni(),Zo(s,null,n,e,!0),ri()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!$o(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&gl(_,t,e),u&6)fe(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&ro(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,he,r):l&&!l.hasOnce&&(a!==Uc||d>0&&d&64)?k(l,t,n,!1,!0):(a===Uc&&d&384||!i&&u&16)&&k(c,t,n),r&&ue(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&kc(()=>{_&&gl(_,t,e),h&&ro(e,null,t,`unmounted`),v&&(e.el=null)},n)},ue=e=>{let{type:t,el:n,anchor:r,transition:a}=e,o=t===Uc;if(o&&!a){de(n,r);return}if(t===Gc){b(e),a&&!a.persisted&&a.afterLeave&&a.afterLeave();return}let s=o?Wo(e):e,c=()=>{o?d(n)&&de(n,r):i(n),a&&!a.persisted&&a.afterLeave&&a.afterLeave()};if(s&&s.shapeFlag&1&&a&&!a.persisted){let{leave:e,delayLeave:t}=a,n=s.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},de=(e,t)=>{let n;for(;e!==t;)n=f(e),i(e),e=n;i(t)},fe=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;Rc(c),Rc(l),r&&fr(r),i.stop(),a?(a.flags|=8,le(o,e,t,n)):o&&(o.transition=e.vnode.transition,le(o,e,t,n)),s&&kc(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,kc(u,t)},k=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)le(e[o],t,n,r,i)},pe=e=>{if(e.shapeFlag&6)return pe(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=f(e.anchor||e.el),n=t&&t[_o];return n?f(n):t},me=(e,t,n)=>{Xa(()=>{e==null?t._vnode&&le(t._vnode,null,null,!0):h(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:yl())},he={p:h,um:le,m:ce,r:ue,mt:ne,mc:w,pc:ae,pbc:E,n:pe,o:e},ge,_e;return t&&([ge,_e]=t(he)),{render:me,hydrate:ge,createApp:Ys(me,ge)}}function Mc({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function Nc({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Pc(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Fc(e,t,n=!1){let r=e.children,i=t.children;if(F(r)&&F(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=pl(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Fc(t,a)),a.type===Wc&&(a.patchFlag===-1&&(a=i[e]=pl(a)),a.el=t.el),a.type===Y&&!a.el&&(a.el=t.el)}}function Ic(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function Lc(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Lc(t)}function Rc(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function zc(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return zc(t.subTree);let n=e.suspense;return n&&n.activeBranch?zc(n.activeBranch):null}var Bc=e=>e.__isSuspense,Vc=/* @__PURE__ */ Symbol(`_deferredEnter`);function Hc(e,t){t&&t.pendingBranch?F(e)?t.effects.push(...e):t.effects.push(e):Ka(e)}var Uc=/* @__PURE__ */ Symbol.for(`v-fgt`),Wc=/* @__PURE__ */ Symbol.for(`v-txt`),Y=/* @__PURE__ */ Symbol.for(`v-cmt`),Gc=/* @__PURE__ */ Symbol.for(`v-stc`),Kc=[],qc=null;function Jc(e=!1){Kc.push(qc=e?null:[])}function Yc(){Kc.pop(),qc=Kc[Kc.length-1]||null}var Xc=1;function Zc(e,t=!1){Xc+=e,e<0&&qc&&t&&(qc.hasOnce=!0)}function Qc(e){return e.dynamicChildren=Xc>0?qc||Hn:null,Yc(),Xc>0&&qc&&qc.push(e),e}function $c(e,t,n,r,i,a){return Qc(al(e,t,n,r,i,a,!0))}function el(e,t,n,r,i){return Qc(ol(e,t,n,r,i,!0))}function tl(e){return e?e.__v_isVNode===!0:!1}function nl(e,t){return e.type===t.type&&e.key===t.key}var rl=({key:e})=>e??null,il=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:L(e)||/* @__PURE__ */ G(e)||I(e)?{i:J,r:e,k:t,f:!!n}:e);function al(e,t=null,n=null,r=0,i=null,a=e===Uc?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&rl(t),ref:t&&il(t),scopeId:$a,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:J};return s?(ml(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=L(n)?8:16),Xc>0&&!o&&qc&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&qc.push(c),c}var ol=sl;function sl(e,t=null,n=null,r=0,i=null,a=!1){if(e&&e!==vs||(e=Y),tl(e)){let r=ll(e,t,!0);return n&&ml(r,n),Xc>0&&!a&&qc&&(r.shapeFlag&6?qc[qc.indexOf(e)]=r:qc.push(r)),r.patchFlag=-2,r}if(Rl(e)&&(e=e.__vccOpts),t){t=cl(t);let{class:e,style:n}=t;e&&!L(e)&&(t.class=Cr(e)),R(n)&&(/* @__PURE__ */ aa(n)&&!F(n)&&(n=N({},n)),t.style=vr(n))}let o=L(e)?1:Bc(e)?128:vo(e)?64:R(e)?4:I(e)?2:0;return al(e,t,n,r,i,o,a,!0)}function cl(e){return e?/* @__PURE__ */ aa(e)?N({},e):pc(e)?N({},e[Nl]||e):e:null}function ll(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?hl(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&rl(l),ref:t&&t.ref?n&&a?F(a)?a.concat(il(t)):[a,il(t)]:il(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Uc?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&ll(e.ssContent),ssFallback:e.ssFallback&&ll(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&Ho(u,c.clone(u)),u}function ul(e=` `,t=0){return ol(Wc,null,e,t)}function dl(e=``,t=!1){return t?(Jc(),el(Y,null,e)):ol(Y,null,e)}function fl(e){return e==null||typeof e==`boolean`?ol(Y):F(e)?ol(Uc,null,e.slice()):tl(e)?pl(e):ol(Wc,null,String(e))}function pl(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:ll(e)}function ml(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(F(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),ml(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!pc(t)?t._ctx=J:r===3&&J&&(J.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(I(t)){if(r&65){ml(e,{default:t});return}t={default:t,_ctx:J},n=32}else t=String(t),r&64?(n=16,t=[ul(t)]):n=8;e.children=t,e.shapeFlag|=n}function hl(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=Cr([t.class,r.class]));else if(e===`style`)t.style=vr([t.style,r.style]);else if(Gn(e)){let n=t[e],i=r[e];i&&n!==i&&!(F(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!Kn(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function gl(e,t,n,r=null){Ma(e,t,7,[n,r])}var _l=/* @__PURE__ */ qs(),vl=0;function yl(){return vl}function bl(e,t,n){let r=e.type,i=(t?t.appContext:e.appContext)||_l,a={uid:vl++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ir(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:yc(r,i),emitsOptions:tc(r,i),emit:null,emitted:null,propsDefaults:M,inheritAttrs:r.inheritAttrs,ctx:M,data:M,props:M,attrs:M,slots:M,refs:M,setupState:M,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=$s.bind(null,a),e.ce&&e.ce(a),a}var xl=null,Sl=()=>xl||J,Cl,wl;{let e=_r(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};Cl=t(`__VUE_INSTANCE_SETTERS__`,e=>xl=e),wl=t(`__VUE_SSR_SETTERS__`,e=>Ol=e)}var Tl=e=>{let t=xl;return Cl(e),e.scope.on(),()=>{e.scope.off(),Cl(t)}},El=()=>{xl&&xl.scope.off(),Cl(null)};function Dl(e){return e.vnode.shapeFlag&4}var Ol=!1;function kl(e,t=!1,n=!1){t&&wl(t);let{props:r,children:i}=e.vnode,a=Dl(e);mc(e,r,a,t),Dc(e,i,n||t);let o=a?Al(e,t):void 0;return t&&wl(!1),o}function Al(e,t){let n=e.type;e.accessCache=/* @__PURE__ */ Object.create(null),e.proxy=new Proxy(e.ctx,ks);let{setup:r}=n;if(r){ni();let n=e.setupContext=r.length>1?Fl(e):null,i=Tl(e),a=ja(r,e,0,[e.props,n]),o=$n(a);if(ri(),i(),(o||e.sp)&&!$o(e)&&qo(e),o){if(a.then(El,El),t)return a.then(n=>{wl(!0);try{jl(e,n,t)}finally{wl(!1)}}).catch(t=>{Na(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else jl(e,a,t)}else Ml(e,t)}function jl(e,t,n){I(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:R(t)&&(e.setupState=ha(t)),Ml(e,n)}function Ml(e,t,n){let r=e.type;e.render||=r.render||Un;{let t=Tl(e);ni();try{Ns(e)}finally{ri(),t()}}}var Nl=/* @__PURE__ */ Symbol(),Pl={get(e,t){return U(e,`get`,``),t===Nl?e:e[t]}};function Fl(e){return{attrs:new Proxy(e.attrs,Pl),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Il(e){return e.exposed?e.exposeProxy||=new Proxy(ha(oa(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Ds)return Ds[n](e)},has(e,t){return t in e||t in Ds}}):e.proxy}function Ll(e,t=!0){return I(e)?e.displayName||e.name:e.name||t&&e.__name}function Rl(e){return I(e)&&`__vccOpts`in e}var X=(e,t)=>/* @__PURE__ */ wa(e,t,Ol);function zl(e,t,n){try{Zc(-1);let r=arguments.length;return r===2?R(t)&&!F(t)?tl(t)?ol(e,null,[t]):ol(e,t):ol(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&tl(n)&&(n=[n]),ol(e,t,n))}finally{Zc(1)}}var Bl=`3.5.45`,Vl=void 0,Hl=typeof window<`u`&&window.trustedTypes


;if(Hl)try{Vl=/* @__PURE__ */ Hl.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Ul=Vl?e=>Vl.createHTML(e):e=>e,Wl=`http://www.w3.org/2000/svg`,Gl=`http://www.w3.org/1998/Math/MathML`,Kl=typeof document<`u`?document:null,ql=Kl&&/* @__PURE__ */ Kl.createElement(`template`),Jl={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Kl.createElementNS(Wl,e):t===`mathml`?Kl.createElementNS(Gl,e):n?Kl.createElement(e,{is:n}):Kl.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Kl.createTextNode(e),createComment:e=>Kl.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Kl.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{ql.innerHTML=Ul(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=ql.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Yl=`transition`,Xl=`animation`,Zl=/* @__PURE__ */ Symbol(`_vtc`),Ql={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},$l=/* @__PURE__ */ N({},Po,Ql),eu=/* @__PURE__ */ (e=>(e.displayName=`Transition`,e.props=$l,e))((e,{slots:t})=>zl(Lo,ru(e),t)),tu=(e,t=[])=>{F(e)?e.forEach(e=>e(...t)):e&&e(...t)},nu=e=>e?F(e)?e.some(e=>e.length>1):e.length>1:!1;function ru(e){let t={};for(let n in e)n in Ql||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:s=`${n}-enter-to`,appearFromClass:c=a,appearActiveClass:l=o,appearToClass:u=s,leaveFromClass:d=`${n}-leave-from`,leaveActiveClass:f=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,m=iu(i),h=m&&m[0],g=m&&m[1],{onBeforeEnter:_,onEnter:v,onEnterCancelled:y,onLeave:b,onLeaveCancelled:x,onBeforeAppear:S=_,onAppear:C=v,onAppearCancelled:w=y}=t,T=(e,t,n,r)=>{e._enterCancelled=r,su(e,t?u:s),su(e,t?l:o),n&&n()},E=(e,t)=>{e._isLeaving=!1,su(e,d),su(e,p),su(e,f),t&&t()},D=e=>(t,n)=>{let i=e?C:v,o=()=>T(t,e,n);tu(i,[t,o]),cu(()=>{su(t,e?c:a),ou(t,e?u:s),nu(i)||uu(t,r,h,o)})};return N(t,{onBeforeEnter(e){tu(_,[e]),ou(e,a),ou(e,o)},onBeforeAppear(e){tu(S,[e]),ou(e,c),ou(e,l)},onEnter:D(!1),onAppear:D(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>E(e,t);ou(e,d),e._enterCancelled?(ou(e,f),mu(e)):(mu(e),ou(e,f)),cu(()=>{e._isLeaving&&(su(e,d),ou(e,p),nu(b)||uu(e,r,g,n))}),tu(b,[e,n])},onEnterCancelled(e){T(e,!1,void 0,!0),tu(y,[e])},onAppearCancelled(e){T(e,!0,void 0,!0),tu(w,[e])},onLeaveCancelled(e){E(e),tu(x,[e])}})}function iu(e){if(e==null)return null;if(R(e))return[au(e.enter),au(e.leave)];{let t=au(e);return[t,t]}}function au(e){return hr(e)}function ou(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[Zl]||(e[Zl]=/* @__PURE__ */ new Set)).add(t)}function su(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[Zl];n&&(n.delete(t),n.size||(e[Zl]=void 0))}function cu(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var lu=0;function uu(e,t,n,r){let i=e._endId=++lu,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=du(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function du(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${Yl}Delay`),a=r(`${Yl}Duration`),o=fu(i,a),s=r(`${Xl}Delay`),c=r(`${Xl}Duration`),l=fu(s,c),u=null,d=0,f=0;t===Yl?o>0&&(u=Yl,d=o,f=a.length):t===Xl?l>0&&(u=Xl,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?Yl:Xl:null,f=u?u===Yl?a.length:c.length:0);let p=u===Yl&&/\b(?:transform|all)(?:,|$)/.test(r(`${Yl}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function fu(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>pu(t)+pu(e[n])))}function pu(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function mu(e){return(e?e.ownerDocument:document).body.offsetHeight}function hu(e,t,n){let r=e[Zl];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var gu=/* @__PURE__ */ Symbol(`_vod`),_u=/* @__PURE__ */ Symbol(`_vsh`),vu={name:`show`,beforeMount(e,{value:t},{transition:n}){e[gu]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):yu(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),yu(e,!0),r.enter(e)):r.leave(e,()=>{yu(e,!1)}):yu(e,t))},beforeUnmount(e,{value:t}){yu(e,t)}};function yu(e,t){e.style.display=t?e[gu]:`none`,e[_u]=!t}var bu=/* @__PURE__ */ Symbol(``),xu=/(?:^|;)\s*display\s*:/;function Su(e,t,n){let r=e.style,i=L(n),a=!1;if(n&&!i){if(t){if(L(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??wu(r,t,``)}else for(let e in t)n[e]??wu(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?wu(r,i,``):Ou(e,i,!L(t)&&t?t[i]:void 0,o)||wu(r,i,o)}}else if(i){if(t!==n){let e=r[bu];e&&(n+=`;`+e),r.cssText=n,a=xu.test(n)}}else t&&e.removeAttribute(`style`);gu in e&&(i&&t===n||(e[gu]=a?r.display:``),e[_u]&&(r.display=`none`))}var Cu=/\s*!important$/;function wu(e,t,n){if(F(n))n.forEach(n=>wu(e,t,n));else if(n??=``,t.startsWith(`--`))Cu.test(n)?e.setProperty(t,n.replace(Cu,``),`important`):e.setProperty(t,n);else{let r=Du(e,t);Cu.test(n)?e.setProperty(lr(r),n.replace(Cu,``),`important`):e[r]=n}}var Tu=[`Webkit`,`Moz`,`ms`],Eu={};function Du(e,t){let n=Eu[t];if(n)return n;let r=z(t);if(r!==`filter`&&r in e)return Eu[t]=r;r=ur(r);for(let n=0;n<Tu.length;n++){let i=Tu[n]+r;if(i in e)return Eu[t]=i}return t}function Ou(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&L(r)&&n===r}var ku=`http://www.w3.org/1999/xlink`;function Au(e,t,n,r,i,a=wr(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(ku,t.slice(6,t.length)):e.setAttributeNS(ku,t,n):n==null||a&&!Tr(n)?e.removeAttribute(t):e.setAttribute(t,a?``:Qn(n)?String(n):n)}function ju(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Ul(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=Tr(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function Mu(e,t,n,r){e.addEventListener(t,n,r)}function Nu(e,t,n,r){e.removeEventListener(t,n,r)}var Pu=/* @__PURE__ */ Symbol(`_vei`);function Fu(e,t,n,r,i=null){let a=e[Pu]||(e[Pu]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=Ru(t);r?Mu(e,n,a[t]=Hu(r,i),s):o&&(Nu(e,n,o,s),a[t]=void 0)}}var Iu=/(Once|Passive|Capture)$/,Lu=/^on:?(?:Once|Passive|Capture)$/;function Ru(e){let t,n;for(;(n=e.match(Iu))&&!Lu.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):lr(e.slice(2)),t]}var zu=0,Bu=/* @__PURE__ */ Promise.resolve(),Vu=()=>zu||=(Bu.then(()=>zu=0),Date.now());function Hu(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(F(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&Ma(e,t,5,a)}}else Ma(r,t,5,[e])};return n.value=e,n.attached=Vu(),n}var Uu=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Wu=(e,t,n,r,i,a)=>{let o=i===`svg`;t===`class`?hu(e,r,o):t===`style`?Su(e,n,r):Gn(t)?Kn(t)||Fu(e,t,n,r,a):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):Gu(e,t,r,o))?(ju(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||Au(e,t,r,o,a,t!==`value`)):e._isVueCE&&(Ku(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!L(r)))?ju(e,z(t),r,a,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),Au(e,t,r,o))};function Gu(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&Uu(t)&&I(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return Uu(t)&&L(n)?!1:t in e}function Ku(e,t){let n=e._def.props;if(!n)return!1;let r=z(t);return Array.isArray(n)?n.some(e=>z(e)===r):Object.keys(n).some(e=>z(e)===r)}var qu=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return F(t)?e=>fr(t,e):t};function Ju(e){e.target.composing=!0}function Yu(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var Xu=/* @__PURE__ */ Symbol(`_assign`),Zu=/* @__PURE__ */ Symbol(`_initialValue`);function Qu(e,t,n){return t&&(e=e.trim()),n&&(e=mr(e)),e}var $u={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[Zu]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[Zu]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Xu]=qu(i);let a=r||i.props&&i.props.type===`number`;Mu(e,t?`change`:`input`,t=>{t.target.composing||e[Xu](Qu(e.value,n,a))}),(n||a)&&Mu(e,`change`,()=>{e.value=Qu(e.value,n,a)}),t||(Mu(e,`compositionstart`,Ju),Mu(e,`compositionend`,Yu),Mu(e,`change`,Yu))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[Zu];delete e[Zu],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[Xu](Qu(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[Xu]=qu(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?mr(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},ed={deep:!0,created(e,t,n){e[Xu]=qu(n),Mu(e,`change`,()=>{let t=e._modelValue,n=od(e),r=e.checked,i=e[Xu];if(F(t)){let e=jr(t,n),a=e!==-1;if(r&&!a)i(t.concat(n));else if(!r&&a){let n=[...t];n.splice(e,1),i(n)}}else if(Xn(t)){let e=new Set(t);r?e.add(n):e.delete(n),i(e)}else i(sd(e,r))})},mounted:td,beforeUpdate(e,t,n){e[Xu]=qu(n),td(e,t,n)}};function td(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(F(t))i=jr(t,r.props.value)>-1;else if(Xn(t))i=t.has(r.props.value);else{if(t===n)return;i=Ar(t,sd(e,!0))}e.checked!==i&&(e.checked=i)}var nd={created(e,{value:t},n){e.checked=Ar(t,n.props.value),e[Xu]=qu(n),Mu(e,`change`,()=>{e[Xu](od(e))})},beforeUpdate(e,{value:t,oldValue:n},r){e[Xu]=qu(r),t!==n&&(e.checked=Ar(t,r.props.value))}},rd={deep:!0,created(e,{value:t,modifiers:{number:n}},r){e._modelValue=t,Mu(e,`change`,()=>{let t=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?mr(od(e)):od(e)),r=e.multiple,i=r?Xn(e._modelValue)?new Set(t):t:t[0],a=e._pendingValue=[r,r?F(i)?t.slice():t:i];try{e[Xu](i)}finally{Ha(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[Xu]=qu(r)},mounted(e,{value:t,modifiers:{number:n}}){ad(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[Xu]=qu(n)},updated(e,{value:t,modifiers:{number:n}}){let r=e._pendingValue;e._pendingValue=void 0,r&&r[0]===e.multiple&&id(t,r[1],r[0])||ad(e,t,n)}};function id(e,t,n){if(!n||F(e))return Ar(e,t);if(Xn(e)){if(e.size!==t.length)return!1;for(let n of t)if(!e.has(n))return!1;return!0}return!1}function ad(e,t,n=!1){let r=e.multiple,i=F(t);if(!r||i||Xn(t)){for(let a=0,o=e.options.length;a<o;a++){let o=e.options[a],s=od(o);if(r){if(i){let e=typeof s;o.selected=e===`string`||e===`number`?t.some(e=>String(e)===String(s)):jr(t,s)>-1}else o.selected=t.has(s)||n&&typeof s==`string`&&t.has(mr(s))}else if(Ar(od(o),t)){e.selectedIndex!==a&&(e.selectedIndex=a);return}}!r&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function od(e){return`_value`in e?e._value:e.value}function sd(e,t){let n=t?`_trueValue`:`_falseValue`;return n in e?e[n]:t}var cd={created(e,t,n){ud(e,t,n,null,`created`)},mounted(e,t,n){ud(e,t,n,null,`mounted`)},beforeUpdate(e,t,n,r){ud(e,t,n,r,`beforeUpdate`)},updated(e,t,n,r){ud(e,t,n,r,`updated`)}};function ld(e,t){switch(e){case`SELECT`:return rd;case`TEXTAREA`:return $u;default:switch(t){case`checkbox`:return ed;case`radio`:return nd;default:return $u}}}function ud(e,t,n,r,i){let a=ld(e.tagName,n.props&&n.props.type)[i];a&&a(e,t,n,r)}var dd=[`ctrl`,`shift`,`alt`,`meta`],fd={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>dd.some(n=>e[`${n}Key`]&&!t.includes(n))},pd=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=fd[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},md={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},hd=(e,t)=>{let n=e._withKeys||={},r=t.join(`.`);return n[r]||(n[r]=(n=>{if(!(`key`in n))return;let r=lr(n.key);if(t.some(e=>e===r||md[e]===r))return e(n)}))},gd=/* @__PURE__ */ N({patchProp:Wu},Jl),_d;function vd(){return _d||=Ac(gd)}var yd=((...e)=>{vd().render(...e)}),bd=((...e)=>{let t=vd().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Sd(e);if(!r)return;let i=t._component;I(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,xd(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function xd(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Sd(e){return L(e)?document.querySelector(e):e}


var Cd=typeof window<`u`,wd,Td=e=>wd=e,Ed=Symbol();function Dd(e){return e&&typeof e==`object`&&Object.prototype.toString.call(e)===`[object Object]`&&typeof e.toJSON!=`function`}var Od=typeof window==`object`&&window.window===window?window:typeof self==`object`&&self.self===self?self:typeof global==`object`&&global.global===global?global:typeof globalThis==`object`?globalThis:{HTMLElement:null};function kd(e,{autoBom:t=!1}={}){return t&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type)?new Blob([`﻿`,e],{type:e.type}):e}function Ad(e,t,n){let r=new XMLHttpRequest;r.open(`GET`,e),r.responseType=`blob`,r.onload=function(){Fd(r.response,t,n)},r.onerror=function(){console.error(`could not download file`)},r.send()}function jd(e){let t=new XMLHttpRequest;t.open(`HEAD`,e,!1);try{t.send()}catch{}return t.status>=200&&t.status<=299}function Md(e){try{e.dispatchEvent(new MouseEvent(`click`))}catch{let t=new MouseEvent(`click`,{bubbles:!0,cancelable:!0,view:window,detail:0,screenX:80,screenY:20,clientX:80,clientY:20,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1,button:0,relatedTarget:null});e.dispatchEvent(t)}}var Nd=typeof navigator==`object`?navigator:{userAgent:``},Pd=/Macintosh/.test(Nd.userAgent)&&/AppleWebKit/.test(Nd.userAgent)&&!/Safari/.test(Nd.userAgent),Fd=Cd?typeof HTMLAnchorElement<`u`&&`download`in HTMLAnchorElement.prototype&&!Pd?Id:`msSaveOrOpenBlob`in Nd?Ld:Rd:()=>{};function Id(e,t=`download`,n){let r=document.createElement(`a`);r.download=t,r.rel=`noopener`,typeof e==`string`?(r.href=e,r.origin===location.origin?Md(r):jd(r.href)?Ad(e,t,n):(r.target=`_blank`,Md(r))):(r.href=URL.createObjectURL(e),setTimeout(function(){URL.revokeObjectURL(r.href)},4e4),setTimeout(function(){Md(r)},0))}function Ld(e,t=`download`,n){if(typeof e==`string`){if(jd(e))Ad(e,t,n);else{let t=document.createElement(`a`);t.href=e,t.target=`_blank`,setTimeout(function(){Md(t)})}}else navigator.msSaveOrOpenBlob(kd(e,n),t)}function Rd(e,t,n,r){if(r||=open(``,`_blank`),r&&(r.document.title=r.document.body.innerText=`downloading...`),typeof e==`string`)return Ad(e,t,n);let i=e.type===`application/octet-stream`,a=/constructor/i.test(String(Od.HTMLElement))||`safari`in Od,o=/CriOS\/[\d]+/.test(navigator.userAgent);if((o||i&&a||Pd)&&typeof FileReader<`u`){let t=new FileReader;t.onloadend=function(){let e=t.result;if(typeof e!=`string`)throw r=null,Error(`Wrong reader.result type`);e=o?e:e.replace(/^data:[^;]*;/,`data:attachment/file;`),r?r.location.href=e:location.assign(e),r=null},t.readAsDataURL(e)}else{let t=URL.createObjectURL(e);r?r.location.assign(t):location.href=t,r=null,setTimeout(function(){URL.revokeObjectURL(t)},4e4)}}var{assign:zd}=Object;function Bd(){let e=Lr(!0),t=e.run(()=>/* @__PURE__ */ la({})),n=[],r=[],i=oa({install(e){Td(i),i._a=e,e.provide(Ed,i),e.config.globalProperties.$pinia=i,r.forEach(e=>n.push(e)),r=[]},use(e){return this._a?n.push(e):r.push(e),this},_p:n,_a:null,_e:e,_s:/* @__PURE__ */ new Map,state:t});return i}function Vd(e){e._e.stop(),e._s.clear(),e._p.splice(0),e.state.value={},e._a=null}var Hd=()=>{};function Ud(e,t,n,r=Hd){e.add(t);let i=()=>{e.delete(t)&&r()};return!n&&Rr()&&zr(i),i}function Wd(e,...t){e.forEach(e=>{e(...t)})}var Gd=e=>e(),Kd=Symbol(),qd=Symbol();function Jd(e,t){e instanceof Map&&t instanceof Map?t.forEach((t,n)=>e.set(n,t)):e instanceof Set&&t instanceof Set&&t.forEach(e.add,e);for(let n in t){if(!Object.hasOwn(t,n))continue;let r=t[n],i=e[n];if(Dd(i)&&Dd(r)&&Object.hasOwn(e,n)&&!/* @__PURE__ */ G(r)&&!/* @__PURE__ */ na(r)){e[n]=Jd(i,r);let t=(/* @__PURE__ */ W(e))[n];/* @__PURE__ */ G(t)&&/* @__PURE__ */ ia(t)&&fa(t)}else e[n]=r}return e}var Yd=Symbol();function Xd(e){return!e||typeof e!=`object`||!Object.hasOwn(e,Yd)}var{assign:Zd}=Object;function Qd(e){return!!(/* @__PURE__ */ G(e)&&e.effect)}function $d(e,t,n,r){let{state:i,actions:a,getters:o}=t,s=n.state.value[e],c;function l(){return s||
/* istanbul ignore if */
(n.state.value[e]=i?i():{}),Zd(/* @__PURE__ */ va(n.state.value[e]),a,Object.keys(o||{}).reduce((t,r)=>(t[r]=oa(X(()=>{Td(n);let t=n._s.get(e);return o[r].call(t,t)})),t),{}))}return c=ef(e,l,t,n,r,!0),c}function ef(e,t,n={},r,i,a){let o,s=Zd({actions:{}},n),c={deep:!0},l,u,d=/* @__PURE__ */ new Set,f=/* @__PURE__ */ new Set,p,m=r.state.value[e];!a&&!m&&
/* istanbul ignore if */
(r.state.value[e]={});let h;function g(t){let n;l=u=!1,typeof t==`function`?(t(r.state.value[e]),n={type:`patch function`,storeId:e,events:p}):(Jd(r.state.value[e],t),n={type:`patch object`,payload:t,storeId:e,events:p});let i=h=Symbol();Ha().then(()=>{h===i&&(l=!0)}),u=!0,Wd(d,n,r.state.value[e])}let _=a?function(){let{state:e}=n,t=e?e():{};this.$patch(e=>{Zd(e,t)})}:Hd;function v(){o.stop(),d.clear(),f.clear(),r._s.delete(e)}let y=(t,n=``)=>{if(Kd in t)return t[qd]=n,t;let i=function(){Td(r);let n=Array.from(arguments),a=/* @__PURE__ */ new Set,o=/* @__PURE__ */ new Set;function s(e){a.add(e)}function c(e){o.add(e)}Wd(f,{args:n,name:i[qd],store:b,after:s,onError:c});let l;try{l=t.apply(this&&this.$id===e?this:b,n)}catch(e){throw Wd(o,e),e}return l instanceof Promise?l.then(e=>(Wd(a,e),e)).catch(e=>(Wd(o,e),Promise.reject(e))):(Wd(a,l),l)};return i[Kd]=!0,i[qd]=n,i},b=/* @__PURE__ */ Zi({_p:r,$id:e,$onAction:Ud.bind(null,f),$patch:g,$reset:_,$subscribe(t,n={}){if(d.has(t))return Hd;let i=Ud(d,t,n.detached,()=>a()),a=o.run(()=>fo(()=>r.state.value[e],r=>{(n.flush===`sync`?u:l)&&t({storeId:e,type:`direct`,events:p},r)},Zd({},c,n)));return i},$dispose:v});r._s.set(e,b);let x=(r._a&&r._a.runWithContext||Gd)(()=>r._e.run(()=>(o=Lr()).run(()=>t({action:y}))));for(let t in x){let n=x[t];/* @__PURE__ */ G(n)&&!Qd(n)||/* @__PURE__ */ na(n)?a||(m&&Xd(n)&&(/* @__PURE__ */ G(n)?n.value=m[t]:((n instanceof Set||n instanceof Map)&&n.clear(),Jd(n,m[t]))),r.state.value[e][t]=n):typeof n==`function`&&(x[t]=y(n,t),s.actions[t]=n)}return Zd(b,x),Zd(/* @__PURE__ */ W(b),x),Object.defineProperty(b,"$state",{get:()=>r.state.value[e],set:e=>{g(t=>{Zd(t,e)})}}),r._p.forEach(e=>{let t=o.run(()=>e({store:b,app:r._a,pinia:r,options:s}));Zd(b,t)}),m&&a&&n.hydrate&&n.hydrate(b.$state,m),l=!0,u=!0,b}
/*! #__NO_SIDE_EFFECTS__ */
function tf(e,t,n){let r,i=typeof t==`function`;r=i?n:t;function a(n,a){let o=oo();return n||=o?ao(Ed,null):null,n&&Td(n),n=wd,n._s.has(e)||(i?ef(e,t,r,n):$d(e,r,n)),n._s.get(e)}return a.$id=e,a}function nf(e){let t=/* @__PURE__ */ W(e),n={};for(let r in t){let i=t[r];i?.effect?n[r]=X({get:()=>e[r],set(t){e[r]=t}}):(/* @__PURE__ */ G(i)||/* @__PURE__ */ na(i))&&(n[r]=/* @__PURE__ */ xa(e,r))}return n}


var rf={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},af=(...e)=>{


let t=/* @__PURE__ */ new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)};


function of(e){return e!=null}function sf(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??rf.width,a=e.size??e.height??rf.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?af(...c):af(`lucide`,...s,...c),u=t.absoluteStrokeWidth?Number(t.strokeWidth??rf[`stroke-width`])*Number(e.size??e.width??rf.width)/Number(t.size??t.width??rf.width):t.strokeWidth??rf[`stroke-width`];return[`svg`,{...Object.entries(rf).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&of(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&of(t.width)&&{[r(`width`)]:t.width},...`height`in t&&of(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}


var cf=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},lf=e=>e===``,uf=e=>e?.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),df=/* @__PURE__ */ Symbol(`lucide-icons`)






;function ff(){return ao(df,{})}


var pf=({name:e,iconNode:t,"icon-node":n,icon:r={name:e&&uf(e),node:t??n??[],size:24,aliases:[]},absoluteStrokeWidth:i,"absolute-stroke-width":a,nonScalingStroke:o,"non-scaling-stroke":s,strokeWidth:c,"stroke-width":l,size:u,width:d=u,height:f=u,color:p,...m},{slots:h})=>{let{size:g,color:_,strokeWidth:v=2,absoluteStrokeWidth:y=!1,nonScalingStroke:b=!1,class:x=``}=ff(),S=lf(i)||lf(a)||i===!0||a===!0||y===!0,C=lf(o)||lf(s)||o===!0||s===!0||b===!0;delete m.class;let w=h.default?.(),[,T,E=[]]=sf(r,{color:p??_,width:d??u??g,height:f??u??g,strokeWidth:c??l??v,absoluteStrokeWidth:S,nonScalingStroke:C,className:x,hasA11yProp:w!=null&&w.length>0||cf(m),attributes:m});return zl(`svg`,T,[...E.map(([e,t])=>zl(e,t)),...w??[]])};


function Z(e,t=[]){let n=typeof e==`string`?{name:e,node:t}:e;return(e,{slots:t})=>zl(pf,{...e,icon:n},t.default?{default:t.default}:void 0)}


var mf=Z({name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`,key:`s699le`}],[`path`,{d:`m19 12-7 7-7-7`,key:`1idqje`}]]}),hf=Z({name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]}),gf=Z({name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]}),_f=Z({name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]}),vf=Z({name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`,key:`hav0vg`}],[`path`,{d:`M12 19V5`,key:`x0mq9r`}]]}),yf=Z({name:`bookmark-plus`,size:24,node:[[`path`,{d:`M12 7v6`,key:`lw1j43`}],[`path`,{d:`M15 10H9`,key:`o6yqo3`}],[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}]]}),bf=Z({name:`bookmark`,size:24,node:[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}]]}),xf=Z({name:`cable`,size:24,node:[[`path`,{d:`M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z`,key:`trhst0`}],[`path`,{d:`M17 21v-2`,key:`ds4u3f`}],[`path`,{d:`M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10`,key:`1mo9zo`}],[`path`,{d:`M21 21v-2`,key:`eo0ou`}],[`path`,{d:`M3 5V3`,key:`1k5hjh`}],[`path`,{d:`M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z`,key:`1dd30t`}],[`path`,{d:`M7 5V3`,key:`1t1388`}]]}),Sf=Z({name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]}),Cf=Z({name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]}),wf=Z({name:`chevron-up`,size:24,node:[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]}),Tf=Z({name:`clock-3`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6h4`,key:`135r8i`}]]}),Ef=Z({name:`cloud-check`,size:24,node:[[`path`,{d:`m17 15-5.5 5.5L9 18`,key:`15q87x`}],[`path`,{d:`M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327`,key:`1xtj56`}]]}),Df=Z({name:`cloud-off`,size:24,node:[[`path`,{d:`M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057`,key:`1uxyv8`}],[`path`,{d:`M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78`,key:`99tcn7`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]}),Of=Z({name:`cloud-upload`,size:24,node:[[`path`,{d:`M12 13v8`,key:`1l5pq0`}],[`path`,{d:`M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242`,key:`1pljnt`}],[`path`,{d:`m8 17 4-4 4 4`,key:`1quai1`}]],aliases:[`upload-cloud`]}),kf=Z({name:`cloud`,size:24,node:[[`path`,{d:`M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z`,key:`p7xjir`}]]}),Af=Z({name:`compass`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,key:`9ktpf1`}]]}),jf=Z({name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]}),Mf=Z({name:`ellipsis`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}],[`circle`,{cx:`19`,cy:`12`,r:`1`,key:`1wjl8i`}],[`circle`,{cx:`5`,cy:`12`,r:`1`,key:`1pcz8c`}]],aliases:[`more-horizontal`]}),Nf=Z({name:`external-link`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]}),Pf=Z({name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]}),Ff=Z({name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]}),If=Z({name:`flame`,size:24,node:[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`,key:`1slcih`}]]}),Lf=Z({name:`grid-2x2`,size:24,node:[[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`M3 12h18`,key:`1i2n21`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}]],aliases:[`grid-2-x-2`]}),Rf=Z({name:`hard-drive-download`,size:24,node:[[`path`,{d:`M12 2v8`,key:`1q4o3n`}],[`path`,{d:`m16 6-4 4-4-4`,key:`6wukr`}],[`rect`,{width:`20`,height:`8`,x:`2`,y:`14`,rx:`2`,key:`w68u3i`}],[`path`,{d:`M6 18h.01`,key:`uhywen`}],[`path`,{d:`M10 18h.01`,key:`h775k`}]]}),zf=Z({name:`hard-drive`,size:24,node:[[`path`,{d:`M10 16h.01`,key:`1bzywj`}],[`path`,{d:`M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z`,key:`18tbho`}],[`path`,{d:`M21.946 12.013H2.054`,key:`zqlbp7`}],[`path`,{d:`M6 16h.01`,key:`1pmjb7`}]]}),Bf=Z({name:`heart`,size:24,node:[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,key:`mvr1a0`}]]}),Vf=Z({name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]],aliases:[`home`]}),Hf=Z({name:`image-off`,size:24,node:[[`line`,{x1:`2`,x2:`22`,y1:`2`,y2:`22`,key:`a6p6uj`}],[`path`,{d:`M10.41 10.41a2 2 0 1 1-2.83-2.83`,key:`1bzlo9`}],[`line`,{x1:`13.5`,x2:`6`,y1:`13.5`,y2:`21`,key:`1q0aeu`}],[`line`,{x1:`18`,x2:`21`,y1:`12`,y2:`15`,key:`5mozeu`}],[`path`,{d:`M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59`,key:`mmje98`}],[`path`,{d:`M21 15V5a2 2 0 0 0-2-2H9`,key:`43el77`}]]}),Uf=Z({name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}],[`circle`,{cx:`9`,cy:`9`,r:`2`,key:`af1f0g`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,key:`1xmnt7`}]]}),Wf=Z({name:`library-big`,size:24,node:[[`rect`,{width:`8`,height:`18`,x:`3`,y:`3`,rx:`1`,key:`oynpb5`}],[`path`,{d:`M7 3v18`,key:`bbkbws`}],[`path`,{d:`M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z`,key:`1qboyk`}]]}),Gf=Z({name:`list-checks`,size:24,node:[[`path`,{d:`M13 5h8`,key:`a7qcls`}],[`path`,{d:`M13 12h8`,key:`h98zly`}],[`path`,{d:`M13 19h8`,key:`c3s6r1`}],[`path`,{d:`m3 17 2 2 4-4`,key:`1jhpwq`}],[`path`,{d:`m3 7 2 2 4-4`,key:`1obspn`}]]}),Kf=Z({name:`list`,size:24,node:[[`path`,{d:`M3 5h.01`,key:`18ugdj`}],[`path`,{d:`M3 12h.01`,key:`nlz23k`}],[`path`,{d:`M3 19h.01`,key:`noohij`}],[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M8 12h13`,key:`1za7za`}],[`path`,{d:`M8 19h13`,key:`m83p4d`}]]}),qf=Z({name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]}),Jf=Z({name:`map-pin`,size:24,node:[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]}),Yf=Z({name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]}),Xf=Z({name:`message-square`,size:24,node:[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}]]}),Zf=Z({name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`,key:`48i651`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`,key:`1svkeh`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`,key:`vw1qmm`}]]}),Qf=Z({name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]}),$f=Z({name:`pause`,size:24,node:[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`kaeet6`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`1wsw3u`}]]}),ep=Z({name:`pipette`,size:24,node:[[`path`,{d:`m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12`,key:`1y3wsu`}],[`path`,{d:`m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z`,key:`110lr1`}],[`path`,{d:`m2 22 .414-.414`,key:`jhxm08`}]]}),tp=Z({name:`play`,size:24,node:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]}),np=Z({name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]}),rp=Z({name:`refresh-cw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]}),ip=Z({name:`rotate-ccw-clock`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}],[`path`,{d:`M12 7v5l4 2`,key:`1fdv2h`}]],aliases:[`history`]}),ap=Z({name:`rotate-cw`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8`,key:`1p45f6`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}]]}),op=Z({name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]}),sp=Z({name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]}),cp=Z({name:`smartphone`,size:24,node:[[`rect`,{width:`14`,height:`20`,x:`5`,y:`2`,rx:`2`,ry:`2`,key:`1yt0o3`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}]]}),lp=Z({name:`star`,size:24,node:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,key:`r04s7s`}]]}),up=Z({name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]}),dp=Z({name:`tag`,size:24,node:[[`path`,{d:`M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z`,key:`vktsd0`}],[`circle`,{cx:`7.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`kqv944`}]]}),fp=Z({name:`tags`,size:24,node:[[`path`,{d:`M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z`,key:`16rjxf`}],[`path`,{d:`M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193`,key:`178nd4`}],[`circle`,{cx:`10.5`,cy:`6.5`,r:`.5`,fill:`currentColor`,key:`12ikhr`}]]}),pp=Z({name:`trash`,size:24,node:[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]],aliases:[`trash-2`]}),mp=Z({name:`upload`,size:24,node:[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]}),hp=Z({name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]})














































































































;function gp(e,t){return Rr()?(zr(e,t),!0):!1}var _p=/* @__PURE__ */ new WeakMap,vp=/* @__NO_SIDE_EFFECTS__ */ (...e)=>{let t=e[0],n=Sl()?.proxy??Rr();if(n==null&&!oo())throw Error(`injectLocal must be called in setup`);return n&&_p.has(n)&&t in _p.get(n)?_p.get(n)[t]:ao(...e)},yp=typeof window<`u`&&typeof document<`u`;typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope;var bp=e=>e!=null,xp=Object.prototype.toString,Sp=e=>xp.call(e)===`[object Object]`,Q=()=>{},Cp=/* #__PURE__ */ wp();function wp(){var e,t;return yp&&!!((e=window)!=null&&(e=e.navigator)!=null&&e.userAgent)&&(/iP(?:ad|hone|od)/.test(window.navigator.userAgent)||((t=window)==null||(t=t.navigator)==null?void 0:t.maxTouchPoints)>2&&/iPad|Macintosh/.test(window?.navigator.userAgent))}function Tp(...e){if(e.length!==1)return/* @__PURE__ */ xa(...e);let t=e[0];return typeof t==`function`?/* @__PURE__ */ $i(_a(()=>({get:t,set:Q}))):/* @__PURE__ */ la(t)}function Ep(e,t){function n(...n){return new Promise((r,i)=>{Promise.resolve(e(()=>t.apply(this,n),{fn:t,thisArg:this,args:n})).then(r).catch(i)})}return`cancel`in e&&Object.assign(n,{cancel:e.cancel,flush:e.flush,isPending:e.isPending}),n}var Dp=e=>e();function Op(e,t={}){let n,r,i=Q,a=Q,o=/* @__PURE__ */ K(!1),s=e=>{clearTimeout(e),i(),i=Q},c;return Object.assign(l=>{let u=q(e),d=q(t.maxWait);return n&&s(n),u<=0||d!==void 0&&d<=0?(r&&=(s(r),void 0),o.value=!1,Promise.resolve(l())):(o.value=!0,new Promise((e,f)=>{i=t.rejectOnCancel?f:e,a=e,c=l,d&&!r&&(r=setTimeout(()=>{n&&s(n),r=void 0,o.value=!1,e(c())},d)),n=setTimeout(()=>{r&&s(r),r=void 0,o.value=!1,e(l())},u)}))},{cancel:()=>{n&&=(s(n),void 0),r&&=(s(r),void 0),o.value=!1,a=Q},flush:()=>{if(o.value){n&&=(clearTimeout(n),void 0),r&&=(clearTimeout(r),void 0),o.value=!1;let e=a;i=Q,a=Q,e(c())}},isPending:/* @__PURE__ */ ea(o)})}function kp(...e){let t=0,n,r=!0,i=Q,a,o,s,c,l;!/* @__PURE__ */ G(e[0])&&typeof e[0]==`object`?{delay:o,trailing:s=!0,leading:c=!0,rejectOnCancel:l=!1}=e[0]:[o,s=!0,c=!0,l=!1]=e;let u=()=>{n&&(clearTimeout(n),n=void 0,i(),i=Q)};return e=>{let d=q(o),f=Date.now()-t,p=()=>a=e();return u(),d<=0?(t=Date.now(),p()):(f>d?(t=Date.now(),(c||!r)&&p()):s&&(a=new Promise((e,a)=>{i=l?a:e,n=setTimeout(()=>{t=Date.now(),r=!0,e(p()),u()},Math.max(0,d-f))})),!c&&!n&&(n=setTimeout(()=>r=!0,d)),r=!1,a)}}function Ap(e=Dp,t={}){let{initialState:n=`active`}=t,r=Tp(n===`active`);function i(){r.value=!1}function a(){r.value=!0}return{isActive:/* @__PURE__ */ ea(r),pause:i,resume:a,eventFilter:(...t)=>{r.value&&e(...t)}}}function jp(e){return e.endsWith(`rem`)?Number.parseFloat(e)*16:Number.parseFloat(e)}function Mp(e){return Array.isArray(e)?e:[e]}function Np(e){return e||Sl()}function Pp(e,t=200,n={}){return Ep(Op(t,n),e)}function Fp(e,t=200,n=!0,r=!0,i=!1){return Ep(kp(t,n,r,i),e)}function Ip(e,t,n={}){let{eventFilter:r=Dp,...i}=n;return fo(e,Ep(r,t),i)}function Lp(e,t,n={}){let{eventFilter:r,initialState:i=`active`,...a}=n,{eventFilter:o,pause:s,resume:c,isActive:l}=Ap(r,{initialState:i});return{stop:Ip(e,t,{...a,eventFilter:o}),pause:s,resume:c,isActive:l}}function Rp(e,t=!0,n){Np(n)?cs(e,n):t?e():Ha(e)}function zp(e,t,n={}){let{immediate:r=!0,immediateCallback:i=!1}=n,a=/* @__PURE__ */ K(!1),o;function s(){o&&=(clearTimeout(o),void 0)}function c(){a.value=!1,s()}function l(...n){i&&e(),s(),a.value=!0,o=setTimeout(()=>{a.value=!1,o=void 0,e(...n)},q(t))}return r&&(a.value=!0,yp&&l()),gp(c),{isPending:/* @__PURE__ */ ea(a),start:l,stop:c}}function Bp(e,t,n){return fo(e,t,{...n,immediate:!0})}var Vp=yp?window:void 0;yp&&window.document,yp&&window.navigator,yp&&window.location;function Hp(e){let t=q(e);return t?.$el??t}function Up(...e){let t=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)),n=X(()=>{let t=Mp(q(e[0])).filter(e=>e!=null);return t.every(e=>typeof e!=`string`)?t:void 0});return Bp(()=>[n.value?.map(e=>Hp(e))??[Vp].filter(e=>e!=null),Mp(q(n.value?e[1]:e[0])),Mp(pa(n.value?e[2]:e[1])),q(n.value?e[3]:e[2])],([e,n,r,i],a,o)=>{if(!e?.length||!n?.length||!r?.length)return;let s=Sp(i)?{...i}:i,c=e.flatMap(e=>n.flatMap(n=>r.map(r=>t(e,n,r,s))));o(()=>{c.forEach(e=>e())})},{flush:`post`})}var Wp=!1;function Gp(e,t,n={}){let{window:r=Vp,ignore:i=[],capture:a=!0,detectIframe:o=!1,controls:s=!1}=n;if(!r)return s?{stop:Q,cancel:Q,trigger:Q}:Q;if(Cp&&!Wp){Wp=!0;let e={passive:!0};Array.from(r.document.body.children).forEach(t=>t.addEventListener(`click`,Q,e)),r.document.documentElement.addEventListener(`click`,Q,e)}let c=!0,l=e=>q(i).some(t=>{if(typeof t==`string`)return Array.from(r.document.querySelectorAll(t)).some(t=>t===e.target||e.composedPath().includes(t));{let n=Hp(t);return n&&(e.target===n||e.composedPath().includes(n))}});function u(e){let t=q(e);return t&&t.$.subTree.shapeFlag===16}function d(e,t){let n=q(e),r=n.$.subTree&&n.$.subTree.children;return r==null||!Array.isArray(r)?!1:r.some(e=>e.el===t.target||t.composedPath().includes(e.el))}let f=n=>{let r=Hp(e);n.target!=null&&(!(r instanceof Element)&&u(e)&&d(e,n)||r&&r!==n.target&&!n.composedPath().includes(r)&&(`detail`in n&&n.detail===0&&(c=!l(n)),c?t(n):c=!0))},p=!1,m=[Up(r,`click`,e=>{p||(p=!0,setTimeout(()=>{p=!1},0),f(e))},{passive:!0,capture:a}),Up(r,`pointerdown`,t=>{let n=Hp(e);c=!l(t)&&!(!n||t.composedPath().includes(n))},{passive:!0}),o&&Up(r,`blur`,n=>{setTimeout(()=>{let i=Hp(e),a=r.document.activeElement;for(;a?.shadowRoot;)a=a.shadowRoot.activeElement;a?.tagName===`IFRAME`&&!i?.contains(r.document.activeElement)&&t(n)},0)},{passive:!0})].filter(Boolean),h=()=>m.forEach(e=>e());return s?{stop:h,cancel:()=>{c=!1},trigger:e=>{c=!0,f(e),c=!1}}:h}function Kp(){let e=/* @__PURE__ */ K(!1),t=Sl();return t&&cs(()=>{e.value=!0},t),e}/* @__NO_SIDE_EFFECTS__ */
function qp(e){let t=Kp();return X(()=>(t.value,!!e()))}function Jp(e,t,n={}){let{window:r=Vp,...i}=n,a,o=/* @__PURE__ */ qp(()=>r&&`MutationObserver`in r),s=()=>{a&&=(a.disconnect(),void 0)},c=fo(X(()=>{let t=Mp(q(e)).map(Hp).filter(bp);return new Set(t)}),e=>{s(),o.value&&e.size&&(a=new MutationObserver(t),e.forEach(e=>a.observe(e,i)))},{immediate:!0,flush:`post`}),l=()=>a?.takeRecords(),u=()=>{c(),s()};return gp(u),{isSupported:o,stop:u,takeRecords:l}}var Yp=Symbol(`vueuse-ssr-width`);/* @__NO_SIDE_EFFECTS__ */
function Xp(){let e=oo()?/* @__PURE__ */ vp(Yp,null):null;return typeof e==`number`?e:void 0}function Zp(e,t={}){let{window:n=Vp,ssrWidth:r=/* @__PURE__ */ Xp()}=t,i=/* @__PURE__ */ qp(()=>n&&`matchMedia`in n&&typeof n.matchMedia==`function`),a=/* @__PURE__ */ K(typeof r==`number`),o=/* @__PURE__ */ K(),s=/* @__PURE__ */ K(!1);return lo(()=>{if(a.value){a.value=!i.value;let t=q(e).split(`,`);s.value=t.some(e=>{let t=e.includes(`not all`),n=e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),i=e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),a=!!(n||i);return n&&a&&(a=r>=jp(n[1])),i&&a&&(a=r<=jp(i[1])),t?!a:a})}else i.value&&(o.value=n.matchMedia(q(e)),s.value=o.value.matches)}),Up(o,`change`,e=>{s.value=e.matches},{passive:!0}),X(()=>s.value)}var Qp=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{},$p=`__vueuse_ssr_handlers__`,em=/* #__PURE__ */ tm();function tm(){return $p in Qp||(Qp[$p]=Qp[$p]||{}),Qp[$p]}function nm(e,t){return em[e]||t}function rm(e){return Zp(`(prefers-color-scheme: dark)`,e)}function im(e){return e==null?`any`:e instanceof Set?`set`:e instanceof Map?`map`:e instanceof Date?`date`:typeof e==`boolean`?`boolean`:typeof e==`string`?`string`:typeof e==`object`?`object`:Number.isNaN(e)?`any`:`number`}var am={boolean:{read:e=>e===`true`,write:e=>String(e)},object:{read:e=>JSON.parse(e),write:e=>JSON.stringify(e)},number:{read:e=>Number.parseFloat(e),write:e=>String(e)},any:{read:e=>e,write:e=>String(e)},string:{read:e=>e,write:e=>String(e)},map:{read:e=>new Map(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e.entries()))},set:{read:e=>new Set(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e))},date:{read:e=>new Date(e),write:e=>e.toISOString()}},om=`vueuse-storage`;function sm(e,t,n,r={}){let{flush:i=`pre`,deep:a=!0,listenToStorageChanges:o=!0,writeDefaults:s=!0,mergeDefaults:c=!1,shallow:l,window:u=Vp,eventFilter:d,onError:f=e=>{console.error(e)},initOnMounted:p}=r,m=(l?K:la)(typeof t==`function`?t():t),h=X(()=>q(e));if(!n)try{n=nm(`getDefaultStorage`,()=>Vp?.localStorage)()}catch(e){f(e)}if(!n)return m;let g=q(t),_=im(g),v=r.serializer??am[_],{pause:y,resume:b}=Lp(m,e=>C(e),{flush:i,deep:a,eventFilter:d});fo(h,()=>T(),{flush:i});let x=!1;u&&o&&(n instanceof Storage?Up(u,`storage`,e=>{(!p||x)&&T(e)},{passive:!0}):Up(u,om,e=>{(!p||x)&&E(e)})),p?Rp(()=>{x=!0,T()}):T();function S(e,t){if(u){let r={key:h.value,oldValue:e,newValue:t,storageArea:n};u.dispatchEvent(n instanceof Storage?new StorageEvent(`storage`,r):new CustomEvent(om,{detail:r}))}}function C(e){try{let t=n.getItem(h.value);if(e==null)S(t,null),n.removeItem(h.value);else{let r=v.write(e);t!==r&&(n.setItem(h.value,r),S(t,r))}}catch(e){f(e)}}function w(e){let t=e?e.newValue:n.getItem(h.value);if(t==null)return s&&g!=null&&n.setItem(h.value,v.write(g)),g;if(!e&&c){let e=v.read(t);return typeof c==`function`?c(e,g):_===`object`&&!Array.isArray(e)?{...g,...e}:e}return typeof t==`string`?v.read(t):t}function T(e){if(!(e&&e.storageArea!==n)){if(e&&e.key==null)m.value=g;else if(!(e&&e.key!==h.value)){y();try{let t=v.write(m.value);(e===void 0||e?.newValue!==t)&&(m.value=w(e))}catch(e){f(e)}finally{e?Ha(b):b()}}}}function E(e){T(e.detail)}return m}function cm(e,t,n={}){let{window:r=Vp,...i}=n,a,o=/* @__PURE__ */ qp(()=>r&&`ResizeObserver`in r),s=()=>{a&&=(a.disconnect(),void 0)},c=fo(X(()=>{let t=q(e);return Array.isArray(t)?t.map(e=>Hp(e)):[Hp(t)]}),e=>{if(s(),o.value&&r){a=new ResizeObserver(t);for(let t of e)t instanceof Element&&a.observe(t,i)}},{immediate:!0,flush:`post`}),l=()=>{s(),c()};return gp(l),{isSupported:o,stop:l}}function lm(e,t={width:0,height:0},n={}){let{window:r=Vp,box:i=`content-box`}=n,a=X(()=>{var t;return(t=Hp(e))==null||(t=t.namespaceURI)==null?void 0:t.includes(`svg`)}),o=/* @__PURE__ */ K(t.width),s=/* @__PURE__ */ K(t.height),{stop:c}=cm(e,([t])=>{let n=i===`border-box`?t.borderBoxSize:i===`content-box`?t.contentBoxSize:t.devicePixelContentBoxSize;if(r&&a.value){let t=Hp(e);if(t){let e=t.getBoundingClientRect();o.value=e.width,s.value=e.height}}else if(n){let e=Mp(n);o.value=e.reduce((e,{inlineSize:t})=>e+t,0),s.value=e.reduce((e,{blockSize:t})=>e+t,0)}else o.value=t.contentRect.width,s.value=t.contentRect.height},n);Rp(()=>{let n=Hp(e);if(n&&`offsetWidth`in n){if(i===`content-box`&&r){let e=r.getComputedStyle(n),t=Number.parseFloat(e.paddingLeft)+Number.parseFloat(e.paddingRight),i=Number.parseFloat(e.paddingTop)+Number.parseFloat(e.paddingBottom),a=Number.parseFloat(e.borderLeftWidth)+Number.parseFloat(e.borderRightWidth),c=Number.parseFloat(e.borderTopWidth)+Number.parseFloat(e.borderBottomWidth);o.value=n.offsetWidth-t-a,s.value=n.offsetHeight-i-c}else o.value=n.offsetWidth,s.value=n.offsetHeight}else n&&(o.value=t.width,s.value=t.height)});let l=fo(()=>Hp(e),e=>{o.value=e?t.width:0,s.value=e?t.height:0});function u(){c(),l()}return{width:o,height:s,stop:u}}function um(e,t,n={}){let{root:r,rootMargin:i,threshold:a=0,window:o=Vp,immediate:s=!0}=n,c=/* @__PURE__ */ qp(()=>o&&`IntersectionObserver`in o),l=X(()=>Mp(q(e)).map(Hp).filter(bp)),u=Q,d=/* @__PURE__ */ K(s),f=c.value?fo(()=>[l.value,Hp(r),q(i),d.value],([e,n,r])=>{if(u(),!d.value||!e.length)return;let i=new IntersectionObserver(t,{root:Hp(n),rootMargin:r,threshold:a});e.forEach(e=>e&&i.observe(e)),u=()=>{i.disconnect(),u=Q}},{immediate:s,flush:`post`}):Q,p=()=>{u(),f(),d.value=!1};return gp(p),{isSupported:c,isActive:d,pause(){u(),d.value=!1},resume(){d.value=!0},stop:p}}var dm=1;function fm(e,t={}){let{throttle:n=0,idle:r=200,onStop:i=Q,onScroll:a=Q,offset:o={left:0,right:0,top:0,bottom:0},observe:s={mutation:!1},eventListenerOptions:c={capture:!1,passive:!0},behavior:l=`auto`,window:u=Vp,onError:d=e=>{console.error(e)}}=t,f=typeof s==`boolean`?{mutation:s}:s,p=/* @__PURE__ */ K(0),m=/* @__PURE__ */ K(0),h=X({get(){return p.value},set(e){_(e,void 0)}}),g=X({get(){return m.value},set(e){_(void 0,e)}});function _(t,n){var r,i;if(!u)return;let a=q(e);if(!a)return;(r=a instanceof Document?u.document.body:a)==null||r.scrollTo({top:q(n)??g.value,left:q(t)??h.value,behavior:q(l)});let o=(a==null||(i=a.document)==null?void 0:i.documentElement)||a?.documentElement||a;h!=null&&(p.value=o.scrollLeft),g!=null&&(m.value=o.scrollTop)}let v=/* @__PURE__ */ K(!1),y=/* @__PURE__ */ Zi({left:!0,right:!1,top:!0,bottom:!1}),b=/* @__PURE__ */ Zi({left:!1,right:!1,top:!1,bottom:!1}),x=e=>{v.value&&(v.value=!1,b.left=!1,b.right=!1,b.top=!1,b.bottom=!1,i(e))},S=Pp(x,n+r),C=e=>{var t;if(!u)return;let n=(e==null||(t=e.document)==null?void 0:t.documentElement)||e?.documentElement||Hp(e),{display:r,flexDirection:i,direction:a}=u.getComputedStyle(n),s=a===`rtl`?-1:1,c=n.scrollLeft;b.left=c<p.value,b.right=c>p.value;let l=Math.abs(c*s)<=(o.left||0),d=Math.abs(c*s)+n.clientWidth>=n.scrollWidth-(o.right||0)-dm;r===`flex`&&i===`row-reverse`?(y.left=d,y.right=l):(y.left=l,y.right=d),p.value=c;let f=n.scrollTop;e===u.document&&!f&&(f=u.document.body.scrollTop),b.top=f<m.value,b.bottom=f>m.value;let h=Math.abs(f)<=(o.top||0),g=Math.abs(f)+n.clientHeight>=n.scrollHeight-(o.bottom||0)-dm;r===`flex`&&i===`column-reverse`?(y.top=g,y.bottom=h):(y.top=h,y.bottom=g),m.value=f},w=e=>{if(!u)return;let t=e.target.documentElement??e.target;C(t),v.value=!0,S(e),a(e)};return Up(e,`scroll`,n?Fp(w,n,!0,!1):w,c),Rp(()=>{try{let t=q(e);if(!t)return;C(t)}catch(e){d(e)}}),f?.mutation&&e!=null&&e!==u&&e!==document&&Jp(e,()=>{let t=q(e);t&&C(t)},{attributes:!0,childList:!0,subtree:!0}),Up(e,`scrollend`,x,c),{x:h,y:g,isScrolling:v,arrivedState:y,directions:b,measure(){let t=q(e);u&&t&&C(t)}}}function pm(e,t,n={}){let{window:r=Vp}=n;return sm(e,t,r?.localStorage,n)}function mm(e){let t=Zp(`(prefers-reduced-motion: reduce)`,e);return X(()=>t.value?`reduce`:`no-preference`)}


var hm=e=>e.startsWith(`/`);function gm(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function _m(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&gm(e.default)}var $=Object.assign;function vm(e,t){let n={};for(let r in t){let i=t[r];n[r]=bm(i)?i.map(e):e(i)}return n}var ym=()=>{},bm=Array.isArray;function xm(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}var Sm=Symbol(``);function Cm(e,t){return $(/* @__PURE__ */ Error(),{type:e,[Sm]:!0},t)}function wm(e,t){return e instanceof Error&&Sm in e&&(t==null||!!(e.type&t))}var Tm=Symbol(``),Em=Symbol(``),Dm=Symbol(``),Om=Symbol(``),km=Symbol(``),Am=Symbol(``),jm=typeof document<`u`,Mm=/#/g,Nm=/&/g,Pm=/\//g,Fm=/=/g,Im=/\?/g,Lm=/\+/g,Rm=/'/g,zm=/%5B/g,Bm=/%5D/g,Vm=/%5E/g,Hm=/%60/g,Um=/%7B/g,Wm=/%7C/g,Gm=/%7D/g,Km=/%20/g


;function qm(e){return e==null?``:encodeURI(``+e).replace(Wm,`|`).replace(zm,`[`).replace(Bm,`]`)}function Jm(e){return qm(e).replace(Um,`{`).replace(Gm,`}`).replace(Vm,`^`)}function Ym(e){return qm(e).replace(Lm,`%2B`).replace(Km,`+`).replace(Mm,`%23`).replace(Nm,`%26`).replace(Rm,`%27`).replace(Hm,"`").replace(Um,`{`).replace(Gm,`}`).replace(Vm,`^`)}function Xm(e){return Ym(e).replace(Fm,`%3D`)}function Zm(e){return qm(e).replace(Mm,`%23`).replace(Im,`%3F`)}function Qm(e){return Zm(e).replace(Pm,`%2F`)}function $m(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}var eh=/\/$/,th=e=>e.replace(eh,``);function nh(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return c=s>=0&&c>s?-1:c,c>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r??=t.slice(0,s),o=t.slice(s,t.length)),r=lh(r??t,n),{fullPath:r+a+o,path:r,query:i,hash:$m(o)}}function rh(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function ih(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&ah(t.matched[r],n.matched[i])&&oh(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function ah(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function oh(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!sh(e[n],t[n]))return!1;return!0}function sh(e,t){return bm(e)?ch(e,t):bm(t)?ch(t,e):(e&&e.valueOf())===(t&&t.valueOf())}function ch(e,t){return bm(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function lh(e,t){if(hm(e))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`){if(s===`..`)a>1&&a--;else break}return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}var uh={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0};function dh(e){let t={};for(let n in uh)Object.defineProperty(t,n,{get:()=>e.value[n],enumerable:!0});return/* @__PURE__ */ Qi(t)}function fh(e){return typeof e==`string`||e&&typeof e==`object`}function ph(e){return typeof e==`string`||typeof e==`symbol`}function mh(e){let t=ao(Dm),n=ao(Om),r=X(()=>{let n=pa(e.to);return t.resolve(n)}),i=X(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(ah.bind(null,i));if(o>-1)return o;let s=bh(e[t-2]);return t>1&&bh(i)===s&&a[a.length-1].path!==s?a.findIndex(ah.bind(null,e[t-2])):o}),a=X(()=>i.value>-1&&yh(n.params,r.value.params)),o=X(()=>i.value>-1&&i.value===n.matched.length-1&&oh(n.params,r.value.params));function s(n={}){if(vh(n)){n.preventDefault?.();let r=t[pa(e.replace)?`replace`:`push`](pa(e.to)).catch(ym);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>r),r}return Promise.resolve()}return{route:r,href:X(()=>r.value.href),isActive:a,isExactActive:o,navigate:s}}function hh(e){return e.length===1?e[0]:e}var gh=/* @__PURE__ */ Go({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:mh,setup(e,{slots:t}){let n=/* @__PURE__ */ Zi(mh(e)),{options:r}=ao(Dm),i=X(()=>({[xh(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[xh(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&hh(t.default(n));return e.custom?r:zl(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}}),_h=/\b_blank\b/i;function vh(e,t=e.currentTarget){return!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.defaultPrevented||e.button||_h.test(t?.getAttribute?.(`target`)||``))}function yh(e,t){for(let n in t){let r=t[n],i=e[n];if(bm(r)){if(!bm(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}else if(r!==i)return!1}return!0}function bh(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}var xh=(e,t,n)=>e??t??n;


function Sh(e){if(!e){if(jm){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^/]+/,``)}else e=`/`}return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),th(e)}var Ch=/^[^#]+#/;function wh(e,t){return e.replace(Ch,`#`)+t}function Th(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}function Eh(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=Th(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}var Dh=`vue-router:scroll`;function Oh(){try{return $({},JSON.parse(sessionStorage[Dh]))}catch{return{}}}var kh=/*#__PURE__*/ Oh();function Ah(){try{sessionStorage[Dh]=JSON.stringify(kh)}catch{}}function jh(e,t){return(history.state?history.state.position-t:-1)+e}function Mh(e,t=0){history.scrollRestoration===`manual`&&(kh[jh(e,t)]={left:window.scrollX,top:window.scrollY},Ah())}function Nh(e){let t=jh(e,0),n=kh[t];return delete kh[t],Ah(),n}function Ph(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(Lm,` `),i=r.indexOf(`=`),a=$m(i<0?r:r.slice(0,i)),o=i<0?null:$m(r.slice(i+1));if(a in t){let e=t[a];bm(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function Fh(e){let t=``;for(let n in e){let r=e[n];n=Xm(n),r==null?r!==void 0&&(t+=(t.length?`&`:``)+n):(bm(r)?r.map(e=>e&&Ym(e)):[r&&Ym(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function Ih(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=bm(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}function Lh(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function Rh(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(Cm(4,{from:n,to:t})):e instanceof Error?c(e):fh(e)?c(Cm(2,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r?r.instances[i]:void 0,t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function zh(e,t){return e.__vapor?void 0:(e.__vccOpts||e)[t]}function Bh(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(t===`beforeRouteEnter`||o.instances[e]){if(gm(s)){let c=zh(s,t);c&&a.push(Rh(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=_m(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=zh(s,t);return c&&Rh(c,n,r,o,e,i)()}))}}}return a}function Vh(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>ah(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>ah(e,s))||i.push(s))}return[n,r,i]}


var Hh={name:{type:String,default:`default`},route:Object};function Uh(e){let t=ao(km),n=X(()=>e.route||t.value),r=ao(Em,0),i=X(()=>{let e=pa(r),{matched:t}=n.value,i;for(;(i=t[e])&&!i.components;)e++;return e}),a=X(()=>n.value.matched[i.value]);io(Em,X(()=>i.value+1)),io(Tm,a),io(km,n),io(Om,dh(n));let o=/* @__PURE__ */ new Set;io(Am,o);let s=/* @__PURE__ */ K(),c=uh;return fo(()=>[s.value,a.value,e.name],([e,t,n],[r,i,a])=>{t&&i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards)),!e||!t||i&&ah(t,i)&&r||(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),[n,a,s,e=>{if(c!==e&&n.value===e){let t=c;c=e;for(let n of o)n(e,t)}}]}var Wh=/*#__PURE__*/ Go({name:`RouterView`,inheritAttrs:!1,props:Hh,compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let[r,i,a,o,s]=Uh(e),{app:c}=Sl().appContext;return()=>{let s=r.value,l=e.name,u=i.value,d=u&&u.components[l];if(!d)return Gh(n.default,{Component:d,route:s});let f=e=>{u.instances[l]=a.value,Ha(()=>{for(;!e.el&&e.component;)e=e.component.subTree;e.el?.getRootNode()===c._container.getRootNode()&&o(s)})},p=u.props[l],m=zl(d,$({},p?p===!0?s.params:typeof p==`function`?p(s):p:null,t,{onVnodeUnmounted:e=>{e.component.isUnmounted&&(u.instances[l]=null)},onVnodeMounted:f,onVnodeUpdated:f,ref:a}));return Gh(n.default,{Component:m,route:s})||m}}});function Gh(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var Kh=Wh;


function qh(){return ao(Dm)}


function Jh(e=``){let t=[],n=[[``,{}]],r=0;e=Sh(e);function i(e,t={}){r++,r!==n.length&&n.splice(r),n.push([e,t])}function a(e,n,{direction:r,delta:i}){let a={direction:r,delta:i,type:`pop`};for(let r of t)r(e,n,a)}let o={location:``,state:{},base:e,createHref:wh.bind(null,e),replace(e,t){n.splice(r--,1),i(e,t)},push(e,t){i(e,t)},listen(e){return t.push(e),()=>{let n=t.indexOf(e);n>-1&&t.splice(n,1)}},destroy(){t=[],n=[[``,{}]],r=0},go(e,t=!0){let i=this.location,o=e<0?`back`:`forward`,s=r;r=Math.max(0,Math.min(r+e,n.length-1)),e=r-s,t&&e&&a(this.location,i,{direction:o,delta:e})}};return Object.defineProperty(o,"location",{enumerable:!0,get:()=>n[r][0]}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>n[r][1]}),o}var Yh={type:0,value:``},Xh=/[a-zA-Z0-9_]/;function Zh(e){if(!e)return[[]];if(e===`/`)return[[Yh]];if(!hm(e))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=0,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){if(!l)return;let r=a[a.length-1];if(r?.type===1&&r.repeatable)throw/* @__PURE__ */ SyntaxError(`Invalid path "${e}"`);if(n===0)a.push({type:0,value:l});else if(n===1||n===2||n===3){if(a.length&&(c===`*`||c===`+`))throw/* @__PURE__ */ SyntaxError(`Invalid path "${e}"`);a.push({type:1,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})}else t(`Invalid state to consume buffer`);l=``}function f(){l+=c}for(;s<e.length;)switch(c=e[s++],n){case 0:c===`\\`?(r=n,n=4):c===`/`?(l&&d(),o()):c===`:`?(d(),n=1):f();break;case 4:f(),n=r;break;case 1:c===`(`?n=2:Xh.test(c)?f():(d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case 2:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=3:u+=c;break;case 3:d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`)}return n===2&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}var Qh=`[^/]+?`,$h={sensitive:!1,strict:!1,start:!0,end:!0},eg=/[.+*?^${}()[\]/\\|]/g;function tg(e,t){let n=$({},$h,t),r=[],i=n.start?`^`:``,a=[],o=e.some(e=>e.some(e=>e.type===1&&/\\[1-9k]/.test(e.regexp||``)));for(let t of e){let e=t.length?[]:[90];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let s=t[r],c=40+(n.sensitive?.25:0);if(s.type===0)r||(i+=`/`),i+=s.value.replace(eg,`\\$&`),c+=40;else if(s.type===1){let{value:e,repeatable:n,optional:l,regexp:u}=s;a.push({name:e,repeatable:n,optional:l});let d=u||Qh;if(d!==Qh){c+=10;try{RegExp(`(${d})`)}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${d}): `+t.message)}}let f=n&&d!==`.+`&&d!==`.*`?`((?:${d})(?:/(?:${d}))*)`:`(${d})`,p=t[r+1],m=t[r+2];o||u||n||!m||m.type!==1||m.regexp||p.type!==0||(f=`([^/](?:(?!${p.value.replace(eg,`\\$&`)})[^/])*)`),r||(f=l&&t.length<2?`(?:/${f})`:`/`+f),l&&(f+=`?`),i+=f,c+=20,l&&(c+=-8),n&&(c+=-20),d===`.*`&&(c+=-50)}e.push(c)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=.7000000000000001}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let s=new RegExp(i,n.sensitive?``:`i`);function c(e){let t=e.match(s),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function l(t){let n=``,r=!1;for(let i of e){r&&n.endsWith(`/`)||(n+=`/`),r=!1;for(let e of i)if(e.type===0)n+=e.value;else if(e.type===1){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(bm(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=bm(c)?c.join(`/`):c;if(!l){if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`)}n+=l}}return n||`/`}return{re:s,score:r,keys:a,parse:c,stringify:l}}function ng(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function rg(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=ng(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(ig(r))return 1;if(ig(i))return-1}return i.length-r.length}function ig(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}var ag={strict:!1,end:!0,sensitive:!1};function og(e,t,n){let r=$(tg(Zh(e.path),n),{record:e,parent:t,children:[],alias:[]});return t&&!r.record.aliasOf==!t.record.aliasOf&&t.children.push(r),r}function sg(e,t){let n=[],r=/* @__PURE__ */ new Map;t=xm(ag,t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=lg(e);s.aliasOf=r&&r.record;let l=xm(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(lg($({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&!hm(u)){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=og(t,n,l),r?r.alias.push(d):(f||=d,f!==d&&f.alias.push(d),i&&e.name&&!dg(d)&&o(e.name)),gg(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r||=d}return f?()=>{o(f)}:ym}function o(e){if(ph(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name)),e.children.forEach(o),e.alias.forEach(o)}}function s(){return n}function c(e){let t=mg(e,n);n.splice(t,0,e),e.record.name&&!dg(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw Cm(1,{location:e});s=i.record.name;let n=cg(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name));a=$({},n,e.params&&cg(e.params,i.keys.map(e=>e.name))),pg(i,a,n),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name,i.keys.forEach(e=>{e.optional&&!a[e.name]&&delete a[e.name]}));else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw Cm(1,{location:e,currentLocation:t});s=i.record.name,a=$({},t.params,e.params),pg(i,a,t.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:fg(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function cg(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function lg(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:ug(e),children:e.children||[],instances:{},leaveGuards:/* @__PURE__ */ new Set,updateGuards:/* @__PURE__ */ new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function ug(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function dg(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function fg(e){return e.reduce((e,t)=>$(e,t.meta),{})}function pg(e,t,n){for(let r in t)if(t[r]==null){let i=e.keys.find(e=>e.name===r);i&&!i.optional&&r in n?t[r]=n[r]:delete t[r]}}function mg(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;rg(e,t[i])<0?r=i:n=i+1}let i=hg(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function hg(e){let t=e;for(;t=t.parent;)if(gg(t)&&rg(e,t)===0)return t}function gg({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function _g(e){let t=e.matcher||sg(e.routes,e),n=e.parseQuery||Ph,r=e.stringifyQuery||Fh,i=e.history,a=Lh(),o=Lh(),s=Lh(),c=/* @__PURE__ */ K(uh),l=/* @__PURE__ */ K(0),u=uh;jm&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let d=vm.bind(null,e=>``+e),f=vm.bind(null,e=>e==null?e:Qm(e)),p=vm.bind(null,$m);function m(e,n){let r,i;ph(e)?(r=t.getRecordMatcher(e),i=n):i=e;let a=t.addRoute(i,r);return l.value++,()=>{a(),l.value++}}function h(e){let n=t.getRecordMatcher(e);n&&(t.removeRoute(n),l.value++)}function g(){t.clearRoutes(),l.value++}function _(){return t.getRoutes().map(e=>e.record)}function v(e){return!!t.getRecordMatcher(e)}function y(e,a){if(l.value,typeof e==`string`){a||=e.startsWith(`/`)?uh:c.value;let r=nh(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return $(r,o,{params:p(o.params),redirectedFrom:void 0,href:s})}a=$({},a||(e.path!=null&&e.path.startsWith(`/`)&&!(`name`in e&&e.name)?uh:c.value));let o;e.path==null?(o=$({},e,{params:f(e.params)}),a.params=f(a.params)):o=$({},e,{path:nh(n,e.path,a.path).path});let s=t.resolve(o,a),u=e.hash||``;s.params=d(p(s.params));let m=rh(r,$({},e,{hash:Jm(u),path:s.path})),h=i.createHref(m);return $({fullPath:m,hash:u,query:r===Fh?Ih(e.query):e.query||{}},s,{redirectedFrom:void 0,href:h})}function b(e){return typeof e==`string`?nh(n,e,c.value.path):$({},e)}function x(e,t){if(u!==e)return Cm(8,{from:t,to:e})}function S(e){return T(e)}function C(e){return S($(b(e),{replace:!0}))}function w(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=b(i):{path:i},i.params={}),$({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function T(e,t){let n=u=y(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,l=w(n,i);if(l)return T($(b(l),{state:typeof l==`object`?$({},a,l.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return!o&&ih(r,i,n)&&(f=Cm(16,{to:d,from:i}),ue(i,i)),(f?Promise.resolve(f):ee(d,i)).catch(e=>wm(e)?wm(e,2)?e:le(e):se(e,d,i)).then(e=>{if(e){if(wm(e,2))return T($({replace:s},b(e.to),{state:typeof e.to==`object`?$({},a,e.to.state):a,force:o}),t||d)}else e=ne(d,i,!0,s,a);return te(d,i,e),e})}function E(e,t){let n=x(e,t);return n?Promise.reject(n):Promise.resolve()}function D(e){let t=k.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function ee(e,t){let n,[r,i,s]=Vh(e,t);n=Bh(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(Rh(r,e,t))});let c=E.bind(null,e,t);return n.push(c),me(n).then(()=>{n=[];for(let r of a.list())n.push(Rh(r,e,t));return n.push(c),me(n)}).then(()=>{n=Bh(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(Rh(r,e,t))});return n.push(c),me(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter){if(bm(r.beforeEnter))for(let i of r.beforeEnter)n.push(Rh(i,e,t));else n.push(Rh(r.beforeEnter,e,t))}return n.push(c),me(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=Bh(s,`beforeRouteEnter`,e,t,D),n.push(c),me(n))).then(()=>{n=[];for(let r of o.list())n.push(Rh(r,e,t));return n.push(c),me(n)}).catch(e=>wm(e,8)?e:Promise.reject(e))}function te(e,t,n){s.list().forEach(r=>D(()=>r(e,t,n)))}function ne(e,t,n,r,a){let o=x(e,t);if(o)return o;let s=t===uh,l=jm&&(s||!n)&&Nh(e.fullPath);n&&(r||s?i.replace(e.fullPath,a):i.push(e.fullPath,a)),c.value=e,ue(e,t,l),le()}let O;function re(){O||=i.listen((e,t,n)=>{if(!pe.listening)return;let r=y(e),a=w(r,pe.currentRoute.value);if(a){T($(a,{replace:!0,force:!0}),r).catch(ym);return}u=r;let o=c.value;jm&&n.delta&&Mh(o.fullPath,n.delta),ee(r,o).catch(e=>wm(e,12)?e:wm(e,2)?(T($(b(e.to),{force:!0}),r).then(e=>{wm(e,20)&&!n.delta&&n.type===`pop`&&i.go(-1,!1)}).catch(ym),Promise.reject()):(n.delta&&i.go(-n.delta,!1),se(e,r,o))).then(e=>{e||=ne(r,o,!1),e&&(n.delta&&!wm(e,8)?i.go(-n.delta,!1):n.type===`pop`&&wm(e,20)&&i.go(-1,!1)),te(r,o,e)}).catch(ym)})}let ie=Lh(),ae=Lh(),oe;function se(e,t,n){le(e);let r=ae.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function ce(){return oe&&c.value!==uh?Promise.resolve():new Promise((e,t)=>{ie.add([e,t])})}function le(e){return oe||(oe=!e,re(),ie.list().forEach(([t,n])=>e?n(e):t()),ie.reset()),e}function ue(t,n,r){let{scrollBehavior:i}=e;return!jm||!i?Promise.resolve():Ha().then(()=>i(t,n,r||null)).then(e=>t===c.value&&e&&Eh(e)).catch(e=>t===c.value&&se(e,t,n))}let de=e=>i.go(e),fe,k=/* @__PURE__ */ new Set,pe={currentRoute:c,listening:!0,addRoute:m,removeRoute:h,clearRoutes:g,hasRoute:v,getRoutes:_,resolve:y,options:e,push:S,replace:C,go:de,back:()=>de(-1),forward:()=>de(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:ae.add,isReady:ce,install(e){e.vapor||(e.component(`RouterLink`,gh),e.component(`RouterView`,Kh)),e.config.globalProperties.$router=pe,Object.defineProperty(e.config.globalProperties,"$route",{enumerable:!0,get:()=>pa(c)}),jm&&!fe&&c.value===uh&&(fe=!0,S(i.location).catch(e=>{})),e.provide(Dm,pe),e.provide(Om,dh(c)),e.provide(km,c);let t=e.unmount;k.add(e),e.unmount=function(){k.delete(e),k.size<1&&(u=uh,O&&O(),O=null,c.value=uh,fe=!1,oe=!1),t()}}};function me(e){return e.reduce((e,t)=>e.then(()=>D(t)),Promise.resolve())}return pe}function vg(e){return typeof e==`object`?e.key:e}function yg(e,t){let n=e.length;return new Proxy(e,{get(e,r,i){if(typeof r==`string`){let i=r.charCodeAt(0);if(i>=48&&i<=57){let i=+r;if(Number.isInteger(i)&&i>=0&&i<n){let n=e[i];if(typeof n!=`object`){let r=t[i*2];n=e[i]={index:i,key:n,start:r,size:t[i*2+1],end:r+t[i*2+1],lane:0}}return n}}if(r===`length`)return n}return Reflect.get(e,r,i)}})}function bg(e,t,n){let r=n.initialDeps??[],i,a=!0;function o(){let o=e();return(o.length!==r.length||o.some((e,t)=>r[t]!==e))&&(r=o,i=t(...o),n?.onChange&&!(a&&n.skipInitialOnChange)&&n.onChange(i),a=!1),i}return o.updateDeps=e=>{r=e},o}function xg(e,t){if(e===void 0)throw Error(`Unexpected undefined${t?`: ${t}`:``}`);return e}var Sg=(e,t)=>Math.abs(e-t)<1.01,Cg=(e,t,n)=>{let r;return Object.assign(function(...i){e.clearTimeout(r),r=e.setTimeout(()=>t.apply(this,i),n)},{cancel:()=>{e.clearTimeout(r)}})};function wg({offset:e,isScrolling:t,elementMax:n,holdOffset:r,scrollOffset:i,pendingWrite:a,clampedMaxAtWrite:o}){return t&&a===null&&e===i?`spurious`:a!==null&&Math.abs(e-a.target)<1.5?`readBack`:a!==null&&!a.smooth&&n!==null&&a.target>n+r+.5&&Math.abs(e-(n+r))<1.5||a!==null&&!a.smooth&&a.lowMaxes?.some(t=>Math.abs(e-t)<1.5)?`clampedReadBack`:o!==null&&Math.abs(e-o)<1.5?`clampedEcho`:`external`}var Tg=e=>e===`smooth`||e===`smoothFinishing`;function Eg({kind:e,offset:t,command:n,target:r}){return e!==`spurious`&&e!==`readBack`&&e!==`clampedReadBack`&&n?.index!=null&&n.phase!==`queued`&&!Tg(n.phase)&&!Sg(t,n.lastTargetOffset)&&!Sg(t,r())&&e!==`clampedEcho`}var Dg=40;function Og(e){let t=e[e.length-1];if(t===void 0)return!1;let n=e.length-2;for(;n>=0&&t.t-e[n].t<Dg;)n--;if(n<0)return!1;let r=e[n],i=n-1;for(;i>=0&&r.t-e[i].t<Dg;)i--;if(i<0)return!1;let a=e[i],o=(t.offset-r.offset)/(t.t-r.t),s=(r.offset-a.offset)/(r.t-a.t);return o*s>=0&&Math.abs(o)>=2*Math.abs(s)&&Math.abs(o)-Math.abs(s)>=.8}function kg(e){let t=e[e.length-1];if(t===void 0)return!1;let n=e.length-2;for(;n>=0&&t.t-e[n].t<Dg;)n--;if(n<0)return!1;let r=e[n];return Math.abs(t.offset-r.offset)/(t.t-r.t)>=.05}var Ag,jg=()=>{if(Ag!==void 0)return Ag;if(typeof navigator>`u`)return Ag=!1;if(/iP(hone|od|ad)/.test(navigator.userAgent))return Ag=!0;let e=navigator.maxTouchPoints;return Ag=navigator.platform===`MacIntel`&&e!==void 0&&e>0},Mg,Ng=()=>Mg===void 0?Mg=jg()&&typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(`overflow-anchor: auto`):Mg,Pg=()=>!jg()||Ng(),Fg={capture:!0,passive:!0},Ig=class{constructor(e){this.host=e,this._touch=null,this.inMotion=()=>this._touch!==null&&this._touch.phase!==`lateFling`,this.dragging=()=>this._touch?.phase===`down`&&this._touch.moved,this.tail=()=>this._touch?.phase===`tail`?this._touch.moved?`fling`:`tap`:null,this.onScroll=({isScrolling:e,ownReadBack:t,moved:n,external:r})=>(e&&this._touch?.phase===`tail`?this._openTail(this._touch.moved||!t,!1):this._touch?.phase===`lateFling`&&(this.host.now()>this._touch.until?this._touch=null:r&&e&&n&&this._openTail(!0,!1)),!t&&e&&n&&this._touch?.phase===`down`?(this._touch.moved=!0,!0):!1),this.touchStart=()=>{this.end(),this._touch={phase:`down`,moved:!1}},this.touchEnd=()=>{let e=this._touch?.phase===`down`&&this._touch.moved;this.end(),this._openTail(e,e)},this.end=()=>{let e=this.host.getWindow();this._touch?.phase===`tail`&&e!=null&&e.clearTimeout(this._touch.timerId),this._touch=null},this.listen=e=>{let t=()=>this.touchStart(),n=()=>this.touchEnd();return e.addEventListener(`touchstart`,t,Fg),e.addEventListener(`touchend`,n,Fg),e.addEventListener(`touchcancel`,n,Fg),()=>{e.removeEventListener(`touchstart`,t,Fg),e.removeEventListener(`touchend`,n,Fg),e.removeEventListener(`touchcancel`,n,Fg),this.end()}},this._openTail=(e,t)=>{let n=this.host.getWindow();if(n==null)return;this.end();let r={phase:`tail`,moved:e,awaitingFling:t,timerId:n.setTimeout(()=>{this.host.tailStillMoving()?this._openTail(r.moved,r.awaitingFling):(this._touch=r.awaitingFling?{phase:`lateFling`,until:this.host.now()+1e3}:null,this.host.onTailClosed())},150)};this._touch=r}}get touch(){return this._touch}},Lg=e=>{let{clientWidth:t,clientHeight:n}=e;return{width:t,height:n}},Rg=e=>{let t=/* @__PURE__ */ new Set;return{schedule:n=>{let r=e.requestAnimationFrame(()=>{t.delete(r),n()});t.add(r)},cancel:()=>{t.forEach(t=>e.cancelAnimationFrame(t)),t.clear()}}},zg=e=>e,Bg=e=>{let t=e.overscan*Math.max(e.lanes??1,1),n=Math.max(e.startIndex-t,0),r=Math.min(e.endIndex+t,e.count-1)-n+1,i=Array(r);for(let e=0;e<r;e++)i[e]=n+e;return i},Vg=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=e.targetWindow;if(!r)return;let i=e=>{let{width:n,height:r}=e;t({width:Math.round(n),height:Math.round(r)})};if(i(Lg(n)),!r.ResizeObserver)return()=>{};let a=Rg(r),o=new r.ResizeObserver(()=>{let t=()=>{i(Lg(n))};e.options.useAnimationFrameWithResizeObserver?a.schedule(t):t()});return o.observe(n,{box:`content-box`}),()=>{o.unobserve(n),a.cancel()}},Hg={passive:!0},Ug=typeof window>`u`||`onscrollend`in window,Wg=(e,t,n)=>{let r=e.scrollElement;if(!r)return;let i=e.targetWindow;if(!i)return;let a=e.options.useScrollendEvent&&Ug,o=0,s=a?null:Cg(i,()=>t(n(r),!1),e.options.isScrollingResetDelay),c=e=>()=>{o=n(r),s?.(),t(o,e)},l=c(!0),u=c(!1);return r.addEventListener(`scroll`,l,Hg),a&&r.addEventListener(`scrollend`,u,Hg),()=>{r.removeEventListener(`scroll`,l),a&&r.removeEventListener(`scrollend`,u),s?.cancel()}},Gg=(e,t)=>Wg(e,t,t=>{let{horizontal:n,isRtl:r}=e.options;return n?t.scrollLeft*(r&&-1||1):t.scrollTop}),Kg=(e,t,n)=>{if(n.options.useCachedMeasurements){let t=n.indexFromElement(e),r=n.options.getItemKey(t);return n.itemSizeCache.get(r)??n.options.estimateSize(t)}if(t?.borderBoxSize){let e=t.borderBoxSize[0];if(e)return Math.round(e[n.options.horizontal?`inlineSize`:`blockSize`])}if(!t){let t=n.indexFromElement(e),r=n.options.getItemKey(t),i=n.itemSizeCache.get(r);if(i!==void 0)return i}return e[n.options.horizontal?`offsetWidth`:`offsetHeight`]},qg=(e,{adjustments:t=0,behavior:n},r)=>{var i;let{scrollElement:a,options:o}=r,s=e+t,c=o.horizontal&&o.isRtl&&a!==null&&`ownerDocument`in a;(i=a?.scrollTo)==null||i.call(a,{[o.horizontal?`left`:`top`]:c?-s:s,behavior:n})},Jg=(e,t)=>e===`smooth`?t?`smoothLanded`:`smooth`:`instant`,Yg=e=>e?.phase===`smooth`||e?.phase===`smoothLanded`;function Xg(e,t,n,r){if(t===0)return!1;let i=r(0),a=/* @__PURE__ */ new Set,o=0;for(;o<e;){let e=n(o);if(e===i)break;a.add(e),o++}let s=e-o;if(s===0||s>=t)return!1;for(let e=0;e<s;e++)if(r(e)!==n(o+e))return!1;for(let e=s;e<t;e++)if(a.has(r(e)))return!1;return!0}var Zg=class{constructor(e){this.unsubs=[],this.scrollElement=null,this.targetWindow=null,this.isScrolling=!1,this.scrollState=null,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache=/* @__PURE__ */ new Map,this.itemSizeCacheVersion=0,this.laneAssignments=/* @__PURE__ */ new Map,this.pendingMin=null,this.prevLanes=void 0,this.lanesChangedFlag=!1,this.lanesSettling=!1,this.pendingScrollAnchor=null,this.scrollRect=null,this.scrollOffset=null,this.scrollDirection=null,this._holdOffset=0,this._reportedOverscroll=!1,this._iosGesture=new Ig({getWindow:()=>this.targetWindow,now:()=>this.now(),tailStillMoving:()=>{let e=this.scrollState;if(e?.phase!==`queued`||this.pendingWrite!==null)return!1;let t=this._readElementOffset();return t===null||this._lastElementOffset===null||Math.abs(t-this._lastElementOffset)<1?!1:(this._lastElementOffset=t,e.samples=[...e.samples??[],{t:this.now(),offset:t}],!0)},onTailClosed:()=>{let e=this.scrollState;e?.phase===`queued`&&kg(e.samples??[])&&(this.scrollState=null),this._flushHoldIfReady(!0),this._writeAwaitingCommand(),this._retryClampedAdjustment()}}),this._lastElementOffset=null,this.pendingWrite=null,this._clampedAdjustment=null,this.elementsCache=/* @__PURE__ */ new Map,this._resizeBatch=null,this.now=()=>{var e;return((e=this.targetWindow?.performance)?.now)?.call(e)??Date.now()},this.observer=/* @__PURE__ */ (()=>{let e=null,t=null,n=!1,r=!1,i=/* @__PURE__ */ new Set,a=()=>{if(e)return e;let r=this.targetWindow;if(!r||!r.ResizeObserver)return null;let i=t=Rg(r);return e=new r.ResizeObserver(e=>{let t=()=>{let t={sync:!1};this._resizeBatch=t;try{e.forEach(o)}finally{this._resizeBatch=null,t.notify&&(this.notify(t.sync),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment(),this.measureElement(null))}};if(this.options.useAnimationFrameWithResizeObserver)i.schedule(t);else{n=!0;try{t()}finally{n=!1}}})},o=e=>{let t=e.target,n=this.indexFromElement(t);if(t.isConnected)this.isIndexInRange(n)&&this.shouldMeasureDuringScroll(n)&&this.resizeItem(n,this.options.measureElement(t,e,this));else{this.observer.unobserve(t);for(let[e,n]of this.elementsCache)if(n===t){this.elementsCache.delete(e);break}}};return{disconnect:()=>{var n;(n=a())==null||n.disconnect(),t?.cancel(),i.clear(),r=!1,e=null,t=null},observe:o=>{let s=a();s&&(n?(i.add(o),r||(r=!0,t?.schedule(()=>{r=!1,i.forEach(t=>{t.isConnected&&e?.observe(t,{box:`border-box`})}),i.clear()}))):s.observe(o,{box:`border-box`}))},unobserve:e=>{var t;i.delete(e),(t=a())==null||t.unobserve(e)}}})(),this.range=null,this.setOptions=e=>{let t={debug:!1,initialOffset:0,overscan:1,paddingStart:0,paddingEnd:0,scrollPaddingStart:0,scrollPaddingEnd:0,horizontal:!1,getItemKey:zg,rangeExtractor:Bg,onChange:()=>{},measureElement:Kg,initialRect:{width:0,height:0},scrollMargin:0,gap:0,indexAttribute:`data-index`,initialMeasurementsCache:[],lanes:1,anchorTo:`start`,followOnAppend:!1,scrollEndThreshold:1,isScrollingResetDelay:150,enabled:!0,isRtl:!1,useScrollendEvent:!1,useAnimationFrameWithResizeObserver:!1,laneAssignmentMode:`estimate`,useCachedMeasurements:!1};for(let n in e){let r=e[n];r!==void 0&&(t[n]=r)}let n=this.options,r=null,i=null,a=!1;if(n!==void 0&&n.enabled&&t.enabled&&t.anchorTo===`end`&&this.scrollElement!==null){let e=n.count,o=t.count,s=this.getMeasurements(),c=this._singleLaneMeasurements?.items??s,l=e=>vg(c[e]),u=e>0?l(0):null,d=e>0?l(e-1):null;if(o!==e||e>0&&o>0&&(t.getItemKey(0)!==u||t.getItemKey(o-1)!==d)){a=!0;let c=e>0?this.getVirtualItemForOffset(this.getScrollOffset())??s[0]:null;c&&(r=[c.key,this.getScrollOffset()-c.start]);let u=t.followOnAppend===!0?`auto`:t.followOnAppend||null;u&&o>0&&this.isAtEnd(n.scrollEndThreshold)&&(e===0||t.getItemKey(o-1)!==d)&&(o>e||Xg(e,o,l,t.getItemKey))&&(i=u)}}this.options=t,a&&(this.pendingMin=0,this.itemSizeCacheVersion++);let o=null;if(r&&this.scrollOffset!==null&&!this._awaitingCommandReadBack()){let[e,t]=r,n=this.getMeasurements(),{count:a,getItemKey:s}=this.options,c=0;for(;c<a&&s(c)!==e;)c++;if(c<a){let e=n[c];if(e){let n=Math.max(0,e.start+t);!i&&n!==this.scrollOffset&&(o=n-this.scrollOffset,this.scrollOffset=n)}}}i?this.pendingScrollAnchor={kind:`follow`,behavior:i}:o!==null&&(this._canWriteScroll()?this.pendingScrollAnchor={kind:`anchor`,delta:o}:(this._holdOffset+=o,this._followOffsetTarget(o)))},this.notify=e=>{var t,n;(n=(t=this.options).onChange)==null||n.call(t,this,e)},this.maybeNotify=bg(()=>(this.calculateRange(),[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]),e=>{this.notify(e)},{key:!1,debug:()=>this.options.debug,initialDeps:[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]}),this.cleanup=()=>{var e;this.unsubs.filter(Boolean).forEach(e=>e()),this.unsubs=[],this.observer.disconnect(),this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null,(e=this._momentumStop)==null||e.restore(),this._momentumStop=null,this.isScrolling=!1,this.scrollDirection=null,this._holdOffset=0,this._reportedOverscroll=!1,this._clampedAdjustment=null,this.pendingWrite=null,this.scrollElement=null,this.targetWindow=null},this._didMount=()=>()=>{this.cleanup()},this._willUpdate=()=>{let e=this.options.enabled?this.options.getScrollElement():null;if(this.scrollElement!==e){if(this.cleanup(),!e){this.maybeNotify();return}this.scrollElement=e,this.targetWindow=this.scrollElement&&`ownerDocument`in this.scrollElement?this.scrollElement.ownerDocument.defaultView:this.scrollElement?.window??null,this.elementsCache.forEach(e=>{this.observer.observe(e)}),this.unsubs.push(this.options.observeElementRect(this,e=>{this.scrollRect=e,this.maybeNotify()})),this.unsubs.push(this.options.observeElementOffset(this,(e,t)=>{let n=t?this._elementMaxScrollOffset():null,r=this._reportedOverscroll;this._reportedOverscroll=e<0||n!==null&&e>n+1;let i=e;this._lastElementOffset=i,e=this._toLayoutOffset(e);let a=this._classifyScrollEvent(e,t,n);if(a===`spurious`)return;a===`readBack`?e=this.pendingWrite.target:a===`clampedReadBack`&&this.scrollState?.index!=null&&e<this.getMaxScrollOffset()-1.5?this.scrollState.lastTargetOffset=e:Eg({kind:a,offset:e,command:this.scrollState,target:()=>this.getScrollStateTarget(this.scrollState)})&&(this.scrollState=null),this.pendingWrite=null,this._clampedAdjustment!==null&&Math.abs(e-this._clampedAdjustment.maxAtWrite)>=1.5&&(this._clampedAdjustment=null);let o=this.getScrollOffset(),s=this.scrollDirection;this.scrollDirection=t?o===e?this.scrollDirection:o<e?`forward`:`backward`:null,this.scrollOffset=e,this.isScrolling=t;let c=this.scrollState;if(c?.phase===`queued`&&a===`external`&&t){if(r||this._reportedOverscroll)c.samples=[];else{let e=this.now();c.samples=[...(c.samples??[]).filter(t=>e-t.t<=200),{t:e,offset:i}],(s!==null&&this.scrollDirection!==s||Og(c.samples))&&(this.scrollState=null)}}this._iosGesture.onScroll({isScrolling:t,ownReadBack:a===`readBack`,moved:e!==o,external:a===`external`&&this.scrollState?.phase!==`smooth`&&this.scrollState?.phase!==`smoothFinishing`})&&this.scrollState?.phase===`queued`&&(this.scrollState=null),this._flushHoldIfReady(!0),this.scrollState&&this.scheduleScrollReconcile(),this.maybeNotify()})),`addEventListener`in this.scrollElement&&this.unsubs.push(this._iosGesture.listen(this.scrollElement)),this._scrollToOffset(this.getScrollOffset())}this._noteClampMax();let t=this.pendingScrollAnchor;this.pendingScrollAnchor=null,t&&this.scrollElement&&this.options.enabled&&(t.kind===`anchor`?this._canWriteScroll()?Yg(this.scrollState)&&!Sg(this.getScrollOffset()-t.delta,this.scrollState.lastTargetOffset)||(this._followOffsetTarget(t.delta),this._scrollToOffset(this.getScrollOffset())):(this._holdOffset+=t.delta,this._followOffsetTarget(t.delta),this.notify(!1)):this.scrollToEnd({behavior:t.behavior})),this._flushHoldIfReady(!1),this._retryClampedAdjustment()},this._classifyScrollEvent=(e,t,n)=>wg({offset:e,isScrolling:t,elementMax:n,holdOffset:this._holdOffset,scrollOffset:this.scrollOffset,pendingWrite:this.pendingWrite,clampedMaxAtWrite:this._clampedAdjustment?.maxAtWrite??null}),this._retryClampedAdjustment=()=>{if(this._clampedAdjustment===null||!this.scrollElement||!this.options.enabled||!this._canWriteScroll())return;let{target:e,maxAtWrite:t}=this._clampedAdjustment,n=this.getMaxScrollOffset();n>t+.5&&(this._clampedAdjustment=e>n+.5?{target:e,maxAtWrite:n}:null,this._scrollToOffset(e))},this._writeAwaitingCommand=()=>{let e=this.scrollState;if(e===null||e.phase!==`queued`)return;let{behavior:t}=e;this.getMeasurements();let n=this.getScrollStateTarget(e);e.lastTargetOffset=n,this._clampedAdjustment=null,e.phase=Jg(t,e.index!=null&&Sg(n,this.getScrollOffset())),this._scrollToOffset(n,{behavior:t}),this.scheduleScrollReconcile()},this._readElementOffset=()=>{let e=this.scrollElement;if(e==null)return null;let{horizontal:t,isRtl:n}=this.options;return typeof e.scrollTop==`number`?t?e.scrollLeft*(n&&-1||1):e.scrollTop:typeof e.scrollY==`number`?t?e.scrollX:e.scrollY:null},this._canWriteScroll=()=>!(jg()&&this._iosGesture.inMotion())&&!this._reportedOverscroll,this._flushHoldIfReady=e=>{if(this._holdOffset===0||!this.scrollElement||!this.options.enabled||!this._canWriteScroll()||this.scrollState?.phase===`smooth`)return;this._holdOffset=0,this.scrollOffset!==null&&this.scrollOffset<0&&(this.scrollOffset=0),this.notify(e);let t=this.getCommandWrittenOffset()??this.getScrollOffset();this._clampedAdjustment=this._clampedBy(t),this._scrollToOffset(t)},this.rafId=null,this.getSize=()=>this.options.enabled?(this.scrollRect=this.scrollRect??this.options.initialRect,this.scrollRect[this.options.horizontal?`width`:`height`]):(this.scrollRect=null,0),this.getScrollOffset=()=>this.options.enabled?(this.scrollOffset=this.scrollOffset??(typeof this.options.initialOffset==`function`?this.options.initialOffset():this.options.initialOffset),this.scrollOffset):(this.scrollOffset=null,0),this.getMeasurementOptions=bg(()=>[this.options.count,this.options.paddingStart,this.options.scrollMargin,this.options.getItemKey,this.options.enabled,this.options.lanes,this.options.laneAssignmentMode,this.options.gap],(e,t,n,r,i,a,o,s)=>(this.prevLanes!==void 0&&this.prevLanes!==a&&(this.lanesChangedFlag=!0),this.prevLanes=a,this.pendingMin=null,{count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s}),{key:!1}),this.isIndexInRange=e=>e>=0&&e<this.options.count,this.getMeasurements=bg(()=>[this.getMeasurementOptions(),this.itemSizeCacheVersion],({count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s},c)=>{let l=this.itemSizeCache;if(!i)return this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),[];if(this.laneAssignments.size>e)for(let t of this.laneAssignments.keys())t>=e&&this.laneAssignments.delete(t);this.lanesChangedFlag&&(this.lanesChangedFlag=!1,this.lanesSettling=!0,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.pendingMin=null),this.measurementsCache.length===0&&!this.lanesSettling&&(this.measurementsCache=this.options.initialMeasurementsCache,this.measurementsCache.forEach(e=>{this.itemSizeCache.set(e.key,e.size)}));let u=this.lanesSettling?0:this.pendingMin??0;if(this.pendingMin=null,this.lanesSettling&&this.measurementsCache.length===e&&(this.lanesSettling=!1),a===1){let i=e*2,a=this._singleLaneMeasurements?.flat;if(!a||a.length<i){let e=new Float64Array(i);a&&u>0&&e.set(a.subarray(0,u*2)),a=e}let o=u===0?Array(e):this._singleLaneMeasurements.items.slice(),c;if(u===0)c=t+n;else{let e=u-1;c=a[e*2]+a[e*2+1]+s}for(let t=u;t<e;t++){let e=r(t);o[t]=e;let n=l.get(e),i=typeof n==`number`?n:this.options.estimateSize(t);a[t*2]=c,a[t*2+1]=i,c+=i+s}this._singleLaneMeasurements={flat:a,items:o};let d=yg(o,a);return this.measurementsCache=d,d}let d=this.measurementsCache.slice(0,u),f=Array(a).fill(void 0),p=new Float64Array(a),m=0;for(let e=0;e<u;e++){let t=d[e];t&&(f[t.lane]===void 0&&m++,f[t.lane]=e,p[t.lane]=t.end)}for(let i=u;i<e;i++){let e=r(i),c=this.laneAssignments.get(i),u,h,g=o===`estimate`||l.has(e);if(c!==void 0&&this.options.lanes>1){u=c;let e=f[u],r=e===void 0?void 0:d[e];h=r?r.end+s:t+n}else if(m===a){let e=0,t=p[0],n=f[0];for(let r=1;r<a;r++){let i=p[r];(i<t||i===t&&f[r]<n)&&(e=r,t=i,n=f[r])}u=e,h=t+s,g&&this.laneAssignments.set(i,u)}else u=i%this.options.lanes,h=t+n,g&&this.laneAssignments.set(i,u);let _=l.get(e),v=typeof _==`number`?_:this.options.estimateSize(i),y=h+v;d[i]={index:i,start:h,size:v,end:y,key:e,lane:u},f[u]===void 0&&m++,f[u]=i,p[u]=y}return this.measurementsCache=d,d},{key:!1,debug:()=>this.options.debug}),this.calculateRange=bg(()=>[this.getMeasurements(),this.getSize(),this.getScrollOffset(),this.options.lanes,this._getLayoutTotalSize()+this.options.scrollMargin],(e,t,n,r,i)=>{if(e.length===0||t===0)return this.range=null,null;let a=Math.max(i-t,0);return this.range=e_(e,t,Math.min(n,a),r,r===1&&this._singleLaneMeasurements!==null?this._singleLaneMeasurements.flat:null),this.range},{key:!1,debug:()=>this.options.debug}),this.getVirtualIndexes=bg(()=>{let e=null,t=null,n=this.calculateRange();return n&&(e=n.startIndex,t=n.endIndex),this.maybeNotify.updateDeps([this.isScrolling,e,t]),[this.options.rangeExtractor,this.options.overscan,this.options.count,e,t,this.options.lanes]},(e,t,n,r,i,a)=>r===null||i===null?[]:e({startIndex:r,endIndex:i,overscan:t,count:n,lanes:a}),{key:!1,debug:()=>this.options.debug}),this.indexFromElement=e=>{let t=this.options.indexAttribute,n=e.getAttribute(t);return n?parseInt(n,10):(console.warn(`Missing attribute name '${t}={index}' on measured element.`),-1)},this.shouldMeasureDuringScroll=e=>{if(!Yg(this.scrollState))return!0;let t=this.scrollState.index??this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;if(t!==void 0&&this.range){let n=Math.max(this.options.overscan,Math.ceil((this.range.endIndex-this.range.startIndex)/2)),r=Math.max(0,t-n),i=Math.min(this.options.count-1,t+n);return e>=r&&e<=i}return!0},this.measureElement=e=>{if(!e){this.elementsCache.forEach((e,t)=>{e.isConnected||(this.observer.unobserve(e),this.elementsCache.delete(t))});return}let t=this.indexFromElement(e);if(!this.isIndexInRange(t))return;let n=this.options.getItemKey(t),r=this.elementsCache.get(n);r!==e&&(r&&this.observer.unobserve(r),this.observer.observe(e),this.elementsCache.set(n,e)),e.isConnected&&(!this.isScrolling||this.scrollState)&&this.shouldMeasureDuringScroll(t)&&this.resizeItem(t,this.options.measureElement(e,void 0,this))},this.resizeItem=(e,t)=>{var n;if(!this.isIndexInRange(e))return;this._resizeBatch?.sync&&this.getMeasurements();let r,i,a,o=this._singleLaneMeasurements?.flat;if(this.options.lanes===1&&o!=null)a=this.options.getItemKey(e),i=o[e*2],r=o[e*2+1];else{let t=this.measurementsCache[e];if(!t)return;a=t.key,i=t.start,r=t.size}let s=this.itemSizeCache.get(a)??r,c=t-s;if(c!==0){let o=this.options.anchorTo===`end`&&!Yg(this.scrollState)&&this.getVirtualDistanceFromEnd()<=this.options.scrollEndThreshold,l=o?this._getLayoutTotalSize():0,u=this.getScrollOffset(),d=this.itemSizeCache.has(a)?i+s<=u&&this.scrollDirection!==`backward`:i<u,f=!Yg(this.scrollState)&&(this.shouldAdjustScrollPositionOnItemSizeChange===void 0?d:this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e]??{index:e,key:a,start:i,size:r,end:i+r,lane:0},c,this));(this.pendingMin===null||e<this.pendingMin)&&(this.pendingMin=e),this.itemSizeCache.set(a,t),this.itemSizeCacheVersion++;let p=!1;if(this._awaitingCommandReadBack()||(o?p=this.applyScrollAdjustment(this._getLayoutTotalSize()-l):f&&(p=this.applyScrollAdjustment(c))),this._resizeBatch){this._resizeBatch.notify=!0,(n=this._resizeBatch).sync||(n.sync=p);return}this.notify(p),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment()}},this.getVirtualItems=bg(()=>[this.getVirtualIndexes(),this.getMeasurements(),this._holdOffset],(e,t,n)=>{let r=[];for(let i=0,a=e.length;i<a;i++){let a=t[e[i]];r.push(n===0?a:{...a,start:a.start-n,end:a.end-n})}return r},{key:!1,debug:()=>this.options.debug}),this.getVirtualItemForOffset=e=>{let t=this.getMeasurements();if(t.length===0)return;let n=this._singleLaneMeasurements?.flat,r=this.options.lanes===1&&n!=null;return xg(t[Qg(0,t.length-1,r?e=>n[e*2]:e=>xg(t[e]).start,e)])},this._noteClampMax=()=>{if(!this._awaitingCommandReadBack())return;let e=this._elementMaxScrollOffset();if(e===null)return;let t=this.pendingWrite,n=Math.max(e,0)+this._holdOffset;if(n>=t.target)return;let r=t.lowMaxes??=[];r[r.length-1]!==n&&r.push(n)},this.getMaxScrollOffset=()=>(this._elementMaxScrollOffset()??0)+this._holdOffset,this._toLayoutOffset=e=>{let t=e+this._holdOffset;return this.pendingScrollAnchor?.kind===`anchor`&&(t+=this.pendingScrollAnchor.delta),t},this._elementMaxScrollOffset=()=>{let e=this.scrollElement;if(e===null)return null;if(`scrollHeight`in e)return this.options.horizontal?e.scrollWidth-e.clientWidth:e.scrollHeight-e.clientHeight;if(`document`in e){let t=e.document.documentElement;return this.options.horizontal?t.scrollWidth-e.innerWidth:t.scrollHeight-e.innerHeight}return null},this._momentumStop=null,this._stopMomentum=e=>{let t=this.scrollElement,n=this.targetWindow;if(t===null||n===null)return;let r=`document`in t?t.document.scrollingElement:t;if(!r?.style)return;if(this._momentumStop){this._momentumStop.done=e;return}let{style:i}=r,a=this.options.horizontal?`overflow-x`:`overflow-y`,o=i.getPropertyValue(a),s=i.getPropertyPriority(a),c=()=>this.options.horizontal?r.clientHeight:r.clientWidth,l=c();if(i.setProperty(a,`hidden`,`important`),c()!==l){i.setProperty(a,o,s);return}let u={restore:()=>i.getPropertyValue(a)!==`hidden`||i.getPropertyPriority(a)!==`important`?!1:(i.setProperty(a,o,s),!0),done:e};this._momentumStop=u,n.requestAnimationFrame(()=>n.requestAnimationFrame(()=>{this._momentumStop===u&&(this._momentumStop=null,u.restore()&&u.done())}))},this._clampedBy=e=>{let t=this._elementMaxScrollOffset();if(t===null)return null;let n=t+this._holdOffset;return e>n+.5?{target:e,maxAtWrite:n}:null},this.getVirtualDistanceFromEnd=()=>Math.max(this._getLayoutTotalSize()+this.options.scrollMargin-this.getSize()-this.getScrollOffset(),0),this.getDistanceFromEnd=()=>Math.max(this.getMaxScrollOffset()-this.getScrollOffset(),0),this.isAtEnd=(e=this.options.scrollEndThreshold)=>this.getDistanceFromEnd()<=e,this.getOffsetForAlignment=(e,t,n=0)=>{if(!this.scrollElement)return 0;let r=this.getSize(),i=this.getScrollOffset();t===`auto`&&(t=e>=i+r?`end`:`start`),t===`center`?e+=(n-r)/2:t===`end`&&(e-=r);let a=this.getMaxScrollOffset();return Math.max(Math.min(a,e),0)},this.getOffsetForIndex=(e,t=`auto`)=>{e=Math.max(0,Math.min(e,this.options.count-1));let n=this.getSize(),r=this.getScrollOffset(),i=this.getMeasurements()[e];if(!i)return;if(t===`auto`){if(i.end>=r+n-this.options.scrollPaddingEnd)t=`end`;else if(i.start<=r+this.options.scrollPaddingStart)t=`start`;else return[r,t]}if(t===`end`&&e===this.options.count-1){let e=this.getMaxScrollOffset(),n=e-this.options.paddingEnd+this.options.scrollPaddingEnd;return[Math.max(Math.min(n,e),0),t]}let a=t===`end`?i.end+this.options.scrollPaddingEnd:i.start-this.options.scrollPaddingStart;return[this.getOffsetForAlignment(a,t,i.size),t]},this.scrollToOffset=(e,{align:t=`start`,behavior:n=`auto`}={})=>{this._startScroll({index:null,align:t},this.getOffsetForAlignment(e,t),n,`absolute`)},this.scrollToIndex=(e,{align:t=`auto`,behavior:n=`auto`}={})=>{e=Math.max(0,Math.min(e,this.options.count-1));let r=this.getOffsetForIndex(e,t);if(!r)return;let[i,a]=r;this._startScroll({index:e,align:a},i,n,`absolute`)},this.scrollBy=(e,{behavior:t=`auto`}={})=>{let n=this.getOffsetForAlignment((this.getCommandWrittenOffset()??this.getScrollOffset())+e,`start`);this._startScroll({index:null,align:`start`},n,t,`relative`)},this.scrollToEnd=({behavior:e=`auto`}={})=>{this.options.count>0?this._startScroll({index:this.options.count-1,align:`end`,toEnd:!0},Math.max(this.getMaxScrollOffset(),0),e,`absolute`):this.scrollToOffset(Math.max(this.getTotalSize()-this.getSize(),0),{behavior:e})},this.cancelScroll=()=>{this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null},this.getTotalSize=()=>Math.max(this._getLayoutTotalSize()-this._holdOffset,0),this._getLayoutTotalSize=()=>{let e=this.getMeasurements(),t;if(e.length===0)t=this.options.paddingStart;else if(this.options.lanes===1){let n=e.length-1,r=this._singleLaneMeasurements?.flat;t=r==null?e[n]?.end??0:r[n*2]+r[n*2+1]}else{let n=Array(this.options.lanes).fill(null),r=e.length-1;for(;r>=0&&n.some(e=>e===null);){let t=e[r];n[t.lane]===null&&(n[t.lane]=t.end),r--}t=Math.max(...n.filter(e=>e!==null))}return Math.max(t-this.options.scrollMargin+this.options.paddingEnd,0)},this.takeSnapshot=()=>{let e=[];if(this.itemSizeCache.size===0)return e;let t=this.getMeasurements();for(let n of t)n&&this.itemSizeCache.has(n.key)&&e.push({index:n.index,key:n.key,start:n.start,size:n.size,end:n.end,lane:n.lane});return e},this._scrollToOffset=(e,{adjustments:t,behavior:n}={})=>{let r={target:e+(t??0),smooth:n===`smooth`};return this.pendingWrite=r,this.options.scrollToFn(e-this._holdOffset,{behavior:n,adjustments:t},this),r},this.getCommandWrittenOffset=()=>this.scrollState!==null&&this.pendingWrite!==null&&!this.pendingWrite.smooth?this.pendingWrite.target:null,this._awaitingCommandReadBack=()=>{let e=this.getCommandWrittenOffset();return!(jg()&&this._iosGesture.dragging())&&e!==null&&!Sg(e,this.getScrollOffset())},this._followOffsetTarget=e=>{this.scrollState!==null&&this.scrollState.index==null&&(this.scrollState.lastTargetOffset+=e)},this.measure=()=>{this.pendingMin=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.itemSizeCacheVersion++,this.notify(!1)},this.setOptions(e)}get scrollAdjustments(){return 0}applyScrollAdjustment(e,t){if(e===0)return!1;if(this._followOffsetTarget(e),this._canWriteScroll()){let n=this.getScrollOffset();this._clampedAdjustment=this._clampedBy(n+e);let r=this._scrollToOffset(n,{adjustments:e,behavior:t});return this.scrollOffset!==null&&(this.pendingWrite===r&&(this.scrollOffset+=e),this.scrollOffset<0&&(this.scrollOffset=0)),!0}return this._holdOffset+=e,this.scrollOffset!==null&&(this.scrollOffset+=e),!0}scheduleScrollReconcile(){this.targetWindow?this.rafId??=this.targetWindow.requestAnimationFrame(()=>{this.rafId=null,this.reconcileScroll()}):this.scrollState=null}getScrollStateTarget(e){let t=e.toEnd?[Math.max(this.getMaxScrollOffset(),0)]:e.index==null?void 0:this.getOffsetForIndex(e.index,e.align);return t?t[0]:e.lastTargetOffset}reconcileScroll(){if(!this.scrollState||!this.scrollElement)return;if(this.now()-this.scrollState.startedAt>5e3){this.scrollState=null;return}if(this.scrollState.phase===`queued`){this.scheduleScrollReconcile();return}this.getMeasurements();let e=this.getScrollStateTarget(this.scrollState),t=this.scrollState.index==null?1:this.options.useAnimationFrameWithResizeObserver?3:2,n=e!==this.scrollState.lastTargetOffset;if(!n&&Sg(e,this.getScrollOffset())){if(this.scrollState.phase===`smooth`?this.scrollState.phase=`smoothLanded`:this.scrollState.phase===`smoothFinishing`&&(this.scrollState.phase=`instant`),this.scrollState.stableFrames++,this.scrollState.stableFrames>=t){this.getScrollOffset()!==e&&this._scrollToOffset(e,{behavior:`auto`}),this.scrollState=null;return}}else if(this.scrollState.stableFrames=0,n){let t=this.getSize()||600,n=Math.abs(e-this.getScrollOffset()),r=Yg(this.scrollState)&&n>t;this.scrollState.lastTargetOffset=e,r?this.scrollState.phase=`smooth`:this.scrollState.phase===`smooth`?this.scrollState.phase=`smoothFinishing`:this.scrollState.phase===`smoothLanded`&&(this.scrollState.phase=`instant`),this._scrollToOffset(e,{behavior:r?`smooth`:`auto`})}this.scheduleScrollReconcile()}_startScroll(e,t,n,r){this.pendingScrollAnchor=null,this._clampedAdjustment=null;let i=this._iosGesture.tail();if(r===`absolute`&&i!==null){if(i===`fling`&&Pg()){this._stopMomentum(()=>{this.scrollState?.phase!==`queued`||this._iosGesture.tail()!==`fling`||this._reportedOverscroll||(this._iosGesture.end(),this._flushHoldIfReady(!0),this._writeAwaitingCommand())}),this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,phase:`queued`,behavior:n,samples:[]},this.scheduleScrollReconcile();return}this._iosGesture.end()}this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,behavior:n,phase:Jg(n,e.index!=null&&Sg(t,this.getScrollOffset()))},this._scrollToOffset(t,{behavior:n}),this.scheduleScrollReconcile()}},Qg=(e,t,n,r)=>{for(;e<=t;){let i=(e+t)/2|0,a=n(i);if(a<r)e=i+1;else if(a>r)t=i-1;else return i}return e>0?e-1:0};function $g(e,t,n){let r=0;for(;r<=t;){let i=(r+t)/2|0,a=e[i*2];if(a<n)r=i+1;else if(a>n)t=i-1;else return i}return r>0?r-1:0}function e_(e,t,n,r,i){let a=e.length-1;if(e.length<=r)return{startIndex:0,endIndex:a};if(r===1&&i!==null){let e=$g(i,a,n),r=e,o=n+t;for(;r<a&&i[r*2]+i[r*2+1]<o;)r++;return{startIndex:e,endIndex:r}}let o=Qg(0,a,t=>e[t].start,n),s=o;if(r===1)for(;s<a&&e[s].end<n+t;)s++;else if(r>1){let i=Array(r).fill(0);for(;s<a&&i.some(e=>e<n+t);){let t=e[s];i[t.lane]=t.end,s++}let c=Array(r).fill(n+t);for(;o>=0&&c.some(e=>e>=n);){let t=e[o];c[t.lane]=t.start,o--}o=Math.max(0,o-o%r),s=Math.min(a,s+(r-1-s%r))}return{startIndex:o,endIndex:s}}function t_(e){let t=new Zg(pa(e)),n=/* @__PURE__ */ K(t),r=t._didMount();return fo(()=>pa(e).getScrollElement(),()=>{t._willUpdate()},{immediate:!0}),fo(()=>pa(e),e=>{t.setOptions({...e,onChange:(t,r)=>{var i;fa(n),(i=e.onChange)==null||i.call(e,t,r)}}),t._willUpdate(),fa(n)},{immediate:!0}),zr(r),n}function n_(e){return t_(X(()=>({observeElementRect:Vg,observeElementOffset:Gg,scrollToFn:qg,...pa(e)})))}return e.$=If,e.$t=cs,e.A=ap,e.An=Fe,e.At=cd,e.B=Yf,e.Bt=el,e.C=fp,e.Cn=Cr,e.Ct=tf,e.D=cp,e.Dn=In,e.Dt=bd,e.E=lp,e.En=Bn,e.Et=eu,e.F=ep,e.Ft=pd,e.G=Wf,e.Gt=ol,e.H=qf,e.Ht=$c,e.I=$f,e.It=Uc,e.J=Vf,e.Jt=ao,e.K=Uf,e.Kt=Go,e.L=Qf,e.Lt=Do,e.M=rp,e.Mn=me,e.Mt=$u,e.N=np,e.Nn=k,e.Nt=vu,e.O=sp,e.On=Ln,e.Ot=yd,e.P=tp,e.Pt=hd,e.Q=Lf,e.Qt=ds,e.R=Zf,e.Rt=X,e.S=pp,e.Sn=pa,e.St=Bd,e.T=up,e.Tn=Nr,e.Tt=nf,e.U=Kf,e.Ut=Cs,e.V=Jf,e.Vt=dl,e.W=Gf,e.Wt=ul,e.X=zf,e.Xt=hl,e.Y=Bf,e.Yt=js,e.Z=Rf,e.Zt=Ha,e._=fm,e._n=la,e._t=vf,e.a=_g,e.an=ys,e.at=Af,e.b=hp,e.bn=xa,e.bt=hf,e.c=Gp,e.cn=Jo,e.ct=Df,e.d=um,e.dn=to,e.dt=wf,e.en=fs,e.et=Ff,e.f=pm,e.fn=no,e.ft=Cf,e.g=cm,e.gn=Zi,e.gt=yf,e.h=mm,e.hn=Oa,e.ht=bf,e.i=Jh,e.in=ws,e.it=jf,e.j=ip,e.jn=ve,e.jt=rd,e.k=op,e.kn=ln,e.kt=ed,e.l=lm,e.ln=fo,e.lt=Ef,e.m=rm,e.mn=zr,e.mt=xf,e.n=Bg,e.nn=io,e.nt=Nf,e.o=qh,e.on=Ko,e.ot=kf,e.p=Zp,e.pn=G,e.pt=Sf,e.q=Hf,e.qt=zl,e.r=qg,e.rn=Ss,e.rt=Mf,e.s=Kh,e.sn=Zs,e.st=Of,e.t=n_,e.tn=Jc,e.tt=Pf,e.u=Up,e.un=lo,e.ut=Tf,e.v=Pp,e.vn=Qi,e.vt=_f,e.w=dp,e.wn=vr,e.wt=Vd,e.x=mp,e.xn=fa,e.xt=mf,e.y=zp,e.yn=K,e.yt=gf,e.z=Xf,e.zt=al,e})({});
(function(vendor) {
	var bookResources = [
		"details",
		"thumbnails",
		"readers",
		"images"
	];
	function bookTargets(inventory, scope = "all") {
		let { pages, batches, hasCover } = inventory;
		let includePages = scope !== "images";
		let includeImages = scope !== "pages";
		return {
			details: includePages ? batches : void 0,
			readers: includePages ? pages : void 0,
			thumbnails: includeImages ? pages : void 0,
			images: includeImages ? pages : void 0,
			cover: includeImages && hasCover
		};
	}
	function readText(element) {
		return element?.textContent?.trim().replace(/\s+/g, " ") ?? "";
	}
	function resolveHttpUrl(value, base) {
		if (!value?.trim()) return;
		try {
			let url = new URL(value, base);
			if ((url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password) return url;
		} catch {
			return;
		}
	}
	function readLocalLink(element, base) {
		let href = element?.getAttribute("href")?.trim();
		if (!href || href.startsWith("#")) return;
		let target = resolveHttpUrl(href, base);
		if (target?.origin === base.origin) return target;
	}
	function readImageUrl(image, base) {
		return (resolveHttpUrl(image?.getAttribute("data-src"), base) ?? resolveHttpUrl(image?.getAttribute("src"), base))?.href;
	}
	function localHref(value, base) {
		let url = resolveHttpUrl(value, base);
		if (!url || url.host !== base.host) return;
		url.protocol = base.protocol;
		return url.href;
	}
	function linkifyComment(text, base) {
		let parts = [];
		let end = 0;
		for (let match of text.matchAll(/(?:[a-z][\w+.-]*:\/\/|\/\/|[a-z\d-]+(?:\.[a-z\d-]+)+(?=\/))[^\s<>"'()[\]{}，。！？；：、]+/gi)) {
			let address = match[0].replace(/[.,!?;:]+$/, "");
			let absolute = /^(?:[a-z][\w+.-]*:)?\/\//i.test(address);
			if (!absolute && /[\w@./%-]/.test(text.charAt(match.index - 1))) continue;
			let href = localHref(absolute ? address : "//" + address, base);
			if (!href) continue;
			match.index > end && parts.push({ text: text.slice(end, match.index) });
			parts.push({
				text: address,
				href
			});
			end = match.index + address.length;
		}
		end < text.length && parts.push({ text: text.slice(end) });
		return parts;
	}
	function commentBody(element, base) {
		let copy = element.cloneNode(!0);
		for (let node of copy.querySelectorAll("script, style, template")) node.remove();
		for (let lineBreak of copy.querySelectorAll("br")) lineBreak.replaceWith("\n");
		for (let block of copy.querySelectorAll("blockquote, div, li, p, pre")) {
			block.before("\n");
			block.after("\n");
		}
		let parts = [];
		let pendingText = "";
		function collect(node) {
			if (node.nodeType === Node.TEXT_NODE) {
				pendingText += node.nodeValue ?? "";
				return;
			}
			if (node.nodeType !== Node.ELEMENT_NODE) return;
			let element = node;
			let href = element.tagName === "A" ? element.getAttribute("href") : null;
			if (href !== null) {
				parts.push(...linkifyComment(pendingText, base));
				pendingText = "";
				parts.push({
					text: element.textContent ?? "",
					href: localHref(href, base)
				});
				return;
			}
			for (let child of node.childNodes) collect(child);
		}
		collect(copy);
		parts.push(...linkifyComment(pendingText, base));
		let first = parts[0];
		let last = parts.at(-1);
		first && (first.text = first.text.trimStart());
		last && (last.text = last.text.trimEnd());
		return parts.filter((part) => part.text);
	}
	var nativePageFlag = "better-eh-native";
	function catalogCacheGroup(url, paginationParams) {
		let group = new URL(url);
		group.pathname = group.pathname.replace(/\/$/, "");
		group.hash = "";
		for (let parameter of paginationParams) group.searchParams.delete(parameter);
		group.searchParams.sort();
		return {
			kind: "catalog",
			key: group.href
		};
	}
	function searchTokens(query) {
		return Array.from(query.matchAll(/(?:[^\s"]+|"[^"]*(?:"|$))+/g), (match) => ({
			text: match[0],
			start: match.index,
			end: match.index + match[0].length
		}));
	}
	function searchCompletionRanges(query, caret) {
		let tokens = searchTokens(query);
		let index = tokens.findIndex(({ start, end }) => caret > start && caret <= end);
		let current = tokens[index];
		if (!current) return [];
		let candidates = [current];
		let next = current;
		for (let previous of tokens.slice(Math.max(0, index - 4), index).reverse()) {
			if (/^[-~]|\s|:|"/.test(next.text)) break;
			if (/["$]/.test(previous.text) || /^(?:AND|OR|NOT)$/.test(previous.text)) break;
			candidates.unshift(previous);
			next = previous;
		}
		return candidates.map(({ start }, offset) => ({
			start,
			end: current.end,
			phrase: start !== current.start,
			existing: new Set([...tokens.slice(0, index + 1 - candidates.length + offset), ...tokens.slice(index + 1)].map(({ text }) => text.toLowerCase()))
		}));
	}
	function normalize$1(value) {
		return value.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
	}
	function searchable(value) {
		let text = normalize$1(value);
		return {
			text,
			compact: text.replaceAll(" ", "")
		};
	}
	function tagSearchEntry(namespace, key, name, label) {
		return {
			namespace,
			key,
			label,
			name: searchable(name),
			translation: searchable(label)
		};
	}
	function matchScore(value, needle) {
		if (value.text === needle.text) return 0;
		if (value.compact === needle.compact) return 1;
		let length = Math.min(value.text.length, 99);
		if (value.text.startsWith(needle.text)) return 100 + length;
		if (value.compact.startsWith(needle.compact)) return 200 + length;
		if (value.text.includes(needle.text)) return 300 + length;
		return value.compact.includes(needle.compact) ? 400 + length : Infinity;
	}
	function completeTagEntries(entries, contexts, frequencies) {
		for (let { namespace, needle, phrase, replace } of contexts) {
			let term = searchable(needle);
			if (!term.text) continue;
			let best = [];
			for (let entry of entries) {
				if (namespace && entry.namespace !== namespace) continue;
				let score = Math.min(matchScore(entry.name, term), matchScore(entry.translation, term));
				if (phrase && score >= 200) continue;
				if (!Number.isFinite(score)) continue;
				let tier = score < 100 ? score : Math.floor(score / 100) + 1;
				let frequency = frequencies?.get(entry.key) ?? 0;
				let rank = best.findIndex((result) => (tier - result.tier || result.frequency - frequency || score - result.score) < 0);
				if (rank < 0 && best.length === 8) continue;
				let option = replace(entry.key, entry.label);
				if (!option) continue;
				best.splice(rank < 0 ? best.length : rank, 0, {
					option,
					score,
					tier,
					frequency
				});
				best.length > 8 && best.pop();
			}
			if (best.length) return best.map(({ option }) => option);
		}
		return [];
	}
	function createTagDirectoryLoader(sources, parse) {
		let directory;
		async function download() {
			for (let source of sources) {
				let request = new AbortController();
				let timeout = setTimeout(() => request.abort(), 8e3);
				try {
					let response = await fetch(source, {
						credentials: "omit",
						referrerPolicy: "no-referrer",
						cache: "force-cache",
						signal: request.signal
					});
					if (response.ok) return await parse(response);
				} catch {} finally {
					clearTimeout(timeout);
				}
			}
			throw Error("标签词库加载失败。");
		}
		return () => {
			directory ??= download().catch((error) => {
				directory = void 0;
				throw error;
			});
			return directory;
		};
	}
	function pageCacheNames(address) {
		let gallery = address.site + "/gallery/" + address.galleryId;
		if (address.page) return { name: gallery + "/reader/" + address.page + "/page.json" };
		let batch = gallery + "/thumbnails/" + address.batch;
		if (address.fullComments) return { name: address.batch === 1 ? gallery + "/gallery-hc1.json" : batch + "/page-hc1.json" };
		return address.batch === 1 ? {
			name: gallery + "/gallery.json",
			thumbnails: batch + "/page.json"
		} : { name: batch + "/page.json" };
	}
	function createCacheRules(sites) {
		return {
			address(href) {
				try {
					let url = new URL(href);
					let site = url.hostname;
					if (url.origin !== "https://" + site || url.username || url.password) return;
					let address = sites.find((rules) => rules.hosts.includes(site))?.parseAddress(url);
					return address && {
						...address,
						site
					};
				} catch {
					return;
				}
			},
			async imageKey(href) {
				let url = new URL(href);
				url.hash = "";
				if (!url.search) for (let rules of sites) {
					let key = rules.imageKey(url);
					if (key) return key;
				}
				return cacheDigest(new TextEncoder().encode(url.href));
			}
		};
	}
	async function cacheDigest(bytes) {
		let digest = await crypto.subtle.digest("SHA-256", bytes);
		return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
	}
	var numeric = (value) => Number(value.match(/\d[\d,]*/)?.[0].replace(/,/g, "")) || 0;
	var background = (style) => style?.backgroundImage.match(/^url\(["']?(.*?)["']?\)$/)?.[1];
	function link(element, base) {
		let target = readLocalLink(element, base);
		if (target && target.href !== base.href) return target.href;
	}
	function image(element, base) {
		let img = element.matches("img") ? element : element.querySelector("img[data-src], img");
		return resolveHttpUrl(img?.getAttribute("data-src") || img?.getAttribute("src"), base)?.href;
	}
	var galleryPath$1 = /^\/g\/(\d+)\/[^/]+\/?$/;
	var readerPath$1 = /^\/s\/[^/]+\/(\d+)-(\d+)\/?$/;
	var defaultFilterParams = [
		"f_sft",
		"f_sfu",
		"f_sfl"
	];
	function canonicalGalleryUrl$1(url) {
		return new URL(url.pathname.replace(/\/$/, ""), url).href;
	}
	function galleryThumbnailPageUrl(gallery, batch) {
		let url = new URL(gallery);
		batch ? url.searchParams.set("p", String(batch)) : url.searchParams.delete("p");
		url.hash = "";
		return url.href;
	}
	function searchUrl$1(base, query) {
		let target = new URL("/", base);
		query && target.searchParams.set("f_search", query);
		for (let key of defaultFilterParams) base.searchParams.get(key) === "on" && target.searchParams.set(key, "on");
		return target.href;
	}
	var catalogPaginationParams = [
		"next",
		"prev",
		"seek",
		"jump",
		"page"
	];
	function ehPageCacheGroup(url) {
		let pathname = url.pathname.replace(/\/$/, "");
		if (galleryPath$1.exec(url.pathname)?.[1]) return {
			kind: "gallery",
			key: new URL(pathname, url).href
		};
		let reader = readerPath$1.exec(url.pathname)?.[1];
		if (reader) return {
			kind: "reader",
			key: new URL("/g/" + reader, url).href
		};
		if (pathname === "/mytags") return {
			kind: "tags",
			key: new URL(pathname, url).href
		};
		return catalogCacheGroup(url, catalogPaginationParams);
	}
	var sections$1 = [
		{
			id: "home",
			label: "首页",
			href: "/"
		},
		{
			id: "watched",
			label: "关注",
			href: "/watched"
		},
		{
			id: "popular",
			label: "热门",
			href: "/popular"
		},
		{
			id: "torrents",
			label: "种子",
			href: "/torrents.php",
			native: !0
		},
		{
			id: "favorites",
			label: "收藏夹",
			href: "/favorites.php"
		},
		{
			id: "settings",
			label: "设置",
			href: "/uconfig.php",
			native: !0
		},
		{
			id: "uploads",
			label: "我的上传",
			href: "https://upld.e-hentai.org/manage",
			native: !0
		},
		{
			id: "tags",
			label: "我的标签",
			href: "/mytags"
		}
	];
	function ehNavigation(url) {
		return sections$1.map((section) => ({
			...section,
			href: new URL(section.href, url).href
		}));
	}
	function isNativePage(url) {
		return sections$1.some((section) => section.native && new URL(section.href, url).pathname === url.pathname);
	}
	function highlightedTags(row) {
		let tags = /* @__PURE__ */ new Map();
		for (let node of row.querySelectorAll(".gt[style], .gtw[style], .gtl[style]")) {
			let style = node.style;
			let backgroundColor = style.backgroundImage.startsWith("radial-gradient(") ? style.borderTopColor : style.backgroundColor;
			if (!backgroundColor || backgroundColor === "transparent" || backgroundColor === "rgba(0, 0, 0, 0)") continue;
			let label = readText(node);
			let key = node.title.trim() || label;
			if (!label || tags.has(key)) continue;
			tags.set(key, {
				label,
				key,
				backgroundColor,
				color: style.color || void 0
			});
		}
		return tags.size ? [...tags.values()] : void 0;
	}
	function catalogRating(row) {
		let { backgroundPosition, opacity } = row.querySelector(".ir, .irr, .irg, .irb")?.style ?? {};
		let position = backgroundPosition?.match(/^(-?\d+)px\s+-(1|21)px$/);
		if (!position) return {};
		let offset = Number(position[1]);
		let stars = (position[2] === "21" ? 4.5 : 5) + offset / 16;
		if (offset % 16 != 0 || stars < 0 || stars > 5) return {};
		let starOpacity = Number(opacity || 1);
		return {
			stars,
			starOpacity: starOpacity >= 0 && starOpacity <= 1 ? starOpacity : void 0
		};
	}
	function gallerySummary(row, anchor, base) {
		let href = link(anchor, base);
		let title = readText(anchor.querySelector(".glink") ?? anchor);
		if (!href || !title) return;
		let coverArea = row.querySelector(".glthumb, .gl1e, .gl1t, .gl2c, .gl2m");
		let posted = readText(row.querySelector("[id^='posted_'], [id^='postedpop_']"));
		let count = Array.from(row.querySelectorAll("div,span")).find((element) => /^\d[\d,]* pages?$/i.test(readText(element)));
		return {
			href,
			title,
			posted,
			cover: image(coverArea || row, base),
			category: readText(row.querySelector(".cn, .cs")),
			highlightedTags: highlightedTags(row),
			...catalogRating(row),
			pages: numeric(readText(count))
		};
	}
	function firstCatalogPage(base) {
		let target = new URL(base);
		for (let key of catalogPaginationParams) target.searchParams.delete(key);
		target.hash = "";
		return target;
	}
	function defaultFilters(base) {
		if (base.pathname !== "/") return;
		let disabled = defaultFilterParams.every((key) => base.searchParams.get(key) === "on");
		let target = firstCatalogPage(base);
		for (let key of defaultFilterParams) disabled ? target.searchParams.delete(key) : target.searchParams.set(key, "on");
		return {
			href: target.href,
			disabled
		};
	}
	function categories(doc, base) {
		let mask = numeric(base.searchParams.get("f_cats") ?? "");
		return Array.from(doc.querySelectorAll("[id^='cat_']")).flatMap((element) => {
			let bit = numeric(element.id);
			let label = readText(element);
			if (!bit || !label) return [];
			let target = firstCatalogPage(base);
			let filter = (mask || 1023 ^ bit) ^ (mask ? bit : 0);
			filter && filter !== 1023 ? target.searchParams.set("f_cats", String(filter)) : target.searchParams.delete("f_cats");
			return [{
				href: target.href,
				label,
				selected: !(!mask || mask & bit)
			}];
		});
	}
	function parseCatalog$1(doc, base) {
		if (!doc.querySelector(".itg, #f_search, .searchnav, .ip")) return;
		let entries = /* @__PURE__ */ new Map();
		for (let anchor of doc.querySelectorAll(".itg a[href*='/g/']")) {
			if (!anchor.querySelector(".glink") && !anchor.matches(".glink")) continue;
			let row = anchor.closest("tr, .gl1t, .gl1e, .gl1m") ?? anchor.parentElement;
			if (!row) continue;
			let gallery = gallerySummary(row, anchor, base);
			gallery && entries.set(gallery.href, gallery);
		}
		let query = base.searchParams.get("f_search") ?? "";
		let resultSummary = readText(doc.querySelector(".searchtext")).replace(/\s*\[Disable Filters\]$/, "");
		let section = ehNavigation(base).find((item) => item.id !== "home" && new URL(item.href).pathname === base.pathname);
		return {
			kind: "catalog",
			title: base.pathname === "/favorites.php" ? "收藏夹" : query ? "搜索结果" : section?.label ?? "画廊索引",
			query,
			resultSummary: resultSummary || void 0,
			items: [...entries.values()],
			categories: categories(doc, base),
			defaultFilters: defaultFilters(base),
			previous: link(doc.querySelector("#uprev, #dprev"), base),
			next: link(doc.querySelector("#unext, #dnext"), base)
		};
	}
	function parseComments$1(doc, base) {
		let section = doc.querySelector("#cdiv");
		if (!section) return;
		let items = Array.from(section.querySelectorAll(".c6[id^='comment_']")).flatMap((element) => {
			let body = commentBody(element, base);
			if (!body.length) return [];
			let row = element.closest(".c1");
			let header = row?.querySelector(".c3");
			let author = header?.querySelector("a")?.textContent?.trim() ?? "";
			let posted = header?.textContent?.match(/Posted on\s+(.+?)\s+by:/i)?.[1] ?? "";
			let score = row?.querySelector(".c4")?.textContent?.match(/\bScore:?\s*([+-]?\d+)/i)?.[1];
			return [{
				id: element.id,
				author,
				posted,
				body,
				score: score ? Number(score) : void 0
			}];
		});
		if (base.searchParams.get("hc") !== "1") for (let link of section.querySelectorAll("#chd a[href*='hc=1']")) {
			let target = readLocalLink(link, base);
			if (!target || target.pathname.replace(/\/$/, "") !== base.pathname.replace(/\/$/, "") || target.searchParams.get("hc") !== "1") continue;
			let hiddenCount = link.closest("p")?.textContent?.match(/(\d[\d,]*)\s+more comments?\b/i)?.[1];
			let hidden = Number(hiddenCount?.replace(/,/g, ""));
			return {
				items,
				moreHref: target.href,
				total: Number.isSafeInteger(hidden) ? items.length + hidden : void 0
			};
		}
		return {
			items,
			total: items.length
		};
	}
	var ehTagCountUrl = "https://github.com/mokurin000/e-hentai-tag-count/releases/latest/download/tagname_count.csv.gz";
	new URL(ehTagCountUrl).hostname;
	var maxCompressedBytes = 4194304;
	var maxUncompressedBytes = 16777216;
	async function loadEhTagCounts() {
		if (typeof GM > "u" || typeof GM.xmlHttpRequest != "function") return;
		try {
			let request = GM.xmlHttpRequest({
				method: "GET",
				url: ehTagCountUrl,
				responseType: "blob",
				anonymous: !0,
				timeout: 8e3,
				onprogress(event) {
					event.loaded > maxCompressedBytes && request.abort();
				}
			});
			let { status, response } = await request;
			if (status !== 200 || !response || response.size < 18 || response.size > maxCompressedBytes) return;
			let buffer = await response.arrayBuffer();
			let size = new DataView(buffer).getUint32(buffer.byteLength - 4, !0);
			if (!size || size > maxUncompressedBytes) return;
			let bytes = (0, vendor.Nn)(new Uint8Array(buffer), { out: new Uint8Array(size) });
			return new TextDecoder().decode(bytes);
		} catch {
			return;
		}
	}
	var dictionaryPath$1 = "EhTagTranslation/Database";
	var dictionaryRevision = "932608f817bcbe709a56248d2b7fd954b898b009";
	var dictionarySources$1 = ["https://raw.githubusercontent.com/" + dictionaryPath$1 + "/" + dictionaryRevision + "/db.text.json", "https://cdn.jsdelivr.net/gh/" + dictionaryPath$1 + "@" + dictionaryRevision + "/db.text.json"];
	var namespaceAliases = /* @__PURE__ */ new Map([
		["a", "artist"],
		["c", "character"],
		["cos", "cosplayer"],
		["f", "female"],
		["g", "group"],
		["l", "language"],
		["loc", "location"],
		["m", "male"],
		["o", "other"],
		["p", "parody"],
		["r", "reclass"],
		["x", "mixed"]
	]);
	var namespaces$1 = new Set(namespaceAliases.values());
	function normalize(text) {
		return text.normalize("NFKC").trim().toLowerCase();
	}
	function exactTagTerm(key) {
		let colon = key.indexOf(":");
		return `${colon < 0 ? "" : key.slice(0, colon + 1)}"${key.slice(colon + 1)}$"`;
	}
	function record(value) {
		return typeof value == "object" && !!value && !Array.isArray(value);
	}
	function makeDirectory$1(raw) {
		if (!record(raw) || !Array.isArray(raw.data)) throw Error("标签词库格式有误。");
		let entries = [];
		let translations = /* @__PURE__ */ new Map();
		for (let group of raw.data) {
			if (!record(group) || typeof group.namespace != "string" || !record(group.data)) continue;
			let namespace = group.namespace;
			if (!namespaces$1.has(namespace)) continue;
			for (let [term, item] of Object.entries(group.data)) {
				if (!record(item) || typeof item.name != "string" || /["$\\\r\n]/.test(term)) continue;
				let key = namespace + ":" + term;
				let label = item.name.trim();
				if (!label) continue;
				entries.push(tagSearchEntry(namespace, key, term, label));
				translations.set(normalize(key), label);
			}
		}
		if (!entries.length) throw Error("标签词库为空。");
		function translate(key) {
			let value = normalize(key);
			let colon = value.indexOf(":");
			if (colon < 0) return;
			let namespace = value.slice(0, colon).trim();
			return translations.get((namespaceAliases.get(namespace) ?? namespace) + ":" + value.slice(colon + 1).trim());
		}
		function complete(query, caret, frequencies) {
			let contexts = searchCompletionRanges(query, caret).flatMap((range) => completionContext(query, caret, range) ?? []);
			return completeTagEntries(entries, contexts, frequencies);
		}
		let prepared;
		return {
			translate,
			complete,
			prepareCompletion() {
				prepared ??= loadEhTagCounts().then((csv) => {
					let frequencies = csv && readFrequencies(csv, entries);
					if (frequencies && frequencies.size) return {
						translate,
						complete: (query, caret) => complete(query, caret, frequencies)
					};
				}).catch(() => void 0);
				return prepared;
			}
		};
	}
	function readFrequencies(csv, entries) {
		let [header, ...rows] = csv.split(/\r?\n/);
		let counts = /* @__PURE__ */ new Map();
		if (header !== "tag_name,len") return counts;
		let keys = new Map(entries.map(({ key }) => [normalize(key), key]));
		for (let row of rows) {
			let comma = row.indexOf(",");
			if (comma <= 0) continue;
			let key = keys.get(normalize(row.slice(0, comma)));
			let count = Number(row.slice(comma + 1));
			key && Number.isSafeInteger(count) && count > (counts.get(key) ?? 0) && counts.set(key, count);
		}
		return counts;
	}
	function completionContext(query, caret, { start, end, existing, phrase }) {
		let input = normalize(query.slice(start, caret));
		let modifier = input.match(/^[-~]/)?.[0] ?? "";
		input = input.slice(modifier.length);
		let qualifier = input.startsWith("weak:") ? "weak:" : "";
		input = input.slice(qualifier.length);
		let colon = input.indexOf(":");
		let prefix = colon < 0 ? "" : input.slice(0, colon);
		let namespace = namespaceAliases.get(prefix) ?? prefix;
		if (namespace && namespace !== "tag" && !namespaces$1.has(namespace)) return;
		let needle = input.slice(colon + 1).replace(/^"|"$/g, "").trim();
		if (!needle || /["$]/.test(needle)) return;
		let suffix = query.slice(end) || " ";
		return {
			namespace: namespace && namespace !== "tag" ? namespace : void 0,
			needle,
			phrase,
			replace(key, label) {
				let value = modifier + qualifier + exactTagTerm(key);
				if (existing.has(value.toLowerCase())) return;
				return {
					key,
					label,
					query: query.slice(0, start) + value + suffix,
					caret: start + value.length + 1
				};
			}
		};
	}
	var loadTagDirectory$1 = createTagDirectoryLoader(dictionarySources$1, async (response) => makeDirectory$1(await response.json()));
	function thumbnail(anchor, base) {
		let href = link(anchor, base);
		if (!href) return;
		let index = numeric(new URL(href).pathname.split("-").at(-1) ?? "");
		let tile = anchor.querySelector("[style*='background']");
		let sprite = resolveHttpUrl(background(tile?.style), base)?.href;
		let width = numeric(tile?.style.width ?? "");
		let height = numeric(tile?.style.height ?? "");
		if (!sprite || !width || !height) return {
			href,
			index,
			image: image(anchor, base),
			galleryPageHref: base.href
		};
		let [x = "0", y = "0"] = (tile?.style.backgroundPosition || "0 0").split(" ");
		return {
			href,
			index,
			image: sprite,
			galleryPageHref: base.href,
			sprite: {
				width,
				height,
				x: Number.parseFloat(x) || 0,
				y: Number.parseFloat(y) || 0
			}
		};
	}
	function thumbnailLinks(doc, base) {
		let current = doc.querySelector(".ptt .ptds, .ptb .ptds");
		return {
			previous: link(current?.previousElementSibling?.querySelector("a"), base),
			next: link(current?.nextElementSibling?.querySelector("a"), base)
		};
	}
	function galleryFavorite$1(doc, base) {
		let label = readText(doc.querySelector("#gdf #favoritelink"));
		let gid = galleryPath$1.exec(base.pathname)?.[1];
		let token = base.pathname.split("/")[3];
		if (!label || !gid || !token) return;
		let target = new URL("/gallerypopups.php", base);
		target.search = new URLSearchParams({
			gid,
			t: token,
			act: "addfav"
		}).toString();
		return {
			saved: !/^add to favorites$/i.test(label),
			href: target.href
		};
	}
	function parseGallery$1(doc, base) {
		let title = readText(doc.querySelector("#gn")) || readText(doc.querySelector("#gj"));
		if (!title) return;
		let info = new Map(Array.from(doc.querySelectorAll("#gdd tr"), (row) => [readText(row.querySelector(".gdt1")).replace(/:$/, ""), readText(row.querySelector(".gdt2"))]));
		let cover = doc.querySelector("#gd1 [style*='background']");
		let coverUrl = resolveHttpUrl(background(cover?.style), base)?.href ?? (cover && image(cover, base)) ?? void 0;
		return {
			kind: "gallery",
			href: base.href,
			title,
			cover: coverUrl,
			subtitle: readText(doc.querySelector("#gj")),
			category: readText(doc.querySelector("#gdc .cs, #gdc .cn, #gdc")),
			pages: numeric(info.get("Length") ?? ""),
			posted: info.get("Posted") ?? "",
			uploader: readText(doc.querySelector("#gdn a")),
			language: info.get("Language") ?? "",
			rating: readText(doc.querySelector("#rating_label")).replace(/^Average:\s*/i, ""),
			tags: Array.from(doc.querySelectorAll("#taglist a")).flatMap((anchor) => {
				let label = readText(anchor);
				if (!label) return [];
				let namespace = readText(anchor.closest("tr")?.querySelector(".tc")).replace(/:$/, "").trim();
				let key = namespace ? namespace + ":" + label : label;
				let searchTerm = exactTagTerm(key);
				return [{
					label,
					namespace: namespace || void 0,
					key,
					searchTerm,
					href: searchUrl$1(base, searchTerm)
				}];
			}),
			thumbnails: Array.from(doc.querySelectorAll("#gdt a[href*='/s/']")).flatMap((anchor) => thumbnail(anchor, base) ?? []),
			comments: parseComments$1(doc, base),
			favorite: galleryFavorite$1(doc, base),
			...thumbnailLinks(doc, base)
		};
	}
	function readerReloadHref(doc, base) {
		let handler = doc.querySelector("#loadfail")?.getAttribute("onclick") ?? "";
		let key = /^\s*(?:return\s+)?nl\(\s*(['"])([\w-]+)\1\s*\)\s*;?\s*$/.exec(handler)?.[2];
		if (!key || key === base.searchParams.get("nl")) return;
		let url = new URL(base);
		url.searchParams.set("nl", key);
		url.hash = "";
		return url.href;
	}
	function readerOriginalHref(doc, base) {
		let route = readerPath$1.exec(base.pathname);
		if (!route) return;
		let [, galleryId, index] = route;
		for (let anchor of doc.querySelectorAll("#i6 a[href]")) {
			let href = link(anchor, base);
			if (!href) continue;
			let url = new URL(href);
			let originalPath = /^\/fullimg\/(\d+)\/(\d+)(?:\/|$)/.exec(url.pathname);
			if (originalPath?.[1] === galleryId && originalPath?.[2] === index) return href;
			if (url.pathname === "/fullimg.php" && url.searchParams.get("gid") === galleryId && url.searchParams.get("page") === index) return href;
		}
	}
	function parseReader$1(doc, base) {
		let element = doc.querySelector("img#img");
		if (!element) return;
		let src = image(element, base);
		if (!src) return;
		let counters = Array.from(doc.querySelectorAll("#i2 .sn span"), (span) => numeric(readText(span)));
		let frame = {
			href: base.href,
			image: src,
			reloadHref: readerReloadHref(doc, base),
			originalHref: readerOriginalHref(doc, base),
			width: numeric(element.style.width || element.getAttribute("width") || ""),
			height: numeric(element.style.height || element.getAttribute("height") || ""),
			index: numeric(base.pathname.split("-").at(-1) ?? "") || counters[0] || 1
		};
		let galleryLink = link(doc.querySelector("#i5 a[href*='/g/'], #i7 a[href*='/g/'], .sb a[href*='/g/']"), base);
		let gallery = galleryLink ? new URL(galleryLink) : void 0;
		gallery?.searchParams.delete("p");
		let firstPagePath = base.pathname.replace(/-\d+\/?$/, "-1").split("/").at(-1);
		let first = Array.from(doc.querySelectorAll("#first, #i2 .sn a[href], #i5 .sn a[href]"), (anchor) => link(anchor, base)).find((href) => {
			if (!href) return !1;
			let pathname = new URL(href).pathname.replace(/\/$/, "");
			return pathname.startsWith("/s/") && pathname.endsWith("/" + firstPagePath);
		});
		return {
			kind: "reader",
			title: readText(doc.querySelector("h1")) || "阅读器",
			image: src,
			width: frame.width,
			height: frame.height,
			index: frame.index,
			total: counters[1] || 0,
			gallery: gallery?.href,
			first,
			previous: link(doc.querySelector("#prev"), base),
			next: link(doc.querySelector("#next"), base),
			frames: [frame]
		};
	}
	function tagsUrl(base, group) {
		let url = new URL("/mytags", base);
		group !== "1" && url.searchParams.set("tagset", group);
		return url;
	}
	function readApi(doc, url) {
		if (url.hostname !== "e-hentai.org" && url.hostname !== "exhentai.org") return;
		let host = url.hostname === "exhentai.org" ? "s.exhentai.org" : "api.e-hentai.org";
		for (let script of doc.querySelectorAll("script:not([src])")) {
			let code = script.textContent ?? "";
			let userId = Number(code.match(/\bapiuid\s*=\s*(\d+)/)?.[1]);
			let key = code.match(/\bapikey\s*=\s*["']([a-z0-9_-]+)["']/i)?.[1];
			if (userId > 0 && key) return {
				url: "https://" + host + "/api.php",
				userId,
				key
			};
		}
	}
	function readTag(row) {
		let id = row.id.match(/^usertag_([1-9]\d*)$/)?.[1];
		if (!id) return;
		let name = row.querySelector("[id^='tagpreview_']")?.getAttribute("title")?.trim() || row.querySelector("a[href*='/tag/']")?.textContent?.trim();
		if (!name) return;
		let input = (prefix) => row.querySelector("input[id^='" + prefix + "_']");
		let weight = Number(input("tagweight")?.value ?? 10);
		return {
			id,
			name,
			watched: input("tagwatch")?.checked ?? !1,
			hidden: input("taghide")?.checked ?? !1,
			weight: Number.isFinite(weight) ? weight : 10,
			color: input("tagcolor")?.value.trim() ?? ""
		};
	}
	function buildTagsPage(data, source) {
		return {
			...data,
			async submit(change) {
				if (change.kind === "edit") {
					if (!source.api || !data.tags.some((tag) => tag.id === change.id)) throw Error("请在原站编辑此标签。");
					await saveTag(source.api, change);
					let { kind: _kind, ...preferences } = change;
					return buildTagsPage({
						...data,
						tags: data.tags.map((tag) => tag.id === change.id ? {
							...tag,
							...preferences
						} : tag)
					}, source);
				}
				return submitTagForm(data, source, change);
			}
		};
	}
	async function saveTag(api, change) {
		let response = await fetch(api.url, {
			method: "POST",
			credentials: "include",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				method: "setusertag",
				apiuid: api.userId,
				apikey: api.key,
				tagid: Number(change.id),
				tagwatch: Number(change.watched),
				taghide: Number(change.hidden),
				tagcolor: change.color,
				tagweight: String(change.weight)
			})
		});
		if (!response.ok) throw Error("保存标签失败（HTTP " + response.status + "）。");
		let result = await response.json();
		if (!result || typeof result != "object") throw Error("原站未确认保存。");
		if ("login" in result && result.login) throw Error("请先在原站登录。");
		if ("error" in result && typeof result.error == "string" && result.error) throw Error(result.error);
		if (!("tagid" in result) || Number(result.tagid) !== Number(change.id)) throw Error("原站未确认保存。");
	}
	function tagFormBody(page, source, change) {
		let body = new URLSearchParams(source.hiddenFields);
		body.set("tagname_new", "");
		body.set("tagcolor_new", "");
		body.set("tagweight_new", "10");
		if (change.kind === "add") {
			if (!page.canAdd) throw Error("此标签组无法添加标签。");
			body.set("usertag_action", "add");
			body.set("tagname_new", change.name);
			body.set("tagcolor_new", change.color);
			body.set("tagweight_new", String(change.weight));
			change.watched && body.set("tagwatch_new", "on");
			change.hidden && body.set("taghide_new", "on");
		} else {
			if (!change.ids.length || change.ids.some((id) => !page.tags.some((tag) => tag.id === id))) throw Error("请重新选择要操作的标签。");
			let target = change.kind === "move" ? change.target : "0";
			if (change.kind === "move" && !page.groups.some((group) => group.id === target && group.id !== page.activeGroup)) throw Error("请选择其他标签组。");
			body.set("usertag_action", "mass");
			body.set("usertag_target", target);
			for (let id of change.ids) body.append("modify_usertags[]", id);
		}
		return body;
	}
	async function submitTagForm(page, source, change) {
		let body = tagFormBody(page, source, change);
		let response = await fetch(source.url, {
			method: "POST",
			credentials: "same-origin",
			body
		});
		if (!response.ok) throw Error("标签操作失败（HTTP " + response.status + "）。");
		let url = new URL(response.url || source.url.href);
		let template = document.createElement("template");
		template.innerHTML = await response.text();
		let updated = url.origin === source.url.origin && parseTags$1(template.content, url);
		if (!updated || updated.activeGroup !== page.activeGroup) throw Error("无法确认操作结果，请在原站检查。");
		if (change.kind === "add") {
			let name = change.name.trim().toLowerCase();
			let matchingTag = updated.tags.some((tag) => tag.name.toLowerCase() === name);
			let addedTag = updated.tags.some((tag) => !page.tags.some((saved) => saved.id === tag.id));
			if (!matchingTag && !addedTag) throw Error("原站未添加此标签，请检查标签名称。");
		} else if (updated.tags.some((tag) => change.ids.includes(tag.id))) throw Error("部分标签仍在原分组，请检查后重试。");
		return updated;
	}
	function parseTags$1(doc, url) {
		if (url.pathname.replace(/\/$/, "") !== "/mytags") return;
		let form = doc.querySelector("#usertag_form");
		let tagList = doc.querySelector("#usertags_outer");
		if (!form || !tagList) return;
		let select = doc.querySelector("#tagset_outer select");
		let activeGroup = select?.value || url.searchParams.get("tagset") || "1";
		let groups = Array.from(select?.options ?? [], (option) => ({
			id: option.value,
			label: (option.textContent ?? "").trim() || option.value,
			href: tagsUrl(url, option.value).href
		}));
		let tags = Array.from(tagList.querySelectorAll(":scope > [id^='usertag_']")).flatMap((row) => readTag(row) ?? []);
		let api = readApi(doc, url);
		let hiddenFields = Array.from(form.querySelectorAll("input[type='hidden'][name]:enabled")).filter((input) => ![
			"usertag_action",
			"usertag_target",
			"modify_usertags[]"
		].includes(input.name)).map((input) => [input.name, input.value]);
		return buildTagsPage({
			kind: "tags",
			title: "我的标签",
			groups,
			activeGroup,
			groupEnabled: doc.querySelector("#tagset_enable")?.checked ?? !0,
			defaultColor: doc.querySelector("#tagcolor")?.value.trim() ?? "",
			tags,
			canAdd: !!form.querySelector("#tagname_new:enabled"),
			canEdit: !!api
		}, {
			url: tagsUrl(url, activeGroup),
			hiddenFields,
			api
		});
	}
	var ehAdapter = {
		name: "E-Hentai",
		home: (url) => new URL("/", url).href,
		pageCacheGroup: ehPageCacheGroup,
		canonicalGalleryUrl: canonicalGalleryUrl$1,
		galleryThumbnailPageUrl,
		navigation: ehNavigation,
		loadTagDirectory: loadTagDirectory$1,
		search: searchUrl$1,
		uploaderSearch(url, uploader) {
			if (/"/.test(uploader)) return;
			let searchTerm = /\s/.test(uploader) ? `uploader:"${uploader}"` : `uploader:${uploader}`;
			return {
				label: uploader,
				searchTerm,
				href: searchUrl$1(url, searchTerm)
			};
		},
		parse(doc, url) {
			if (url.pathname.replace(/\/$/, "") === "/mytags") return parseTags$1(doc, url);
			if (isNativePage(url)) return;
			if (galleryPath$1.test(url.pathname)) return parseGallery$1(doc, url);
			if (readerPath$1.test(url.pathname)) return parseReader$1(doc, url);
			return parseCatalog$1(doc, url);
		}
	};
	var pagePath$2 = /^\/(?:g\/([1-9]\d{0,15})\/[\w-]+|s\/[\w-]+\/([1-9]\d{0,15})-([1-9]\d{0,8}))\/?$/;
	var imagePath$1 = /^\/([a-z])\/((?:[a-z\d]+\/){0,4}[a-z0-9_-]+)\.(jpg|jpeg|png|gif|webp|avif)$/;
	var ehCache = {
		hosts: ["e-hentai.org", "exhentai.org"],
		parseAddress(url) {
			let match = pagePath$2.exec(url.pathname);
			let galleryId = match && (match[1] ?? match[2]);
			let batch = url.searchParams.get("p") ?? "0";
			if (!galleryId || !/^\d{1,8}$/.test(batch)) return;
			return {
				galleryId,
				page: match?.[3] ? Number(match[3]) : void 0,
				batch: Number(batch) + 1,
				fullComments: url.searchParams.get("hc") === "1"
			};
		},
		imageKey(url) {
			let { hostname } = url;
			if (hostname === "ehgt.org" || hostname.endsWith(".ehgt.org") || hostname === "s.exhentai.org") {
				let asset = imagePath$1.exec(url.pathname);
				if (asset?.[2] && asset[2].length <= 110) return asset[1] + "-" + asset[2].replaceAll("/", "_") + "-" + asset[3];
			}
		}
	};
	function positiveInteger(value) {
		let number = Number(value?.trim().replace(/,/g, ""));
		return Number.isSafeInteger(number) && number > 0 ? number : 0;
	}
	var galleryPath = /^\/g\/([1-9]\d*)\/?$/;
	var readerPath = /^\/g\/([1-9]\d*)\/([1-9]\d*)\/?$/;
	var tagNamespaces = [
		["languages", "language"],
		["categories", "category"],
		["tags", "tag"],
		["parodies", "parody"],
		["characters", "character"],
		["artists", "artist"],
		["groups", "group"]
	];
	var tagPath = RegExp(`^/(${tagNamespaces.map(([, type]) => type).join("|")})/[^/]+/?$`);
	var favoritesPath = "/user/favorites";
	function galleryUrl(base, id) {
		return new URL(`/g/${id}/`, base).href;
	}
	function readerUrl(base, id, index) {
		return new URL(`/g/${id}/${index}/`, base).href;
	}
	function searchUrl(base, query) {
		let target = new URL("/search/", base);
		target.searchParams.set("q", query);
		return target.href;
	}
	function canonicalGalleryUrl(url) {
		let id = galleryPath.exec(url.pathname)?.[1];
		return id ? galleryUrl(url, id) : url.href;
	}
	function readerPageUrl(gallery, index) {
		let id = galleryPath.exec(gallery.pathname)?.[1];
		if (id && Number.isSafeInteger(index) && index > 0) return readerUrl(gallery, id, index);
	}
	var searchPath = /^\/search(?:\/popular(?:-(?:today|week|month))?)?\/?$/;
	function catalogTitle(doc, url) {
		let path = url.pathname.replace(/\/$/, "");
		if (path === "") return "画廊索引";
		if (path === "/user/favorites") return "收藏夹";
		if (searchPath.test(path)) return "搜索结果";
		let section = path.replace(/\/popular(?:-(?:today|week|month))?$/, "");
		if (tagPath.test(path) || tagPath.test(section)) return readText(doc.querySelector("#content h1, .index-container h1")) || "标签画廊";
	}
	var languages = [
		{
			code: "cn",
			tag: "29963",
			label: "中文"
		},
		{
			code: "jp",
			tag: "6346",
			label: "日文"
		},
		{
			code: "gb",
			tag: "12227",
			label: "英文"
		}
	];
	function languageFlag(card, base) {
		let language = languages.find(({ code }) => card.classList.contains("lang-" + code)) ?? languages.find(({ tag }) => card.matches(`[data-tags~="${tag}"]`));
		if (language) return {
			src: new URL(`/flags/${language.code}.svg`, base).href,
			label: language.label
		};
	}
	function parseCard(card, base) {
		let anchor = card.querySelector("a.cover[href]") ?? card.querySelector("a[href^='/g/']");
		let target = readLocalLink(anchor, base);
		let id = target && galleryPath.exec(target.pathname)?.[1];
		let caption = card.querySelector(".caption");
		let image = anchor?.querySelector("img");
		let title = readText(caption) || caption?.getAttribute("title")?.trim() || image?.getAttribute("alt")?.trim();
		if (!id || !title) return;
		let pageCount = readText(card.querySelector(".page-count")).match(/^(\d[\d,]*)(?:\s+pages?)?$/i)?.[1];
		let time = card.querySelector("time");
		return {
			href: galleryUrl(base, id),
			title,
			cover: readImageUrl(image, base),
			languageFlag: languageFlag(card, base),
			category: readText(card.querySelector(".category")),
			pages: positiveInteger(card.getAttribute("data-num-pages")) || positiveInteger(pageCount),
			posted: time?.getAttribute("datetime") || readText(time)
		};
	}
	function paginationLink(doc, base, selector) {
		let target = readLocalLink(doc.querySelector(selector), base);
		if (target && target.pathname.replace(/\/$/, "") === base.pathname.replace(/\/$/, "") && target.search !== base.search) return target.href;
	}
	function parseCatalog(doc, base) {
		let title = catalogTitle(doc, base);
		if (!title) return;
		let home = base.pathname === "/";
		let favorites = base.pathname.replace(/\/$/, "") === favoritesPath;
		let cards = doc.querySelectorAll(".index-container .gallery, #content .gallery");
		if (!cards.length && !doc.querySelector(favorites ? "#favcontainer, .index-container" : ".index-container") && (!searchPath.test(base.pathname) || !doc.querySelector("#content .no-results"))) return;
		let entries = /* @__PURE__ */ new Map();
		let featured = /* @__PURE__ */ new Map();
		for (let card of cards) {
			let gallery = parseCard(card, base);
			if (!gallery) continue;
			let group = home && card.closest(".index-popular") ? featured : entries;
			group.has(gallery.href) || group.set(gallery.href, gallery);
		}
		if (cards.length && !entries.size && !featured.size) return;
		let query = base.searchParams.get("q") ?? "";
		return {
			kind: "catalog",
			title,
			query,
			resultSummary: readText(doc.querySelector(".header-row h1")).match(/^\d[\d,]* results?$/i)?.[0],
			emptyMessage: favorites && !query ? "收藏夹暂无画廊。" : void 0,
			featured: featured.size ? {
				title: "当前热门",
				items: [...featured.values()]
			} : void 0,
			itemsTitle: home ? "最新上传" : void 0,
			items: [...entries.values()],
			categories: [],
			previous: paginationLink(doc, base, ".pagination a.previous, .pagination a[rel~='prev']"),
			next: paginationLink(doc, base, ".pagination a.next, .pagination a[rel~='next']")
		};
	}
	var pageSize = 30;
	var maxPage = 2e3;
	var commentSelector = ".comment[id^='comment-']";
	function commentsUrl(base, galleryId, page, perPage = pageSize) {
		let target = new URL(`/api/v2/galleries/${galleryId}/comments`, base);
		target.searchParams.set("page", String(page));
		target.searchParams.set("per_page", String(perPage));
		return target.href;
	}
	function galleryCommentsUrl(gallery, perPage) {
		let id = galleryPath.exec(gallery.pathname)?.[1];
		if (id) return commentsUrl(gallery, id, 1, perPage);
	}
	function parseComments(doc, base, galleryId) {
		let section = doc.querySelector("#comments");
		if (!section) return {
			items: [],
			moreHref: commentsUrl(base, galleryId, 1)
		};
		let elements = Array.from(section.querySelectorAll(commentSelector));
		let items = elements.flatMap((element) => {
			let content = element.querySelector(".body");
			if (!content) return [];
			let body = commentBody(content, base);
			if (!body.length) return [];
			let time = element.querySelector("time");
			return [{
				id: element.id,
				body,
				author: readText(element.querySelector(".username")),
				posted: readText(time) || time?.getAttribute("datetime")?.slice(0, 10) || ""
			}];
		});
		let pages = section.querySelectorAll(".comments-page[data-page]");
		let lastPage = pages[pages.length - 1];
		let page = positiveInteger(lastPage?.getAttribute("data-page")) || 1;
		let count = lastPage?.querySelectorAll(commentSelector).length ?? elements.length;
		return {
			items,
			moreHref: count >= pageSize && page < maxPage ? commentsUrl(base, galleryId, page + 1) : void 0,
			total: count < pageSize ? elements.length : void 0
		};
	}
	function isRecord$1(value) {
		return !!(value && typeof value == "object");
	}
	function parseCommentsResponse(body, url) {
		let galleryId = /^\/api\/v2\/galleries\/([1-9]\d*)\/comments\/?$/.exec(url.pathname)?.[1];
		let page = positiveInteger(url.searchParams.get("page"));
		let perPage = positiveInteger(url.searchParams.get("per_page")) || pageSize;
		let payload = JSON.parse(body);
		if (!galleryId || !page || !isRecord$1(payload) || !Array.isArray(payload.result) || typeof payload.num_pages != "number" || !Number.isSafeInteger(payload.num_pages) || payload.num_pages < 0) throw Error("评论响应格式有误。");
		let rows = payload.result;
		return {
			items: rows.flatMap((row) => {
				if (!isRecord$1(row) || row.gallery_id !== Number(galleryId) || typeof row.id != "number" || !Number.isSafeInteger(row.id) || typeof row.body != "string" || !row.body.trim()) return [];
				let date = typeof row.post_date == "number" ? /* @__PURE__ */ new Date(row.post_date * 1e3) : void 0;
				return [{
					id: `comment-${row.id}`,
					author: isRecord$1(row.poster) && typeof row.poster.username == "string" ? row.poster.username : "",
					posted: date && Number.isFinite(date.getTime()) ? date.toISOString().slice(0, 10) : "",
					body: linkifyComment(row.body.trim(), url)
				}];
			}),
			total: typeof payload.total == "number" && Number.isSafeInteger(payload.total) && payload.total >= 0 ? payload.total : void 0,
			moreHref: rows.length && page < Math.min(payload.num_pages, maxPage) ? commentsUrl(url, galleryId, page + 1, perPage) : void 0
		};
	}
	function accessToken() {
		let cookie = document.cookie.match(/(?:^|;\s*)access_token=([^;]+)/)?.[1];
		if (cookie) return decodeURIComponent(cookie);
	}
	async function submitFavorite(url, saved) {
		if (url.origin !== location.origin) throw Error("请在原站操作收藏。");
		let method = saved ? "POST" : "DELETE";
		let options = {
			credentials: "same-origin",
			redirect: "error"
		};
		let send = (token) => fetch(url, {
			...options,
			method,
			headers: { Authorization: "User " + token }
		});
		let token = accessToken();
		let response = token ? await send(token) : void 0;
		if (!response || response.status === 401) {
			let refreshedToken = (await fetch(new URL("/auth/refresh", url), {
				...options,
				method: "POST"
			})).ok && accessToken();
			if (!refreshedToken) throw Error("请在原站登录后重试。");
			response = await send(refreshedToken);
		}
		if (response.status === 401 || response.status === 403) throw Error("请在原站登录后重试。");
		if (!response.ok) throw Error("收藏操作失败，站点返回 HTTP " + response.status + "。");
		let result = await response.json();
		if (!result || typeof result != "object" || !("favorited" in result) || typeof result.favorited != "boolean") throw Error("无法确认收藏状态，请重试。");
		return result.favorited;
	}
	function galleryFavorite(doc, base, id) {
		let label = readText(doc.querySelector("button#favorite:not([disabled])")?.querySelector(".text"));
		if (label !== "Favorite" && label !== "Unfavorite") return;
		return galleryFavoriteAction(base, id, label === "Unfavorite");
	}
	function galleryFavoriteAction(base, id, saved) {
		let url = new URL(`/api/v2/galleries/${id}/favorite`, base);
		return {
			saved,
			submit: (enabled) => submitFavorite(url, enabled)
		};
	}
	var searchTag = RegExp(`^(${tagNamespaces.map(([, type]) => type).join("|")}):(?:"[^"]+"|[^"\\s]+)$`, "i");
	function parseTags(doc, base) {
		let tags = /* @__PURE__ */ new Map();
		for (let anchor of doc.querySelectorAll("#tags a.tag, #tags a.tagchip")) {
			let link = readLocalLink(anchor, base);
			if (!link) continue;
			let query = /^\/search\/?$/.test(link.pathname) ? link.searchParams.get("q") ?? "" : "";
			let exactTerm = searchTag.exec(query);
			let namespace = tagPath.exec(link.pathname)?.[1] ?? exactTerm?.[1]?.toLowerCase();
			let label = readText(anchor.querySelector(".name"));
			if (!namespace || !label) continue;
			let key = `${namespace}:${label}`;
			let searchTerm = exactTerm?.[0] ?? (/"/.test(label) ? void 0 : `${namespace}:"${label}"`);
			tags.set(key, {
				label,
				namespace,
				key,
				href: searchTerm ? searchUrl(base, searchTerm) : link.href,
				searchTerm
			});
		}
		return [...tags.values()];
	}
	function parseThumbnails(doc, base, id) {
		let thumbnails = /* @__PURE__ */ new Map();
		for (let anchor of doc.querySelectorAll("#thumbnail-container a[href], a.gallerythumb[href]")) {
			let target = readLocalLink(anchor, base);
			let route = target && readerPath.exec(target.pathname);
			let index = positiveInteger(route?.[2]);
			route?.[1] === id && index && thumbnails.set(index, {
				href: readerUrl(base, id, index),
				index,
				image: readImageUrl(anchor.querySelector("img"), base),
				galleryPageHref: base.href
			});
		}
		return [...thumbnails.values()].sort((a, b) => a.index - b.index);
	}
	function pageCount(doc, base) {
		for (let row of doc.querySelectorAll("#tags .tag-container")) {
			let count = readText(row).match(/^Pages:\s*(\d[\d,]*)(?:\s|$)/i)?.[1];
			if (count) return positiveInteger(count);
			for (let anchor of row.querySelectorAll("a[href]")) {
				let query = readLocalLink(anchor, base)?.searchParams.get("q") ?? "";
				let pages = /^pages:(\d+)$/i.exec(query)?.[1];
				if (pages) return positiveInteger(pages);
			}
		}
		return 0;
	}
	function parseGallery(doc, base, id) {
		let title = readText(doc.querySelector("#info h1"));
		if (!title) return;
		let tags = parseTags(doc, base);
		let thumbnails = parseThumbnails(doc, base, id);
		let time = doc.querySelector("#tags time");
		return {
			kind: "gallery",
			href: galleryUrl(base, id),
			title,
			cover: readImageUrl(doc.querySelector("#cover img"), base),
			subtitle: readText(doc.querySelector("#info h2")),
			category: tags.find((tag) => tag.namespace === "category")?.label ?? "",
			pages: pageCount(doc, base) || (thumbnails.at(-1)?.index ?? 0),
			posted: time?.getAttribute("datetime")?.split("T")[0] || readText(time),
			uploader: "",
			language: tags.filter((tag) => tag.namespace === "language" && tag.label !== "translated").map((tag) => tag.label).join(" / "),
			rating: "",
			tags,
			thumbnails,
			comments: parseComments(doc, base, id),
			favorite: galleryFavorite(doc, base, id)
		};
	}
	function nhPageCacheGroup(url) {
		let reader = readerPath.exec(url.pathname)?.[1];
		if (reader) return {
			kind: "reader",
			key: galleryUrl(url, reader)
		};
		let gallery = galleryPath.exec(url.pathname)?.[1];
		if (gallery) return {
			kind: "gallery",
			key: galleryUrl(url, gallery)
		};
		return catalogCacheGroup(url, ["page"]);
	}
	function nhNavigation(url) {
		return [
			{
				id: "home",
				label: "首页",
				href: new URL("/", url).href
			},
			{
				id: "favorites",
				label: "收藏夹",
				href: new URL(favoritesPath, url).href
			},
			{
				id: "tags",
				label: "标签目录",
				href: new URL("/tags/", url).href,
				native: !0
			}
		];
	}
	function parseReader(doc, base, id, index) {
		let element = doc.querySelector("#image-container img");
		let image = readImageUrl(element, base);
		if (!image || !index) return;
		let total = positiveInteger(readText(doc.querySelector(".num-pages")));
		if (total && index > total) return;
		let nextLink = readLocalLink(doc.querySelector(".reader-bar a.next, .pagination a.next, #image-container a"), base);
		let nextRoute = nextLink && readerPath.exec(nextLink.pathname);
		let hasNext = total ? index < total : nextRoute?.[1] === id && positiveInteger(nextRoute[2]) === index + 1;
		let heading = Array.from(doc.querySelectorAll("h1 a[href], h2 a[href]")).find((anchor) => {
			let target = readLocalLink(anchor, base);
			return target && galleryPath.exec(target.pathname)?.[1] === id && readText(anchor);
		});
		let documentTitle = readText(doc.querySelector("title")).replace(/(?:\s+[-–—]\s+Page\s+\d+)?\s*[-|–—»]\s*nhentai(?:\.net)?$/i, "");
		return {
			kind: "reader",
			title: readText(heading) || documentTitle || `画廊 #${id}`,
			image,
			width: positiveInteger(element?.getAttribute("width")) || void 0,
			height: positiveInteger(element?.getAttribute("height")) || void 0,
			index,
			total,
			gallery: galleryUrl(base, id),
			first: readerUrl(base, id, 1),
			previous: index > 1 ? readerUrl(base, id, index - 1) : void 0,
			next: hasNext ? readerUrl(base, id, index + 1) : void 0
		};
	}
	var tagTypes = new Map(tagNamespaces.flatMap(([plural, type]) => [[plural, type], [type, type]]));
	var namespaces = new Set(tagNamespaces.map(([, type]) => type));
	var cache = /* @__PURE__ */ new Map();
	var limit$1 = 10;
	var containsHan = /\p{Script=Han}/u;
	async function findTags(query, type, signal) {
		let cacheKey = `${type ?? ""}:${query}`;
		let cached = cache.get(cacheKey);
		if (cached) return cached;
		let response = await fetch("/api/v2/tags/search", {
			method: "POST",
			credentials: "same-origin",
			headers: {
				Accept: "application/json",
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				type,
				query,
				limit: limit$1
			}),
			signal
		});
		if (!response.ok) throw Error("标签联想请求失败。");
		let result = await response.json();
		if (!Array.isArray(result)) throw Error("标签联想响应格式有误。");
		let rows = result;
		let tags = /* @__PURE__ */ new Map();
		for (let row of rows.slice(0, limit$1)) {
			if (!row || typeof row != "object" || !("type" in row) || typeof row.type != "string" || !namespaces.has(row.type) || type && row.type !== type || !("name" in row) || typeof row.name != "string") continue;
			let label = row.name.trim();
			if (!label || /["\\\r\n]/.test(label)) continue;
			let key = `${row.type}:${label}`;
			tags.set(key.toLowerCase(), {
				key,
				label
			});
		}
		let matches = [...tags.values()];
		cache.set(cacheKey, matches);
		let oldest = cache.keys().next().value;
		cache.size > 64 && oldest && cache.delete(oldest);
		return matches;
	}
	function tagCompletionContexts(query, caret) {
		return searchCompletionRanges(query, caret).flatMap(({ start, end, existing, phrase }) => {
			let input = query.slice(start, caret).normalize("NFKC").toLowerCase();
			let sign = input.startsWith("-") ? "-" : "";
			let value = input.slice(sign.length);
			let colon = value.indexOf(":");
			let namespace = colon === -1 ? void 0 : tagTypes.get(value.slice(0, colon));
			if (colon !== -1 && !namespace) return [];
			let needle = value.slice(colon + 1).replace(/^"/, "").trim();
			if (!needle || /"/.test(needle)) return [];
			let prefix = query.slice(0, start);
			let suffix = query.slice(end) || " ";
			return [{
				namespace,
				needle,
				phrase,
				replace(key, label) {
					let colon = key.indexOf(":");
					let replacement = `${sign}${key.slice(0, colon + 1)}"${key.slice(colon + 1)}"`;
					if (existing.has(replacement.toLowerCase())) return;
					return {
						key,
						label,
						query: prefix + replacement + suffix,
						caret: start + replacement.length + 1
					};
				}
			}];
		});
	}
	var completeTags = async (query, caret, signal) => {
		let contexts = tagCompletionContexts(query, caret);
		let candidates = contexts.length > 1 ? [contexts[0], contexts.at(-1)] : contexts;
		for (let context of candidates) {
			if (!context || context.needle.length < 2 && !containsHan.test(context.needle)) continue;
			let options = (await findTags(context.needle, context.namespace, signal)).flatMap(({ key, label }) => context.replace(key, label) ?? []);
			if (options.length) return options;
		}
		return [];
	};
	var dictionaryPath = "@l2studio/nhentai-tags@0.3.5/dist/index.js";
	var dictionarySources = ["https://cdn.jsdelivr.net/npm/" + dictionaryPath, "https://unpkg.com/" + dictionaryPath];
	function makeDirectory(source) {
		let labels = /* @__PURE__ */ new Map();
		let entries = [];
		let groups = new Map(Array.from(source.matchAll(/^    (\w+): \{\r?\n([\s\S]*?)^    \},?$/gm), (match) => [match[1], match[2]]));
		for (let [group, type] of tagNamespaces) {
			let rows = groups.get(group);
			if (!rows) throw Error("标签词库格式有误。");
			for (let [, quoted, bare, text] of rows.matchAll(/^        (?:'((?:\\.|[^'\\])*)'|([\w$]+)): \{ id: \d+, text: '((?:\\.|[^'\\])*)' \},?$/gm)) {
				let name = (bare ?? quoted)?.replace(/\\'/g, "'");
				let label = text?.replace(/\\'/g, "'").trim().replace(/[\t\r\n]+/g, " ");
				if (!name || /["\\\t\r\n]/.test(name)) continue;
				let key = type + ":" + name;
				let translated = label && containsHan.test(label) && label.toLowerCase() !== name.toLowerCase() ? label : void 0;
				translated && labels.set(key.toLowerCase(), translated);
				entries.push(tagSearchEntry(type, key, name, translated ?? name));
			}
		}
		if (!entries.length) throw Error("标签词库为空。");
		return {
			translate: (key) => labels.get(key.trim().toLowerCase()),
			complete(query, caret) {
				let contexts = tagCompletionContexts(query, caret).filter(({ needle }) => needle.length >= 2 || containsHan.test(needle));
				return completeTagEntries(entries, contexts);
			}
		};
	}
	var nhAdapter = {
		name: "nh",
		home: (url) => new URL("/", url).href,
		pageCacheGroup: nhPageCacheGroup,
		canonicalGalleryUrl,
		readerPageUrl,
		navigation: nhNavigation,
		search(url, query) {
			return query ? searchUrl(url, query) : nhAdapter.home(url);
		},
		completeTags,
		parseCommentsResponse,
		galleryCommentsUrl,
		loadTagDirectory: createTagDirectoryLoader(dictionarySources, async (response) => makeDirectory(await response.text())),
		parse(doc, url) {
			let reader = readerPath.exec(url.pathname);
			if (reader?.[1]) return parseReader(doc, url, reader[1], positiveInteger(reader[2]));
			let id = galleryPath.exec(url.pathname)?.[1];
			if (id) return parseGallery(doc, url, id);
			return parseCatalog(doc, url);
		}
	};
	var pagePath$1 = /^\/g\/([1-9]\d{0,15})(?:\/([1-9]\d{0,8}))?\/?$/;
	var imagePath = /^\/galleries\/(\d{1,16})\/(cover|thumb|\d{1,9}t?)\.(jpg|jpeg|png|gif|webp|avif)$/;
	var nhCache = {
		hosts: ["nhentai.net"],
		parseAddress(url) {
			let match = pagePath$1.exec(url.pathname);
			if (!match?.[1]) return;
			return {
				galleryId: match[1],
				page: match[2] ? Number(match[2]) : void 0,
				batch: 1,
				fullComments: url.searchParams.get("hc") === "1"
			};
		},
		imageKey(url) {
			if (url.hostname.endsWith(".nhentai.net")) {
				let asset = imagePath.exec(url.pathname);
				if (asset) return asset[1] + "-" + asset[2] + "-" + asset[3];
			}
		}
	};
	var pageLimit = 48;
	var groupLimit = 12;
	function pageKey(kind, href) {
		if (kind === "gallery" || kind === "reader") {
			let url = new URL(href);
			url.pathname = url.pathname.replace(/\/$/, "");
			return url.href;
		}
		return href;
	}
	function touch(map, key, value) {
		map.delete(key);
		map.set(key, value);
	}
	function trim(map, limit) {
		if (map.size <= limit) return;
		let oldest = map.keys().next();
		oldest.done || map.delete(oldest.value);
	}
	function createLocalPageCache() {
		let groupsByKind = /* @__PURE__ */ new Map();
		let get = ({ kind, key }, href) => {
			let groups = groupsByKind.get(kind);
			let pages = groups?.get(key);
			let address = pageKey(kind, href);
			let entry = pages?.get(address);
			if (groups && pages && entry) {
				touch(groups, key, pages);
				touch(pages, address, entry);
			}
			return entry;
		};
		let set = ({ kind, key }, href, entry) => {
			let groups = groupsByKind.get(kind) ?? /* @__PURE__ */ new Map();
			let pages = groups.get(key) ?? /* @__PURE__ */ new Map();
			touch(pages, pageKey(kind, href), entry);
			trim(pages, pageLimit);
			touch(groups, key, pages);
			trim(groups, groupLimit);
			groupsByKind.set(kind, groups);
		};
		let update = (kind, updateEntry) => {
			let groups = groupsByKind.get(kind);
			if (!groups) return;
			for (let [key, pages] of groups) {
				for (let [href, entry] of pages) {
					let updated = updateEntry(entry);
					updated ? pages.set(href, updated) : pages.delete(href);
				}
				pages.size || groups.delete(key);
			}
			groups.size || groupsByKind.delete(kind);
		};
		return {
			get,
			set,
			update
		};
	}
	function isRateLimited(status, body) {
		return status === 429 || /(?:temporarily banned|excessive pageloads|too many requests)/i.test(body.slice(0, 1600));
	}
	var rateLimitDelay = 6e4;
	var SiteAccessError = class extends Error {};
	function createPageOrigin(initiallyRateLimited) {
		let availableAt = Date.now() + 900;
		let blockedUntil = initiallyRateLimited ? Date.now() + rateLimitDelay : 0;
		return async function read(url, signal, refresh, parse) {
			if (signal.aborted) throw signal.reason;
			if (blockedUntil > Date.now()) throw new SiteAccessError("站点触发了访问限流，请稍后重试。");
			let wait = availableAt - Date.now();
			wait > 0 && await (0, vendor.jn)(wait);
			if (signal.aborted) throw signal.reason;
			try {
				let response = await fetch(url, {
					credentials: "same-origin",
					signal,
					cache: refresh ? "reload" : "default"
				});
				let body = await response.text();
				if (isRateLimited(response.status, body)) {
					let retryAfter = response.headers.get("Retry-After");
					let milliseconds = retryAfter && /^\d+$/.test(retryAfter) ? Number(retryAfter) * 1e3 : Date.parse(retryAfter ?? "") - Date.now();
					blockedUntil = Date.now() + (milliseconds > 0 ? milliseconds : rateLimitDelay);
					throw new SiteAccessError("站点触发了访问限流，请稍后重试。");
				}
				let finalUrl = new URL(response.url || url.href);
				if (response.status === 401 || finalUrl.origin !== url.origin || response.redirected && /^\/login\/?$/.test(finalUrl.pathname)) throw new SiteAccessError("请在原站完成登录后重试。");
				if (!response.ok) throw Error("站点返回 HTTP " + response.status + "。");
				return parse(body, finalUrl);
			} finally {
				availableAt = Math.max(availableAt, Date.now() + 900);
			}
		};
	}
	function pageUrl(href) {
		let url = new URL(href, location.href);
		url.hash = "";
		return url;
	}
	function pageSnapshot({ url, page }) {
		if (page.kind === "reader") return {
			url,
			page
		};
		if (page.kind === "gallery") return {
			url,
			page: {
				...page,
				favorite: void 0,
				favoriteNeedsRefresh: void 0
			}
		};
	}
	function restorePage(adapter, url, entry, favorites) {
		let finalUrl = resolveHttpUrl(entry.url, url);
		if (!finalUrl || finalUrl.origin !== url.origin) return;
		let group = adapter.pageCacheGroup(url);
		let finalGroup = adapter.pageCacheGroup(finalUrl);
		if (entry.page.kind !== group.kind || group.kind !== finalGroup.kind || group.key !== finalGroup.key) return;
		if (entry.page.kind === "gallery") return {
			url: finalUrl.href,
			page: {
				...entry.page,
				favorite: favorites.get(group.key),
				favoriteNeedsRefresh: !favorites.has(group.key)
			}
		};
		return {
			url: finalUrl.href,
			page: entry.page
		};
	}
	function createPageLoader(adapter, initialUrl, initialPage, books, sharedCache) {
		let cache = createLocalPageCache();
		let read = createPageOrigin(initialPage.kind === "rate-limited");
		let initial = pageUrl(initialUrl);
		let tail = Promise.resolve();
		let favorites = /* @__PURE__ */ new Map();
		let refreshing = /* @__PURE__ */ new Map();
		let tagWrite;
		initialPage.kind !== "rate-limited" && remember(initial, {
			url: initialUrl,
			page: initialPage
		});
		function enqueue(run) {
			let task = tail.then(run);
			tail = task.catch(() => void 0);
			return task;
		}
		function trackRefresh(key, task) {
			refreshing.set(key, task);
			return task.finally(() => {
				refreshing.get(key) === task && refreshing.delete(key);
			});
		}
		function rememberFavorite(group, favorite) {
			favorites.delete(group);
			favorites.set(group, favorite);
			let oldest = favorites.keys().next();
			favorites.size > 48 && !oldest.done && favorites.delete(oldest.value);
			cache.update("gallery", (entry) => entry.page.kind === "gallery" && adapter.pageCacheGroup(new URL(entry.url)).key === group ? {
				...entry,
				page: {
					...entry.page,
					favorite,
					favoriteNeedsRefresh: !1
				}
			} : entry);
		}
		function remember(url, entry) {
			let group = adapter.pageCacheGroup(url);
			entry.page.kind === "gallery" && rememberFavorite(group.key, entry.page.favorite);
			cache.set(group, url.href, entry);
			if (sharedCache && group.kind === entry.page.kind) {
				let snapshot = pageSnapshot(entry);
				snapshot && sharedCache.write(url, snapshot);
			}
		}
		async function readShared(url, kind, signal) {
			if (kind === "gallery" || kind === "reader") {
				let saved = await books?.readPage(url).catch(() => void 0);
				signal.throwIfAborted();
				let cached = saved ?? await sharedCache?.read(url, signal).catch(() => void 0);
				signal.throwIfAborted();
				return cached && restorePage(adapter, url, cached, favorites);
			}
		}
		function load(href, signal, refresh = !1) {
			let url = pageUrl(href);
			if (url.origin !== location.origin) return Promise.reject(/* @__PURE__ */ Error("此链接需要在原站打开。"));
			let group = adapter.pageCacheGroup(url);
			let groupKey = group.kind + ":" + group.key;
			if (!refresh && !refreshing.has(groupKey) && (!tagWrite || group.kind !== "catalog" && group.kind !== "tags")) {
				let cached = cache.get(group, url.href);
				if (cached && !signal.aborted) return Promise.resolve(cached);
			}
			let task = enqueue(async () => {
				signal.throwIfAborted();
				let cached = cache.get(group, url.href);
				if (cached && !refresh) return cached;
				if (!refresh) {
					let shared = await readShared(url, group.kind, signal);
					if (shared) {
						cache.set(group, url.href, shared);
						return shared;
					}
				}
				let entry = await read(url, signal, refresh, (html, finalUrl) => {
					let template = document.createElement("template");
					template.innerHTML = html;
					let page = adapter.parse(template.content, finalUrl);
					if (!page) throw Error("无法读取此页面，可以从原站打开。");
					page.kind === "catalog" && (page.items = (0, vendor.Mn)(page.items, (item) => item.href));
					return {
						url: finalUrl.href,
						page
					};
				});
				signal.throwIfAborted();
				remember(url, entry);
				return entry;
			});
			if (!refresh) return task;
			return trackRefresh(groupKey, task);
		}
		async function loadComments(href, signal, refresh) {
			let { parseCommentsResponse } = adapter;
			if (parseCommentsResponse) {
				let url = pageUrl(href);
				if (url.origin !== location.origin) throw Error("评论链接无效。");
				return enqueue(() => read(url, signal, refresh, parseCommentsResponse));
			}
			let comments = await readGalleryComments(href, signal, refresh);
			if (comments.moreHref) throw Error("无法读取完整评论。");
			return comments;
		}
		async function readGalleryComments(href, signal, refresh) {
			let { page } = await load(href, signal, refresh);
			if (page.kind !== "gallery" || !page.comments) throw Error("无法读取评论。");
			return page.comments;
		}
		function refreshGalleryComments(href, signal) {
			let url = adapter.galleryCommentsUrl?.(pageUrl(href));
			return url ? loadComments(url, signal, !0) : readGalleryComments(href, signal, !0);
		}
		async function loadGalleryCommentTotal(href, signal) {
			let url = adapter.galleryCommentsUrl?.(pageUrl(href), 1);
			if (url) return (await loadComments(url, signal, !1)).total;
		}
		async function updateGalleryFavorite(gallery) {
			let favorite = gallery.favorite;
			if (favorite && "submit" in favorite) {
				let group = adapter.pageCacheGroup(pageUrl(gallery.href)).key;
				return trackRefresh("gallery:" + group, enqueue(async () => {
					let current = favorites.has(group) ? favorites.get(group) : favorite;
					if (!current) throw Error("当前原站会话无法操作收藏。");
					if (!("submit" in current)) return current;
					let saved = await current.submit(!current.saved);
					let updated = {
						...current,
						saved
					};
					rememberFavorite(group, updated);
					return updated;
				}));
			}
			let { page } = await load(gallery.href, new AbortController().signal, !0);
			if (page.kind !== "gallery" || !page.favorite) throw Error("无法确认收藏状态，请刷新页面后重试。");
			return page.favorite;
		}
		function submitTagChange(href, page, change) {
			let task = enqueue(async () => {
				let updated = await page.submit(change);
				let url = pageUrl(href);
				cache.update("catalog", (entry) => new URL(entry.url).origin === url.origin ? void 0 : entry);
				cache.update("tags", (entry) => {
					if (entry.page.kind !== "tags" || new URL(entry.url).origin !== url.origin) return entry;
					if (entry.page.activeGroup === updated.activeGroup) return {
						...entry,
						page: updated
					};
					if (change.kind === "move" && entry.page.activeGroup === change.target) return;
					return entry;
				});
				cache.set(adapter.pageCacheGroup(url), url.href, {
					url: href,
					page: updated
				});
				return updated;
			});
			tagWrite = task;
			return task.finally(() => {
				tagWrite === task && (tagWrite = void 0);
			});
		}
		return {
			cache,
			load,
			loadComments,
			refreshGalleryComments,
			loadGalleryCommentTotal,
			updateGalleryFavorite,
			submitTagChange
		};
	}
	function coversBook(progress, counts, scope) {
		let inventory = "inventory" in counts ? counts.inventory : void 0;
		let target = bookTargets({
			pages: inventory?.pages || progress.gallery.pages || 0,
			batches: inventory?.batches || progress.batches || 0,
			hasCover: !!(inventory?.hasCover || progress.gallery.cover)
		}, scope);
		return (!target.cover || counts.cover) && bookResources.every((key) => {
			let total = target[key];
			return total === void 0 || total > 0 && counts[key] === total;
		});
	}
	function validBookPage(entry, href, rules) {
		let { page, url } = entry;
		let gallery = rules.address(href);
		let address = rules.address(url);
		if (!address || address.site !== location.hostname || gallery?.site !== address.site || gallery.page || gallery.galleryId !== address.galleryId || address.fullComments) return !1;
		if (page.kind === "reader") return address.page === page.index && (!page.total || page.index <= page.total);
		let start = page.thumbnails[0]?.index;
		if (address.page || !start || address.batch === 1 && start !== 1 || address.batch > 1 && start === 1) return !1;
		if (page.next) {
			let next = rules.address(page.next);
			if (next?.site !== address.site || next.galleryId !== address.galleryId || next.batch !== address.batch + 1 || next.page) return !1;
		} else if (page.pages && page.thumbnails.at(-1)?.index !== page.pages) return !1;
		return page.thumbnails.every((thumb, offset) => {
			let reader = rules.address(thumb.href);
			return !!(thumb.image && thumb.index === start + offset && reader?.site === address.site && reader.galleryId === address.galleryId && reader.page === thumb.index);
		});
	}
	async function bookAssets(entry, images, selected) {
		let assets = /* @__PURE__ */ new Map();
		let { page, url } = entry;
		if (page.kind === "reader") {
			let { key, resource } = images.readerResource(url);
			resource && assets.set(key, {
				key,
				resource,
				source: page.image,
				count: 1,
				counter: "images"
			});
			return assets;
		}
		if (page.cover && !selected) {
			let { key, resource } = await images.galleryResource(page.cover);
			resource && assets.set(key, {
				key,
				resource,
				source: page.cover,
				count: 1,
				counter: "cover"
			});
		}
		let sources = selected && new Set(page.thumbnails.filter((thumb) => selected.has(thumb.index)).map((thumb) => thumb.image));
		for (let thumb of page.thumbnails) {
			if (!thumb.image || sources && !sources.has(thumb.image)) continue;
			let { key, resource } = await images.galleryResource(thumb.image, thumb.galleryPageHref ?? url);
			let existing = assets.get(key);
			if (existing) {
				existing.count++;
				existing.indexes?.push(thumb.index);
			} else resource && assets.set(key, {
				key,
				resource,
				source: thumb.image,
				indexes: [thumb.index],
				count: 1,
				counter: "thumbnails"
			});
		}
		return assets;
	}
	async function loadResource(signal, load) {
		signal.throwIfAborted();
		try {
			return await load();
		} catch (error) {
			signal.throwIfAborted();
			if (error instanceof SiteAccessError) throw error;
			return;
		}
	}
	async function loadImage(signal, load) {
		return loadResource(signal, async () => {
			let result = await load();
			signal.throwIfAborted();
			if (!result) return;
			let image = new Image();
			let url = URL.createObjectURL(result.image);
			try {
				image.src = url;
				await image.decode();
			} finally {
				URL.revokeObjectURL(url);
			}
			signal.throwIfAborted();
			result.cache?.();
			return result;
		});
	}
	function createTask(db, loader, images, rules, progress, resuming, signal, publish) {
		let current = progress;
		let activePage;
		function report(value) {
			current = value;
			publish(value, void 0, activePage);
		}
		let gallery = { ...progress.gallery };
		let address = rules.address(gallery.href);
		let thumbnails = [];
		let retryDetail = resuming;
		let retryReader = resuming;
		let thumbnailKeys = /* @__PURE__ */ new Map();
		function checkAddress(href, index) {
			let target = rules.address(href);
			if (!target || target.site !== location.hostname || target.galleryId !== address?.galleryId || target.page !== index) throw Error("画廊地址或页码不匹配，请刷新后重试。");
			return target;
		}
		async function saveImage(asset, image) {
			if (asset?.key !== image.key) throw Error("图片与画廊清单不匹配。");
			signal.throwIfAborted();
			let value = await db.saveImage(gallery.href, asset, image.image);
			if (!value) throw Error("本机缓存已被删除。");
			report(value);
		}
		async function detailEntry(href, batch, selected) {
			let saved = await db.getPage(gallery.href, href);
			let refresh = saved?.page.kind === "gallery" && saved.page.thumbnails.some((thumb) => !thumb.image && (!selected || selected.has(thumb.index)));
			if (saved && !refresh) return {
				entry: saved,
				refresh,
				saved: !0
			};
			let load = async () => pageSnapshot(await loader.load(href, signal, refresh || retryDetail));
			let fetched = selected && (batch > 1 || saved) ? await loadResource(signal, load) : await load();
			retryDetail = !1;
			return {
				entry: fetched ?? saved,
				refresh,
				saved: !fetched
			};
		}
		async function readDetail(href, batch, selected) {
			let { entry, refresh, saved } = await detailEntry(href, batch, selected);
			if (!entry && selected && batch > 1) return;
			if (entry?.page.kind !== "gallery" || checkAddress(entry.url).batch !== batch) throw Error(`无法读取第 ${batch} 批详情。`);
			let { page } = entry;
			if (batch === 1) {
				gallery.title = page.title;
				gallery.pages = page.pages || gallery.pages;
				gallery.cover = page.cover ?? gallery.cover;
			}
			if (!page.thumbnails.length) throw Error(`第 ${batch} 批详情缺少缩略图。`);
			for (let thumb of page.thumbnails) {
				if (selected && !selected.has(thumb.index)) continue;
				let index = selected ? thumb.index : thumbnails.length + 1;
				checkAddress(thumb.href, index);
				if (thumb.index !== index) throw Error(`第 ${index} 页缩略图缺失。`);
				thumbnails.push(thumb);
			}
			if (page.next && checkAddress(page.next).batch !== batch + 1) throw Error("缩略图分页不连续。");
			if (!selected && !page.next && gallery.pages && thumbnails.length !== gallery.pages) throw Error(`只找到 ${thumbnails.length} 张缩略图，画廊共 ${gallery.pages} 页。`);
			!selected && !page.next && (gallery.pages = thumbnails.length);
			signal.throwIfAborted();
			saved || report(await db.savePage(gallery, entry, refresh));
			await saveGalleryImages(entry, batch, selected);
			return page;
		}
		async function saveGalleryImages(entry, batch, selected) {
			let assets = await bookAssets(entry, images, selected);
			for (let asset of assets.values()) {
				signal.throwIfAborted();
				for (let index of asset.indexes ?? []) thumbnailKeys.set(index, asset.key);
				if (asset.counter === "cover" && batch !== 1 || await db.hasImage(gallery.href, asset.key)) continue;
				let image = await loadImage(signal, () => images.loadGalleryImage(asset.source, signal, asset.resource.pageHref));
				if (image) await saveImage(asset, image);
				else if (asset.indexes) {
					let failed = selected ? asset.indexes.filter((index) => selected.has(index)) : asset.indexes;
					report(await db.skip(gallery.href, "thumbnails", failed, asset.key));
				}
			}
		}
		async function readReader(thumb, refresh) {
			let { href, index } = thumb;
			let saved = refresh ? void 0 : await db.getPage(gallery.href, href);
			let reload = refresh || retryReader;
			saved || (retryReader = !1);
			let result = await loadResource(signal, async () => {
				let entry = saved ?? pageSnapshot(await loader.load(href, signal, reload));
				if (entry?.page.kind !== "reader" || entry.page.index !== index) return;
				checkAddress(entry.url, index);
				let page = entry.page;
				if (page.total && page.total !== gallery.pages) return;
				let frame = page.frames?.find((item) => item.index === index) ?? {
					href,
					index,
					image: page.image
				};
				checkAddress(frame.href, index);
				return {
					frame,
					entry,
					saved
				};
			});
			signal.throwIfAborted();
			result && !saved && report(await db.savePage(gallery, result.entry, refresh));
			return result;
		}
		async function saveReader(thumb) {
			let reader = await readReader(thumb, !1);
			if (!reader) return !1;
			let { frame, entry, saved } = reader;
			let asset = (await bookAssets(entry, images)).get(images.readerResource(frame.href).key);
			if (asset && await db.hasImage(gallery.href, asset.key)) return !0;
			let image = await loadImage(signal, () => images.loadReaderImage(frame, signal));
			if (!image && saved) {
				let fresh = await readReader(thumb, !0);
				fresh && (image = await loadImage(signal, () => images.loadReaderImage({
					...fresh.frame,
					recovering: !0
				}, signal)));
			}
			image && await saveImage(asset, image);
			return !!image;
		}
		async function cacheReader(thumb) {
			signal.throwIfAborted();
			activePage = thumb.index;
			report(current);
			if (!await saveReader(thumb)) {
				signal.throwIfAborted();
				report(await db.skip(gallery.href, "pages", [thumb.index], images.readerResource(thumb.href).key));
			}
		}
		async function saveSelected(selected, batchUrl) {
			activePage = selected.values().next().value;
			report(current);
			let first = await readDetail(gallery.href, 1, selected);
			let size = first?.thumbnails.at(-1)?.index;
			if (!size || first?.thumbnails[0]?.index !== 1) throw Error("无法定位画廊页码，请刷新详情后重试。");
			let batches = /* @__PURE__ */ new Set();
			for (let index of selected) {
				if (!Number.isSafeInteger(index) || index < 1 || gallery.pages && index > gallery.pages) throw Error("指定页码超出画廊范围。");
				batchUrl && index > size && batches.add(Math.floor((index - 1) / size));
			}
			if (batchUrl) for (let batch of batches) {
				signal.throwIfAborted();
				await readDetail(batchUrl(new URL(gallery.href), batch), batch + 1, selected);
			}
			let byIndex = new Map(thumbnails.map((thumb) => [thumb.index, thumb]));
			for (let index of selected) {
				signal.throwIfAborted();
				let thumb = byIndex.get(index);
				if (!thumb) {
					report(await db.skip(gallery.href, "pages", [index]));
					continue;
				}
				thumbnailKeys.has(index) || report(await db.skip(gallery.href, "thumbnails", [index]));
				await cacheReader(thumb);
			}
			return db.latest(gallery.href);
		}
		async function saveAll() {
			let href = gallery.href;
			let batch = 0;
			for (; href;) {
				signal.throwIfAborted();
				href = (await readDetail(href, ++batch))?.next;
			}
			for (let thumb of thumbnails) await cacheReader(thumb);
			signal.throwIfAborted();
			return db.finish(gallery.href, thumbnails, thumbnailKeys, images.readerResource);
		}
		return {
			saveAll,
			saveSelected
		};
	}
	function createBookCache(db, loader, images, rules, reading, batchUrl, sync) {
		async function exclusive(href, task) {
			if (!navigator.locks) return task();
			await navigator.locks.request("better-eh-book:" + href, { ifAvailable: !0 }, async (lock) => {
				if (!lock) throw Error("其他标签页正在缓存这本画廊。");
				await task();
			});
		}
		return {
			serverScope: sync?.scope,
			subscribe: reading.subscribe,
			onPageSaved: db.onPageSaved,
			readerFailed: reading.readerFailed,
			pageIndex: (href, thumbnails) => db.pageIndex(href, thumbnails, images.readerResource),
			inspect: sync?.inspect,
			list: async () => db.list(await sync?.connection),
			remove: (href) => exclusive(href, async () => {
				await reading.clear(href);
				await db.remove(href);
			}),
			save: (gallery, signal, report, selection) => exclusive(gallery.href, async () => {
				await reading.pause(gallery.href);
				let current;
				try {
					signal.throwIfAborted();
					let selected = selection && new Set(selection);
					if (selected?.size === 0) return;
					let { progress, resuming } = await db.start(gallery, !!selected);
					report(progress);
					current = progress;
					if (!progress.complete) {
						let task = createTask(db, loader, images, rules, progress, resuming, signal, (value, server, activePage) => {
							current = value;
							report(value, server, activePage);
						});
						current = selected ? await task.saveSelected(selected, batchUrl) : await task.saveAll();
						report(current);
					}
					signal.throwIfAborted();
					if (sync) {
						let result = current;
						await sync.reconcile(result, signal, (server) => report(result, server), { selected });
					}
				} finally {
					reading.resume(gallery.href, current, !!selection);
				}
			})
		};
	}
	async function storedKeys(tx, href) {
		let range = IDBKeyRange.bound([href], [href, []]);
		let [pages, images] = await Promise.all([tx.objectStore("pages").getAllKeys(range), tx.objectStore("images").getAllKeys(range)]);
		return {
			pages: new Set(pages.map(([, key]) => key)),
			images: new Set(images.map(([, key]) => key))
		};
	}
	function newBook({ href, title, cover, pages }) {
		return {
			gallery: {
				href,
				title,
				cover,
				pages
			},
			details: 0,
			batches: 0,
			thumbnails: 0,
			readers: 0,
			images: 0,
			bytes: 0,
			complete: !1,
			cover: !1,
			manual: !1,
			revision: 0
		};
	}
	function restore(book) {
		book.cover ??= !!(book.gallery.cover && book.details);
		book.manual ??= !0;
		book.revision ??= 0;
		return book;
	}
	function progress(book) {
		let { confirmation: _confirmation, changed: _changed, ...value } = restore(book);
		return value;
	}
	function updateDetail(book, entry, batch) {
		let { page } = entry;
		if (page.kind !== "gallery") return;
		let { gallery } = book;
		if (batch === 1 || !book.details) {
			gallery.title = page.title;
			gallery.pages = page.pages || gallery.pages;
			gallery.cover = page.cover ?? gallery.cover;
		}
		if (page.next) batch !== 1 && book.batches || (book.batches = Math.max(batch + 1, Math.ceil(gallery.pages / page.thumbnails.length)));
		else {
			gallery.pages = page.thumbnails.at(-1)?.index ?? gallery.pages;
			book.batches = batch;
		}
	}
	async function commit(tx, book, kind) {
		book.complete = coversBook(book, book, "all");
		if (book.complete) {
			delete book.unfinished;
			delete book.skipped;
		}
		book.changed ??= {
			pages: book.revision,
			images: book.revision
		};
		book.revision++;
		book.changed[kind] = book.revision;
		(book.confirmation?.scope === "all" || book.confirmation?.scope === kind) && delete book.confirmation;
		await tx.objectStore("books").put(book, book.gallery.href);
	}
	function createBookDatabase(rules) {
		let listeners = /* @__PURE__ */ new Set();
		let opening;
		function open() {
			opening ??= (0, vendor.An)("better-eh-books", 1, {
				upgrade(db) {
					db.createObjectStore("books");
					db.createObjectStore("pages").createIndex("byPage", "key");
					db.createObjectStore("images").createIndex("byImage", "key");
				},
				terminated() {
					opening = void 0;
				}
			}).catch((error) => {
				opening = void 0;
				throw error;
			});
			return opening;
		}
		function pageKey(href) {
			let address = rules.address(href);
			if (!address) throw Error("无法识别要缓存的页面。");
			return pageCacheNames(address).name;
		}
		let onPageSaved = (listener) => {
			listeners.add(listener);
			return () => listeners.delete(listener);
		};
		async function pageIndex(href, thumbnails, readerResource) {
			let { pages, images } = await storedKeys((await open()).transaction([
				"books",
				"pages",
				"images"
			]), href);
			let result = {
				readers: [],
				images: []
			};
			for (let thumb of thumbnails) {
				pages.has(pageKey(thumb.href)) && result.readers.push(thumb.index);
				images.has(readerResource(thumb.href).key) && result.images.push(thumb.index);
			}
			return result;
		}
		async function readPage(url) {
			let key = pageKey(url.href);
			return (await open()).getFromIndex("pages", "byPage", key);
		}
		async function readImage(key) {
			let record = await (await open()).getFromIndex("images", "byImage", key);
			return record && new Blob([record.bytes], { type: record.type });
		}
		async function write(run) {
			let tx = (await open()).transaction([
				"books",
				"pages",
				"images"
			], "readwrite");
			try {
				let result = await run(tx);
				await tx.done;
				return result;
			} catch (error) {
				if (!tx.error) try {
					tx.abort();
				} catch {}
				await tx.done.catch(() => void 0);
				throw error;
			}
		}
		async function start(gallery, selected) {
			return write(async (tx) => {
				let saved = await tx.objectStore("books").get(gallery.href);
				let book = saved ? restore(saved) : newBook(gallery);
				let resuming = !selected && book.manual;
				if (!selected) {
					book.manual = !0;
					book.complete || (book.unfinished = !0);
				}
				await tx.objectStore("books").put(book, gallery.href);
				return {
					progress: progress(book),
					resuming
				};
			});
		}
		async function savePage(gallery, entry, replace = !1) {
			let { href } = gallery;
			let key = pageKey(entry.url);
			let batch = rules.address(entry.url)?.batch ?? 1;
			let value = await write(async (tx) => {
				let saved = await tx.objectStore("books").get(href);
				let book = saved ? restore(saved) : newBook(gallery);
				let pages = tx.objectStore("pages");
				let exists = await pages.getKey([href, key]);
				if (exists && !replace) return progress(book);
				if (entry.page.kind === "reader") {
					book.gallery.pages ||= entry.page.total;
					exists || book.readers++;
				} else {
					updateDetail(book, entry, batch);
					exists || book.details++;
				}
				await pages.put({
					...entry,
					key
				}, [href, key]);
				await commit(tx, book, "pages");
				return progress(book);
			});
			if (entry.page.kind === "reader") for (let listener of listeners) listener(href, "readers", entry.page.index);
			return value;
		}
		async function saveImage(href, asset, image, replace = !1) {
			let { key, counter, count } = asset;
			let bytes = await image.arrayBuffer();
			let index = counter === "images" ? rules.address(asset.resource.pageHref ?? "")?.page : void 0;
			let value = await write(async (tx) => {
				let saved = await tx.objectStore("books").get(href);
				if (!saved) return;
				let book = restore(saved);
				let images = tx.objectStore("images");
				let exists = await images.getKey([href, key]);
				if (exists && !replace) return progress(book);
				if (exists) {
					let previous = await images.get([href, key]);
					book.bytes -= previous?.bytes.byteLength ?? 0;
				} else counter === "cover" ? book.cover = !0 : book[counter] += count;
				if (book.skipped) {
					if (counter === "cover") book.skipped.cover = !1;
					else if (counter === "images") book.skipped.pages = book.skipped.pages.filter((page) => page !== index);
					else {
						let saved = new Set(asset.indexes);
						book.skipped.thumbnails = book.skipped.thumbnails.filter((index) => !saved.has(index));
					}
				}
				book.bytes += bytes.byteLength;
				await images.put({
					key,
					bytes,
					type: image.type
				}, [href, key]);
				await commit(tx, book, "images");
				return progress(book);
			});
			if (value && index) for (let listener of listeners) listener(href, "images", index);
			return value;
		}
		async function skip(href, kind, indexes, imageKey) {
			return write(async (tx) => {
				let books = tx.objectStore("books");
				let book = await books.get(href);
				if (!book) throw Error("本机缓存已被删除。");
				if (!imageKey || !await tx.objectStore("images").getKey([href, imageKey])) {
					book.skipped ??= {
						pages: [],
						thumbnails: [],
						cover: !1
					};
					book.skipped[kind] = [.../* @__PURE__ */ new Set([...book.skipped[kind], ...indexes])];
					await books.put(book, href);
				}
				return progress(book);
			});
		}
		async function latest(href) {
			let saved = await (await open()).get("books", href);
			if (!saved) throw Error("本机缓存已被删除。");
			return progress(saved);
		}
		async function inventory(href) {
			let range = IDBKeyRange.bound([href], [href, []]);
			let tx = (await open()).transaction(["pages", "images"]);
			let [pages, keys] = await Promise.all([tx.objectStore("pages").getAll(range), tx.objectStore("images").getAllKeys(range)]);
			return {
				pages,
				images: new Set(keys.map(([, key]) => key))
			};
		}
		async function confirm(value, connection, scope, server) {
			let { href } = value.gallery;
			await write(async (tx) => {
				let books = tx.objectStore("books");
				let book = await books.get(href);
				if (!book) return;
				if (((scope === "all" ? book.revision : book.changed?.[scope] ?? book.revision) ?? 0) > value.revision || (book.revision ?? 0) < value.revision) return;
				book.confirmation = {
					connection,
					scope,
					server
				};
				await books.put(book, href);
			});
		}
		async function finish(href, thumbnails, thumbnailKeys, readerResource) {
			return write(async (tx) => {
				let book = await tx.objectStore("books").get(href);
				if (!book) throw Error("本机缓存已被删除。");
				let { pages, images } = await storedKeys(tx, href);
				let skipped = {
					pages: [],
					thumbnails: [],
					cover: !(!book.gallery.cover || book.cover)
				};
				for (let thumb of thumbnails) {
					pages.has(pageKey(thumb.href)) && images.has(readerResource(thumb.href).key) || skipped.pages.push(thumb.index);
					let key = thumbnailKeys.get(thumb.index);
					key && images.has(key) || skipped.thumbnails.push(thumb.index);
				}
				book.thumbnails = thumbnails.length - skipped.thumbnails.length;
				delete book.unfinished;
				book.skipped = skipped;
				if (!skipped.pages.length && !skipped.thumbnails.length && !skipped.cover && !coversBook(book, book, "all")) throw Error("本机缓存清单不完整，请重试。");
				await commit(tx, book, "images");
				return progress(book);
			});
		}
		async function list(connection) {
			return (await (await open()).getAll("books")).map((book) => ({
				...progress(book),
				lastCheck: connection && book.confirmation?.connection === connection ? book.confirmation.server : void 0
			}));
		}
		async function remove(href) {
			let range = IDBKeyRange.bound([href], [href, []]);
			await write(async (tx) => {
				await tx.objectStore("images").delete(range);
				await tx.objectStore("pages").delete(range);
				await tx.objectStore("books").delete(href);
			});
		}
		return {
			list,
			onPageSaved,
			pageIndex,
			skip,
			finish,
			hasImage: async (href, key) => !!await (await open()).getKey("images", [href, key]),
			getImage: async (href, key) => (await open()).get("images", [href, key]),
			getPage: async (href, url) => (await open()).get("pages", [href, pageKey(url)]),
			readPage,
			readImage,
			start,
			latest,
			savePage,
			saveImage,
			inventory,
			confirm,
			remove
		};
	}
	function createReadingCache(db, images, rules, sync) {
		let books = /* @__PURE__ */ new Map();
		let listeners = /* @__PURE__ */ new Set();
		function getBook(id, href) {
			let book = books.get(id);
			book && book.href === href || (book = {
				href,
				writes: Promise.resolve(),
				changes: /* @__PURE__ */ new Map(),
				assets: /* @__PURE__ */ new Map(),
				paused: !1
			});
			books.delete(id);
			books.set(id, book);
			if (books.size > 12) {
				for (let [key, value] of books) if (!value.paused && !value.request && !value.timer && key !== id) {
					books.delete(key);
					break;
				}
			}
			return book;
		}
		function subscribe(listener) {
			listeners.add(listener);
			return () => listeners.delete(listener);
		}
		function notify(book, error) {
			let { progress, server } = book;
			if (progress && !book.paused) for (let listener of listeners) listener(progress, server, error);
		}
		function schedule(book) {
			if (!sync || book.paused || book.request || book.timer || !book.changes.size) return;
			book.timer = window.setTimeout(() => {
				book.timer = void 0;
				verify(book);
			}, 450);
		}
		async function verify(book) {
			let { progress, changes } = book;
			if (!sync || !progress || book.paused) return;
			let request = new AbortController();
			book.request = request;
			book.changes = /* @__PURE__ */ new Map();
			try {
				await sync.reconcile(progress, request.signal, (server) => {
					if (!request.signal.aborted) {
						book.server = server.phase === "checking" && book.server?.checkedAt ? {
							...book.server,
							phase: "checking"
						} : server;
						notify(book);
					}
				}, { changes: changes.values() });
			} catch (error) {
				if (!request.signal.aborted) {
					sync.forget(book.href);
					book.server &&= {
						...book.server,
						phase: "failed"
					};
					notify(book, error instanceof Error ? error.message : "服务器缓存校验失败。");
				}
			} finally {
				book.request = void 0;
				schedule(book);
			}
		}
		function record(book, progress, resource) {
			let previous = book.progress;
			let same = previous?.revision === progress.revision;
			if (same && book.server?.phase !== "failed") return;
			book.progress = progress;
			let page = "page" in resource;
			let enabled = page ? sync?.scope !== "images" : sync?.scope !== "pages";
			enabled && book.server?.phase === "verified" && (book.server = void 0);
			notify(book);
			if (!sync) return;
			let gap = previous && !same && previous.revision + 1 !== progress.revision;
			let restoredImages = !previous && sync.scope === "images" && progress.bytes > 0;
			if (gap || restoredImages) sync.forget(book.href);
			else if (!enabled) return;
			book.changes.set(page ? resource.url : resource.key, resource);
			schedule(book);
		}
		function enqueue(book, write) {
			book.writes = book.writes.then(write).catch((error) => {
				notify(book, error instanceof DOMException && error.name === "QuotaExceededError" ? "本机空间不足，请清理缓存后重试。" : "本机缓存写入失败。");
			});
		}
		function observe(entry, adapter, refresh = !1) {
			let snapshot = pageSnapshot(entry);
			if (!snapshot) return;
			let { page, url } = snapshot;
			let id = rules.address(url)?.galleryId;
			if (!id) return;
			let source = page.kind === "gallery" ? page.href : page.gallery ?? books.get(id)?.href;
			let href = source && (adapter.canonicalGalleryUrl?.(new URL(source)) ?? source);
			if (!href || !validBookPage(snapshot, href, rules)) return;
			let gallery = page.kind === "gallery" ? {
				href,
				title: page.title,
				pages: page.pages,
				cover: page.cover
			} : {
				href,
				title: page.title,
				pages: page.total
			};
			let current = getBook(id, href);
			enqueue(current, async () => {
				let progress = await db.savePage(gallery, snapshot, refresh);
				refresh && current.assets.delete(url);
				record(current, progress, snapshot);
			});
		}
		function track(book, url, result, replace) {
			enqueue(book, async () => {
				if (!replace && book.progress && await db.hasImage(book.href, result.key) && book.server?.phase !== "failed") return;
				let assets = book.assets.get(url);
				if (!assets) {
					let entry = await db.getPage(book.href, url);
					if (!entry) return;
					assets = await bookAssets(entry, images);
					entry.page.kind === "gallery" && book.assets.set(url, assets);
				}
				let asset = assets.get(result.key);
				if (asset) {
					let progress = await db.saveImage(book.href, asset, result.image, replace);
					progress && record(book, progress, asset);
				}
			});
		}
		async function display(url, result, signal, replace = !1) {
			let id = url && rules.address(url)?.galleryId;
			let book = id && books.get(id);
			let loaded = await result;
			if (!book || !loaded || !url) return loaded;
			return {
				...loaded,
				cache() {
					loaded.cache?.();
					!signal.aborted && books.get(id) === book && track(book, url, loaded, replace);
				}
			};
		}
		let loadReaderImage = (frame, signal, onOrigin) => display(frame.href, images.loadReaderImage(frame, signal, onOrigin), signal, frame.recovering);
		let loadGalleryImage = (url, signal, page, cover) => display(page ?? cover, images.loadGalleryImage(url, signal, page), signal);
		function readerFailed(href) {
			let address = rules.address(href);
			let book = address && books.get(address.galleryId);
			let index = address?.page;
			if (!book || !index) return;
			enqueue(book, async () => {
				if (book.progress && !book.paused) {
					book.progress = await db.skip(book.href, "pages", [index], images.readerResource(href).key);
					notify(book);
				}
			});
		}
		async function pause(href) {
			let book = getBook(rules.address(href)?.galleryId ?? "", href);
			book.paused = !0;
			window.clearTimeout(book.timer);
			book.timer = void 0;
			book.request?.abort();
			await book.writes;
		}
		function resume(href, progress, selected = !1) {
			let book = books.get(rules.address(href)?.galleryId ?? "");
			if (book) {
				book.paused = !1;
				if (progress && (!book.progress || book.progress.revision <= progress.revision)) {
					book.server = void 0;
					book.progress = progress;
					if (!selected && (progress.complete || progress.skipped && !progress.unfinished)) {
						book.changes.clear();
						return;
					}
				}
				sync?.forget(href);
				schedule(book);
			}
		}
		async function clear(href) {
			let id = rules.address(href)?.galleryId ?? "";
			let pending = pause(href);
			books.delete(id);
			sync?.forget(href);
			await pending;
		}
		return {
			observe,
			loadReaderImage,
			loadGalleryImage,
			readerFailed,
			subscribe,
			pause,
			resume,
			clear
		};
	}
	var imageCacheContentType = "application/vnd.better-eh.image-cache";
	var imageTypes = {
		jpg: "image/jpeg",
		png: "image/png",
		gif: "image/gif",
		webp: "image/webp",
		avif: "image/avif"
	};
	function cachedImageType(extension) {
		return Object.hasOwn(imageTypes, extension) ? imageTypes[extension] : void 0;
	}
	function cachedImageExtension(bytes) {
		let starts = (signature) => signature.every((byte, index) => bytes[index] === byte);
		if (starts([
			255,
			216,
			255
		])) return "jpg";
		if (starts([
			137,
			80,
			78,
			71,
			13,
			10,
			26,
			10
		])) return "png";
		let header = String.fromCharCode(...bytes.subarray(0, 16));
		if (/^GIF8[79]a/.test(header)) return "gif";
		if (header.startsWith("RIFF") && header.slice(8, 12) === "WEBP") return "webp";
		if (header.slice(4, 8) === "ftyp" && /^(avif|avis)$/.test(header.slice(8, 12))) return "avif";
	}
	var pageCacheContentType = "application/vnd.better-eh.page-cache";
	function decodeCachedPage(bytes) {
		if (!bytes.length || bytes.length > 1048576) return;
		try {
			let entry = JSON.parse(new TextDecoder().decode(bytes));
			let page = entry?.page;
			if (typeof entry?.url != "string" || typeof page?.title != "string") return;
			if (page.kind === "gallery" && typeof page.href == "string" && Number.isSafeInteger(page.pages) && Array.isArray(page.tags) && Array.isArray(page.thumbnails) && (page.favorite === void 0 || page.favorite && typeof page.favorite.saved == "boolean" && (page.favorite.href === void 0 || typeof page.favorite.href == "string")) || page.kind === "reader" && typeof page.image == "string" && Number.isSafeInteger(page.index) && Number.isSafeInteger(page.total) && (page.frames === void 0 || Array.isArray(page.frames))) return entry;
		} catch {
			return;
		}
	}
	async function encodeCacheFiles(entry, rules) {
		let { url, page } = entry;
		let encode = (value) => new TextEncoder().encode(JSON.stringify(value));
		if (page.kind === "reader") return { snapshot: encode({
			url,
			page
		}) };
		let thumbnails = await Promise.all(page.thumbnails.map(async (thumbnail) => {
			let source = thumbnail?.image;
			let imageKey;
			typeof source == "string" && /^https?:\/\//i.test(source) && (imageKey = await rules.imageKey(source).catch(() => void 0));
			return {
				...thumbnail,
				imageKey
			};
		}));
		return {
			snapshot: encode({
				url,
				page: {
					...page,
					thumbnails
				}
			}),
			manifest: encode({
				url,
				thumbnails
			})
		};
	}
	var suite = new vendor.Dn({
		kem: new vendor.En(),
		kdf: new vendor.On(),
		aead: new vendor.kn()
	});
	var encoder = new TextEncoder();
	var decoder = new TextDecoder("utf-8", { fatal: !0 });
	var keySize = 16;
	var mediaType = "application/vnd.better-eh.sync+json";
	var header = new Uint8Array([
		1,
		0,
		suite.kem.id,
		0,
		suite.kdf.id,
		0,
		suite.aead.id
	]);
	var requestInfo = joinBytes(encoder.encode(mediaType + " request\0"), header);
	var responseInfo = encoder.encode(mediaType + " response");
	var syncContentType = "application/octet-stream";
	function joinBytes(...parts) {
		let bytes = new Uint8Array(parts.reduce((length, part) => length + part.length, 0));
		let offset = 0;
		for (let part of parts) {
			bytes.set(part, offset);
			offset += part.length;
		}
		return bytes;
	}
	function encodePayload(data, bytes) {
		let json = encoder.encode(JSON.stringify(data));
		return bytes ? joinBytes(json, /* @__PURE__ */ new Uint8Array(1), bytes) : json;
	}
	function decodePayload(plaintext) {
		let payload = new Uint8Array(plaintext);
		let boundary = payload.indexOf(0);
		let json = boundary === -1 ? payload : payload.subarray(0, boundary);
		return {
			data: JSON.parse(decoder.decode(json)),
			bytes: boundary === -1 ? void 0 : payload.subarray(boundary + 1)
		};
	}
	function parsePairingCode(code) {
		let match = /^better-eh-v1\.([\w-]{43})\.([\w-]{43})$/.exec(code);
		if (!match?.[1] || !match[2]) throw Error("同步配对码格式不正确。");
		return {
			publicKey: Uint8Array.from(atob(match[1].replaceAll("-", "+").replaceAll("_", "/")), (byte) => byte.charCodeAt(0)),
			accessKey: match[2]
		};
	}
	async function responseParameters(context, enc, nonce) {
		let secret = await context.export(responseInfo, keySize);
		let input = await crypto.subtle.importKey("raw", secret, "HKDF", !1, ["deriveBits", "deriveKey"]);
		let parameters = {
			name: "HKDF",
			hash: "SHA-256",
			salt: joinBytes(enc, nonce)
		};
		let [key, iv] = await Promise.all([crypto.subtle.deriveKey({
			...parameters,
			info: encoder.encode("key")
		}, input, {
			name: "AES-GCM",
			length: 128
		}, !1, ["encrypt", "decrypt"]), crypto.subtle.deriveBits({
			...parameters,
			info: encoder.encode("nonce")
		}, input, 96)]);
		return {
			key,
			algorithm: {
				name: "AES-GCM",
				iv
			}
		};
	}
	async function createSyncRequest(pairingCode, payload, bytes) {
		let { publicKey, accessKey } = parsePairingCode(pairingCode);
		let recipientPublicKey = await suite.kem.deserializePublicKey(publicKey);
		let context = await suite.createSenderContext({
			recipientPublicKey,
			info: requestInfo
		});
		let enc = new Uint8Array(context.enc);
		let ciphertext = await context.seal(encodePayload({
			accessKey,
			payload
		}, bytes));
		async function openResponseWithBytes(response) {
			if (response.length < 32) throw Error("同步响应密文不完整。");
			let nonce = response.subarray(0, keySize);
			let { key, algorithm } = await responseParameters(context, enc, nonce);
			return decodePayload(await crypto.subtle.decrypt(algorithm, key, new Uint8Array(response.subarray(keySize))));
		}
		return {
			body: joinBytes(header, enc, new Uint8Array(ciphertext)),
			async openResponse(response) {
				return (await openResponseWithBytes(response)).data;
			},
			openResponseWithBytes
		};
	}
	function createCacheTransport(url, pairingCode, contentType, rememberMissing = !0) {
		let available = !0;
		return async (payload, timeoutMs, signal, bytes) => {
			if (!available) return;
			signal?.throwIfAborted();
			let request = await createSyncRequest(pairingCode, payload, bytes);
			let controller = new AbortController();
			let abort = () => controller.abort();
			let timeout = setTimeout(abort, timeoutMs);
			signal?.addEventListener("abort", abort, { once: !0 });
			try {
				signal?.throwIfAborted();
				let response = await fetch(url, {
					method: "POST",
					credentials: "omit",
					redirect: "error",
					headers: { "Content-Type": contentType },
					body: request.body,
					signal: controller.signal
				});
				rememberMissing && response.status === 404 && (available = !1);
				if (response.ok) return await request.openResponseWithBytes(new Uint8Array(await response.arrayBuffer()));
			} finally {
				signal?.removeEventListener("abort", abort);
				clearTimeout(timeout);
			}
		};
	}
	function validIndexes(value) {
		return Array.isArray(value) && value.every((index, i) => Number.isSafeInteger(index) && index > 0 && (!i || index > value[i - 1]));
	}
	function validInventory(value) {
		return !!(value && typeof value == "object" && "pages" in value && typeof value.pages == "number" && Number.isSafeInteger(value.pages) && value.pages >= 0 && "batches" in value && typeof value.batches == "number" && Number.isSafeInteger(value.batches) && value.batches >= 0 && "cover" in value && typeof value.cover == "boolean" && "hasCover" in value && typeof value.hasCover == "boolean" && "details" in value && validIndexes(value.details) && "thumbnails" in value && validIndexes(value.thumbnails) && "readers" in value && validIndexes(value.readers) && "images" in value && validIndexes(value.images));
	}
	function serverProgress(value, progress, scope) {
		if (!validInventory(value)) throw Error("服务器返回的画廊资源清单无效。");
		let inventory = {
			pages: value.pages || progress.gallery.pages,
			batches: value.batches || progress.batches,
			hasCover: value.hasCover || !!progress.gallery.cover
		};
		let target = bookTargets(inventory, scope);
		let within = (indexes, total) => total === void 0 ? [] : indexes.filter((index) => !total || index <= total);
		let readers = within(value.readers, target.readers);
		let images = within(value.images, target.images);
		let server = {
			details: within(value.details, target.details).length,
			readers: readers.length,
			thumbnails: within(value.thumbnails, target.thumbnails).length,
			images: images.length,
			pageIndex: {
				readers,
				images
			},
			cover: scope !== "pages" && value.cover,
			inventory,
			phase: "partial",
			checkedAt: Date.now()
		};
		coversBook(progress, server, scope) && (server.phase = "verified");
		return server;
	}
	function checkStatus(data) {
		if (!data || typeof data != "object" || !("status" in data)) throw Error("未收到服务器确认，请检查连接和同步服务版本。");
		if (data.status === 413) throw Error("文件超出服务器缓存容量或单文件限制。");
		if (data.status !== 200) throw Error(`服务器未接受缓存请求（${data.status}）。`);
		return data;
	}
	function markSaved(server, item) {
		item.counter === "cover" ? server.cover = !0 : server[item.counter] += item.count;
	}
	function imageData(record) {
		if (!record?.bytes.byteLength) throw Error("本机图片缺失，请重新缓存这本画廊。");
		return new Uint8Array(record.bytes);
	}
	async function pageItem(entry, rules) {
		let address = rules.address(entry.url);
		if (!address) throw Error("本机缓存的页面地址无效。");
		let { snapshot, manifest } = await encodeCacheFiles(entry, rules);
		return {
			key: pageCacheNames(address).name,
			counter: entry.page.kind === "reader" ? "readers" : "details",
			count: 1,
			check: {
				resource: {
					kind: "page",
					pageHref: entry.url
				},
				digest: await cacheDigest(snapshot),
				manifest: manifest && pageCacheNames(address).thumbnails ? await cacheDigest(manifest) : void 0
			}
		};
	}
	async function inventory(db, loaders, href, scope, signal, selected) {
		let { pages, images } = await db.inventory(href);
		let resources = [];
		for (let entry of pages) {
			signal.throwIfAborted();
			let { page } = entry;
			if (selected && !(page.kind === "reader" ? selected.has(page.index) : page.thumbnails.some((thumb) => selected.has(thumb.index)))) continue;
			scope !== "images" && resources.push(entry);
			if (scope !== "pages") for (let asset of (await bookAssets(entry, loaders, selected)).values()) images.delete(asset.key) && resources.push(asset);
		}
		return resources;
	}
	async function bookItems(db, rules, href, resources, scope, signal) {
		let items = /* @__PURE__ */ new Map();
		for (let resource of resources) {
			signal.throwIfAborted();
			if ("page" in resource ? scope === "images" : scope === "pages") continue;
			if ("page" in resource) {
				let item = await pageItem(resource, rules);
				items.set(item.key, item);
			} else {
				let { counter, count, key } = resource;
				let bytes = imageData(await db.getImage(href, key));
				let check = {
					resource: resource.resource,
					digest: await cacheDigest(bytes)
				};
				items.set(key, {
					key,
					counter,
					count,
					check,
					imageKey: key,
					galleryHref: counter === "cover" ? href : void 0,
					indexes: resource.indexes
				});
			}
		}
		return [...items.values()];
	}
	function counts(items, phase) {
		let server = {
			details: 0,
			thumbnails: 0,
			readers: 0,
			images: 0,
			cover: !1,
			phase
		};
		for (let item of items) markSaved(server, item);
		return server;
	}
	function createBookSync({ endpoint, pairingCode, features }, db, loaders, rules) {
		let scope = features.pageCache && features.imageCache ? "all" : features.pageCache ? "pages" : "images";
		let connection = cacheDigest(new TextEncoder().encode(JSON.stringify([
			endpoint,
			pairingCode,
			scope
		])));
		let confirmed = /* @__PURE__ */ new Map();
		let check = createCacheTransport(new URL("book-cache", endpoint), pairingCode, pageCacheContentType, !1);
		let putPage = createCacheTransport(new URL("page-cache", endpoint), pairingCode, pageCacheContentType, !1);
		let putImage = createCacheTransport(new URL("image-cache", endpoint), pairingCode, imageCacheContentType, !1);
		async function upload(href, { check, imageKey }, signal) {
			let { resource } = check;
			if (resource.kind === "page") {
				let entry = await db.getPage(href, resource.pageHref);
				if (!entry) throw Error("本机页面缺失。");
				let bytes = new TextEncoder().encode(JSON.stringify({
					url: entry.url,
					page: entry.page
				}));
				checkStatus((await putPage({
					action: "put",
					pageHref: entry.url
				}, 15e3, signal, bytes))?.data);
				return;
			}
			let bytes = imageData(imageKey ? await db.getImage(href, imageKey) : void 0);
			let target = {
				...resource,
				imageKey: resource.imageKey ?? check.digest
			};
			checkStatus((await putImage({
				action: "put",
				resource: target,
				replace: !0
			}, 3e4, signal, bytes))?.data);
		}
		async function query(progress, signal) {
			let payload = {
				action: "inventory",
				galleryHref: progress.gallery.href,
				scope
			};
			let data = (await check(payload, 3e4, signal))?.data;
			if (data && typeof data == "object" && "status" in data && data.status === 400) return;
			let result = checkStatus(data);
			return serverProgress("inventory" in result ? result.inventory : void 0, progress, scope);
		}
		async function inspect(progress, signal) {
			let server = await query(progress, signal);
			signal.throwIfAborted();
			server && await db.confirm(progress, await connection, scope, server);
			return server;
		}
		async function checkBatch(batch, signal) {
			let items = batch.map(({ check, galleryHref, indexes }) => ({
				...check,
				resource: {
					...check.resource,
					galleryHref,
					indexes
				}
			}));
			let data = (await check({
				action: "check",
				items
			}, 3e4, signal))?.data;
			if (data && typeof data == "object" && "status" in data && data.status === 400 && batch.some((item) => item.galleryHref || item.indexes)) return checkStatus((await check({
				action: "check",
				items: batch.map((item) => item.check)
			}, 3e4, signal))?.data);
			return checkStatus(data);
		}
		async function checkItems(items, signal) {
			let missing = [];
			let revision;
			for (let start = 0; start < items.length; start += 64) {
				signal.throwIfAborted();
				let batch = items.slice(start, start + 64);
				let data = await checkBatch(batch, signal);
				if (!("revision" in data) || typeof data.revision != "string" || !data.revision || !("missing" in data) || !Array.isArray(data.missing)) throw Error("服务器未返回有效的校验结果。");
				if (revision && revision !== data.revision) return;
				revision = data.revision;
				for (let index of data.missing) {
					if (typeof index != "number" || !Number.isInteger(index) || !batch[index]) throw Error("服务器返回的缺失项无效。");
					missing.push(batch[index]);
				}
			}
			return new Set(missing);
		}
		async function inspectAndUpdate(items, saved, signal) {
			let result = await checkItems(items, signal) ?? await checkItems(items, signal);
			if (!result) throw Error("校验时服务器缓存发生变化，请重新校验。");
			for (let item of items) result.has(item) ? saved.delete(item.key) : saved.set(item.key, item);
			return result;
		}
		async function failedProgress(progress, remaining, saved, signal) {
			let failed = /* @__PURE__ */ new Set();
			for (let item of remaining) {
				let href = item.check.resource.pageHref;
				let page = href && rules.address(href)?.page;
				page && failed.add(page);
				for (let index of item.indexes ?? []) failed.add(index);
			}
			let current = await query(progress, signal).catch(() => void 0);
			signal.throwIfAborted();
			let server = current ?? counts(saved.values(), "failed");
			server.phase = "failed";
			server.failedPages = [...failed];
			return server;
		}
		async function reconcile(progress, signal, report, { changes, selected } = {}) {
			let { href } = progress.gallery;
			let previous = changes && !coversBook(progress, progress, scope) ? confirmed.get(href) : void 0;
			let saved = new Map(previous);
			report(counts(saved.values(), "checking"));
			let items = await bookItems(db, rules, href, previous && changes ? changes : await inventory(db, loaders, href, scope, signal, selected), scope, signal);
			let missing = await inspectAndUpdate(items, saved, signal);
			if (missing.size) {
				let uploading = counts(saved.values(), "uploading");
				let sent = 0;
				let failure;
				report({
					...uploading,
					upload: {
						sent,
						total: missing.size
					}
				});
				for (let item of missing) {
					signal.throwIfAborted();
					try {
						await upload(href, item, signal);
					} catch (error) {
						signal.throwIfAborted();
						if (changes) throw error;
						failure ??= error instanceof Error ? error.message : "文件补传失败。";
						continue;
					}
					signal.throwIfAborted();
					sent++;
					report({
						...uploading,
						upload: {
							sent,
							total: missing.size
						}
					});
				}
				report(counts(saved.values(), "verifying"));
				let remaining = await inspectAndUpdate(items, saved, signal);
				if (remaining.size) {
					report(await failedProgress(progress, remaining, saved, signal));
					throw Error(`服务器仍缺 ${remaining.size} 个文件。${failure ?? "请检查缓存容量后重试。"}`);
				}
			}
			signal.throwIfAborted();
			await finish(progress, saved, report, signal, !!selected);
		}
		async function finish(progress, saved, report, signal, selected) {
			let remote = selected ? await query(progress, signal) : void 0;
			if (selected && !remote) {
				let resources = await inventory(db, loaders, progress.gallery.href, scope, signal);
				await inspectAndUpdate(await bookItems(db, rules, progress.gallery.href, resources, scope, signal), saved, signal);
			}
			let local = counts(saved.values(), "partial");
			if (coversBook(progress, local, scope)) local.phase = "verified";
			else if (!selected && progress.complete) throw Error("本机缓存清单不完整，请重新缓存。");
			local.checkedAt = Date.now();
			let server = (selected ? remote : await query(progress, signal)) ?? local;
			signal.throwIfAborted();
			if (!selected && progress.complete && server.phase !== "verified") {
				report(server);
				throw Error("服务器清单仍有缺失，请重新校验。");
			}
			await db.confirm(progress, await connection, scope, server);
			signal.throwIfAborted();
			confirmed.delete(progress.gallery.href);
			if (!selected && local.phase === "partial") {
				confirmed.set(progress.gallery.href, saved);
				let oldest = confirmed.keys().next();
				confirmed.size > 12 && !oldest.done && confirmed.delete(oldest.value);
			}
			report(server);
		}
		return {
			scope,
			connection,
			inspect,
			reconcile,
			forget: (href) => confirmed.delete(href)
		};
	}
	async function post(endpoint, body) {
		let abort = new AbortController();
		let timeout = setTimeout(() => abort.abort(), 1e4);
		try {
			let response = await fetch(endpoint, {
				method: "POST",
				credentials: "omit",
				redirect: "error",
				headers: { "Content-Type": syncContentType },
				signal: abort.signal,
				body
			});
			if (!response.ok) throw Error(response.status === 401 ? "同步配对失败，请检查配对码和服务地址。" : `同步服务返回错误（${response.status}）。`);
			return await response.arrayBuffer();
		} finally {
			clearTimeout(timeout);
		}
	}
	function createSyncTransport(endpoint, pairingCode, site, scope) {
		return async (cursor, changes) => {
			let payload = {
				site,
				cursor,
				changes,
				scope
			};
			let result;
			for (let attempt = 0; attempt < 2; attempt++) {
				let request = await createSyncRequest(pairingCode, payload);
				try {
					result = await request.openResponse(new Uint8Array(await post(endpoint, request.body)));
					break;
				} catch (error) {
					let networkFailure = error instanceof Error && ["TypeError", "AbortError"].includes(error.name);
					if (attempt !== 0 || !networkFailure) throw error;
				}
			}
			let envelope = result;
			let data = envelope?.data;
			if (envelope?.status === 400 || envelope?.status === 409) throw Error(`同步服务拒绝了请求（${envelope.status}）。`);
			if (envelope?.status !== 200 || !data || !Number.isSafeInteger(data.cursor) || typeof data.hasMore != "boolean" || !Array.isArray(data.records) || !Array.isArray(data.outcomes)) throw Error("同步服务返回了无法识别的数据。");
			return data;
		};
	}
	var requestLimit = 100;
	function retryKey(change) {
		if (change.type === "put-later") return "later:" + change.entry.gallery.href;
		if (change.type === "delete-later") return "later:" + change.href;
		if (change.type === "delete-history" || change.type === "delete-progress") return change.type + ":" + change.href;
	}
	function createSyncClient(endpoint, pairingCode, site, scope, browser) {
		let requestSync = createSyncTransport(endpoint, pairingCode, site, scope);
		let { userAgent, maxTouchPoints } = browser.navigator;
		let sourceDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent) || /Macintosh/i.test(userAgent) && maxTouchPoints > 1 ? "mobile" : "desktop";
		let records = {
			search: /* @__PURE__ */ new Map(),
			history: /* @__PURE__ */ new Map(),
			progress: /* @__PURE__ */ new Map(),
			later: /* @__PURE__ */ new Map()
		};
		let listeners = /* @__PURE__ */ new Set();
		let cursor = 0;
		let queue = Promise.resolve();
		let pendingRead;
		let unconfirmed = /* @__PURE__ */ new Map();
		function applyRecords(updates) {
			for (let record of updates.filter(({ collection }) => enabled[collection])) {
				let collection = records[record.collection];
				record.entry ? collection.set(record.key, record) : record.collection === "search" && !record.key ? collection.clear() : collection.delete(record.key);
			}
			listeners.forEach((listen) => listen(updates));
		}
		async function finishRead(response, keepReceived = !1) {
			let updates = [...response.records];
			try {
				for (; response.hasMore;) {
					response = await requestSync(response.cursor, []);
					updates.push(...response.records);
				}
			} catch (error) {
				if (keepReceived) {
					cursor = response.cursor;
					applyRecords(updates);
				}
				throw error;
			}
			cursor = response.cursor;
			applyRecords(updates);
		}
		function enqueue(task) {
			let result = queue.then(task);
			queue = result.then(() => void 0, () => void 0);
			return result;
		}
		function prepare(mutation) {
			let key = retryKey(mutation);
			let previous = key && unconfirmed.get(key);
			return previous && previous.type === mutation.type ? previous : {
				...mutation,
				id: crypto.randomUUID(),
				baseRevision: cursor
			};
		}
		async function sendBatch(changes) {
			let response = await requestSync(cursor, changes).catch(() => void 0);
			let receipts = new Map(response?.outcomes.map(({ id, status }) => [id, status]));
			let results = changes.map((change) => {
				let status = receipts.get(change.id) ?? "unknown";
				let key = retryKey(change);
				if (key) {
					unconfirmed.delete(key);
					status === "unknown" && unconfirmed.set(key, change);
				}
				return status;
			});
			let oldest = unconfirmed.keys();
			for (; unconfirmed.size > 512;) {
				let key = oldest.next();
				if (key.done) break;
				unconfirmed.delete(key.value);
			}
			return {
				response,
				results
			};
		}
		function write(mutations) {
			return enqueue(async () => {
				let results = mutations.map(() => "unsent");
				let refreshFailed = !1;
				for (let offset = 0; offset < mutations.length; offset += requestLimit) {
					let batch = mutations.slice(offset, offset + requestLimit).map(prepare);
					let { response, results: received } = await sendBatch(batch);
					results.splice(offset, batch.length, ...received);
					if (!response || !await finishRead(response, !0).then(() => !0, () => !1)) {
						refreshFailed = !0;
						break;
					}
				}
				return {
					results,
					refreshFailed
				};
			});
		}
		async function run(mutations = []) {
			if (mutations.length) {
				let { results, refreshFailed } = await write(mutations);
				if (results.includes("conflict")) throw Error("记录已在其他设备修改，请重新操作。");
				if (refreshFailed || results.some((status) => status !== "applied")) throw Error("同步未完成，请重试。");
				return;
			}
			pendingRead ??= enqueue(async () => finishRead(await requestSync(cursor, []))).finally(() => {
				pendingRead = void 0;
			});
			return pendingRead;
		}
		let enabled = {
			search: scope.searchHistory,
			history: scope.readingHistory,
			progress: scope.readingProgress,
			later: scope.readLater
		};
		return {
			records,
			sourceDevice,
			run,
			write,
			subscribe(onChange) {
				listeners.add(onChange);
				return () => listeners.delete(onChange);
			},
			async checkConnection() {
				await createSyncTransport(endpoint, pairingCode, site, {
					searchHistory: !1,
					readingHistory: !1,
					readingProgress: !1,
					readLater: !1
				})(0, []);
			}
		};
	}
	var limit = 64;
	var byteLimit = 50331648;
	var concurrency = 3;
	function createCacheWrites() {
		let pending = /* @__PURE__ */ new Map();
		let active = /* @__PURE__ */ new Set();
		let bytes = 0;
		function drain() {
			for (let [key, task] of pending) {
				if (active.size >= concurrency) break;
				if (active.has(key)) continue;
				pending.delete(key);
				active.add(key);
				Promise.resolve().then(task.write).catch(() => void 0).finally(() => {
					active.delete(key);
					bytes -= task.bytes;
					drain();
				});
			}
		}
		return (key, size, write) => {
			let previous = pending.get(key);
			if (previous) {
				bytes -= previous.bytes;
				pending.delete(key);
			}
			if (pending.size >= limit || bytes + size > byteLimit) return;
			bytes += size;
			pending.set(key, {
				bytes: size,
				write
			});
			drain();
		};
	}
	var capacity$1 = 33554432;
	function createLocalImageCache() {
		let images = /* @__PURE__ */ new Map();
		let bytes = 0;
		return {
			read: (key) => images.get(key),
			write(key, image) {
				let previous = images.get(key);
				if (previous === image || image.size > capacity$1) return;
				bytes -= previous?.size ?? 0;
				images.delete(key);
				images.set(key, image);
				bytes += image.size;
				for (let [old, blob] of images) {
					if (bytes <= capacity$1) break;
					images.delete(old);
					bytes -= blob.size;
				}
			}
		};
	}
	async function downloadImage(load, source, signal) {
		signal.throwIfAborted();
		let result = await load(source, signal);
		if (!result || result.image.size > 33554432 || signal.aborted) return;
		let extension = cachedImageExtension(new Uint8Array(await result.image.slice(0, 16).arrayBuffer()));
		return extension ? {
			...result,
			image: new Blob([result.image], { type: cachedImageType(extension) })
		} : void 0;
	}
	function shareGalleryImageLoads(load) {
		let pending = /* @__PURE__ */ new Map();
		return async (url, signal, galleryPageHref) => {
			signal.throwIfAborted();
			let key = JSON.stringify([url, galleryPageHref]);
			let entry = pending.get(key);
			if (!entry) {
				let controller = new AbortController();
				entry = {
					readers: 0,
					controller,
					result: load(url, controller.signal, galleryPageHref).finally(() => {
						pending.get(key)?.controller === controller && pending.delete(key);
					})
				};
				pending.set(key, entry);
			}
			let request = entry;
			request.readers++;
			let detach = () => {
				if (--request.readers === 0 && pending.get(key) === request) {
					pending.delete(key);
					request.controller.abort();
				}
			};
			signal.addEventListener("abort", detach, { once: !0 });
			try {
				let result = await request.result;
				return signal.aborted ? void 0 : result;
			} finally {
				signal.removeEventListener("abort", detach);
				signal.aborted || detach();
			}
		};
	}
	function createImageCacheLoaders(loadOrigin, site, rules, books, sync) {
		let local = createLocalImageCache();
		let queue = createCacheWrites();
		async function read(key, signal, resource) {
			signal.throwIfAborted();
			let found = local.read(key);
			if (found) return found;
			let saved = await books.readImage(key).catch(() => void 0);
			signal.throwIfAborted();
			let remote = saved ?? (sync && resource ? await sync.read(resource, signal) : void 0);
			signal.throwIfAborted();
			let current = local.read(key);
			!current && remote && local.write(key, remote);
			return current ?? remote;
		}
		function backfill(key, image, url, resource, replace) {
			local.write(key, image);
			sync && resource && queue(key, image.size, () => sync.write(resource, image, url, replace));
		}
		async function download(source, key, signal, resource) {
			let result = await downloadImage(loadOrigin, source, signal);
			if (!result) return;
			let saved = !1;
			return {
				key,
				image: result.image,
				cache() {
					if (!saved && !signal.aborted) {
						saved = !0;
						backfill(key, result.image, result.url, resource, source.recovering);
					}
				}
			};
		}
		function readerResource(href) {
			let address = rules.address(href);
			let resource = address?.page && address.site === site ? {
				kind: "reader",
				site,
				pageHref: href
			} : void 0;
			return {
				key: address?.page ? [
					address.site,
					address.galleryId,
					address.page
				].join("/") : href,
				resource
			};
		}
		async function galleryResource(image, galleryPageHref) {
			let source = new URL(image);
			source.hash = "";
			let asset = await rules.imageKey(source.href);
			let address = galleryPageHref && rules.address(galleryPageHref);
			let resource = galleryPageHref ? address && !address.page && address.site === site ? {
				kind: "thumbnail",
				site,
				pageHref: galleryPageHref,
				imageKey: asset
			} : void 0 : {
				kind: "cover",
				site,
				imageKey: asset
			};
			return {
				key: resource?.kind === "cover" ? [
					site,
					"cover",
					asset
				].join("/") : address && resource ? [
					site,
					"gallery",
					address.galleryId,
					"thumbnails",
					address.batch,
					asset
				].join("/") : JSON.stringify([galleryPageHref, source.href]),
				resource,
				source
			};
		}
		let loadReaderImage = async (frame, signal, onOrigin) => {
			if (signal.aborted) return;
			let { key, resource } = readerResource(frame.href);
			if (!frame.recovering) {
				let cached = await read(key, signal, resource);
				if (cached) return {
					key,
					image: cached
				};
			}
			signal.throwIfAborted();
			onOrigin?.();
			return download(frame, key, signal, resource);
		};
		let loadGalleryImage = async (image, signal, galleryPageHref) => {
			if (signal.aborted) return;
			let { key, resource, source } = await galleryResource(image, galleryPageHref);
			let cached = await read(key, signal, resource);
			return cached ? {
				key,
				image: cached
			} : download({ image: source.href }, key, signal, resource);
		};
		return {
			loadReaderImage,
			loadGalleryImage: shareGalleryImageLoads(loadGalleryImage),
			readerResource,
			galleryResource
		};
	}
	function createImageSync(endpoint, pairingCode, imageKey) {
		let exchange = createCacheTransport(new URL("image-cache", endpoint), pairingCode, imageCacheContentType);
		return {
			async read(resource, signal) {
				let bytes = (await exchange({
					action: "get",
					resource
				}, 5e3, signal).catch(() => void 0))?.bytes;
				let extension = bytes && bytes.length <= 33554432 && cachedImageExtension(bytes);
				return extension && bytes ? new Blob([bytes], { type: cachedImageType(extension) }) : void 0;
			},
			async write(resource, image, url, replace = !1) {
				let payload = {
					action: "put",
					resource: {
						...resource,
						imageKey: resource.imageKey ?? await imageKey(url)
					},
					replace: replace ? !0 : void 0
				};
				await exchange(payload, 3e4, void 0, new Uint8Array(await image.arrayBuffer()));
			}
		};
	}
	function createSharedPageCache(endpoint, pairingCode, rules) {
		let exchange = createCacheTransport(new URL("page-cache", endpoint), pairingCode, pageCacheContentType);
		let queue = createCacheWrites();
		return {
			async read(url, signal) {
				let reply = await exchange({
					action: "get",
					pageHref: url.href
				}, 2e3, signal);
				return reply?.bytes && decodeCachedPage(reply.bytes);
			},
			write(url, entry) {
				let address = rules.address(url.href);
				if (address) {
					let bytes = new TextEncoder().encode(JSON.stringify(entry));
					bytes.length <= 1048576 && queue(pageCacheNames(address).name, bytes.length, async () => {
						await exchange({
							action: "put",
							pageHref: url.href
						}, 5e3, void 0, bytes);
					});
				}
			}
		};
	}
	function syncedReadLater(records) {
		return [...records].sort((a, b) => b.revision - a.revision).flatMap(({ entry }) => entry && "savedAt" in entry ? [entry] : []).sort((a, b) => b.savedAt - a.savedAt);
	}
	function readLater(local, client) {
		return client ? syncedReadLater(client.records.later.values()) : local.later;
	}
	function syncedReadingHistory(records) {
		return [...records].sort((a, b) => b.revision - a.revision).flatMap(({ entry }) => entry && "visitedAt" in entry ? [entry] : []).sort((a, b) => b.visitedAt - a.visitedAt);
	}
	function readReadingHistory(local, client) {
		return client ? syncedReadingHistory(client.records.history.values()) : local.history;
	}
	var capacity = {
		search: 8,
		history: 500,
		progress: 500
	};
	function partitionRecent(collection, ordered) {
		let limit = capacity[collection];
		return {
			retained: ordered.slice(0, limit),
			evicted: ordered.slice(limit)
		};
	}
	function mergeReadingGallery(gallery, previous) {
		return {
			...gallery,
			cover: gallery.cover ?? previous?.cover,
			pages: gallery.pages || previous?.pages || 0
		};
	}
	function mergeReadingHistory(entry, previous, useIncomingVisit = !0, useIncomingProgress = !0) {
		let newest = useIncomingVisit ? entry : previous ?? entry;
		let oldest = newest === entry ? previous : entry;
		return {
			...newest,
			gallery: mergeReadingGallery(newest.gallery, oldest?.gallery),
			progress: (useIncomingProgress ? entry.progress : void 0) ?? previous?.progress
		};
	}
	function saveLocally(library, galleries, savedAt) {
		let saved = new Set(library.later.map((entry) => entry.gallery.href));
		let visited = new Map(library.history.map((entry) => [entry.gallery.href, entry.gallery]));
		let added = [];
		for (let gallery of galleries) if (!saved.has(gallery.href)) {
			saved.add(gallery.href);
			added.push({
				gallery: mergeReadingGallery(gallery, visited.get(gallery.href)),
				savedAt
			});
		}
		return added.length ? added.concat(library.later) : library.later;
	}
	function visitLocally(history, gallery, visitedAt) {
		let { href } = gallery;
		let old = history.find((entry) => entry.gallery.href === href);
		return partitionRecent("history", [mergeReadingHistory({
			gallery,
			visitedAt
		}, old), ...history.filter((entry) => entry.gallery.href !== href)]).retained;
	}
	function localProgress(library) {
		if (library.progress) return library.progress;
		return Object.fromEntries([...library.history].reverse().flatMap(({ gallery, progress }) => progress ? [[gallery.href, progress]] : []));
	}
	function writeLocalProgress(library, href, progress) {
		let previous = Object.entries(library.progress ?? {}).filter(([key]) => key !== href);
		return Object.fromEntries(partitionRecent("progress", [...previous, [href, progress]].reverse()).retained.reverse());
	}
	var storageKey$2 = "better-eh-reading-library-v1";
	var all = {
		readingHistory: !0,
		readingProgress: !0,
		readLater: !0
	};
	function isRecord(value) {
		return typeof value == "object" && !!value && !Array.isArray(value);
	}
	function isUrl(value, origin) {
		if (typeof value != "string") return !1;
		try {
			let url = new URL(value);
			return /^https?:$/.test(url.protocol) && (!origin || url.origin === origin);
		} catch {
			return !1;
		}
	}
	function isDate(value) {
		return typeof value == "number" && Number.isFinite(new Date(value).getTime());
	}
	function isGallery(value, origin) {
		return isRecord(value) && isUrl(value.href, origin) && typeof value.title == "string" && typeof value.pages == "number" && Number.isSafeInteger(value.pages) && value.pages >= 0 && (value.cover === void 0 || isUrl(value.cover));
	}
	function isProgress(value, origin) {
		return isRecord(value) && isUrl(value.href, origin) && typeof value.index == "number" && Number.isSafeInteger(value.index) && value.index > 0;
	}
	function removeHistory(library, hrefs, local) {
		if (!local.readingHistory && !local.readingProgress) return library;
		let history = local.readingHistory ? library.history.filter((entry) => !hrefs.has(entry.gallery.href)) : library.history;
		let progress = local.readingProgress ? Object.fromEntries(Object.entries(library.progress ?? {}).filter(([href]) => !hrefs.has(href))) : library.progress;
		return {
			...library,
			history,
			progress
		};
	}
	function applyChange(library, change, time, local) {
		switch (change.type) {
			case "visit":
				if (!local.readingHistory && (!local.readingProgress || !change.progress)) return library;
				return {
					...library,
					history: local.readingHistory ? visitLocally(library.history, change.gallery, time) : library.history,
					progress: local.readingProgress && change.progress ? writeLocalProgress(library, change.gallery.href, change.progress) : library.progress
				};
			case "save-for-later":
			case "save-many-for-later": {
				if (!local.readLater) return library;
				let later = saveLocally(library, change.type === "save-for-later" ? [change.gallery] : change.galleries, time);
				return later === library.later ? library : {
					...library,
					later
				};
			}
			case "remove-from-later":
			case "remove-from-history":
			case "remove-many": {
				let section = change.type === "remove-many" ? change.section : change.type === "remove-from-history" ? "history" : "later";
				let hrefs = new Set(change.type === "remove-many" ? change.hrefs : [change.href]);
				if (section === "later") return local.readLater ? {
					...library,
					later: library.later.filter((entry) => !hrefs.has(entry.gallery.href))
				} : library;
				return removeHistory(library, hrefs, local);
			}
		}
	}
	function createBrowserReadingLibrary(browser, local) {
		function read(scope) {
			let stored = browser.localStorage.getItem(storageKey$2);
			if (stored === null) return {
				history: [],
				later: []
			};
			let value = JSON.parse(stored);
			if (!isRecord(value)) throw Error("阅读记录格式有误。");
			let readHistory = scope.readingHistory || scope.readingProgress && !isRecord(value.progress);
			if (readHistory && !Array.isArray(value.history) || scope.readLater && !Array.isArray(value.later)) throw Error("阅读记录格式有误。");
			let origin = browser.location.origin;
			let history = (readHistory ? value.history : []).filter((entry) => isRecord(entry) && isGallery(entry.gallery, origin) && isDate(entry.visitedAt) && (entry.progress === void 0 || isProgress(entry.progress, origin)));
			let later = (scope.readLater ? value.later : []).filter((entry) => isRecord(entry) && isGallery(entry.gallery, origin) && isDate(entry.savedAt));
			let progress = scope.readingProgress && isRecord(value.progress) ? Object.fromEntries(Object.entries(value.progress).filter((entry) => isUrl(entry[0], origin) && isProgress(entry[1], origin))) : void 0;
			return {
				history: scope.readingHistory ? history.map((entry) => ({
					...entry,
					progress: void 0
				})) : [],
				later,
				progress: scope.readingProgress ? progress ?? localProgress({
					history,
					later
				}) : void 0
			};
		}
		return {
			async read() {
				return read(local);
			},
			async apply(change, time = Date.now()) {
				function mutate() {
					let library = read(all);
					let updated = applyChange(library, change, time, local);
					updated !== library && browser.localStorage.setItem(storageKey$2, JSON.stringify(updated));
					return updated;
				}
				return browser.navigator.locks ? browser.navigator.locks.request(storageKey$2, mutate) : mutate();
			},
			subscribe(onChange) {
				let listener = (event) => {
					(event.key === storageKey$2 || event.key === null) && onChange();
				};
				browser.addEventListener("storage", listener);
				return () => browser.removeEventListener("storage", listener);
			}
		};
	}
	function syncedProgress(records) {
		return Object.fromEntries([...records].flatMap(({ key, entry }) => entry && "progressAt" in entry ? [[key, entry.progress]] : []));
	}
	function readProgress(local, client) {
		return client ? syncedProgress(client.records.progress.values()) : localProgress(local);
	}
	function mutationsFor(change, time, scope, sourceDevice) {
		if (change.type === "visit") {
			let { gallery, progress } = change;
			let changes = [];
			scope.readingHistory && changes.push({
				type: "put-history",
				entry: {
					gallery,
					visitedAt: time,
					sourceDevice
				}
			});
			scope.readingProgress && progress && changes.push({
				type: "put-progress",
				href: gallery.href,
				entry: {
					progress,
					progressAt: time
				}
			});
			return changes;
		}
		if (change.type === "save-for-later" || change.type === "save-many-for-later") {
			let galleries = change.type === "save-for-later" ? [change.gallery] : [...change.galleries].reverse();
			return scope.readLater ? galleries.map((gallery) => ({
				type: "put-later",
				entry: {
					gallery,
					savedAt: time,
					sourceDevice
				}
			})) : [];
		}
		let section = change.type === "remove-many" ? change.section : change.type === "remove-from-history" ? "history" : "later";
		let hrefs = change.type === "remove-many" ? change.hrefs : [change.href];
		if (section === "later") return scope.readLater ? hrefs.map((href) => ({
			type: "delete-later",
			href
		})) : [];
		if (scope.readingHistory) return hrefs.map((href) => ({
			type: "delete-history",
			href,
			keepProgress: !scope.readingProgress
		}));
		return scope.readingProgress ? hrefs.map((href) => ({
			type: "delete-progress",
			href
		})) : [];
	}
	function recordResults(items, changes, statusAt) {
		changes.forEach((change, index) => {
			let href = "href" in change ? change.href : "entry" in change && "gallery" in change.entry && change.entry.gallery.href;
			if (!href) return;
			let status = statusAt(index);
			items.has(href) && status === "applied" || items.set(href, status);
		});
	}
	function createReadingLibrary(browser, scope, client) {
		let localScope = {
			readingHistory: !scope.readingHistory,
			readingProgress: !scope.readingProgress,
			readLater: !scope.readLater
		};
		let local = createBrowserReadingLibrary(browser, localScope);
		let remoteSections = [];
		scope.readingHistory && remoteSections.push("history");
		scope.readingProgress && remoteSections.push("progress");
		scope.readLater && remoteSections.push("later");
		let syncLibrary = remoteSections.length ? client : void 0;
		let listeners = /* @__PURE__ */ new Set();
		let notify = () => {
			for (let listener of listeners) listener();
		};
		async function snapshot() {
			let stored = remoteSections.length === 3 ? {
				history: [],
				later: []
			} : await local.read().catch(() => void 0);
			let source = stored ?? {
				history: [],
				later: []
			};
			let progress = readProgress(source, scope.readingProgress ? client : void 0);
			return {
				library: {
					history: readReadingHistory(source, scope.readingHistory ? client : void 0).map((entry) => ({
						...entry,
						progress: progress[entry.gallery.href]
					})),
					progress,
					later: readLater(source, scope.readLater ? client : void 0)
				},
				localUnavailable: !stored
			};
		}
		return {
			read: snapshot,
			remoteSections,
			refresh: syncLibrary && (() => syncLibrary.run()),
			async apply(change, time = Date.now()) {
				let items = /* @__PURE__ */ new Map();
				let localChanges = mutationsFor(change, time, {
					...localScope,
					searchHistory: !1
				}, "desktop");
				if (localChanges.length) {
					let status = await local.apply(change, time).then(() => "applied", () => "failed");
					recordResults(items, localChanges, () => status);
					notify();
				}
				let mutations = syncLibrary ? mutationsFor(change, time, scope, syncLibrary.sourceDevice) : [];
				if (!syncLibrary || !mutations.length) return { items };
				let { results, refreshFailed } = await syncLibrary.write(mutations);
				recordResults(items, mutations, (index) => results[index] ?? "unknown");
				return {
					items,
					refreshFailed
				};
			},
			subscribe(onChange) {
				listeners.add(onChange);
				let offLocal = local.subscribe(onChange);
				let offSync = syncLibrary?.subscribe((changes) => {
					changes.some(({ collection }) => collection !== "search") && onChange();
				});
				return () => {
					listeners.delete(onChange);
					offLocal();
					offSync?.();
				};
			}
		};
	}
	var storageKey$1 = "better-eh-search-history";
	function parseTerms(stored) {
		let value;
		try {
			value = stored === null ? [] : JSON.parse(stored);
		} catch {
			return [];
		}
		if (!Array.isArray(value)) return [];
		let terms = value.flatMap((item) => typeof item == "string" && item.trim() ? [item.trim()] : []);
		return partitionRecent("search", [...new Set(terms)]).retained;
	}
	function createBrowserSearchHistory(browser) {
		function readTerms() {
			return parseTerms(browser.localStorage.getItem(storageKey$1));
		}
		function update(build) {
			function write() {
				let terms = build();
				browser.localStorage.setItem(storageKey$1, JSON.stringify(terms));
				return terms.map((term) => ({ term }));
			}
			return browser.navigator.locks ? browser.navigator.locks.request(storageKey$1, write) : Promise.resolve(write());
		}
		return {
			async read() {
				return readTerms().map((term) => ({ term }));
			},
			async remember(query) {
				let term = query.trim();
				if (!term) return readTerms().map((item) => ({ term: item }));
				return update(() => partitionRecent("search", [term, ...readTerms().filter((item) => item !== term)]).retained);
			},
			async clear() {
				return update(() => []);
			},
			subscribe(onChange) {
				let listener = (event) => {
					event.storageArea === browser.localStorage && (event.key === storageKey$1 || event.key === null) && onChange(readTerms().map((term) => ({ term })));
				};
				browser.addEventListener("storage", listener);
				return () => browser.removeEventListener("storage", listener);
			}
		};
	}
	function createSyncedSearchHistory(client) {
		function snapshot() {
			return [...client.records.search.values()].flatMap(({ key, entry, revision }) => entry && "searchedAt" in entry ? [{
				term: key,
				...entry,
				revision
			}] : []).sort((a, b) => b.searchedAt - a.searchedAt || b.revision - a.revision).map(({ term, sourceDevice }) => ({
				term,
				sourceDevice
			}));
		}
		return {
			async read() {
				await client.run();
				return snapshot();
			},
			async remember(term, searchedAt) {
				await client.run([{
					type: "put-search",
					term,
					searchedAt,
					sourceDevice: client.sourceDevice
				}]);
				return snapshot();
			},
			async clear() {
				await client.run([{ type: "clear-search" }]);
				return snapshot();
			},
			subscribe(onChange) {
				return client.subscribe((changes) => {
					changes.some(({ collection }) => collection === "search") && onChange(snapshot());
				});
			}
		};
	}
	function createSearchHistory(browser, client) {
		return client ? createSyncedSearchHistory(client) : createBrowserSearchHistory(browser);
	}
	var disabled = {
		searchHistory: !1,
		readingHistory: !1,
		readingProgress: !1,
		readLater: !1,
		imageCache: !1,
		pageCache: !1
	};
	function createStorage(browser, connection, images) {
		let features = connection?.features ?? disabled;
		let scope = {
			searchHistory: features.searchHistory,
			readingHistory: features.readingHistory,
			readingProgress: features.readingProgress,
			readLater: features.readLater
		};
		let client = connection && createSyncClient(connection.endpoint, connection.pairingCode, connection.site, scope, browser);
		let pageSync = connection && features.pageCache && images ? createSharedPageCache(connection.endpoint, connection.pairingCode, images.rules) : void 0;
		let imageSync = connection && features.imageCache && images ? createImageSync(connection.endpoint, connection.pairingCode, images.rules.imageKey) : void 0;
		let books = images && createBookDatabase(images.rules);
		let loaders = images && books && createImageCacheLoaders(images.loadOrigin, browser.location.hostname, images.rules, books, imageSync);
		let sync = connection && (pageSync || imageSync) && images && books && loaders ? createBookSync(connection, books, loaders, images.rules) : void 0;
		let reading = images && books && loaders && createReadingCache(books, loaders, images.rules, sync);
		return {
			searchHistory: createSearchHistory(browser, features.searchHistory ? client : void 0),
			readingLibrary: createReadingLibrary(browser, scope, client),
			loadGalleryImage: reading?.loadGalleryImage,
			loadReaderImage: reading?.loadReaderImage,
			createPageLoader(adapter, initialUrl, initialPage) {
				let loader = createPageLoader(adapter, initialUrl, initialPage, books, pageSync);
				if (books && loaders && images && reading) {
					initialPage.kind !== "rate-limited" && reading.observe({
						url: initialUrl,
						page: initialPage
					}, adapter);
					return {
						...loader,
						bookCache: createBookCache(books, loader, loaders, images.rules, reading, adapter.galleryThumbnailPageUrl, sync),
						async load(href, signal, refresh) {
							let entry = await loader.load(href, signal, refresh);
							reading.observe(entry, adapter, refresh);
							return entry;
						}
					};
				}
				return loader;
			},
			checkConnection: () => client?.checkConnection()
		};
	}
	var originImageHosts = [
		"e-hentai.org",
		"exhentai.org",
		"ehgt.org",
		"hath.network",
		"nhentai.net"
	];
	function canRequestImage(url) {
		return url.protocol === "https:" && originImageHosts.some((host) => url.hostname === host || url.hostname.endsWith("." + host)) && !url.username && !url.password;
	}
	var loadOriginImage = async (source, signal) => {
		let url = new URL(source.image);
		if (!canRequestImage(url) || signal.aborted) return;
		let sameOrigin = url.origin === location.origin;
		if (sameOrigin && source.image !== source.originalHref || typeof GM > "u" || typeof GM.xmlHttpRequest != "function") {
			let response = await fetch(url, {
				credentials: "same-origin",
				signal,
				cache: source.recovering ? "reload" : "default"
			});
			return response.ok ? {
				image: await response.blob(),
				url: response.url || url.href
			} : void 0;
		}
		let headers = location.origin === "https://exhentai.org" && url.hostname === "s.exhentai.org" ? { Referer: "https://exhentai.org/" } : void 0;
		let request = GM.xmlHttpRequest({
			method: "GET",
			url: url.href,
			responseType: "blob",
			headers,
			anonymous: !sameOrigin,
			nocache: source.recovering,
			timeout: 1e4,
			onprogress: (event) => {
				event.loaded > 33554432 && request.abort();
			}
		});
		let abort = () => request.abort();
		signal.addEventListener("abort", abort, { once: !0 });
		try {
			let result = await request;
			return result.status === 200 ? {
				image: result.response,
				url: result.finalUrl || url.href
			} : void 0;
		} finally {
			signal.removeEventListener("abort", abort);
		}
	};
	var _hoisted_1$43 = {
		class: "relative align-middle text-[0]",
		"aria-live": "polite",
		"aria-busy": "true"
	};
	var LoadingSpinner_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "LoadingSpinner",
		props: { size: {} },
		setup(__props) {
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_1$43, [((0, vendor.tn)(), (0, vendor.Ht)("svg", {
				class: "relative inline-block max-h-full max-w-full align-middle",
				style: (0, vendor.wn)({
					width: __props.size + "px",
					height: __props.size + "px"
				}),
				viewBox: "25 25 50 50",
				"aria-hidden": "true"
			}, [..._cache[0] ||= [(0, vendor.zt)("circle", {
				cx: "50",
				cy: "50",
				r: "20",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "3",
				"stroke-linecap": "round",
				class: "[stroke-dasharray:28_126] motion-safe:animate-loading-spinner"
			}, null, -1)]], 4))]));
		}
	});
	var Button_default = /* @__PURE__ */ (0, vendor.Kt)({
		name: "BaseButton",
		__name: "Button",
		props: {
			href: {},
			type: {},
			appearance: { default: "action" },
			variant: {},
			icon: {},
			iconSize: {},
			text: {},
			label: {},
			tooltip: { type: Boolean },
			disabled: { type: Boolean },
			loading: {
				type: Boolean,
				default: void 0
			}
		},
		emits: ["click"],
		setup(__props, { expose: __expose, emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let element = (0, vendor.cn)("element");
			let blocked = (0, vendor.Rt)(() => props.disabled || props.loading);
			function activate(event) {
				if (blocked.value) {
					event.preventDefault();
					return;
				}
				emit("click", event);
			}
			__expose({
				element,
				focus: (options) => element.value?.focus(options)
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(__props.href ? "a" : "button"), {
				ref_key: "element",
				ref: element,
				href: __props.disabled ? void 0 : __props.href,
				type: __props.href ? void 0 : __props.type ?? "button",
				disabled: !__props.href && blocked.value ? !0 : void 0,
				role: __props.href && __props.disabled ? "link" : void 0,
				"aria-disabled": __props.href && blocked.value ? !0 : void 0,
				"aria-busy": __props.loading,
				"aria-label": __props.label,
				title: __props.tooltip ? __props.label : void 0,
				class: (0, vendor.Cn)([{
					pill: __props.appearance === "action" || __props.appearance === "compact",
					"action-button": __props.appearance === "action",
					"icon-button": __props.appearance === "icon"
				}, __props.variant && __props.variant !== "secondary" && "action-button-" + __props.variant]),
				onClick: activate
			}, {
				default: (0, vendor.dn)(() => [__props.loading || __props.icon ? ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(__props.loading ? LoadingSpinner_default : __props.icon), {
					key: 0,
					size: __props.iconSize ?? 20,
					"aria-hidden": "true"
				}, null, 8, ["size"])) : (0, vendor.Vt)("", !0), (0, vendor.in)(_ctx.$slots, "default", {}, () => [(0, vendor.Wt)((0, vendor.Tn)(__props.text), 1)])]),
				_: 3
			}, 8, [
				"href",
				"type",
				"disabled",
				"role",
				"aria-disabled",
				"aria-busy",
				"aria-label",
				"title",
				"class"
			]));
		}
	});
	var _hoisted_1$42 = ["aria-busy"];
	var Dialog_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "Dialog",
		props: {
			open: {
				type: Boolean,
				default: !0
			},
			modal: {
				type: Boolean,
				default: !0
			},
			closeOnBackdrop: {
				type: Boolean,
				default: !0
			},
			busy: {
				type: Boolean,
				default: void 0
			},
			transition: { type: Boolean }
		},
		emits: [
			"update:open",
			"dismiss",
			"opened",
			"closed"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let element = (0, vendor.cn)("element");
			function close() {
				if (element.value?.open) {
					element.value.close();
					emit("closed");
				}
			}
			function syncOpen() {
				let dialog = element.value;
				if (!dialog || dialog.open === props.open) return;
				if (!props.open) {
					close();
					return;
				}
				props.modal ? dialog.showModal() : dialog.show();
				emit("opened");
			}
			function dismiss() {
				if (!props.busy) {
					emit("update:open", !1);
					emit("dismiss");
				}
			}
			function escape(event) {
				if (!props.modal) {
					event.stopPropagation();
					event.preventDefault();
					dismiss();
				}
			}
			(0, vendor.$t)(syncOpen);
			(0, vendor.ln)(() => props.open, syncOpen, { flush: "post" });
			(0, vendor.Qt)(() => {
				props.transition || close();
			});
			__expose({
				element,
				close
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("dialog", {
				ref_key: "element",
				ref: element,
				"aria-busy": __props.busy,
				onCancel: (0, vendor.Ft)(dismiss, ["self", "prevent"]),
				onKeydown: (0, vendor.Pt)(escape, ["esc"]),
				onClick: _cache[0] ||= (0, vendor.Ft)(($event) => __props.modal && __props.closeOnBackdrop && dismiss(), ["self"]),
				onTouchmove: _cache[1] ||= (0, vendor.Ft)(() => {}, ["self", "prevent"]),
				onWheel: _cache[2] ||= (0, vendor.Ft)(() => {}, ["self", "prevent"])
			}, [(0, vendor.in)(_ctx.$slots, "default")], 40, _hoisted_1$42));
		}
	});
	var Message_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "Message",
		props: {
			text: {},
			variant: {},
			type: {},
			as: {}
		},
		setup(__props) {
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(__props.as ?? (__props.variant === "toast" ? "div" : "p")), {
				role: __props.type === "error" ? "alert" : "status",
				class: (0, vendor.Cn)({
					notice: __props.variant === "notice",
					"message-toast": __props.variant === "toast"
				})
			}, {
				default: (0, vendor.dn)(() => [__props.variant === "toast" ? ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 0 }, [(0, vendor.zt)("p", null, [__props.type === "success" ? ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.pt), {
					key: 0,
					size: 18,
					"aria-hidden": "true"
				})) : (0, vendor.Vt)("", !0), (0, vendor.in)(_ctx.$slots, "default", {}, () => [(0, vendor.Wt)((0, vendor.Tn)(__props.text), 1)])]), (0, vendor.in)(_ctx.$slots, "action")], 64)) : (0, vendor.in)(_ctx.$slots, "default", {}, () => [(0, vendor.Wt)((0, vendor.Tn)(__props.text), 1)], void 0, 1)]),
				_: 3
			}, 8, ["role", "class"]));
		}
	});
	var useMessageStore = (0, vendor.Ct)("message", () => {
		let current = (0, vendor.yn)();
		let { start: resume, stop: pause } = (0, vendor.y)(() => current.value = void 0, () => current.value?.duration ?? 4800, { immediate: !1 });
		function clear() {
			pause();
			current.value = void 0;
		}
		function show(message) {
			current.value = message;
			resume();
			return message;
		}
		return {
			current,
			clear,
			resume,
			pause,
			success: (text, options) => show({
				type: "success",
				text,
				...options
			}),
			error: (text) => show({
				type: "error",
				text
			})
		};
	});
	var sections = [
		"history",
		"progress",
		"later"
	];
	var useReadingLibraryStore = (0, vendor.Ct)("reading-library", () => {
		let library = (0, vendor.yn)({
			history: [],
			later: []
		});
		let loadingLibrary = (0, vendor.yn)(!1);
		let savingLibrary = (0, vendor.yn)(!1);
		let refreshing = (0, vendor.yn)(!1);
		let localUnavailable = (0, vendor.yn)(!1);
		let remoteUnavailable = (0, vendor.yn)(!1);
		let remoteSections = (0, vendor.yn)([]);
		let bookmarksBusy = (0, vendor.Rt)(() => sectionBusy("later") || savingLibrary.value);
		let historyByGalleryHref = (0, vendor.Rt)(() => new Map(library.value.history.map((entry) => [entry.gallery.href, entry])));
		let savedGalleryUrls = (0, vendor.Rt)(() => new Set(library.value.later.map((entry) => entry.gallery.href)));
		let progressByGalleryHref = (0, vendor.Rt)(() => library.value.progress ?? {});
		let sectionErrors = (0, vendor.Rt)(() => {
			let errors = {};
			for (let section of sections) remoteSections.value.includes(section) ? remoteUnavailable.value && (errors[section] = "同步未完成，当前显示已读取的记录。") : localUnavailable.value && (errors[section] = "无法读取本地阅读记录。");
			return errors;
		});
		let repository;
		let unsubscribe;
		let queue = Promise.resolve();
		function sectionBusy(section) {
			return loadingLibrary.value || refreshing.value && remoteSections.value.includes(section);
		}
		function initialize(source) {
			if (repository) return;
			repository = source;
			remoteSections.value = source.remoteSections;
			unsubscribe = source.subscribe(() => {
				publish(source);
			});
			readLibrary();
		}
		function publish(source) {
			queue = queue.then(async () => {
				try {
					let snapshot = await source.read();
					library.value = snapshot.library;
					localUnavailable.value = snapshot.localUnavailable;
				} catch {
					localUnavailable.value = !0;
				}
			});
			return queue;
		}
		async function readLibrary() {
			let source = repository;
			if (!source || loadingLibrary.value || refreshing.value) return;
			loadingLibrary.value = !0;
			await publish(source);
			loadingLibrary.value = !1;
			if (!source.refresh) return;
			refreshing.value = !0;
			try {
				await source.refresh();
				await publish(source);
				remoteUnavailable.value = !1;
			} catch {
				remoteUnavailable.value = !0;
			} finally {
				refreshing.value = !1;
			}
		}
		async function changeLibrary(change) {
			let source = repository;
			let explicit = change.type !== "visit";
			if (!source || explicit && savingLibrary.value) return;
			explicit && (savingLibrary.value = !0);
			try {
				let result = await source.apply(change, Date.now());
				result.refreshFailed !== void 0 && (remoteUnavailable.value = result.refreshFailed);
				await publish(source);
				return result;
			} catch {
				return;
			} finally {
				explicit && (savingLibrary.value = !1);
			}
		}
		(0, vendor.mn)(() => {
			unsubscribe?.();
			unsubscribe = void 0;
			repository = void 0;
		});
		return {
			library,
			loadingLibrary,
			savingLibrary,
			sectionBusy,
			sectionErrors,
			bookmarksBusy,
			historyByGalleryHref,
			progressByGalleryHref,
			savedGalleryUrls,
			initialize,
			readLibrary,
			changeLibrary
		};
	});
	var useTagDirectoryStore = (0, vendor.Ct)("tag-directory", () => {
		let directory = (0, vendor.yn)();
		let loading = (0, vendor.yn)(!1);
		let failed = (0, vendor.yn)(!1);
		let pending;
		async function load(adapter) {
			if (!adapter.loadTagDirectory || directory.value) return;
			if (pending) return pending;
			loading.value = !0;
			failed.value = !1;
			pending = adapter.loadTagDirectory().then((loaded) => {
				directory.value = loaded;
			}).catch(() => {
				failed.value = !0;
			}).finally(() => {
				loading.value = !1;
				pending = void 0;
			});
			return pending;
		}
		async function prepareCompletion(adapter) {
			await load(adapter);
			let current = directory.value;
			let prepared = await current?.prepareCompletion?.().catch(() => void 0);
			prepared && current === directory.value && (directory.value = prepared);
		}
		return {
			directory,
			loading,
			failed,
			load,
			prepareCompletion,
			translate: (0, vendor.Rt)(() => directory.value?.translate)
		};
	});
	var _hoisted_1$41 = { class: "confirmation-content p-5 wrap-anywhere" };
	var _hoisted_2$26 = ["id"];
	var _hoisted_3$21 = ["id"];
	var _hoisted_4$18 = { class: "confirmation-actions mt-[18px] flex flex-wrap justify-end gap-2" };
	var ConfirmationDialog_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "ConfirmationDialog",
		props: {
			title: {},
			message: {},
			confirmLabel: {},
			busy: { type: Boolean },
			error: {}
		},
		emits: ["confirm", "cancel"],
		setup(__props, { emit: __emit }) {
			let emit = __emit;
			let id = (0, vendor.on)();
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(Dialog_default, {
				class: "confirmation-dialog",
				role: "alertdialog",
				busy: __props.busy,
				"aria-labelledby": (0, vendor.Sn)(id) + "-title",
				"aria-describedby": (0, vendor.Sn)(id) + "-message",
				onDismiss: _cache[2] ||= ($event) => emit("cancel")
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.zt)("div", _hoisted_1$41, [
					(0, vendor.zt)("h2", { id: (0, vendor.Sn)(id) + "-title" }, (0, vendor.Tn)(__props.title), 9, _hoisted_2$26),
					(0, vendor.zt)("p", { id: (0, vendor.Sn)(id) + "-message" }, (0, vendor.Tn)(__props.message), 9, _hoisted_3$21),
					__props.error ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
						key: 0,
						type: "error",
						text: __props.error
					}, null, 8, ["text"])) : (0, vendor.Vt)("", !0),
					(0, vendor.zt)("div", _hoisted_4$18, [(0, vendor.Gt)(Button_default, {
						autofocus: "",
						disabled: __props.busy,
						onClick: _cache[0] ||= ($event) => emit("cancel"),
						text: "取消"
					}, null, 8, ["disabled"]), (0, vendor.Gt)(Button_default, {
						variant: "danger",
						disabled: __props.busy,
						onClick: _cache[1] ||= ($event) => emit("confirm"),
						text: __props.confirmLabel
					}, null, 8, ["disabled", "text"])])
				])]),
				_: 1
			}, 8, [
				"busy",
				"aria-labelledby",
				"aria-describedby"
			]));
		}
	});
	var librarySections = {
		history: "浏览历史",
		later: "稍后阅读"
	};
	function libraryUrl(home, section) {
		let url = new URL(home, location.href);
		url.hash = "better-eh-" + section;
		return url.href;
	}
	function libraryPage(url, home) {
		for (let section of ["history", "later"]) if (url === libraryUrl(home, section)) return {
			kind: "library",
			section,
			title: librarySections[section]
		};
	}
	function failureMessage(error) {
		if (error instanceof DOMException && error.name === "QuotaExceededError") return "本机空间不足，请清理缓存后重试。";
		return error instanceof Error ? error.message : "无法保存整本缓存。";
	}
	var useBookCacheStore = (0, vendor.Ct)("book-cache", () => {
		let tasks = (0, vendor.vn)(/* @__PURE__ */ new Map());
		let available = (0, vendor.yn)(!1);
		let serverScope = (0, vendor.yn)();
		let readError = (0, vendor.yn)("");
		let removing = (0, vendor.yn)("");
		let queue = /* @__PURE__ */ new Map();
		let repository;
		let canonical;
		let active;
		let disposed = !1;
		let unsubscribe;
		function key(href) {
			return canonical?.(new URL(href)) ?? href;
		}
		function lookup(href) {
			return tasks.get(key(href));
		}
		function pageIndex(href, thumbnails) {
			return repository?.pageIndex(key(href), thumbnails);
		}
		function onPageSaved(href, listener) {
			let gallery = key(href);
			return repository?.onPageSaved((book, kind, index) => {
				book === gallery && listener(kind, index);
			});
		}
		function readerFailed(href) {
			repository?.readerFailed(href);
		}
		function savedStatus(progress) {
			if (progress.complete) return "complete";
			return progress.manual && (progress.unfinished || !progress.skipped) ? "paused" : "partial";
		}
		function onReading(progress, server, error) {
			let { gallery } = progress;
			let current = tasks.get(gallery.href);
			if (current?.status === "saving" || removing.value === gallery.href) return;
			if (current?.status === "queued" || current?.status === "failed" && !progress.complete) {
				tasks.set(gallery.href, {
					...current,
					gallery,
					progress,
					server
				});
				return;
			}
			tasks.set(gallery.href, {
				gallery,
				progress,
				server,
				error,
				status: savedStatus(progress)
			});
		}
		function initialize(adapter, source) {
			canonical = adapter.canonicalGalleryUrl;
			repository = source;
			available.value = !!source;
			serverScope.value = source?.serverScope;
			unsubscribe?.();
			unsubscribe = source?.subscribe(onReading);
			refresh();
			window.addEventListener("focus", refresh);
		}
		async function refresh() {
			if (!repository) return;
			let previous = new Map(tasks);
			try {
				let entries = await repository.list();
				for (let progress of entries) {
					let { gallery } = progress;
					let current = tasks.get(gallery.href);
					let unchanged = current === previous.get(gallery.href);
					previous.delete(gallery.href);
					if (!unchanged || current?.status === "saving" || current?.status === "queued") continue;
					if (current?.progress?.revision === progress.revision && current.progress.manual === progress.manual && current.progress.unfinished === progress.unfinished && !!current.progress.skipped == !!progress.skipped) {
						let server = (progress.lastCheck?.checkedAt ?? 0) > (current.server?.checkedAt ?? 0) && (!current.server || current.server.checkedAt) ? progress.lastCheck : current.server;
						tasks.set(gallery.href, {
							...current,
							gallery,
							progress,
							server
						});
					} else tasks.set(gallery.href, {
						gallery,
						progress,
						server: progress.lastCheck,
						status: savedStatus(progress)
					});
				}
				for (let [href, task] of previous) task === tasks.get(href) && task.progress && task.status !== "saving" && task.status !== "queued" && tasks.delete(href);
				readError.value = "";
			} catch (error) {
				readError.value = failureMessage(error);
			}
		}
		async function inspect(href, signal) {
			let task = lookup(href);
			if (!repository?.inspect || !task?.progress || task.status === "saving" || task.status === "queued") return;
			let server = await repository.inspect(task.progress, signal);
			let current = lookup(href);
			if (signal.aborted || !current || current.progress?.revision !== task.progress.revision || current.status !== task.status || current.server !== task.server || removing.value === key(href)) return;
			if (!server) throw Error("服务器版本仅支持校验本机清单。");
			tasks.set(key(href), {
				...current,
				server,
				error: current.server?.phase === "failed" && current.status !== "failed" ? void 0 : current.error
			});
		}
		function finishSelection(href, error) {
			let task = tasks.get(href);
			if (!task) return;
			let { gallery, progress } = task;
			let server = task.server?.checkedAt || task.server?.phase === "failed" ? task.server : void 0;
			progress || error ? tasks.set(href, {
				gallery,
				progress,
				server,
				error,
				status: progress ? savedStatus(progress) : "failed"
			}) : tasks.delete(href);
		}
		function finishBatch(gallery, size, error) {
			let task = tasks.get(gallery.href);
			let pending = task?.selection?.slice(size);
			finishSelection(gallery.href, error);
			pending?.length && (!error || task?.server) && enqueue(gallery, pending);
		}
		async function drain() {
			if (!repository || disposed || active) return;
			let gallery = queue.values().next().value;
			if (!gallery) return;
			let href = gallery.href;
			queue.delete(href);
			let controller = new AbortController();
			active = controller;
			let selection = tasks.get(href)?.selection;
			let progress = tasks.get(href)?.progress;
			let server;
			let update = (status, error, activePage) => {
				let pending = tasks.get(href)?.selection;
				tasks.set(href, {
					gallery: progress?.gallery ?? gallery,
					progress,
					server,
					status,
					error,
					activePage,
					selection: pending,
					batchSize: selection?.length
				});
			};
			update("saving");
			try {
				await repository.save(gallery, controller.signal, (saved, remote, activePage) => {
					server = remote;
					progress = saved;
					update("saving", void 0, activePage);
				}, selection);
				controller.signal.throwIfAborted();
				selection ? finishBatch(gallery, selection.length) : update(progress?.complete ? "complete" : "partial");
			} catch (error) {
				let cancelled = controller.signal.aborted;
				selection && !cancelled ? finishBatch(gallery, selection.length, failureMessage(error)) : selection ? finishSelection(href) : update(cancelled ? "paused" : "failed", cancelled ? void 0 : failureMessage(error));
			} finally {
				active = void 0;
				drain();
			}
		}
		function enqueue(gallery, selection) {
			let href = key(gallery.href);
			let task = tasks.get(href);
			if (!repository || removing.value === href || selection?.length === 0) return;
			if (task?.status === "saving" || task?.status === "queued") {
				if (selection && task.selection) {
					let pages = /* @__PURE__ */ new Set([...task.selection, ...selection]);
					tasks.set(href, {
						...task,
						selection: [...pages]
					});
				}
				return;
			}
			let item = {
				href,
				title: gallery.title,
				pages: gallery.pages,
				cover: gallery.cover
			};
			tasks.set(href, {
				gallery: item,
				progress: task?.progress,
				server: task?.server,
				status: "queued",
				selection
			});
			queue.set(href, item);
			drain();
		}
		function savePages(gallery, indexes) {
			enqueue(gallery, [...new Set(indexes)].sort((a, b) => a - b));
		}
		function toggle(gallery) {
			let href = key(gallery.href);
			let task = tasks.get(href);
			if (task?.status === "saving") active?.abort();
			else if (task?.status === "queued") {
				queue.delete(href);
				finishSelection(href);
			} else (task?.status !== "complete" || serverScope.value) && enqueue(gallery);
		}
		async function remove(href) {
			if (!repository || removing.value || tasks.get(href)?.status === "saving" || queue.has(href)) throw Error("请先暂停缓存。");
			removing.value = href;
			try {
				await repository.remove(href);
				tasks.delete(href);
			} finally {
				removing.value = "";
			}
		}
		(0, vendor.mn)(() => {
			disposed = !0;
			unsubscribe?.();
			window.removeEventListener("focus", refresh);
			active?.abort();
		});
		return {
			tasks,
			available,
			serverScope,
			readError,
			removing,
			initialize,
			refresh,
			inspect,
			lookup,
			pageIndex,
			onPageSaved,
			readerFailed,
			savePages,
			toggle,
			remove
		};
	});
	var actions = {
		partial: {
			label: "补齐缓存",
			icon: vendor.it
		},
		queued: {
			label: "取消排队",
			icon: vendor.ut
		},
		saving: {
			label: "暂停缓存",
			icon: vendor.I
		},
		paused: {
			label: "继续缓存",
			icon: vendor.P
		},
		failed: {
			label: "重试缓存",
			icon: vendor.A
		},
		complete: {
			label: "已缓存",
			icon: vendor.pt
		}
	};
	var syncActions = {
		...actions,
		saving: {
			label: "暂停同步",
			icon: vendor.I
		},
		paused: {
			label: "继续同步",
			icon: vendor.P
		},
		failed: {
			label: "重试同步",
			icon: vendor.A
		},
		complete: {
			label: "校验并补齐",
			icon: vendor.st
		}
	};
	function bookAction(current, remote) {
		if (!current) return {
			label: "整本缓存",
			icon: vendor.it
		};
		if (current.selection && current.status === "saving") return {
			label: "停止选页缓存",
			icon: vendor.b
		};
		if (remote && current.status === "complete" && current.server?.phase === "verified") return {
			label: "重新校验",
			icon: vendor.lt
		};
		return (remote ? syncActions : actions)[current.status];
	}
	var labels = {
		details: "详情页",
		thumbnails: "缩略图",
		readers: "阅读页",
		images: "正文图片"
	};
	function displayTargets(task, scope) {
		let { progress, server } = task;
		let inventory = server?.inventory;
		let pages = progress?.gallery.pages || task.gallery.pages;
		let batches = progress?.batches;
		let hasCover = !!(inventory?.hasCover || progress?.gallery.cover);
		return bookTargets({
			pages: scope && inventory?.pages || pages || inventory?.pages || 0,
			batches: scope && inventory?.batches || batches || inventory?.batches || 0,
			hasCover
		}, scope);
	}
	function bookCacheCounts(task, scope) {
		let { progress, server } = task;
		let local = displayTargets(task);
		let remote = scope && displayTargets(task, scope);
		let checking = server?.phase === "checking";
		let rows = bookResources.map((key) => ({
			label: labels[key],
			local: `${progress?.[key] ?? 0}/${local[key] || "—"}`,
			remote: server && remote?.[key] !== void 0 && (!checking || server.checkedAt) ? `${server[key]}/${remote[key] || "—"}` : "—"
		}));
		scope && local.cover && rows.push({
			label: "封面",
			local: progress?.cover ? "1/1" : "0/1",
			remote: !remote?.cover || !server || checking ? "—" : server.cover ? "1/1" : "0/1"
		});
		return rows;
	}
	function bookPercent(task, scope) {
		let { progress, server } = task;
		let counts = scope ? server : progress;
		if (!progress || !counts) return 0;
		let target = displayTargets(task, scope);
		if (!target.readers && !target.images) return 0;
		if (scope ? server?.phase === "verified" : progress.complete) return 100;
		let total = Number(target.cover);
		let saved = Number(target.cover && counts.cover);
		for (let key of bookResources) {
			let amount = target[key];
			if (amount !== void 0) {
				total += amount || 1;
				saved += counts[key];
			}
		}
		return Math.min(99, Math.floor(saved * 100 / total));
	}
	var _hoisted_1$40 = {
		key: 0,
		class: "grid justify-items-center text-[12px] font-semibold tabular-nums"
	};
	var _hoisted_2$25 = { key: 1 };
	var _hoisted_3$20 = { key: 2 };
	var BookCacheButton_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "BookCacheButton",
		props: {
			gallery: {},
			placement: {}
		},
		setup(__props) {
			let props = __props;
			let cache = useBookCacheStore();
			let task = (0, vendor.Rt)(() => cache.lookup(props.gallery.href));
			let remote = (0, vendor.Rt)(() => !!(cache.serverScope && task.value?.progress?.complete));
			let action = (0, vendor.Rt)(() => bookAction(task.value, remote.value));
			let card = (0, vendor.Rt)(() => props.placement === "card");
			return (_ctx, _cache) => (0, vendor.Sn)(cache).available ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				key: 0,
				appearance: card.value || __props.placement === "sheet" ? "plain" : "action",
				class: (0, vendor.Cn)(["book-cache-button", {
					"card-hover-action": card.value,
					"card-action-sheet-button": __props.placement === "sheet"
				}]),
				"data-status": task.value?.status,
				label: card.value ? action.value.label + "：" + __props.gallery.title : void 0,
				disabled: task.value?.status === "complete" && !remote.value || (0, vendor.Sn)(cache).removing === task.value?.gallery.href,
				title: task.value?.error,
				onClick: _cache[0] ||= ($event) => (0, vendor.Sn)(cache).toggle(__props.gallery)
			}, {
				default: (0, vendor.dn)(() => [card.value && task.value && (task.value.status === "saving" || task.value.status === "partial") ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_1$40, [remote.value ? ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.st), {
					key: 0,
					size: 15,
					"aria-hidden": "true"
				})) : (0, vendor.Vt)("", !0), remote.value && (!task.value.server || task.value.server.phase === "checking") ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_2$25, "校验")) : ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_3$20, (0, vendor.Tn)((0, vendor.Sn)(bookPercent)(task.value, remote.value ? (0, vendor.Sn)(cache).serverScope : void 0)) + "%", 1))])) : ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(action.value.icon), {
					key: 1,
					size: card.value ? 18 : 17,
					"aria-hidden": "true"
				}, null, 8, ["size"])), (0, vendor.zt)("span", { class: (0, vendor.Cn)({ "card-hover-action-label": card.value }) }, (0, vendor.Tn)(action.value.label), 3)]),
				_: 1
			}, 8, [
				"appearance",
				"class",
				"data-status",
				"label",
				"disabled",
				"title"
			])) : (0, vendor.Vt)("", !0);
		}
	});
	function useBookCacheInspection(panel, task) {
		let cache = useBookCacheStore();
		let visible = (0, vendor.yn)(!1);
		let pending = (0, vendor.yn)(!1);
		let refreshError = (0, vendor.yn)("");
		let request;
		let busy = (0, vendor.Rt)(() => task.value?.status === "saving" || task.value?.status === "queued" || [
			"checking",
			"uploading",
			"verifying"
		].includes(task.value?.server?.phase ?? ""));
		async function refresh() {
			if (!cache.serverScope || !task.value?.progress || busy.value || pending.value) return;
			let controller = new AbortController();
			request = controller;
			pending.value = !0;
			refreshError.value = "";
			try {
				await cache.inspect(task.value.gallery.href, controller.signal);
			} catch (error) {
				controller.signal.aborted || (refreshError.value = error instanceof Error ? error.message : "无法刷新服务器进度。");
			} finally {
				if (request === controller) {
					pending.value = !1;
					request = void 0;
				}
			}
		}
		let { isSupported } = (0, vendor.d)(panel, ([entry]) => {
			visible.value = !!entry?.isIntersecting;
		});
		(0, vendor.ln)([() => task.value?.progress?.gallery.href, () => visible.value || !isSupported.value], ([href, shown]) => {
			request?.abort();
			request = void 0;
			pending.value = !1;
			refreshError.value = "";
			href && shown && refresh();
		}, { immediate: !0 });
		(0, vendor.u)(window, "focus", () => {
			(visible.value || !isSupported.value) && refresh();
		});
		(0, vendor.mn)(() => request?.abort());
		return {
			busy,
			pending,
			refreshError,
			refresh
		};
	}
	var bookStatus = {
		partial: "部分缓存",
		queued: "排队中",
		saving: "缓存中",
		paused: "已暂停",
		failed: "缓存失败",
		complete: "已缓存"
	};
	var phases = {
		partial: "已校验部分缓存",
		failed: "同步失败",
		checking: "校验中",
		uploading: "补传中",
		verifying: "复核中",
		verified: "已校验"
	};
	function serverStatus(task) {
		let { server, progress } = task;
		if (progress?.complete) {
			if (task.status === "failed") return "同步失败";
			if (task.status === "queued" || task.status === "paused") return bookStatus[task.status];
		}
		if (server?.phase === "uploading" && server.upload) {
			let { sent, total } = server.upload;
			return `补传中 ${sent}/${total}`;
		}
		if (server?.phase === "partial" && !server.details && !server.readers && !server.images && !server.thumbnails && !server.cover) return "暂无缓存";
		return server ? phases[server.phase] : "待校验";
	}
	function pageNumbers(indexes) {
		let first = indexes.slice(0, 8).join("、");
		return indexes.length > 8 ? `第 ${first} 页等 ${indexes.length} 页` : `第 ${first} 页`;
	}
	function summaryWarning(task, refreshError) {
		let { progress, server } = task;
		if (refreshError) return "刷新失败";
		if (task.error || server?.phase === "failed") return server?.phase === "failed" || progress?.complete ? "同步失败" : "缓存失败";
		let missing = progress?.skipped;
		if (!missing) return "";
		let pages = (/* @__PURE__ */ new Set([...missing.pages, ...missing.thumbnails])).size;
		let items = [pages ? `${pages} 页` : "", missing.cover ? "封面" : ""].filter(Boolean);
		return items.length ? `已跳过 ${items.join("和")}` : "";
	}
	function skippedResources(missing) {
		if (!missing) return "";
		let items = [];
		missing.pages.length && items.push(pageNumbers(missing.pages));
		missing.thumbnails.length && items.push(pageNumbers(missing.thumbnails) + "的缩略图");
		missing.cover && items.push("封面");
		return items.length ? `已跳过${items.join("、")}，可稍后补齐。` : "";
	}
	var _hoisted_1$39 = { class: "book-progress-summary" };
	var _hoisted_2$24 = { class: "book-progress-brief" };
	var _hoisted_3$19 = { class: "book-progress-heading" };
	var _hoisted_4$17 = { key: 1 };
	var _hoisted_5$16 = {
		key: 0,
		class: "muted"
	};
	var _hoisted_6$14 = {
		key: 3,
		class: "muted ms-auto"
	};
	var _hoisted_7$13 = ["value", "aria-label"];
	var _hoisted_8$12 = { class: "book-check-table" };
	var _hoisted_9$11 = { scope: "row" };
	var _hoisted_10$10 = {
		key: 0,
		class: "muted mt-1 text-xs"
	};
	var _hoisted_11$8 = {
		key: 1,
		class: "book-progress-counts"
	};
	var BookCacheProgress_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "BookCacheProgress",
		props: { href: {} },
		setup(__props) {
			let props = __props;
			let cache = useBookCacheStore();
			let task = (0, vendor.Rt)(() => cache.lookup(props.href));
			let progress = (0, vendor.Rt)(() => task.value?.progress);
			let server = (0, vendor.Rt)(() => task.value?.server);
			let panel = (0, vendor.cn)("panel");
			let { busy, pending, refreshError, refresh } = useBookCacheInspection(panel, task);
			let warning = (0, vendor.Rt)(() => task.value && summaryWarning(task.value, refreshError.value));
			let skipped = (0, vendor.Rt)(() => skippedResources(progress.value?.skipped));
			let counts = (0, vendor.Rt)(() => task.value ? bookCacheCounts(task.value, cache.serverScope) : []);
			let sources = (0, vendor.Rt)(() => {
				let current = task.value;
				if (!current) return [];
				let scope = cache.serverScope;
				let local = {
					icon: vendor.X,
					remote: !1,
					label: "本机整本缓存进度",
					summary: scope || current.error ? "本机" : bookStatus[current.status],
					status: (scope ? "本机" : "") + (current.progress?.complete ? "已缓存" : bookStatus[current.status]),
					percent: bookPercent(current),
					showBar: !0
				};
				if (!scope) return [local];
				let remote = current.server;
				let checking = remote?.phase === "checking" && !remote.checkedAt;
				let status = "服务器" + serverStatus(current);
				return [local, {
					icon: vendor.ot,
					remote: !0,
					label: "服务器缓存进度",
					summary: remote && !checking ? "服务器" : status,
					status,
					percent: remote && !checking ? bookPercent(current, scope) : void 0,
					showBar: remote && (!checking || current.status === "saving")
				}];
			});
			let imageSize = (0, vendor.Rt)(() => {
				let bytes = progress.value?.bytes ?? 0;
				return bytes < 1048576 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1048576).toFixed(1)} MB`;
			});
			return (_ctx, _cache) => task.value ? ((0, vendor.tn)(), (0, vendor.Ht)("div", {
				key: 0,
				ref_key: "panel",
				ref: panel,
				class: "book-progress"
			}, [((0, vendor.tn)(), (0, vendor.Ht)("details", {
				key: task.value.gallery.href,
				class: "book-cache-details"
			}, [
				(0, vendor.zt)("summary", _hoisted_1$39, [
					(0, vendor.zt)("span", _hoisted_2$24, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(sources.value, (source) => ((0, vendor.tn)(), (0, vendor.Ht)("span", {
						key: source.label,
						class: "book-progress-heading"
					}, [((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(source.icon), {
						size: 15,
						"aria-hidden": "true"
					})), (0, vendor.Wt)(" " + (0, vendor.Tn)(source.summary) + (0, vendor.Tn)(source.percent === void 0 ? "" : ` ${source.percent}%`), 1)]))), 128)), warning.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
						key: 0,
						as: "span",
						class: "book-progress-warning",
						text: warning.value
					}, null, 8, ["text"])) : (0, vendor.Vt)("", !0)]),
					_cache[0] ||= (0, vendor.zt)("span", { class: "book-progress-title" }, "缓存详情", -1),
					(0, vendor.Gt)((0, vendor.Sn)(vendor.ft), {
						size: 16,
						class: "book-progress-chevron",
						"aria-hidden": "true"
					})
				]),
				((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(sources.value, (source) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: source.label }, [(0, vendor.zt)("div", _hoisted_3$19, [
					(0, vendor.Sn)(cache).serverScope ? ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(source.icon), {
						key: 0,
						size: 15,
						"aria-hidden": "true"
					})) : (0, vendor.Vt)("", !0),
					(0, vendor.Gt)(Message_default, {
						as: "span",
						text: source.status
					}, null, 8, ["text"]),
					source.percent === void 0 ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_4$17, (0, vendor.Tn)(source.percent) + "%", 1)),
					source.remote ? ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 2 }, [(0, vendor.Sn)(cache).serverScope === "all" ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_5$16, (0, vendor.Tn)((0, vendor.Sn)(cache).serverScope === "pages" ? "仅页面" : "仅图片"), 1)), (0, vendor.Gt)(Button_default, {
						appearance: "plain",
						class: "muted ms-auto grid size-7 place-items-center rounded-full hover:bg-line",
						label: "刷新服务器进度",
						tooltip: "",
						disabled: (0, vendor.Sn)(busy),
						loading: (0, vendor.Sn)(pending),
						icon: (0, vendor.Sn)(vendor.M),
						"icon-size": 14,
						onClick: (0, vendor.Sn)(refresh)
					}, null, 8, [
						"disabled",
						"loading",
						"icon",
						"onClick"
					])], 64)) : progress.value?.bytes ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_6$14, (0, vendor.Tn)(imageSize.value), 1)) : (0, vendor.Vt)("", !0)
				]), source.showBar ? ((0, vendor.tn)(), (0, vendor.Ht)("progress", {
					key: 0,
					max: "100",
					value: source.percent,
					"aria-label": source.label
				}, null, 8, _hoisted_7$13)) : (0, vendor.Vt)("", !0)], 64))), 128)),
				(0, vendor.Sn)(cache).serverScope ? ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 0 }, [(0, vendor.zt)("table", _hoisted_8$12, [_cache[1] ||= (0, vendor.zt)("thead", null, [(0, vendor.zt)("tr", null, [
					(0, vendor.zt)("th", { scope: "col" }, "内容"),
					(0, vendor.zt)("th", { scope: "col" }, "本机"),
					(0, vendor.zt)("th", { scope: "col" }, "服务器")
				])], -1), (0, vendor.zt)("tbody", null, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(counts.value, (row) => ((0, vendor.tn)(), (0, vendor.Ht)("tr", { key: row.label }, [
					(0, vendor.zt)("th", _hoisted_9$11, (0, vendor.Tn)(row.label), 1),
					(0, vendor.zt)("td", null, (0, vendor.Tn)(row.local), 1),
					(0, vendor.zt)("td", null, (0, vendor.Tn)(row.remote), 1)
				]))), 128))])]), server.value?.checkedAt ? ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_10$10, (0, vendor.Tn)(server.value.inventory ? "全部设备" : "本机清单") + " · 上次校验 " + (0, vendor.Tn)(new Date(server.value.checkedAt).toLocaleString("zh-CN")), 1)) : (0, vendor.Vt)("", !0)], 64)) : ((0, vendor.tn)(), (0, vendor.Ht)("dl", _hoisted_11$8, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(counts.value, (row) => ((0, vendor.tn)(), (0, vendor.Ht)("div", { key: row.label }, [(0, vendor.zt)("dt", null, (0, vendor.Tn)(row.label), 1), (0, vendor.zt)("dd", null, (0, vendor.Tn)(row.local), 1)]))), 128))])),
				skipped.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 2,
					class: "mt-2 wrap-anywhere text-muted",
					text: skipped.value
				}, null, 8, ["text"])) : (0, vendor.Vt)("", !0),
				(0, vendor.Sn)(refreshError) ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 3,
					class: "muted mt-1 text-xs wrap-anywhere",
					text: (0, vendor.Sn)(refreshError)
				}, null, 8, ["text"])) : (0, vendor.Vt)("", !0),
				task.value.error ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 4,
					type: "error",
					class: "mt-2 wrap-anywhere text-muted",
					text: task.value.error
				}, null, 8, ["text"])) : (0, vendor.Vt)("", !0)
			]))], 512)) : (0, vendor.Vt)("", !0);
		}
	});
	var _hoisted_1$38 = { class: "card-action-sheet-panel" };
	var _hoisted_2$23 = { class: "card-action-sheet-header" };
	var _hoisted_3$18 = ["id"];
	var GalleryActionSheet_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryActionSheet",
		props: {
			gallery: {},
			busy: { type: Boolean },
			removalSection: {}
		},
		emits: ["close", "submit"],
		setup(__props, { expose: __expose, emit: __emit }) {
			let emit = __emit;
			let dialog = (0, vendor.cn)("dialog");
			let titleId = (0, vendor.on)();
			__expose({ closeDialog: () => dialog.value?.close() });
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(Dialog_default, {
				ref_key: "dialog",
				ref: dialog,
				class: "card-action-sheet",
				"aria-labelledby": (0, vendor.Sn)(titleId),
				transition: "",
				onDismiss: _cache[2] ||= ($event) => emit("close")
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.zt)("div", _hoisted_1$38, [
					(0, vendor.zt)("header", _hoisted_2$23, [(0, vendor.zt)("h2", { id: (0, vendor.Sn)(titleId) }, (0, vendor.Tn)(__props.gallery.title), 9, _hoisted_3$18), (0, vendor.Gt)(Button_default, {
						appearance: "icon",
						label: "关闭画廊操作",
						onClick: _cache[0] ||= ($event) => emit("close"),
						icon: (0, vendor.Sn)(vendor.b)
					}, null, 8, ["icon"])]),
					(0, vendor.Gt)(Button_default, {
						appearance: "plain",
						icon: __props.removalSection ? (0, vendor.Sn)(vendor.S) : (0, vendor.Sn)(vendor.ht),
						"icon-size": 19,
						class: "card-action-sheet-button",
						variant: __props.removalSection ? "danger-subtle" : "secondary",
						autofocus: "",
						disabled: __props.busy,
						onClick: _cache[1] ||= ($event) => emit("submit", $event),
						text: __props.removalSection ? `从${(0, vendor.Sn)(librarySections)[__props.removalSection]}移除` : "添加到稍后阅读"
					}, null, 8, [
						"icon",
						"variant",
						"disabled",
						"text"
					]),
					(0, vendor.Gt)(BookCacheButton_default, {
						gallery: __props.gallery,
						placement: "sheet"
					}, null, 8, ["gallery"]),
					(0, vendor.Gt)(BookCacheProgress_default, { href: __props.gallery.href }, null, 8, ["href"])
				])]),
				_: 1
			}, 8, ["aria-labelledby"]));
		}
	});
	var _hoisted_1$37 = { id: "gallery-tag-search-label" };
	var TagSearchPopover_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "TagSearchPopover",
		props: {
			anchor: {},
			label: {},
			href: {},
			inSearch: { type: Boolean }
		},
		emits: [
			"toggle",
			"search",
			"dismiss"
		],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let dialog = (0, vendor.cn)("dialog");
			let panel = (0, vendor.Rt)(() => dialog.value?.element);
			let toggleButton = (0, vendor.cn)("toggleButton");
			function place() {
				let popup = panel.value;
				if (!popup) return !1;
				let anchor = props.anchor.getBoundingClientRect();
				let header = props.anchor.closest(".eh-app")?.querySelector(".masthead");
				let { width, height } = popup.getBoundingClientRect();
				let topEdge = Math.max(12, header?.getBoundingClientRect().bottom ?? 0);
				let bottomEdge = window.innerHeight - 12;
				if (!props.anchor.isConnected || anchor.bottom <= topEdge || anchor.top >= bottomEdge) {
					emit("dismiss", !1);
					return !1;
				}
				let below = anchor.bottom + 8;
				let above = anchor.top - 8 - height;
				let top = below + height <= bottomEdge ? below : above;
				popup.style.left = Math.max(12, Math.min(anchor.left, window.innerWidth - width - 12)) + "px";
				popup.style.top = Math.max(topEdge, Math.min(top, bottomEdge - height)) + "px";
				return !0;
			}
			function onFocusout(event) {
				event.relatedTarget instanceof Node && !panel.value?.contains(event.relatedTarget) && emit("dismiss", !1);
			}
			(0, vendor.$t)(() => {
				place() && toggleButton.value?.focus({ preventScroll: !0 });
			});
			(0, vendor.c)(panel, () => emit("dismiss", !1), { ignore: [(0, vendor.bn)(props, "anchor")] });
			(0, vendor.u)(() => props.anchor.closest(".eh-app"), "scroll", place, { passive: !0 });
			(0, vendor.u)(window, "resize", place);
			(0, vendor.g)(panel, place);
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(Dialog_default, {
				id: "gallery-tag-search",
				ref_key: "dialog",
				ref: dialog,
				class: "tag-search-popover",
				modal: !1,
				"aria-labelledby": "gallery-tag-search-label",
				onDismiss: _cache[3] ||= ($event) => emit("dismiss", !0),
				onFocusout
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.zt)("p", _hoisted_1$37, (0, vendor.Tn)(__props.label), 1), (0, vendor.zt)("div", {
					class: "tag-search-popover-actions flex flex-wrap gap-2",
					onMousedown: _cache[2] ||= (0, vendor.Ft)(() => {}, ["prevent"])
				}, [(0, vendor.Gt)(Button_default, {
					ref_key: "toggleButton",
					ref: toggleButton,
					class: (0, vendor.Cn)({ "tag-search-add": !__props.inSearch }),
					variant: __props.inSearch ? "danger-subtle" : "secondary",
					onClick: _cache[0] ||= ($event) => emit("toggle"),
					text: __props.inSearch ? "从搜索框移除" : "添加到搜索框"
				}, null, 8, [
					"class",
					"variant",
					"text"
				]), (0, vendor.Gt)(Button_default, {
					variant: "primary",
					href: __props.href,
					onClick: _cache[1] ||= ($event) => emit("search", $event),
					text: "直接搜索"
				}, null, 8, ["href"])], 32)]),
				_: 1
			}, 512));
		}
	});
	var _hoisted_1$36 = ["href"];
	var AppGalleryOverlays_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "AppGalleryOverlays",
		props: {
			gallerySearch: {},
			library: {}
		},
		emits: ["navigate"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let { tagSearch, tagInSearch, toggleTagInSearch, runTagSearch, dismissTagSearch } = props.gallerySearch;
			let { cardActionSheet, cardRemovalSection, closeCardActionSheet, restoreCardActionFocus, submitCardAction, removalDialog, removalError, closeRemoval, confirmRemoval } = props.library;
			let { savingLibrary, bookmarksBusy } = (0, vendor.Tt)(useReadingLibraryStore());
			let tags = useTagDirectoryStore();
			let messages = useMessageStore();
			let { current } = (0, vendor.Tt)(messages);
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [
				(0, vendor.Sn)(tagSearch) ? ((0, vendor.tn)(), (0, vendor.Bt)(TagSearchPopover_default, {
					key: (0, vendor.Sn)(tagSearch).href,
					anchor: (0, vendor.Sn)(tagSearch).trigger,
					label: (0, vendor.Sn)(tagSearch).tag.key && (0, vendor.Sn)(tags).translate?.((0, vendor.Sn)(tagSearch).tag.key) || (0, vendor.Sn)(tagSearch).tag.label,
					href: (0, vendor.Sn)(tagSearch).href,
					"in-search": (0, vendor.Sn)(tagInSearch),
					onToggle: (0, vendor.Sn)(toggleTagInSearch),
					onSearch: (0, vendor.Sn)(runTagSearch),
					onDismiss: (0, vendor.Sn)(dismissTagSearch)
				}, null, 8, [
					"anchor",
					"label",
					"href",
					"in-search",
					"onToggle",
					"onSearch",
					"onDismiss"
				])) : (0, vendor.Vt)("", !0),
				(0, vendor.Gt)(vendor.Et, {
					name: "card-action-sheet",
					onAfterLeave: (0, vendor.Sn)(restoreCardActionFocus)
				}, {
					default: (0, vendor.dn)(() => [(0, vendor.Sn)(cardActionSheet) ? ((0, vendor.tn)(), (0, vendor.Bt)(GalleryActionSheet_default, {
						key: 0,
						ref: __props.library.cardActionDialog,
						gallery: (0, vendor.Sn)(cardActionSheet).gallery,
						busy: (0, vendor.Sn)(bookmarksBusy),
						"removal-section": (0, vendor.Sn)(cardRemovalSection),
						onClose: (0, vendor.Sn)(closeCardActionSheet),
						onSubmit: (0, vendor.Sn)(submitCardAction)
					}, null, 8, [
						"gallery",
						"busy",
						"removal-section",
						"onClose",
						"onSubmit"
					])) : (0, vendor.Vt)("", !0)]),
					_: 1
				}, 8, ["onAfterLeave"]),
				(0, vendor.Sn)(removalDialog) ? ((0, vendor.tn)(), (0, vendor.Bt)(ConfirmationDialog_default, (0, vendor.Xt)({ key: 1 }, (0, vendor.Sn)(removalDialog), {
					busy: (0, vendor.Sn)(savingLibrary),
					error: (0, vendor.Sn)(removalError),
					onConfirm: (0, vendor.Sn)(confirmRemoval),
					onCancel: (0, vendor.Sn)(closeRemoval)
				}), null, 16, [
					"busy",
					"error",
					"onConfirm",
					"onCancel"
				])) : (0, vendor.Vt)("", !0),
				(0, vendor.zt)("span", {
					ref: __props.gallerySearch.tagFlightElement,
					class: "icon-flight",
					"aria-hidden": "true"
				}, [(0, vendor.Gt)((0, vendor.Sn)(vendor.w), { size: 17 })], 512),
				(0, vendor.zt)("span", {
					ref: __props.library.bookmarkFlightElement,
					class: "icon-flight",
					"aria-hidden": "true"
				}, [(0, vendor.Gt)((0, vendor.Sn)(vendor.ht), { size: 17 })], 512),
				(0, vendor.Gt)(vendor.Et, { name: "message-toast" }, {
					default: (0, vendor.dn)(() => [(0, vendor.Sn)(current) ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
						key: 0,
						variant: "toast",
						type: (0, vendor.Sn)(current).type,
						text: (0, vendor.Sn)(current).text,
						onFocusin: _cache[1] ||= ($event) => (0, vendor.Sn)(messages).pause(),
						onFocusout: _cache[2] ||= ($event) => (0, vendor.Sn)(messages).resume()
					}, (0, vendor.Ut)({ _: 2 }, [(0, vendor.Sn)(current).action ? {
						name: "action",
						fn: (0, vendor.dn)(() => [(0, vendor.zt)("a", {
							ref: __props.library.bookmarkNoticeDestination,
							href: (0, vendor.Sn)(current).action.href,
							onClick: _cache[0] ||= ($event) => emit("navigate", $event, (0, vendor.Sn)(current).action.href)
						}, (0, vendor.Tn)((0, vendor.Sn)(current).action.label), 9, _hoisted_1$36)]),
						key: "0"
					} : void 0]), 1032, ["type", "text"])) : (0, vendor.Vt)("", !0)]),
					_: 1
				})
			], 64));
		}
	});
	function isPrimaryClick(event) {
		return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
	}
	var themeStorageKey = "better-eh-theme";
	var usePreferencesStore = (0, vendor.Ct)("preferences", () => {
		let prefersDark = (0, vendor.m)();
		let theme = (0, vendor.f)(themeStorageKey, prefersDark.value ? "dark" : "light");
		let layout = (0, vendor.f)("better-eh-layout", "grid");
		let desktopReaderFit = (0, vendor.f)("better-eh-reader-fit", "screen");
		let narrowReaderFit = (0, vendor.f)("better-eh-reader-fit-narrow", "width");
		let desktopNavigation = (0, vendor.p)("(min-width: 960px)");
		let readerFit = (0, vendor.Rt)(() => desktopNavigation.value ? desktopReaderFit.value : narrowReaderFit.value);
		function toggleTheme() {
			theme.value = theme.value === "dark" ? "light" : "dark";
		}
		function toggleReaderFit() {
			let preference = desktopNavigation.value ? desktopReaderFit : narrowReaderFit;
			preference.value = preference.value === "screen" ? "width" : "screen";
		}
		return {
			theme,
			layout,
			desktopReaderFit,
			narrowReaderFit,
			desktopNavigation,
			readerFit,
			toggleTheme,
			toggleReaderFit
		};
	});
	var _hoisted_1$35 = {
		class: "card-hover-action-label",
		"aria-hidden": "true"
	};
	var GalleryCardAction_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryCardAction",
		props: {
			label: {},
			title: {},
			busy: { type: Boolean },
			destructive: { type: Boolean },
			pressed: {
				type: Boolean,
				default: void 0
			}
		},
		setup(__props) {
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				appearance: "plain",
				icon: __props.destructive ? (0, vendor.Sn)(vendor.S) : (0, vendor.Sn)(vendor.ht),
				"icon-size": 18,
				class: "card-hover-action",
				variant: __props.destructive ? "danger-subtle" : "secondary",
				label: __props.label + "：" + __props.title,
				"aria-pressed": __props.pressed,
				"aria-haspopup": __props.destructive ? "dialog" : void 0,
				"aria-disabled": __props.pressed === void 0 ? void 0 : __props.busy,
				disabled: __props.pressed === void 0 && __props.busy
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.zt)("span", _hoisted_1$35, [(0, vendor.in)(_ctx.$slots, "default", {}, () => [(0, vendor.Wt)((0, vendor.Tn)(__props.label), 1)])])]),
				_: 3
			}, 8, [
				"icon",
				"variant",
				"label",
				"aria-pressed",
				"aria-haspopup",
				"aria-disabled",
				"disabled"
			]));
		}
	});
	var BookmarkButton_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "BookmarkButton",
		props: {
			saved: { type: Boolean },
			busy: { type: Boolean },
			compact: { type: Boolean },
			catalogTitle: {}
		},
		emits: ["toggle"],
		setup(__props, { emit: __emit }) {
			let emit = __emit;
			return (_ctx, _cache) => __props.catalogTitle === void 0 ? __props.compact ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				key: 1,
				appearance: "icon",
				variant: __props.saved ? "danger-subtle" : "secondary",
				label: __props.saved ? "从稍后阅读移除" : "稍后阅读",
				tooltip: "",
				"aria-pressed": __props.saved,
				"aria-haspopup": __props.saved ? "dialog" : void 0,
				disabled: __props.busy,
				onClick: _cache[1] ||= ($event) => emit("toggle", $event),
				icon: (0, vendor.Sn)(vendor.ht),
				"icon-size": 18
			}, null, 8, [
				"variant",
				"label",
				"aria-pressed",
				"aria-haspopup",
				"disabled",
				"icon"
			])) : ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				key: 2,
				icon: (0, vendor.Sn)(vendor.ht),
				"icon-size": 17,
				variant: __props.saved ? "danger-subtle" : "secondary",
				label: __props.saved ? "从稍后阅读移除" : void 0,
				"aria-pressed": __props.saved,
				"aria-haspopup": __props.saved ? "dialog" : void 0,
				disabled: __props.busy,
				onClick: _cache[2] ||= ($event) => emit("toggle", $event)
			}, {
				default: (0, vendor.dn)(() => [__props.saved ? ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 0 }, [_cache[3] ||= (0, vendor.zt)("span", { class: "max-[650px]:hidden" }, "从稍后阅读移除", -1), _cache[4] ||= (0, vendor.zt)("span", { class: "hidden max-[650px]:inline" }, "移出稍后阅读", -1)], 64)) : ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 1 }, [(0, vendor.Wt)("稍后阅读")], 64))]),
				_: 1
			}, 8, [
				"icon",
				"variant",
				"label",
				"aria-pressed",
				"aria-haspopup",
				"disabled"
			])) : ((0, vendor.tn)(), (0, vendor.Bt)(GalleryCardAction_default, {
				key: 0,
				title: __props.catalogTitle,
				label: __props.saved ? "从稍后阅读移除" : "稍后阅读",
				pressed: __props.saved,
				destructive: __props.saved,
				busy: __props.busy,
				onClick: _cache[0] ||= ($event) => emit("toggle", $event)
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.Wt)((0, vendor.Tn)(__props.saved ? "从稍后阅读移除" : "添加到稍后阅读"), 1)]),
				_: 1
			}, 8, [
				"title",
				"label",
				"pressed",
				"destructive",
				"busy"
			]));
		}
	});
	var _hoisted_1$34 = {
		id: "better-eh-masthead",
		class: "masthead"
	};
	var _hoisted_2$22 = ["inert"];
	var _hoisted_3$17 = { class: "header-brand" };
	var _hoisted_4$16 = ["href"];
	var _hoisted_5$15 = { class: "brand-symbol" };
	var _hoisted_6$13 = { key: 0 };
	var _hoisted_7$12 = ["title"];
	var _hoisted_8$11 = { class: "header-actions flex items-center gap-2" };
	var _hoisted_9$10 = { class: "header-tools flex items-center" };
	var _hoisted_10$9 = {
		key: 0,
		class: "shell reader-controls"
	};
	var _hoisted_11$7 = { class: "reading-actions" };
	var _hoisted_12$6 = {
		key: 1,
		class: "progress-bar",
		role: "progressbar",
		"aria-label": "正在加载页面"
	};
	var AppHeader_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "AppHeader",
		props: {
			home: {},
			back: {},
			hasNavigation: { type: Boolean },
			menuOpen: { type: Boolean },
			compactSearch: { type: Boolean },
			searchOpen: { type: Boolean },
			search: {},
			wideReader: { type: Boolean },
			smallReaderHeader: { type: Boolean },
			isReader: { type: Boolean },
			readerTitle: {},
			busy: { type: Boolean },
			refreshBlocked: { type: Boolean },
			refreshingContent: { type: Boolean },
			nativeHref: {},
			openingNative: { type: Boolean },
			canBookmark: { type: Boolean },
			savedForLater: { type: Boolean },
			bookmarksBusy: { type: Boolean }
		},
		emits: [
			"navigate",
			"goBack",
			"openSiteMenu",
			"openSearch",
			"refresh",
			"toggleBookmark"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			let emit = __emit;
			let preferences = usePreferencesStore();
			let { theme, readerFit } = (0, vendor.Tt)(preferences);
			let searchToggle = (0, vendor.cn)("searchToggle");
			let brand = (0, vendor.cn)("brand");
			let readerActionsTarget = (0, vendor.cn)("readerActionsTarget");
			let readerToolsTarget = (0, vendor.cn)("readerToolsTarget");
			__expose({
				searchIcon: () => searchToggle.value?.element?.querySelector("svg") ?? void 0,
				focusSearchToggle: () => searchToggle.value?.focus({ preventScroll: !0 }),
				focusNavigation: () => (searchToggle.value ?? brand.value)?.focus({ preventScroll: !0 })
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("header", _hoisted_1$34, [
				(0, vendor.zt)("div", {
					class: (0, vendor.Cn)(["shell header-inner", {
						"header-with-back": __props.back,
						"header-compact-search": __props.compactSearch,
						"reader-header": __props.wideReader,
						invisible: !__props.compactSearch && __props.searchOpen
					}]),
					inert: !__props.compactSearch && __props.searchOpen
				}, [
					(0, vendor.zt)("div", _hoisted_3$17, [
						__props.hasNavigation ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
							key: 0,
							appearance: "icon",
							class: "site-nav-toggle",
							label: "打开站点导航",
							"aria-haspopup": "dialog",
							"aria-controls": "better-eh-site-menu",
							"aria-expanded": __props.menuOpen,
							onClick: _cache[0] ||= ($event) => emit("openSiteMenu"),
							icon: (0, vendor.Sn)(vendor.B),
							"icon-size": 21
						}, null, 8, ["aria-expanded", "icon"])) : (0, vendor.Vt)("", !0),
						(0, vendor.zt)("a", {
							ref_key: "brand",
							ref: brand,
							class: "brand",
							href: __props.home,
							"aria-label": "Better EH 首页",
							onClick: _cache[1] ||= ($event) => emit("navigate", $event, __props.home)
						}, [(0, vendor.zt)("span", _hoisted_5$15, [(0, vendor.Gt)((0, vendor.Sn)(vendor.G), { size: 19 })]), __props.isReader ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("strong", _hoisted_6$13, "Better EH"))], 8, _hoisted_4$16),
						__props.back ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
							key: 1,
							appearance: "icon",
							icon: (0, vendor.Sn)(vendor.bt),
							"icon-size": 21,
							class: "header-back",
							href: __props.back.href,
							label: __props.back.label,
							tooltip: "",
							onClick: _cache[2] ||= ($event) => emit("goBack", $event)
						}, null, 8, [
							"icon",
							"href",
							"label"
						])) : (0, vendor.Vt)("", !0),
						__props.compactSearch && (__props.isReader || __props.back) ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
							key: 2,
							appearance: "icon",
							icon: (0, vendor.Sn)(vendor.k),
							"icon-size": 20,
							ref_key: "searchToggle",
							ref: searchToggle,
							label: "搜索画廊或标签",
							tooltip: "",
							"aria-haspopup": "dialog",
							"aria-controls": __props.searchOpen ? "better-eh-gallery-search" : void 0,
							"aria-expanded": __props.searchOpen,
							onClick: _cache[3] ||= ($event) => emit("openSearch")
						}, null, 8, [
							"icon",
							"aria-controls",
							"aria-expanded"
						])) : (0, vendor.Vt)("", !0),
						__props.isReader ? ((0, vendor.tn)(), (0, vendor.Ht)("p", {
							key: 3,
							class: "reader-header-title",
							title: __props.readerTitle
						}, (0, vendor.Tn)(__props.readerTitle), 9, _hoisted_7$12)) : (0, vendor.Vt)("", !0)
					]),
					!__props.compactSearch || !__props.isReader && !__props.back ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
						key: 0,
						appearance: "plain",
						ref_key: "searchToggle",
						ref: searchToggle,
						class: "search-form flex min-h-11 w-full items-center gap-2.5 rounded-xl text-left",
						label: "搜索画廊或标签",
						"aria-haspopup": "dialog",
						"aria-controls": __props.searchOpen ? "better-eh-gallery-search" : void 0,
						"aria-expanded": __props.searchOpen,
						onClick: _cache[4] ||= ($event) => emit("openSearch")
					}, {
						default: (0, vendor.dn)(() => [(0, vendor.Gt)((0, vendor.Sn)(vendor.k), {
							size: 18,
							class: "shrink-0 text-muted",
							"aria-hidden": "true"
						}), (0, vendor.zt)("span", { class: (0, vendor.Cn)(["truncate", { "text-muted": !__props.search }]) }, (0, vendor.Tn)(__props.search || "搜索画廊或标签"), 3)]),
						_: 1
					}, 8, ["aria-controls", "aria-expanded"])) : (0, vendor.Vt)("", !0),
					(0, vendor.zt)("div", _hoisted_8$11, [__props.isReader ? (0, vendor.fn)(((0, vendor.tn)(), (0, vendor.Ht)("div", {
						key: 0,
						ref_key: "readerActionsTarget",
						ref: readerActionsTarget,
						class: "reader-header-actions"
					}, null, 512)), [[vendor.Nt, __props.wideReader]]) : (0, vendor.Vt)("", !0), ((0, vendor.tn)(), (0, vendor.Bt)(vendor.Lt, {
						to: readerToolsTarget.value,
						disabled: !__props.isReader || !__props.smallReaderHeader || !readerToolsTarget.value
					}, [(0, vendor.zt)("div", _hoisted_9$10, [
						(0, vendor.Gt)(Button_default, {
							appearance: "icon",
							label: "刷新页面",
							tooltip: "",
							disabled: __props.refreshBlocked,
							onClick: _cache[5] ||= ($event) => emit("refresh"),
							loading: __props.refreshingContent,
							icon: (0, vendor.Sn)(vendor.M),
							"icon-size": 18
						}, null, 8, [
							"disabled",
							"loading",
							"icon"
						]),
						(0, vendor.Gt)(Button_default, {
							appearance: "icon",
							class: "theme-button",
							label: (0, vendor.Sn)(theme) === "dark" ? "切换白色主题" : "切换黑色主题",
							onClick: (0, vendor.Sn)(preferences).toggleTheme,
							icon: (0, vendor.Sn)(theme) === "dark" ? (0, vendor.Sn)(vendor.T) : (0, vendor.Sn)(vendor.L),
							"icon-size": 19
						}, null, 8, [
							"label",
							"onClick",
							"icon"
						]),
						__props.nativeHref ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
							key: 0,
							appearance: "icon",
							loading: __props.openingNative,
							icon: (0, vendor.Sn)(vendor.nt),
							"icon-size": 18,
							class: "native-button",
							href: __props.nativeHref,
							label: "打开原站",
							tooltip: ""
						}, null, 8, [
							"loading",
							"icon",
							"href"
						])) : (0, vendor.Vt)("", !0)
					])], 8, ["to", "disabled"]))])
				], 10, _hoisted_2$22),
				(0, vendor.in)(_ctx.$slots, "default"),
				__props.isReader ? (0, vendor.fn)(((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_10$9, [(0, vendor.fn)((0, vendor.zt)("div", {
					ref_key: "readerToolsTarget",
					ref: readerToolsTarget,
					class: "reader-controls-tools"
				}, null, 512), [[vendor.Nt, __props.smallReaderHeader]]), ((0, vendor.tn)(), (0, vendor.Bt)(vendor.Lt, {
					to: readerActionsTarget.value,
					disabled: !__props.wideReader || !readerActionsTarget.value
				}, [(0, vendor.zt)("div", _hoisted_11$7, [__props.canBookmark ? ((0, vendor.tn)(), (0, vendor.Bt)(BookmarkButton_default, {
					key: 0,
					compact: "",
					saved: __props.savedForLater,
					busy: __props.bookmarksBusy,
					onToggle: _cache[6] ||= ($event) => emit("toggleBookmark", $event)
				}, null, 8, ["saved", "busy"])) : (0, vendor.Vt)("", !0), (0, vendor.Gt)(Button_default, {
					appearance: "compact",
					class: "library-action",
					onClick: (0, vendor.Sn)(preferences).toggleReaderFit,
					text: (0, vendor.Sn)(readerFit) === "screen" ? "适应宽度" : "适应屏幕"
				}, null, 8, ["onClick", "text"])])], 8, ["to", "disabled"]))], 512)), [[vendor.Nt, !__props.wideReader]]) : (0, vendor.Vt)("", !0),
				__props.busy ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_12$6)) : (0, vendor.Vt)("", !0)
			]));
		}
	});
	function useTagSuggestions(query, caret, enabled, completeTags) {
		let { directory, loading, failed } = (0, vendor.Tt)(useTagDirectoryStore());
		let remoteOptions = (0, vendor.yn)([]);
		let remotePending = (0, vendor.yn)(!1);
		let localOptions = (0, vendor.Rt)(() => enabled.value ? directory.value?.complete(query.value, caret.value) ?? [] : []);
		let suggestions = (0, vendor.Rt)(() => {
			if (!enabled.value) return [];
			if (localOptions.value.length || !completeTags()) return localOptions.value;
			return remoteOptions.value.map((option) => ({
				...option,
				label: directory.value?.translate(option.key) ?? option.label
			}));
		});
		let canRequest = (0, vendor.Rt)(() => enabled.value && !!directory.value && !localOptions.value.length);
		(0, vendor.ln)([
			query,
			caret,
			canRequest,
			completeTags
		], ([text, position, allowed, complete], _, onCleanup) => {
			remoteOptions.value = [];
			if (!complete || !allowed || !text.trim()) return;
			let request = new AbortController();
			let timeout;
			let timer = setTimeout(async () => {
				remotePending.value = !0;
				timeout = setTimeout(() => {
					request.abort();
					remotePending.value = !1;
				}, 8e3);
				try {
					let options = await complete(text, position, request.signal);
					request.signal.aborted || (remoteOptions.value = options);
				} catch {} finally {
					clearTimeout(timeout);
					request.signal.aborted || (remotePending.value = !1);
				}
			}, 200);
			onCleanup(() => {
				clearTimeout(timer);
				clearTimeout(timeout);
				remotePending.value = !1;
				request.abort();
			});
		});
		return {
			suggestions,
			remotePending,
			loading,
			failed
		};
	}
	var useSearchHistoryStore = (0, vendor.Ct)("search-history", () => {
		let recent = (0, vendor.yn)([]);
		let error = (0, vendor.yn)("");
		let clearing = (0, vendor.yn)(!1);
		let repository;
		let unsubscribe;
		function initialize(source) {
			unsubscribe?.();
			repository = source;
			unsubscribe = source.subscribe?.((entries) => {
				recent.value = entries;
			});
			refresh();
		}
		async function update(read, failure) {
			error.value = "";
			try {
				recent.value = await read();
				return !0;
			} catch {
				error.value = failure;
				return !1;
			}
		}
		async function refresh() {
			let source = repository;
			source && await update(() => source.read(), "无法读取搜索历史。");
		}
		function remember(query) {
			let term = query.trim();
			if (!term) return;
			let source = repository;
			if (source) {
				let time = Date.now();
				update(() => source.remember(term, time), "无法保存搜索历史。");
			}
		}
		async function clear() {
			let source = repository;
			if (!source || clearing.value) return !1;
			clearing.value = !0;
			try {
				return await update(() => source.clear(), "无法清空搜索历史，请重试。");
			} finally {
				clearing.value = !1;
			}
		}
		(0, vendor.mn)(() => unsubscribe?.());
		return {
			recent,
			error,
			clearing,
			initialize,
			refresh,
			remember,
			clear
		};
	});
	var _hoisted_1$33 = [
		"title",
		"aria-label",
		"data-source-device"
	];
	var DeviceSourceIcon_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "DeviceSourceIcon",
		props: { device: {} },
		setup(__props) {
			let props = __props;
			let label = (0, vendor.Rt)(() => props.device === "desktop" ? "来自电脑端" : "来自手机端");
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("span", {
				title: label.value,
				"aria-label": label.value,
				"data-source-device": __props.device,
				role: "img"
			}, [((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(__props.device === "desktop" ? (0, vendor.Sn)(vendor.R) : (0, vendor.Sn)(vendor.D)), {
				size: 16,
				"aria-hidden": "true"
			}))], 8, _hoisted_1$33));
		}
	});
	var _hoisted_1$32 = { class: "search-editor-row flex items-center gap-2" };
	var _hoisted_2$21 = { class: "search-box flex flex-1 items-center" };
	var _hoisted_3$16 = [
		"placeholder",
		"aria-expanded",
		"aria-controls",
		"aria-activedescendant"
	];
	var _hoisted_4$15 = {
		key: 0,
		class: "tag-suggestions"
	};
	var _hoisted_5$14 = {
		key: 0,
		class: "flex items-center justify-between gap-2 px-2.5 text-xs text-muted"
	};
	var _hoisted_6$12 = ["id", "aria-label"];
	var _hoisted_7$11 = [
		"id",
		"aria-selected",
		"onClick"
	];
	var _hoisted_8$10 = {
		key: 0,
		class: "flex items-center gap-2.5"
	};
	var _hoisted_9$9 = {
		key: 1,
		class: "tag-suggestions tag-suggestion-status"
	};
	var _hoisted_10$8 = {
		key: 2,
		class: "px-2.5 pt-5 text-muted"
	};
	var TagSearchBox_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "TagSearchBox",
		props: /*@__PURE__*/ (0, vendor.Yt)({
			completeTags: { type: Function },
			placeholder: {}
		}, {
			modelValue: { required: !0 },
			modelModifiers: {}
		}),
		emits: /*@__PURE__*/ (0, vendor.Yt)([
			"add",
			"load",
			"search",
			"selectHistory"
		], ["update:modelValue"]),
		setup(__props, { expose: __expose, emit: __emit }) {
			let searchHistory = useSearchHistoryStore();
			let { recent, error: historyError, clearing } = (0, vendor.Tt)(searchHistory);
			let props = __props;
			let emit = __emit;
			let query = (0, vendor.sn)(__props, "modelValue");
			let control = (0, vendor.cn)("control");
			let list = (0, vendor.cn)("list");
			let listId = (0, vendor.on)();
			let focused = (0, vendor.yn)(!1);
			let composing = (0, vendor.yn)(!1);
			let dismissed = (0, vendor.yn)(!1);
			let confirmClearHistory = (0, vendor.yn)(!1);
			let caret = (0, vendor.yn)(0);
			let activeIndex = (0, vendor.yn)(-1);
			__expose({ focus: () => control.value?.focus({ preventScroll: !0 }) });
			let canSuggest = (0, vendor.Rt)(() => focused.value && !composing.value && !dismissed.value);
			let historyOptions = (0, vendor.Rt)(() => !query.value.trim() && !composing.value ? recent.value : []);
			let { suggestions, remotePending, loading, failed } = useTagSuggestions(query, caret, (0, vendor.Rt)(() => canSuggest.value && !historyOptions.value.length), () => props.completeTags);
			let options = (0, vendor.Rt)(() => historyOptions.value.length ? historyOptions.value : suggestions.value);
			let optionCount = (0, vendor.Rt)(() => options.value.length);
			let activeId = (0, vendor.Rt)(() => activeIndex.value >= 0 && activeIndex.value < optionCount.value ? listId + "-" + activeIndex.value : void 0);
			(0, vendor.ln)(options, () => {
				activeIndex.value = -1;
			});
			function readCaret() {
				caret.value = control.value?.selectionStart ?? query.value.length;
			}
			function onFocus() {
				focused.value = !0;
				dismissed.value = !1;
				readCaret();
				emit("load");
			}
			function retryTags() {
				control.value?.focus({ preventScroll: !0 });
				emit("load");
			}
			function onBlur(event) {
				if (event.currentTarget instanceof Element && event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
				focused.value = !1;
			}
			function reopenOptions() {
				dismissed.value = !1;
				readCaret();
			}
			function clearSearch() {
				query.value = "";
				control.value?.focus({ preventScroll: !0 });
				reopenOptions();
			}
			async function closeClearHistory() {
				confirmClearHistory.value = !1;
				await (0, vendor.Zt)();
				control.value?.focus({ preventScroll: !0 });
			}
			async function clearHistory() {
				await searchHistory.clear() && await closeClearHistory();
			}
			function choose(option) {
				"term" in option ? emit("selectHistory", option.term) : emit("add", option.query);
			}
			function onKeydown(event) {
				if (composing.value || event.isComposing) return;
				let count = optionCount.value;
				let canDismiss = remotePending.value || suggestions.value.length;
				if (event.key === "Escape" && canDismiss) {
					event.preventDefault();
					dismissed.value = !0;
				} else if (count && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
					event.preventDefault();
					let step = event.key === "ArrowDown" ? 1 : -1;
					let current = activeIndex.value;
					activeIndex.value = current < 0 && step < 0 ? count - 1 : (current + step + count) % count;
					list.value?.children[activeIndex.value]?.scrollIntoView({ block: "nearest" });
				} else if (event.key === "Enter") {
					let option = options.value[activeIndex.value];
					if (option) {
						event.preventDefault();
						choose(option);
					} else if (!query.value.trim()) {
						event.preventDefault();
						emit("search");
					}
				}
			}
			function submit() {
				!composing.value && query.value.trim() && emit("add", query.value);
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("form", {
				class: "search-form relative min-w-0",
				role: "search",
				onFocusout: onBlur,
				onSubmit: (0, vendor.Ft)(submit, ["prevent"])
			}, [
				(0, vendor.zt)("div", _hoisted_1$32, [(0, vendor.zt)("div", _hoisted_2$21, [
					(0, vendor.fn)((0, vendor.zt)("input", {
						ref_key: "control",
						ref: control,
						"onUpdate:modelValue": _cache[0] ||= ($event) => query.value = $event,
						type: "search",
						role: "combobox",
						placeholder: __props.placeholder,
						"aria-label": "搜索画廊或标签",
						"aria-autocomplete": "list",
						"aria-expanded": optionCount.value > 0,
						"aria-controls": optionCount.value ? (0, vendor.Sn)(listId) : void 0,
						"aria-activedescendant": activeId.value,
						autofocus: "",
						autocomplete: "off",
						enterkeyhint: "enter",
						onFocus,
						onInput: reopenOptions,
						onClick: reopenOptions,
						onSelect: readCaret,
						onKeyup: readCaret,
						onKeydown,
						onCompositionstart: _cache[1] ||= ($event) => composing.value = !0,
						onCompositionend: _cache[2] ||= ($event) => composing.value = !1
					}, null, 40, _hoisted_3$16), [[vendor.Mt, query.value]]),
					query.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
						key: 0,
						appearance: "icon",
						class: "search-clear",
						label: "清除搜索内容",
						tooltip: "",
						onClick: clearSearch,
						icon: (0, vendor.Sn)(vendor.b),
						"icon-size": 16
					}, null, 8, ["icon"])) : (0, vendor.Vt)("", !0),
					(0, vendor.Gt)(Button_default, {
						appearance: "icon",
						type: "submit",
						label: "添加条件",
						tooltip: "",
						disabled: !query.value.trim(),
						onMousedown: _cache[3] ||= (0, vendor.Ft)(() => {}, ["prevent"]),
						icon: (0, vendor.Sn)(vendor.N)
					}, null, 8, ["disabled", "icon"])
				]), (0, vendor.in)(_ctx.$slots, "actions")]),
				(0, vendor.in)(_ctx.$slots, "default"),
				optionCount.value ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_4$15, [historyOptions.value.length ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_5$14, [_cache[8] ||= (0, vendor.zt)("span", null, "最近搜索", -1), (0, vendor.Gt)(Button_default, {
					appearance: "plain",
					class: "min-h-11 rounded-md px-2 hover:bg-panel",
					"aria-haspopup": "dialog",
					onMousedown: _cache[4] ||= (0, vendor.Ft)(() => {}, ["prevent"]),
					onClick: _cache[5] ||= ($event) => confirmClearHistory.value = !0,
					text: "清空历史"
				})])) : (0, vendor.Vt)("", !0), (0, vendor.zt)("ul", {
					id: (0, vendor.Sn)(listId),
					ref_key: "list",
					ref: list,
					class: "m-0 list-none p-0",
					role: "listbox",
					"aria-label": historyOptions.value.length ? "最近搜索" : "标签联想"
				}, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(options.value, (option, index) => ((0, vendor.tn)(), (0, vendor.Ht)("li", {
					id: (0, vendor.Sn)(listId) + "-" + index,
					key: "term" in option ? option.term : option.key,
					role: "option",
					"aria-selected": index === activeIndex.value,
					onMousedown: _cache[6] ||= (0, vendor.Ft)(() => {}, ["prevent"]),
					onClick: ($event) => choose(option)
				}, ["term" in option ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_8$10, [option.sourceDevice ? ((0, vendor.tn)(), (0, vendor.Bt)(DeviceSourceIcon_default, {
					key: 0,
					class: "shrink-0 text-muted",
					device: option.sourceDevice
				}, null, 8, ["device"])) : ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.j), {
					key: 1,
					size: 16,
					class: "shrink-0 text-muted",
					"aria-hidden": "true"
				})), (0, vendor.zt)("span", null, (0, vendor.Tn)(option.term), 1)])) : ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 1 }, [(0, vendor.zt)("span", null, (0, vendor.Tn)(option.label), 1), (0, vendor.zt)("small", null, (0, vendor.Tn)(option.key), 1)], 64))], 40, _hoisted_7$11))), 128))], 8, _hoisted_6$12)])) : canSuggest.value && query.value.trim() && ((0, vendor.Sn)(loading) || (0, vendor.Sn)(failed)) ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_9$9, [(0, vendor.Gt)(Message_default, { text: (0, vendor.Sn)(loading) ? "正在加载标签词库…" : "标签词库加载失败" }, null, 8, ["text"]), (0, vendor.Sn)(failed) && !(0, vendor.Sn)(loading) ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
					key: 0,
					appearance: "compact",
					onMousedown: _cache[7] ||= (0, vendor.Ft)(() => {}, ["prevent"]),
					onClick: retryTags,
					text: "重试"
				})) : (0, vendor.Vt)("", !0)])) : !query.value.trim() && !(0, vendor.Sn)(recent).length && !(0, vendor.Sn)(historyError) ? ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_10$8, "还没有搜索记录")) : (0, vendor.Vt)("", !0),
				(0, vendor.Sn)(historyError) && !confirmClearHistory.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 3,
					class: "px-2.5 pt-2 text-muted",
					text: (0, vendor.Sn)(historyError)
				}, null, 8, ["text"])) : (0, vendor.Vt)("", !0),
				confirmClearHistory.value ? ((0, vendor.tn)(), (0, vendor.Bt)(ConfirmationDialog_default, {
					key: 4,
					title: "清空搜索历史？",
					message: "将删除所有最近的搜索记录。",
					"confirm-label": "清空",
					busy: (0, vendor.Sn)(clearing),
					error: (0, vendor.Sn)(historyError),
					onCancel: closeClearHistory,
					onConfirm: clearHistory
				}, null, 8, ["busy", "error"])) : (0, vendor.Vt)("", !0)
			], 32));
		}
	});
	var _hoisted_1$31 = {
		key: 0,
		class: "sticky top-0 z-3 flex items-center gap-2 border-b border-line bg-surface py-1.5 pt-[max(6px,env(safe-area-inset-top))] pr-[max(16px,env(safe-area-inset-right))] pl-[max(12px,env(safe-area-inset-left))]"
	};
	var _hoisted_2$20 = {
		key: 0,
		class: "my-3"
	};
	var _hoisted_3$15 = { class: "mb-2 flex items-center justify-between gap-2 px-2.5 text-xs text-muted" };
	var _hoisted_4$14 = {
		class: "m-0 flex list-none flex-wrap gap-2 p-0",
		"aria-labelledby": "better-eh-search-conditions"
	};
	var _hoisted_5$13 = { class: "min-w-0 wrap-anywhere" };
	var GallerySearchPanel_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GallerySearchPanel",
		props: {
			query: {},
			desktop: { type: Boolean },
			completeTags: { type: Function }
		},
		emits: [
			"close",
			"loadTags",
			"search"
		],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let panel = (0, vendor.cn)("panel");
			let searchBox = (0, vendor.cn)("searchBox");
			let draft = (0, vendor.yn)("");
			let conditions = (0, vendor.yn)(searchTokens(props.query).map(({ text }) => text));
			let canSearch = (0, vendor.Rt)(() => !!(conditions.value.length || draft.value.trim() || props.query));
			let confirmClear = (0, vendor.yn)(!1);
			let viewport = window.visualViewport;
			(0, vendor.u)(viewport, ["resize", "scroll"], fitViewport);
			(0, vendor.$t)(fitViewport);
			function fitViewport() {
				let element = panel.value?.element;
				if (props.desktop || !element || !viewport) return;
				let scale = viewport.scale;
				element.style.setProperty("--search-height", `${viewport.height * scale}px`);
				element.style.setProperty("--search-top", scale <= 1.01 ? `${viewport.offsetTop}px` : "0px");
			}
			function addConditions(query) {
				let added = searchTokens(query).map(({ text }) => text);
				conditions.value = [...conditions.value, ...added];
				draft.value = "";
			}
			function restoreHistory(query) {
				conditions.value = searchTokens(query).map(({ text }) => text);
				draft.value = "";
			}
			function removeCondition(index) {
				conditions.value = conditions.value.filter((_, position) => position !== index);
			}
			async function clearConditions() {
				confirmClear.value = !1;
				conditions.value = [];
				await (0, vendor.Zt)();
				searchBox.value?.focus();
			}
			function search() {
				if (!canSearch.value) return;
				emit("search", [...conditions.value, draft.value.trim()].filter(Boolean).join(" "));
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(Dialog_default, {
				id: "better-eh-gallery-search",
				ref_key: "panel",
				ref: panel,
				class: (0, vendor.Cn)(__props.desktop ? "search-panel-desktop" : "search-panel-mobile"),
				"aria-label": __props.desktop ? "搜索画廊" : void 0,
				"aria-labelledby": __props.desktop ? void 0 : "better-eh-gallery-search-title",
				"close-on-backdrop": __props.desktop,
				onDismiss: _cache[7] ||= ($event) => emit("close")
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.zt)("div", { class: (0, vendor.Cn)({ "search-panel-mobile-content": !__props.desktop }) }, [__props.desktop ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_1$31, [
					(0, vendor.Gt)(Button_default, {
						appearance: "icon",
						label: "返回",
						onClick: _cache[0] ||= ($event) => emit("close"),
						icon: (0, vendor.Sn)(vendor.bt),
						"icon-size": 22
					}, null, 8, ["icon"]),
					_cache[8] ||= (0, vendor.zt)("h2", {
						id: "better-eh-gallery-search-title",
						class: "grow text-[17px] font-[650]"
					}, "搜索画廊", -1),
					(0, vendor.Gt)(Button_default, {
						class: "min-h-11 px-4",
						variant: "primary",
						disabled: !canSearch.value,
						onClick: search,
						text: "搜索"
					}, null, 8, ["disabled"])
				])), (0, vendor.Gt)(TagSearchBox_default, {
					ref_key: "searchBox",
					ref: searchBox,
					modelValue: draft.value,
					"onUpdate:modelValue": _cache[4] ||= ($event) => draft.value = $event,
					class: (0, vendor.Cn)(__props.desktop ? "shell pb-4" : "pt-3 pr-[max(16px,env(safe-area-inset-right))] pb-[max(16px,env(safe-area-inset-bottom))] pl-[max(16px,env(safe-area-inset-left))]"),
					"complete-tags": __props.completeTags,
					placeholder: conditions.value.length ? "添加更多条件" : "输入关键词或标签",
					onLoad: _cache[5] ||= ($event) => emit("loadTags"),
					onAdd: addConditions,
					onSearch: search,
					onSelectHistory: restoreHistory
				}, (0, vendor.Ut)({
					default: (0, vendor.dn)(() => [conditions.value.length ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_2$20, [(0, vendor.zt)("div", _hoisted_3$15, [_cache[9] ||= (0, vendor.zt)("h3", {
						id: "better-eh-search-conditions",
						class: "font-medium"
					}, "搜索条件", -1), (0, vendor.Gt)(Button_default, {
						appearance: "plain",
						class: "min-h-11 rounded-md px-2 hover:bg-panel",
						label: "清空全部搜索条件",
						"aria-haspopup": "dialog",
						onMousedown: _cache[2] ||= (0, vendor.Ft)(() => {}, ["prevent"]),
						onClick: _cache[3] ||= ($event) => confirmClear.value = !0,
						text: "清空全部"
					})]), (0, vendor.zt)("ul", _hoisted_4$14, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(conditions.value, (term, index) => ((0, vendor.tn)(), (0, vendor.Ht)("li", {
						key: index,
						class: "max-w-full min-w-0"
					}, [(0, vendor.Gt)(Button_default, {
						appearance: "plain",
						class: "search-condition flex min-h-11 max-w-full touch-manipulation items-center gap-2 rounded-xl text-left text-[13px] font-[550]",
						label: "移除 " + term,
						onClick: ($event) => removeCondition(index)
					}, {
						default: (0, vendor.dn)(() => [(0, vendor.zt)("span", _hoisted_5$13, (0, vendor.Tn)(term), 1), (0, vendor.Gt)((0, vendor.Sn)(vendor.b), {
							size: 16,
							class: "shrink-0 text-muted",
							"aria-hidden": "true"
						})]),
						_: 2
					}, 1032, ["label", "onClick"])]))), 128))])])) : (0, vendor.Vt)("", !0)]),
					_: 2
				}, [__props.desktop ? {
					name: "actions",
					fn: (0, vendor.dn)(() => [(0, vendor.Gt)(Button_default, {
						variant: "primary",
						disabled: !canSearch.value,
						onClick: search,
						text: "搜索"
					}, null, 8, ["disabled"]), (0, vendor.Gt)(Button_default, {
						appearance: "icon",
						label: "关闭搜索",
						tooltip: "",
						onClick: _cache[1] ||= ($event) => emit("close"),
						icon: (0, vendor.Sn)(vendor.b)
					}, null, 8, ["icon"])]),
					key: "0"
				} : void 0]), 1032, [
					"modelValue",
					"class",
					"complete-tags",
					"placeholder"
				])], 2), confirmClear.value ? ((0, vendor.tn)(), (0, vendor.Bt)(ConfirmationDialog_default, {
					key: 0,
					title: "清空全部搜索条件？",
					message: "将移除所有已添加的标签。",
					"confirm-label": "清空",
					busy: !1,
					error: "",
					onCancel: _cache[6] ||= ($event) => confirmClear.value = !1,
					onConfirm: clearConditions
				})) : (0, vendor.Vt)("", !0)]),
				_: 1
			}, 8, [
				"class",
				"aria-label",
				"aria-labelledby",
				"close-on-backdrop"
			]));
		}
	});
	var _hoisted_1$30 = {
		class: "site-nav grid gap-1",
		"aria-label": "站点导航"
	};
	var _hoisted_2$19 = [
		"data-section",
		"href",
		"aria-current",
		"onClick"
	];
	var SiteNavLinks_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "SiteNavLinks",
		props: {
			items: {},
			currentUrl: {}
		},
		emits: ["select"],
		setup(__props, { emit: __emit }) {
			let emit = __emit;
			let icons = {
				home: vendor.J,
				watched: vendor.tt,
				popular: vendor.$,
				torrents: vendor.it,
				favorites: vendor.Y,
				settings: vendor.O,
				uploads: vendor.x,
				tags: vendor.C,
				history: vendor.j,
				books: vendor.Z,
				later: vendor.ht,
				"sync-settings": vendor.ot
			};
			function isCurrent(href, currentUrl) {
				let target = new URL(href);
				return target.origin === currentUrl.origin && target.pathname.replace(/\/$/, "") === currentUrl.pathname.replace(/\/$/, "") && Array.from(target.searchParams).every(([key, value]) => (currentUrl.searchParams.get(key) ?? "") === value) && (target.hash.startsWith("#better-eh-") || currentUrl.hash.startsWith("#better-eh-") ? target.hash === currentUrl.hash : !0);
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("nav", _hoisted_1$30, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(__props.items, (item) => ((0, vendor.tn)(), (0, vendor.Ht)("a", {
				key: item.id,
				class: "site-nav-link",
				"data-section": item.id,
				href: item.href,
				"aria-current": isCurrent(item.href, __props.currentUrl) ? "page" : void 0,
				onClick: ($event) => emit("select", $event, item)
			}, [
				((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(icons[item.id] ?? (0, vendor.Sn)(vendor.at)), {
					size: 18,
					"aria-hidden": "true"
				})),
				(0, vendor.zt)("span", null, (0, vendor.Tn)(item.label), 1),
				item.native ? ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.vt), {
					key: 0,
					class: "site-nav-native opacity-[.72]",
					size: 14,
					"aria-hidden": "true"
				})) : (0, vendor.Vt)("", !0)
			], 8, _hoisted_2$19))), 128))]));
		}
	});
	var _hoisted_1$29 = { class: "site-menu-panel" };
	var _hoisted_2$18 = { class: "site-menu-header" };
	var SiteMenu_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "SiteMenu",
		props: {
			items: {},
			open: { type: Boolean },
			currentUrl: {}
		},
		emits: ["close", "select"],
		setup(__props, { emit: __emit }) {
			let emit = __emit;
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(Dialog_default, {
				id: "better-eh-site-menu",
				open: __props.open,
				class: "site-menu",
				"aria-labelledby": "better-eh-site-menu-title",
				onDismiss: _cache[2] ||= ($event) => emit("close")
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.zt)("div", _hoisted_1$29, [(0, vendor.zt)("div", _hoisted_2$18, [_cache[3] ||= (0, vendor.zt)("h2", {
					id: "better-eh-site-menu-title",
					class: "text-[16px] font-[650]"
				}, "站点导航", -1), (0, vendor.Gt)(Button_default, {
					appearance: "icon",
					label: "关闭站点导航",
					autofocus: "",
					onClick: _cache[0] ||= ($event) => emit("close"),
					icon: (0, vendor.Sn)(vendor.b)
				}, null, 8, ["icon"])]), (0, vendor.Gt)(SiteNavLinks_default, {
					items: __props.items,
					"current-url": __props.currentUrl,
					onSelect: _cache[1] ||= (event, item) => emit("select", event, item)
				}, null, 8, ["items", "current-url"])])]),
				_: 1
			}, 8, ["open"]));
		}
	});
	var _hoisted_1$28 = {
		key: 0,
		class: "site-sidebar"
	};
	var AppNavigation_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "AppNavigation",
		props: {
			routing: {},
			searchPanel: {},
			completeTags: { type: Function },
			visible: { type: Boolean },
			desktop: { type: Boolean },
			isReader: { type: Boolean },
			readerTitle: {},
			busy: { type: Boolean },
			refreshBlocked: { type: Boolean },
			refreshing: { type: Boolean },
			openingNative: { type: Boolean },
			canBookmark: { type: Boolean },
			savedForLater: { type: Boolean },
			bookmarksBusy: { type: Boolean }
		},
		emits: ["navigate", "toggleBookmark"],
		setup(__props, { expose: __expose, emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let { search, searchOpen, openSearch, closeSearch, loadTags, submitSearch } = props.searchPanel;
			let { home, nativeHref, navigationItems, activeUrl, back, goBack, refreshPage } = props.routing;
			let header = (0, vendor.cn)("header");
			let menuOpen = (0, vendor.yn)(!1);
			let smallReaderHeader = (0, vendor.p)("(max-width: 480px)");
			let wideReader = (0, vendor.Rt)(() => props.desktop && props.isReader);
			let compactSearch = (0, vendor.Rt)(() => !props.desktop);
			function closeSiteMenu() {
				menuOpen.value = !1;
			}
			function selectSection(event, item) {
				if (!isPrimaryClick(event)) return;
				closeSiteMenu();
				item.native || emit("navigate", event, item.href);
			}
			(0, vendor.ln)(() => props.isReader, (reading) => {
				reading && closeSiteMenu();
			}, { immediate: !0 });
			(0, vendor.ln)(() => props.desktop, (wide) => {
				wide && closeSiteMenu();
			});
			__expose({
				searchIcon: () => header.value?.searchIcon(),
				focusSearchToggle: () => header.value?.focusSearchToggle(),
				focusNavigation: () => header.value?.focusNavigation()
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [
				(0, vendor.fn)((0, vendor.Gt)(AppHeader_default, {
					ref_key: "header",
					ref: header,
					search: (0, vendor.Sn)(search),
					"search-open": (0, vendor.Sn)(searchOpen),
					home: (0, vendor.Sn)(home),
					back: (0, vendor.Sn)(back),
					"has-navigation": (0, vendor.Sn)(navigationItems).length > 0,
					"menu-open": menuOpen.value,
					"compact-search": compactSearch.value,
					"wide-reader": wideReader.value,
					"small-reader-header": (0, vendor.Sn)(smallReaderHeader),
					"is-reader": __props.isReader,
					"reader-title": __props.readerTitle,
					busy: __props.busy,
					"refresh-blocked": __props.refreshBlocked,
					"refreshing-content": __props.refreshing,
					"native-href": (0, vendor.Sn)(nativeHref),
					"opening-native": __props.openingNative,
					"can-bookmark": __props.canBookmark,
					"saved-for-later": __props.savedForLater,
					"bookmarks-busy": __props.bookmarksBusy,
					onNavigate: _cache[0] ||= (event, href) => emit("navigate", event, href),
					onGoBack: (0, vendor.Sn)(goBack),
					onOpenSiteMenu: _cache[1] ||= ($event) => menuOpen.value = !0,
					onOpenSearch: _cache[2] ||= ($event) => (0, vendor.Sn)(openSearch)(),
					onRefresh: (0, vendor.Sn)(refreshPage),
					onToggleBookmark: _cache[3] ||= ($event) => emit("toggleBookmark", $event)
				}, {
					default: (0, vendor.dn)(() => [(0, vendor.Sn)(searchOpen) ? ((0, vendor.tn)(), (0, vendor.Bt)(GallerySearchPanel_default, {
						key: 0,
						query: (0, vendor.Sn)(search),
						desktop: !compactSearch.value,
						"complete-tags": __props.completeTags,
						onClose: (0, vendor.Sn)(closeSearch),
						onLoadTags: (0, vendor.Sn)(loadTags),
						onSearch: (0, vendor.Sn)(submitSearch)
					}, null, 8, [
						"query",
						"desktop",
						"complete-tags",
						"onClose",
						"onLoadTags",
						"onSearch"
					])) : (0, vendor.Vt)("", !0)]),
					_: 1
				}, 8, [
					"search",
					"search-open",
					"home",
					"back",
					"has-navigation",
					"menu-open",
					"compact-search",
					"wide-reader",
					"small-reader-header",
					"is-reader",
					"reader-title",
					"busy",
					"refresh-blocked",
					"refreshing-content",
					"native-href",
					"opening-native",
					"can-bookmark",
					"saved-for-later",
					"bookmarks-busy",
					"onGoBack",
					"onRefresh"
				]), [[vendor.Nt, __props.visible]]),
				(0, vendor.Sn)(navigationItems).length ? (0, vendor.fn)(((0, vendor.tn)(), (0, vendor.Ht)("aside", _hoisted_1$28, [(0, vendor.Gt)(SiteNavLinks_default, {
					items: (0, vendor.Sn)(navigationItems),
					"current-url": (0, vendor.Sn)(activeUrl),
					onSelect: selectSection
				}, null, 8, ["items", "current-url"])], 512)), [[vendor.Nt, __props.visible]]) : (0, vendor.Vt)("", !0),
				(0, vendor.Sn)(navigationItems).length ? ((0, vendor.tn)(), (0, vendor.Bt)(SiteMenu_default, {
					key: 1,
					open: menuOpen.value,
					items: (0, vendor.Sn)(navigationItems),
					"current-url": (0, vendor.Sn)(activeUrl),
					onClose: closeSiteMenu,
					onSelect: selectSection
				}, null, 8, [
					"open",
					"items",
					"current-url"
				])) : (0, vendor.Vt)("", !0)
			], 64));
		}
	});
	var pageContentKey = Symbol("page content");
	var _hoisted_1$27 = { class: "grow" };
	var AppPageContent_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "AppPageContent",
		props: {
			navigation: {},
			routing: {},
			library: {},
			readerUi: {},
			gallerySearch: {},
			syncSettings: {},
			loadReaderImage: { type: Function },
			viewport: {},
			preserveEdgePosition: { type: Function },
			nativeLink: { type: Function },
			active: { type: Boolean },
			desktop: { type: Boolean },
			busy: { type: Boolean }
		},
		emits: ["navigate"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let { page, failure, retryNavigation } = props.navigation;
			let { readingGallery } = props.library;
			let { readerSeekFailure } = props.readerUi;
			let { sectionErrors } = (0, vendor.Tt)(useReadingLibraryStore());
			let libraryError = (0, vendor.Rt)(() => sectionErrors.value.progress ?? sectionErrors.value.later);
			(0, vendor.nn)(pageContentKey, {
				props,
				openLink: (event, href) => emit("navigate", event, href)
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [
				(0, vendor.Sn)(failure) && !(0, vendor.Sn)(readerSeekFailure) ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 0,
					as: "div",
					type: "error",
					variant: "notice",
					class: "flex flex-wrap items-center gap-3"
				}, {
					default: (0, vendor.dn)(() => [
						(0, vendor.zt)("span", _hoisted_1$27, (0, vendor.Tn)((0, vendor.Sn)(failure).message), 1),
						(0, vendor.Gt)(Button_default, {
							appearance: "compact",
							onClick: (0, vendor.Sn)(retryNavigation),
							text: "重试"
						}, null, 8, ["onClick"]),
						__props.nativeLink ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
							key: 0,
							appearance: "compact",
							href: __props.nativeLink((0, vendor.Sn)(failure).url),
							text: "打开原站"
						}, null, 8, ["href"])) : (0, vendor.Vt)("", !0)
					]),
					_: 1
				})) : (0, vendor.Vt)("", !0),
				((0, vendor.Sn)(page).kind === "catalog" || (0, vendor.Sn)(readingGallery)) && libraryError.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 1,
					variant: "notice",
					text: libraryError.value
				}, null, 8, ["text"])) : (0, vendor.Vt)("", !0),
				(0, vendor.Gt)((0, vendor.Sn)(vendor.s))
			], 64));
		}
	});
	function useThumbnailBatch(read) {
		let previews = (0, vendor.vn)(/* @__PURE__ */ new Map());
		let request;
		function cancel() {
			request?.abort();
			request = void 0;
		}
		(0, vendor.mn)(cancel);
		async function load(chapter, index, done) {
			if (request || previews.get(chapter)?.has(index)) return;
			let controller = new AbortController();
			request = controller;
			let success = !1;
			try {
				let items = await read(chapter, index, controller.signal);
				if (controller.signal.aborted) return;
				let batch = new Map(previews.get(chapter));
				batch.set(index, void 0);
				for (let item of items) item.image && batch.set(item.index, item);
				previews.set(chapter, batch);
				success = !0;
			} catch {} finally {
				if (controller === request) {
					request = void 0;
					done(success);
				}
			}
		}
		return {
			previews,
			load,
			cancel
		};
	}
	var galleryImageLoaderKey = Symbol("gallery image loader");
	var urls = /* @__PURE__ */ new WeakMap();
	function retainGalleryImageUrl(image) {
		let entry = urls.get(image) ?? {
			url: URL.createObjectURL(image),
			readers: 0
		};
		urls.set(image, entry);
		entry.readers++;
		return {
			url: entry.url,
			release() {
				if (--entry.readers === 0) {
					URL.revokeObjectURL(entry.url);
					urls.delete(image);
				}
			}
		};
	}
	function useCachedImage() {
		let source = (0, vendor.yn)();
		let showPreview = (0, vendor.yn)(!1);
		let unavailable = (0, vendor.yn)(!1);
		let origin;
		let cacheImage;
		async function load(url, read) {
			origin = url;
			cacheImage = void 0;
			unavailable.value = !1;
			showPreview.value = !read;
			source.value = read ? void 0 : url;
			if (!read || !url) return;
			let request = new AbortController();
			let objectUrl;
			(0, vendor.hn)(() => {
				request.abort();
				objectUrl?.release();
			});
			let result = await read(request.signal, () => {
				request.signal.aborted || (showPreview.value = !0);
			}).catch(() => void 0);
			if (request.signal.aborted) return;
			objectUrl = result && retainGalleryImageUrl(result.image);
			cacheImage = result?.cache;
			objectUrl || (showPreview.value = !0);
			source.value = objectUrl?.url ?? url;
		}
		function loaded() {
			cacheImage?.();
			cacheImage = void 0;
		}
		function failed() {
			if (!source.value) return;
			cacheImage = void 0;
			if (source.value !== origin) {
				showPreview.value = !0;
				source.value = origin;
			} else unavailable.value = !0;
		}
		return {
			source,
			unavailable,
			showPreview,
			load,
			loaded,
			failed
		};
	}
	function useGalleryImage(image, target, eager, galleryPage, cover) {
		let loadImage = (0, vendor.Jt)(galleryImageLoaderKey, void 0);
		let { source, unavailable, load, loaded, failed } = useCachedImage();
		let visible = (0, vendor.yn)(!1);
		if (loadImage) {
			let { stop, isSupported } = (0, vendor.d)(target, ([entry]) => {
				if (entry?.isIntersecting) {
					visible.value = !0;
					stop();
				}
			}, { rootMargin: "240px" });
			visible.value = !isSupported.value;
		}
		(0, vendor.ln)([
			image,
			() => !loadImage || eager() || visible.value,
			() => galleryPage?.(),
			() => cover?.()
		], ([url, ready, galleryPageHref, coverHref]) => {
			if (!ready || !url || !loadImage) return load(ready ? url : void 0);
			return load(url, (signal) => loadImage(url, signal, galleryPageHref, coverHref));
		}, { immediate: !0 });
		return {
			source,
			loaded,
			failed,
			unavailable
		};
	}
	var _hoisted_1$26 = {
		key: 0,
		class: "muted grid h-full place-items-center",
		"aria-hidden": "true"
	};
	var _hoisted_2$17 = ["src"];
	var _hoisted_3$14 = ["src", "loading"];
	var _hoisted_4$13 = {
		key: 3,
		class: "muted grid h-full place-items-center"
	};
	var ThumbnailTile_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "ThumbnailTile",
		props: {
			thumb: {},
			fill: { type: Boolean }
		},
		setup(__props) {
			let props = __props;
			let tile = (0, vendor.cn)("tile");
			let { width, height } = (0, vendor.l)(tile);
			let { source, loaded, failed, unavailable } = useGalleryImage(() => props.thumb.image, tile, () => !!props.fill, () => props.thumb.galleryPageHref);
			let crop = (0, vendor.Rt)(() => {
				let sprite = props.thumb.sprite;
				if (!sprite) return;
				let scale = Math.min(width.value / sprite.width, height.value / sprite.height);
				return {
					width: sprite.width + "px",
					height: sprite.height + "px",
					left: (width.value - sprite.width * scale) / 2 + "px",
					top: (height.value - sprite.height * scale) / 2 + "px",
					transform: "scale(" + scale + ")"
				};
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("div", {
				ref_key: "tile",
				ref: tile,
				class: (0, vendor.Cn)(["thumbnail-image relative overflow-hidden bg-panel", __props.fill ? "size-full" : "aspect-[4/5]"])
			}, [(0, vendor.Sn)(unavailable) && !__props.fill ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_1$26, [(0, vendor.Gt)((0, vendor.Sn)(vendor.q), { size: 18 })])) : crop.value ? ((0, vendor.tn)(), (0, vendor.Ht)("span", {
				key: 1,
				class: "thumbnail-sprite absolute origin-top-left overflow-hidden",
				style: (0, vendor.wn)(crop.value)
			}, [(0, vendor.Sn)(source) && __props.thumb.sprite ? ((0, vendor.tn)(), (0, vendor.Ht)("img", {
				key: 0,
				class: "absolute max-w-none",
				src: (0, vendor.Sn)(source),
				style: (0, vendor.wn)({
					left: __props.thumb.sprite.x + "px",
					top: __props.thumb.sprite.y + "px"
				}),
				alt: "",
				decoding: "async",
				onLoad: _cache[0] ||= (...args) => (0, vendor.Sn)(loaded) && (0, vendor.Sn)(loaded)(...args),
				onError: _cache[1] ||= (...args) => (0, vendor.Sn)(failed) && (0, vendor.Sn)(failed)(...args)
			}, null, 44, _hoisted_2$17)) : (0, vendor.Vt)("", !0)], 4)) : __props.thumb.image ? ((0, vendor.tn)(), (0, vendor.Ht)("img", {
				key: 2,
				class: "size-full object-contain",
				src: (0, vendor.Sn)(source),
				alt: "",
				loading: __props.fill ? "eager" : "lazy",
				decoding: "async",
				onLoad: _cache[2] ||= (...args) => (0, vendor.Sn)(loaded) && (0, vendor.Sn)(loaded)(...args),
				onError: _cache[3] ||= (...args) => (0, vendor.Sn)(failed) && (0, vendor.Sn)(failed)(...args)
			}, null, 40, _hoisted_3$14)) : ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_4$13, (0, vendor.Tn)(__props.thumb.index), 1))], 2));
		}
	});
	var _hoisted_1$25 = {
		id: "better-eh-reader-progress",
		class: "reader-progress"
	};
	var _hoisted_2$16 = ["onKeydown"];
	var _hoisted_3$13 = { class: "reader-chapters-header" };
	var _hoisted_4$12 = { class: "reader-chapter-number" };
	var _hoisted_5$12 = { class: "reader-progress-bar" };
	var _hoisted_6$11 = {
		key: 0,
		class: "reader-progress-preview pointer-events-none absolute bottom-[calc(100%+16px)] z-1 w-[108px] overflow-hidden rounded-ui border border-solid border-line bg-surface shadow-lg",
		"aria-hidden": "true"
	};
	var _hoisted_7$10 = { class: "grid h-[min(132px,28dvh)] place-items-center bg-panel text-muted" };
	var _hoisted_8$9 = {
		key: 1,
		class: "text-xs"
	};
	var _hoisted_9$8 = { class: "px-2 py-1 text-center text-xs font-semibold tabular-nums" };
	var _hoisted_10$7 = [
		"max",
		"value",
		"disabled",
		"aria-valuetext"
	];
	var _hoisted_11$6 = { class: "reader-count min-w-[58px] text-center font-[650] whitespace-nowrap tabular-nums" };
	var ReaderProgress_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "ReaderProgress",
		props: /*@__PURE__*/ (0, vendor.Yt)({
			chapters: {},
			activeChapter: {},
			currentPage: {},
			totalPages: {},
			visible: { type: Boolean },
			galleryHref: {},
			pending: { type: Boolean },
			seekingReader: { type: Boolean },
			error: {},
			openChapter: { type: Function },
			loadThumbnails: { type: Function }
		}, {
			chaptersOpen: {
				type: Boolean,
				required: !0
			},
			chaptersOpenModifiers: {},
			dragging: {
				type: Boolean,
				required: !0
			},
			draggingModifiers: {}
		}),
		emits: /*@__PURE__*/ (0, vendor.Yt)([
			"retry",
			"preview",
			"cancelPreview"
		], ["update:chaptersOpen", "update:dragging"]),
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let chaptersOpen = (0, vendor.sn)(__props, "chaptersOpen");
			let dragging = (0, vendor.sn)(__props, "dragging");
			let chapterToggle = (0, vendor.cn)("chapterToggle");
			let chapterList = (0, vendor.cn)("chapterList");
			let pointer = (0, vendor.yn)();
			let disabled = (0, vendor.Rt)(() => props.totalPages < 2 || props.pending && !props.seekingReader);
			let previewPage = (0, vendor.Rt)(() => props.visible && !disabled.value && pointer.value !== void 0 ? props.currentPage : void 0);
			let progress = (0, vendor.Rt)(() => props.totalPages > 1 ? (props.currentPage - 1) / (props.totalPages - 1) : 0);
			let { previews, load, cancel } = useThumbnailBatch((...args) => props.loadThumbnails(...args));
			let thumbnails = (0, vendor.Rt)(() => previews.get(props.activeChapter));
			let thumbnail = (0, vendor.Rt)(() => previewPage.value === void 0 ? void 0 : thumbnails.value?.get(previewPage.value));
			let failedPage = (0, vendor.yn)();
			let { start: scheduleThumbnail, stop: stopThumbnail } = (0, vendor.y)(loadThumbnail, 100, { immediate: !1 });
			function loadThumbnail() {
				let index = previewPage.value;
				if (index === void 0 || failedPage.value === index) return;
				load(props.activeChapter, index, (success) => {
					success || (failedPage.value = index);
					previewPage.value !== void 0 && previewPage.value !== index && scheduleThumbnail();
				});
			}
			function startDrag(event) {
				if (disabled.value || !event.isPrimary || event.button !== 0) return;
				chaptersOpen.value = !1;
				failedPage.value = void 0;
				pointer.value = event.pointerId;
				dragging.value = !0;
			}
			function stopDrag() {
				pointer.value = void 0;
				dragging.value = !1;
				stopThumbnail();
			}
			(0, vendor.u)(window, ["pointerup", "pointercancel"], (event) => {
				event.pointerId === pointer.value && stopDrag();
			});
			(0, vendor.u)(window, "blur", stopDrag);
			(0, vendor.ln)(previewPage, (index) => {
				index === void 0 ? stopThumbnail() : scheduleThumbnail();
			});
			(0, vendor.ln)([() => props.visible, disabled], ([visible, blocked]) => {
				(!visible || blocked) && stopDrag();
			});
			(0, vendor.ln)(() => props.galleryHref, () => {
				stopDrag();
				cancel();
				previews.clear();
				failedPage.value = void 0;
			});
			(0, vendor.mn)(stopDrag);
			async function toggleChapterList() {
				chaptersOpen.value = !chaptersOpen.value;
				await (0, vendor.Zt)();
				if (chaptersOpen.value) {
					let list = chapterList.value;
					let active = list?.querySelector("[aria-current='true']");
					active && list?.scrollTo({
						top: active.offsetTop,
						behavior: "instant"
					});
				} else chapterToggle.value?.focus({ preventScroll: !0 });
			}
			async function selectReaderChapter(chapter) {
				await props.openChapter(chapter) && chaptersOpen.value && await toggleChapterList();
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_1$25, [
				__props.error ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 0,
					as: "div",
					type: "error",
					class: "reader-progress-error"
				}, {
					default: (0, vendor.dn)(() => [(0, vendor.zt)("span", null, (0, vendor.Tn)(__props.error), 1), (0, vendor.Gt)(Button_default, {
						appearance: "compact",
						onClick: _cache[0] ||= ($event) => emit("retry"),
						text: "重试"
					})]),
					_: 1
				})) : (0, vendor.Vt)("", !0),
				__props.chapters ? (0, vendor.fn)(((0, vendor.tn)(), (0, vendor.Ht)("section", {
					key: 1,
					id: "better-eh-reader-chapters",
					class: "reader-chapters",
					"aria-labelledby": "better-eh-reader-chapters-title",
					onKeydown: (0, vendor.Pt)((0, vendor.Ft)(toggleChapterList, ["stop"]), ["esc"])
				}, [(0, vendor.zt)("header", _hoisted_3$13, [_cache[3] ||= (0, vendor.zt)("h2", { id: "better-eh-reader-chapters-title" }, "章节", -1), (0, vendor.Gt)(Button_default, {
					appearance: "icon",
					label: "收起章节列表",
					"aria-controls": "better-eh-reader-chapters",
					onClick: toggleChapterList,
					icon: (0, vendor.Sn)(vendor.ft)
				}, null, 8, ["icon"])]), (0, vendor.zt)("ol", {
					ref_key: "chapterList",
					ref: chapterList,
					class: "reader-chapter-list"
				}, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(__props.chapters, (chapter, index) => ((0, vendor.tn)(), (0, vendor.Ht)("li", { key: chapter.href }, [(0, vendor.Gt)(Button_default, {
					appearance: "plain",
					"aria-current": index === __props.activeChapter ? "true" : void 0,
					disabled: __props.pending,
					onClick: ($event) => selectReaderChapter(index)
				}, {
					default: (0, vendor.dn)(() => [(0, vendor.zt)("span", _hoisted_4$12, (0, vendor.Tn)(index + 1), 1), (0, vendor.zt)("span", null, (0, vendor.Tn)(chapter.title), 1)]),
					_: 2
				}, 1032, [
					"aria-current",
					"disabled",
					"onClick"
				])]))), 128))], 512)], 40, _hoisted_2$16)), [[vendor.Nt, chaptersOpen.value]]) : (0, vendor.Vt)("", !0),
				(0, vendor.zt)("div", _hoisted_5$12, [
					(0, vendor.zt)("div", {
						class: "relative flex min-w-0 flex-1",
						style: (0, vendor.wn)({ "--reader-progress-ratio": progress.value })
					}, [previewPage.value === void 0 ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_6$11, [(0, vendor.zt)("div", _hoisted_7$10, [thumbnail.value ? ((0, vendor.tn)(), (0, vendor.Bt)(ThumbnailTile_default, {
						key: 0,
						thumb: thumbnail.value,
						fill: ""
					}, null, 8, ["thumb"])) : failedPage.value === previewPage.value || thumbnails.value?.has(previewPage.value) ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_8$9, "暂无缩略图")) : ((0, vendor.tn)(), (0, vendor.Bt)(LoadingSpinner_default, {
						key: 2,
						size: 20
					}))]), (0, vendor.zt)("div", _hoisted_9$8, (0, vendor.Tn)(previewPage.value) + " / " + (0, vendor.Tn)(__props.totalPages) + " 页 ", 1)])), (0, vendor.zt)("input", {
						type: "range",
						min: "1",
						max: Math.max(1, __props.totalPages),
						value: __props.currentPage,
						disabled: disabled.value,
						"aria-label": "阅读进度",
						"aria-valuetext": `第 ${__props.currentPage} 页${__props.totalPages ? `，共 ${__props.totalPages} 页` : ""}`,
						onInput: _cache[1] ||= ($event) => emit("preview", $event),
						onPointerdown: startDrag,
						onPointercancel: _cache[2] ||= ($event) => emit("cancelPreview")
					}, null, 40, _hoisted_10$7)], 4),
					(0, vendor.zt)("output", _hoisted_11$6, (0, vendor.Tn)(__props.currentPage) + " / " + (0, vendor.Tn)(__props.totalPages || "—") + " 页", 1),
					__props.chapters ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
						key: 0,
						appearance: "icon",
						ref_key: "chapterToggle",
						ref: chapterToggle,
						label: chaptersOpen.value ? "收起章节列表" : "展开章节列表",
						"aria-expanded": chaptersOpen.value,
						"aria-controls": "better-eh-reader-chapters",
						onClick: toggleChapterList,
						icon: chaptersOpen.value ? (0, vendor.Sn)(vendor.ft) : (0, vendor.Sn)(vendor.dt)
					}, null, 8, [
						"label",
						"aria-expanded",
						"icon"
					])) : (0, vendor.Vt)("", !0)
				])
			]));
		}
	});
	var AppReaderControls_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "AppReaderControls",
		props: {
			navigation: {},
			readerUi: {},
			readerTotal: {},
			desktop: { type: Boolean },
			active: { type: Boolean }
		},
		setup(__props) {
			let props = __props;
			let { activeReader: reader, readingQueue, readerChapter, currentUrl, pending, seekingReader, retryNavigation } = props.navigation;
			let { readerChrome, chromeVisible, chaptersOpen, readerProgressDragging, readerDisplayIndex, readerSeekFailure, toggleReaderChrome, selectReaderChapter, previewReaderPage, clearReaderPreview } = props.readerUi;
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [(0, vendor.Sn)(reader) && __props.desktop ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				key: 0,
				appearance: "icon",
				class: "reader-menu-toggle",
				label: (0, vendor.Sn)(readerChrome) ? "隐藏阅读菜单" : "显示阅读菜单",
				"aria-expanded": (0, vendor.Sn)(readerChrome),
				"aria-controls": "better-eh-masthead better-eh-reader-progress",
				onClick: (0, vendor.Sn)(toggleReaderChrome),
				icon: (0, vendor.Sn)(readerChrome) ? (0, vendor.Sn)(vendor.b) : (0, vendor.Sn)(vendor.B),
				"icon-size": 21
			}, null, 8, [
				"label",
				"aria-expanded",
				"onClick",
				"icon"
			])) : (0, vendor.Vt)("", !0), (0, vendor.Sn)(reader) ? (0, vendor.fn)(((0, vendor.tn)(), (0, vendor.Bt)(ReaderProgress_default, {
				key: 1,
				"chapters-open": (0, vendor.Sn)(chaptersOpen),
				"onUpdate:chaptersOpen": _cache[0] ||= ($event) => (0, vendor.pn)(chaptersOpen) ? chaptersOpen.value = $event : null,
				dragging: (0, vendor.Sn)(readerProgressDragging),
				"onUpdate:dragging": _cache[1] ||= ($event) => (0, vendor.pn)(readerProgressDragging) ? readerProgressDragging.value = $event : null,
				chapters: (0, vendor.Sn)(readingQueue),
				"active-chapter": (0, vendor.Sn)(readerChapter),
				"current-page": (0, vendor.Sn)(readerDisplayIndex),
				"total-pages": __props.readerTotal,
				visible: (0, vendor.Sn)(chromeVisible) && __props.active,
				"gallery-href": __props.navigation.readerGalleryUrl((0, vendor.Sn)(reader)) ?? (0, vendor.Sn)(currentUrl),
				pending: !!(0, vendor.Sn)(pending),
				"seeking-reader": (0, vendor.Sn)(seekingReader),
				error: (0, vendor.Sn)(readerSeekFailure)?.message,
				"open-chapter": (0, vendor.Sn)(selectReaderChapter),
				"load-thumbnails": __props.navigation.loadReaderThumbnails,
				onRetry: (0, vendor.Sn)(retryNavigation),
				onPreview: (0, vendor.Sn)(previewReaderPage),
				onCancelPreview: (0, vendor.Sn)(clearReaderPreview)
			}, null, 8, [
				"chapters-open",
				"dragging",
				"chapters",
				"active-chapter",
				"current-page",
				"total-pages",
				"visible",
				"gallery-href",
				"pending",
				"seeking-reader",
				"error",
				"open-chapter",
				"load-thumbnails",
				"onRetry",
				"onPreview",
				"onCancelPreview"
			])), [[vendor.Nt, (0, vendor.Sn)(chromeVisible)]]) : (0, vendor.Vt)("", !0)], 64));
		}
	});
	var BackToTopButton_default = /* @__PURE__ */ (0, vendor.Kt)({
		inheritAttrs: !1,
		__name: "BackToTopButton",
		props: {
			visible: { type: Boolean },
			label: { default: "回到顶部" },
			title: {},
			disabled: { type: Boolean }
		},
		setup(__props) {
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(vendor.Et, { name: "back-to-top" }, {
				default: (0, vendor.dn)(() => [__props.visible ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, (0, vendor.Xt)({
					key: 0,
					appearance: "icon"
				}, _ctx.$attrs, {
					class: "back-to-top",
					label: __props.label,
					title: __props.title ?? __props.label,
					disabled: __props.disabled,
					icon: (0, vendor.Sn)(vendor._t),
					"icon-size": 21
				}), null, 16, [
					"label",
					"title",
					"disabled",
					"icon"
				])) : (0, vendor.Vt)("", !0)]),
				_: 1
			}));
		}
	});
	var edgeResistance = .55;
	function isAtEdge(element, viewport, bottom, edgeDistance) {
		if (edgeDistance(element) > 1) return !1;
		if (!bottom) return (viewport?.offsetTop ?? 0) <= 1;
		return !viewport || viewport.scale <= 1.01 || viewport.offsetTop + viewport.height >= element.getBoundingClientRect().bottom - 1;
	}
	function acceptsScrollEdgeTarget(target, element) {
		if (!(target instanceof Element)) return !0;
		if (target.closest("dialog") !== element.closest("dialog")) return !1;
		if (target.closest("select, textarea, [contenteditable], .site-sidebar, .tag-suggestions")) return !1;
		let input = target.closest("input");
		return !input || input.matches(".card-selector input[type='checkbox']");
	}
	function getFingerPosition(touch, scale, viewport) {
		if (!viewport || scale <= 1.01) return {
			x: touch.clientX,
			y: touch.clientY
		};
		return {
			x: (touch.pageX - viewport.pageLeft) * scale,
			y: (touch.pageY - viewport.pageTop) * scale
		};
	}
	function applyEdgeResistance(raw, maxDistance) {
		let resisted = Math.max(0, raw) * edgeResistance;
		return maxDistance * resisted / (maxDistance + resisted);
	}
	function removeEdgeResistance(displacement, maxDistance) {
		return displacement * maxDistance / (edgeResistance * (maxDistance - displacement));
	}
	var momentumGap = 120;
	var firstMomentumGap = 250;
	function createEdgeMomentum(options) {
		let { direction } = options;
		let momentum;
		function track(element, event) {
			let { getPull, blocked, atEdge, edgeDistance, enterNativeEdge, rebound } = options;
			let top = element.scrollTop;
			let current = getPull();
			let previous = current?.nativeSample ?? momentum;
			if (!previous) return;
			let elapsed = event.timeStamp - previous.time;
			let advance = direction * (previous.top - top);
			let viewport = window.visualViewport;
			if (current) {
				if (!current.nativeScroll || current.rawOffset !== void 0 || !advance) return;
				let boundary = atEdge(element, viewport);
				let speed;
				advance > 0 && elapsed <= momentumGap && (speed = boundary && previous.speed || advance * 1e3 / Math.max(8, elapsed));
				current.nativeSample = {
					top,
					time: event.timeStamp,
					speed
				};
				advance > 0 && boundary && !blocked() && current.crossing && current.scale <= 1.01 && enterNativeEdge(current, current.crossing, viewport, Math.max(8, elapsed));
				return;
			}
			let fling = momentum;
			if (!fling) return;
			let gap = fling.first ? firstMomentumGap : momentumGap;
			if (blocked() || elapsed > gap || advance < 0 || (viewport?.scale ?? 1) > 1.01) {
				momentum = void 0;
				return;
			}
			if (atEdge(element, viewport) && advance > 0) {
				momentum = void 0;
				let distanceToEdge = advance + Math.min(0, edgeDistance(element));
				let impactAge = fling.first ? 0 : Math.max(0, elapsed - distanceToEdge * 1e3 / fling.speed);
				rebound(fling.speed, impactAge);
			} else {
				if (!advance) return;
				let speed = advance * 1e3 / Math.max(8, elapsed);
				momentum = {
					top,
					time: event.timeStamp,
					speed,
					first: !1
				};
			}
		}
		function clear() {
			momentum = void 0;
		}
		function finishScroll() {
			momentum?.first || clear();
		}
		function begin(top, time, speed) {
			momentum = {
				top,
				time,
				speed,
				first: !0
			};
		}
		return {
			track,
			clear,
			finishScroll,
			begin
		};
	}
	var holdDistance = 52;
	function useScrollEdgeGesture(surface, indicatorEnabled, reducedMotion, options, stretch, handoff) {
		let { bottom, direction, blocked, dragging, indicator, distance, scrollFromEdge, atEdge, edgeDistance, leaveEdge, paintPull, beginPull, reversePull, rebound, settle, stopMotion, resetStretch, mergeCarriedOffset } = stretch;
		let { totalOffset, ready } = stretch.feedback;
		let { releaseCarriedOffset } = handoff;
		let pull;
		let momentum = createEdgeMomentum({
			direction,
			getPull: () => pull,
			blocked: () => blocked.value,
			atEdge,
			edgeDistance,
			enterNativeEdge,
			rebound
		});
		function viewportAtEdge(current, viewport) {
			let element = surface.value;
			return !!element && atEdge(element, viewport) && (!current.edge || Math.abs((viewport?.offsetLeft ?? 0) - current.edge.viewportLeft) * current.scale <= 6) && Math.abs((viewport?.scale ?? 1) - current.scale) <= .01;
		}
		function detach() {
			let current = pull;
			current?.listeners.abort();
			pull = void 0;
			dragging.value = !1;
			return current;
		}
		function cancel() {
			momentum.clear();
			let current = detach();
			current && !releaseCarriedOffset(0) && (current.rawOffset !== void 0 || current.holdingSpring) && settle(0);
		}
		function enterNativeEdge(current, crossing, viewport, elapsed) {
			current.crossing = void 0;
			current.lastEdgeDistance = 0;
			current.edge = {
				x: crossing.x,
				y: crossing.y - direction * (crossing.excess + 6),
				viewportLeft: viewport?.offsetLeft ?? 0
			};
			if (crossing.excess > 0) {
				beginPull(current);
				paintPull(current, (current.rawOffset ?? 0) + crossing.excess, elapsed);
			}
		}
		function trackMomentum(event) {
			let element = surface.value;
			if (!element) return;
			(!bottom || totalOffset.value) && (scrollFromEdge.value = Math.max(0, edgeDistance(element)));
			momentum.track(element, event);
		}
		function recognizeVerticalPull(current, finger) {
			if (current.vertical) return !0;
			let dx = Math.abs(finger.x - current.start.x);
			let dy = Math.abs(finger.y - current.start.y);
			if (Math.max(dx, dy) < 6) return !1;
			if (dx >= dy) {
				cancel();
				return !1;
			}
			current.vertical = !0;
			return !0;
		}
		function reachPullEdge(current, finger, viewport, travel, elapsed, previousEdgeDistance) {
			if (!viewportAtEdge(current, viewport)) {
				leaveEdge(current, !0);
				if (current.scale <= 1.01) {
					current.nativeScroll = !0;
					current.crossing = travel > 0 ? {
						...finger,
						excess: Math.max(0, travel - current.lastEdgeDistance * current.scale)
					} : void 0;
				}
				return !1;
			}
			if (!current.edge) {
				if (travel <= 0) return !1;
				if (current.nativeScroll && current.scale <= 1.01) {
					let excess = current.crossing ? current.crossing.excess + travel : Math.max(0, travel - previousEdgeDistance * current.scale);
					enterNativeEdge(current, {
						...finger,
						excess
					}, viewport, elapsed);
					return !1;
				}
				let overshoot = current.scale <= 1.01 ? Math.max(0, travel - previousEdgeDistance) : 0;
				current.edge = {
					x: finger.x,
					y: finger.y - direction * overshoot,
					viewportLeft: viewport?.offsetLeft ?? 0
				};
			}
			return !0;
		}
		function sampleTouch(current, element, y, travel, time) {
			if (travel && !totalOffset.value) {
				current.loadingHandoff = !1;
				current.layoutAnchor = void 0;
			}
			let elapsed = Math.max(8, time - current.time);
			current.velocity = travel * 1e3 / elapsed;
			current.lastFingerY = y;
			current.lastEdgeDistance = Math.max(0, edgeDistance(element));
			scrollFromEdge.value = current.lastEdgeDistance;
			current.time = time;
			return elapsed;
		}
		function move(event) {
			let current = pull;
			if (!current) return;
			let element = surface.value;
			let viewport = window.visualViewport;
			let touch = event.touches[0];
			if (!element || !touch || event.touches.length !== 1 || touch.identifier !== current.id || blocked.value || Math.abs((viewport?.scale ?? 1) - current.scale) > .01) {
				cancel();
				return;
			}
			let finger = getFingerPosition(touch, current.scale, viewport);
			if (!recognizeVerticalPull(current, finger)) return;
			let previousEdgeDistance = current.lastEdgeDistance;
			let travel = direction * (finger.y - current.lastFingerY);
			let elapsed = sampleTouch(current, element, finger.y, travel, event.timeStamp);
			if (!reachPullEdge(current, finger, viewport, travel, elapsed, previousEdgeDistance) || !current.edge) return;
			if (travel < 0 && current.rawOffset !== void 0) {
				reversePull(current, element, event, travel, elapsed);
				return;
			}
			let dy = direction * (finger.y - current.edge.y);
			if (travel < 0 && (current.rawOffset ?? 0) + dy <= 6) {
				leaveEdge(current);
				return;
			}
			if (current.rawOffset === void 0) {
				let dx = Math.abs(finger.x - current.edge.x);
				if (dy <= 6 || !current.nativeScroll && dy <= dx) return;
				beginPull(current);
			}
			indicator.value && event.cancelable && current.scale <= 1.01 && event.preventDefault();
			paintPull(current, (current.rawOffset ?? 0) + dy - 6, elapsed);
		}
		function start(event) {
			cancel();
			let element = surface.value;
			let touch = event.touches[0];
			let target = event.target;
			if (blocked.value || !element || !touch || event.touches.length !== 1 || !acceptsScrollEdgeTarget(target, element)) return;
			let viewport = window.visualViewport;
			let zoom = viewport?.scale ?? 1;
			let atBoundary = atEdge(element, viewport);
			let holdingSpring = atBoundary && distance.value > 0;
			holdingSpring && stopMotion();
			let start = getFingerPosition(touch, zoom, viewport);
			let listeners = new AbortController();
			let top = element.scrollTop;
			scrollFromEdge.value = Math.max(0, edgeDistance(element));
			pull = {
				listeners,
				id: touch.identifier,
				start,
				startScrollTop: top,
				scale: zoom,
				holdingSpring,
				edge: atBoundary ? {
					...start,
					viewportLeft: viewport?.offsetLeft ?? 0
				} : void 0,
				nativeScroll: !atBoundary && zoom <= 1.01,
				nativeSample: {
					top,
					time: event.timeStamp
				},
				lastFingerY: start.y,
				lastEdgeDistance: Math.max(0, edgeDistance(element)),
				time: event.timeStamp,
				velocity: 0
			};
			let source = target ?? element;
			let { signal } = listeners;
			let onMove = (event) => move(event);
			let onEnd = (event) => void end(event);
			source.addEventListener("touchmove", onMove, {
				capture: !0,
				passive: !1,
				signal
			});
			source.addEventListener("touchend", onEnd, {
				passive: !0,
				signal
			});
			source.addEventListener("touchcancel", onEnd, {
				passive: !0,
				signal
			});
		}
		function releaseNativeMomentum(current, event, velocity, cancelled) {
			let element = surface.value;
			let sample = current.nativeSample;
			let nativeSpeed = event.timeStamp - sample.time <= 80 ? sample.speed : void 0;
			let speed = nativeSpeed ?? velocity;
			if (current.nativeScroll && !blocked.value && element && !reducedMotion.value && velocity >= 0 && speed > 0 && !event.touches.length) {
				let top = element.scrollTop;
				(!cancelled || nativeSpeed !== void 0 || direction * (current.startScrollTop - top) > 1) && (atEdge(element, window.visualViewport) ? rebound(speed) : momentum.begin(top, event.timeStamp, speed));
			}
		}
		async function end(event) {
			let readyToRefresh = ready.value;
			let current = detach();
			if (!current) return;
			let cancelled = event.type === "touchcancel";
			let velocity = event.timeStamp - current.time < 80 ? current.velocity : 0;
			if (options.edge === "top" && !cancelled && readyToRefresh && event.touches.length === 0 && indicatorEnabled.value && viewportAtEdge(current, window.visualViewport)) {
				mergeCarriedOffset();
				settle(holdDistance, velocity);
				try {
					await options.refresh();
				} finally {
					settle(0);
				}
				return;
			}
			if (releaseCarriedOffset(velocity)) return;
			if (current.holdingSpring) {
				settle(0);
				return;
			}
			if (current.rawOffset === void 0) {
				releaseNativeMomentum(current, event, velocity, cancelled);
				return;
			}
			settle(0, velocity);
		}
		function observePull() {
			let target = (0, vendor.Rt)(() => bottom && blocked.value ? null : surface.value);
			(0, vendor.u)(target, "touchstart", start, { passive: !0 });
			(0, vendor.u)(target, "scroll", trackMomentum, { passive: !0 });
			(0, vendor.u)(target, [
				"pointerdown",
				"wheel",
				"keydown"
			], momentum.clear, { passive: !0 });
			(0, vendor.u)(target, "scrollend", momentum.finishScroll, { passive: !0 });
			(0, vendor.ln)(blocked, (value) => {
				if (!value) return;
				cancel();
				bottom && resetStretch();
			});
			(0, vendor.mn)(detach);
		}
		observePull();
		return {
			captureLoad: () => handoff.captureLoad(() => pull),
			reconcileEdge: () => handoff.reconcileEdge(pull)
		};
	}
	function useScrollEdgeHandoff(surface, stretch) {
		let { direction, dragging, indicator, scrollFromEdge, edgeDistance, atEdge, leaveEdge, settleCarriedOffset } = stretch;
		let { carriedOffset, totalOffset } = stretch.feedback;
		function absorbOffset(element, pixels) {
			let before = element.scrollTop;
			element.scrollTo({
				top: before - direction * pixels,
				behavior: "instant"
			});
			scrollFromEdge.value = Math.max(0, edgeDistance(element));
			let remaining = pixels + direction * (element.scrollTop - before);
			carriedOffset.value = remaining > 1 ? remaining : 0;
		}
		function releaseCarriedOffset(velocity) {
			if (!carriedOffset.value) return !1;
			let element = surface.value;
			element && edgeDistance(element) > 1 && absorbOffset(element, carriedOffset.value);
			if (!carriedOffset.value) return !1;
			settleCarriedOffset(velocity);
			return !0;
		}
		function captureLoad(getPull) {
			let current = getPull();
			let element = surface.value;
			if (!current || !element || indicator.value === "refresh") return;
			if (!current.loadingHandoff && (indicator.value || !totalOffset.value || !dragging.value && !current.holdingSpring)) return;
			return {
				anchor: current.layoutAnchor,
				restore(anchor, shift) {
					if (getPull() !== current || surface.value !== element) return !1;
					let pixels = totalOffset.value - direction * shift;
					leaveEdge(current);
					absorbOffset(element, pixels);
					current.loadingHandoff = !0;
					current.layoutAnchor = anchor;
					current.lastEdgeDistance = Math.max(0, edgeDistance(element));
					current.velocity = 0;
					return !0;
				}
			};
		}
		function reconcileEdge(current) {
			let element = surface.value;
			element && (scrollFromEdge.value = Math.max(0, edgeDistance(element)));
			if (!current || !element || atEdge(element, window.visualViewport)) return;
			carriedOffset.value && edgeDistance(element) > 1 && absorbOffset(element, carriedOffset.value);
			if (current.edge && !atEdge(element, window.visualViewport)) {
				leaveEdge(current, !0);
				current.scale <= 1.01 && (current.nativeScroll = !0);
			}
		}
		return {
			captureLoad,
			reconcileEdge,
			releaseCarriedOffset
		};
	}
	var restDelta = .15;
	var restSpeed = 3;
	var minReboundSpeed = 60;
	var maxReboundDistance = 40;
	var maxImpactAge = 1e3 / 60;
	function useScrollEdgeMotion(reducedMotion) {
		let position = (0, vendor.gn)({ y: 0 });
		let animationFrame = 0;
		function stop() {
			cancelAnimationFrame(animationFrame);
		}
		function settle(target, velocity = 0) {
			stop();
			let initial = position.y - target;
			if (reducedMotion.value || initial === 0 && velocity === 0) {
				position.y = target;
				return;
			}
			let amplitude = (velocity + 20 * initial) / 3;
			let started = performance.now();
			function frame(now) {
				let seconds = Math.max(0, now - started) / 1e3;
				let slow = amplitude * Math.exp(-17 * seconds);
				let fast = (initial - amplitude) * Math.exp(-20 * seconds);
				let distance = slow + fast;
				let speed = -17 * slow - 20 * fast;
				if (reducedMotion.value || Math.abs(distance) <= restDelta && Math.abs(speed) <= restSpeed) {
					position.y = target;
					return;
				}
				position.y = target + distance;
				animationFrame = requestAnimationFrame(frame);
			}
			animationFrame = requestAnimationFrame(frame);
		}
		function rebound(speed, impactAge = 0) {
			if (reducedMotion.value || speed < minReboundSpeed) return !1;
			stop();
			let decay = Math.max(18.5, speed / (Math.E * maxReboundDistance));
			let started = performance.now() - Math.min(maxImpactAge, impactAge);
			let frame = (now) => {
				let seconds = Math.max(0, now - started) / 1e3;
				let stretch = speed * seconds * Math.exp(-decay * seconds);
				if (reducedMotion.value || seconds > 1 / decay && stretch < restDelta) {
					position.y = 0;
					return;
				}
				position.y = stretch;
				animationFrame = requestAnimationFrame(frame);
			};
			frame(performance.now());
			return !0;
		}
		(0, vendor.mn)(stop);
		return {
			position,
			settle,
			rebound,
			stop
		};
	}
	var triggerDistance = 56;
	var maxDistance = 150;
	function useScrollEdgeStretch(edge, indicatorEnabled, bounceAtLoadingEdge, reducedMotion) {
		let bottom = edge === "bottom";
		let edgeIndicator = bottom ? "limit" : "refresh";
		let blocked = (0, vendor.Rt)(() => !indicatorEnabled.value && !bounceAtLoadingEdge.value);
		let direction = bottom ? -1 : 1;
		let { position, settle, rebound: playRebound, stop: stopMotion } = useScrollEdgeMotion(reducedMotion);
		let dragging = (0, vendor.yn)(!1);
		let indicator = (0, vendor.yn)();
		let scale = (0, vendor.yn)(1);
		let distance = (0, vendor.Rt)(() => Math.max(0, position.y));
		let offset = (0, vendor.Rt)(() => distance.value / scale.value);
		let carriedOffset = (0, vendor.yn)(0);
		let totalOffset = (0, vendor.Rt)(() => offset.value + carriedOffset.value);
		let scrollFromEdge = (0, vendor.yn)(0);
		let exposedOffset = (0, vendor.Rt)(() => Math.max(0, totalOffset.value - scrollFromEdge.value));
		let feedback = createFeedback();
		function createFeedback() {
			let ready = (0, vendor.Rt)(() => indicator.value === "refresh" && dragging.value && scrollFromEdge.value <= 1 && exposedOffset.value * scale.value >= triggerDistance);
			let needsMore = (0, vendor.Rt)(() => bounceAtLoadingEdge.value && (dragging.value || carriedOffset.value > 0));
			let revealOffset = (0, vendor.Rt)(() => Math.min(maxDistance / scale.value, exposedOffset.value));
			let refreshOffset = (0, vendor.Rt)(() => !bottom && (indicator.value === "refresh" || indicatorEnabled.value && carriedOffset.value) ? revealOffset.value : 0);
			let limitOffset = (0, vendor.Rt)(() => bottom && indicatorEnabled.value && (indicator.value === "limit" || carriedOffset.value) ? revealOffset.value : 0);
			return {
				totalOffset,
				carriedOffset,
				ready,
				refreshOffset,
				limitOffset,
				needsMore
			};
		}
		function edgeDistance(element) {
			return bottom ? element.scrollHeight - element.clientHeight - element.scrollTop : element.scrollTop;
		}
		function atEdge(element, viewport) {
			return isAtEdge(element, viewport, bottom, edgeDistance);
		}
		function leaveEdge(current, edgeMoved = !1) {
			current.edge = void 0;
			if (current.rawOffset === void 0 && !current.holdingSpring) return;
			current.rawOffset = void 0;
			current.holdingSpring = !1;
			dragging.value = !1;
			if (!edgeMoved) {
				position.y = 0;
				return;
			}
			indicator.value = void 0;
			settle(0);
		}
		function mergeCarriedOffset() {
			position.y += carriedOffset.value * scale.value;
			carriedOffset.value = 0;
		}
		function settleCarriedOffset(velocity) {
			mergeCarriedOffset();
			indicator.value = indicatorEnabled.value ? edgeIndicator : void 0;
			settle(0, velocity);
		}
		function resetStretch() {
			carriedOffset.value = 0;
			stopMotion();
			position.y = 0;
		}
		function rebound(speed, impactAge = 0) {
			if (!playRebound(speed, impactAge)) return;
			indicator.value = void 0;
			scale.value = 1;
		}
		function paintPull(current, raw, elapsed) {
			let next = applyEdgeResistance(raw, maxDistance);
			current.velocity = Math.max(-600, Math.min(600, (next - distance.value) * 1e3 / elapsed));
			position.y = next;
		}
		function beginPull(current) {
			stopMotion();
			let stretch = offset.value * current.scale;
			let rest = Math.min(stretch, 149);
			carriedOffset.value += (stretch - rest) / current.scale;
			position.y = rest;
			current.rawOffset = removeEdgeResistance(rest, maxDistance);
			current.holdingSpring = !1;
			scale.value = current.scale;
			indicator.value = indicatorEnabled.value ? edgeIndicator : void 0;
			dragging.value = !0;
		}
		function reversePull(current, element, event, travel, elapsed) {
			let remaining = distance.value + carriedOffset.value * current.scale + travel;
			let controlsScroll = indicator.value && event.cancelable && current.scale <= 1.01;
			controlsScroll && event.preventDefault();
			if (remaining <= 0) {
				carriedOffset.value = 0;
				leaveEdge(current);
				if (controlsScroll) {
					element.scrollTo({
						top: element.scrollTop + direction * (-remaining / current.scale),
						behavior: "instant"
					});
					current.lastEdgeDistance = Math.max(0, edgeDistance(element));
					current.nativeScroll = !0;
				}
				return;
			}
			let next = Math.max(0, distance.value + travel);
			carriedOffset.value = Math.max(0, remaining - next) / current.scale;
			position.y = next;
			current.rawOffset = removeEdgeResistance(next, maxDistance);
			current.edge && (current.edge.y = current.lastFingerY - direction * 6);
			current.velocity = Math.max(-600, travel * 1e3 / elapsed);
		}
		return {
			feedback,
			bottom,
			direction,
			blocked,
			dragging,
			indicator,
			distance,
			scrollFromEdge,
			settle,
			stopMotion,
			resetStretch,
			edgeDistance,
			atEdge,
			leaveEdge,
			mergeCarriedOffset,
			settleCarriedOffset,
			rebound,
			paintPull,
			beginPull,
			reversePull
		};
	}
	function useScrollEdgePull(surface, indicatorEnabled, bounceAtLoadingEdge, reducedMotion, options) {
		let stretch = useScrollEdgeStretch(options.edge, indicatorEnabled, bounceAtLoadingEdge, reducedMotion);
		let gesture = useScrollEdgeGesture(surface, indicatorEnabled, reducedMotion, options, stretch, useScrollEdgeHandoff(surface, stretch));
		return {
			...stretch.feedback,
			...gesture
		};
	}
	function useScrollEdgeFeedback(surface, content, reducedMotion, refreshBlocked, refresh, reachedEnd, loadingEdges) {
		let top = useScrollEdgePull(surface, (0, vendor.Rt)(() => !refreshBlocked.value), (0, vendor.Rt)(() => loadingEdges.value.top), reducedMotion, {
			edge: "top",
			refresh
		});
		let bottom = useScrollEdgePull(surface, reachedEnd, (0, vendor.Rt)(() => loadingEdges.value.bottom), reducedMotion, { edge: "bottom" });
		(0, vendor.g)(() => [surface.value, content.value], () => {
			top.reconcileEdge();
			bottom.reconcileEdge();
		});
		let contentOffset = (0, vendor.Rt)(() => top.totalOffset.value - bottom.totalOffset.value);
		let edgePreload = (0, vendor.Rt)(() => top.needsMore.value ? "previous" : bottom.needsMore.value ? "next" : void 0);
		return {
			pullReady: top.ready,
			refreshOffset: top.refreshOffset,
			endOffset: bottom.limitOffset,
			contentOffset,
			edgePreload,
			captureLoad: (direction) => direction ? (direction === "previous" ? top : bottom).captureLoad() : top.captureLoad() ?? bottom.captureLoad(),
			clearHandoff: () => {
				top.carriedOffset.value = 0;
				bottom.carriedOffset.value = 0;
			}
		};
	}
	var _hoisted_1$24 = {
		class: "infinite-sentinel grid min-h-[94px] place-items-center pt-6 pb-[38px]",
		"aria-live": "polite"
	};
	var LoadMoreIndicator_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "LoadMoreIndicator",
		props: {
			loading: { type: Boolean },
			error: {},
			showHint: { type: Boolean }
		},
		emits: ["load", "retry"],
		setup(__props, { emit: __emit }) {
			let emit = __emit;
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_1$24, [(0, vendor.zt)("div", { class: (0, vendor.Cn)(["infinite-sentinel-inner", { "is-loading": __props.loading }]) }, [__props.loading ? ((0, vendor.tn)(), (0, vendor.Bt)(LoadingSpinner_default, {
				key: 0,
				size: 18
			})) : __props.error ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
				key: 1,
				as: "span",
				class: "infinite-error"
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.zt)("span", null, (0, vendor.Tn)(__props.error), 1), (0, vendor.Gt)(Button_default, {
					appearance: "compact",
					onClick: _cache[0] ||= ($event) => emit("retry"),
					text: "重试"
				})]),
				_: 1
			})) : __props.showHint ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				key: 2,
				appearance: "plain",
				class: "infinite-hint min-h-9 rounded-[9px] px-3 py-1.5 text-[12px] text-muted [border:1px_solid_var(--line)] active:[transform:scale(.97)]",
				onClick: _cache[1] ||= ($event) => emit("load"),
				text: "继续下滑加载更多"
			})) : (0, vendor.Vt)("", !0)], 2)]));
		}
	});
	var _hoisted_1$23 = ["aria-hidden", "role"];
	var _hoisted_2$15 = {
		key: 0,
		class: "scroll-edge-chip"
	};
	var _hoisted_3$12 = {
		key: 1,
		class: "scroll-edge-chip pull-refresh-chip"
	};
	var ScrollEdgeIndicator_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "ScrollEdgeIndicator",
		props: {
			offset: {},
			ready: { type: Boolean },
			refreshing: { type: Boolean },
			edge: {}
		},
		setup(__props) {
			let reveal = (0, vendor.cn)("reveal");
			let visual = window.visualViewport;
			function positionChip() {
				let element = reveal.value;
				if (!element || !visual) return;
				if (visual.scale <= 1.01) {
					element.style.removeProperty("--scroll-edge-center");
					element.style.removeProperty("--scroll-edge-scale");
					return;
				}
				let bounds = element.getBoundingClientRect();
				let left = Math.max(bounds.left, visual.offsetLeft);
				let right = Math.min(bounds.right, visual.offsetLeft + visual.width);
				element.style.setProperty("--scroll-edge-center", (left + right) / 2 - bounds.left + "px");
				element.style.setProperty("--scroll-edge-scale", String(1 / visual.scale));
			}
			(0, vendor.ln)(reveal, positionChip, { flush: "post" });
			(0, vendor.u)(() => reveal.value ? visual : null, ["resize", "scroll"], positionChip, { passive: !0 });
			return (_ctx, _cache) => __props.offset > 0 ? ((0, vendor.tn)(), (0, vendor.Ht)("div", {
				key: 0,
				ref_key: "reveal",
				ref: reveal,
				class: "scroll-edge-reveal",
				style: (0, vendor.wn)({ height: __props.offset + "px" }),
				"aria-hidden": !__props.edge || void 0,
				role: __props.edge ? "status" : void 0
			}, [__props.edge === "bottom" ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_2$15, "已经到底了")) : ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_3$12, [__props.refreshing ? ((0, vendor.tn)(), (0, vendor.Bt)(LoadingSpinner_default, {
				key: 0,
				size: 16
			})) : ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.xt), {
				key: 1,
				size: 16,
				class: (0, vendor.Cn)({ "pull-refresh-ready": __props.ready })
			}, null, 8, ["class"])), (0, vendor.Wt)(" " + (0, vendor.Tn)(__props.refreshing ? "正在刷新" : __props.ready ? "松手刷新" : "下拉刷新"), 1)]))], 12, _hoisted_1$23)) : (0, vendor.Vt)("", !0);
		}
	});
	var _hoisted_1$22 = { class: "infinite-scroll-overlay" };
	var InfiniteScroll_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "InfiniteScroll",
		props: {
			refresh: {},
			loadMore: {},
			retryLoadMore: {},
			hasMore: { type: Boolean },
			reachedEnd: { type: Boolean },
			hasPrevious: { type: Boolean },
			loading: { type: Boolean },
			error: {},
			previousError: {},
			refreshing: { type: Boolean },
			refreshBlocked: { type: Boolean },
			loadingBlocked: { type: Boolean },
			active: {
				type: Boolean,
				default: !0
			},
			showLoadHint: { type: Boolean },
			preloadDistance: {},
			loadInterval: {},
			canPreload: {
				type: Boolean,
				default: !0
			},
			preloadDirection: {},
			virtual: { type: Boolean },
			contentAs: {},
			contentAttrs: {},
			endIndicatorClass: {},
			itemKeys: {}
		},
		setup(__props, { expose: __expose }) {
			let props = __props;
			let viewport = (0, vendor.cn)("viewport");
			let content = (0, vendor.cn)("content");
			let motion = (0, vendor.h)();
			let visual = window.visualViewport;
			let zoomed = (0, vendor.yn)((visual?.scale ?? 1) > 1.01);
			(0, vendor.u)(visual, "resize", () => {
				zoomed.value = (visual?.scale ?? 1) > 1.01;
			});
			(0, vendor.g)(() => viewport.value?.querySelector(":scope > header"), ([entry]) => {
				if (entry) {
					let height = entry.target.getBoundingClientRect().height + "px";
					viewport.value?.style.setProperty("--masthead-height", height);
				}
			});
			let refreshingPull = (0, vendor.yn)(!1);
			async function refreshFromEdge() {
				refreshingPull.value = !0;
				try {
					await props.refresh();
				} finally {
					refreshingPull.value = !1;
				}
			}
			let { pullReady, refreshOffset, endOffset, contentOffset, edgePreload, captureLoad, clearHandoff } = useScrollEdgeFeedback(viewport, content, (0, vendor.Rt)(() => motion.value === "reduce"), (0, vendor.Rt)(() => !props.active || !!(props.refreshBlocked || props.refreshing || refreshingPull.value)), refreshFromEdge, (0, vendor.Rt)(() => props.active && props.reachedEnd && !props.refreshing && !refreshingPull.value), (0, vendor.Rt)(() => {
				let active = props.active && !props.refreshing && !refreshingPull.value;
				return {
					top: active && !!props.hasPrevious,
					bottom: active && (props.hasMore || !!props.loading)
				};
			}));
			let contentStyle = (0, vendor.Rt)(() => contentOffset.value ? { transform: `translateY(${contentOffset.value}px)` } : void 0);
			async function preserveEdgePosition(direction) {
				let handoff = captureLoad(direction);
				let element = viewport.value;
				let container = content.value;
				if (!handoff || !element || !container) return !1;
				let anchor = handoff.anchor;
				if (!anchor || !container.contains(anchor)) {
					anchor = void 0;
					let bounds = element.getBoundingClientRect();
					for (let item of container.querySelectorAll("[data-scroll-item]")) {
						let position = item.getBoundingClientRect();
						anchor = item;
						if (position.bottom > bounds.top && position.top < bounds.bottom) break;
					}
				}
				let anchorTop = anchor?.getBoundingClientRect().top ?? 0;
				await (0, vendor.Zt)();
				await (0, vendor.Zt)();
				if (content.value !== container) return !1;
				let shift = anchor && container.contains(anchor) ? anchor.getBoundingClientRect().top - anchorTop : 0;
				return handoff.restore(anchor, shift);
			}
			(0, vendor.ln)(() => props.itemKeys, async (items, previous) => {
				let first = previous?.[0];
				if (!previous || first === void 0) return;
				items?.includes(first) || clearHandoff();
				if (!items || items.length <= previous.length) return;
				let count = items.length - previous.length;
				let last = previous.at(-1);
				let append = items[0] === first && items[previous.length - 1] === last;
				let prepend = items[count] === first && items.at(-1) === last;
				if (!append && !prepend) return;
				let container = content.value;
				if (!container || !await preserveEdgePosition(append ? "next" : "previous")) return;
				if (content.value !== container || props.itemKeys !== items || motion.value === "reduce") return;
				let added = new Set(append ? items.slice(previous.length) : items.slice(0, count));
				for (let item of container.querySelectorAll("[data-scroll-item]")) added.has(item.dataset.scrollItem ?? "") && item.animate({ opacity: [0, 1] }, {
					duration: 180,
					easing: "ease-out"
				});
			});
			let canLoad = (0, vendor.Rt)(() => props.active && !props.loadingBlocked && !props.refreshing && !refreshingPull.value && !refreshOffset.value);
			let showFooter = (0, vendor.Rt)(() => props.hasMore || props.loading || props.error);
			let loadingPage = (0, vendor.yn)(!1);
			let preloadTimer = (0, vendor.y)(checkPreload, () => props.loadInterval ?? 100, { immediate: !1 });
			let disposed = !1;
			(0, vendor.mn)(() => {
				disposed = !0;
			});
			async function requestMore(direction = "next", retry = !1) {
				if (!canLoad.value || props.loading || loadingPage.value) return;
				loadingPage.value = !0;
				try {
					await (retry ? props.retryLoadMore ?? props.loadMore : props.loadMore)(direction);
				} finally {
					loadingPage.value = !1;
					disposed || preloadTimer.start();
				}
			}
			function checkPreload() {
				let element = viewport.value;
				if (!element?.clientHeight || !canLoad.value || props.loading || loadingPage.value) return;
				let pulling = edgePreload.value;
				let direction = pulling === "previous" && props.hasPrevious && !props.previousError || pulling === "next" && props.hasMore && !props.error ? pulling : props.preloadDirection;
				direction ? requestMore(direction) : !preloadTimer.isPending.value && props.canPreload && props.hasMore && !props.error && element.scrollHeight - element.clientHeight - element.scrollTop <= props.preloadDistance + 1 && requestMore();
			}
			(0, vendor.u)(viewport, "scroll", checkPreload, { passive: !0 });
			(0, vendor.g)(() => [viewport.value, content.value], checkPreload);
			(0, vendor.ln)(() => [
				canLoad.value,
				props.hasMore,
				props.hasPrevious,
				props.loading,
				props.error,
				props.previousError,
				props.canPreload,
				props.preloadDirection,
				edgePreload.value
			], checkPreload, { flush: "post" });
			__expose({
				viewport,
				content
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("div", {
				ref_key: "viewport",
				ref: viewport,
				class: (0, vendor.Cn)(["infinite-scroll", { "is-zoomed": zoomed.value }])
			}, [
				(0, vendor.in)(_ctx.$slots, "header"),
				((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(__props.contentAs ?? "div"), (0, vendor.Xt)({
					ref_key: "content",
					ref: content,
					class: "transition-none"
				}, __props.contentAttrs ?? {}, { style: contentStyle.value }), {
					default: (0, vendor.dn)(() => [
						__props.virtual && _ctx.$slots.virtual ? (0, vendor.in)(_ctx.$slots, "virtual", {
							viewport: viewport.value,
							preserveEdgePosition
						}, void 0, void 0, 0) : (0, vendor.in)(_ctx.$slots, "default", {
							viewport: viewport.value,
							preserveEdgePosition
						}, void 0, void 0, 1),
						showFooter.value ? ((0, vendor.tn)(), (0, vendor.Bt)(LoadMoreIndicator_default, {
							key: 2,
							loading: !!__props.loading,
							error: __props.error,
							"show-hint": !!__props.showLoadHint,
							onLoad: _cache[0] ||= ($event) => requestMore(),
							onRetry: _cache[1] ||= ($event) => requestMore("next", !0)
						}, null, 8, [
							"loading",
							"error",
							"show-hint"
						])) : (0, vendor.Vt)("", !0),
						(0, vendor.in)(_ctx.$slots, "after-content")
					]),
					_: 3
				}, 16, ["style"])),
				(0, vendor.zt)("div", _hoisted_1$22, [(0, vendor.Gt)(ScrollEdgeIndicator_default, {
					class: "infinite-scroll-refresh",
					offset: (0, vendor.Sn)(refreshOffset),
					ready: (0, vendor.Sn)(pullReady),
					refreshing: __props.refreshing || refreshingPull.value
				}, null, 8, [
					"offset",
					"ready",
					"refreshing"
				]), (0, vendor.Gt)(ScrollEdgeIndicator_default, {
					class: (0, vendor.Cn)(["infinite-scroll-end", __props.endIndicatorClass]),
					offset: (0, vendor.Sn)(endOffset),
					edge: "bottom"
				}, null, 8, ["class", "offset"])]),
				(0, vendor.in)(_ctx.$slots, "after", { pullOffset: (0, vendor.Sn)(refreshOffset) })
			], 2));
		}
	});
	var _hoisted_1$21 = ["href"];
	var NativeFrameNotice_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "NativeFrameNotice",
		props: {
			notice: {},
			viewport: {}
		},
		emits: ["dismiss"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let dismiss = (0, vendor.cn)("dismiss");
			(0, vendor.$t)(() => dismiss.value?.focus({ preventScroll: !0 }));
			function close() {
				let { trigger } = props.notice;
				emit("dismiss");
				(trigger.getClientRects().length ? trigger : props.viewport)?.focus({ preventScroll: !0 });
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
				as: "div",
				class: "native-frame-notice"
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.Gt)(Button_default, {
					ref_key: "dismiss",
					ref: dismiss,
					appearance: "plain",
					class: "notice-dismiss",
					label: "关闭原站提示",
					tooltip: "",
					onClick: close,
					text: "×"
				}, null, 512), (0, vendor.zt)("span", null, [_cache[0] ||= (0, vendor.Wt)("原站页面无法在这里载入。 ", -1), (0, vendor.zt)("a", {
					href: __props.notice.href,
					target: "_blank",
					rel: "noopener"
				}, "在新标签页打开原站", 8, _hoisted_1$21)])]),
				_: 1
			}));
		}
	});
	var _hoisted_1$20 = {
		class: "pagination",
		"aria-label": "分页"
	};
	var PageLinks_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "PageLinks",
		props: {
			previous: {},
			next: {}
		},
		emits: ["navigate"],
		setup(__props, { emit: __emit }) {
			let emit = __emit;
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("nav", _hoisted_1$20, [__props.previous ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				key: 0,
				appearance: "compact",
				icon: (0, vendor.Sn)(vendor.bt),
				"icon-size": 16,
				href: __props.previous,
				onClick: _cache[0] ||= ($event) => emit("navigate", $event, __props.previous),
				text: "上一页"
			}, null, 8, ["icon", "href"])) : (0, vendor.Vt)("", !0), __props.next ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				key: 1,
				appearance: "compact",
				class: "next",
				href: __props.next,
				onClick: _cache[1] ||= ($event) => emit("navigate", $event, __props.next)
			}, {
				default: (0, vendor.dn)(() => [_cache[2] ||= (0, vendor.Wt)(" 下一页 ", -1), (0, vendor.Gt)((0, vendor.Sn)(vendor.yt), {
					size: 16,
					"aria-hidden": "true"
				})]),
				_: 1
			}, 8, ["href"])) : (0, vendor.Vt)("", !0)]));
		}
	});
	function syncSettingsUrl(home) {
		let url = new URL(home);
		url.hash = "better-eh-sync-settings";
		return url.href;
	}
	function useAppRouting(navigation, readerUi, library, adapter, getNativeLink, readLibrary, activate, canConfigureSync) {
		let { page, currentUrl, readNavigationState, readingQueue, navigate, activeReader: reader } = navigation;
		let { readerFrames, activeFramePosition } = readerUi;
		let { galleryProgress, readingGallery } = library;
		let links = createLinks();
		function createLinks() {
			let activeUrl = (0, vendor.Rt)(() => new URL(currentUrl.value));
			let home = (0, vendor.Rt)(() => adapter.home(activeUrl.value));
			return {
				activeUrl,
				home,
				nativeHref: (0, vendor.Rt)(() => page.value.kind === "library" || page.value.kind === "sync-settings" || page.value.kind === "books" ? void 0 : getNativeLink()?.(readerFrames.value[activeFramePosition.value]?.href ?? currentUrl.value)),
				navigationItems: (0, vendor.Rt)(() => {
					let nativeLink = getNativeLink();
					return [
						...(adapter.navigation?.(activeUrl.value) ?? []).map((item) => item.native && nativeLink && new URL(item.href).origin === activeUrl.value.origin ? {
							...item,
							href: nativeLink(item.href)
						} : item),
						{
							id: "history",
							label: librarySections.history,
							href: libraryUrl(home.value, "history")
						},
						{
							id: "later",
							label: librarySections.later,
							href: libraryUrl(home.value, "later")
						},
						...navigation.bookCache ? [{
							id: "books",
							label: "整本缓存",
							href: new URL("#better-eh-books", home.value).href
						}] : [],
						...canConfigureSync() ? [{
							id: "sync-settings",
							label: "同步设置",
							href: syncSettingsUrl(home.value)
						}] : []
					];
				}),
				galleryReadHref: (0, vendor.Rt)(() => {
					let current = page.value;
					if (current.kind !== "gallery") return;
					let thumbnails = current.thumbnails;
					return adapter.readerPageUrl?.(new URL(current.href), 1) ?? (galleryProgress.value ? thumbnails.find((thumb) => thumb.index === 1)?.href : thumbnails[0]?.href);
				}),
				back: (0, vendor.Rt)(() => {
					if (currentUrl.value === home.value) return;
					let state = readNavigationState();
					let previous = state?.betterEh ? state.previousUrl : void 0;
					if (page.value.kind !== "reader") return {
						href: previous ?? home.value,
						label: "返回",
						useHistory: !!previous
					};
					if (readingQueue.value) return {
						href: libraryUrl(home.value, "later"),
						label: "返回稍后阅读",
						useHistory: state?.previousKind === "library"
					};
					let gallery = reader.value?.gallery;
					if (previous && state?.previousKind === "gallery") {
						let previousGallery = new URL(previous);
						let galleryUrl = gallery && new URL(gallery);
						if (!galleryUrl || previousGallery.origin === galleryUrl.origin && previousGallery.pathname.replace(/\/$/, "") === galleryUrl.pathname.replace(/\/$/, "")) return {
							href: previous,
							label: "返回画廊",
							useHistory: !0
						};
					}
					return {
						href: gallery ?? home.value,
						label: gallery ? "返回画廊" : "返回首页",
						useHistory: !1
					};
				})
			};
		}
		function refreshPage() {
			if (page.value.kind === "library") return readLibrary();
			return navigate(currentUrl.value, "refresh");
		}
		function refreshFromTop() {
			let first = readerFrames.value[0];
			if (!reader.value || !first) return refreshPage();
			let chapters = readingQueue.value;
			return navigate(first.href, "refresh", void 0, chapters && {
				chapters,
				chapter: first.chapter
			});
		}
		function openCommentLink(event, href) {
			let url = new URL(href);
			let { kind } = adapter.pageCacheGroup(url);
			url.hash || kind !== "gallery" && kind !== "reader" || activate(event, href);
		}
		function startGalleryReading(event) {
			links.galleryReadHref.value ? activate(event, links.galleryReadHref.value) : navigate(readingGallery.value?.href, "gallery-start");
		}
		function goBack(event) {
			let destination = links.back.value;
			if (!destination || !isPrimaryClick(event)) return;
			event.preventDefault();
			if (location.href !== currentUrl.value) return;
			destination.useHistory ? history.back() : navigate(destination.href, "replace");
		}
		return {
			...links,
			refreshPage,
			refreshFromTop,
			openCommentLink,
			startGalleryReading,
			goBack
		};
	}
	function useAppScroll({ pending, savingTags, hasPrevious, loadingPrevious, page, activeReader: reader }, { readerFrames, tapReader, toggleReaderChrome }, desktopNavigation, busy) {
		let refreshBlocked = (0, vendor.Rt)(() => page.value.kind === "sync-settings" || page.value.kind === "books" || !!(pending.value || savingTags.value));
		return {
			refreshBlocked,
			pullRefreshBlocked: (0, vendor.Rt)(() => refreshBlocked.value || hasPrevious.value || loadingPrevious.value),
			virtual: (0, vendor.Rt)(() => page.value.kind !== "books" && page.value.kind !== "tags" && page.value.kind !== "sync-settings" && page.value.kind !== "rate-limited"),
			scrollItemKeys: (0, vendor.Rt)(() => {
				let current = page.value;
				if (current.kind === "catalog") return current.items.map((item) => item.href);
				if (current.kind === "gallery") return current.thumbnails.map((item) => item.href);
				if (current.kind === "reader") return readerFrames.value.map((frame) => frame.href);
			}),
			contentAttrs: (0, vendor.Rt)(() => ({
				class: {
					"shell main": !0,
					"reader-main": !!reader.value
				},
				"aria-busy": busy.value,
				tabindex: reader.value && !desktopNavigation.value ? 0 : void 0,
				"aria-label": reader.value && !desktopNavigation.value ? "阅读内容，按回车切换菜单" : void 0,
				onClick: tapReader,
				onKeydown: (event) => {
					event.key === "Enter" && event.target === event.currentTarget && reader.value && !desktopNavigation.value && toggleReaderChrome();
				}
			}))
		};
	}
	function getFlightCenter(element) {
		let bounds = element.getBoundingClientRect();
		if (!bounds.width || !bounds.height) return;
		let x = bounds.left + bounds.width / 2;
		let y = bounds.top + bounds.height / 2;
		return x >= 0 && x <= innerWidth && y >= 0 && y <= innerHeight ? {
			x,
			y
		} : void 0;
	}
	function getBookmarkOrigin(source) {
		if (source instanceof HTMLElement) return getFlightCenter(source.querySelector("svg") ?? source);
	}
	function readerFrame(page, href) {
		return {
			href,
			image: page.image,
			width: page.width,
			height: page.height,
			index: page.index
		};
	}
	function readerPageFrames(page, href) {
		return page.frames ?? [readerFrame(page, href)];
	}
	function readerHasNext(page) {
		let last = page.frames?.at(-1)?.index ?? page.index;
		return !!(page.next && (!page.total || last < page.total));
	}
	function firstReaderIndex(page) {
		return page.frames?.[0]?.index ?? page.index;
	}
	function queuedReaderPage(page, gallery) {
		return gallery ? {
			...page,
			gallery: page.gallery ?? gallery.href,
			total: page.total || gallery.pages
		} : page;
	}
	function useIconFlight(token, reducedMotion) {
		let flight;
		let arrival;
		function cancel() {
			flight?.cancel();
			arrival?.cancel();
		}
		function fly(start, destination) {
			if (!start || !destination || !token.value || reducedMotion.value) return !1;
			let end = getFlightCenter(destination);
			if (!end) return !1;
			cancel();
			let arcHeight = Math.min(160, Math.hypot(end.x - start.x, end.y - start.y) * .35);
			let frames = Array.from({ length: 9 }, (_, step) => {
				let progress = step / 8;
				return {
					transform: `translate(${start.x + (end.x - start.x) * progress}px, ${start.y + (end.y - start.y) * progress - arcHeight * progress * (1 - progress)}px) translate(-50%, -50%) scale(${1 - .45 * progress})`,
					opacity: 1 - .8 * progress ** 4
				};
			});
			flight = token.value.animate(frames, {
				duration: 440,
				easing: "cubic-bezier(.25, .75, .35, 1)"
			});
			flight.onfinish = () => {
				if (!destination.isConnected || reducedMotion.value) return;
				arrival = destination.animate([
					{ scale: "1" },
					{
						scale: "1.23",
						offset: .42
					},
					{ scale: "1" }
				], {
					duration: 220,
					easing: "ease-out"
				});
			};
			return !0;
		}
		(0, vendor.mn)(cancel);
		return {
			cancel,
			fly
		};
	}
	function useBookmarkFlight(app, reducedMotion) {
		let token = (0, vendor.yn)(null);
		let noticeDestination = (0, vendor.yn)(null);
		let { cancel, fly } = useIconFlight(token, reducedMotion);
		function sidebarDestination() {
			let sidebar = app.value?.querySelector(".site-sidebar");
			let icon = sidebar?.querySelector("[data-section='later'] svg");
			if (!sidebar || !icon) return;
			let point = getFlightCenter(icon);
			let { top, bottom } = sidebar.getBoundingClientRect();
			if (point && point.y >= top && point.y <= bottom) return icon;
		}
		function flyToNotice(start) {
			return fly(start, noticeDestination.value ?? void 0);
		}
		return {
			cancel,
			fly,
			flyToNotice,
			sidebarDestination,
			token,
			noticeDestination
		};
	}
	var removalMessages = {
		"remove-from-later": "已从稍后阅读移除",
		"remove-from-history": "已删除这条浏览历史",
		"remove-many": "已删除所选记录"
	};
	function writeFeedback(result) {
		if (!result?.items.size) return "操作失败，请重试。";
		let statuses = [...result.items.values()];
		return [
			["applied", "已完成"],
			["conflict", "存在冲突"],
			["unknown", "未确认"],
			["unsent", "未发送"],
			["failed", "本地保存失败"]
		].flatMap(([status, label]) => {
			let count = statuses.filter((value) => value === status).length;
			return count ? [`${count} 项${label}`] : [];
		}).join("，") + "。";
	}
	function useGalleryLibrary({ adapter, navigation, app, desktop, reducedMotion }) {
		let { activeReader: reader, currentUrl, readerGalleryUrl, page, readerChapter, readerIndex, readerSections, readingQueue, startReadingQueue } = navigation;
		let readingLibrary = useReadingLibraryStore();
		let { library, savingLibrary, bookmarksBusy, historyByGalleryHref, progressByGalleryHref, savedGalleryUrls } = (0, vendor.Tt)(readingLibrary);
		let { changeLibrary } = readingLibrary;
		let selectingGalleries = (0, vendor.yn)(!1);
		let cardActionSheet = (0, vendor.yn)();
		let cardActionDialog = (0, vendor.yn)(null);
		let cardActionTrigger;
		let messages = useMessageStore();
		let bookmarkFlight = useBookmarkFlight(app, reducedMotion);
		let pendingRemoval = (0, vendor.yn)();
		let removalError = (0, vendor.yn)("");
		let removalDialog = (0, vendor.Rt)(() => {
			let request = pendingRemoval.value;
			if (!request) return;
			if (request.change.type === "remove-many") {
				let section = librarySections[request.change.section];
				return {
					title: `从${section}批量删除？`,
					message: `将从${section}移除所选的 ${request.change.hrefs.length} 条记录。`,
					confirmLabel: "确认删除"
				};
			}
			let section = request.change.type === "remove-from-history" ? librarySections.history : librarySections.later;
			return {
				title: `从${section}移除？`,
				message: `将从${section}移除《${request.title}》。`,
				confirmLabel: "确认删除"
			};
		});
		let derived = createGalleryLists();
		let { readingGallery, cardRemovalSection } = derived;
		function watchLibrary() {
			(0, vendor.ln)(currentUrl, () => {
				selectingGalleries.value = !1;
				pendingRemoval.value = void 0;
				cardActionSheet.value = void 0;
				cardActionTrigger = void 0;
				messages.clear();
				bookmarkFlight.cancel();
			});
			(0, vendor.ln)([
				currentUrl,
				readerIndex,
				navigation.restoringReader
			], () => {
				if (navigation.restoringReader.value) return;
				let gallery = readingGallery.value;
				if (!gallery) return;
				let section = readerSections.value.find(({ chapter }) => chapter === readerChapter.value);
				let frame = (section && readerPageFrames(section.page, section.url))?.find(({ index }) => index === readerIndex.value);
				let progress = frame ? {
					href: frame.href,
					index: frame.index
				} : void 0;
				changeLibrary({
					type: "visit",
					gallery,
					progress
				});
			}, {
				immediate: !0,
				flush: "post"
			});
			(0, vendor.ln)(desktop, (wide) => {
				wide && closeCardActionSheet();
			});
		}
		function createGalleryLists() {
			let readingGallery = (0, vendor.Rt)(() => {
				let current = page.value;
				if (current.kind === "gallery") {
					let { href, cover, pages, title } = current;
					return {
						href: galleryKey(href),
						cover,
						pages,
						title
					};
				}
				if (reader.value) {
					let queued = readingQueue.value?.[readerChapter.value];
					if (queued) return {
						...queued,
						pages: reader.value.total || queued.pages
					};
					let href = readerGalleryUrl(reader.value);
					if (href) return {
						href: galleryKey(href),
						title: reader.value.title,
						pages: reader.value.total
					};
				}
			});
			let galleryProgress = (0, vendor.Rt)(() => {
				if (page.value.kind !== "gallery" || !readingGallery.value) return;
				let progress = progressByGalleryHref.value[readingGallery.value.href];
				return progress && progress.index > 1 ? progress : void 0;
			});
			let savedForLater = (0, vendor.Rt)(() => savedGalleryUrls.value.has(readingGallery.value?.href ?? ""));
			let cardRemovalSection = (0, vendor.Rt)(() => {
				let sheet = cardActionSheet.value;
				if (!sheet) return;
				return sheet.section ?? (savedGalleryUrls.value.has(galleryKey(sheet.gallery.href)) ? "later" : void 0);
			});
			let catalogLists = (0, vendor.Rt)(() => {
				let current = page.value;
				if (current.kind !== "catalog") return { items: [] };
				let historyByHref = historyByGalleryHref.value;
				let progressByHref = progressByGalleryHref.value;
				let hasProgress = Object.keys(progressByHref).length > 0;
				let withProgress = (items) => {
					if (!hasProgress) return items;
					return items.map((item) => {
						let href = galleryKey(item.href);
						let progress = progressByHref[href];
						if (!progress) return item;
						return {
							...item,
							pages: item.pages || historyByHref.get(href)?.gallery.pages || 0,
							progressIndex: progress.index
						};
					});
				};
				let featured = current.featured;
				return {
					items: withProgress(current.items),
					featured: featured && {
						...featured,
						items: withProgress(featured.items)
					}
				};
			});
			let savedCatalogHrefs = (0, vendor.Rt)(() => {
				let saved = savedGalleryUrls.value;
				if (!saved.size) return /* @__PURE__ */ new Set();
				let { items, featured } = catalogLists.value;
				let galleries = featured ? [...featured.items, ...items] : items;
				return new Set(galleries.filter((item) => saved.has(galleryKey(item.href))).map((item) => item.href));
			});
			return {
				readingGallery,
				readerTotal: (0, vendor.Rt)(() => {
					if (!reader.value) return 0;
					let href = readingGallery.value?.href;
					return reader.value.total || readingGallery.value?.pages || href && historyByGalleryHref.value.get(href)?.gallery.pages || 0;
				}),
				galleryProgress,
				savedForLater,
				cardRemovalSection,
				catalogLists,
				savedCatalogHrefs
			};
		}
		function galleryKey(href) {
			let url = new URL(href);
			return adapter.canonicalGalleryUrl?.(url) ?? url.href;
		}
		function requestRemoval(change, source, title) {
			if (savingLibrary.value || pendingRemoval.value) return;
			let trigger = source instanceof HTMLElement ? source : void 0;
			messages.clear();
			removalError.value = "";
			pendingRemoval.value = {
				change,
				trigger,
				title
			};
		}
		async function closeRemoval() {
			let request = pendingRemoval.value;
			let trigger = request?.change.type === "remove-many" && !selectingGalleries.value ? void 0 : request?.trigger;
			let url = currentUrl.value;
			pendingRemoval.value = void 0;
			await (0, vendor.Zt)();
			if (url !== currentUrl.value) return;
			(trigger?.isConnected ? trigger : app.value?.querySelector(".catalog-title h1"))?.focus({ preventScroll: !0 });
		}
		async function confirmRemoval() {
			let request = pendingRemoval.value;
			if (!request || savingLibrary.value) return;
			removalError.value = "";
			let result = await changeLibrary(request.change);
			if (pendingRemoval.value !== request) return;
			let hrefs = request.change.type === "remove-many" ? request.change.hrefs : [request.change.href];
			let remaining = hrefs.filter((href) => result?.items.get(href) !== "applied");
			if (remaining.length) {
				removalError.value = writeFeedback(result);
				request.change.type === "remove-many" && remaining.length < hrefs.length && (pendingRemoval.value = {
					...request,
					change: {
						...request.change,
						hrefs: remaining
					}
				});
				return;
			}
			let url = currentUrl.value;
			request.change.type === "remove-many" && (selectingGalleries.value = !1);
			await closeRemoval();
			if (currentUrl.value !== url) return;
			messages.success(removalMessages[request.change.type]);
		}
		function openCardActionSheet(event, gallery, section) {
			if (!(event.currentTarget instanceof HTMLElement)) return;
			cardActionTrigger = event.currentTarget;
			cardActionSheet.value = {
				gallery,
				trigger: cardActionTrigger,
				section
			};
		}
		function closeCardActionSheet() {
			cardActionSheet.value = void 0;
		}
		function restoreCardActionFocus() {
			if (cardActionSheet.value) return;
			pendingRemoval.value || cardActionTrigger?.focus({ preventScroll: !0 });
			cardActionTrigger = void 0;
		}
		function submitCardAction(event) {
			let selection = cardActionSheet.value;
			if (!selection) return;
			let section = cardRemovalSection.value;
			closeCardActionSheet();
			if (section) {
				cardActionDialog.value?.closeDialog();
				requestRemoval({
					type: section === "history" ? "remove-from-history" : "remove-from-later",
					href: selection.section ? selection.gallery.href : galleryKey(selection.gallery.href)
				}, selection.trigger, selection.gallery.title);
				return;
			}
			let start = getBookmarkOrigin(event.currentTarget);
			cardActionDialog.value?.closeDialog();
			toggleReadLater(selection.trigger, selection.gallery, start);
		}
		async function showBookmarkResult(saved, start, options = {}) {
			let { batch, added = saved, message } = options;
			let flewToSidebar = added && bookmarkFlight.fly(start, bookmarkFlight.sidebarDestination());
			if (flewToSidebar && !batch) return;
			if (!saved) {
				messages.error(message ?? "保存失败，请重试");
				return;
			}
			let notice = messages.success(batch ? "所选画廊已在稍后阅读" : "已加入稍后阅读", { action: {
				label: "去看看",
				href: libraryUrl(adapter.home(new URL(currentUrl.value)), "later")
			} });
			if (!added || flewToSidebar) return;
			await (0, vendor.Zt)();
			messages.current === notice && bookmarkFlight.flyToNotice(start);
		}
		async function toggleReadLater(source, gallery, start = getBookmarkOrigin(source)) {
			if (!gallery || bookmarksBusy.value) return;
			let { title, cover, pages } = gallery;
			let href = galleryKey(gallery.href);
			if (savedGalleryUrls.value.has(href)) {
				requestRemoval({
					type: "remove-from-later",
					href
				}, source, title);
				return;
			}
			messages.clear();
			bookmarkFlight.cancel();
			let url = currentUrl.value;
			let result = await changeLibrary({
				type: "save-for-later",
				gallery: {
					href,
					title,
					cover,
					pages
				}
			});
			url === currentUrl.value && await showBookmarkResult(result?.items.get(href) === "applied", start, { message: writeFeedback(result) });
		}
		async function saveSelectedForLater(items, event, deselect) {
			if (bookmarksBusy.value || !items.length) return;
			let start = getBookmarkOrigin(event.currentTarget);
			let url = currentUrl.value;
			messages.clear();
			bookmarkFlight.cancel();
			let galleries = items.map(({ href, title, cover, pages }) => ({
				href: galleryKey(href),
				title,
				cover,
				pages
			}));
			let hasNewGallery = galleries.some(({ href }) => !savedGalleryUrls.value.has(href));
			let result = await changeLibrary({
				type: "save-many-for-later",
				galleries
			});
			let completed = items.filter(({ href }) => result?.items.get(galleryKey(href)) === "applied");
			if (url !== currentUrl.value) return;
			let saved = completed.length === items.length;
			if (saved) {
				selectingGalleries.value = !1;
				await (0, vendor.Zt)();
				if (url !== currentUrl.value) return;
				app.value?.querySelector(".catalog-title h1")?.focus({ preventScroll: !0 });
			}
			saved || deselect(completed.map(({ href }) => href));
			await showBookmarkResult(saved, start, {
				batch: !0,
				added: saved && hasNewGallery,
				message: writeFeedback(result)
			});
		}
		function readAll() {
			let chapters = /* @__PURE__ */ new Map();
			for (let { gallery } of library.value.later) {
				let href = galleryKey(gallery.href);
				chapters.has(href) || chapters.set(href, {
					...gallery,
					href
				});
			}
			startReadingQueue([...chapters.values()]);
		}
		watchLibrary();
		function dialogActions() {
			return {
				openCardActionSheet,
				removalDialog,
				removalError,
				requestRemoval,
				closeRemoval,
				confirmRemoval,
				cardActionDialog,
				bookmarkFlightElement: bookmarkFlight.token,
				bookmarkNoticeDestination: bookmarkFlight.noticeDestination
			};
		}
		return {
			...derived,
			selectingGalleries,
			cardActionSheet,
			closeCardActionSheet,
			restoreCardActionFocus,
			submitCardAction,
			...dialogActions(),
			toggleReadLater,
			saveSelectedForLater,
			readAll
		};
	}
	function useGallerySearch(adapter, navigation, header, compactSearch, reducedMotion, activate) {
		let { currentUrl, page, navigate } = navigation;
		let searchOpen = (0, vendor.yn)(!1);
		let tagFlightElement = (0, vendor.yn)(null);
		let tagFlight = useIconFlight(tagFlightElement, reducedMotion);
		let search = (0, vendor.yn)(page.value.kind === "catalog" ? page.value.query : "");
		let uploader = (0, vendor.Rt)(() => page.value.kind === "gallery" ? page.value.uploader : "");
		let uploaderTag = (0, vendor.Rt)(() => uploader.value ? adapter.uploaderSearch?.(new URL(currentUrl.value), uploader.value) : void 0);
		let tagSearch = (0, vendor.yn)();
		let remainingTerms = (0, vendor.Rt)(() => {
			let selected = tagSearch.value?.term.toLowerCase();
			if (!selected) return;
			let terms = searchTokens(search.value);
			let remaining = terms.filter(({ text }) => text.toLowerCase() !== selected);
			if (remaining.length !== terms.length) return remaining;
		});
		let tagInSearch = (0, vendor.Rt)(() => remainingTerms.value !== void 0);
		let tags = useTagDirectoryStore();
		let { remember, refresh } = useSearchHistoryStore();
		function watchSearchContext() {
			(0, vendor.ln)(currentUrl, () => {
				tagFlight.cancel();
				searchOpen.value = !1;
				tagSearch.value = void 0;
				page.value.kind === "catalog" && (search.value = page.value.query);
			});
			(0, vendor.ln)(compactSearch, () => {
				tagFlight.cancel();
				searchOpen.value = !1;
			});
			(0, vendor.ln)(() => page.value.kind, (kind) => {
				(kind === "gallery" || kind === "tags") && tags.load(adapter);
			}, { immediate: !0 });
		}
		function loadTags() {
			return tags.prepareCompletion(adapter);
		}
		function submitSearch(value = search.value) {
			searchOpen.value = !1;
			let query = value.trim();
			search.value = query;
			remember(query);
			navigate(adapter.search(new URL(currentUrl.value), query));
		}
		function openTagSearch(event, tag) {
			if (!isPrimaryClick(event) || !tag.href) return;
			if (!tag.searchTerm || !(event.currentTarget instanceof HTMLElement)) {
				activate(event, tag.href);
				return;
			}
			event.preventDefault();
			let trigger = event.currentTarget;
			tagSearch.value = tagSearch.value?.trigger === trigger ? void 0 : {
				tag,
				trigger,
				href: tag.href,
				term: tag.searchTerm
			};
		}
		function dismissTagSearch(restoreFocus) {
			let trigger = tagSearch.value?.trigger;
			tagSearch.value = void 0;
			restoreFocus && trigger?.focus({ preventScroll: !0 });
		}
		async function toggleTagInSearch() {
			let selection = tagSearch.value;
			if (!selection) return;
			let { term, trigger } = selection;
			let remaining = remainingTerms.value;
			let start = remaining ? void 0 : getFlightCenter(trigger);
			dismissTagSearch(!0);
			search.value = remaining ? remaining.map(({ text }) => text).join(" ") : [search.value.trimEnd(), term].filter(Boolean).join(" ");
			await (0, vendor.Zt)();
			start && tagFlight.fly(start, header.value?.searchIcon());
		}
		function runTagSearch(event) {
			if (!isPrimaryClick(event)) return;
			let selection = tagSearch.value;
			dismissTagSearch(!0);
			if (!selection) return;
			remember(selection.term);
			activate(event, selection.href);
		}
		function openSearch() {
			searchOpen.value = !0;
			refresh();
		}
		async function closeSearch(restoreFocus = !0) {
			if (!searchOpen.value) return;
			searchOpen.value = !1;
			await (0, vendor.Zt)();
			restoreFocus && header.value?.focusSearchToggle();
		}
		watchSearchContext();
		return {
			search,
			searchOpen,
			tagSearch,
			uploaderTag,
			tagFlightElement,
			tagInSearch,
			loadTags,
			submitSearch,
			openTagSearch,
			dismissTagSearch,
			toggleTagInSearch,
			runTagSearch,
			openSearch,
			closeSearch
		};
	}
	function readNavigationState() {
		return history.state;
	}
	function appendUnique(current, incoming, key) {
		let seen = new Set(current.map(key));
		return current.concat(incoming.filter((item) => {
			let itemKey = key(item);
			if (seen.has(itemKey)) return !1;
			seen.add(itemKey);
			return !0;
		}));
	}
	function createNavigationPager({ route, reader }, pagination, loader, { firstReaderPage, lastReaderPage, readerTargetUrl }, viewActive) {
		let appendController;
		function cancelLoadMore() {
			appendController?.abort();
		}
		function nextLoad(direction) {
			if (viewActive?.value === !1 || route.pending.value || appendController || !route.currentUrl.value) return;
			let prepend = direction === "previous";
			let routePage = route.page.value;
			let leading = prepend ? reader.firstSection.value : void 0;
			let current = leading?.page ?? routePage;
			if (current.kind === "tags" || current.kind === "library" || current.kind === "sync-settings" || current.kind === "books" || current.kind === "rate-limited" || prepend && current.kind !== "reader") return;
			let chapter = prepend ? reader.previousChapter.value : current.kind === "reader" && !readerHasNext(current) ? reader.nextChapter.value : void 0;
			if (current.kind === "reader" && (prepend ? !pagination.hasPrevious.value : !pagination.canLoadNextPage.value && !pagination.canLoadNextChapter.value)) return;
			return {
				prepend,
				routePage,
				leading,
				current,
				chapter,
				routeUrl: leading?.url ?? reader.tailUrl.value,
				loading: prepend ? pagination.loadingPrevious : pagination.loadingMore,
				errorMessage: prepend ? pagination.loadPreviousFailure : pagination.loadMoreFailure
			};
		}
		async function appendChapter(load, entry, signal) {
			let { leading, chapter, routePage } = load;
			if (!chapter) return !1;
			if (leading && entry.page.kind === "reader") {
				reader.earlierSections.value = [{
					chapter: leading.chapter - 1,
					url: entry.url,
					page: queuedReaderPage(entry.page, chapter)
				}, ...reader.earlierSections.value];
				return !0;
			}
			let next = await firstReaderPage(entry, signal);
			if (signal.aborted || route.page.value !== routePage) return !1;
			reader.earlierSections.value = reader.readerSections.value;
			reader.tailChapter.value += 1;
			reader.tailUrl.value = next.url;
			route.page.value = queuedReaderPage(next.page, chapter);
			return !0;
		}
		function appendPage(load, entry, direction, targetUrl) {
			let { current, leading, routeUrl } = load;
			if (current.kind === "catalog" && entry.page.kind === "catalog") {
				route.page.value = {
					...current,
					items: appendUnique(current.items, entry.page.items, (item) => item.href),
					next: entry.page.next === targetUrl ? void 0 : entry.page.next
				};
				return;
			}
			if (current.kind === "gallery" && entry.page.kind === "gallery") {
				route.page.value = {
					...current,
					thumbnails: appendUnique(current.thumbnails, entry.page.thumbnails, (item) => item.href),
					next: entry.page.next === targetUrl ? void 0 : entry.page.next
				};
				return;
			}
			if (current.kind !== "reader" || entry.page.kind !== "reader") return;
			let nextPage = mergeFrames(current, entry.page, routeUrl, entry.url, targetUrl, direction, !!reader.readingQueue.value);
			if (leading && reader.earlierSections.value.length) {
				reader.earlierSections.value = [{
					...leading,
					page: nextPage
				}, ...reader.earlierSections.value.slice(1)];
				return;
			}
			route.page.value = nextPage;
		}
		async function loadMore(direction = "next") {
			let load = nextLoad(direction);
			if (!load) return;
			let { prepend, routePage, leading, current, chapter, loading, errorMessage } = load;
			let request = new AbortController();
			appendController = request;
			loading.value = !0;
			try {
				let targetUrl = chapter?.href ?? current[direction] ?? (prepend && current.kind === "reader" ? await readerTargetUrl(current, firstReaderIndex(current) - 1, request.signal) : void 0);
				if (!targetUrl) return;
				let entry = prepend && chapter ? await lastReaderPage(chapter, request.signal) : await loader.load(targetUrl, request.signal);
				if (request.signal.aborted || route.page.value !== routePage) return;
				if (leading && entry.page.kind !== "reader") throw Error("无法加载上一页。");
				if (chapter) {
					if (!await appendChapter(load, entry, request.signal)) return;
				} else appendPage(load, entry, direction, targetUrl);
				errorMessage.value = void 0;
			} catch (error) {
				request.signal.aborted || (errorMessage.value = error instanceof Error ? error.message : "加载更多失败。");
			} finally {
				if (appendController === request) {
					appendController = void 0;
					loading.value = !1;
				}
			}
		}
		async function retryLoadMore(direction = "next") {
			if (route.pending.value || appendController) return;
			direction === "next" && (pagination.loadMoreFailure.value = void 0);
			await loadMore(direction);
		}
		return {
			loadMore,
			cancelLoadMore,
			retryLoadMore
		};
	}
	function mergeFrames(current, nextPage, routeUrl, nextUrl, targetUrl, direction, hasQueue) {
		let prepend = direction === "previous";
		let oldFrames = readerPageFrames(current, routeUrl);
		let incoming = readerPageFrames(nextPage, nextUrl);
		let firstIndex = firstReaderIndex(current);
		let lastIndex = oldFrames.at(-1)?.index ?? current.index;
		let adjacentFrames = incoming.filter((frame) => prepend ? frame.index < firstIndex : frame.index > lastIndex);
		if (prepend && hasQueue && !adjacentFrames.some((frame) => frame.index === firstIndex - 1)) throw Error(`找不到第 ${firstIndex - 1} 页。`);
		let frames = prepend ? appendUnique(adjacentFrames, oldFrames, (item) => item.href) : appendUnique(oldFrames, adjacentFrames, (item) => item.href);
		let nextLink = nextPage[direction];
		let boundary = nextLink === targetUrl || frames.length === oldFrames.length ? void 0 : nextLink;
		return {
			...current,
			[direction]: boundary,
			frames
		};
	}
	function resolveLocalPage(adapter, href) {
		let home = adapter.home(new URL(href));
		if (href === new URL("#better-eh-books", home).href) return {
			kind: "books",
			title: "整本缓存"
		};
		return href === syncSettingsUrl(home) ? {
			kind: "sync-settings",
			title: "同步设置"
		} : libraryPage(href, home);
	}
	function createNavigationState(adapter, initialPage, initialUrl) {
		let currentUrl = (0, vendor._n)(initialUrl);
		function localPage(url) {
			return resolveLocalPage(adapter, url);
		}
		let initialQueue = initialPage.kind === "reader" ? readNavigationState()?.readingQueue : void 0;
		let initialChapter = initialQueue?.chapters[initialQueue.chapter];
		let page = (0, vendor.yn)(localPage(initialUrl) ?? (initialPage.kind === "reader" ? queuedReaderPage(initialPage, initialChapter) : initialPage));
		return {
			route: {
				currentUrl,
				page,
				pending: (0, vendor._n)(),
				failure: (0, vendor.yn)(),
				refreshing: (0, vendor._n)(!1),
				returningToStart: (0, vendor._n)(!1),
				seekingReader: (0, vendor._n)(!1),
				restoringReader: (0, vendor._n)(!1),
				savingTags: (0, vendor._n)(!1),
				galleryRestoration: (0, vendor.yn)()
			},
			reader: createReaderState(page, initialPage, initialUrl, initialQueue),
			localPage
		};
	}
	function createReaderState(page, initialPage, initialUrl, initialQueue) {
		let readingQueue = (0, vendor.yn)(initialQueue?.chapters);
		let readerChapter = (0, vendor._n)(initialQueue?.chapter ?? 0);
		let tailChapter = (0, vendor._n)(readerChapter.value);
		let tailUrl = (0, vendor._n)(initialUrl);
		let earlierSections = (0, vendor.yn)([]);
		let readerSections = (0, vendor.Rt)(() => page.value.kind === "reader" ? [...earlierSections.value, {
			chapter: tailChapter.value,
			url: tailUrl.value,
			page: page.value
		}] : []);
		let activeReader = (0, vendor.Rt)(() => readerSections.value.find((section) => section.chapter === readerChapter.value)?.page);
		let firstSection = (0, vendor.Rt)(() => readerSections.value[0]);
		let previousChapter = (0, vendor.Rt)(() => {
			let first = firstSection.value;
			return first && firstReaderIndex(first.page) === 1 ? readingQueue.value?.[first.chapter - 1] : void 0;
		});
		let nextChapter = (0, vendor.Rt)(() => readingQueue.value?.[tailChapter.value + 1]);
		return {
			readerIndex: (0, vendor._n)(initialPage.kind === "reader" ? initialPage.index : 0),
			readerRevision: (0, vendor._n)(0),
			readerPages: (0, vendor.yn)(null),
			readingQueue,
			readerChapter,
			tailChapter,
			tailUrl,
			earlierSections,
			readerSections,
			activeReader,
			firstSection,
			previousChapter,
			nextChapter
		};
	}
	function createPaginationState({ route, reader }, viewActive) {
		let loadingMore = (0, vendor._n)(!1);
		let loadMoreFailure = (0, vendor.yn)();
		let loadingPrevious = (0, vendor._n)(!1);
		let loadPreviousFailure = (0, vendor.yn)();
		let hasMore = (0, vendor.Rt)(() => {
			let current = route.page.value;
			if (current.kind === "reader") return readerHasNext(current) || !!reader.nextChapter.value;
			return "next" in current && !!current.next;
		});
		let reachedEnd = (0, vendor.Rt)(() => {
			if (viewActive?.value === !1 || hasMore.value || route.pending.value || route.failure.value || loadMoreFailure.value) return !1;
			if (loadingMore.value || loadingPrevious.value) return !1;
			let current = route.page.value;
			if (current.kind === "catalog") return !!(current.items.length || current.featured?.items.length);
			if (current.kind === "gallery") return current.thumbnails.length > 0;
			return current.kind === "reader" && (!current.total || (current.frames?.at(-1)?.index ?? current.index) >= current.total);
		});
		let canLoadNextPage = (0, vendor.Rt)(() => {
			let current = route.page.value;
			return current.kind === "reader" ? readerHasNext(current) : hasMore.value;
		});
		return {
			loadingMore,
			loadMoreFailure,
			loadingPrevious,
			loadPreviousFailure,
			hasMore,
			reachedEnd,
			canLoadNextPage,
			canLoadNextChapter: (0, vendor.Rt)(() => !!reader.nextChapter.value && !canLoadNextPage.value && reader.readerChapter.value === reader.tailChapter.value),
			hasPrevious: (0, vendor.Rt)(() => {
				let first = reader.firstSection.value;
				if (!first) return !1;
				return !!(reader.previousChapter.value || firstReaderIndex(first.page) > 1 && (first.page.previous || reader.readingQueue.value && first.page.gallery));
			})
		};
	}
	var snapshotLimit = 12;
	var usePagedHistoryStore = (0, vendor.Ct)("paged-history", () => {
		let snapshots = (0, vendor.yn)({
			catalog: /* @__PURE__ */ new Map(),
			gallery: /* @__PURE__ */ new Map(),
			"rate-limited": /* @__PURE__ */ new Map(),
			reader: /* @__PURE__ */ new Map()
		});
		function remember(id, snapshot, entries) {
			let { catalog, gallery, reader, "rate-limited": rateLimited } = snapshots.value;
			catalog.delete(id);
			gallery.delete(id);
			rateLimited.delete(id);
			reader.delete(id);
			entries.set(id, snapshot);
			if (entries.size > snapshotLimit) {
				let oldest = entries.keys().next();
				oldest.done || entries.delete(oldest.value);
			}
			(0, vendor.xn)(snapshots);
		}
		function save(id, snapshot) {
			remember(id, snapshot, snapshots.value[snapshot.page.kind]);
		}
		function saveReader(id, snapshot) {
			remember(id, snapshot, snapshots.value.reader);
		}
		function restore(id, url) {
			let { catalog, gallery, "rate-limited": rateLimited } = snapshots.value;
			let snapshot = id && (catalog.get(id) ?? gallery.get(id) ?? rateLimited.get(id));
			if (snapshot && snapshot.url === url) return snapshot;
		}
		function restoreReader(id, url) {
			let snapshot = id && snapshots.value.reader.get(id);
			if (snapshot && snapshot.url === url) return snapshot;
		}
		function clearCatalogs(matches) {
			let { catalog } = snapshots.value;
			if (!matches) catalog.clear();
			else for (let [id, snapshot] of catalog) matches(snapshot.url) && catalog.delete(id);
			(0, vendor.xn)(snapshots);
		}
		function updateGalleryFavorite(matches, favorite) {
			for (let snapshot of snapshots.value.gallery.values()) snapshot.page.kind === "gallery" && matches(snapshot.url) && (snapshot.page = {
				...snapshot.page,
				favorite,
				favoriteNeedsRefresh: !1
			});
		}
		return {
			snapshots,
			save,
			restore,
			saveReader,
			restoreReader,
			clearCatalogs,
			updateGalleryFavorite
		};
	});
	var galleryResizePositionKey = Symbol("gallery resize position");
	var galleryViewportKey = Symbol("gallery viewport");
	function captureScrollPosition(viewport, source) {
		return {
			scrollTop: viewport?.scrollTop ?? 0,
			anchor: viewport ? captureGalleryAnchor(viewport, source) : void 0
		};
	}
	function captureGalleryAnchor(viewport, source) {
		let clicked = source instanceof HTMLElement ? source.closest("[data-gallery-href]") : null;
		if (!viewport.scrollTop && !clicked) return;
		let bounds = viewport.getBoundingClientRect();
		let visibleTop = Math.max(bounds.top, viewport.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0);
		let isVisible = (card) => {
			let { top, bottom } = card.getBoundingClientRect();
			return bottom > visibleTop && top < bounds.bottom;
		};
		let card = clicked && viewport.contains(clicked) && isVisible(clicked) ? clicked : Array.from(viewport.querySelectorAll("[data-gallery-href]")).find(isVisible);
		let href = card?.dataset.galleryHref;
		let group = card?.closest("[data-gallery-group]")?.dataset.galleryGroup;
		if (card && href && group) return {
			href,
			group,
			offset: card.getBoundingClientRect().top - bounds.top
		};
	}
	function newHistoryId() {
		return Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(2))).join("-");
	}
	function useNavigationHistory() {
		let pagedHistory = usePagedHistoryStore();
		let scrollPositions = /* @__PURE__ */ new Map();
		let entryId = readNavigationState()?.entryId ?? newHistoryId();
		readNavigationState()?.entryId || history.replaceState({
			...readNavigationState(),
			entryId
		}, "");
		function isCurrentEntry() {
			return readNavigationState()?.entryId === entryId;
		}
		function remember(url, page, viewport, source, reader) {
			if (page.kind === "reader") {
				reader && pagedHistory.saveReader(entryId, {
					url,
					...reader
				});
				return;
			}
			let position = captureScrollPosition(viewport, source);
			if (page.kind === "catalog" || page.kind === "gallery" || page.kind === "rate-limited") pagedHistory.save(entryId, {
				url,
				page,
				...position
			});
			else {
				scrollPositions.delete(entryId);
				scrollPositions.set(entryId, {
					url,
					...position
				});
				let oldest = scrollPositions.keys().next();
				scrollPositions.size > 24 && !oldest.done && scrollPositions.delete(oldest.value);
			}
		}
		function commit(url, previousUrl, previousKind, readingQueue, push) {
			let previous = readNavigationState();
			let nextId = push ? newHistoryId() : previous?.entryId ?? newHistoryId();
			let state = {
				...previous,
				entryId: nextId,
				readingQueue
			};
			push ? history.pushState({
				entryId: nextId,
				betterEh: !0,
				previousUrl,
				previousKind,
				readingQueue
			}, "", url) : (url !== location.href || state.readingQueue || previous?.readingQueue || !previous?.entryId) && history.replaceState(state, "", url);
			entryId = nextId;
		}
		function replaceReadingChapter(url, readingQueue) {
			history.replaceState({
				...readNavigationState(),
				readingQueue
			}, "", url);
		}
		return {
			remember,
			commit,
			replaceReadingChapter,
			isCurrentEntry,
			restorePage: pagedHistory.restore,
			restoreReader: pagedHistory.restoreReader,
			restoreScrollPosition: (url) => {
				let position = scrollPositions.get(entryId);
				return position?.url === url ? position : void 0;
			},
			clearCatalogs: pagedHistory.clearCatalogs,
			updateGalleryFavorite: pagedHistory.updateGalleryFavorite
		};
	}
	function createReaderPageResolver(adapter, loader, readerGalleryUrl) {
		async function firstReaderPage(entry, signal) {
			let gallery = entry.page.kind === "gallery" ? entry.page : void 0;
			let first = gallery && (adapter.readerPageUrl?.(new URL(gallery.href), 1) ?? gallery.thumbnails.find((thumbnail) => thumbnail.index === 1)?.href);
			let result = first ? await loader.load(first, signal) : entry;
			if (result.page.kind !== "reader" || result.page.index !== 1) throw Error("找不到第 1 页。");
			return {
				url: result.url,
				page: result.page
			};
		}
		async function readerTargetUrl(current, index, signal) {
			let first = firstReaderIndex(current);
			let last = current.frames?.at(-1)?.index ?? current.index;
			let known = current.frames?.find((frame) => frame.index === index)?.href ?? (index === first - 1 ? current.previous : index === last + 1 ? current.next : void 0) ?? (index === 1 ? current.first : void 0);
			if (known) return known;
			let href = readerGalleryUrl(current);
			if (!href) throw Error(`找不到第 ${index} 页。`);
			return galleryReaderUrl(new URL(href), index, signal);
		}
		async function galleryReaderUrl(gallery, index, signal, firstPage) {
			let direct = adapter.readerPageUrl?.(gallery, index);
			if (direct) return direct;
			let target = (await galleryThumbnails(gallery, index, signal, firstPage)).find((thumbnail) => thumbnail.index === index);
			if (!target) throw Error(`找不到第 ${index} 页。`);
			return target.href;
		}
		async function galleryThumbnails(gallery, index, signal, firstPage) {
			let batchUrl = adapter.galleryThumbnailPageUrl;
			let page = firstPage ?? (await loader.load(batchUrl?.(gallery, 0) ?? gallery.href, signal)).page;
			if (page.kind !== "gallery") return [];
			let thumbnails = page.thumbnails;
			if (thumbnails.some((thumbnail) => thumbnail.index === index)) return thumbnails;
			let pageSize = thumbnails.at(-1)?.index ?? 0;
			if (!batchUrl || !pageSize || thumbnails[0]?.index !== 1 || index <= pageSize) return [];
			let batch = await loader.load(batchUrl(gallery, Math.floor((index - 1) / pageSize)), signal);
			return batch.page.kind === "gallery" ? batch.page.thumbnails : [];
		}
		async function lastReaderPage(gallery, signal) {
			let url = new URL(gallery.href);
			let entry = await loader.load(adapter.galleryThumbnailPageUrl?.(url, 0) ?? url.href, signal);
			if (entry.page.kind !== "gallery") throw Error("无法打开上一章。");
			let total = entry.page.pages || gallery.pages;
			if (!total) {
				let first = await firstReaderPage(entry, signal);
				if (first.page.total === 1 || !first.page.total && !first.page.next) return first;
				total = first.page.total;
			}
			if (!total) throw Error("找不到上一章的最后一页。");
			let href = await galleryReaderUrl(url, total, signal, entry.page);
			let last = await loader.load(href, signal);
			if (last.page.kind !== "reader" || last.page.index !== total) throw Error("找不到上一章的最后一页。");
			return {
				url: last.url,
				page: last.page
			};
		}
		return {
			firstReaderPage,
			readerTargetUrl,
			lastReaderPage,
			galleryThumbnails
		};
	}
	function useReaderNavigation(state, adapter, loader, pageHistory, viewActive) {
		let { route, reader } = state;
		let resolver = createReaderPageResolver(adapter, loader, readerGalleryUrl);
		let { galleryThumbnails } = resolver;
		function showReaderFrame(chapter, index) {
			if (viewActive?.value === !1 || !pageHistory.isCurrentEntry()) return;
			let chapters = reader.readingQueue.value;
			if (chapter !== reader.readerChapter.value && chapters) {
				let section = reader.readerSections.value.find((item) => item.chapter === chapter);
				if (!section) return;
				let url = section.page.frames?.find((frame) => frame.index === index)?.href ?? section.url;
				pageHistory.replaceReadingChapter(url, {
					chapters,
					chapter
				});
				route.currentUrl.value = url;
				reader.readerChapter.value = chapter;
				document.title = section.page.title + " · Better EH";
			}
			reader.readerIndex.value = index;
		}
		function readerGalleryUrl(current) {
			let state = readNavigationState();
			return current.gallery ?? (state?.previousKind === "gallery" ? state.previousUrl : void 0);
		}
		async function scrollToReaderFrame(chapter, index, signal, onPositioned) {
			if (!await reader.readerPages.value?.scrollToPage(chapter, index, signal)) return !1;
			if (!signal.aborted) {
				route.restoringReader.value = !1;
				showReaderFrame(chapter, index);
				onPositioned();
			}
			return !0;
		}
		async function restoreReaderPosition(snapshot, title, signal) {
			let positioned = await reader.readerPages.value?.restoreHistoryAnchor(snapshot.anchor, signal);
			if (signal.aborted) return;
			if (!positioned) throw Error("无法恢复阅读位置。");
			document.title = (reader.activeReader.value?.title ?? title) + " · Better EH";
			route.restoringReader.value = !1;
		}
		function captureSnapshot() {
			let tail = reader.readerSections.value.at(-1);
			let anchor = tail && reader.readerPages.value?.captureHistoryAnchor(reader.readerChapter.value, reader.readerIndex.value);
			return tail && anchor ? {
				anchor,
				tail,
				earlier: reader.earlierSections.value
			} : void 0;
		}
		function syncReaderOnNavigation(entry, readerQueue, readerSnapshot) {
			let savedTail = readerSnapshot?.tail;
			reader.readerRevision.value += 1;
			reader.readingQueue.value = readerQueue?.chapters;
			reader.readerChapter.value = readerSnapshot?.anchor.chapter ?? readerQueue?.chapter ?? 0;
			reader.tailChapter.value = savedTail?.chapter ?? reader.readerChapter.value;
			reader.tailUrl.value = savedTail?.url ?? entry.url;
			reader.earlierSections.value = readerSnapshot?.earlier ?? [];
			reader.readerIndex.value = readerSnapshot?.anchor.index ?? (entry.page.kind === "reader" ? entry.page.index : 0);
			return entry.page.kind === "reader" && readerQueue && !readerSnapshot ? queuedReaderPage(entry.page, readerQueue.chapters[readerQueue.chapter]) : entry.page;
		}
		async function loadReaderImage(frame, signal) {
			let entry = await loader.load(frame.reloadHref ?? frame.href, signal, !0);
			if (entry.page.kind !== "reader" || entry.page.index !== frame.index || adapter.pageCacheGroup(new URL(entry.url)).key !== adapter.pageCacheGroup(new URL(frame.href)).key) throw Error("原站没有返回这一页的图片。");
			return entry.page.frames?.find((item) => item.index === frame.index) ?? readerFrame(entry.page, entry.url);
		}
		async function loadReaderThumbnails(chapter, index, signal) {
			let section = reader.readerSections.value.find((section) => section.chapter === chapter);
			let href = section && readerGalleryUrl(section.page);
			return href ? galleryThumbnails(new URL(href), index, signal) : [];
		}
		function controls(navigate) {
			function returnToReaderStart(chapter = reader.readerChapter.value, index = reader.readerIndex.value) {
				let current = reader.activeReader.value;
				if (!current) return Promise.resolve();
				if (reader.readingQueue.value) {
					if (index === 1) return openReaderChapter(chapter - 1);
					if (chapter !== reader.readerChapter.value) return openReaderChapter(chapter);
					return navigate(route.currentUrl.value, "reader-seek", 1);
				}
				return navigate(current.first ?? (current.index === 2 ? current.previous : void 0) ?? readerGalleryUrl(current) ?? route.currentUrl.value, "reader-start");
			}
			function startReadingQueue(chapters) {
				return navigate(chapters[0]?.href, "queue-start", void 0, {
					chapters,
					chapter: 0
				});
			}
			function openReaderChapter(chapter) {
				let chapters = reader.readingQueue.value;
				let gallery = chapters?.[chapter];
				if (!chapters || !gallery) return Promise.resolve();
				return navigate(gallery.href, "queue-chapter", void 0, {
					chapters,
					chapter
				});
			}
			return {
				readerIndex: reader.readerIndex,
				readerChapter: reader.readerChapter,
				readerSections: reader.readerSections,
				activeReader: reader.activeReader,
				readingQueue: reader.readingQueue,
				readerRevision: reader.readerRevision,
				readerPages: reader.readerPages,
				returnToReaderStart,
				startReadingQueue,
				openReaderChapter,
				showReaderFrame,
				readerGalleryUrl,
				loadReaderImage,
				loadReaderThumbnails
			};
		}
		return {
			resolver,
			captureSnapshot,
			syncReaderOnNavigation,
			restoreReaderPosition,
			scrollToReaderFrame,
			controls
		};
	}
	function pagePath(page) {
		return page.kind === "library" ? `/library/${page.section}` : `/${page.kind}`;
	}
	function afterRenderedFrame() {
		return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
	}
	async function stopScrollMomentum(viewport) {
		viewport.classList.add("stop-scroll");
		await afterRenderedFrame();
		viewport.classList.remove("stop-scroll");
	}
	function useRouteNavigation(state, pagination, cancelLoadMore, loader, pageHistory, readerNavigation, view) {
		let { route, reader, localPage } = state;
		let router = (0, vendor.o)();
		let { viewport, pageContent, viewActive } = view;
		let { syncReaderOnNavigation, captureSnapshot, restoreReaderPosition, scrollToReaderFrame, resolver } = readerNavigation;
		let { firstReaderPage, readerTargetUrl } = resolver;
		let active;
		let pageEntrance;
		function showPageEntrance() {
			pageEntrance?.cancel();
			if (viewActive?.value === !1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			pageEntrance = pageContent.value?.animate([{ opacity: 0 }, { opacity: 1 }], {
				duration: 230,
				easing: "ease-in-out"
			});
		}
		function cancelReaderSeek() {
			if (!route.seekingReader.value) return;
			active?.abort();
			active = void 0;
			route.seekingReader.value = !1;
			route.pending.value = void 0;
		}
		function describeNavigation(mode, queue) {
			let reload = mode === "refresh";
			let readerStart = mode === "reader-start";
			let galleryStart = mode === "gallery-start";
			let readerSeek = mode === "reader-seek";
			let queueChapter = mode === "queue-chapter";
			let queueStart = mode === "queue-start";
			let fromStart = readerStart || galleryStart || queueStart || queueChapter;
			let push = mode === "push" || galleryStart || queueStart;
			let current = reader.activeReader.value;
			let chapters = reader.readingQueue.value;
			return {
				reload,
				readerStart,
				readerSeek,
				queueChapter,
				fromStart,
				push,
				current,
				nextQueue: queue ?? (mode === "pop" ? readNavigationState()?.readingQueue : (readerSeek || reload || readerStart) && chapters ? {
					chapters,
					chapter: reader.readerChapter.value
				} : void 0)
			};
		}
		function beginNavigation(url, mode, plan, index) {
			let { reload, readerStart, readerSeek, fromStart, current } = plan;
			if (readerSeek && (!current || !index || !Number.isSafeInteger(index) || index < 1)) return;
			if ((reload || readerStart) && (route.pending.value || route.savingTags.value)) return;
			active?.abort();
			cancelLoadMore();
			pagination.loadMoreFailure.value = void 0;
			pagination.loadPreviousFailure.value = void 0;
			route.refreshing.value = reload;
			route.returningToStart.value = readerStart;
			route.seekingReader.value = readerSeek;
			let keepReader = mode === "pop" && route.page.value.kind === "reader" && pageHistory.isCurrentEntry();
			if (url === route.currentUrl.value && !reload && !fromStart && !readerSeek && (mode !== "pop" || keepReader) && !route.restoringReader.value) {
				active = void 0;
				route.pending.value = void 0;
				route.failure.value = void 0;
				return;
			}
			let request = new AbortController();
			active = request;
			route.pending.value = url;
			route.failure.value = void 0;
			return request;
		}
		async function resolveTarget(url, plan, signal, index, queue) {
			if (plan.queueChapter && queue && await scrollToReaderFrame(queue.chapter, 1, signal, showPageEntrance)) return;
			if (!plan.readerSeek || !plan.current || !index) return url;
			if (await scrollToReaderFrame(reader.readerChapter.value, index, signal, showPageEntrance)) return;
			return readerTargetUrl(plan.current, index, signal);
		}
		async function loadEntry(target, mode, plan, signal, index) {
			let { reload, readerSeek, fromStart, push } = plan;
			let local = localPage(target);
			let historyId = mode === "pop" ? readNavigationState()?.entryId : void 0;
			let restored = pageHistory.restorePage(historyId, target);
			let readerSnapshot = pageHistory.restoreReader(historyId, target);
			let savedTail = readerSnapshot?.tail;
			let entry = local ? {
				url: target,
				page: local
			} : restored ?? (savedTail ? {
				url: target,
				page: savedTail.page
			} : await loader.load(target, signal, reload));
			if (signal.aborted) return;
			if (readerSeek && (entry.page.kind !== "reader" || entry.page.index !== index)) throw Error(`找不到第 ${index} 页。`);
			fromStart && (entry = await firstReaderPage(entry, signal));
			if (signal.aborted) return;
			if (push && entry.url === route.currentUrl.value) return;
			return {
				entry,
				restored,
				readerSnapshot
			};
		}
		async function commitEntry(loaded, mode, plan, signal, source) {
			let { entry, restored, readerSnapshot } = loaded;
			let { nextQueue, reload, push } = plan;
			let readerQueue = entry.page.kind === "reader" ? nextQueue : void 0;
			let scroll = viewport.value;
			if (push && entry.page.kind === "gallery" && scroll?.scrollTop && window.matchMedia("(any-pointer: coarse)").matches) {
				await stopScrollMomentum(scroll);
				if (signal.aborted || viewport.value !== scroll) return;
			}
			!reload && !route.restoringReader.value && pageHistory.remember(route.currentUrl.value, route.page.value, scroll, source, captureSnapshot());
			pageHistory.commit(entry.url, route.currentUrl.value, route.page.value.kind, readerQueue, push);
			route.restoringReader.value = !!readerSnapshot;
			route.galleryRestoration.value = void 0;
			route.currentUrl.value = entry.url;
			route.page.value = syncReaderOnNavigation(entry, readerQueue, readerSnapshot);
			document.title = entry.page.title + " · Better EH";
			let path = pagePath(entry.page);
			router.currentRoute.value.path !== path && await router.replace(path);
			await (0, vendor.Zt)();
			if (signal.aborted) return;
			if (readerSnapshot) {
				await restoreReaderPosition(readerSnapshot, entry.page.title, signal);
				if (signal.aborted) return;
			} else {
				let position = restored ?? (mode === "pop" ? pageHistory.restoreScrollPosition(entry.url) : void 0);
				viewport.value?.scrollTo({
					top: position?.scrollTop ?? 0,
					behavior: "instant"
				});
				route.galleryRestoration.value = position?.anchor;
			}
			reload || showPageEntrance();
		}
		async function navigate(url, mode = "push", index, queue, source) {
			if (!url) return;
			let plan = describeNavigation(mode, queue);
			let request = beginNavigation(url, mode, plan, index);
			if (!request) return;
			try {
				let target = await resolveTarget(url, plan, request.signal, index, queue);
				if (!target) return;
				let loaded = await loadEntry(target, mode, plan, request.signal, index);
				if (!loaded || request.signal.aborted) return;
				await commitEntry(loaded, mode, plan, request.signal, source);
			} catch (error) {
				request.signal.aborted || (route.failure.value = {
					url,
					mode,
					index,
					queue,
					message: error instanceof Error ? error.message : "页面加载失败。"
				});
			} finally {
				if (active === request) {
					active = void 0;
					route.pending.value = void 0;
					route.refreshing.value = !1;
					route.returningToStart.value = !1;
					route.seekingReader.value = !1;
				}
			}
		}
		function retryNavigation() {
			let request = route.failure.value;
			request && navigate(request.url, request.mode, request.index, request.queue);
		}
		function connectLifecycle() {
			let stopNavigation = () => {
				active?.abort();
				cancelLoadMore();
				pageEntrance?.cancel();
			};
			(0, vendor.$t)(() => {
				let local = localPage(route.currentUrl.value);
				(local?.kind === "sync-settings" || local?.kind === "books") && (document.title = local.title + " · Better EH");
				showPageEntrance();
			});
			(0, vendor.mn)(stopNavigation);
			viewActive && (0, vendor.ln)(viewActive, (visible) => {
				visible || stopNavigation();
			});
			history.scrollRestoration = "manual";
			(0, vendor.u)(window, "popstate", () => {
				history.state?.["better-eh-native"] !== !0 && navigate(location.href, "pop");
			});
		}
		connectLifecycle();
		return {
			navigate,
			retryNavigation,
			cancelReaderSeek
		};
	}
	function useSitePageActions(adapter, route, loader, pageCache, pageHistory) {
		async function updateGalleryFavorite(gallery) {
			let favorite = await loader.updateGalleryFavorite(gallery);
			let url = new URL(gallery.href);
			let group = adapter.pageCacheGroup(url).key;
			let matchesGallery = (href) => adapter.pageCacheGroup(new URL(href)).key === group;
			pageCache.update("gallery", (entry) => entry.page.kind === "gallery" && matchesGallery(entry.url) ? {
				...entry,
				page: {
					...entry.page,
					favorite,
					favoriteNeedsRefresh: !1
				}
			} : entry);
			pageHistory.updateGalleryFavorite(matchesGallery, favorite);
			route.page.value.kind === "gallery" && matchesGallery(route.page.value.href) && (route.page.value = {
				...route.page.value,
				favorite,
				favoriteNeedsRefresh: !1
			});
			let href = adapter.navigation?.(url).find((item) => item.id === "favorites")?.href;
			if (href) {
				let favorites = new URL(href);
				let matchesFavorites = (href) => {
					let candidate = new URL(href);
					return candidate.origin === favorites.origin && candidate.pathname.replace(/\/$/, "") === favorites.pathname.replace(/\/$/, "");
				};
				pageCache.update("catalog", (entry) => matchesFavorites(entry.url) ? void 0 : entry);
				pageHistory.clearCatalogs(matchesFavorites);
			}
			return favorite;
		}
		async function commitTagChange(change) {
			let current = route.page.value;
			if (current.kind !== "tags") return;
			if (route.refreshing.value || route.savingTags.value) throw Error("请等当前操作完成后再试。");
			route.savingTags.value = !0;
			try {
				let updated = await loader.submitTagChange(route.currentUrl.value, current, change);
				pageHistory.clearCatalogs();
				route.page.value.kind === "tags" && route.page.value.activeGroup === updated.activeGroup && (route.page.value = updated);
			} finally {
				route.savingTags.value = !1;
			}
		}
		return {
			updateGalleryFavorite,
			commitTagChange,
			loadGalleryComments: loader.loadComments,
			refreshGalleryComments: loader.refreshGalleryComments,
			loadGalleryCommentTotal: adapter.galleryCommentsUrl ? loader.loadGalleryCommentTotal : void 0
		};
	}
	function useNavigation(adapter, initialPage, initialUrl, viewport, pageContent, viewActive, createPageLoader) {
		let state = createNavigationState(adapter, initialPage, initialUrl);
		let { route } = state;
		let pagination = createPaginationState(state, viewActive);
		let loader = createPageLoader(adapter, state.localPage(initialUrl) ? adapter.home(new URL(initialUrl)) : initialUrl, initialPage);
		let pageHistory = useNavigationHistory();
		let readerNavigation = useReaderNavigation(state, adapter, loader, pageHistory, viewActive);
		let pager = createNavigationPager(state, pagination, loader, readerNavigation.resolver, viewActive);
		let router = useRouteNavigation(state, pagination, pager.cancelLoadMore, loader, pageHistory, readerNavigation, {
			viewport,
			pageContent,
			viewActive
		});
		let siteActions = useSitePageActions(adapter, route, loader, loader.cache, pageHistory);
		return {
			bookCache: loader.bookCache,
			...route,
			...pagination,
			...pager,
			...router,
			...readerNavigation.controls(router.navigate),
			...siteActions,
			readNavigationState
		};
	}
	var readerImageLimit = 576;
	function readerImageKey(href) {
		let url = new URL(href);
		return url.origin + url.pathname.replace(/\/$/, "");
	}
	var usePageCacheStore = (0, vendor.Ct)("page-cache", () => {
		let readerImages = (0, vendor.vn)(/* @__PURE__ */ new Map());
		function getReaderImage(href) {
			return readerImages.get(readerImageKey(href));
		}
		function setReaderImage(frame) {
			let key = readerImageKey(frame.href);
			readerImages.delete(key);
			readerImages.set(key, frame);
			let oldest = readerImages.keys().next();
			readerImages.size > readerImageLimit && !oldest.done && readerImages.delete(oldest.value);
		}
		function forgetReaderImage(href, image) {
			let key = readerImageKey(href);
			return readerImages.get(key)?.image === image && readerImages.delete(key);
		}
		return {
			getReaderImage,
			setReaderImage,
			forgetReaderImage
		};
	});
	function useReaderImages(frames, revision, loadImage, viewActive) {
		let cache = usePageCacheStore();
		let books = useBookCacheStore();
		let brokenImages = (0, vendor.vn)(/* @__PURE__ */ new Set());
		let imageRetryErrors = (0, vendor.vn)(/* @__PURE__ */ new Map());
		let requests = (0, vendor.vn)(/* @__PURE__ */ new Map());
		let replacements = (0, vendor.vn)(/* @__PURE__ */ new Map());
		let readerFrames = (0, vendor.Rt)(() => frames.value.map((frame) => {
			let replacement = replacements.get(frame.href) ?? cache.getReaderImage(frame.href);
			return replacement ? {
				...frame,
				...replacement,
				href: frame.href,
				originalHref: replacement.originalHref ?? frame.originalHref
			} : frame;
		}));
		function cancelRetries() {
			for (let request of requests.values()) request.abort();
			requests.clear();
		}
		(0, vendor.ln)(revision, () => {
			cancelRetries();
			brokenImages.clear();
			imageRetryErrors.clear();
			replacements.clear();
		}, { flush: "sync" });
		viewActive && (0, vendor.ln)(viewActive, (active) => {
			active || cancelRetries();
		});
		(0, vendor.mn)(cancelRetries);
		function markBroken(frame) {
			let { href, image } = frame;
			let initial = frames.value.find((item) => item.href === href);
			let replaced = replacements.get(href);
			let cached = cache.getReaderImage(href);
			if (!initial || (replaced ?? cached ?? initial).image !== image) return;
			if (cache.forgetReaderImage(href, image) && !replaced && initial.image !== image) return;
			brokenImages.add(href);
			books.readerFailed(href);
		}
		function rememberImage(frame, size) {
			let candidate = replacements.get(frame.href);
			if (candidate?.image !== frame.image) return;
			let initial = frames.value.find((item) => item.href === frame.href);
			initial && initial.image !== frame.image && cache.setReaderImage({
				...frame,
				...size,
				recovering: void 0
			});
			candidate.recovering && replacements.delete(frame.href);
		}
		function canRetry(href) {
			return brokenImages.has(href) && !requests.has(href) && viewActive?.value !== !1;
		}
		function loadOriginalImage(frame) {
			let { href, originalHref } = frame;
			if (!originalHref || !canRetry(href)) return;
			replacements.set(href, {
				...frame,
				image: originalHref,
				recovering: !0
			});
			imageRetryErrors.delete(href);
			brokenImages.delete(href);
		}
		async function retryImage(frame) {
			let { href } = frame;
			if (!canRetry(href)) return;
			imageRetryErrors.delete(href);
			if (!frame.reloadHref) {
				let source = frame.image === frame.originalHref ? frames.value.find((item) => item.href === href) : frame;
				replacements.set(href, {
					...source ?? frame,
					recovering: !0
				});
				brokenImages.delete(href);
				return;
			}
			let request = new AbortController();
			requests.set(href, request);
			try {
				let replacement = await loadImage(frame, request.signal);
				if (request.signal.aborted) return;
				replacements.set(href, {
					...replacement,
					recovering: !0
				});
				brokenImages.delete(href);
			} catch (error) {
				request.signal.aborted || imageRetryErrors.set(href, error instanceof Error ? error.message : "无法重新加载图片。");
			} finally {
				requests.get(href) === request && requests.delete(href);
			}
		}
		return {
			readerFrames,
			brokenImages,
			imageRetryErrors,
			retryingImages: requests,
			markBroken,
			rememberImage,
			retryImage,
			loadOriginalImage
		};
	}
	function useReaderControls({ desktopNavigation, navigation }) {
		let { activeReader: reader, page, pending, failure, seekingReader, readerIndex, readerChapter, readingQueue, currentUrl, navigate, cancelReaderSeek, openReaderChapter } = navigation;
		let readerChrome = (0, vendor.yn)(!1);
		let chaptersOpen = (0, vendor.yn)(!1);
		let readerProgressDragging = (0, vendor.yn)(!1);
		(0, vendor.ln)(readerProgressDragging, (dragging) => {
			dragging && navigation.cancelLoadMore();
		}, { flush: "sync" });
		let chromeVisible = (0, vendor.Rt)(() => !reader.value || readerChrome.value);
		let readerPreview = (0, vendor.yn)();
		let readerSeekVersion = 0;
		let { start: scheduleReaderSeek, stop: stopReaderSeek } = (0, vendor.y)(commitReaderSeek, 350, { immediate: !1 });
		let readerDisplayIndex = (0, vendor.Rt)(() => readerPreview.value ?? readerIndex.value);
		let readerSeekFailure = (0, vendor.Rt)(() => failure.value?.mode === "reader-seek" || failure.value?.mode === "queue-chapter" ? failure.value : void 0);
		function watchNavigation() {
			(0, vendor.ln)(currentUrl, () => {
				seekingReader.value || clearReaderPreview();
			});
			(0, vendor.ln)(readingQueue, () => {
				chaptersOpen.value = !1;
			});
			(0, vendor.ln)(() => page.value.kind, (kind) => {
				if (kind !== "reader") {
					readerChrome.value = !1;
					clearReaderPreview();
				}
			}, { immediate: !0 });
		}
		function clearReaderPreview() {
			readerSeekVersion += 1;
			stopReaderSeek();
			readerPreview.value = void 0;
		}
		function previewReaderPage(event) {
			if (!(event.target instanceof HTMLInputElement)) return;
			readerSeekVersion += 1;
			readerPreview.value = event.target.valueAsNumber;
			readerSeekFailure.value && (failure.value = void 0);
			cancelReaderSeek();
			scheduleReaderSeek();
		}
		async function commitReaderSeek() {
			let index = readerPreview.value;
			let version = readerSeekVersion;
			reader.value && index && index !== readerIndex.value && !pending.value && await navigate(currentUrl.value, "reader-seek", index);
			version === readerSeekVersion && (readerPreview.value = void 0);
		}
		function toggleReaderChrome() {
			readerChrome.value = !readerChrome.value;
			readerChrome.value || (chaptersOpen.value = !1);
		}
		async function selectReaderChapter(chapter) {
			if (chapter === readerChapter.value) return !1;
			clearReaderPreview();
			await openReaderChapter(chapter);
			return chapter === readerChapter.value;
		}
		function tapReader(event) {
			if (!reader.value || desktopNavigation.value || !isPrimaryClick(event)) return;
			event.target instanceof Element && !event.target.closest("a, button, input, [role='alert']") && toggleReaderChrome();
		}
		watchNavigation();
		return {
			readerChrome,
			chromeVisible,
			chaptersOpen,
			readerProgressDragging,
			readerPreview,
			readerDisplayIndex,
			readerSeekFailure,
			clearReaderPreview,
			previewReaderPage,
			toggleReaderChrome,
			selectReaderChapter,
			tapReader
		};
	}
	function useReaderScroll({ app, navigation, reducedMotion, focusNavigation }, controls) {
		let { activeReader: reader, pending, readerIndex, readerChapter, readingQueue, currentUrl, returnToReaderStart } = navigation;
		let { chromeVisible, clearReaderPreview } = controls;
		let returningToTop = (0, vendor.yn)(!1);
		let { start: scheduleReturnToTopEnd } = (0, vendor.y)(() => returningToTop.value = !1, 200, { immediate: !1 });
		let { y: scrollY, isScrolling } = (0, vendor._)(app, { onScroll: () => {
			returningToTop.value && scheduleReturnToTopEnd();
		} });
		let stoppingScroll = !1;
		let readerStartsLater = (0, vendor.Rt)(() => (reader.value?.frames?.[0]?.index ?? reader.value?.index ?? 1) > 1);
		let showBackToTop = (0, vendor.Rt)(() => chromeVisible.value && (readingQueue.value ? readerChapter.value > 0 || readerIndex.value > 1 : scrollY.value > 1 || readerStartsLater.value));
		let backToTopTitle = (0, vendor.Rt)(() => {
			if (!reader.value) return "回到顶部";
			if (!readingQueue.value) return "回到第 1 页";
			return readerIndex.value === 1 ? "回到上一章第 1 页" : "回到当前章第 1 页";
		});
		(0, vendor.ln)(currentUrl, () => returningToTop.value = !1);
		async function backToTop() {
			let viewport = app.value;
			if (!viewport || pending.value || stoppingScroll) return;
			let url = currentUrl.value;
			let queue = readingQueue.value;
			let chapter = readerChapter.value;
			let index = readerIndex.value;
			queue && clearReaderPreview();
			if (isScrolling.value) {
				stoppingScroll = !0;
				await stopScrollMomentum(viewport);
				stoppingScroll = !1;
				if (app.value !== viewport || pending.value || (queue ? readingQueue.value !== queue : currentUrl.value !== url)) return;
			}
			if (queue) {
				returnToReaderStart(chapter, index);
				return;
			}
			focusNavigation();
			if (readerStartsLater.value) {
				returnToReaderStart();
				return;
			}
			if (!reducedMotion.value) {
				returningToTop.value = !0;
				scheduleReturnToTopEnd();
			}
			viewport.scrollTo({
				top: 0,
				behavior: reducedMotion.value ? "instant" : "smooth"
			});
		}
		return {
			scrollY,
			showBackToTop,
			returningToTop,
			backToTopTitle,
			backToTop
		};
	}
	function useReaderBuffer({ navigation, viewActive }) {
		let images = createReaderImages(navigation, viewActive);
		return {
			...images,
			...createReaderPreload(navigation, images.readerFrames)
		};
	}
	function createReaderImages(navigation, viewActive) {
		let { readerSections } = navigation;
		return useReaderImages((0, vendor.Rt)(() => readerSections.value.flatMap(({ chapter, url, page }) => readerPageFrames(page, url).map((frame) => ({
			...frame,
			chapter
		})))), navigation.readerRevision, navigation.loadReaderImage, viewActive);
	}
	function createReaderPreload(navigation, readerFrames) {
		let { readerChapter, readerIndex, readerSections, readingQueue, hasPrevious, hasMore, loadPreviousFailure, loadMoreFailure, canLoadNextPage } = navigation;
		let activeFramePosition = (0, vendor.Rt)(() => readerFrames.value.findIndex((frame) => frame.chapter === readerChapter.value && frame.index === readerIndex.value));
		let scrollDirection = (0, vendor.yn)();
		(0, vendor.ln)(navigation.readerRevision, () => scrollDirection.value = void 0, { flush: "post" });
		(0, vendor.ln)([readerChapter, readerIndex], ([chapter, index], [previousChapter, previousIndex]) => {
			chapter === previousChapter ? index !== previousIndex && (scrollDirection.value = index < previousIndex ? "previous" : "next") : scrollDirection.value = chapter < previousChapter ? "previous" : "next";
		});
		return {
			activeFramePosition,
			readerPagesAhead: 5,
			readerPagesBehind: 3,
			readerBuffer: (0, vendor.Rt)(() => {
				let first = readerFrames.value[0];
				let last = readerFrames.value.at(-1);
				let chapters = readingQueue.value;
				let head = [];
				let tail = [];
				if (first && hasPrevious.value && !loadPreviousFailure.value) {
					let chapter = first.index > 1 ? first.chapter : first.chapter - 1;
					let index = first.index > 1 ? first.index - 1 : chapters?.[chapter]?.pages || 0;
					head.push(`${chapter}:${index}`);
					index > 1 && head.unshift(`${chapter}:${index - 1}`);
				}
				if (last && hasMore.value && !loadMoreFailure.value) {
					if (canLoadNextPage.value) {
						let total = readerSections.value.at(-1)?.page.total;
						tail.push(`${last.chapter}:${last.index + 1}`);
						(!total || last.index + 2 <= total) && tail.push(`${last.chapter}:${last.index + 2}`);
					} else tail.push(`${last.chapter + 1}:1`);
				}
				return {
					head,
					tail
				};
			}),
			scrollDirection
		};
	}
	function useReaderPreloadDirection(navigation, { readerPreview }, { activeFramePosition, readerFrames, readerPagesAhead, readerPagesBehind, scrollDirection }) {
		let { activeReader: reader, pending, loadingMore, loadingPrevious, hasPrevious, loadPreviousFailure, loadMoreFailure, canLoadNextPage, canLoadNextChapter } = navigation;
		return {
			readerPreloadDirection: (0, vendor.Rt)(() => {
				let position = activeFramePosition.value;
				if (position < 0 || readerPreview.value || pending.value || loadingMore.value || loadingPrevious.value) return;
				let ahead = readerFrames.value.length - 1 - position;
				let needPrevious = position < readerPagesBehind && hasPrevious.value && !loadPreviousFailure.value;
				let needNext = !loadMoreFailure.value && (canLoadNextPage.value && ahead < readerPagesAhead || canLoadNextChapter.value && ahead === 0);
				if (needPrevious && needNext && scrollDirection.value) return scrollDirection.value;
				if (needPrevious && (!needNext || position < ahead)) return "previous";
				return needNext ? "next" : void 0;
			}),
			canPreloadAtBottom: (0, vendor.Rt)(() => !reader.value || canLoadNextChapter.value && !readerPreview.value && !loadingPrevious.value)
		};
	}
	function useReader(options) {
		let { app, navigation } = options;
		let controls = useReaderControls(options);
		let scroll = useReaderScroll(options, controls);
		let buffer = useReaderBuffer(options);
		let preloads = useReaderPreloadDirection(navigation, controls, buffer);
		(0, vendor.$t)(async () => {
			await (0, vendor.Zt)();
			document.activeElement === document.body && app.value?.focus({ preventScroll: !0 });
		});
		return {
			...controls,
			...scroll,
			...buffer,
			...preloads
		};
	}
	var BetterEhApp_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "BetterEhApp",
		props: {
			adapter: {},
			initialPage: {},
			initialUrl: {},
			nativeLink: { type: Function },
			viewActive: {},
			openingNative: {},
			frameNotice: {},
			storage: {},
			syncSettings: {}
		},
		setup(__props) {
			let props = __props;
			let scroll = (0, vendor.cn)("scroll");
			props.storage.loadGalleryImage && (0, vendor.nn)(galleryImageLoaderKey, props.storage.loadGalleryImage);
			let app = (0, vendor.Rt)(() => scroll.value?.viewport ?? null);
			let header = (0, vendor.cn)("header");
			let navigation = useNavigation(props.adapter, props.initialPage, props.initialUrl, app, (0, vendor.Rt)(() => scroll.value?.content ?? null), props.viewActive, props.storage.createPageLoader);
			let { page, navigate, pending, refreshing, returningToStart, seekingReader, activeReader: reader, loadingMore, loadMoreFailure, loadingPrevious, loadPreviousFailure, hasMore, reachedEnd, hasPrevious, loadMore, retryLoadMore } = navigation;
			let { theme, desktopNavigation } = (0, vendor.Tt)(usePreferencesStore());
			useBookCacheStore().initialize(props.adapter, navigation.bookCache);
			let readingLibrary = useReadingLibraryStore();
			readingLibrary.initialize(props.storage.readingLibrary);
			let { bookmarksBusy } = (0, vendor.Tt)(readingLibrary);
			let { readLibrary } = readingLibrary;
			useSearchHistoryStore().initialize(props.storage.searchHistory);
			(0, vendor.$t)(() => document.addEventListener("visibilitychange", refreshLibraryWhenVisible));
			(0, vendor.en)(() => document.removeEventListener("visibilitychange", refreshLibraryWhenVisible));
			(0, vendor.ln)(() => page.value.kind, (kind) => {
				kind === "library" && readLibrary();
			});
			(0, vendor.ln)(() => props.viewActive?.value, refreshLibraryWhenVisible);
			let motion = (0, vendor.h)();
			let reducedMotion = (0, vendor.Rt)(() => motion.value === "reduce");
			let compactSearch = (0, vendor.Rt)(() => !desktopNavigation.value);
			let busy = (0, vendor.Rt)(() => !!(pending.value || loadingMore.value || loadingPrevious.value));
			let galleryLibrary = useGalleryLibrary({
				adapter: props.adapter,
				navigation,
				app,
				desktop: desktopNavigation,
				reducedMotion
			});
			let { readingGallery, readerTotal, savedForLater, toggleReadLater } = galleryLibrary;
			let gallerySearch = useGallerySearch(props.adapter, navigation, header, compactSearch, reducedMotion, activate);
			let { searchOpen, closeSearch } = gallerySearch;
			let readerUi = useReader({
				app,
				navigation,
				viewActive: props.viewActive,
				desktopNavigation,
				reducedMotion,
				focusNavigation: () => header.value?.focusNavigation()
			});
			let { chromeVisible, readerProgressDragging, readerPreloadDirection, canPreloadAtBottom, showBackToTop, returningToTop, backToTopTitle, backToTop } = readerUi;
			(0, vendor.ln)([chromeVisible, () => props.viewActive?.value], ([visible, active]) => {
				visible && active !== !1 || closeSearch(!1);
			});
			(0, vendor.nn)(galleryViewportKey, {
				viewport: app,
				restoration: navigation.galleryRestoration,
				returningToTop
			});
			let { refreshBlocked, pullRefreshBlocked, virtual, scrollItemKeys, contentAttrs } = useAppScroll(navigation, readerUi, desktopNavigation, busy);
			let routing = useAppRouting(navigation, readerUi, galleryLibrary, props.adapter, () => props.nativeLink, readLibrary, activate, () => !!props.syncSettings);
			let { navigationItems, refreshFromTop } = routing;
			let libraryRefreshing = (0, vendor.Rt)(() => page.value.kind === "library" && readingLibrary.sectionBusy(page.value.section));
			function refreshLibraryWhenVisible() {
				document.visibilityState === "visible" && props.viewActive?.value !== !1 && readLibrary();
			}
			function activate(event, url) {
				if (!url || !isPrimaryClick(event)) return;
				event.preventDefault();
				navigate(url, "push", void 0, void 0, event.currentTarget);
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [
				(0, vendor.Gt)(InfiniteScroll_default, {
					ref_key: "scroll",
					ref: scroll,
					class: (0, vendor.Cn)(["eh-app", {
						"has-site-nav": !(0, vendor.Sn)(reader) && (0, vendor.Sn)(navigationItems).length,
						"is-reader": (0, vendor.Sn)(reader)
					}]),
					"content-attrs": (0, vendor.Sn)(contentAttrs),
					"item-keys": (0, vendor.Sn)(scrollItemKeys),
					"content-as": "main",
					virtual: (0, vendor.Sn)(virtual),
					refresh: (0, vendor.Sn)(refreshFromTop),
					"refresh-blocked": (0, vendor.Sn)(searchOpen) || (0, vendor.Sn)(pullRefreshBlocked) || libraryRefreshing.value,
					refreshing: (0, vendor.Sn)(refreshing) || libraryRefreshing.value,
					"load-more": (0, vendor.Sn)(loadMore),
					"retry-load-more": (0, vendor.Sn)(retryLoadMore),
					"loading-blocked": !!((0, vendor.Sn)(pending) || (0, vendor.Sn)(loadingPrevious) || (0, vendor.Sn)(readerProgressDragging)),
					loading: (0, vendor.Sn)(loadingMore),
					"has-more": (0, vendor.Sn)(hasMore),
					error: (0, vendor.Sn)(loadMoreFailure),
					"previous-error": (0, vendor.Sn)(loadPreviousFailure),
					"reached-end": (0, vendor.Sn)(reachedEnd),
					"has-previous": (0, vendor.Sn)(hasPrevious) || (0, vendor.Sn)(loadingPrevious),
					active: __props.viewActive?.value !== !1,
					"show-load-hint": (0, vendor.Sn)(page).kind !== "reader",
					"preload-distance": (0, vendor.Sn)(reader) ? 180 : 760,
					"load-interval": 900,
					"can-preload": (0, vendor.Sn)(canPreloadAtBottom),
					"preload-direction": (0, vendor.Sn)(readerPreloadDirection),
					"end-indicator-class": { "reader-end-reveal": !!((0, vendor.Sn)(reader) && (0, vendor.Sn)(chromeVisible)) },
					"data-theme": (0, vendor.Sn)(theme),
					lang: "zh-CN",
					role: "region",
					"aria-label": "Better EH",
					tabindex: "0"
				}, {
					header: (0, vendor.dn)(() => [(0, vendor.Gt)(AppNavigation_default, {
						ref_key: "header",
						ref: header,
						routing: (0, vendor.Sn)(routing),
						"search-panel": (0, vendor.Sn)(gallerySearch),
						"complete-tags": __props.adapter.completeTags,
						visible: (0, vendor.Sn)(chromeVisible),
						desktop: (0, vendor.Sn)(desktopNavigation),
						"is-reader": !!(0, vendor.Sn)(reader),
						"reader-title": (0, vendor.Sn)(reader)?.title,
						busy: busy.value,
						"refresh-blocked": (0, vendor.Sn)(refreshBlocked) || libraryRefreshing.value,
						refreshing: (0, vendor.Sn)(refreshing) || libraryRefreshing.value,
						"opening-native": __props.openingNative?.value,
						"can-bookmark": !!(0, vendor.Sn)(readingGallery),
						"saved-for-later": (0, vendor.Sn)(savedForLater),
						"bookmarks-busy": (0, vendor.Sn)(bookmarksBusy),
						onNavigate: activate,
						onToggleBookmark: _cache[0] ||= ($event) => (0, vendor.Sn)(toggleReadLater)($event.currentTarget, (0, vendor.Sn)(readingGallery))
					}, null, 8, [
						"routing",
						"search-panel",
						"complete-tags",
						"visible",
						"desktop",
						"is-reader",
						"reader-title",
						"busy",
						"refresh-blocked",
						"refreshing",
						"opening-native",
						"can-bookmark",
						"saved-for-later",
						"bookmarks-busy"
					])]),
					[(0, vendor.Sn)(virtual) ? "virtual" : "default"]: (0, vendor.dn)(({ viewport, preserveEdgePosition }) => [(0, vendor.Gt)(AppPageContent_default, {
						navigation: (0, vendor.Sn)(navigation),
						routing: (0, vendor.Sn)(routing),
						library: (0, vendor.Sn)(galleryLibrary),
						"reader-ui": (0, vendor.Sn)(readerUi),
						"gallery-search": (0, vendor.Sn)(gallerySearch),
						"sync-settings": __props.syncSettings,
						"load-reader-image": __props.storage.loadReaderImage,
						viewport,
						"preserve-edge-position": preserveEdgePosition,
						"native-link": __props.nativeLink,
						active: __props.viewActive?.value !== !1,
						desktop: (0, vendor.Sn)(desktopNavigation),
						busy: busy.value,
						onNavigate: activate
					}, null, 8, [
						"navigation",
						"routing",
						"library",
						"reader-ui",
						"gallery-search",
						"sync-settings",
						"load-reader-image",
						"viewport",
						"preserve-edge-position",
						"native-link",
						"active",
						"desktop",
						"busy"
					])]),
					"after-content": (0, vendor.dn)(() => [((0, vendor.Sn)(page).kind === "catalog" || (0, vendor.Sn)(page).kind === "gallery") && ((0, vendor.Sn)(page).previous || (0, vendor.Sn)(page).next) ? ((0, vendor.tn)(), (0, vendor.Bt)(PageLinks_default, {
						key: 0,
						previous: (0, vendor.Sn)(page).previous,
						next: (0, vendor.Sn)(page).next,
						onNavigate: activate
					}, null, 8, ["previous", "next"])) : (0, vendor.Vt)("", !0)]),
					after: (0, vendor.dn)(({ pullOffset }) => [
						(0, vendor.Gt)(AppReaderControls_default, {
							navigation: (0, vendor.Sn)(navigation),
							"reader-ui": (0, vendor.Sn)(readerUi),
							"reader-total": (0, vendor.Sn)(readerTotal),
							desktop: (0, vendor.Sn)(desktopNavigation),
							active: __props.viewActive?.value !== !1
						}, null, 8, [
							"navigation",
							"reader-ui",
							"reader-total",
							"desktop",
							"active"
						]),
						(0, vendor.Gt)(AppGalleryOverlays_default, {
							"gallery-search": (0, vendor.Sn)(gallerySearch),
							library: (0, vendor.Sn)(galleryLibrary),
							onNavigate: activate
						}, null, 8, ["gallery-search", "library"]),
						__props.openingNative?.value || (0, vendor.Sn)(pending) ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
							key: 0,
							as: "div",
							class: (0, vendor.Cn)(!__props.openingNative?.value && (0, vendor.Sn)(refreshing) && pullOffset > 0 ? "sr-only" : "loading-note")
						}, {
							default: (0, vendor.dn)(() => [(0, vendor.Gt)(LoadingSpinner_default, {
								size: 17,
								"aria-hidden": "true"
							}), (0, vendor.Wt)(" " + (0, vendor.Tn)(__props.openingNative?.value ? "正在打开原站…" : (0, vendor.Sn)(seekingReader) ? "正在跳页" : (0, vendor.Sn)(returningToStart) ? "正在返回第 1 页" : (0, vendor.Sn)(refreshing) ? "正在刷新" : "正在加载"), 1)]),
							_: 1
						}, 8, ["class"])) : (0, vendor.Vt)("", !0)
					]),
					_: 2
				}, 1032, [
					"class",
					"content-attrs",
					"item-keys",
					"virtual",
					"refresh",
					"refresh-blocked",
					"refreshing",
					"load-more",
					"retry-load-more",
					"loading-blocked",
					"loading",
					"has-more",
					"error",
					"previous-error",
					"reached-end",
					"has-previous",
					"active",
					"show-load-hint",
					"preload-distance",
					"can-preload",
					"preload-direction",
					"end-indicator-class",
					"data-theme"
				]),
				__props.frameNotice?.value ? ((0, vendor.tn)(), (0, vendor.Bt)(NativeFrameNotice_default, {
					key: 0,
					notice: __props.frameNotice.value,
					viewport: app.value,
					onDismiss: _cache[1] ||= ($event) => __props.frameNotice.value = void 0
				}, null, 8, ["notice", "viewport"])) : (0, vendor.Vt)("", !0),
				(0, vendor.Gt)(BackToTopButton_default, {
					visible: (0, vendor.Sn)(showBackToTop),
					class: (0, vendor.Cn)({ "is-reader": (0, vendor.Sn)(reader) }),
					"data-theme": (0, vendor.Sn)(theme),
					lang: "zh-CN",
					title: (0, vendor.Sn)(backToTopTitle),
					disabled: !!(0, vendor.Sn)(pending),
					onClick: (0, vendor.Sn)(backToTop)
				}, null, 8, [
					"visible",
					"class",
					"data-theme",
					"title",
					"disabled",
					"onClick"
				])
			], 64));
		}
	});
	var _hoisted_1$19 = ["src", "loading"];
	var GalleryCover_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryCover",
		props: {
			image: {},
			galleryHref: {},
			lazy: { type: Boolean }
		},
		setup(__props) {
			let props = __props;
			let cover = (0, vendor.cn)("cover");
			let { source, loaded, failed } = useGalleryImage(() => props.image, cover, () => !props.lazy, void 0, () => props.galleryHref);
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("img", {
				ref_key: "cover",
				ref: cover,
				src: (0, vendor.Sn)(source),
				alt: "",
				loading: __props.lazy ? "lazy" : "eager",
				decoding: "async",
				onLoad: _cache[0] ||= (...args) => (0, vendor.Sn)(loaded) && (0, vendor.Sn)(loaded)(...args),
				onError: _cache[1] ||= (...args) => (0, vendor.Sn)(failed) && (0, vendor.Sn)(failed)(...args)
			}, null, 40, _hoisted_1$19));
		}
	});
	function usePageContent() {
		let content = (0, vendor.Jt)(pageContentKey);
		if (!content) throw Error("缺少页面上下文。");
		return content;
	}
	var _hoisted_1$18 = {
		class: "books",
		"aria-labelledby": "books-title"
	};
	var _hoisted_2$14 = { class: "catalog-title mb-6 flex flex-wrap items-end justify-between gap-3" };
	var _hoisted_3$11 = {
		key: 0,
		class: "count"
	};
	var _hoisted_4$11 = {
		key: 1,
		class: "empty"
	};
	var _hoisted_5$11 = [
		"href",
		"aria-label",
		"onClick"
	];
	var _hoisted_6$10 = { class: "min-w-0" };
	var _hoisted_7$9 = { class: "text-base leading-snug font-semibold wrap-anywhere" };
	var _hoisted_8$8 = ["href", "onClick"];
	var _hoisted_9$7 = { class: "book-row-actions" };
	var books_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "books",
		setup(__props) {
			let cache = useBookCacheStore();
			let { props, openLink } = usePageContent();
			let priority = {
				saving: 0,
				queued: 1,
				failed: 2,
				paused: 3,
				partial: 4,
				complete: 5
			};
			let entries = (0, vendor.Rt)(() => [...cache.tasks.values()].sort((a, b) => priority[a.status] - priority[b.status]));
			let removal = (0, vendor.yn)();
			let error = (0, vendor.yn)("");
			let messages = useMessageStore();
			function requestRemoval(task) {
				removal.value = task;
				error.value = "";
				messages.clear();
			}
			async function remove() {
				let target = removal.value;
				if (!target) return;
				try {
					let url = props.navigation.currentUrl.value;
					await cache.remove(target.gallery.href);
					if (url !== props.navigation.currentUrl.value || removal.value !== target) return;
					removal.value = void 0;
					messages.success("已删除本机缓存", { duration: 2200 });
				} catch (cause) {
					error.value = cause instanceof Error ? cause.message : "删除失败，请重试。";
				}
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("section", _hoisted_1$18, [
				(0, vendor.zt)("div", _hoisted_2$14, [_cache[1] ||= (0, vendor.zt)("h1", { id: "books-title" }, "整本缓存", -1), entries.value.length ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_3$11, "本机 · " + (0, vendor.Tn)(entries.value.length) + " 本", 1)) : (0, vendor.Vt)("", !0)]),
				(0, vendor.Sn)(cache).readError ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 0,
					as: "div",
					type: "error",
					variant: "notice",
					class: "flex flex-wrap items-center justify-between gap-2"
				}, {
					default: (0, vendor.dn)(() => [(0, vendor.Wt)((0, vendor.Tn)((0, vendor.Sn)(cache).readError) + " ", 1), (0, vendor.Gt)(Button_default, {
						onClick: (0, vendor.Sn)(cache).refresh,
						text: "重试"
					}, null, 8, ["onClick"])]),
					_: 1
				})) : entries.value.length ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_4$11, " 阅读时会自动缓存已加载的内容，也可以在列表或详情页选择「整本缓存」。 ")),
				((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(entries.value, (task) => ((0, vendor.tn)(), (0, vendor.Ht)("article", {
					key: task.gallery.href,
					class: "book-row"
				}, [
					(0, vendor.zt)("a", {
						class: "book-row-cover",
						href: task.gallery.href,
						"aria-label": "打开画廊：" + task.gallery.title,
						onClick: ($event) => (0, vendor.Sn)(openLink)($event, task.gallery.href)
					}, [task.gallery.cover ? ((0, vendor.tn)(), (0, vendor.Bt)(GalleryCover_default, {
						key: 0,
						image: task.gallery.cover,
						lazy: ""
					}, null, 8, ["image"])) : ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.Z), {
						key: 1,
						size: 22,
						"aria-hidden": "true"
					}))], 8, _hoisted_5$11),
					(0, vendor.zt)("div", _hoisted_6$10, [(0, vendor.zt)("h2", _hoisted_7$9, [(0, vendor.zt)("a", {
						href: task.gallery.href,
						onClick: ($event) => (0, vendor.Sn)(openLink)($event, task.gallery.href)
					}, (0, vendor.Tn)(task.gallery.title), 9, _hoisted_8$8)]), (0, vendor.Gt)(BookCacheProgress_default, { href: task.gallery.href }, null, 8, ["href"])]),
					(0, vendor.zt)("div", _hoisted_9$7, [
						task.status !== "complete" || (0, vendor.Sn)(cache).serverScope ? ((0, vendor.tn)(), (0, vendor.Bt)(BookCacheButton_default, {
							key: 0,
							gallery: task.gallery,
							placement: "task"
						}, null, 8, ["gallery"])) : (0, vendor.Vt)("", !0),
						task.progress?.complete ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
							key: 1,
							href: task.gallery.href,
							onClick: ($event) => (0, vendor.Sn)(openLink)($event, task.gallery.href),
							text: "打开画廊"
						}, null, 8, ["href", "onClick"])) : (0, vendor.Vt)("", !0),
						task.status !== "saving" && task.status !== "queued" ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
							key: 2,
							appearance: "icon",
							class: "muted",
							"aria-haspopup": "dialog",
							label: "删除缓存：" + task.gallery.title,
							title: "删除缓存",
							onClick: ($event) => requestRemoval(task),
							icon: (0, vendor.Sn)(vendor.S),
							"icon-size": 17
						}, null, 8, [
							"label",
							"onClick",
							"icon"
						])) : (0, vendor.Vt)("", !0)
					])
				]))), 128)),
				removal.value ? ((0, vendor.tn)(), (0, vendor.Bt)(ConfirmationDialog_default, {
					key: 2,
					title: "删除本机缓存？",
					message: "将删除《" + removal.value.gallery.title + "》已缓存的页面和图片。",
					"confirm-label": "删除缓存",
					busy: !!(0, vendor.Sn)(cache).removing,
					error: error.value,
					onConfirm: remove,
					onCancel: _cache[0] ||= ($event) => removal.value = void 0
				}, null, 8, [
					"message",
					"busy",
					"error"
				])) : (0, vendor.Vt)("", !0)
			]));
		}
	});
	function provideGalleryResizePosition() {
		let viewport = (0, vendor.Jt)(galleryViewportKey)?.viewport;
		let resizePosition = (0, vendor.yn)();
		(0, vendor.nn)(galleryResizePositionKey, resizePosition);
		(0, vendor.u)(() => viewport?.value, "scroll", () => {
			let scroll = viewport?.value;
			let top = resizePosition.value?.scrollTop;
			if (!scroll || top === void 0 || Math.abs(scroll.scrollTop - top) <= 1) return;
			let clampedTop = Math.min(top, Math.max(0, scroll.scrollHeight - scroll.clientHeight));
			Math.abs(scroll.scrollTop - clampedTop) > 1 && (resizePosition.value = void 0);
		}, { passive: !0 });
	}
	function useGallerySelection(props, selecting) {
		let selectedHrefs = (0, vendor.vn)(/* @__PURE__ */ new Set());
		let allItems = (0, vendor.Rt)(() => {
			if (!props.featured) return props.items;
			let unique = new Map(props.featured.items.map((item) => [item.href, item]));
			for (let item of props.items) unique.set(item.href, item);
			return [...unique.values()];
		});
		let selectedItems = (0, vendor.Rt)(() => selectedHrefs.size ? allItems.value.filter((item) => selectedHrefs.has(item.href)) : []);
		let allSelected = (0, vendor.Rt)(() => allItems.value.length > 0 && selectedItems.value.length === allItems.value.length);
		(0, vendor.ln)(selecting, (active) => {
			active || selectedHrefs.clear();
		});
		function changeSelection(href, event) {
			if (!(event.target instanceof HTMLInputElement)) return;
			event.target.checked ? selectedHrefs.add(href) : selectedHrefs.delete(href);
		}
		function deselect(hrefs) {
			for (let href of hrefs) selectedHrefs.delete(href);
		}
		function toggleAll() {
			let clear = allSelected.value;
			selectedHrefs.clear();
			if (clear) return;
			for (let item of allItems.value) selectedHrefs.add(item.href);
		}
		return {
			allItems,
			selectedItems,
			selectedHrefs,
			allSelected,
			changeSelection,
			toggleAll,
			deselect
		};
	}
	var GalleryMoreButton_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryMoreButton",
		props: {
			title: {},
			expanded: { type: Boolean }
		},
		setup(__props) {
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				appearance: "plain",
				icon: (0, vendor.Sn)(vendor.rt),
				"icon-size": 20,
				class: "card-more",
				label: "画廊操作：" + __props.title,
				"aria-haspopup": "dialog",
				"aria-expanded": __props.expanded
			}, null, 8, [
				"icon",
				"label",
				"aria-expanded"
			]));
		}
	});
	var _hoisted_1$17 = ["data-gallery-href"];
	var _hoisted_2$13 = {
		key: 0,
		class: "card-selector"
	};
	var _hoisted_3$10 = [
		"aria-label",
		"checked",
		"disabled"
	];
	var _hoisted_4$10 = ["href"];
	var _hoisted_5$10 = { class: "poster" };
	var _hoisted_6$9 = {
		key: 3,
		class: "page-count"
	};
	var _hoisted_7$8 = { class: "card-meta" };
	var _hoisted_8$7 = {
		key: 0,
		class: "card-tags"
	};
	var _hoisted_9$6 = ["title"];
	var _hoisted_10$6 = {
		key: 1,
		class: "card-category category"
	};
	var _hoisted_11$5 = { class: "truncate" };
	var _hoisted_12$5 = ["aria-label", "title"];
	var _hoisted_13$5 = ["aria-label", "title"];
	var _hoisted_14$4 = ["src"];
	var _hoisted_15$4 = { key: 1 };
	var _hoisted_16$4 = ["datetime"];
	var _hoisted_17$2 = {
		key: 3,
		class: "posted"
	};
	var _hoisted_18$2 = {
		key: 1,
		class: "card-quick-action"
	};
	var dateFormat = new Intl.DateTimeFormat("zh-CN", {
		dateStyle: "medium",
		timeStyle: "short"
	});
	var GalleryCard_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryCard",
		props: {
			item: {},
			grouped: { type: Boolean },
			selecting: { type: Boolean },
			selected: { type: Boolean },
			selectionBusy: { type: Boolean },
			desktop: { type: Boolean },
			expanded: { type: Boolean }
		},
		emits: [
			"navigate",
			"openActions",
			"select"
		],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let failedFlag = (0, vendor.yn)();
			let pageCount = (0, vendor.Rt)(() => {
				let { progressIndex, pages } = props.item;
				if (progressIndex) return pages >= progressIndex ? `${progressIndex}/${pages} 页` : `第 ${progressIndex} 页`;
				return pages ? `${pages} 页` : "";
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("article", {
				class: (0, vendor.Cn)(["gallery-card", { "is-selected": __props.selecting && __props.selected }]),
				"data-gallery-href": __props.item.href,
				role: "listitem"
			}, [
				__props.selecting ? ((0, vendor.tn)(), (0, vendor.Ht)("label", _hoisted_2$13, [(0, vendor.zt)("input", {
					type: "checkbox",
					"aria-label": "选择 " + __props.item.title,
					checked: __props.selected,
					disabled: __props.selectionBusy,
					onChange: _cache[0] ||= ($event) => emit("select", $event)
				}, null, 40, _hoisted_3$10)])) : (0, vendor.Vt)("", !0),
				(0, vendor.zt)("a", {
					class: "card-link",
					href: __props.selecting ? void 0 : __props.item.href,
					onClick: _cache[2] ||= ($event) => !__props.selecting && emit("navigate", $event)
				}, [(0, vendor.zt)("div", _hoisted_5$10, [
					__props.item.cover ? ((0, vendor.tn)(), (0, vendor.Bt)(GalleryCover_default, {
						key: 0,
						image: __props.item.cover,
						lazy: ""
					}, null, 8, ["image"])) : ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.K), {
						key: 1,
						size: 24,
						class: "muted",
						"aria-hidden": "true"
					})),
					__props.item.sourceDevice ? ((0, vendor.tn)(), (0, vendor.Bt)(DeviceSourceIcon_default, {
						key: 2,
						class: "card-device-source",
						device: __props.item.sourceDevice
					}, null, 8, ["device"])) : (0, vendor.Vt)("", !0),
					pageCount.value ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_6$9, (0, vendor.Tn)(pageCount.value), 1)) : (0, vendor.Vt)("", !0)
				]), (0, vendor.zt)("div", _hoisted_7$8, [
					__props.item.highlightedTags?.length ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_8$7, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(__props.item.highlightedTags, (tag) => ((0, vendor.tn)(), (0, vendor.Ht)("span", {
						key: tag.key ?? tag.label,
						title: tag.key ?? tag.label,
						style: (0, vendor.wn)({
							color: tag.color,
							backgroundColor: tag.backgroundColor
						})
					}, (0, vendor.Tn)(tag.label), 13, _hoisted_9$6))), 128))])) : (0, vendor.Vt)("", !0),
					__props.item.category || __props.item.stars !== void 0 ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_10$6, [(0, vendor.zt)("span", _hoisted_11$5, (0, vendor.Tn)(__props.item.category), 1), __props.item.stars === void 0 ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("span", {
						key: 0,
						class: "card-stars",
						style: (0, vendor.wn)({ opacity: __props.item.starOpacity }),
						role: "img",
						"aria-label": `评分 ${__props.item.stars} 星，满分 5 星`,
						title: `${__props.item.stars} / 5`
					}, [((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(5, (index) => (0, vendor.Gt)((0, vendor.Sn)(vendor.E), {
						key: index,
						size: 13,
						fill: "currentColor",
						class: (0, vendor.Cn)({ "star-empty": index > __props.item.stars })
					}, null, 8, ["class"])), 64)), __props.item.stars % 1 ? ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.E), {
						key: 0,
						size: 13,
						fill: "currentColor",
						class: "star-half",
						style: (0, vendor.wn)({ left: Math.floor(__props.item.stars) * 20 + "%" })
					}, null, 8, ["style"])) : (0, vendor.Vt)("", !0)], 12, _hoisted_12$5))])) : (0, vendor.Vt)("", !0),
					((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(__props.grouped ? "h3" : "h2"), { class: "card-title" }, {
						default: (0, vendor.dn)(() => [__props.item.languageFlag ? ((0, vendor.tn)(), (0, vendor.Ht)("span", {
							key: 0,
							class: "card-language",
							role: "img",
							"aria-label": __props.item.languageFlag.label,
							title: __props.item.languageFlag.label
						}, [failedFlag.value === __props.item.languageFlag.src ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_15$4, (0, vendor.Tn)(__props.item.languageFlag.label[0]), 1)) : ((0, vendor.tn)(), (0, vendor.Ht)("img", {
							key: 0,
							src: __props.item.languageFlag.src,
							alt: "",
							onError: _cache[1] ||= ($event) => failedFlag.value = __props.item.languageFlag.src
						}, null, 40, _hoisted_14$4))], 8, _hoisted_13$5)) : (0, vendor.Vt)("", !0), (0, vendor.Wt)(" " + (0, vendor.Tn)(__props.item.title), 1)]),
						_: 1
					})),
					__props.item.recordedAt === void 0 ? __props.item.posted ? ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_17$2, (0, vendor.Tn)(__props.item.posted), 1)) : (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("time", {
						key: 2,
						class: "posted",
						datetime: new Date(__props.item.recordedAt).toISOString()
					}, (0, vendor.Tn)((0, vendor.Sn)(dateFormat).format(__props.item.recordedAt)), 9, _hoisted_16$4))
				])], 8, _hoisted_4$10),
				_ctx.$slots.default ? (0, vendor.fn)(((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_18$2, [__props.desktop ? ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 0 }, [(0, vendor.in)(_ctx.$slots, "default"), (0, vendor.Gt)(BookCacheButton_default, {
					gallery: __props.item,
					placement: "card"
				}, null, 8, ["gallery"])], 64)) : ((0, vendor.tn)(), (0, vendor.Bt)(GalleryMoreButton_default, {
					key: 1,
					title: __props.item.title,
					expanded: __props.expanded,
					onClick: _cache[3] ||= ($event) => emit("openActions", $event)
				}, null, 8, ["title", "expanded"]))], 512)), [[vendor.Nt, !__props.selecting]]) : (0, vendor.Vt)("", !0)
			], 10, _hoisted_1$17));
		}
	});
	var _hoisted_1$16 = ["data-gallery-group"];
	var _hoisted_2$12 = ["data-index", "onFocusin"];
	var GalleryRows_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryRows",
		props: {
			items: {},
			group: {},
			estimateRowSize: { type: Function }
		},
		setup(__props) {
			let props = __props;
			let context = (0, vendor.Jt)(galleryViewportKey);
			let providedResizePosition = (0, vendor.Jt)(galleryResizePositionKey);
			if (!context || !providedResizePosition) throw Error("GalleryRows needs the parent gallery list and app scroll container.");
			let resizePosition = providedResizePosition;
			let { viewport, restoration, returningToTop } = context;
			let list = (0, vendor.cn)("list");
			let geometry = (0, vendor.yn)({
				width: 0,
				columns: 1,
				gap: 0,
				offset: 0,
				headerHeight: 0
			});
			let focusedRow = (0, vendor.yn)();
			let restoringRow = (0, vendor.yn)();
			let resizeAnchor = (0, vendor.yn)();
			let columns = (0, vendor.Rt)(() => geometry.value.columns);
			let count = (0, vendor.Rt)(() => Math.ceil(props.items.length / columns.value));
			let rowKey = (0, vendor.Rt)(() => {
				let { items } = props;
				let columnCount = columns.value;
				return (index) => items[index * columnCount]?.href ?? index;
			});
			let rangeExtractor = (0, vendor.Rt)(() => {
				let retained = [focusedRow.value, restoringRow.value].filter((index) => index !== void 0);
				return (range) => {
					let visible = (0, vendor.n)(range);
					for (let index of retained) index < range.count && !visible.includes(index) && visible.push(index);
					return visible.sort((a, b) => a - b);
				};
			});
			function updateGeometry() {
				let node = list.value;
				let scroll = viewport.value;
				if (!node || !scroll) return;
				let bounds = node.getBoundingClientRect();
				let { width } = bounds;
				if (!width) return;
				let style = getComputedStyle(node);
				let gap = Number.parseFloat(style.getPropertyValue("--gallery-gap"));
				let minWidth = Number.parseFloat(style.getPropertyValue("--gallery-min-column-width"));
				let columns = Number(style.getPropertyValue("--gallery-fixed-columns")) || Math.max(1, Math.floor((width + gap) / (minWidth + gap)));
				let offset = Math.round(bounds.top - scroll.getBoundingClientRect().top + scroll.scrollTop);
				let headerHeight = scroll.querySelector(".masthead")?.getBoundingClientRect().height ?? 0;
				let previous = geometry.value;
				let resized = width !== previous.width || columns !== previous.columns || gap !== previous.gap;
				if (resized && previous.width && !returningToTop.value) {
					let anchor = resizePosition.value?.anchor ?? anchorBeforeResize(scroll.scrollTop);
					if (anchor?.group === props.group) {
						resizePosition.value = { anchor };
						resizeAnchor.value = { ...anchor };
					}
				}
				(resized || offset !== previous.offset || headerHeight !== previous.headerHeight) && (geometry.value = {
					width,
					columns,
					gap,
					offset,
					headerHeight
				});
			}
			let virtualizer = (0, vendor.t)((0, vendor.Rt)(() => {
				let { width, columns, gap, offset } = geometry.value;
				let cardWidth = (width - (columns - 1) * gap) / columns;
				let { items, estimateRowSize } = props;
				return {
					count: count.value,
					enabled: width > 0,
					getScrollElement: () => viewport.value,
					getItemKey: rowKey.value,
					gap,
					scrollMargin: offset,
					overscan: 3,
					useAnimationFrameWithResizeObserver: !0,
					rangeExtractor: rangeExtractor.value,
					estimateSize: (index) => estimateRowSize(items.slice(index * columns, (index + 1) * columns), cardWidth),
					measureElement(element, entry, instance) {
						let bounds = entry?.borderBoxSize[0] ?? element.getBoundingClientRect();
						let measuredWidth = "inlineSize" in bounds ? bounds.inlineSize : bounds.width;
						if (Math.abs(measuredWidth - width) > 1) {
							let index = Number(element.dataset.index);
							return instance.itemSizeCache.get(instance.options.getItemKey(index)) ?? instance.options.estimateSize(index);
						}
						return "blockSize" in bounds ? bounds.blockSize : bounds.height;
					}
				};
			}));
			let rows = (0, vendor.Rt)(() => virtualizer.value.getVirtualItems().map((row) => ({
				index: row.index,
				top: row.start - geometry.value.offset,
				items: props.items.slice(row.index * columns.value, (row.index + 1) * columns.value)
			})));
			function anchorBeforeResize(scrollTop) {
				let { columns, offset, headerHeight, gap } = geometry.value;
				let visibleTop = scrollTop + headerHeight;
				let instance = virtualizer.value;
				if (scrollTop <= 1 || visibleTop < offset || visibleTop >= offset + instance.getTotalSize()) return;
				let row = instance.getVirtualItemForOffset(visibleTop);
				let visibleRow = row && row.end <= visibleTop ? instance.getVirtualItemForOffset(row.end + gap + .01) : row;
				let href = visibleRow && props.items[visibleRow.index * columns]?.href;
				if (visibleRow && href) return {
					href,
					group: props.group,
					offset: visibleRow.start - scrollTop
				};
			}
			(0, vendor.ln)([returningToTop, resizeAnchor], ([returning, anchor]) => {
				virtualizer.value.shouldAdjustScrollPositionOnItemSizeChange = returning || anchor ? () => !1 : void 0;
			}, {
				immediate: !0,
				flush: "sync"
			});
			(0, vendor.ln)([
				list,
				viewport,
				() => props.estimateRowSize
			], updateGeometry, { flush: "post" });
			let geometryFrame = 0;
			(0, vendor.g)(() => [
				viewport.value,
				viewport.value?.querySelector(".masthead"),
				list.value,
				list.value?.closest("main")
			], () => {
				cancelAnimationFrame(geometryFrame);
				geometryFrame = requestAnimationFrame(updateGeometry);
			});
			(0, vendor.mn)(() => {
				cancelAnimationFrame(geometryFrame);
				resizePosition.value?.anchor.group === props.group && (resizePosition.value = void 0);
			});
			function measureRows() {
				list.value?.querySelectorAll(".gallery-row").forEach(virtualizer.value.measureElement);
			}
			function measureRow(element) {
				virtualizer.value.measureElement(element instanceof HTMLElement ? element : null);
			}
			(0, vendor.ln)([
				() => geometry.value.width,
				columns,
				() => props.estimateRowSize
			], async () => {
				virtualizer.value.measure();
				await (0, vendor.Zt)();
				measureRows();
			}, { flush: "post" });
			function restoreRow(node, scroll, index, anchor, resized) {
				let row = node.querySelector(`[data-index="${index}"]`);
				if (!row) return;
				let bounds = row.getBoundingClientRect();
				let viewportTop = scroll.getBoundingClientRect().top;
				let headerBottom = (scroll.querySelector(".masthead")?.getBoundingClientRect().bottom ?? viewportTop) - viewportTop;
				let offset = anchor.offset < scroll.clientHeight && anchor.offset + bounds.height > headerBottom ? anchor.offset : headerBottom;
				let top = bounds.top - viewportTop + scroll.scrollTop - offset;
				if (resized) {
					scroll.scrollTo({
						top,
						behavior: "instant"
					});
					resizePosition.value = {
						anchor,
						scrollTop: scroll.scrollTop
					};
				} else virtualizer.value.scrollToOffset(top);
				return row;
			}
			(0, vendor.ln)([
				restoration,
				resizeAnchor,
				list,
				returningToTop
			], async ([historyAnchor, resized, node, returning], [previousHistory, , previousNode], onCleanup) => {
				if (returning) {
					resizePosition.value = void 0;
					resizeAnchor.value = void 0;
					return;
				}
				let anchor = resized ?? (historyAnchor !== previousHistory || node !== previousNode ? historyAnchor : void 0);
				let scroll = viewport.value;
				if (!anchor || anchor.group !== props.group || !node || !scroll) return;
				let item = props.items.findIndex((item) => item.href === anchor.href);
				if (item < 0) {
					if (resized) {
						resizePosition.value = void 0;
						resizeAnchor.value = void 0;
					}
					return;
				}
				let cancelled = !1;
				onCleanup(() => {
					cancelled = !0;
					restoringRow.value = void 0;
				});
				let index = Math.floor(item / columns.value);
				restoringRow.value = index;
				await afterRenderedFrame();
				if (cancelled) return;
				updateGeometry();
				for (let row of node.querySelectorAll(".gallery-row")) virtualizer.value.resizeItem(Number(row.dataset.index), row.getBoundingClientRect().height);
				await (0, vendor.Zt)();
				if (cancelled) return;
				let row = restoreRow(node, scroll, index, anchor, resized);
				requestAnimationFrame(() => {
					if (cancelled) return;
					restoringRow.value = void 0;
					if (resized) {
						row || (resizePosition.value = void 0);
						resizeAnchor.value = void 0;
					}
				});
			}, { flush: "post" });
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("div", {
				ref_key: "list",
				ref: list,
				class: "gallery-rows",
				style: (0, vendor.wn)({
					height: (0, vendor.Sn)(virtualizer).getTotalSize() + "px",
					"--gallery-columns": columns.value
				}),
				"data-gallery-group": __props.group,
				role: "list",
				onFocusout: _cache[0] ||= ($event) => focusedRow.value = void 0
			}, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(rows.value, (row) => ((0, vendor.tn)(), (0, vendor.Ht)("div", {
				key: row.items[0]?.href ?? row.index,
				ref_for: !0,
				ref: measureRow,
				class: "gallery-row",
				"data-index": row.index,
				style: (0, vendor.wn)({ transform: `translateY(${row.top}px)` }),
				role: "presentation",
				onFocusin: ($event) => focusedRow.value = row.index
			}, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(row.items, (item, index) => (0, vendor.in)(_ctx.$slots, "default", {
				item,
				position: row.index * columns.value + index + 1
			}, void 0, void 0, item.href)), 128))], 44, _hoisted_2$12))), 128))], 44, _hoisted_1$16));
		}
	});
	var FloatingSelectionBar_default = /* @__PURE__ */ (0, vendor.Kt)({
		inheritAttrs: !1,
		__name: "FloatingSelectionBar",
		props: {
			open: { type: Boolean },
			as: {},
			exitLabel: {},
			busy: { type: Boolean }
		},
		emits: ["exit"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let viewport = (0, vendor.Jt)(galleryViewportKey)?.viewport;
			let exit = (0, vendor.cn)("exit");
			(0, vendor.ln)(exit, (button) => button?.focus({ preventScroll: !0 }), { flush: "post" });
			(0, vendor.un)((cleanup) => {
				let visual = window.visualViewport;
				let root = viewport?.value?.parentElement;
				if (!props.open || props.as !== "form" || !visual || !root) return;
				let fitKeyboard = () => {
					let inset = visual.scale <= 1.01 ? Math.max(0, window.innerHeight - visual.height - visual.offsetTop) : 0;
					root.style.setProperty("--selection-keyboard", `${inset}px`);
				};
				fitKeyboard();
				let stop = (0, vendor.u)(visual, ["resize", "scroll"], fitKeyboard);
				cleanup(() => {
					stop();
					root.style.removeProperty("--selection-keyboard");
				});
			});
			return (_ctx, _cache) => (0, vendor.Sn)(viewport) ? ((0, vendor.tn)(), (0, vendor.Bt)(vendor.Lt, {
				key: 0,
				to: (0, vendor.Sn)(viewport)
			}, [(0, vendor.Gt)(vendor.Et, { name: "gallery-selection" }, {
				default: (0, vendor.dn)(() => [__props.open ? ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(__props.as ?? "div"), (0, vendor.Xt)({ key: 0 }, _ctx.$attrs, {
					class: "gallery-selection-bar",
					"aria-busy": __props.busy,
					onKeydown: _cache[1] ||= (0, vendor.Pt)((0, vendor.Ft)(($event) => !__props.busy && emit("exit"), ["prevent"]), ["esc"])
				}), {
					default: (0, vendor.dn)(() => [(0, vendor.in)(_ctx.$slots, "default"), (0, vendor.Gt)(Button_default, {
						ref_key: "exit",
						ref: exit,
						appearance: "icon",
						class: "selection-exit",
						icon: (0, vendor.Sn)(vendor.b),
						"icon-size": 19,
						label: __props.exitLabel,
						tooltip: "",
						disabled: __props.busy,
						onClick: _cache[0] ||= ($event) => emit("exit")
					}, null, 8, [
						"icon",
						"label",
						"disabled"
					])]),
					_: 3
				}, 16, ["aria-busy"])) : (0, vendor.Vt)("", !0)]),
				_: 3
			})], 8, ["to"])) : (0, vendor.Vt)("", !0);
		}
	});
	var _hoisted_1$15 = {
		class: "selection-covers",
		"aria-hidden": "true"
	};
	var _hoisted_2$11 = { class: "selection-count" };
	var GallerySelectionBar_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GallerySelectionBar",
		props: {
			open: { type: Boolean },
			items: {},
			empty: { type: Boolean },
			allSelected: { type: Boolean },
			action: {},
			busy: { type: Boolean }
		},
		emits: [
			"exit",
			"toggleAll",
			"apply"
		],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let covers = (0, vendor.Rt)(() => props.items.slice(0, 2).flatMap(({ href, cover }) => cover ? [{
				href,
				cover
			}] : []));
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(FloatingSelectionBar_default, {
				open: __props.open,
				busy: __props.busy,
				role: "group",
				"aria-label": "批量操作",
				"exit-label": "退出多选",
				onExit: _cache[2] ||= ($event) => emit("exit")
			}, {
				default: (0, vendor.dn)(() => [
					(0, vendor.Gt)(Message_default, {
						as: "span",
						class: "selection-summary",
						"aria-atomic": "true"
					}, {
						default: (0, vendor.dn)(() => [(0, vendor.zt)("span", _hoisted_1$15, [covers.value.length ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.W), {
							key: 0,
							size: 22
						})), ((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(covers.value, (item) => ((0, vendor.tn)(), (0, vendor.Bt)(GalleryCover_default, {
							key: item.href,
							image: item.cover,
							lazy: ""
						}, null, 8, ["image"]))), 128))]), (0, vendor.zt)("span", null, [
							_cache[3] ||= (0, vendor.Wt)("已选 ", -1),
							(0, vendor.zt)("strong", _hoisted_2$11, (0, vendor.Tn)(__props.items.length), 1),
							_cache[4] ||= (0, vendor.Wt)(" 项", -1)
						])]),
						_: 1
					}),
					(0, vendor.Gt)(Button_default, {
						appearance: "plain",
						class: "selection-all",
						text: __props.allSelected ? "取消全选" : "全选",
						"aria-pressed": __props.allSelected,
						disabled: __props.busy || __props.empty,
						onClick: _cache[0] ||= ($event) => emit("toggleAll")
					}, null, 8, [
						"text",
						"aria-pressed",
						"disabled"
					]),
					(0, vendor.Gt)(Button_default, {
						class: "selection-apply",
						variant: __props.action === "delete" ? "danger-subtle" : "primary",
						icon: __props.action === "delete" ? (0, vendor.Sn)(vendor.S) : (0, vendor.Sn)(vendor.gt),
						"icon-size": 17,
						text: __props.action === "delete" ? "删除" : "稍后阅读",
						label: __props.action === "delete" ? "批量删除" : "批量加入稍后阅读",
						"aria-haspopup": __props.action === "delete" ? "dialog" : void 0,
						tooltip: "",
						disabled: __props.busy || !__props.items.length,
						onClick: _cache[1] ||= ($event) => emit("apply", $event)
					}, null, 8, [
						"variant",
						"icon",
						"text",
						"label",
						"aria-haspopup",
						"disabled"
					])
				]),
				_: 1
			}, 8, ["open", "busy"]));
		}
	});
	var _hoisted_1$14 = {
		class: "view-switch flex",
		role: "group"
	};
	var ViewSwitch_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "ViewSwitch",
		props: /*@__PURE__*/ (0, vendor.Yt)({
			options: {},
			compact: { type: Boolean }
		}, {
			modelValue: { required: !0 },
			modelModifiers: {}
		}),
		emits: ["update:modelValue"],
		setup(__props) {
			let selected = (0, vendor.sn)(__props, "modelValue");
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_1$14, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(__props.options, (option) => ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
				key: option.label,
				appearance: __props.compact ? "icon" : "plain",
				label: __props.compact ? option.label : void 0,
				icon: option.icon,
				"icon-size": option.size,
				"aria-pressed": selected.value === option.value,
				onClick: ($event) => selected.value = option.value,
				text: __props.compact ? void 0 : option.label
			}, null, 8, [
				"appearance",
				"label",
				"icon",
				"icon-size",
				"aria-pressed",
				"onClick",
				"text"
			]))), 128))]));
		}
	});
	var _hoisted_1$13 = ["aria-labelledby"];
	var _hoisted_2$10 = { class: "catalog-title flex flex-wrap items-end justify-between gap-4" };
	var _hoisted_3$9 = ["id"];
	var _hoisted_4$9 = {
		key: 0,
		class: "query"
	};
	var _hoisted_5$9 = {
		key: 1,
		class: "catalog-result-summary",
		lang: "en"
	};
	var _hoisted_6$8 = { class: "catalog-controls" };
	var _hoisted_7$7 = { class: "count" };
	var _hoisted_8$6 = { class: "flex min-w-0 items-center gap-2" };
	var _hoisted_9$5 = ["id"];
	var _hoisted_10$5 = {
		key: 0,
		class: "catalog-empty"
	};
	var GalleryList_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryList",
		props: /*@__PURE__*/ (0, vendor.Yt)({
			title: {},
			query: {},
			resultSummary: {},
			items: {},
			itemsTitle: {},
			featured: {},
			listKey: {},
			desktop: { type: Boolean },
			openActionHref: {},
			bulkAction: {},
			selectionBusy: { type: Boolean }
		}, {
			selecting: {
				type: Boolean,
				required: !0
			},
			selectingModifiers: {}
		}),
		emits: /*@__PURE__*/ (0, vendor.Yt)([
			"navigate",
			"openActions",
			"applySelection"
		], ["update:selecting"]),
		setup(__props, { emit: __emit }) {
			let props = __props;
			let { layout } = (0, vendor.Tt)(usePreferencesStore());
			let layouts = [{
				value: "grid",
				label: "网格视图",
				icon: vendor.Q,
				size: 17
			}, {
				value: "list",
				label: "列表视图",
				icon: vendor.U,
				size: 18
			}];
			let selecting = (0, vendor.sn)(__props, "selecting");
			let emit = __emit;
			let headingId = (0, vendor.on)();
			let selectionStart = (0, vendor.cn)("selectionStart");
			let { allItems, selectedItems, selectedHrefs, allSelected, changeSelection, toggleAll, deselect } = useGallerySelection(props, selecting);
			provideGalleryResizePosition();
			let estimateRowSize = (0, vendor.Rt)(() => {
				let listView = layout.value === "list";
				return (items, cardWidth) => {
					let metaHeight = 68.4;
					for (let item of items) {
						let hasCategory = !!item.category || item.stars !== void 0;
						let lines = Number(hasCategory) + Number(item.recordedAt !== void 0 || !!item.posted);
						let tagHeight = item.highlightedTags?.length ? 26 : 0;
						metaHeight = Math.max(metaHeight, 68.4 + 16.5 * lines + tagHeight);
					}
					return 2 + (listView ? Math.max(102.5, metaHeight) : Math.max(0, cardWidth - 2) * 1.25 + metaHeight);
				};
			});
			let groups = (0, vendor.Rt)(() => {
				let main = {
					id: "main",
					title: props.itemsTitle,
					items: props.items
				};
				return props.featured ? [{
					id: "featured",
					...props.featured
				}, main] : [main];
			});
			async function exitSelection() {
				if (!selecting.value || props.selectionBusy) return;
				selecting.value = !1;
				await (0, vendor.Zt)();
				selectionStart.value?.focus({ preventScroll: !0 });
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("section", {
				"aria-labelledby": (0, vendor.Sn)(headingId),
				onKeydown: (0, vendor.Pt)(exitSelection, ["esc"])
			}, [
				(0, vendor.zt)("div", _hoisted_2$10, [(0, vendor.zt)("div", null, [
					(0, vendor.zt)("h1", {
						id: (0, vendor.Sn)(headingId),
						tabindex: "-1"
					}, (0, vendor.Tn)(__props.title), 9, _hoisted_3$9),
					__props.query ? ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_4$9, (0, vendor.Tn)(__props.query), 1)) : (0, vendor.Vt)("", !0),
					__props.resultSummary ? ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_5$9, (0, vendor.Tn)(__props.resultSummary), 1)) : (0, vendor.Vt)("", !0)
				]), (0, vendor.zt)("div", _hoisted_6$8, [
					(0, vendor.zt)("span", _hoisted_7$7, (0, vendor.Tn)((0, vendor.Sn)(allItems).length) + " 个画廊", 1),
					(0, vendor.in)(_ctx.$slots, "controls"),
					(0, vendor.Sn)(allItems).length ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
						key: 0,
						ref_key: "selectionStart",
						ref: selectionStart,
						disabled: __props.selectionBusy,
						"aria-expanded": selecting.value,
						variant: selecting.value ? "primary" : "secondary",
						onClick: _cache[0] ||= ($event) => selecting.value = !selecting.value,
						label: selecting.value ? "取消多选" : void 0,
						text: selecting.value ? "取消" : "多选"
					}, null, 8, [
						"disabled",
						"aria-expanded",
						"variant",
						"label",
						"text"
					])) : (0, vendor.Vt)("", !0),
					(0, vendor.zt)("div", _hoisted_8$6, [(0, vendor.in)(_ctx.$slots, "view-options"), (0, vendor.Gt)(ViewSwitch_default, {
						"model-value": (0, vendor.Sn)(layout) === "list" ? "list" : "grid",
						options: layouts,
						compact: "",
						"aria-label": "浏览布局",
						"onUpdate:modelValue": _cache[1] ||= ($event) => layout.value = $event
					}, null, 8, ["model-value"])])
				])]),
				(0, vendor.in)(_ctx.$slots, "filters"),
				(0, vendor.in)(_ctx.$slots, "notice"),
				(0, vendor.Gt)(GallerySelectionBar_default, {
					open: selecting.value,
					items: (0, vendor.Sn)(selectedItems),
					empty: !(0, vendor.Sn)(allItems).length,
					"all-selected": (0, vendor.Sn)(allSelected),
					action: __props.bulkAction,
					busy: __props.selectionBusy,
					onExit: exitSelection,
					onToggleAll: (0, vendor.Sn)(toggleAll),
					onApply: _cache[2] ||= ($event) => emit("applySelection", (0, vendor.Sn)(selectedItems), $event, (0, vendor.Sn)(deselect))
				}, null, 8, [
					"open",
					"items",
					"empty",
					"all-selected",
					"action",
					"busy",
					"onToggleAll"
				]),
				((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(groups.value, (group) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: group.id }, [group.title && group.items.length ? ((0, vendor.tn)(), (0, vendor.Ht)("h2", {
					key: 0,
					id: (0, vendor.Sn)(headingId) + "-" + group.id,
					class: "mt-8 border-b border-(--line) pb-3 text-xl font-semibold"
				}, (0, vendor.Tn)(group.title), 9, _hoisted_9$5)) : (0, vendor.Vt)("", !0), group.items.length ? ((0, vendor.tn)(), (0, vendor.Bt)(GalleryRows_default, {
					key: __props.listKey,
					class: (0, vendor.Cn)(["catalog-grid", { "list-view": (0, vendor.Sn)(layout) === "list" }]),
					items: group.items,
					group: group.id,
					"estimate-row-size": estimateRowSize.value,
					"aria-labelledby": group.title ? (0, vendor.Sn)(headingId) + "-" + group.id : (0, vendor.Sn)(headingId)
				}, {
					default: (0, vendor.dn)(({ item, position }) => [(0, vendor.Gt)(GalleryCard_default, {
						item,
						grouped: !!group.title,
						selecting: selecting.value,
						selected: (0, vendor.Sn)(selectedHrefs).has(item.href),
						"selection-busy": __props.selectionBusy,
						desktop: __props.desktop,
						expanded: __props.openActionHref === item.href,
						"data-scroll-item": group.id === "main" ? item.href : void 0,
						"aria-posinset": position,
						"aria-setsize": group.items.length,
						onNavigate: ($event) => emit("navigate", $event, item.href),
						onOpenActions: ($event) => emit("openActions", $event, item),
						onSelect: ($event) => (0, vendor.Sn)(changeSelection)(item.href, $event)
					}, (0, vendor.Ut)({ _: 2 }, [_ctx.$slots.quickAction ? {
						name: "default",
						fn: (0, vendor.dn)(() => [(0, vendor.in)(_ctx.$slots, "quickAction", { item })]),
						key: "0"
					} : void 0]), 1032, [
						"item",
						"grouped",
						"selecting",
						"selected",
						"selection-busy",
						"desktop",
						"expanded",
						"data-scroll-item",
						"aria-posinset",
						"aria-setsize",
						"onNavigate",
						"onOpenActions",
						"onSelect"
					])]),
					_: 2
				}, 1032, [
					"class",
					"items",
					"group",
					"estimate-row-size",
					"aria-labelledby"
				])) : (0, vendor.Vt)("", !0)], 64))), 128)),
				(0, vendor.Sn)(allItems).length ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_10$5, [(0, vendor.in)(_ctx.$slots, "empty")]))
			], 40, _hoisted_1$13));
		}
	});
	var _hoisted_1$12 = {
		key: 0,
		class: "filters flex",
		"aria-label": "画廊分类"
	};
	var _hoisted_2$9 = { class: "empty" };
	var CatalogPage_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "CatalogPage",
		props: /*@__PURE__*/ (0, vendor.Yt)({
			page: {},
			items: {},
			featured: {},
			listKey: {},
			savedHrefs: {},
			busy: { type: Boolean },
			desktop: { type: Boolean },
			pendingUrl: {},
			openActionHref: {}
		}, {
			selecting: {
				type: Boolean,
				required: !0
			},
			selectingModifiers: {}
		}),
		emits: /*@__PURE__*/ (0, vendor.Yt)([
			"navigate",
			"changeFilters",
			"saveSelected",
			"toggleReadLater",
			"openActions"
		], ["update:selecting"]),
		setup(__props, { emit: __emit }) {
			let props = __props;
			let selecting = (0, vendor.sn)(__props, "selecting");
			let emit = __emit;
			let filtersPending = (0, vendor.Rt)(() => !!(props.pendingUrl && props.pendingUrl === props.page.defaultFilters?.href));
			let filtersDisabled = (0, vendor.Rt)(() => {
				let disabled = props.page.defaultFilters?.disabled ?? !1;
				return filtersPending.value ? !disabled : disabled;
			});
			function toggleFilters(event) {
				let filters = props.page.defaultFilters;
				filters && emit("changeFilters", filtersPending.value ? void 0 : filters.href, event.currentTarget);
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(GalleryList_default, {
				selecting: selecting.value,
				"onUpdate:selecting": _cache[0] ||= ($event) => selecting.value = $event,
				desktop: __props.desktop,
				"open-action-href": __props.openActionHref,
				onOpenActions: _cache[1] ||= (event, item) => emit("openActions", event, item),
				title: __props.page.title,
				query: __props.page.query,
				"result-summary": __props.page.resultSummary,
				items: __props.items,
				"items-title": __props.page.itemsTitle,
				featured: __props.featured,
				"list-key": __props.listKey,
				"bulk-action": "save",
				"selection-busy": __props.busy,
				onNavigate: _cache[2] ||= (event, href) => emit("navigate", event, href),
				onApplySelection: _cache[3] ||= (items, event, deselect) => emit("saveSelected", items, event, deselect)
			}, {
				"view-options": (0, vendor.dn)(() => [__props.page.defaultFilters ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
					key: 0,
					class: "filter-switch",
					role: "switch",
					"aria-checked": filtersDisabled.value,
					"aria-busy": filtersPending.value,
					onClick: toggleFilters
				}, {
					default: (0, vendor.dn)(() => [..._cache[4] ||= [(0, vendor.Wt)(" 忽略过滤 ", -1), (0, vendor.zt)("span", {
						class: "filter-switch-track",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["aria-checked", "aria-busy"])) : (0, vendor.Vt)("", !0)]),
				filters: (0, vendor.dn)(() => [__props.page.categories.length ? ((0, vendor.tn)(), (0, vendor.Ht)("nav", _hoisted_1$12, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(__props.page.categories, (category) => ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
					appearance: "compact",
					key: category.label,
					"aria-current": category.selected ? "true" : void 0,
					href: category.href,
					onClick: ($event) => emit("navigate", $event, category.href),
					text: category.label
				}, null, 8, [
					"aria-current",
					"href",
					"onClick",
					"text"
				]))), 128))])) : (0, vendor.Vt)("", !0)]),
				empty: (0, vendor.dn)(() => [(0, vendor.zt)("p", _hoisted_2$9, (0, vendor.Tn)(__props.page.emptyMessage ?? "没有找到画廊。可以试试其他关键词或分类。"), 1)]),
				quickAction: (0, vendor.dn)(({ item }) => [(0, vendor.Gt)(BookmarkButton_default, {
					"catalog-title": item.title,
					saved: __props.savedHrefs.has(item.href),
					busy: __props.busy,
					onToggle: ($event) => emit("toggleReadLater", $event, item)
				}, null, 8, [
					"catalog-title",
					"saved",
					"busy",
					"onToggle"
				])]),
				_: 1
			}, 8, [
				"selecting",
				"desktop",
				"open-action-href",
				"title",
				"query",
				"result-summary",
				"items",
				"items-title",
				"featured",
				"list-key",
				"selection-busy"
			]));
		}
	});
	var catalog_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "catalog",
		setup(__props) {
			let { props, openLink } = usePageContent();
			let { page, navigate, currentUrl, pending } = props.navigation;
			let { selectingGalleries, catalogLists, savedCatalogHrefs, cardActionSheet, openCardActionSheet, toggleReadLater, saveSelectedForLater } = props.library;
			let { bookmarksBusy } = (0, vendor.Tt)(useReadingLibraryStore());
			return (_ctx, _cache) => (0, vendor.Sn)(page).kind === "catalog" ? ((0, vendor.tn)(), (0, vendor.Bt)(CatalogPage_default, {
				key: 0,
				selecting: (0, vendor.Sn)(selectingGalleries),
				"onUpdate:selecting": _cache[0] ||= ($event) => (0, vendor.pn)(selectingGalleries) ? selectingGalleries.value = $event : null,
				page: (0, vendor.Sn)(page),
				items: (0, vendor.Sn)(catalogLists).items,
				featured: (0, vendor.Sn)(catalogLists).featured,
				"list-key": (0, vendor.Sn)(currentUrl),
				"saved-hrefs": (0, vendor.Sn)(savedCatalogHrefs),
				busy: (0, vendor.Sn)(bookmarksBusy),
				desktop: (0, vendor.Sn)(props).desktop,
				"pending-url": (0, vendor.Sn)(pending),
				"open-action-href": (0, vendor.Sn)(cardActionSheet)?.gallery.href,
				onNavigate: (0, vendor.Sn)(openLink),
				onChangeFilters: _cache[1] ||= (href, source) => (0, vendor.Sn)(navigate)(href ?? (0, vendor.Sn)(currentUrl), "push", void 0, void 0, source),
				onSaveSelected: (0, vendor.Sn)(saveSelectedForLater),
				onToggleReadLater: _cache[2] ||= (event, gallery) => (0, vendor.Sn)(toggleReadLater)(event.currentTarget, gallery),
				onOpenActions: (0, vendor.Sn)(openCardActionSheet)
			}, null, 8, [
				"selecting",
				"page",
				"items",
				"featured",
				"list-key",
				"saved-hrefs",
				"busy",
				"desktop",
				"pending-url",
				"open-action-href",
				"onNavigate",
				"onSaveSelected",
				"onOpenActions"
			])) : (0, vendor.Vt)("", !0);
		}
	});
	var _hoisted_1$11 = {
		key: 0,
		class: "tabular-nums"
	};
	var _hoisted_2$8 = { class: "gallery-comments-header flex items-center justify-between gap-3 border-b border-solid border-line" };
	var _hoisted_3$8 = ["id"];
	var _hoisted_4$8 = {
		key: 0,
		class: "text-[13px] font-normal text-muted tabular-nums"
	};
	var _hoisted_5$8 = { class: "flex items-center gap-1" };
	var _hoisted_6$7 = {
		key: 1,
		role: "list",
		class: "m-0 list-none divide-y divide-solid divide-line p-0"
	};
	var _hoisted_7$6 = ["data-scroll-item"];
	var _hoisted_8$5 = { class: "flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5" };
	var _hoisted_9$4 = { class: "font-semibold" };
	var _hoisted_10$4 = {
		key: 0,
		class: "text-[12px] text-muted"
	};
	var _hoisted_11$4 = {
		key: 1,
		class: "ml-auto text-[12px] whitespace-nowrap text-muted tabular-nums"
	};
	var _hoisted_12$4 = { class: "mt-1.5 leading-relaxed whitespace-pre-wrap" };
	var _hoisted_13$4 = ["href", "onClick"];
	var GalleryComments_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryComments",
		props: {
			galleryHref: {},
			comments: {},
			active: { type: Boolean },
			loadComments: { type: Function },
			refreshComments: { type: Function },
			loadCommentTotal: { type: Function }
		},
		emits: ["navigate"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let titleId = (0, vendor.on)();
			let dialog = (0, vendor.cn)("dialog");
			let scroll = (0, vendor.cn)("scroll");
			let viewport = (0, vendor.Rt)(() => scroll.value?.viewport ?? null);
			let trigger = (0, vendor.cn)("trigger");
			let open = (0, vendor.yn)(!1);
			let loaded = (0, vendor.yn)();
			let comments = (0, vendor.Rt)(() => loaded.value ?? props.comments);
			let fetchedTotal = (0, vendor.yn)();
			let total = (0, vendor.Rt)(() => comments.value?.total ?? fetchedTotal.value);
			let scrollItemKeys = (0, vendor.Rt)(() => comments.value?.items.map((comment) => String(comment.id)));
			let loading = (0, vendor.yn)(!1);
			let failed = (0, vendor.yn)(!1);
			let refreshing = (0, vendor.yn)(!1);
			let refreshFailed = (0, vendor.yn)(!1);
			let motion = (0, vendor.h)();
			let reducedMotion = (0, vendor.Rt)(() => motion.value === "reduce");
			let pullBlocked = (0, vendor.Rt)(() => !open.value || !props.active || refreshing.value);
			let reachedEnd = (0, vendor.Rt)(() => !(!comments.value?.items.length || comments.value.moreHref || loading.value || failed.value));
			let { y: scrollY, isScrolling, measure } = (0, vendor._)(viewport);
			let closeButton = (0, vendor.cn)("closeButton");
			let stoppingScroll = !1;
			let request;
			let scrollPositions = /* @__PURE__ */ new Map();
			(0, vendor.ln)([
				() => props.active,
				() => props.galleryHref,
				total
			], async ([active, href, count], _, onCleanup) => {
				if (!active || count !== void 0 || !props.loadCommentTotal) return;
				let controller = new AbortController();
				onCleanup(() => controller.abort());
				try {
					let result = await props.loadCommentTotal(href, controller.signal);
					controller.signal.aborted || (fetchedTotal.value = result);
				} catch {}
			}, { immediate: !0 });
			function saveScrollPosition() {
				viewport.value && scrollPositions.set(props.galleryHref, viewport.value.scrollTop);
			}
			function cancelRequest() {
				request?.abort();
				request = void 0;
				loading.value = !1;
				failed.value = !1;
				refreshing.value = !1;
				refreshFailed.value = !1;
			}
			function close() {
				saveScrollPosition();
				open.value = !1;
				cancelRequest();
			}
			function openLink(event, href) {
				emit("navigate", event, href);
				event.defaultPrevented && close();
			}
			async function loadMore() {
				let current = comments.value;
				if (!open.value || !current?.moreHref || request) return;
				let controller = new AbortController();
				request = controller;
				let refresh = failed.value;
				loading.value = !0;
				failed.value = !1;
				try {
					let result = await props.loadComments(current.moreHref, controller.signal, refresh);
					controller.signal.aborted || (loaded.value = {
						items: appendUnique(current.items, result.items, (comment) => comment.id),
						total: result.total ?? current.total,
						moreHref: result.moreHref
					});
				} catch {
					controller.signal.aborted || (failed.value = !0);
				} finally {
					if (request === controller) {
						request = void 0;
						loading.value = !1;
					}
				}
			}
			async function refresh() {
				if (pullBlocked.value) return;
				request?.abort();
				let controller = new AbortController();
				request = controller;
				loading.value = !1;
				refreshing.value = !0;
				refreshFailed.value = !1;
				try {
					let result = await props.refreshComments(props.galleryHref, controller.signal);
					if (controller.signal.aborted) return;
					loaded.value = result;
					failed.value = !1;
					viewport.value?.scrollTo({
						top: 0,
						behavior: "instant"
					});
				} catch {
					controller.signal.aborted || (refreshFailed.value = !0);
				} finally {
					if (request === controller) {
						request = void 0;
						refreshing.value = !1;
					}
				}
			}
			async function backToTop() {
				let element = viewport.value;
				if (!element || stoppingScroll) return;
				if (isScrolling.value) {
					stoppingScroll = !0;
					await stopScrollMomentum(element);
					stoppingScroll = !1;
					if (!open.value || viewport.value !== element) return;
				}
				closeButton.value?.focus({ preventScroll: !0 });
				element.scrollTo({
					top: 0,
					behavior: reducedMotion.value ? "instant" : "smooth"
				});
			}
			function restoreScrollPosition() {
				measure();
				let top = scrollPositions.get(props.galleryHref);
				top !== void 0 && requestAnimationFrame(() => viewport.value?.scrollTo({
					top,
					behavior: "instant"
				}));
			}
			(0, vendor.ln)(() => props.comments, () => {
				cancelRequest();
				loaded.value = void 0;
				fetchedTotal.value = void 0;
			});
			(0, vendor.ln)(() => props.active, (active) => {
				if (!active) {
					dialog.value?.close();
					close();
				}
			}, { flush: "sync" });
			(0, vendor.Qt)(() => {
				dialog.value?.close();
				cancelRequest();
			});
			function restoreFocus() {
				!open.value && props.active && trigger.value?.focus({ preventScroll: !0 });
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [(0, vendor.Gt)(Button_default, {
				appearance: "compact",
				icon: (0, vendor.Sn)(vendor.z),
				"icon-size": 15,
				ref_key: "trigger",
				ref: trigger,
				class: "shrink-0 whitespace-nowrap max-[960px]:min-h-[44px]!",
				"aria-haspopup": "dialog",
				onClick: _cache[0] ||= ($event) => open.value = !0
			}, {
				default: (0, vendor.dn)(() => [_cache[1] ||= (0, vendor.Wt)(" 评论", -1), total.value === void 0 ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_1$11, (0, vendor.Tn)(total.value), 1))]),
				_: 1
			}, 8, ["icon"]), (0, vendor.Gt)(vendor.Et, {
				name: "gallery-comments-drawer",
				onAfterLeave: restoreFocus
			}, {
				default: (0, vendor.dn)(() => [open.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Dialog_default, {
					key: 0,
					ref_key: "dialog",
					ref: dialog,
					class: "gallery-comments-drawer",
					"aria-labelledby": (0, vendor.Sn)(titleId),
					transition: "",
					onDismiss: close,
					onOpened: restoreScrollPosition
				}, {
					default: (0, vendor.dn)(() => [(0, vendor.Gt)(InfiniteScroll_default, {
						ref_key: "scroll",
						ref: scroll,
						class: "gallery-comments-panel gallery-comments-viewport",
						"content-attrs": { class: "px-5 pb-[env(safe-area-inset-bottom)]" },
						"item-keys": scrollItemKeys.value,
						refresh,
						"refresh-blocked": pullBlocked.value,
						refreshing: refreshing.value,
						"load-more": loadMore,
						loading: loading.value,
						"has-more": !!comments.value?.moreHref,
						error: failed.value ? "评论加载失败。" : void 0,
						"reached-end": reachedEnd.value,
						active: open.value && __props.active,
						"preload-distance": 140,
						"aria-busy": loading.value || refreshing.value
					}, {
						header: (0, vendor.dn)(() => [(0, vendor.zt)("header", _hoisted_2$8, [(0, vendor.zt)("h2", {
							id: (0, vendor.Sn)(titleId),
							class: "flex items-baseline gap-2 text-[18px] font-bold"
						}, [_cache[2] ||= (0, vendor.Wt)(" 评论 ", -1), total.value === void 0 ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_4$8, (0, vendor.Tn)(total.value), 1))], 8, _hoisted_3$8), (0, vendor.zt)("div", _hoisted_5$8, [(0, vendor.Gt)(Button_default, {
							appearance: "icon",
							label: "刷新评论",
							tooltip: "",
							loading: refreshing.value,
							onClick: refresh,
							icon: (0, vendor.Sn)(vendor.M),
							"icon-size": 18
						}, null, 8, ["loading", "icon"]), (0, vendor.Gt)(Button_default, {
							appearance: "icon",
							ref_key: "closeButton",
							ref: closeButton,
							label: "关闭评论",
							autofocus: "",
							onClick: close,
							icon: (0, vendor.Sn)(vendor.b)
						}, null, 8, ["icon"])])])]),
						default: (0, vendor.dn)(() => [refreshFailed.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
							key: 0,
							class: "py-3 text-muted",
							text: "刷新评论失败，可点击刷新按钮重试。"
						})) : (0, vendor.Vt)("", !0), comments.value?.items.length ? ((0, vendor.tn)(), (0, vendor.Ht)("ul", _hoisted_6$7, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(comments.value.items, (comment) => ((0, vendor.tn)(), (0, vendor.Ht)("li", {
							key: comment.id,
							class: "py-4 wrap-anywhere",
							"data-scroll-item": comment.id
						}, [(0, vendor.zt)("div", _hoisted_8$5, [
							(0, vendor.zt)("span", _hoisted_9$4, (0, vendor.Tn)(comment.author || "未知作者"), 1),
							comment.posted ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_10$4, (0, vendor.Tn)(comment.posted), 1)) : (0, vendor.Vt)("", !0),
							comment.score === void 0 ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_11$4, " 评分 " + (0, vendor.Tn)(comment.score), 1))
						]), (0, vendor.zt)("p", _hoisted_12$4, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(comment.body, (part, index) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: index }, [part.href ? ((0, vendor.tn)(), (0, vendor.Ht)("a", {
							key: 0,
							class: "gallery-comment-link",
							href: part.href,
							onClick: ($event) => openLink($event, part.href)
						}, (0, vendor.Tn)(part.text), 9, _hoisted_13$4)) : ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 1 }, [(0, vendor.Wt)((0, vendor.Tn)(part.text), 1)], 64))], 64))), 128))])], 8, _hoisted_7$6))), 128))])) : comments.value?.moreHref ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
							key: 2,
							class: "py-5 text-muted",
							text: comments.value ? "暂无评论" : "无法读取评论。"
						}, null, 8, ["text"]))]),
						after: (0, vendor.dn)(() => [(0, vendor.Gt)(BackToTopButton_default, {
							visible: (0, vendor.Sn)(scrollY) > 1,
							label: "回到评论顶部",
							onClick: backToTop
						}, null, 8, ["visible"])]),
						_: 1
					}, 8, [
						"item-keys",
						"refresh-blocked",
						"refreshing",
						"loading",
						"has-more",
						"error",
						"reached-end",
						"active",
						"aria-busy"
					])]),
					_: 1
				}, 8, ["aria-labelledby"])) : (0, vendor.Vt)("", !0)]),
				_: 1
			})], 64));
		}
	});
	var GalleryFavoriteButton_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryFavoriteButton",
		props: {
			page: {},
			favorite: {},
			updateFavorite: { type: Function }
		},
		setup(__props) {
			let props = __props;
			let busy = (0, vendor.yn)(!1);
			let message = (0, vendor.yn)("");
			async function changeFavorite(event) {
				if (!isPrimaryClick(event)) return;
				if (busy.value) {
					event.preventDefault();
					return;
				}
				let { page, favorite } = props;
				message.value = "";
				busy.value = !0;
				try {
					if (favorite && "href" in favorite) {
						let popup = window.open(favorite.href, "_blank", "popup,width=675,height=415");
						if (!popup) return;
						event.preventDefault();
						await new Promise((resolve) => {
							let timer = window.setInterval(() => {
								if (!popup.closed) return;
								window.clearInterval(timer);
								resolve();
							}, 400);
						});
					}
					let updated = await props.updateFavorite(page);
					if (!favorite) return;
					updated.saved === favorite.saved ? "submit" in favorite && (message.value = "站点未更新收藏状态，请重试。") : message.value = updated.saved ? "已加入收藏夹" : "已取消收藏";
				} catch (error) {
					message.value = error instanceof Error ? error.message : "收藏操作失败，请重试。";
				} finally {
					busy.value = !1;
				}
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [(0, vendor.Gt)(Button_default, {
				class: "favorite-button",
				href: __props.favorite && "href" in __props.favorite ? __props.favorite.href : void 0,
				target: __props.favorite && "href" in __props.favorite ? "_blank" : void 0,
				rel: __props.favorite && "href" in __props.favorite ? "noopener" : void 0,
				loading: busy.value,
				"icon-size": 17,
				title: __props.favorite?.saved ? "href" in __props.favorite ? "管理收藏" : "取消收藏" : void 0,
				onClick: changeFavorite
			}, {
				default: (0, vendor.dn)(() => [busy.value ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.Y), {
					key: 0,
					size: 17,
					fill: __props.favorite?.saved ? "currentColor" : "none",
					"aria-hidden": "true"
				}, null, 8, ["fill"])), (0, vendor.Wt)(" " + (0, vendor.Tn)(__props.favorite ? __props.favorite.saved ? "href" in __props.favorite ? "已收藏" : "取消收藏" : "加入收藏" : "查看收藏状态"), 1)]),
				_: 1
			}, 8, [
				"href",
				"target",
				"rel",
				"loading",
				"title"
			]), message.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
				key: 0,
				class: "col-span-full basis-full text-[13px] text-muted",
				text: message.value
			}, null, 8, ["text"])) : (0, vendor.Vt)("", !0)], 64));
		}
	});
	function pageSets(index) {
		return {
			readers: new Set(index.readers),
			images: new Set(index.images)
		};
	}
	function useThumbnailCache(gallery) {
		let cache = useBookCacheStore();
		let task = (0, vendor.Rt)(() => cache.lookup(gallery().href));
		let local = (0, vendor.yn)();
		let readFailed = (0, vendor.yn)(!1);
		let refresh = (0, vendor.yn)(0);
		let remote = (0, vendor.yn)(!1);
		let scope = (0, vendor.Rt)(() => remote.value ? cache.serverScope : "all");
		let server = (0, vendor.Rt)(() => task.value?.server?.pageIndex);
		let confirmed = (0, vendor.Rt)((previous) => {
			if (server.value) return pageSets(server.value);
			return task.value?.selection || task.value?.server?.phase === "failed" ? previous : void 0;
		});
		let missing = (0, vendor.Rt)(() => task.value?.progress?.skipped);
		let failed = (0, vendor.Rt)(() => new Set(missing.value?.pages));
		let failedThumbs = (0, vendor.Rt)(() => new Set(missing.value?.thumbnails));
		let selected = (0, vendor.Rt)(() => task.value?.selection);
		let selection = (0, vendor.Rt)(() => new Map(selected.value?.map((index, position) => [index, position])));
		let processed = (0, vendor.Rt)(() => {
			let current = task.value;
			if (current?.activePage) return (selection.value.get(current.activePage) ?? -1) + 1;
			return current?.status === "saving" && current.server ? current.batchSize ?? 0 : 0;
		});
		let busy = (0, vendor.Rt)(() => !task.value?.selection && (task.value?.status === "queued" || task.value?.status === "saving"));
		let failedRemote = (0, vendor.Rt)(() => new Set(task.value?.server?.failedPages));
		let failures = (0, vendor.Rt)(() => [...remote.value ? failedRemote.value : /* @__PURE__ */ new Set([...failed.value, ...failedThumbs.value])].filter((index) => !selection.value.has(index)));
		(0, vendor.u)(window, "focus", () => refresh.value++);
		(0, vendor.ln)([
			() => gallery().href,
			() => gallery().thumbnails,
			refresh
		], async ([href, thumbnails], previous, onCleanup) => {
			if (href !== previous[0]) {
				local.value = void 0;
				remote.value = !1;
			}
			readFailed.value = !1;
			if (!cache.available || !thumbnails.length) return;
			let pages = {
				readers: (0, vendor.vn)(/* @__PURE__ */ new Set()),
				images: (0, vendor.vn)(/* @__PURE__ */ new Set())
			};
			let stop = cache.onPageSaved(href, (kind, index) => pages[kind].add(index));
			let cancelled = !1;
			onCleanup(() => {
				cancelled = !0;
				stop?.();
			});
			try {
				let saved = await cache.pageIndex(href, thumbnails);
				if (!cancelled && saved) {
					for (let index of saved.readers) pages.readers.add(index);
					for (let index of saved.images) pages.images.add(index);
					local.value = pages;
				}
			} catch {
				if (!cancelled) {
					readFailed.value = !0;
					local.value = void 0;
				}
			}
		}, { immediate: !0 });
		function runningStatus(index, complete, partial) {
			let position = selection.value.get(index);
			if (position !== void 0 && position >= processed.value) return {
				status: "queued",
				label: "排队中",
				description: "等待缓存"
			};
			if (remote.value) {
				if (position !== void 0) return {
					status: "saving",
					label: "同步中",
					description: "正在补齐并同步此页"
				};
				return;
			}
			if (task.value?.activePage !== index) return;
			if (complete) return {
				status: "saving",
				label: "重试中",
				description: "正在重试缩略图"
			};
			let steps = +!!partial;
			return {
				status: "saving",
				label: partial ? "1/2" : "缓存中",
				description: `本机缓存中 ${steps}/2`,
				steps
			};
		}
		function pageStatus(index) {
			if (!cache.available) return;
			let source = remote.value ? "服务器" : "本机";
			let pages = remote.value ? confirmed.value : local.value;
			let reader = !!pages?.readers.has(index);
			let image = !!pages?.images.has(index);
			let complete = (scope.value === "images" || reader) && (scope.value === "pages" || image);
			let previewFailed = !remote.value && failedThumbs.value.has(index);
			if (!complete || previewFailed || remote.value) {
				let running = runningStatus(index, complete, reader || image);
				if (running) return running;
			}
			if (remote.value && failedRemote.value.has(index)) return {
				status: "failed",
				label: "同步失败",
				description: "服务器复核失败，可重新同步这一页"
			};
			if (!pages) {
				let label = remote.value ? "待校验" : readFailed.value ? "读取失败" : "读取中";
				return {
					status: "unknown",
					label,
					description: source + label
				};
			}
			if (!remote.value && !complete && failed.value.has(index)) return {
				status: "failed",
				label: "缓存失败",
				description: `本机${reader ? "正文图片" : "阅读页"}缓存失败`
			};
			if (previewFailed) return {
				status: "failed",
				label: "预览失败",
				retryPreview: complete,
				description: `本机缩略图缓存失败，正文${complete ? "已缓存" : "未完整缓存"}`
			};
			if (complete) return {
				status: "complete",
				label: "已缓存",
				description: `${source}已缓存`
			};
			if (reader || image) return {
				status: "partial",
				label: "1/2",
				description: `${source}缓存进度 1/2，已保存${reader ? "阅读页" : "正文图片"}`,
				steps: 1
			};
			return {
				status: "empty",
				label: "未缓存",
				description: `${source}未缓存`
			};
		}
		function pageState(index) {
			let state = pageStatus(index);
			return {
				state,
				actionable: !busy.value && !selection.value.has(index) && (state?.status === "empty" || state?.status === "failed" || state?.status === "partial")
			};
		}
		return {
			remote,
			scope,
			failedThumbs,
			pageState,
			busy,
			failures,
			task
		};
	}
	function parsePageRanges(text, total) {
		let pages = /* @__PURE__ */ new Set();
		if (!text.trim()) return pages;
		for (let part of text.normalize("NFKC").split(/[,、]/)) {
			let range = /^(\d+)(?:\s*[-–—~至]\s*(\d+))?$/.exec(part.trim());
			if (!range) return;
			let first = Number(range[1]);
			let last = Number(range[2] ?? range[1]);
			if (first < 1 || last < first || last > total || !Number.isSafeInteger(last)) return;
			for (let page = first; page <= last; page++) pages.add(page);
		}
		return pages;
	}
	function formatPageRanges(pages) {
		let sorted = [...pages].sort((a, b) => a - b);
		let ranges = [];
		for (let i = 0; i < sorted.length; i++) {
			let start = sorted[i];
			for (; i + 1 < sorted.length && sorted[i + 1] === Number(sorted[i]) + 1;) i++;
			ranges.push(start === sorted[i] ? String(start) : `${start}-${sorted[i]}`);
		}
		return ranges.join(", ");
	}
	var _hoisted_1$10 = ["data-cache"];
	var _hoisted_2$7 = [
		"href",
		"aria-label",
		"aria-description",
		"title"
	];
	var _hoisted_3$7 = { class: "thumbnail-number" };
	var _hoisted_4$7 = {
		key: 0,
		class: "thumbnail-status"
	};
	var _hoisted_5$7 = ["aria-label", "aria-valuenow"];
	var GalleryThumbnail_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryThumbnail",
		props: {
			thumb: {},
			state: {},
			previewFailed: { type: Boolean },
			remote: { type: Boolean },
			actionable: { type: Boolean },
			selecting: { type: Boolean },
			selected: { type: Boolean }
		},
		emits: ["navigate", "choose"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let action = (0, vendor.Rt)(() => {
				let page = `第 ${props.thumb.index} 页`;
				if (props.remote) return props.state?.status === "failed" ? `重试同步${page}` : `同步${page}到服务器`;
				if (props.state?.status === "failed") return `重试${page}${props.state.retryPreview ? "预览" : "缓存"}`;
				return props.state?.status === "partial" ? `补齐${page}缓存` : `缓存${page}`;
			});
			let button = (0, vendor.Rt)(() => props.actionable && !props.selecting);
			let icon = (0, vendor.Rt)(() => {
				let status = props.state?.status;
				if (status === "saving") return vendor.H;
				if (status === "queued") return vendor.ut;
				if (status === "complete") return vendor.pt;
				if (button.value) return status === "failed" ? vendor.A : props.remote ? vendor.st : vendor.it;
			});
			let previewRevision = (0, vendor.yn)(0);
			(0, vendor.ln)(() => props.previewFailed, (failed) => {
				failed || previewRevision.value++;
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("div", {
				class: (0, vendor.Cn)(["thumbnail", { "is-selected": __props.selected && __props.actionable }]),
				"data-cache": __props.state?.status
			}, [
				(0, vendor.zt)("a", {
					class: "thumbnail-link",
					href: __props.selecting ? void 0 : __props.thumb.href,
					"aria-label": __props.selecting ? void 0 : "阅读第 " + __props.thumb.index + " 页",
					"aria-description": __props.state?.description,
					title: __props.state?.description,
					onClick: _cache[0] ||= ($event) => !__props.selecting && emit("navigate", $event)
				}, [((0, vendor.tn)(), (0, vendor.Bt)(ThumbnailTile_default, {
					key: previewRevision.value,
					thumb: __props.thumb
				}, null, 8, ["thumb"]))], 8, _hoisted_2$7),
				((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(button.value ? Button_default : "span"), {
					appearance: button.value ? "plain" : void 0,
					class: "thumbnail-caption",
					label: button.value ? action.value : void 0,
					"aria-description": __props.state?.description,
					title: button.value ? __props.state?.description + "，点击" + action.value : __props.state?.description,
					onClick: _cache[1] ||= ($event) => button.value && emit("choose")
				}, {
					default: (0, vendor.dn)(() => [
						(0, vendor.zt)("span", _hoisted_3$7, (0, vendor.Tn)(__props.thumb.index), 1),
						__props.state ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_4$7, [icon.value ? ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(icon.value), {
							key: 0,
							size: 13,
							class: (0, vendor.Cn)({ "animate-spin": __props.state.status === "saving" }),
							"stroke-width": __props.state.status === "complete" ? 2.5 : 2,
							"aria-hidden": "true"
						}, null, 8, ["class", "stroke-width"])) : (0, vendor.Vt)("", !0), (0, vendor.Wt)(" " + (0, vendor.Tn)(button.value && __props.state.status === "failed" ? __props.state.retryPreview ? "重试预览" : "失败重试" : __props.state.label), 1)])) : (0, vendor.Vt)("", !0),
						__props.state?.steps === void 0 ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("span", {
							key: 1,
							class: "thumbnail-progress",
							role: "progressbar",
							"aria-label": "第 " + __props.thumb.index + " 页缓存进度",
							"aria-valuenow": __props.state.steps,
							"aria-valuemax": "2"
						}, [(0, vendor.zt)("span", { style: (0, vendor.wn)({ width: __props.state.steps * 50 + "%" }) }, null, 4)], 8, _hoisted_5$7))
					]),
					_: 1
				}, 8, [
					"appearance",
					"label",
					"aria-description",
					"title"
				])),
				__props.selecting && __props.actionable ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
					key: 0,
					appearance: "plain",
					class: "thumbnail-select",
					"aria-pressed": __props.selected,
					label: "选择第 " + __props.thumb.index + " 页",
					"aria-description": __props.state?.description,
					onClick: _cache[2] ||= ($event) => emit("choose")
				}, {
					default: (0, vendor.dn)(() => [(0, vendor.zt)("span", null, [__props.selected ? ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.Sn)(vendor.pt), {
						key: 0,
						size: 15,
						"stroke-width": 3,
						"aria-hidden": "true"
					})) : (0, vendor.Vt)("", !0)])]),
					_: 1
				}, 8, [
					"aria-pressed",
					"label",
					"aria-description"
				])) : (0, vendor.Vt)("", !0)
			], 10, _hoisted_1$10));
		}
	});
	var _hoisted_1$9 = {
		key: 0,
		class: "thumbnail-toolbar"
	};
	var _hoisted_2$6 = {
		key: 1,
		class: "muted"
	};
	var _hoisted_3$6 = { class: "thumbnail-actions" };
	var _hoisted_4$6 = {
		key: 1,
		class: "muted"
	};
	var _hoisted_5$6 = { class: "thumbnail-input" };
	var _hoisted_6$6 = ["aria-invalid", "aria-describedby"];
	var _hoisted_7$5 = [
		"aria-posinset",
		"aria-setsize",
		"data-gallery-href",
		"data-scroll-item"
	];
	var GalleryThumbnails_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryThumbnails",
		props: {
			page: {},
			heading: {}
		},
		emits: ["navigate"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let cache = useBookCacheStore();
			let sources = [{
				value: !1,
				label: "本机",
				icon: vendor.X,
				size: 14
			}, {
				value: !0,
				label: "服务器",
				icon: vendor.ot,
				size: 14
			}];
			let { remote, scope, failedThumbs, pageState, busy, failures, task } = useThumbnailCache(() => props.page);
			let selecting = (0, vendor.yn)(!1);
			let input = (0, vendor.yn)("");
			let start = (0, vendor.cn)("start");
			let errorId = (0, vendor.on)();
			let total = (0, vendor.Rt)(() => props.page.pages || task.value?.gallery.pages || props.page.thumbnails.at(-1)?.index || 0);
			let selected = (0, vendor.Rt)(() => parsePageRanges(input.value, total.value));
			let targets = (0, vendor.Rt)(() => selected.value ? [...selected.value].filter((index) => pageState(index).actionable) : []);
			let error = (0, vendor.Rt)(() => {
				if (!selected.value) return `请输入 1 至 ${total.value} 之间的页码。`;
				if (selected.value.size && !targets.value.length) return "所选页已缓存或正在处理。";
				return "";
			});
			function estimateThumbnailRowSize(_items, width) {
				return Math.max(0, width - 2) * 1.25 + 46;
			}
			async function setSelecting(value) {
				selecting.value = value;
				input.value = "";
				if (!value) {
					await (0, vendor.Zt)();
					start.value?.focus({ preventScroll: !0 });
				}
			}
			(0, vendor.ln)(busy, (value) => {
				value && selecting.value && setSelecting(!1);
			});
			function choose(index) {
				if (!pageState(index).actionable) return;
				if (!selecting.value) {
					cache.savePages(props.page, [index]);
					return;
				}
				let pages = new Set(selected.value);
				pages.delete(index) || pages.add(index);
				input.value = formatPageRanges(pages);
			}
			function submit() {
				if (selecting.value && targets.value.length && !busy.value) {
					cache.savePages(props.page, targets.value);
					setSelecting(!1);
				}
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [
				(0, vendor.Sn)(cache).available ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_1$9, [
					(0, vendor.Sn)(cache).serverScope ? ((0, vendor.tn)(), (0, vendor.Bt)(ViewSwitch_default, {
						key: 0,
						modelValue: (0, vendor.Sn)(remote),
						"onUpdate:modelValue": _cache[0] ||= ($event) => (0, vendor.pn)(remote) ? remote.value = $event : null,
						inert: selecting.value,
						options: sources,
						"aria-label": "逐页缓存来源",
						class: "thumbnail-sources"
					}, null, 8, ["modelValue", "inert"])) : (0, vendor.Vt)("", !0),
					(0, vendor.Sn)(remote) && (0, vendor.Sn)(scope) !== "all" ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_2$6, (0, vendor.Tn)((0, vendor.Sn)(scope) === "pages" ? "仅阅读页" : "仅正文图片"), 1)) : (0, vendor.Vt)("", !0),
					(0, vendor.zt)("div", _hoisted_3$6, [(0, vendor.Sn)(failures).length && !(0, vendor.Sn)(busy) ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
						key: 0,
						appearance: "compact",
						icon: (0, vendor.Sn)(vendor.A),
						"icon-size": 14,
						class: "thumbnail-retry",
						disabled: selecting.value,
						label: `重试全部失败页，共 ${(0, vendor.Sn)(failures).length} 页`,
						onClick: _cache[1] ||= ($event) => (0, vendor.Sn)(cache).savePages(__props.page, (0, vendor.Sn)(failures)),
						text: `重试 ${(0, vendor.Sn)(failures).length} 页`
					}, null, 8, [
						"icon",
						"disabled",
						"label",
						"text"
					])) : (0, vendor.Vt)("", !0), (0, vendor.Sn)(busy) ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_4$6, (0, vendor.Tn)((0, vendor.Sn)(task)?.status === "queued" ? "整本已排队" : "整本任务进行中"), 1)) : ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
						key: 2,
						appearance: "compact",
						icon: selecting.value ? (0, vendor.Sn)(vendor.b) : (0, vendor.Sn)(vendor.W),
						"icon-size": 16,
						ref_key: "start",
						ref: start,
						"aria-expanded": selecting.value,
						onClick: _cache[2] ||= ($event) => setSelecting(!selecting.value),
						text: selecting.value ? "退出选页" : (0, vendor.Sn)(remote) ? "选页同步" : "选页缓存"
					}, null, 8, [
						"icon",
						"aria-expanded",
						"text"
					]))])
				])) : (0, vendor.Vt)("", !0),
				(0, vendor.Gt)(FloatingSelectionBar_default, {
					open: selecting.value,
					as: "form",
					class: "thumbnail-selection",
					"aria-label": (0, vendor.Sn)(remote) ? "选页同步" : "选页缓存",
					"exit-label": "取消选页",
					onExit: _cache[4] ||= ($event) => setSelecting(!1),
					onSubmit: (0, vendor.Ft)(submit, ["prevent"])
				}, {
					default: (0, vendor.dn)(() => [
						error.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
							key: 0,
							id: (0, vendor.Sn)(errorId),
							type: "error",
							as: "span",
							class: "selection-error",
							text: error.value
						}, null, 8, ["id", "text"])) : (0, vendor.Vt)("", !0),
						(0, vendor.zt)("label", _hoisted_5$6, [_cache[6] ||= (0, vendor.zt)("span", null, "页码", -1), (0, vendor.fn)((0, vendor.zt)("input", {
							"onUpdate:modelValue": _cache[3] ||= ($event) => input.value = $event,
							type: "text",
							"aria-invalid": !selected.value,
							"aria-describedby": error.value ? (0, vendor.Sn)(errorId) : void 0,
							placeholder: "1, 3-5",
							autocomplete: "off",
							spellcheck: "false"
						}, null, 8, _hoisted_6$6), [[vendor.Mt, input.value]])]),
						(0, vendor.Gt)(Button_default, {
							class: "selection-apply",
							variant: "primary",
							icon: (0, vendor.Sn)(remote) ? (0, vendor.Sn)(vendor.st) : (0, vendor.Sn)(vendor.it),
							"icon-size": 17,
							type: "submit",
							disabled: !targets.value.length || (0, vendor.Sn)(busy),
							text: `${(0, vendor.Sn)(remote) ? "同步" : "缓存"} ${targets.value.length} 页`
						}, null, 8, [
							"icon",
							"disabled",
							"text"
						])
					]),
					_: 1
				}, 8, ["open", "aria-label"]),
				(0, vendor.Gt)(GalleryRows_default, {
					class: "thumbnails",
					group: "thumbnails",
					"aria-labelledby": __props.heading,
					items: __props.page.thumbnails,
					"estimate-row-size": estimateThumbnailRowSize,
					onKeydown: _cache[5] ||= (0, vendor.Pt)(($event) => selecting.value && setSelecting(!1), ["esc"])
				}, {
					default: (0, vendor.dn)(({ item: thumb, position }) => [(0, vendor.zt)("div", {
						role: "listitem",
						"aria-posinset": position,
						"aria-setsize": __props.page.thumbnails.length,
						"data-gallery-href": thumb.href,
						"data-scroll-item": thumb.href
					}, [(0, vendor.Gt)(GalleryThumbnail_default, (0, vendor.Xt)({ thumb }, (0, vendor.Sn)(pageState)(thumb.index), {
						"preview-failed": (0, vendor.Sn)(failedThumbs).has(thumb.index),
						remote: (0, vendor.Sn)(remote),
						selecting: selecting.value,
						selected: !!selected.value?.has(thumb.index),
						onNavigate: ($event) => emit("navigate", $event, thumb.href),
						onChoose: ($event) => choose(thumb.index)
					}), null, 16, [
						"thumb",
						"preview-failed",
						"remote",
						"selecting",
						"selected",
						"onNavigate",
						"onChoose"
					])], 8, _hoisted_7$5)]),
					_: 1
				}, 8, ["aria-labelledby", "items"])
			], 64));
		}
	});
	var _hoisted_1$8 = { class: "detail-copy" };
	var _hoisted_2$5 = { class: "category" };
	var _hoisted_3$5 = { key: 0 };
	var _hoisted_4$5 = {
		key: 0,
		class: "subtitle"
	};
	var _hoisted_5$5 = {
		key: 1,
		class: "details-grid"
	};
	var _hoisted_6$5 = { class: "detail-media" };
	var _hoisted_7$4 = {
		key: 0,
		class: "detail-cover"
	};
	var _hoisted_8$4 = { class: "reading-actions detail-actions" };
	var _hoisted_9$3 = {
		key: 0,
		class: "detail-reading"
	};
	var _hoisted_10$3 = { class: "detail-tools" };
	var _hoisted_11$3 = {
		key: 0,
		class: "detail-tag-groups",
		"aria-label": "画廊标签"
	};
	var _hoisted_12$3 = { class: "section-title flex items-center justify-between gap-2" };
	var _hoisted_13$3 = { class: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5" };
	var _hoisted_14$3 = ["id"];
	var _hoisted_15$3 = {
		key: 0,
		class: "count whitespace-nowrap"
	};
	var _hoisted_16$3 = {
		key: 1,
		class: "empty"
	};
	var GalleryDetail_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "GalleryDetail",
		props: {
			page: {},
			galleryProgress: {},
			galleryReadHref: {},
			savedForLater: { type: Boolean },
			bookmarksBusy: { type: Boolean },
			activeTag: {},
			uploaderTag: {},
			active: { type: Boolean },
			updateFavorite: { type: Function },
			loadComments: { type: Function },
			refreshComments: { type: Function },
			loadCommentTotal: { type: Function }
		},
		emits: [
			"navigate",
			"openCommentLink",
			"startReading",
			"toggleBookmark",
			"tag"
		],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let tags = useTagDirectoryStore();
			let thumbnailsHeading = (0, vendor.on)();
			provideGalleryResizePosition();
			let emit = __emit;
			let metadata = (0, vendor.Rt)(() => {
				let gallery = props.page;
				return [
					{
						label: "语言",
						value: gallery.language
					},
					{
						label: "上传者",
						value: gallery.uploader,
						tag: props.uploaderTag
					},
					{
						label: "评分",
						value: gallery.rating
					},
					{
						label: "发布日期",
						value: gallery.posted
					}
				].filter((item) => item.value);
			});
			function tagLink(tag) {
				let hasMenu = tag.href && tag.searchTerm;
				return {
					href: tag.href,
					title: tag.key ?? tag.searchTerm ?? tag.label,
					"aria-haspopup": hasMenu ? "dialog" : void 0,
					"aria-expanded": hasMenu ? props.activeTag === tag : void 0,
					"aria-controls": props.activeTag === tag ? "gallery-tag-search" : void 0,
					onClick: (event) => emit("tag", event, tag)
				};
			}
			let tagGroupLabels = /* @__PURE__ */ new Map([
				["language", "语言"],
				["parody", "原作"],
				["character", "角色"],
				["group", "社团"],
				["artist", "画师"],
				["category", "分类"],
				["tag", "标签"],
				["cosplayer", "角色扮演者"],
				["female", "女性"],
				["male", "男性"],
				["mixed", "混合"],
				["other", "其他"],
				["location", "地点"],
				["reclass", "重新分类"],
				["misc", "杂项"]
			]);
			let galleryTagGroups = (0, vendor.Rt)(() => {
				let gallery = props.page;
				let groups = /* @__PURE__ */ new Map();
				for (let tag of gallery.tags) {
					let tags = groups.get(tag.namespace);
					tags ? tags.push(tag) : groups.set(tag.namespace, [tag]);
				}
				return Array.from(groups, ([namespace, tags]) => ({
					namespace,
					label: namespace ? tagGroupLabels.get(namespace) ?? namespace : "未分类",
					tags
				}));
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [
				(0, vendor.zt)("section", { class: (0, vendor.Cn)(["detail", { "detail-with-cover": __props.page.cover }]) }, [
					(0, vendor.zt)("div", _hoisted_1$8, [
						(0, vendor.zt)("p", _hoisted_2$5, [(0, vendor.Wt)((0, vendor.Tn)(__props.page.category), 1), __props.page.pages ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_3$5, (0, vendor.Tn)(__props.page.category ? " / " : "") + (0, vendor.Tn)(__props.page.pages) + " 页", 1)) : (0, vendor.Vt)("", !0)]),
						(0, vendor.zt)("h1", null, (0, vendor.Tn)(__props.page.title), 1),
						__props.page.subtitle && __props.page.subtitle !== __props.page.title ? ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_4$5, (0, vendor.Tn)(__props.page.subtitle), 1)) : (0, vendor.Vt)("", !0),
						metadata.value.length ? ((0, vendor.tn)(), (0, vendor.Ht)("dl", _hoisted_5$5, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(metadata.value, (item) => ((0, vendor.tn)(), (0, vendor.Ht)("div", { key: item.label }, [(0, vendor.zt)("dt", null, (0, vendor.Tn)(item.label), 1), (0, vendor.zt)("dd", null, [item.tag ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, (0, vendor.Xt)({
							key: 0,
							appearance: "plain"
						}, { ref_for: !0 }, tagLink(item.tag), { text: item.value }), null, 16, ["text"])) : ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 1 }, [(0, vendor.Wt)((0, vendor.Tn)(item.value), 1)], 64))])]))), 128))])) : (0, vendor.Vt)("", !0)
					]),
					(0, vendor.zt)("div", _hoisted_6$5, [__props.page.cover ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_7$4, [(0, vendor.Gt)(GalleryCover_default, {
						image: __props.page.cover,
						"gallery-href": __props.page.href
					}, null, 8, ["image", "gallery-href"])])) : (0, vendor.Vt)("", !0), (0, vendor.zt)("div", _hoisted_8$4, [
						__props.galleryReadHref || __props.galleryProgress ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_9$3, [__props.galleryProgress ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
							key: 0,
							variant: "primary",
							href: __props.galleryProgress.href,
							onClick: _cache[0] ||= ($event) => emit("navigate", $event, __props.galleryProgress.href)
						}, {
							default: (0, vendor.dn)(() => [(0, vendor.Wt)(" 从第 " + (0, vendor.Tn)(__props.galleryProgress.index) + " 页开始阅读 ", 1), (0, vendor.Gt)((0, vendor.Sn)(vendor.yt), {
								size: 17,
								"aria-hidden": "true"
							})]),
							_: 1
						}, 8, ["href"])) : (0, vendor.Vt)("", !0), (0, vendor.Gt)(Button_default, {
							variant: __props.galleryProgress ? "secondary" : "primary",
							href: __props.galleryReadHref,
							onClick: _cache[1] ||= ($event) => emit("startReading", $event)
						}, {
							default: (0, vendor.dn)(() => [(0, vendor.Wt)((0, vendor.Tn)(__props.galleryProgress ? "从头开始阅读" : "进入阅读") + " ", 1), (0, vendor.Gt)((0, vendor.Sn)(vendor.yt), {
								size: 17,
								"aria-hidden": "true"
							})]),
							_: 1
						}, 8, ["variant", "href"])])) : (0, vendor.Vt)("", !0),
						(0, vendor.zt)("div", _hoisted_10$3, [
							(0, vendor.Gt)(BookmarkButton_default, {
								saved: __props.savedForLater,
								busy: __props.bookmarksBusy,
								onToggle: _cache[2] ||= ($event) => emit("toggleBookmark", $event)
							}, null, 8, ["saved", "busy"]),
							(0, vendor.Gt)(BookCacheButton_default, {
								gallery: __props.page,
								placement: "detail"
							}, null, 8, ["gallery"]),
							__props.page.favorite || __props.page.favoriteNeedsRefresh ? ((0, vendor.tn)(), (0, vendor.Bt)(GalleryFavoriteButton_default, {
								key: __props.page.href,
								page: __props.page,
								favorite: __props.page.favorite,
								"update-favorite": __props.updateFavorite
							}, null, 8, [
								"page",
								"favorite",
								"update-favorite"
							])) : (0, vendor.Vt)("", !0)
						]),
						(0, vendor.Gt)(BookCacheProgress_default, { href: __props.page.href }, null, 8, ["href"])
					])]),
					galleryTagGroups.value.length ? ((0, vendor.tn)(), (0, vendor.Ht)("dl", _hoisted_11$3, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(galleryTagGroups.value, (group) => ((0, vendor.tn)(), (0, vendor.Ht)("div", {
						key: group.namespace ?? "",
						class: "detail-tag-group"
					}, [(0, vendor.zt)("dt", null, (0, vendor.Tn)(group.label), 1), (0, vendor.zt)("dd", null, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(group.tags, (tag) => ((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(tag.href ? Button_default : "span"), (0, vendor.Xt)({
						appearance: tag.href ? "compact" : void 0,
						key: tag.key ?? tag.href ?? tag.label,
						class: { pill: !tag.href }
					}, { ref_for: !0 }, tagLink(tag)), {
						default: (0, vendor.dn)(() => [(0, vendor.Wt)((0, vendor.Tn)(tag.key && (0, vendor.Sn)(tags).translate?.(tag.key) || tag.label), 1)]),
						_: 2
					}, 1040, ["appearance", "class"]))), 128))])]))), 128))])) : (0, vendor.Vt)("", !0)
				], 2),
				(0, vendor.zt)("div", _hoisted_12$3, [(0, vendor.zt)("div", _hoisted_13$3, [(0, vendor.zt)("h2", { id: (0, vendor.Sn)(thumbnailsHeading) }, "页面缩略图", 8, _hoisted_14$3), __props.page.thumbnails.length ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_15$3, (0, vendor.Tn)(__props.page.thumbnails[0]?.index) + "–" + (0, vendor.Tn)(__props.page.thumbnails.at(-1)?.index) + " 页 ", 1)) : (0, vendor.Vt)("", !0)]), ((0, vendor.tn)(), (0, vendor.Bt)(GalleryComments_default, {
					key: __props.page.href,
					"gallery-href": __props.page.href,
					comments: __props.page.comments,
					active: __props.active,
					"load-comments": __props.loadComments,
					"refresh-comments": __props.refreshComments,
					"load-comment-total": __props.loadCommentTotal,
					onNavigate: _cache[3] ||= (event, href) => emit("openCommentLink", event, href)
				}, null, 8, [
					"gallery-href",
					"comments",
					"active",
					"load-comments",
					"refresh-comments",
					"load-comment-total"
				]))]),
				__props.page.thumbnails.length ? ((0, vendor.tn)(), (0, vendor.Bt)(GalleryThumbnails_default, {
					key: __props.page.href,
					page: __props.page,
					heading: (0, vendor.Sn)(thumbnailsHeading),
					onNavigate: _cache[4] ||= (event, href) => emit("navigate", event, href)
				}, null, 8, ["page", "heading"])) : ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_16$3, "没有可用的页面缩略图。"))
			], 64));
		}
	});
	var gallery_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "gallery",
		setup(__props) {
			let { props, openLink } = usePageContent();
			let { page, updateGalleryFavorite, loadGalleryComments, refreshGalleryComments, loadGalleryCommentTotal } = props.navigation;
			let { galleryReadHref, openCommentLink, startGalleryReading } = props.routing;
			let { readingGallery, galleryProgress, savedForLater, toggleReadLater } = props.library;
			let { tagSearch, uploaderTag, openTagSearch } = props.gallerySearch;
			let { bookmarksBusy } = (0, vendor.Tt)(useReadingLibraryStore());
			return (_ctx, _cache) => (0, vendor.Sn)(page).kind === "gallery" ? ((0, vendor.tn)(), (0, vendor.Bt)(GalleryDetail_default, {
				key: 0,
				page: (0, vendor.Sn)(page),
				"gallery-progress": (0, vendor.Sn)(galleryProgress),
				"gallery-read-href": (0, vendor.Sn)(galleryReadHref),
				"saved-for-later": (0, vendor.Sn)(savedForLater),
				"bookmarks-busy": (0, vendor.Sn)(bookmarksBusy),
				"active-tag": (0, vendor.Sn)(tagSearch)?.tag,
				"uploader-tag": (0, vendor.Sn)(uploaderTag),
				active: (0, vendor.Sn)(props).active,
				"update-favorite": (0, vendor.Sn)(updateGalleryFavorite),
				"load-comments": (0, vendor.Sn)(loadGalleryComments),
				"refresh-comments": (0, vendor.Sn)(refreshGalleryComments),
				"load-comment-total": (0, vendor.Sn)(loadGalleryCommentTotal),
				onNavigate: (0, vendor.Sn)(openLink),
				onOpenCommentLink: (0, vendor.Sn)(openCommentLink),
				onStartReading: (0, vendor.Sn)(startGalleryReading),
				onToggleBookmark: _cache[0] ||= ($event) => (0, vendor.Sn)(toggleReadLater)($event.currentTarget, (0, vendor.Sn)(readingGallery)),
				onTag: (0, vendor.Sn)(openTagSearch)
			}, null, 8, [
				"page",
				"gallery-progress",
				"gallery-read-href",
				"saved-for-later",
				"bookmarks-busy",
				"active-tag",
				"uploader-tag",
				"active",
				"update-favorite",
				"load-comments",
				"refresh-comments",
				"load-comment-total",
				"onNavigate",
				"onOpenCommentLink",
				"onStartReading",
				"onTag"
			])) : (0, vendor.Vt)("", !0);
		}
	});
	var _hoisted_1$7 = {
		key: 1,
		class: "empty"
	};
	var ReadingLibraryPage_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "ReadingLibraryPage",
		props: /*@__PURE__*/ (0, vendor.Yt)({
			section: {},
			startingReading: { type: Boolean },
			desktop: { type: Boolean },
			openActionHref: {}
		}, {
			selecting: {
				type: Boolean,
				required: !0
			},
			selectingModifiers: {}
		}),
		emits: /*@__PURE__*/ (0, vendor.Yt)([
			"navigate",
			"remove",
			"openActions",
			"readAll"
		], ["update:selecting"]),
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let readingLibrary = useReadingLibraryStore();
			let { library, historyByGalleryHref, progressByGalleryHref, sectionErrors, savingLibrary: saving } = (0, vendor.Tt)(readingLibrary);
			let selecting = (0, vendor.sn)(__props, "selecting");
			let loading = (0, vendor.Rt)(() => readingLibrary.sectionBusy(props.section));
			let error = (0, vendor.Rt)(() => sectionErrors.value[props.section] ?? sectionErrors.value.progress);
			let rows = (0, vendor.Rt)(() => {
				if (props.section === "history") return library.value.history.map((entry) => ({
					...entry.gallery,
					recordedAt: entry.visitedAt,
					progressIndex: entry.progress?.index,
					sourceDevice: entry.sourceDevice
				}));
				return library.value.later.map((entry) => {
					let history = historyByGalleryHref.value.get(entry.gallery.href);
					return {
						...entry.gallery,
						pages: history?.gallery.pages || entry.gallery.pages,
						recordedAt: entry.savedAt,
						progressIndex: progressByGalleryHref.value[entry.gallery.href]?.index,
						sourceDevice: entry.sourceDevice
					};
				});
			});
			let removalType = (0, vendor.Rt)(() => props.section === "history" ? "remove-from-history" : "remove-from-later");
			let removalLabel = (0, vendor.Rt)(() => `从${librarySections[props.section]}移除`);
			function removeSelected(items, event) {
				emit("remove", {
					type: "remove-many",
					section: props.section,
					hrefs: items.map((item) => item.href)
				}, event);
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(GalleryList_default, {
				selecting: selecting.value,
				"onUpdate:selecting": _cache[1] ||= ($event) => selecting.value = $event,
				desktop: __props.desktop,
				"open-action-href": __props.openActionHref,
				onOpenActions: _cache[2] ||= (event, item) => emit("openActions", event, item, __props.section),
				title: (0, vendor.Sn)(librarySections)[__props.section],
				items: rows.value,
				"list-key": __props.section,
				"bulk-action": "delete",
				"selection-busy": loading.value || (0, vendor.Sn)(saving),
				onNavigate: _cache[3] ||= (event, href) => emit("navigate", event, href),
				onApplySelection: removeSelected
			}, {
				controls: (0, vendor.dn)(() => [__props.section === "later" && rows.value.length ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
					key: 0,
					variant: "primary",
					disabled: selecting.value || loading.value || (0, vendor.Sn)(saving) || __props.startingReading,
					onClick: _cache[0] ||= ($event) => emit("readAll"),
					text: __props.startingReading ? "正在打开…" : "全部阅读"
				}, null, 8, ["disabled", "text"])) : (0, vendor.Vt)("", !0)]),
				notice: (0, vendor.dn)(() => [error.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 0,
					as: "div",
					variant: "notice",
					class: "library-notice"
				}, {
					default: (0, vendor.dn)(() => [(0, vendor.zt)("p", null, (0, vendor.Tn)(error.value), 1), (0, vendor.Gt)(Button_default, {
						disabled: loading.value,
						onClick: (0, vendor.Sn)(readingLibrary).readLibrary,
						text: "重新读取"
					}, null, 8, ["disabled", "onClick"])]),
					_: 1
				})) : (0, vendor.Vt)("", !0)]),
				empty: (0, vendor.dn)(() => [loading.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 0,
					class: "empty",
					text: "正在读取阅读记录…"
				})) : error.value ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_1$7, (0, vendor.Tn)(__props.section === "history" ? "浏览过的画廊会出现在这里。" : "可从画廊详情或阅读页添加稍后阅读。"), 1))]),
				quickAction: (0, vendor.dn)(({ item }) => [(0, vendor.Gt)(GalleryCardAction_default, {
					destructive: "",
					label: removalLabel.value,
					title: item.title,
					busy: loading.value || (0, vendor.Sn)(saving),
					onClick: ($event) => emit("remove", {
						type: removalType.value,
						href: item.href
					}, $event, item.title)
				}, null, 8, [
					"label",
					"title",
					"busy",
					"onClick"
				])]),
				_: 1
			}, 8, [
				"selecting",
				"desktop",
				"open-action-href",
				"title",
				"items",
				"list-key",
				"selection-busy"
			]));
		}
	});
	var _section__default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "[section]",
		setup(__props) {
			let { props, openLink } = usePageContent();
			let { page, pending } = props.navigation;
			let { selectingGalleries, cardActionSheet, openCardActionSheet, requestRemoval, readAll } = props.library;
			return (_ctx, _cache) => (0, vendor.Sn)(page).kind === "library" ? ((0, vendor.tn)(), (0, vendor.Bt)(ReadingLibraryPage_default, {
				key: (0, vendor.Sn)(page).section,
				selecting: (0, vendor.Sn)(selectingGalleries),
				"onUpdate:selecting": _cache[0] ||= ($event) => (0, vendor.pn)(selectingGalleries) ? selectingGalleries.value = $event : null,
				section: (0, vendor.Sn)(page).section,
				"starting-reading": !!(0, vendor.Sn)(pending),
				desktop: (0, vendor.Sn)(props).desktop,
				"open-action-href": (0, vendor.Sn)(cardActionSheet)?.gallery.href,
				onNavigate: (0, vendor.Sn)(openLink),
				onOpenActions: (0, vendor.Sn)(openCardActionSheet),
				onRemove: _cache[1] ||= (change, event, title) => (0, vendor.Sn)(requestRemoval)(change, event.currentTarget, title),
				onReadAll: (0, vendor.Sn)(readAll)
			}, null, 8, [
				"selecting",
				"section",
				"starting-reading",
				"desktop",
				"open-action-href",
				"onNavigate",
				"onOpenActions",
				"onReadAll"
			])) : (0, vendor.Vt)("", !0);
		}
	});
	var _hoisted_1$6 = { class: "flex flex-wrap gap-2" };
	var rate_limited_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "rate-limited",
		setup(__props) {
			let { props, openLink } = usePageContent();
			let { page } = props.navigation;
			let { home } = props.routing;
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
				as: "section",
				variant: "notice"
			}, {
				default: (0, vendor.dn)(() => [
					(0, vendor.zt)("h1", null, (0, vendor.Tn)((0, vendor.Sn)(page).title), 1),
					_cache[0] ||= (0, vendor.zt)("p", null, "你仍可从浏览历史或稍后阅读打开已缓存的画廊和阅读页。", -1),
					(0, vendor.zt)("div", _hoisted_1$6, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)((0, vendor.Sn)(librarySections), (label, section) => ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
						appearance: "compact",
						key: section,
						href: (0, vendor.Sn)(libraryUrl)((0, vendor.Sn)(home), section),
						onClick: ($event) => (0, vendor.Sn)(openLink)($event, (0, vendor.Sn)(libraryUrl)((0, vendor.Sn)(home), section)),
						text: label
					}, null, 8, [
						"href",
						"onClick",
						"text"
					]))), 128))])
				]),
				_: 1
			}));
		}
	});
	function useReaderPreviews(frames, visible, loadThumbnails) {
		let { previews, load, cancel } = useThumbnailBatch(loadThumbnails);
		let loadedImages = (0, vendor.vn)(/* @__PURE__ */ new Map());
		let attempted = /* @__PURE__ */ new Set();
		let { start: schedule, stop } = (0, vendor.y)(loadNext, 120, { immediate: !1 });
		function isLoaded(frame) {
			return loadedImages.get(frame.href) === frame.image;
		}
		function previewFor(frame) {
			if (isLoaded(frame)) return;
			return previews.get(frame.chapter)?.get(frame.index);
		}
		function markLoaded(frame) {
			loadedImages.set(frame.href, frame.image);
		}
		function markFailed(frame) {
			loadedImages.delete(frame.href);
			schedule();
		}
		function loadNext() {
			if (!visible.value) return;
			let frame = frames.value.find((frame) => !isLoaded(frame) && !previews.get(frame.chapter)?.has(frame.index) && !attempted.has(frame.href));
			if (!frame) return;
			load(frame.chapter, frame.index, (success) => {
				if (!success) {
					attempted.add(frame.href);
					for (let candidate of frames.value) candidate.chapter === frame.chapter && attempted.add(candidate.href);
				}
				visible.value && schedule();
			});
		}
		(0, vendor.ln)([frames, visible], ([, active]) => {
			if (active) schedule();
			else {
				stop();
				cancel();
			}
		}, {
			immediate: !0,
			flush: "post"
		});
		(0, vendor.mn)(stop);
		return {
			isLoaded,
			previewFor,
			markLoaded,
			markFailed
		};
	}
	function useReaderScrollPosition(props, framesElement, viewportState, layout, updateGeometry, showPage) {
		let { endSpace, seekingPage, restoringPage, edgeTranslation } = viewportState;
		let { slots, virtualizer, rendered } = layout;
		function findPage(container, chapter, index) {
			return container.querySelector(`[data-reader-chapter="${chapter}"][data-reader-index="${index}"]`);
		}
		function captureHistoryAnchor(chapter, index) {
			let viewport = props.viewport;
			let container = framesElement.value;
			let frame = props.frames.find((frame) => frame.chapter === chapter && frame.index === index);
			if (!viewport || !container || !frame) return;
			let bounds = findPage(container, chapter, index)?.getBoundingClientRect();
			let line = viewport.getBoundingClientRect().top + Math.floor(viewport.clientHeight / 3);
			return {
				chapter,
				index,
				href: frame.href,
				atStart: viewport.scrollTop <= 1,
				progress: bounds?.height ? (line - bounds.top + edgeTranslation(container)) / bounds.height : void 0,
				imageSizes: layout.snapshotImageSizes()
			};
		}
		function targetScrollTop(target, viewport, container, anchor) {
			let bounds = target.getBoundingClientRect();
			let viewportBounds = viewport.getBoundingClientRect();
			let line = Math.floor(viewport.clientHeight / 3);
			let headerHeight = viewport.querySelector(".masthead")?.offsetHeight ?? 0;
			let offset = anchor?.progress === void 0 ? Math.min(line, Math.max(headerHeight + 8, line - bounds.height / 2)) : line - bounds.height * anchor.progress;
			let position = bounds.top - viewportBounds.top + viewport.scrollTop - (anchor ? edgeTranslation(container) : 0);
			return anchor?.atStart ? 0 : Math.max(0, Math.round(position - offset));
		}
		async function waitForPage(container, chapter, index, signal, anchor) {
			anchor && updateGeometry();
			await (0, vendor.Zt)();
			let target = findPage(container, chapter, index);
			if (anchor && !target && !signal.aborted) {
				await afterRenderedFrame();
				target = findPage(container, chapter, index);
			}
			return target;
		}
		async function scrollToPage(chapter, index, signal, anchor) {
			let viewport = props.viewport;
			let container = framesElement.value;
			let frame = props.frames.find((frame) => frame.chapter === chapter && frame.index === index && (!anchor || anchor.href === frame.href));
			if (!viewport || !container || !frame || signal.aborted) return !1;
			let request = { href: frame.href };
			seekingPage.value = request;
			restoringPage.value = void 0;
			try {
				let target = await waitForPage(container, chapter, index, signal, anchor);
				if (!target || signal.aborted) return !1;
				let top = targetScrollTop(target, viewport, container, anchor);
				let extra = Math.ceil(top - (viewport.scrollHeight - viewport.clientHeight));
				if (extra > 0) {
					endSpace.value += extra;
					await (0, vendor.Zt)();
				}
				if (signal.aborted) return !1;
				if (anchor) {
					viewportState.invalidateScrollWrites();
					viewport.scrollTo({
						top,
						behavior: "instant"
					});
				} else virtualizer.value.scrollToOffset(top, { behavior: "instant" });
				return !0;
			} finally {
				seekingPage.value === request && (seekingPage.value = void 0);
			}
		}
		function restoreHistoryAnchor(anchor, signal) {
			!signal.aborted && anchor.imageSizes.size && layout.restoreImageSizes(anchor.imageSizes);
			return scrollToPage(anchor.chapter, anchor.index, signal, anchor);
		}
		(0, vendor.ln)([
			() => props.scrollTop,
			() => props.trackPosition,
			rendered
		], () => {
			let viewport = props.viewport;
			if (!viewport || !props.trackPosition || seekingPage.value || restoringPage.value) return;
			let line = Math.floor(viewport.clientHeight / 3) + viewport.scrollTop;
			let item = virtualizer.value.getVirtualItems().find(({ start, end }) => end > line && start < line + 24);
			let slot = item && slots.value[item.index];
			let frame = slot && "frame" in slot ? slot.frame : void 0;
			frame && showPage(frame.chapter, frame.index);
		}, { flush: "post" });
		return {
			scrollToPage,
			captureHistoryAnchor,
			restoreHistoryAnchor
		};
	}
	function useReaderViewport(props, framesElement, heightProbe, fitWidth) {
		let geometry = (0, vendor.yn)({
			width: 0,
			maxHeight: 0,
			viewportHeight: 0,
			offset: 0,
			widthMode: !1
		});
		let endSpace = (0, vendor.yn)(0);
		let seekingPage = (0, vendor.yn)();
		let restoringPage = (0, vendor.yn)();
		let prepending = (0, vendor.yn)(!1);
		let scrollWrite = 0;
		let savedResize;
		function invalidateScrollWrites() {
			scrollWrite += 1;
		}
		function edgeTranslation(container) {
			let transform = container.closest("main")?.style.transform;
			return transform ? new DOMMatrixReadOnly(transform).m42 : 0;
		}
		let writeScroll = (offset, options, instance) => {
			let viewport = instance.scrollElement;
			if (!viewport) return;
			let write = ++scrollWrite;
			let apply = () => {
				if (write !== scrollWrite || props.viewport !== viewport) return;
				let before = viewport.scrollTop;
				(0, vendor.r)(offset, options, instance);
				savedResize && Math.abs(before - savedResize.scrollTop) <= 1 && (savedResize.scrollTop = viewport.scrollTop);
			};
			options.behavior === void 0 || options.adjustments !== void 0 ? queueMicrotask(() => void (0, vendor.Zt)(apply)) : apply();
		};
		function observe(layout) {
			let { slots, virtualizer } = layout;
			let restoreAfterResize = (0, vendor.v)(restorePosition, 80);
			restoreOnPrepend();
			(0, vendor.u)(() => props.viewport, "scroll", () => {
				let viewport = props.viewport;
				if (!viewport || !savedResize || restoringPage.value) return;
				let lastTop = savedResize.scrollTop;
				let clampedTop = Math.min(lastTop, Math.max(0, viewport.scrollHeight - viewport.clientHeight));
				Math.abs(viewport.scrollTop - lastTop) > 1 && Math.abs(viewport.scrollTop - clampedTop) > 1 && (savedResize = void 0);
			}, { passive: !0 });
			(0, vendor.ln)([
				() => props.returningToTop,
				seekingPage,
				restoringPage
			], ([returning, seeking, restoring]) => {
				(returning || seeking) && (savedResize = void 0);
				virtualizer.value.shouldAdjustScrollPositionOnItemSizeChange = returning || seeking || restoring ? () => !1 : void 0;
			}, {
				immediate: !0,
				flush: "sync"
			});
			(0, vendor.ln)([
				framesElement,
				() => props.viewport,
				() => props.loadPreviousFailure,
				fitWidth
			], updateGeometry, { flush: "post" });
			let resizeFrame = 0;
			(0, vendor.g)(() => [
				props.viewport,
				framesElement.value,
				framesElement.value?.closest("main")
			], () => {
				cancelAnimationFrame(resizeFrame);
				resizeFrame = requestAnimationFrame(updateGeometry);
			});
			(0, vendor.mn)(() => {
				invalidateScrollWrites();
				cancelAnimationFrame(resizeFrame);
				restoringPage.value = void 0;
			});
			(0, vendor.ln)([
				() => geometry.value.width,
				() => geometry.value.maxHeight,
				() => geometry.value.widthMode
			], () => {
				virtualizer.value.measure();
			}, { flush: "post" });
			function updateGeometry() {
				let container = framesElement.value;
				let viewport = props.viewport;
				let probe = heightProbe.value;
				if (!container || !viewport || !probe || !container.clientWidth) return;
				let bounds = container.getBoundingClientRect();
				let width = bounds.width;
				let viewportHeight = viewport.clientHeight;
				let maxHeight = Number.parseFloat(getComputedStyle(probe).maxHeight) || Math.max(360, viewportHeight * .69);
				let offset = bounds.top - viewport.getBoundingClientRect().top + viewport.scrollTop - edgeTranslation(container);
				let widthMode = fitWidth.value;
				let previous = geometry.value;
				let reflow = width !== previous.width || maxHeight !== previous.maxHeight || viewportHeight !== previous.viewportHeight || widthMode !== previous.widthMode;
				let restoring = restoringPage.value;
				let anchor = reflow && previous.width && props.trackPosition && !props.returningToTop && !seekingPage.value ? restoring ?? savedResize?.anchor ?? captureResizeAnchor(viewport) : void 0;
				let request = anchor && { ...anchor };
				request && (restoringPage.value = request);
				(reflow || Math.abs(offset - previous.offset) > .5) && (geometry.value = {
					width,
					maxHeight,
					viewportHeight,
					offset,
					widthMode
				});
				request && restoreAfterResize(viewport, container, request);
			}
			function captureResizeAnchor(viewport) {
				if (viewport.scrollTop <= 1) return;
				let line = viewport.scrollTop + Math.floor(geometry.value.viewportHeight / 3);
				let row = virtualizer.value.getVirtualItemForOffset(line);
				let slot = row && slots.value[row.index];
				let frame = slot && "frame" in slot ? slot.frame : void 0;
				if (row && frame) return {
					href: frame.href,
					progress: Math.max(0, Math.min(1, (line - row.start) / row.size))
				};
			}
			function restoreOnPrepend() {
				(0, vendor.ln)(() => slots.value[0]?.key, (first, previous) => {
					if (!previous || !first || !slots.value.some((slot) => slot.key === previous)) return;
					let viewport = props.viewport;
					let container = framesElement.value;
					let main = container?.closest("main");
					if (viewport && container && main) {
						let bottom = container.getBoundingClientRect().bottom - edgeTranslation(container) + endSpace.value + parseFloat(getComputedStyle(main).paddingBottom);
						let unused = viewport.getBoundingClientRect().bottom - bottom;
						unused > 0 && (endSpace.value += Math.ceil(unused));
					}
					prepending.value = !0;
					(0, vendor.Zt)(() => prepending.value = !1);
				}, { flush: "sync" });
			}
			async function restorePosition(viewport, container, request) {
				await afterRenderedFrame();
				if (restoringPage.value !== request) return;
				let index = props.frames.findIndex((frame) => frame.href === request.href);
				let target = container.querySelector(`[data-index="${index}"]`);
				if (target && props.trackPosition && !props.returningToTop && !seekingPage.value) {
					let bounds = target.getBoundingClientRect();
					let offset = Math.floor(viewport.clientHeight / 3) - Math.min(Math.max(0, bounds.height - 1), bounds.height * request.progress);
					let top = bounds.top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
					viewport.scrollTo({
						top: Math.round(top),
						behavior: "instant"
					});
					savedResize = {
						anchor: request,
						scrollTop: viewport.scrollTop
					};
				}
				restoringPage.value = void 0;
			}
			return { updateGeometry };
		}
		return {
			geometry,
			endSpace,
			seekingPage,
			restoringPage,
			prepending,
			writeScroll,
			invalidateScrollWrites,
			edgeTranslation,
			observe
		};
	}
	function useReaderVirtualLayout(props, viewport) {
		let { geometry, seekingPage, restoringPage, prepending, writeScroll } = viewport;
		let focusedPage = (0, vendor.yn)();
		let imageSizes = (0, vendor.vn)(/* @__PURE__ */ new Map());
		let entryPage = props.frames[0]?.href;
		let headBuffer = (0, vendor.Rt)(() => props.frames[0]?.href === entryPage ? [] : props.buffer.head);
		let slots = (0, vendor.Rt)(() => [
			...headBuffer.value.map((key) => ({ key })),
			...props.frames.map((frame, position) => ({
				key: `${frame.chapter}:${frame.index}`,
				frame,
				position
			})),
			...props.buffer.tail.map((key) => ({ key }))
		]);
		function dimensions(frame) {
			return imageSizes.get(frame.image) ?? frame;
		}
		function estimateHeight(frame, width, maxHeight, widthMode) {
			let size = dimensions(frame);
			let ratio = size.width && size.height ? size.height / size.width : 1.4;
			let scaled = widthMode ? width * ratio : Math.min(maxHeight, Math.min(width, size.width || width) * ratio);
			return Math.max(180, scaled);
		}
		let virtualizer = createVirtualizer();
		let totalHeight = (0, vendor.Rt)(() => virtualizer.value.getTotalSize());
		let rendered = (0, vendor.Rt)(() => {
			let { offset } = geometry.value;
			return virtualizer.value.getVirtualItems().flatMap((item) => {
				let slot = slots.value[item.index];
				if (!slot || !("frame" in slot)) return [];
				let { frame, position } = slot;
				let size = dimensions(frame);
				return [{
					frame,
					position,
					top: item.start - offset,
					width: size.width,
					height: size.height,
					pageHeight: item.size
				}];
			});
		});
		let renderedBuffer = (0, vendor.Rt)(() => virtualizer.value.getVirtualItems().flatMap((item) => {
			let slot = slots.value[item.index];
			if (!slot || "frame" in slot) return [];
			return [{
				key: slot.key,
				top: item.start - geometry.value.offset,
				height: item.size
			}];
		}));
		function createVirtualizer() {
			let rangeExtractor = (0, vendor.Rt)(() => {
				let retained = [focusedPage.value, (seekingPage.value ?? restoringPage.value)?.href].filter(Boolean).map((href) => slots.value.findIndex((slot) => "frame" in slot && slot.frame.href === href));
				let pagesBehind = props.preloadPaused ? 0 : props.pagesBehind;
				let pagesAhead = props.preloadPaused ? 0 : props.pagesAhead;
				return ({ startIndex, endIndex, count }) => {
					let start = Math.max(0, startIndex - pagesBehind);
					let end = Math.min(count - 1, endIndex + pagesAhead);
					let range = Array.from({ length: end - start + 1 }, (_, index) => start + index);
					for (let index of retained) index >= 0 && (index < start || index > end) && !range.includes(index) && range.push(index);
					return range.sort((a, b) => a - b);
				};
			});
			return (0, vendor.t)((0, vendor.Rt)(() => {
				let rows = slots.value;
				let { width, maxHeight, offset, widthMode, viewportHeight } = geometry.value;
				return {
					count: rows.length,
					enabled: width > 0,
					anchorTo: prepending.value ? "end" : "start",
					getScrollElement: () => props.viewport,
					getItemKey: (position) => rows[position]?.key ?? position,
					estimateSize: (position) => {
						let row = rows[position];
						return row && "frame" in row ? estimateHeight(row.frame, width, maxHeight, widthMode) : Math.max(180, maxHeight / 2, viewportHeight / 2);
					},
					gap: 18,
					paddingEnd: 18,
					scrollMargin: offset,
					scrollToFn: writeScroll,
					rangeExtractor: rangeExtractor.value,
					useAnimationFrameWithResizeObserver: !0
				};
			}));
		}
		function recordImageSize(position, url, event) {
			let image = event.target;
			if (!(image instanceof HTMLImageElement) || !image.naturalWidth || !image.naturalHeight) return;
			let frame = props.frames[position];
			if (frame?.image !== url) return;
			let previous = dimensions(frame);
			if (previous.width === image.naturalWidth && previous.height === image.naturalHeight) return;
			props.preserveEdgePosition();
			imageSizes.set(url, {
				width: image.naturalWidth,
				height: image.naturalHeight
			});
			let { width, maxHeight, widthMode } = geometry.value;
			virtualizer.value.resizeItem(position + headBuffer.value.length, estimateHeight(frame, width, maxHeight, widthMode));
		}
		function snapshotImageSizes() {
			return new Map(imageSizes);
		}
		function restoreImageSizes(sizes) {
			for (let [url, size] of sizes) imageSizes.set(url, size);
			virtualizer.value.measure();
		}
		return {
			slots,
			virtualizer,
			rendered,
			renderedBuffer,
			totalHeight,
			focusedPage,
			recordImageSize,
			snapshotImageSizes,
			restoreImageSizes
		};
	}
	function useReaderVirtualizer(props, framesElement, heightProbe, fitWidth, showPage) {
		let viewport = useReaderViewport(props, framesElement, heightProbe, fitWidth);
		let layout = useReaderVirtualLayout(props, viewport);
		let { updateGeometry } = viewport.observe(layout);
		let position = useReaderScrollPosition(props, framesElement, viewport, layout, updateGeometry, showPage);
		return {
			rendered: layout.rendered,
			renderedBuffer: layout.renderedBuffer,
			totalHeight: layout.totalHeight,
			focusedPage: layout.focusedPage,
			recordImageSize: layout.recordImageSize,
			endSpace: viewport.endSpace,
			...position
		};
	}
	var _hoisted_1$5 = ["src"];
	var ReaderFrameImage_default = /* @__PURE__ */ (0, vendor.Kt)({
		inheritAttrs: !1,
		__name: "ReaderFrameImage",
		props: {
			frame: {},
			loadImage: { type: Function }
		},
		emits: ["load", "error"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let { source, unavailable, showPreview, load, loaded, failed } = useCachedImage();
			(0, vendor.ln)([
				() => props.frame.href,
				() => props.frame.image,
				() => props.frame.originalHref,
				() => props.loadImage
			], () => {
				let { frame, loadImage } = props;
				return load(frame.image, loadImage && ((signal, onOrigin) => loadImage(frame, signal, onOrigin)));
			}, { immediate: !0 });
			function imageLoaded(event) {
				loaded();
				emit("load", event);
			}
			function imageFailed(event) {
				failed();
				unavailable.value && emit("error", event);
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [(0, vendor.Sn)(showPreview) ? (0, vendor.in)(_ctx.$slots, "preview", {}, void 0, void 0, 0) : (0, vendor.Vt)("", !0), (0, vendor.Sn)(source) ? ((0, vendor.tn)(), (0, vendor.Ht)("img", (0, vendor.Xt)({ key: 1 }, _ctx.$attrs, {
				src: (0, vendor.Sn)(source),
				onLoad: imageLoaded,
				onError: imageFailed
			}), null, 16, _hoisted_1$5)) : (0, vendor.Vt)("", !0)], 64));
		}
	});
	var _hoisted_1$4 = { class: "sr-only" };
	var _hoisted_2$4 = [
		"data-index",
		"data-reader-href",
		"data-scroll-item",
		"data-reader-chapter",
		"data-reader-index",
		"onFocusin"
	];
	var _hoisted_3$4 = {
		key: 2,
		class: "empty frame-error relative mx-4 mt-4 self-start"
	};
	var _hoisted_4$4 = { class: "flex flex-wrap gap-x-2" };
	var _hoisted_5$4 = { class: "sr-only" };
	var _hoisted_6$4 = { class: "reader-page-label absolute right-2.5 bottom-2.5 rounded-md bg-[#101010d9] px-[7px] py-[3px] text-[11px] text-white tabular-nums" };
	var ReaderPages_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "ReaderPages",
		props: {
			viewport: {},
			preserveEdgePosition: { type: Function },
			frames: {},
			pagesAhead: {},
			pagesBehind: {},
			preloadPaused: { type: Boolean },
			buffer: {},
			scrollTop: {},
			trackPosition: { type: Boolean },
			returningToTop: { type: Boolean },
			brokenImages: {},
			loadPreviousFailure: {},
			title: {},
			busy: { type: Boolean },
			active: { type: Boolean },
			nativeLink: { type: Function },
			loadReaderImage: { type: Function },
			loadThumbnails: { type: Function },
			imageRetryErrors: {},
			retryingImages: {}
		},
		emits: [
			"retryPrevious",
			"imageError",
			"imageLoad",
			"retryImage",
			"loadOriginalImage",
			"showPage"
		],
		setup(__props, { expose: __expose, emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let preferences = usePreferencesStore();
			let framesElement = (0, vendor.cn)("framesElement");
			let heightProbe = (0, vendor.cn)("heightProbe");
			let fitWidth = (0, vendor.Rt)(() => preferences.readerFit === "width");
			let { rendered, renderedBuffer, totalHeight, endSpace, focusedPage, recordImageSize, scrollToPage, captureHistoryAnchor, restoreHistoryAnchor } = useReaderVirtualizer(props, framesElement, heightProbe, fitWidth, (chapter, index) => emit("showPage", chapter, index));
			let { isLoaded, previewFor, markLoaded, markFailed } = useReaderPreviews((0, vendor.Rt)(() => rendered.value.map(({ frame }) => frame)), (0, vendor.Rt)(() => props.active && props.trackPosition && !props.preloadPaused), props.loadThumbnails);
			let renderedPages = (0, vendor.Rt)(() => rendered.value.map((page) => {
				let { frame } = page;
				let broken = props.brokenImages.has(frame.href);
				let loading = props.retryingImages.has(frame.href) || !broken && !isLoaded(frame);
				return {
					...page,
					broken,
					loading,
					preview: previewFor(frame)
				};
			}));
			function imageLoaded(frame, position, event) {
				let image = event.currentTarget;
				if (!(image instanceof HTMLImageElement) || !image.naturalWidth || !image.naturalHeight) return;
				markLoaded(frame);
				recordImageSize(position, frame.image, event);
				emit("imageLoad", frame, {
					width: image.naturalWidth,
					height: image.naturalHeight
				});
			}
			__expose({
				scrollToPage,
				captureHistoryAnchor,
				restoreHistoryAnchor
			});
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [(0, vendor.zt)("h1", _hoisted_1$4, (0, vendor.Tn)(__props.title), 1), (0, vendor.zt)("div", { class: (0, vendor.Cn)(["reader-surface mx-auto block w-[min(100%,1000px)] overflow-visible bg-transparent", { "fit-width": fitWidth.value }]) }, [
				__props.loadPreviousFailure ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 0,
					as: "div",
					class: "reader-previous-error infinite-error"
				}, {
					default: (0, vendor.dn)(() => [(0, vendor.zt)("span", null, (0, vendor.Tn)(__props.loadPreviousFailure), 1), (0, vendor.Gt)(Button_default, {
						appearance: "compact",
						disabled: __props.busy,
						onClick: _cache[0] ||= ($event) => emit("retryPrevious"),
						text: "重试加载前一张"
					}, null, 8, ["disabled"])]),
					_: 1
				})) : (0, vendor.Vt)("", !0),
				(0, vendor.zt)("div", {
					ref_key: "framesElement",
					ref: framesElement,
					class: "reader-frames relative",
					style: (0, vendor.wn)({ height: (0, vendor.Sn)(totalHeight) + "px" }),
					onFocusout: _cache[1] ||= ($event) => focusedPage.value = void 0
				}, [
					(0, vendor.zt)("span", {
						ref_key: "heightProbe",
						ref: heightProbe,
						class: "reader-height-probe",
						"aria-hidden": "true"
					}, null, 512),
					((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)((0, vendor.Sn)(renderedBuffer), ({ key, top, height }) => ((0, vendor.tn)(), (0, vendor.Ht)("div", {
						key,
						class: "reader-buffer absolute inset-x-0 top-0",
						style: (0, vendor.wn)({
							transform: "translateY(" + top + "px)",
							height: height + "px"
						}),
						"aria-hidden": "true"
					}, [(0, vendor.Gt)(LoadingSpinner_default, { size: 24 })], 4))), 128)),
					((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(renderedPages.value, ({ frame, position, top, width, height, pageHeight, preview, broken, loading }) => ((0, vendor.tn)(), (0, vendor.Ht)("article", {
						key: frame.href,
						class: "reader-frame absolute inset-x-0 top-0",
						style: (0, vendor.wn)({
							transform: "translateY(" + top + "px)",
							height: pageHeight + "px"
						}),
						"data-index": position,
						"data-reader-href": frame.href,
						"data-scroll-item": frame.href,
						"data-reader-chapter": frame.chapter,
						"data-reader-index": frame.index,
						onFocusin: ($event) => focusedPage.value = frame.href
					}, [
						broken ? preview ? ((0, vendor.tn)(), (0, vendor.Bt)(ThumbnailTile_default, {
							key: 1,
							thumb: preview,
							class: "reader-frame-preview pointer-events-none absolute inset-0 opacity-70",
							fill: "",
							"aria-hidden": "true"
						}, null, 8, ["thumb"])) : (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Bt)(ReaderFrameImage_default, {
							key: frame.image,
							class: "reader-page-image relative",
							frame,
							"load-image": __props.loadReaderImage,
							width,
							height,
							style: (0, vendor.wn)(width && height ? {
								"--reader-image-width": width + "px",
								"--reader-image-ratio": width / height
							} : void 0),
							alt: "第 " + frame.index + " 页",
							loading: "eager",
							decoding: "async",
							draggable: "false",
							onLoad: ($event) => imageLoaded(frame, position, $event),
							onError: () => {
								(0, vendor.Sn)(markFailed)(frame);
								emit("imageError", frame);
							}
						}, {
							preview: (0, vendor.dn)(() => [preview ? ((0, vendor.tn)(), (0, vendor.Bt)(ThumbnailTile_default, {
								key: 0,
								thumb: preview,
								class: "reader-frame-preview pointer-events-none absolute inset-0 opacity-70",
								fill: "",
								"aria-hidden": "true"
							}, null, 8, ["thumb"])) : (0, vendor.Vt)("", !0)]),
							_: 2
						}, 1032, [
							"frame",
							"load-image",
							"width",
							"height",
							"style",
							"alt",
							"onLoad",
							"onError"
						])),
						broken && !loading ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_3$4, [(0, vendor.Gt)(Message_default, { text: __props.imageRetryErrors.get(frame.href) ?? "图片加载失败。" }, null, 8, ["text"]), (0, vendor.zt)("div", _hoisted_4$4, [
							(0, vendor.Gt)(Button_default, {
								appearance: "compact",
								onClick: ($event) => emit("retryImage", frame),
								text: "重试图片"
							}, null, 8, ["onClick"]),
							frame.originalHref ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
								key: 0,
								appearance: "compact",
								onClick: ($event) => emit("loadOriginalImage", frame),
								text: "加载原图"
							}, null, 8, ["onClick"])) : (0, vendor.Vt)("", !0),
							__props.nativeLink ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
								key: 1,
								appearance: "compact",
								href: __props.nativeLink(frame.href),
								text: "打开原站"
							}, null, 8, ["href"])) : (0, vendor.Vt)("", !0)
						])])) : (0, vendor.Vt)("", !0),
						__props.active && loading ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
							key: 3,
							as: "div",
							class: "pointer-events-none absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-surface text-ink shadow-sm"
						}, {
							default: (0, vendor.dn)(() => [(0, vendor.Gt)(LoadingSpinner_default, {
								size: 20,
								"aria-hidden": "true"
							}), (0, vendor.zt)("span", _hoisted_5$4, "正在加载第 " + (0, vendor.Tn)(frame.index) + " 页图片", 1)]),
							_: 2
						}, 1024)) : (0, vendor.Vt)("", !0),
						(0, vendor.zt)("span", _hoisted_6$4, (0, vendor.Tn)(frame.index), 1)
					], 44, _hoisted_2$4))), 128))
				], 36),
				(0, vendor.Sn)(endSpace) ? ((0, vendor.tn)(), (0, vendor.Ht)("div", {
					key: 1,
					style: (0, vendor.wn)({ height: (0, vendor.Sn)(endSpace) + "px" }),
					"aria-hidden": "true"
				}, null, 4)) : (0, vendor.Vt)("", !0)
			], 2)], 64));
		}
	});
	var reader_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "reader",
		setup(__props) {
			let { props } = usePageContent();
			let { activeReader, readerPages, readerRevision, pending, restoringReader, loadPreviousFailure, retryLoadMore, loadReaderThumbnails, showReaderFrame } = props.navigation;
			let { readerFrames, scrollY, returningToTop, readerPagesAhead, readerPagesBehind, readerProgressDragging, readerBuffer, brokenImages, imageRetryErrors, retryingImages, markBroken, rememberImage, retryImage, loadOriginalImage } = props.readerUi;
			return (_ctx, _cache) => (0, vendor.Sn)(activeReader) ? ((0, vendor.tn)(), (0, vendor.Bt)(ReaderPages_default, {
				key: (0, vendor.Sn)(readerRevision),
				ref_key: "readerPages",
				ref: readerPages,
				title: (0, vendor.Sn)(activeReader).title,
				frames: (0, vendor.Sn)(readerFrames),
				viewport: (0, vendor.Sn)(props).viewport,
				"preserve-edge-position": (0, vendor.Sn)(props).preserveEdgePosition,
				active: (0, vendor.Sn)(props).active,
				"load-thumbnails": (0, vendor.Sn)(loadReaderThumbnails),
				"load-reader-image": (0, vendor.Sn)(props).loadReaderImage,
				"scroll-top": (0, vendor.Sn)(scrollY),
				"track-position": !(0, vendor.Sn)(pending) && !(0, vendor.Sn)(restoringReader),
				"returning-to-top": (0, vendor.Sn)(returningToTop),
				"pages-ahead": (0, vendor.Sn)(readerPagesAhead),
				"pages-behind": (0, vendor.Sn)(readerPagesBehind),
				"preload-paused": (0, vendor.Sn)(readerProgressDragging),
				buffer: (0, vendor.Sn)(readerBuffer),
				busy: (0, vendor.Sn)(props).busy,
				"broken-images": (0, vendor.Sn)(brokenImages),
				"image-retry-errors": (0, vendor.Sn)(imageRetryErrors),
				"retrying-images": (0, vendor.Sn)(retryingImages),
				"load-previous-failure": (0, vendor.Sn)(loadPreviousFailure),
				"native-link": (0, vendor.Sn)(props).nativeLink,
				onRetryPrevious: _cache[0] ||= ($event) => (0, vendor.Sn)(retryLoadMore)("previous"),
				onImageError: (0, vendor.Sn)(markBroken),
				onImageLoad: (0, vendor.Sn)(rememberImage),
				onRetryImage: (0, vendor.Sn)(retryImage),
				onLoadOriginalImage: (0, vendor.Sn)(loadOriginalImage),
				onShowPage: (0, vendor.Sn)(showReaderFrame)
			}, null, 8, [
				"title",
				"frames",
				"viewport",
				"preserve-edge-position",
				"active",
				"load-thumbnails",
				"load-reader-image",
				"scroll-top",
				"track-position",
				"returning-to-top",
				"pages-ahead",
				"pages-behind",
				"preload-paused",
				"buffer",
				"busy",
				"broken-images",
				"image-retry-errors",
				"retrying-images",
				"load-previous-failure",
				"native-link",
				"onImageError",
				"onImageLoad",
				"onRetryImage",
				"onLoadOriginalImage",
				"onShowPage"
			])) : (0, vendor.Vt)("", !0);
		}
	});
	var _hoisted_1$3 = ["aria-labelledby"];
	var _hoisted_2$3 = { class: "sync-heading" };
	var _hoisted_3$3 = ["id"];
	var _hoisted_4$3 = { class: "sync-state-icon" };
	var _hoisted_5$3 = { class: "min-w-0 grow" };
	var _hoisted_6$3 = {
		key: 0,
		class: "sync-active-server"
	};
	var _hoisted_7$3 = { key: 1 };
	var _hoisted_8$3 = ["aria-labelledby"];
	var _hoisted_9$2 = ["id"];
	var _hoisted_10$2 = ["for"];
	var _hoisted_11$2 = [
		"id",
		"onUpdate:modelValue",
		"type",
		"inputmode",
		"placeholder",
		"aria-describedby",
		"required",
		"disabled"
	];
	var _hoisted_12$2 = ["id"];
	var _hoisted_13$2 = ["aria-labelledby"];
	var _hoisted_14$2 = ["id"];
	var _hoisted_15$2 = { class: "sync-switch-row sync-switch-master" };
	var _hoisted_16$2 = ["disabled"];
	var _hoisted_17$1 = ["disabled"];
	var _hoisted_18$1 = ["onUpdate:modelValue"];
	var _hoisted_19$1 = { class: "sync-save" };
	var _hoisted_20$1 = {
		key: 1,
		class: "sync-unavailable"
	};
	var SyncSettingsPage_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "SyncSettingsPage",
		props: { settings: {} },
		setup(__props) {
			let props = __props;
			let id = (0, vendor.on)();
			let title = (0, vendor.cn)("title");
			let connection = (0, vendor._n)({
				server: props.settings?.server ?? "",
				pairing: ""
			});
			let serverChanged = (0, vendor.Rt)(() => connection.value.server.trim() !== (props.settings?.server ?? ""));
			let fields = (0, vendor.Rt)(() => [{
				key: "server",
				label: "同步服务地址",
				type: "url",
				placeholder: "https://sync.example.com",
				help: void 0
			}, {
				key: "pairing",
				label: "配对码",
				type: "password",
				placeholder: props.settings?.server && !serverChanged.value ? "已保存配对码" : "粘贴服务端导出的配对码",
				help: props.settings?.server ? "使用原服务可留空，更换服务请填写新配对码。" : "在自己的其他设备上使用相同的地址和配对码。"
			}]);
			let enabled = (0, vendor._n)(props.settings?.enabled ?? !1);
			let features = (0, vendor._n)(props.settings && { ...props.settings.features });
			let active = (0, vendor.Rt)(() => props.settings?.enabled && Object.values(props.settings.features).some(Boolean));
			let switches = [
				{
					key: "searchHistory",
					label: "搜索历史",
					icon: vendor.k
				},
				{
					key: "readingHistory",
					label: "浏览历史",
					icon: vendor.j
				},
				{
					key: "readingProgress",
					label: "阅读进度",
					icon: vendor.V
				},
				{
					key: "readLater",
					label: "稍后阅读",
					icon: vendor.ht
				},
				{
					key: "imageCache",
					label: "图片缓存",
					icon: vendor.K
				},
				{
					key: "pageCache",
					label: "页面缓存",
					icon: vendor.et
				}
			];
			let changedFields = (0, vendor.Rt)(() => {
				let settings = props.settings;
				let selected = features.value;
				if (!settings || !selected) return [];
				let changes = [];
				serverChanged.value && changes.push("服务地址");
				connection.value.pairing.trim() && changes.push("配对码");
				(enabled.value !== settings.enabled || switches.some(({ key }) => selected[key] !== settings.features[key])) && changes.push("同步选项");
				return changes;
			});
			let busy = (0, vendor._n)();
			let checkingSucceeded = (0, vendor._n)(!1);
			let errors = (0, vendor._n)({});
			let confirmDisconnect = (0, vendor._n)(!1);
			(0, vendor.$t)(() => title.value?.focus({ preventScroll: !0 }));
			function resetFeedback() {
				checkingSucceeded.value = !1;
				errors.value = {};
			}
			async function run(action) {
				let settings = props.settings;
				if (!settings || busy.value) return;
				let { server, pairing } = connection.value;
				resetFeedback();
				busy.value = action;
				try {
					if (action === "disconnect") await settings.disconnect();
					else if (action === "check") {
						await settings.check(server, pairing);
						checkingSucceeded.value = !0;
					} else features.value && await settings.save(server, pairing, enabled.value, { ...features.value });
				} catch (cause) {
					errors.value[action] = cause instanceof Error ? cause.message : "操作失败，请重试。";
				} finally {
					busy.value = void 0;
				}
			}
			function changeDisconnectConfirmation(show) {
				resetFeedback();
				confirmDisconnect.value = show;
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("section", {
				class: "sync-settings",
				"aria-labelledby": (0, vendor.Sn)(id) + "-title"
			}, [
				(0, vendor.zt)("header", _hoisted_2$3, [(0, vendor.zt)("h1", {
					id: (0, vendor.Sn)(id) + "-title",
					ref_key: "title",
					ref: title,
					tabindex: "-1"
				}, "同步设置", 8, _hoisted_3$3)]),
				(0, vendor.zt)("form", {
					class: "sync-layout",
					novalidate: "",
					onSubmit: _cache[3] ||= (0, vendor.Ft)(($event) => run("save"), ["prevent"]),
					onInput: resetFeedback
				}, [(0, vendor.zt)("div", { class: (0, vendor.Cn)(["sync-state", { "sync-state-enabled": active.value }]) }, [
					(0, vendor.zt)("span", _hoisted_4$3, [((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(active.value ? (0, vendor.Sn)(vendor.ot) : (0, vendor.Sn)(vendor.ct)), {
						size: 22,
						"aria-hidden": "true"
					}))]),
					(0, vendor.zt)("div", _hoisted_5$3, [(0, vendor.zt)("h2", null, (0, vendor.Tn)(active.value ? "同步已启用" : __props.settings?.server ? "同步已暂停" : "仅使用本地存储"), 1), __props.settings?.server ? ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_6$3, (0, vendor.Tn)(__props.settings.server), 1)) : ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_7$3, "连接同步服务后，其他设备也能访问同步记录。"))]),
					__props.settings?.server ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
						key: 0,
						variant: "danger-subtle",
						disabled: !!busy.value,
						onClick: _cache[0] ||= ($event) => changeDisconnectConfirmation(!0),
						text: "断开同步"
					}, null, 8, ["disabled"])) : (0, vendor.Vt)("", !0)
				], 2), __props.settings && features.value ? ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 0 }, [
					(0, vendor.zt)("section", {
						class: "sync-main",
						"aria-labelledby": (0, vendor.Sn)(id) + "-connection"
					}, [
						(0, vendor.zt)("h2", { id: (0, vendor.Sn)(id) + "-connection" }, "服务器连接", 8, _hoisted_9$2),
						((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(fields.value, (field) => ((0, vendor.tn)(), (0, vendor.Ht)("div", {
							key: field.key,
							class: "sync-field"
						}, [
							(0, vendor.zt)("label", { for: (0, vendor.Sn)(id) + "-" + field.key }, (0, vendor.Tn)(field.label), 9, _hoisted_10$2),
							(0, vendor.fn)((0, vendor.zt)("input", {
								id: (0, vendor.Sn)(id) + "-" + field.key,
								"onUpdate:modelValue": ($event) => connection.value[field.key] = $event,
								type: field.type,
								inputmode: field.type === "url" ? "url" : void 0,
								placeholder: field.placeholder,
								"aria-describedby": field.help ? (0, vendor.Sn)(id) + "-pairing-help" : void 0,
								autocomplete: "off",
								autocapitalize: "off",
								spellcheck: "false",
								required: field.type === "url",
								disabled: !!busy.value
							}, null, 8, _hoisted_11$2), [[vendor.At, connection.value[field.key]]]),
							field.help ? ((0, vendor.tn)(), (0, vendor.Ht)("p", {
								key: 0,
								id: (0, vendor.Sn)(id) + "-pairing-help"
							}, (0, vendor.Tn)(field.help), 9, _hoisted_12$2)) : (0, vendor.Vt)("", !0)
						]))), 128)),
						(0, vendor.Gt)(Button_default, {
							class: "justify-self-start",
							icon: (0, vendor.Sn)(vendor.mt),
							loading: busy.value === "check",
							"icon-size": 16,
							disabled: !!busy.value,
							onClick: _cache[1] ||= ($event) => run("check"),
							text: busy.value === "check" ? "正在测试…" : "测试连接"
						}, null, 8, [
							"icon",
							"loading",
							"disabled",
							"text"
						]),
						checkingSucceeded.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
							key: 0,
							type: "success",
							class: "sync-feedback sync-feedback-success",
							text: "连接测试成功。"
						})) : (0, vendor.Vt)("", !0),
						errors.value.check ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
							key: 1,
							type: "error",
							class: "sync-feedback sync-feedback-error",
							text: errors.value.check
						}, null, 8, ["text"])) : (0, vendor.Vt)("", !0)
					], 8, _hoisted_8$3),
					(0, vendor.zt)("section", {
						class: "sync-scope",
						"aria-labelledby": (0, vendor.Sn)(id) + "-scope"
					}, [
						(0, vendor.zt)("h2", { id: (0, vendor.Sn)(id) + "-scope" }, "同步内容", 8, _hoisted_14$2),
						(0, vendor.zt)("label", _hoisted_15$2, [_cache[6] ||= (0, vendor.zt)("span", null, "启用同步", -1), (0, vendor.fn)((0, vendor.zt)("input", {
							"onUpdate:modelValue": _cache[2] ||= ($event) => enabled.value = $event,
							class: "sync-switch",
							type: "checkbox",
							role: "switch",
							disabled: !!busy.value
						}, null, 8, _hoisted_16$2), [[vendor.kt, enabled.value]])]),
						(0, vendor.zt)("fieldset", {
							class: "sync-feature-list",
							disabled: !enabled.value || !!busy.value,
							"aria-label": "单项同步和缓存开关"
						}, [((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(switches, ({ key, label, icon }) => (0, vendor.zt)("label", {
							key,
							class: "sync-switch-row"
						}, [
							((0, vendor.tn)(), (0, vendor.Bt)((0, vendor.an)(icon), {
								size: 17,
								"aria-hidden": "true"
							})),
							(0, vendor.zt)("span", null, (0, vendor.Tn)(label), 1),
							(0, vendor.fn)((0, vendor.zt)("input", {
								"onUpdate:modelValue": ($event) => features.value[key] = $event,
								class: "sync-switch",
								type: "checkbox",
								role: "switch"
							}, null, 8, _hoisted_18$1), [[vendor.kt, features.value[key]]])
						])), 64))], 8, _hoisted_17$1)
					], 8, _hoisted_13$2),
					(0, vendor.zt)("footer", _hoisted_19$1, [errors.value.save ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
						key: 0,
						as: "div",
						type: "error",
						class: "sync-feedback sync-feedback-error",
						text: errors.value.save
					}, null, 8, ["text"])) : ((0, vendor.tn)(), (0, vendor.Ht)("p", {
						key: 1,
						role: "status",
						class: (0, vendor.Cn)({ "sync-changed": changedFields.value.length })
					}, (0, vendor.Tn)(changedFields.value.length ? changedFields.value.join("、") + "尚未保存" : "连接信息和同步选项将一起保存到本机。"), 3)), (0, vendor.Gt)(Button_default, {
						type: "submit",
						variant: "primary",
						disabled: !!busy.value,
						loading: busy.value === "save",
						"icon-size": 16,
						text: busy.value === "save" ? "正在保存…" : "保存全部设置"
					}, null, 8, [
						"disabled",
						"loading",
						"text"
					])])
				], 64)) : ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_20$1, "当前脚本管理器无法保存同步设置。"))], 32),
				confirmDisconnect.value ? ((0, vendor.tn)(), (0, vendor.Bt)(ConfirmationDialog_default, {
					key: 0,
					title: "断开这台设备的同步？",
					message: "这台设备会切回本地存储，服务器上的同步记录会继续保留。",
					"confirm-label": "断开同步",
					busy: busy.value === "disconnect",
					error: errors.value.disconnect ?? "",
					onCancel: _cache[4] ||= ($event) => changeDisconnectConfirmation(!1),
					onConfirm: _cache[5] ||= ($event) => run("disconnect")
				}, null, 8, ["busy", "error"])) : (0, vendor.Vt)("", !0)
			], 8, _hoisted_1$3));
		}
	});
	var sync_settings_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "sync-settings",
		setup(__props) {
			let { props } = usePageContent();
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Bt)(SyncSettingsPage_default, { settings: (0, vendor.Sn)(props).syncSettings }, null, 8, ["settings"]));
		}
	});
	function useTagChanges(commit) {
		let selected = (0, vendor._n)([]);
		let target = (0, vendor._n)("");
		let confirmRemove = (0, vendor._n)(!1);
		let saving = (0, vendor._n)(!1);
		let feedback = (0, vendor.yn)();
		(0, vendor.ln)(selected, () => {
			confirmRemove.value = !1;
		}, { deep: !0 });
		async function apply(change, message) {
			if (saving.value) return !1;
			saving.value = !0;
			feedback.value = void 0;
			let tagId = change.kind === "edit" ? change.id : void 0;
			try {
				await commit(change);
				feedback.value = {
					type: "status",
					tagId,
					text: message
				};
				return !0;
			} catch (reason) {
				feedback.value = {
					type: "error",
					tagId,
					text: reason instanceof Error ? reason.message : "标签操作失败。"
				};
				return !1;
			} finally {
				saving.value = !1;
			}
		}
		async function move() {
			let ids = [...selected.value];
			target.value && await apply({
				kind: "move",
				ids,
				target: target.value
			}, "已移动所选标签。") && (selected.value = []);
		}
		async function remove() {
			await apply({
				kind: "remove",
				ids: [...selected.value]
			}, "已删除所选标签。") && (selected.value = []);
		}
		return {
			selected,
			target,
			confirmRemove,
			saving,
			feedback,
			apply,
			move,
			remove
		};
	}
	var _hoisted_1$2 = { class: "tags-field" };
	var _hoisted_2$2 = { class: "tag-color-panel" };
	var _hoisted_3$2 = { class: "tag-color-header" };
	var _hoisted_4$2 = ["id"];
	var _hoisted_5$2 = { class: "tag-color-content" };
	var _hoisted_6$2 = { class: "tag-color-presets" };
	var _hoisted_7$2 = { class: "tag-color-swatches" };
	var _hoisted_8$2 = ["title"];
	var _hoisted_9$1 = [
		"name",
		"value",
		"checked",
		"aria-label",
		"onChange"
	];
	var _hoisted_10$1 = { class: "tag-color-check" };
	var _hoisted_11$1 = { class: "tag-color-native" };
	var _hoisted_12$1 = ["value"];
	var _hoisted_13$1 = { class: "tag-color-custom" };
	var _hoisted_14$1 = { class: "tag-color-hex" };
	var _hoisted_15$1 = [
		"aria-invalid",
		"aria-describedby",
		"onKeydown"
	];
	var _hoisted_16$1 = { class: "tag-color-footer" };
	var TagColorPicker_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "TagColorPicker",
		props: /*@__PURE__*/ (0, vendor.Yt)({ defaultColor: {} }, {
			modelValue: { required: !0 },
			modelModifiers: {}
		}),
		emits: ["update:modelValue"],
		setup(__props) {
			let swatches = [
				{
					name: "红色",
					value: "#cc3d46"
				},
				{
					name: "橙色",
					value: "#dc6a3a"
				},
				{
					name: "金黄",
					value: "#d9a023"
				},
				{
					name: "橄榄绿",
					value: "#79a13b"
				},
				{
					name: "翠绿",
					value: "#2b9461"
				},
				{
					name: "青绿",
					value: "#229e99"
				},
				{
					name: "天蓝",
					value: "#368ebf"
				},
				{
					name: "靛蓝",
					value: "#4168cb"
				},
				{
					name: "紫色",
					value: "#7956c5"
				},
				{
					name: "玫瑰粉",
					value: "#c4558e"
				},
				{
					name: "棕色",
					value: "#916749"
				},
				{
					name: "蓝灰",
					value: "#697485"
				}
			];
			let props = __props;
			let color = (0, vendor.sn)(__props, "modelValue");
			let dialogId = (0, vendor.on)();
			let opened = (0, vendor.yn)(!1);
			let trigger = (0, vendor.cn)("trigger");
			let draft = (0, vendor.yn)("");
			function normalize(value) {
				let hex = value.trim().toLowerCase().replace(/^#/, "");
				if (!value.trim()) return "";
				if (/^[0-9a-f]{6}$/.test(hex)) return "#" + hex;
				if (/^[0-9a-f]{3}$/.test(hex)) return "#" + [...hex].map((digit) => digit.repeat(2)).join("");
			}
			let normalized = (0, vendor.Rt)(() => normalize(draft.value));
			let invalid = (0, vendor.Rt)(() => normalized.value === void 0 && draft.value !== color.value);
			let previewColor = (0, vendor.Rt)(() => normalized.value || (invalid.value ? color.value : draft.value) || props.defaultColor);
			let nativeColor = (0, vendor.Rt)(() => normalize(previewColor.value) || "#000000");
			function open() {
				draft.value = color.value;
				opened.value = !0;
			}
			function close() {
				opened.value = !1;
			}
			function confirm() {
				if (invalid.value) return;
				draft.value !== color.value && normalized.value !== void 0 && (color.value = normalized.value);
				close();
			}
			function pickNative(event) {
				event.target instanceof HTMLInputElement && (draft.value = event.target.value);
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, [(0, vendor.zt)("div", _hoisted_1$2, [_cache[4] ||= (0, vendor.zt)("span", null, "颜色", -1), (0, vendor.Gt)(Button_default, {
				appearance: "plain",
				ref_key: "trigger",
				ref: trigger,
				class: "tag-color-trigger",
				label: "选择标签颜色，当前：" + (color.value || "默认颜色"),
				"aria-haspopup": "dialog",
				"aria-controls": (0, vendor.Sn)(dialogId),
				onClick: open
			}, {
				default: (0, vendor.dn)(() => [
					(0, vendor.zt)("span", {
						class: "tag-color",
						style: (0, vendor.wn)({ backgroundColor: color.value || __props.defaultColor }),
						"aria-hidden": "true"
					}, null, 4),
					(0, vendor.zt)("span", null, (0, vendor.Tn)(color.value || "默认颜色"), 1),
					(0, vendor.Gt)((0, vendor.Sn)(vendor.ft), {
						size: 15,
						"aria-hidden": "true"
					})
				]),
				_: 1
			}, 8, ["label", "aria-controls"])]), (0, vendor.Gt)(Dialog_default, {
				id: (0, vendor.Sn)(dialogId),
				open: opened.value,
				"onUpdate:open": _cache[2] ||= ($event) => opened.value = $event,
				onClosed: _cache[3] ||= ($event) => trigger.value?.focus({ preventScroll: !0 }),
				class: "tag-color-dialog",
				"aria-labelledby": (0, vendor.Sn)(dialogId) + "-title"
			}, {
				default: (0, vendor.dn)(() => [(0, vendor.zt)("div", _hoisted_2$2, [
					(0, vendor.zt)("header", _hoisted_3$2, [(0, vendor.zt)("h3", { id: (0, vendor.Sn)(dialogId) + "-title" }, "选择标签颜色", 8, _hoisted_4$2), (0, vendor.Gt)(Button_default, {
						appearance: "icon",
						autofocus: "",
						label: "关闭颜色面板",
						onClick: close,
						icon: (0, vendor.Sn)(vendor.b)
					}, null, 8, ["icon"])]),
					(0, vendor.zt)("div", _hoisted_5$2, [
						(0, vendor.zt)("fieldset", _hoisted_6$2, [_cache[5] ||= (0, vendor.zt)("legend", null, "预设颜色", -1), (0, vendor.zt)("div", _hoisted_7$2, [((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(swatches, (swatch) => (0, vendor.zt)("label", {
							key: swatch.value,
							class: "tag-color-swatch",
							title: swatch.name
						}, [(0, vendor.zt)("input", {
							type: "radio",
							name: (0, vendor.Sn)(dialogId) + "-preset",
							value: swatch.value,
							checked: normalized.value === swatch.value,
							"aria-label": swatch.name,
							onChange: ($event) => draft.value = swatch.value
						}, null, 40, _hoisted_9$1), (0, vendor.zt)("span", {
							class: "tag-color-chip",
							style: (0, vendor.wn)({ backgroundColor: swatch.value }),
							"aria-hidden": "true"
						}, [(0, vendor.zt)("span", _hoisted_10$1, [(0, vendor.Gt)((0, vendor.Sn)(vendor.pt), { size: 14 })])], 4)], 8, _hoisted_8$2)), 64))])]),
						(0, vendor.zt)("label", _hoisted_11$1, [
							(0, vendor.zt)("span", {
								class: "tag-color-preview",
								style: (0, vendor.wn)({ backgroundColor: previewColor.value }),
								"aria-hidden": "true"
							}, null, 4),
							_cache[6] ||= (0, vendor.zt)("span", null, "打开系统取色器", -1),
							(0, vendor.Gt)((0, vendor.Sn)(vendor.F), {
								size: 18,
								"aria-hidden": "true"
							}),
							(0, vendor.zt)("input", {
								value: nativeColor.value,
								type: "color",
								onInput: pickNative,
								onChange: pickNative
							}, null, 40, _hoisted_12$1)
						]),
						(0, vendor.zt)("div", _hoisted_13$1, [(0, vendor.zt)("label", _hoisted_14$1, [_cache[7] ||= (0, vendor.zt)("span", null, "色值", -1), (0, vendor.fn)((0, vendor.zt)("input", {
							"onUpdate:modelValue": _cache[0] ||= ($event) => draft.value = $event,
							type: "text",
							placeholder: "#RRGGBB",
							spellcheck: "false",
							autocapitalize: "off",
							"aria-invalid": invalid.value || void 0,
							"aria-describedby": invalid.value ? (0, vendor.Sn)(dialogId) + "-error" : void 0,
							onKeydown: (0, vendor.Pt)((0, vendor.Ft)(confirm, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_15$1), [[vendor.Mt, draft.value]])]), (0, vendor.Gt)(Button_default, {
							appearance: "compact",
							onClick: _cache[1] ||= ($event) => draft.value = "",
							text: "恢复默认"
						})]),
						invalid.value ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
							key: 0,
							id: (0, vendor.Sn)(dialogId) + "-error",
							class: "tag-color-error",
							text: "输入 3 位或 6 位十六进制色值。"
						}, null, 8, ["id"])) : (0, vendor.Vt)("", !0)
					]),
					(0, vendor.zt)("footer", _hoisted_16$1, [(0, vendor.Gt)(Button_default, {
						appearance: "compact",
						onClick: close,
						text: "取消"
					}), (0, vendor.Gt)(Button_default, {
						appearance: "compact",
						variant: "primary",
						disabled: invalid.value,
						onClick: confirm,
						text: "应用颜色"
					}, null, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, [
				"id",
				"open",
				"aria-labelledby"
			])], 64));
		}
	});
	var _hoisted_1$1 = ["aria-label"];
	var _hoisted_2$1 = { key: 0 };
	var _hoisted_3$1 = ["disabled"];
	var _hoisted_4$1 = {
		key: 0,
		class: "tags-field"
	};
	var _hoisted_5$1 = { class: "tags-field" };
	var _hoisted_6$1 = { class: "tags-check" };
	var _hoisted_7$1 = { class: "tags-check" };
	var _hoisted_8$1 = { class: "flex flex-wrap gap-2" };
	var TagEditor_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "TagEditor",
		props: {
			tag: {},
			defaultColor: {},
			saving: { type: Boolean },
			error: {}
		},
		emits: ["save", "cancel"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let form = (0, vendor.cn)("form");
			let name = (0, vendor._n)("");
			let preferences = (0, vendor.gn)({
				color: props.tag?.color ?? "",
				weight: props.tag?.weight ?? 10,
				watched: props.tag?.watched ?? !1,
				hidden: props.tag?.hidden ?? !1
			});
			(0, vendor.$t)(() => {
				props.tag || form.value?.focus();
			});
			function submit() {
				if (props.saving || typeof preferences.weight != "number" || !Number.isInteger(preferences.weight)) return;
				props.tag ? emit("save", {
					kind: "edit",
					id: props.tag.id,
					...preferences
				}) : name.value.trim() && emit("save", {
					kind: "add",
					name: name.value.trim(),
					...preferences
				});
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("form", {
				ref_key: "form",
				ref: form,
				class: "tags-editor",
				"aria-label": __props.tag ? "编辑标签 " + __props.tag.name : "添加标签",
				tabindex: "-1",
				onSubmit: (0, vendor.Ft)(submit, ["prevent"])
			}, [
				__props.tag ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("h2", _hoisted_2$1, "添加标签")),
				(0, vendor.zt)("fieldset", {
					class: "tags-fields",
					disabled: __props.saving
				}, [
					__props.tag ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("label", _hoisted_4$1, [_cache[6] ||= (0, vendor.Wt)(" 标签名称 ", -1), (0, vendor.fn)((0, vendor.zt)("input", {
						"onUpdate:modelValue": _cache[0] ||= ($event) => name.value = $event,
						placeholder: "namespace:tag",
						required: ""
					}, null, 512), [[vendor.Mt, name.value]])])),
					(0, vendor.Gt)(TagColorPicker_default, {
						modelValue: preferences.color,
						"onUpdate:modelValue": _cache[1] ||= ($event) => preferences.color = $event,
						"default-color": __props.defaultColor
					}, null, 8, ["modelValue", "default-color"]),
					(0, vendor.zt)("label", _hoisted_5$1, [_cache[7] ||= (0, vendor.Wt)(" 权重 ", -1), (0, vendor.fn)((0, vendor.zt)("input", {
						"onUpdate:modelValue": _cache[2] ||= ($event) => preferences.weight = $event,
						type: "number",
						min: "-99",
						max: "99",
						step: "1",
						required: ""
					}, null, 512), [[
						vendor.Mt,
						preferences.weight,
						void 0,
						{ number: !0 }
					]])]),
					(0, vendor.zt)("label", _hoisted_6$1, [(0, vendor.fn)((0, vendor.zt)("input", {
						"onUpdate:modelValue": _cache[3] ||= ($event) => preferences.watched = $event,
						type: "checkbox"
					}, null, 512), [[vendor.kt, preferences.watched]]), _cache[8] ||= (0, vendor.Wt)(" 关注", -1)]),
					(0, vendor.zt)("label", _hoisted_7$1, [(0, vendor.fn)((0, vendor.zt)("input", {
						"onUpdate:modelValue": _cache[4] ||= ($event) => preferences.hidden = $event,
						type: "checkbox"
					}, null, 512), [[vendor.kt, preferences.hidden]]), _cache[9] ||= (0, vendor.Wt)(" 隐藏", -1)])
				], 8, _hoisted_3$1),
				__props.error ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 1,
					type: "error",
					variant: "notice",
					text: __props.error
				}, null, 8, ["text"])) : (0, vendor.Vt)("", !0),
				(0, vendor.zt)("div", _hoisted_8$1, [(0, vendor.Gt)(Button_default, {
					appearance: "compact",
					variant: "primary",
					type: "submit",
					disabled: __props.saving,
					text: __props.saving ? "保存中…" : "保存"
				}, null, 8, ["disabled", "text"]), (0, vendor.Gt)(Button_default, {
					appearance: "compact",
					disabled: __props.saving,
					onClick: _cache[5] ||= ($event) => emit("cancel"),
					text: "取消"
				}, null, 8, ["disabled"])])
			], 40, _hoisted_1$1));
		}
	});
	var _hoisted_1 = ["aria-busy"];
	var _hoisted_2 = { class: "tags-heading flex flex-wrap items-center justify-between gap-3" };
	var _hoisted_3 = { id: "tags-title" };
	var _hoisted_4 = {
		key: 0,
		class: "tags-groups my-5 flex flex-wrap gap-2",
		"aria-label": "标签组"
	};
	var _hoisted_5 = { class: "tags-tools flex flex-wrap items-center justify-between gap-3" };
	var _hoisted_6 = { class: "tags-filter" };
	var _hoisted_7 = { class: "count" };
	var _hoisted_8 = { key: 0 };
	var _hoisted_9 = {
		key: 3,
		class: "tags-bulk flex flex-wrap items-center gap-2"
	};
	var _hoisted_10 = { class: "count" };
	var _hoisted_11 = ["disabled"];
	var _hoisted_12 = ["value"];
	var _hoisted_13 = {
		key: 4,
		class: "tags-list",
		"aria-label": "当前组的标签"
	};
	var _hoisted_14 = { class: "tags-row-header" };
	var _hoisted_15 = { class: "tags-check" };
	var _hoisted_16 = [
		"value",
		"aria-label",
		"disabled"
	];
	var _hoisted_17 = { class: "tag-info flex flex-wrap items-center gap-x-2.5 gap-y-1" };
	var _hoisted_18 = ["title"];
	var _hoisted_19 = {
		key: 0,
		class: "tag-state"
	};
	var _hoisted_20 = {
		key: 1,
		class: "tag-state"
	};
	var _hoisted_21 = { class: "tag-weight" };
	var _hoisted_22 = ["id"];
	var _hoisted_23 = {
		key: 5,
		class: "empty"
	};
	var TagsPanel_default = /* @__PURE__ */ (0, vendor.Kt)({
		__name: "TagsPanel",
		props: {
			page: {},
			commit: { type: Function }
		},
		emits: ["navigate"],
		setup(__props, { emit: __emit }) {
			let props = __props;
			let emit = __emit;
			let tags = useTagDirectoryStore();
			let filter = (0, vendor._n)("");
			let editor = (0, vendor.yn)();
			let editorId = (0, vendor.on)();
			let { selected, target, confirmRemove, saving, feedback, apply, move, remove } = useTagChanges((change) => props.commit(change));
			let groups = (0, vendor.Rt)(() => props.page.groups.filter((group) => group.id !== props.page.activeGroup));
			let rows = (0, vendor.Rt)(() => {
				let query = filter.value.trim().toLowerCase();
				let visible = props.page.tags.filter((tag) => tag.name.toLowerCase().includes(query) || tags.translate?.(tag.name)?.toLowerCase().includes(query));
				let editedId = editor.value?.tagId;
				let edited = editedId === void 0 ? void 0 : props.page.tags.find((tag) => tag.id === editedId);
				if (edited && !visible.includes(edited)) return {
					tags: [...visible, edited],
					hiddenId: edited.id,
					count: visible.length
				};
				return {
					tags: visible,
					hiddenId: void 0,
					count: visible.length
				};
			});
			async function closeEditor() {
				let trigger = editor.value?.trigger;
				editor.value = void 0;
				await (0, vendor.Zt)();
				trigger?.focus({ preventScroll: !0 });
			}
			function toggleEditor(event, tagId) {
				let trigger = event.currentTarget;
				if (!(trigger instanceof HTMLButtonElement)) return;
				feedback.value?.type === "error" && (feedback.value = void 0);
				editor.value?.trigger === trigger ? closeEditor() : editor.value = {
					trigger,
					tagId
				};
			}
			function makeInert(element) {
				element.setAttribute("inert", "");
			}
			async function save(change) {
				await apply(change, change.kind === "edit" ? "已保存标签。" : "已添加标签。") && await closeEditor();
			}
			return (_ctx, _cache) => ((0, vendor.tn)(), (0, vendor.Ht)("section", {
				"aria-labelledby": "tags-title",
				"aria-busy": (0, vendor.Sn)(saving)
			}, [
				(0, vendor.zt)("div", _hoisted_2, [(0, vendor.zt)("h1", _hoisted_3, (0, vendor.Tn)(__props.page.title), 1), __props.page.canAdd ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
					key: 0,
					appearance: "compact",
					variant: "primary",
					icon: (0, vendor.Sn)(vendor.N),
					"icon-size": 17,
					"aria-expanded": !!(editor.value && editor.value.tagId === void 0),
					disabled: (0, vendor.Sn)(saving),
					onClick: toggleEditor,
					text: "添加标签"
				}, null, 8, [
					"icon",
					"aria-expanded",
					"disabled"
				])) : (0, vendor.Vt)("", !0)]),
				__props.page.groups.length ? ((0, vendor.tn)(), (0, vendor.Ht)("nav", _hoisted_4, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(__props.page.groups, (group) => ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
					appearance: "compact",
					key: group.id,
					"aria-current": group.id === __props.page.activeGroup ? "true" : void 0,
					href: group.href,
					onClick: ($event) => emit("navigate", $event, group.href),
					text: group.label
				}, null, 8, [
					"aria-current",
					"href",
					"onClick",
					"text"
				]))), 128))])) : (0, vendor.Vt)("", !0),
				(0, vendor.zt)("div", _hoisted_5, [(0, vendor.zt)("label", _hoisted_6, [(0, vendor.Gt)((0, vendor.Sn)(vendor.k), {
					size: 17,
					"aria-hidden": "true"
				}), (0, vendor.fn)((0, vendor.zt)("input", {
					"onUpdate:modelValue": _cache[0] ||= ($event) => filter.value = $event,
					type: "search",
					"aria-label": "筛选标签",
					placeholder: "筛选标签"
				}, null, 512), [[vendor.Mt, filter.value]])]), (0, vendor.zt)("span", _hoisted_7, [(0, vendor.Wt)((0, vendor.Tn)(rows.value.count) + " / " + (0, vendor.Tn)(__props.page.tags.length) + " 个标签", 1), __props.page.groupEnabled ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_8, " · 组已停用"))])]),
				(0, vendor.Sn)(feedback) && (0, vendor.Sn)(feedback).tagId === void 0 ? ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 1 }, [(0, vendor.Sn)(feedback).type === "error" ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 0,
					type: "error",
					variant: "notice",
					text: (0, vendor.Sn)(feedback).text
				}, null, 8, ["text"])) : ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
					key: 1,
					type: "success",
					class: "tags-status my-3 text-muted",
					text: (0, vendor.Sn)(feedback).text
				}, null, 8, ["text"]))], 64)) : (0, vendor.Vt)("", !0),
				editor.value && editor.value.tagId === void 0 ? ((0, vendor.tn)(), (0, vendor.Bt)(TagEditor_default, {
					key: 2,
					"default-color": __props.page.defaultColor,
					saving: (0, vendor.Sn)(saving),
					onSave: save,
					onCancel: closeEditor
				}, null, 8, ["default-color", "saving"])) : (0, vendor.Vt)("", !0),
				(0, vendor.Sn)(selected).length ? ((0, vendor.tn)(), (0, vendor.Ht)("div", _hoisted_9, [(0, vendor.zt)("span", _hoisted_10, "已选 " + (0, vendor.Tn)((0, vendor.Sn)(selected).length) + " 个", 1), (0, vendor.Sn)(confirmRemove) ? ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 0 }, [(0, vendor.Gt)(Button_default, {
					appearance: "compact",
					variant: "danger",
					disabled: (0, vendor.Sn)(saving),
					onClick: (0, vendor.Sn)(remove),
					text: "确认删除所选标签"
				}, null, 8, ["disabled", "onClick"]), (0, vendor.Gt)(Button_default, {
					appearance: "compact",
					disabled: (0, vendor.Sn)(saving),
					onClick: _cache[1] ||= ($event) => confirmRemove.value = !1,
					text: "取消"
				}, null, 8, ["disabled"])], 64)) : ((0, vendor.tn)(), (0, vendor.Ht)(vendor.It, { key: 1 }, [
					groups.value.length ? (0, vendor.fn)(((0, vendor.tn)(), (0, vendor.Ht)("select", {
						key: 0,
						"onUpdate:modelValue": _cache[2] ||= ($event) => (0, vendor.pn)(target) ? target.value = $event : null,
						class: "tags-select",
						"aria-label": "移动目标标签组",
						disabled: (0, vendor.Sn)(saving)
					}, [_cache[6] ||= (0, vendor.zt)("option", { value: "" }, "选择目标组", -1), ((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(groups.value, (group) => ((0, vendor.tn)(), (0, vendor.Ht)("option", {
						key: group.id,
						value: group.id
					}, (0, vendor.Tn)(group.label), 9, _hoisted_12))), 128))], 8, _hoisted_11)), [[vendor.jt, (0, vendor.Sn)(target)]]) : (0, vendor.Vt)("", !0),
					groups.value.length ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
						key: 1,
						appearance: "compact",
						disabled: (0, vendor.Sn)(saving) || !(0, vendor.Sn)(target),
						onClick: (0, vendor.Sn)(move),
						text: "移动"
					}, null, 8, ["disabled", "onClick"])) : (0, vendor.Vt)("", !0),
					(0, vendor.Gt)(Button_default, {
						appearance: "compact",
						variant: "danger-subtle",
						disabled: (0, vendor.Sn)(saving),
						onClick: _cache[3] ||= ($event) => confirmRemove.value = !0,
						text: "删除"
					}, null, 8, ["disabled"]),
					(0, vendor.Gt)(Button_default, {
						appearance: "compact",
						disabled: (0, vendor.Sn)(saving),
						onClick: _cache[4] ||= ($event) => selected.value = [],
						text: "清除选择"
					}, null, 8, ["disabled"])
				], 64))])) : (0, vendor.Vt)("", !0),
				rows.value.tags.length ? (0, vendor.fn)(((0, vendor.tn)(), (0, vendor.Ht)("ul", _hoisted_13, [((0, vendor.tn)(!0), (0, vendor.Ht)(vendor.It, null, (0, vendor.rn)(rows.value.tags, (tag) => (0, vendor.fn)(((0, vendor.tn)(), (0, vendor.Ht)("li", {
					key: tag.id,
					class: "tags-row [border-bottom:1px_solid_var(--line)]"
				}, [
					(0, vendor.zt)("div", _hoisted_14, [
						(0, vendor.zt)("label", _hoisted_15, [(0, vendor.fn)((0, vendor.zt)("input", {
							"onUpdate:modelValue": _cache[5] ||= ($event) => (0, vendor.pn)(selected) ? selected.value = $event : null,
							type: "checkbox",
							value: tag.id,
							"aria-label": "选择 " + tag.name,
							disabled: (0, vendor.Sn)(saving)
						}, null, 8, _hoisted_16), [[vendor.kt, (0, vendor.Sn)(selected)]])]),
						(0, vendor.zt)("div", _hoisted_17, [
							(0, vendor.zt)("span", {
								class: "tag-color",
								style: (0, vendor.wn)({ backgroundColor: tag.color || __props.page.defaultColor }),
								"aria-hidden": "true"
							}, null, 4),
							(0, vendor.zt)("strong", {
								class: "tag-name wrap-anywhere",
								title: tag.name
							}, (0, vendor.Tn)((0, vendor.Sn)(tags).translate?.(tag.name) || tag.name), 9, _hoisted_18),
							tag.watched ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_19, "关注")) : (0, vendor.Vt)("", !0),
							tag.hidden ? ((0, vendor.tn)(), (0, vendor.Ht)("span", _hoisted_20, "隐藏")) : (0, vendor.Vt)("", !0),
							(0, vendor.zt)("span", _hoisted_21, "权重 " + (0, vendor.Tn)(tag.weight), 1)
						]),
						__props.page.canEdit ? ((0, vendor.tn)(), (0, vendor.Bt)(Button_default, {
							key: 0,
							appearance: "compact",
							label: (editor.value?.tagId === tag.id ? "收起 " : "编辑 ") + tag.name,
							"aria-expanded": editor.value?.tagId === tag.id,
							"aria-controls": editor.value?.tagId === tag.id ? (0, vendor.Sn)(editorId) + "-" + tag.id : void 0,
							disabled: (0, vendor.Sn)(saving),
							onClick: ($event) => toggleEditor($event, tag.id),
							text: editor.value?.tagId === tag.id ? "收起" : "编辑"
						}, null, 8, [
							"label",
							"aria-expanded",
							"aria-controls",
							"disabled",
							"onClick",
							"text"
						])) : (0, vendor.Vt)("", !0)
					]),
					(0, vendor.Gt)(vendor.Et, {
						name: "tag-expand",
						onBeforeLeave: makeInert
					}, {
						default: (0, vendor.dn)(() => [editor.value?.tagId === tag.id ? ((0, vendor.tn)(), (0, vendor.Ht)("div", {
							key: 0,
							id: (0, vendor.Sn)(editorId) + "-" + tag.id,
							class: "tags-row-editor"
						}, [(0, vendor.zt)("div", null, [(0, vendor.Gt)(TagEditor_default, {
							tag,
							"default-color": __props.page.defaultColor,
							saving: (0, vendor.Sn)(saving),
							error: (0, vendor.Sn)(feedback)?.type === "error" && (0, vendor.Sn)(feedback).tagId === tag.id ? (0, vendor.Sn)(feedback).text : void 0,
							onSave: save,
							onCancel: closeEditor
						}, null, 8, [
							"tag",
							"default-color",
							"saving",
							"error"
						])])], 8, _hoisted_22)) : (0, vendor.Vt)("", !0)]),
						_: 2
					}, 1024),
					(0, vendor.Sn)(feedback)?.type === "status" && (0, vendor.Sn)(feedback).tagId === tag.id ? ((0, vendor.tn)(), (0, vendor.Bt)(Message_default, {
						key: 0,
						type: "success",
						class: "tag-edit-status",
						text: (0, vendor.Sn)(feedback).text
					}, null, 8, ["text"])) : (0, vendor.Vt)("", !0)
				])), [[vendor.Nt, tag.id !== rows.value.hiddenId]])), 128))], 512)), [[vendor.Nt, rows.value.count > 0]]) : (0, vendor.Vt)("", !0),
				rows.value.count ? (0, vendor.Vt)("", !0) : ((0, vendor.tn)(), (0, vendor.Ht)("p", _hoisted_23, (0, vendor.Tn)(filter.value.trim() ? "没有匹配的标签。" : "此组还没有标签。"), 1))
			], 8, _hoisted_1));
		}
	});
	var routes = [
		{
			path: "/books",
			name: "/books",
			component: books_default
		},
		{
			path: "/catalog",
			name: "/catalog",
			component: catalog_default
		},
		{
			path: "/gallery",
			name: "/gallery",
			component: gallery_default
		},
		{
			path: "/library",
			children: [{
				path: ":section",
				name: "/library/[section]",
				component: _section__default
			}]
		},
		{
			path: "/rate-limited",
			name: "/rate-limited",
			component: rate_limited_default
		},
		{
			path: "/reader",
			name: "/reader",
			component: reader_default
		},
		{
			path: "/sync-settings",
			name: "/sync-settings",
			component: sync_settings_default
		},
		{
			path: "/tags",
			name: "/tags",
			component: /* @__PURE__ */ (0, vendor.Kt)({
				__name: "tags",
				setup(__props) {
					let { props, openLink } = usePageContent();
					let { page, currentUrl, commitTagChange } = props.navigation;
					return (_ctx, _cache) => (0, vendor.Sn)(page).kind === "tags" ? ((0, vendor.tn)(), (0, vendor.Bt)(TagsPanel_default, {
						key: (0, vendor.Sn)(currentUrl),
						page: (0, vendor.Sn)(page),
						commit: (0, vendor.Sn)(commitTagChange),
						onNavigate: (0, vendor.Sn)(openLink)
					}, null, 8, [
						"page",
						"commit",
						"onNavigate"
					])) : (0, vendor.Vt)("", !0);
				}
			})
		}
	];
	function createPageRouter(adapter, page, url) {
		let history = (0, vendor.i)();
		history.replace(pagePath(resolveLocalPage(adapter, url.href) ?? page));
		return (0, vendor.a)({
			history,
			routes
		});
	}
	var style_default = "@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-ease:initial;--tw-duration:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-white:#fff;--spacing:.25rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--leading-snug:1.375;--leading-relaxed:1.625;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--animate-loading-spinner:loading-dash 1.5s ease-in-out infinite}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.inset-x-0{inset-inline:0}.top-0{top:0}.top-2\\.5{top:calc(var(--spacing) * 2.5)}.right-2\\.5{right:calc(var(--spacing) * 2.5)}.bottom-2\\.5{bottom:calc(var(--spacing) * 2.5)}.bottom-\\[calc\\(100\\%\\+16px\\)\\]{bottom:calc(100% + 16px)}.z-1{z-index:1}.z-3{z-index:3}.col-span-full{grid-column:1/-1}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.m-0{margin:0}.mx-4{margin-inline:calc(var(--spacing) * 4)}.mx-auto{margin-inline:auto}.my-3{margin-block:calc(var(--spacing) * 3)}.my-5{margin-block:calc(var(--spacing) * 5)}.ms-auto{margin-inline-start:auto}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-8{margin-top:calc(var(--spacing) * 8)}.mt-\\[18px\\]{margin-top:18px}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-6{margin-bottom:calc(var(--spacing) * 6)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.aspect-\\[4\\/5\\]{aspect-ratio:4/5}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-full{width:100%;height:100%}.h-\\[min\\(132px\\,28dvh\\)\\]{height:min(132px,28dvh)}.h-full{height:100%}.max-h-full{max-height:100%}.min-h-9{min-height:calc(var(--spacing) * 9)}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-\\[94px\\]{min-height:94px}.w-\\[108px\\]{width:108px}.w-\\[min\\(100\\%\\,1000px\\)\\]{width:min(100%,1000px)}.w-full{width:100%}.max-w-full{max-width:100%}.max-w-none{max-width:none}.min-w-0{min-width:0}.min-w-\\[58px\\]{min-width:58px}.flex-1{flex:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.basis-full{flex-basis:100%}.origin-top-left{transform-origin:0 0}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-spin{animation:var(--animate-spin)}.touch-manipulation{touch-action:manipulation}.resize{resize:both}.list-none{list-style-type:none}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.justify-between{justify-content:space-between}.justify-end{justify-content:flex-end}.justify-items-center{justify-items:center}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-x-2\\.5{column-gap:calc(var(--spacing) * 2.5)}.gap-y-0\\.5{row-gap:calc(var(--spacing) * .5)}.gap-y-1{row-gap:var(--spacing)}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-solid>:not(:last-child)){--tw-border-style:solid;border-style:solid}:where(.divide-line>:not(:last-child)){border-color:var(--line)}.self-start{align-self:flex-start}.justify-self-start{justify-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.rounded-\\[9px\\]{border-radius:9px}.rounded-full{border-radius:2147483647px}.rounded-md{border-radius:var(--radius-md)}.rounded-ui{border-radius:var(--radius)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-solid{--tw-border-style:solid;border-style:solid}.border-\\(--line\\),.border-line{border-color:var(--line)}.bg-\\[\\#101010d9\\]{background-color:#101010d9}.bg-panel{background-color:var(--panel)}.bg-surface{background-color:var(--surface)}.bg-transparent{background-color:#0000}.object-contain{object-fit:contain}.p-0{padding:0}.p-5{padding:calc(var(--spacing) * 5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-\\[7px\\]{padding-inline:7px}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-5{padding-block:calc(var(--spacing) * 5)}.py-\\[3px\\]{padding-block:3px}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-5{padding-top:calc(var(--spacing) * 5)}.pt-6{padding-top:calc(var(--spacing) * 6)}.pt-\\[max\\(6px\\,env\\(safe-area-inset-top\\)\\)\\]{padding-top:max(6px, env(safe-area-inset-top))}.pr-\\[max\\(16px\\,env\\(safe-area-inset-right\\)\\)\\]{padding-right:max(16px, env(safe-area-inset-right))}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pb-4{padding-bottom:calc(var(--spacing) * 4)}.pb-\\[38px\\]{padding-bottom:38px}.pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.pb-\\[max\\(16px\\,env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:max(16px, env(safe-area-inset-bottom))}.pl-\\[max\\(12px\\,env\\(safe-area-inset-left\\)\\)\\]{padding-left:max(12px, env(safe-area-inset-left))}.pl-\\[max\\(16px\\,env\\(safe-area-inset-left\\)\\)\\]{padding-left:max(16px, env(safe-area-inset-left))}.text-center{text-align:center}.text-left{text-align:left}.align-middle{vertical-align:middle}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[11px\\]{font-size:11px}.text-\\[12px\\]{font-size:12px}.text-\\[13px\\]{font-size:13px}.text-\\[16px\\]{font-size:16px}.text-\\[17px\\]{font-size:17px}.text-\\[18px\\]{font-size:18px}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}.font-\\[550\\]{--tw-font-weight:550;font-weight:550}.font-\\[650\\]{--tw-font-weight:650;font-weight:650}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.wrap-anywhere{overflow-wrap:anywhere}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.text-\\[0\\]{color:0}.text-ink{color:var(--ink)}.text-muted{color:var(--muted)}.text-white{color:var(--color-white)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-70{opacity:.7}.opacity-\\[\\.72\\]{opacity:.72}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-none{transition-property:none}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.\\[border-bottom\\:1px_solid_var\\(--line\\)\\]{border-bottom:1px solid var(--line)}.\\[border\\:1px_solid_var\\(--line\\)\\]{border:1px solid var(--line)}.\\[stroke-dasharray\\:28_126\\]{stroke-dasharray:28 126}@media (hover:hover){.hover\\:bg-line:hover{background-color:var(--line)}.hover\\:bg-panel:hover{background-color:var(--panel)}}.active\\:\\[transform\\:scale\\(\\.97\\)\\]:active{transform:scale(.97)}@media (prefers-reduced-motion:no-preference){.motion-safe\\:animate-loading-spinner{animation:var(--animate-loading-spinner)}}@media not all and (min-width:960px){.max-\\[960px\\]\\:min-h-\\[44px\\]\\!{min-height:44px!important}}@media not all and (min-width:650px){.max-\\[650px\\]\\:hidden{display:none}.max-\\[650px\\]\\:inline{display:inline}}}[data-theme]{--paper:#fafafa;--surface:#fff;--panel:#f0f0f0;--ink:#161616;--muted:#626262;--line:#e1e1e1;--link-text:#1859b6;--selection:#1676cc;--success-text:#087352;--danger-bg:#b42318;--danger-text:#fff;--danger-hover:#912018;--danger-subtle-bg:#fef3f2;--danger-subtle-text:#b42318;--danger-subtle-hover:#fee4e2;--radius:12px;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}[data-theme=dark]{--paper:#101010;--surface:#171717;--panel:#212121;--ink:#f4f4f4;--muted:#a6a6a6;--line:#303030;--link-text:#8cbaff;--success-text:#62d6ab;--danger-bg:#f97066;--danger-text:#280b08;--danger-hover:#fda29b;--danger-subtle-bg:#3b1518;--danger-subtle-text:#fda29b;--danger-subtle-hover:#511c20;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}:host{all:initial;touch-action:manipulation;display:block;position:fixed;inset:0}:host([hidden]){display:none}*,:before,:after{box-sizing:border-box}h1,h2,p,dl,dd{margin:0}a,button{color:inherit}a{text-decoration:none}button,input{font:inherit}button{cursor:pointer;background:0 0;border:0;padding:0}button:disabled{cursor:default;opacity:.35}img,svg{display:block}:focus-visible{outline:2px solid var(--ink);outline-offset:3px}.infinite-scroll{overscroll-behavior-y:none;-webkit-overflow-scrolling:touch;overflow:hidden auto}.infinite-scroll.is-zoomed{overscroll-behavior-y:auto}.eh-app{background-color:var(--paper);height:100dvh;color:var(--ink);text-align:left;overflow-anchor:auto;font:400 14px/1.5 Inter,system-ui,sans-serif}.eh-app:not(.is-reader){scrollbar-gutter:stable}.stop-scroll{overflow-y:hidden}.shell{--shell-width:1440px;width:min(var(--shell-width), 100%);padding-inline:max(38px, env(safe-area-inset-left)) max(38px, env(safe-area-inset-right));margin-inline:auto}@media (prefers-reduced-motion:reduce){*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}}.pill{white-space:nowrap;border:1px solid var(--line);background-color:var(--surface);border-radius:9px;justify-content:center;align-items:center;gap:6px;min-height:36px;padding:6px 13px;font-size:13px;display:inline-flex}.pill:hover:not(:disabled,[aria-disabled=true]){border-color:var(--muted)}.pill[aria-current=true],.pill.action-button-primary{border-color:var(--ink);background-color:var(--ink);color:var(--surface)}.pill.action-button{touch-action:manipulation;--tw-font-weight:var(--font-weight-semibold);min-height:44px;font-weight:var(--font-weight-semibold);padding:8px 12px}.pill.action-button-primary:hover:not(:disabled,[aria-disabled=true]){opacity:.85}.icon-button{border-radius:9px;flex:none;place-items:center;width:44px;height:44px;display:inline-grid}.icon-button:hover:not(:disabled,[aria-disabled=true]){background-color:var(--panel)}.action-button-danger{--delete-bg:var(--danger-bg);--delete-text:var(--danger-text);--delete-hover:var(--danger-hover)}.action-button-danger-subtle{--delete-bg:var(--danger-subtle-bg);--delete-text:var(--danger-subtle-text);--delete-hover:var(--danger-subtle-hover)}.eh-app :is(button,a):is(.action-button-danger,.action-button-danger-subtle){border-color:var(--delete-bg);background:var(--delete-bg);color:var(--delete-text)}.eh-app :is(button,a):is(.action-button-danger,.action-button-danger-subtle):is(:hover,:active):not(:disabled,[aria-disabled=true]){border-color:var(--delete-hover);background:var(--delete-hover)}.masthead{z-index:10;border-bottom:1px solid var(--line);background-color:var(--surface);padding-top:env(safe-area-inset-top);position:sticky;top:0}.pull-refresh-chip svg{transition:transform .16s}.pull-refresh-ready{transform:rotate(180deg)}.header-inner{grid-template-columns:minmax(0,1fr) clamp(440px,54%,720px) minmax(0,1fr);align-items:center;gap:18px;min-height:70px;display:grid}.header-with-back{width:auto;margin-inline:0 max(0px, calc((100% - var(--shell-width)) / 2));padding-inline-start:max(12px, env(safe-area-inset-left))}.header-inner.header-compact-search{grid-template-columns:minmax(0,1fr) auto;position:relative}.header-inner.header-compact-search:has(>.search-form){row-gap:calc(var(--spacing) * 2);padding-block:calc(var(--spacing) * 2)}.header-actions{--header-tools-gap:8px;justify-self:flex-end}.header-tools{gap:var(--header-tools-gap,4px)}.header-brand{align-items:center;gap:4px;display:flex}.brand{letter-spacing:-.04em;white-space:nowrap;align-items:center;gap:10px;width:fit-content;font-size:18px;display:inline-flex}.brand-symbol{background-color:var(--ink);width:35px;height:35px;color:var(--surface);border-radius:9px;place-items:center;display:grid}.search-box{border-radius:var(--radius-xl);background-color:var(--panel);min-width:0;padding:0 5px 0 14px;position:relative}.header-inner>button.search-form{background-color:var(--panel);padding-inline:calc(var(--spacing) * 3.5)}@media (hover:hover){.header-inner>button.search-form:hover{background-color:var(--line)}}.header-inner>button.search-form:active{background-color:var(--line)}.header-compact-search>button.search-form{grid-column:1/-1;grid-row-start:2}.search-panel-desktop{overscroll-behavior:contain;border-style:var(--tw-border-style);border-width:0;border-bottom-style:var(--tw-border-style);border-bottom-width:1px;border-color:var(--line);background-color:var(--surface);width:100%;max-width:none;color:var(--ink);--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);padding:0;padding-top:env(safe-area-inset-top);inset-inline:0;max-height:min(540px,76dvh);margin:0;position:fixed;top:0;overflow-y:auto}.search-panel-desktop::backdrop{background:#0006}.search-panel-desktop .search-editor-row{z-index:1;background-color:var(--surface);min-height:70px;position:sticky;top:0}.search-panel-mobile{border-style:var(--tw-border-style);background-color:var(--surface);width:100%;max-width:none;height:100%;max-height:none;color:var(--ink);border-width:0;margin:0;padding:0;position:fixed;inset:0;overflow:hidden}.search-panel-mobile::backdrop{background:var(--surface)}.search-panel-mobile-content{overscroll-behavior:contain;top:var(--search-top,0px);height:var(--search-height,100%);max-height:calc(100% - var(--search-top,0px));position:relative;overflow-y:auto}.search-box:has(>input:focus){outline:1px solid var(--muted)}.search-box input{width:100%;min-width:0;color:var(--ink);background:0 0;border:0;outline:0;font-size:16px}.search-box input::placeholder{color:var(--muted)}.search-box input::-webkit-search-cancel-button{display:none}.search-box>.search-clear{color:var(--muted)}.search-box>.icon-button{border-radius:var(--radius-xl);touch-action:manipulation;background-clip:content-box;padding:4px}.search-box>.icon-button:hover:not(:disabled),.search-box>.icon-button:active{background-color:var(--line)}.search-box>.icon-button:focus-visible{outline-offset:-3px}.tag-suggestions{margin-top:calc(var(--spacing) * 3);list-style-type:none}.tag-suggestions [role=option]{min-height:calc(var(--spacing) * 12);cursor:pointer;overflow-wrap:anywhere;border-radius:7px;align-content:center;padding:5px 10px;display:grid}.tag-suggestions [role=option][aria-selected=true],.tag-suggestions [role=option]:active{background-color:var(--panel)}@media (hover:hover){.tag-suggestions [role=option]:hover{background-color:var(--panel)}}.tag-suggestions small,.tag-suggestion-status{color:var(--muted);font-size:12px}.tag-suggestion-status{justify-content:space-between;align-items:center;gap:8px;min-height:44px;padding:6px 10px;display:flex}.tag-suggestion-status button{min-height:36px}.search-condition{border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--panel);padding-inline:calc(var(--spacing) * 3)}.search-condition:active{background-color:var(--line)}.header-back:active{background-color:var(--panel)}.header-back{touch-action:manipulation}.site-sidebar{display:none}.site-nav-toggle{-webkit-tap-highlight-color:transparent}.site-nav-toggle:active{background-color:var(--panel)}.site-nav-link{touch-action:manipulation;border-radius:var(--radius-lg);--tw-font-weight:550;min-height:44px;color:var(--muted);border:1px solid #0000;grid-template-columns:18px minmax(0,1fr) auto;align-items:center;gap:12px;padding:8px 12px;font-size:14px;font-weight:550;transition:background-color .13s,color .13s;display:grid}.site-nav-link:hover,.site-nav-link:active,.site-nav-link[aria-current=page]{background-color:var(--panel);color:var(--ink)}.site-nav-link[aria-current=page]{border-color:var(--line);--tw-font-weight:650;font-weight:650}.site-menu{overscroll-behavior:contain;width:100%;max-width:none;height:100%;max-height:none;color:var(--ink);background:0 0;border:0;margin:0;padding:0;position:fixed;inset:0;overflow:hidden}.site-menu::backdrop{background:#0007}.site-menu-panel{overscroll-behavior-y:contain;width:min(300px,100% - 48px);height:100%;padding:max(12px, env(safe-area-inset-top)) 12px max(16px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));background-color:var(--surface);border-inline-end:1px solid var(--line);overflow-y:auto}.site-menu[open] .site-menu-panel{animation:.22s cubic-bezier(.22,1,.36,1) site-menu-enter}.site-menu-header{justify-content:space-between;align-items:center;padding:2px 0 8px 12px;display:flex}@keyframes site-menu-enter{0%{transform:translate(-100%)}to{transform:translate(0)}}@media (min-width:960px){.has-site-nav{--sidebar-width:216px;grid-template-columns:var(--sidebar-width) minmax(0, 1fr);grid-template-rows:auto 1fr;display:grid}.has-site-nav .masthead{grid-column:1/-1}.site-sidebar{top:calc(71px + env(safe-area-inset-top));height:calc(100vh - 71px - env(safe-area-inset-top));height:calc(100dvh - 71px - env(safe-area-inset-top));overscroll-behavior-y:contain;padding:22px 12px max(16px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));border-inline-end:1px solid var(--line);background-color:var(--surface);align-self:flex-start;display:block;position:sticky;overflow-y:auto}.site-nav-toggle{display:none}}.progress-bar{background-color:var(--line);width:100%;height:2px;position:absolute;bottom:-1px;left:0;overflow:hidden}.progress-bar:after{content:\"\";background-color:var(--ink);width:27%;height:2px;animation:1.2s ease-in-out infinite loading;display:block}@keyframes loading{0%{transform:translate(-100%)}to{transform:translate(370%)}}.is-reader .masthead{position:fixed;inset-inline:0}.is-reader .header-brand{min-width:0}.is-reader .header-brand .brand{flex:none;display:inline-flex}.is-reader .brand-symbol{display:grid}.reader-header-title{--tw-font-weight:650;text-overflow:ellipsis;white-space:nowrap;min-width:0;margin-inline-start:8px;font-size:16px;font-weight:650;overflow:hidden}@media (min-width:651px) and (max-width:959px){.is-reader .header-inner:not(.header-compact-search){grid-template-columns:minmax(0,1fr) minmax(144px,30%) auto;gap:12px}}@media (min-width:960px){.header-inner>button.search-form{min-height:calc(var(--spacing) * 12);font-size:15px}.reader-header{grid-template-columns:minmax(0,1fr) clamp(160px,100% - 800px,440px) minmax(0,1fr);gap:16px;width:100%;margin-inline:0;padding-inline:0}.reader-header .header-brand{padding-inline-start:max(12px, env(safe-area-inset-left))}.reader-header .header-actions{margin-inline-end:max(78px, calc(env(safe-area-inset-right) + 62px))}.reader-header-actions{border-inline-end:1px solid var(--line);padding-inline-end:12px}.reader-header-actions .reading-actions{flex-wrap:nowrap}.is-reader .site-sidebar{inset:var(--masthead-height,71px) auto 0 0;z-index:9;width:216px;height:auto;position:fixed}}.icon-button.reader-menu-toggle{top:max(12px, calc(env(safe-area-inset-top) + 12px));right:max(14px, env(safe-area-inset-right));z-index:12;border:1px solid var(--line);background-color:var(--surface);touch-action:manipulation;position:fixed;box-shadow:0 4px 18px #0002}@media (max-width:650px){.header-inner{grid-template-columns:1fr auto;gap:5px;padding-block:8px}.header-inner>.search-form{grid-area:2/1/3/3}}@media (max-width:420px){.header-with-back .header-brand{gap:2px}.header-with-back .header-actions{--header-tools-gap:4px;gap:4px}.header-with-back .brand{border-radius:9px;flex:none;justify-content:center;width:44px;height:44px}.header-with-back .brand strong{display:none}.header-with-back .brand-symbol{display:grid}.eh-app:not(.is-reader) .header-compact-search :is(.header-brand,.header-tools)>:is(.icon-button,.brand){width:clamp(32px,11.875vw,44px)}}@media (max-width:480px){.is-reader .header-inner.header-compact-search{grid-template-columns:minmax(0,1fr)}.is-reader .header-actions{display:none}.reader-header-title{margin-inline-start:4px;font-size:14px}}@media (min-width:421px) and (max-width:480px){.header-compact-search .brand strong{display:none}}@media (max-width:360px){.brand-symbol{display:none}}.tag-color-trigger{border:1px solid var(--line);touch-action:manipulation;border-radius:var(--radius-lg);background-color:var(--paper);text-align:left;min-width:164px;min-height:38px;color:var(--ink);align-items:center;gap:8px;padding:6px 10px;display:inline-flex}.tag-color-trigger>span:nth-child(2){--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );flex:1}.tag-color-dialog{border:1px solid var(--line);overscroll-behavior:contain;border-radius:var(--radius-2xl);background-color:var(--surface);width:min(440px,100vw - 32px);max-width:none;max-height:calc(100dvh - 32px);color:var(--ink);margin:auto;padding:0;position:fixed;inset:0;box-shadow:0 20px 60px #0004}.tag-color-dialog::backdrop{background:#0007}.tag-color-panel{grid-template-rows:auto minmax(0,1fr) auto;max-height:min(620px,100dvh - 32px);display:grid}.tag-color-header,.tag-color-footer{justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;display:flex}.tag-color-header{border-bottom:1px solid var(--line)}.tag-color-header h3{--tw-font-weight:650;font-size:17px;font-weight:650}.tag-color-content{overscroll-behavior:contain;padding:16px;overflow-y:auto}.tag-color-presets{border:0;min-width:0;margin:0 0 16px;padding:0}.tag-color-presets legend{color:var(--muted);margin-bottom:8px;padding:0;font-size:13px}.tag-color-swatches{grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;display:grid}.tag-color-swatch{touch-action:manipulation;min-height:44px;display:block;position:relative}.tag-color-swatch input{z-index:1;cursor:pointer;opacity:0;width:100%;height:100%;margin:0;position:absolute;inset:0}.tag-color-chip{border-radius:var(--radius-lg);place-items:center;min-height:44px;transition:filter .12s;display:grid;box-shadow:inset 0 0 0 1px #0002}.tag-color-swatch:active .tag-color-chip{filter:brightness(.86)}.tag-color-swatch input:focus-visible+.tag-color-chip{outline:2px solid var(--ink);outline-offset:2px}.tag-color-check{color:#fff;opacity:0;background:#161616;border:1px solid #fff;border-radius:50%;place-items:center;width:22px;height:22px;transition:opacity .12s;display:grid}.tag-color-swatch input:checked+.tag-color-chip .tag-color-check{opacity:1}.tag-color-custom{align-items:flex-end;gap:8px;margin-top:18px;display:flex}.tag-color-hex{min-width:0;color:var(--muted);flex:1;gap:4px;font-size:12px;display:grid}.tag-color-hex input{border:1px solid var(--line);border-radius:var(--radius-lg);background-color:var(--paper);min-width:0;min-height:38px;color:var(--ink);--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );padding:6px 10px;font-size:16px}.tag-color-hex input[aria-invalid=true]{border-color:#c00}.tag-color-native{border:1px solid var(--line);touch-action:manipulation;background-color:var(--paper);border-radius:10px;grid-template-columns:48px minmax(0,1fr) auto;align-items:center;gap:12px;min-height:64px;padding:8px 12px 8px 8px;display:grid;position:relative}.tag-color-native:hover{border-color:var(--muted)}.tag-color-preview{border:1px solid var(--line);border-radius:var(--radius-md);background-color:var(--panel);width:48px;height:46px}.tag-color-native input{cursor:pointer;opacity:0;width:100%;height:100%;position:absolute;inset:0}.tag-color-native:has(input:focus-visible){outline:2px solid var(--ink);outline-offset:3px}.tag-color-error{color:#c00;margin-top:8px;font-size:12px}.tag-color-footer{border-top:1px solid var(--line);justify-content:flex-end}@media (prefers-reduced-motion:no-preference){.tag-color-dialog[open]{animation:.18s cubic-bezier(.22,1,.36,1) color-panel-enter}}@keyframes color-panel-enter{0%{opacity:0;transform:translateY(16px)}}@media (max-width:650px){.tag-color-header,.tag-color-content,.tag-color-footer{padding-inline:max(14px, env(safe-area-inset-left)) max(14px, env(safe-area-inset-right))}.tag-color-dialog{border-inline:0;border-bottom:0;border-radius:16px 16px 0 0;width:100%;max-height:none;margin:auto 0 0}.tag-color-panel{max-height:min(640px,88dvh)}.tag-color-footer{padding-bottom:max(12px, env(safe-area-inset-bottom))}.tag-color-custom .pill,.tag-color-footer .pill{min-height:44px}}@media (max-width:420px){.tag-color-swatches{grid-template-columns:repeat(4,minmax(0,1fr))}}.tags-heading h1{letter-spacing:-.04em;font-size:clamp(30px,4vw,48px);line-height:1.15}.tags-tools,.tags-bulk{margin-block:16px}.tags-filter{border:1px solid var(--line);border-radius:var(--radius-lg);background-color:var(--surface);min-height:42px;color:var(--muted);align-items:center;gap:8px;padding-inline:12px;display:flex}.tags-filter input{width:min(210px,58vw);color:var(--ink);background:0 0;font-size:16px}.tags-editor{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);gap:12px;margin-block:16px;padding:16px;display:grid}.tags-editor h2{--tw-font-weight:650;font-size:18px;font-weight:650}.tags-fields{flex-wrap:wrap;align-items:flex-end;gap:12px;min-width:0;display:flex}.tags-field{max-width:100%;color:var(--muted);gap:4px;font-size:13px;display:grid}.tags-field input,.tags-select{border:1px solid var(--line);border-radius:var(--radius-lg);background-color:var(--paper);max-width:100%;min-height:38px;color:var(--ink);padding:6px 10px;font-size:16px}.tags-field input[type=number]{width:86px}.tags-check{cursor:pointer;align-items:center;gap:6px;min-height:38px;display:inline-flex}.tags-row-header>.tags-check{justify-content:center}.tags-check input{width:16px;height:16px;accent-color:var(--ink)}.tags-list{border-top:1px solid var(--line);margin:0;padding:0;list-style-type:none}.tags-row-header{grid-template-columns:38px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:59px;padding-block:6px;display:grid}.tag-color{border:1px solid var(--line);border-radius:50%;flex:none;width:10px;height:10px}.tag-state,.tag-weight{color:var(--muted);font-size:12px}.tag-state{border-radius:var(--radius-sm);background-color:var(--panel);padding:1px 5px}.tags-row-header>.pill{grid-column:3}.tags-row-header>.pill[aria-expanded=true]{background-color:var(--panel)}.tags-row-editor{grid-template-rows:1fr;display:grid}.tags-row-editor>div{min-width:0;min-height:0}.tags-row-editor .tags-editor{margin:0 0 8px;padding:12px}.tags-row-editor .notice{margin:0}.tag-edit-status{color:var(--muted);margin:0 0 8px;font-size:13px}@media (prefers-reduced-motion:no-preference){.tag-expand-enter-active,.tag-expand-leave-active{transition:grid-template-rows .18s cubic-bezier(.22,1,.36,1),opacity .12s;overflow:clip}.tag-expand-enter-from,.tag-expand-leave-to{opacity:0;grid-template-rows:0fr}}@media (pointer:coarse){.tags-row-header>.pill,.tags-row-editor .pill,.tags-row-editor .tags-check,.tags-row-editor .tags-field input,.tags-row-editor .tag-color-trigger{min-height:44px}.tags-row-header>.pill{min-width:44px}}.main{padding-top:clamp(30px,4.3vw,58px);padding-bottom:max(40px, env(safe-area-inset-bottom))}.reader-main{min-height:100%;padding-top:max(12px, env(safe-area-inset-top));padding-bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 16px)}.is-reader{--reader-progress-bottom:max(12px, calc(env(safe-area-inset-bottom) + 6px));--reader-progress-height:58px}@media (max-width:650px){.shell{padding-inline:max(14px, env(safe-area-inset-left)) max(14px, env(safe-area-inset-right))}}.eh-app:has(.sync-settings){scroll-padding-top:calc(var(--masthead-height,71px) + 10px);scroll-padding-bottom:calc(118px + env(safe-area-inset-bottom))}.main:has(.sync-settings){padding-bottom:16px}.sync-settings{--sync-padding:clamp(16px, 3vw, 28px);--sync-accent:#17634f;--sync-tint:#e0f1ea;max-width:900px;margin-inline:auto}[data-theme=dark] .sync-settings{--sync-accent:#95dbc5;--sync-tint:#1e3931}.sync-heading{padding-bottom:24px}.sync-heading h1{letter-spacing:-.045em;font-size:clamp(26px,4vw,36px);font-weight:700;line-height:1.2}.sync-heading h1:focus{outline:none}.sync-layout{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);grid-template-columns:minmax(0,1.35fr) minmax(248px,1fr);display:grid}.sync-layout h2{font-size:16px;font-weight:680}.sync-state,.sync-save,.sync-unavailable{padding:18px var(--sync-padding);grid-column:1/-1}.sync-state{border-bottom:1px solid var(--line);align-items:center;gap:13px;display:flex}.sync-state-icon{background:var(--panel);height:44px;color:var(--muted);border-radius:13px;flex:0 0 44px;place-items:center;display:grid}.sync-state-enabled .sync-state-icon{background:var(--sync-tint);color:var(--sync-accent)}.sync-state p,.sync-field p,.sync-save p,.sync-unavailable{color:var(--muted);font-size:13px;line-height:1.55}.sync-active-server{overflow-wrap:anywhere}.sync-main,.sync-scope{min-width:0;padding:var(--sync-padding)}.sync-main{align-content:start;gap:18px;display:grid}.sync-scope{border-inline-start:1px solid var(--line)}.sync-field{gap:7px;min-width:0;display:grid}.sync-field label{font-weight:650}.sync-field input{border:1px solid var(--line);background:var(--paper);width:100%;min-width:0;min-height:44px;color:var(--ink);border-radius:8px;padding:8px 12px;font-size:16px}.sync-field input::placeholder{color:var(--muted)}.sync-save{padding-bottom:calc(18px + env(safe-area-inset-bottom));background:var(--surface);border-top:1px solid var(--line);border-radius:0 0 var(--radius) var(--radius);justify-content:space-between;align-items:center;gap:16px;display:flex;position:sticky;bottom:0}.sync-save .sync-changed{color:var(--ink);font-weight:600}.sync-save .action-button{min-width:144px}.sync-feedback{overflow-wrap:anywhere;border-radius:8px;padding:9px 12px}.sync-feedback-success{background:var(--sync-tint);color:var(--sync-accent)}.sync-feedback-error{background:var(--danger-subtle-bg);color:var(--danger-subtle-text)}.sync-feature-list{border:0;min-width:0;margin:0;padding:0}.sync-switch-row{align-items:center;gap:10px;min-height:44px;display:flex}.sync-switch-master{border-bottom:1px solid var(--line);margin-block:6px;font-weight:650}.sync-switch{appearance:none;border:1px solid var(--line);background:var(--panel);cursor:pointer;border-radius:99px;flex:none;width:42px;height:24px;margin-inline-start:auto;padding:3px}.sync-switch:before{background:var(--muted);content:\"\";border-radius:50%;width:16px;height:16px;display:block}.sync-switch:checked{background:var(--sync-accent);border-color:var(--sync-accent)}.sync-switch:checked:before{background:var(--surface);transform:translate(18px)}.sync-feature-list:disabled{opacity:.55}.sync-switch:disabled{cursor:default}.sync-switch-row svg{color:var(--muted)}@media (max-width:1240px){.sync-save{justify-content:center;padding-inline:48px}}@media (max-width:640px){.sync-layout{grid-template-columns:minmax(0,1fr)}.sync-scope{border-inline-start:0;border-top:1px solid var(--line)}.sync-save{padding-top:12px;padding-inline:var(--sync-padding);text-align:center;flex-direction:column;gap:8px}.sync-save .action-button{width:min(240px,100% - 88px)}}.catalog-title h1{letter-spacing:-.065em;font-size:clamp(40px,5vw,66px);font-weight:750;line-height:1.09}.catalog-controls{flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-inline-start:auto;display:flex}.query{overflow-wrap:anywhere;color:var(--muted);margin-top:7px}.catalog-result-summary{margin-top:calc(var(--spacing) * 2);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));overflow-wrap:anywhere;color:var(--muted)}.count,.muted{color:var(--muted)}.count{white-space:nowrap;font-size:13px}.view-switch{border:1px solid var(--line);border-radius:11px;padding:3px}.view-switch .icon-button{width:35px;height:33px;color:var(--muted);border-radius:7px}.view-switch [aria-pressed=true]{background-color:var(--panel);color:var(--ink)}.filter-switch{flex-shrink:0}.filter-switch-track{--thumb-size:12px;--thumb-inset:2px;background-color:var(--panel);border:1px solid var(--line);border-radius:2147483647px;width:32px;height:18px;position:relative}.filter-switch-track:before{content:\"\";background-color:var(--muted);width:var(--thumb-size);height:var(--thumb-size);border-radius:2147483647px;margin-block:auto;transition:inset-inline-start .12s;position:absolute;inset-block:0;inset-inline-start:var(--thumb-inset)}.filter-switch[aria-checked=true] .filter-switch-track{background-color:var(--ink);border-color:var(--ink)}.filter-switch[aria-checked=true] .filter-switch-track:before{background-color:var(--surface);inset-inline-start:calc(100% - var(--thumb-size) - var(--thumb-inset))}@media (pointer:coarse){.view-switch .icon-button{width:44px;height:44px}}.filters{scrollbar-width:thin;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;gap:7px;margin-block:24px 22px;padding:4px 3px 8px;overflow-x:auto}.eh-app:has(.gallery-rows){overflow-anchor:none}.gallery-rows,.gallery-row{transition-property:none}.gallery-rows{--gallery-fixed-columns:0;position:relative}.catalog-grid{--gallery-min-column-width:192px;--gallery-gap:18px;margin-top:18px}.gallery-row{grid-template-columns:repeat(var(--gallery-columns), minmax(0, 1fr));column-gap:var(--gallery-gap);inset-inline:0;display:grid;position:absolute;top:0}.catalog-empty,.library-notice{margin-top:18px}.library-notice{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;display:flex}.gallery-card{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);flex-direction:column;min-width:0;transition:border-color .18s;display:flex;position:relative}.card-link{border-radius:inherit;flex-direction:column;flex:1;display:flex;overflow:hidden}.gallery-card:hover{border-color:var(--muted)}.gallery-card.is-selected{border-color:var(--selection);box-shadow:0 0 0 1px var(--selection)}.card-selector{z-index:1;cursor:pointer;border-radius:inherit;padding:9px;position:absolute;inset:0}.card-selector input{cursor:pointer;appearance:none;background:#17171947;border:2px solid #fff;border-radius:50%;width:24px;height:24px;margin:0;display:block;box-shadow:0 1px 5px #0004}.card-selector input:checked{background:var(--selection)}.card-selector input:checked:after{content:\"\";border:solid #fff;border-width:0 2px 2px 0;width:6px;height:11px;margin:3px auto 0;display:block;transform:rotate(45deg)}.card-quick-action{gap:var(--spacing);pointer-events:none;display:grid;position:absolute;inset-block-start:5px;inset-inline-end:5px}.card-quick-action>button{border-radius:var(--radius-lg);color:#fff;touch-action:manipulation;-webkit-tap-highlight-color:transparent;background:#161616e8;place-items:center;width:44px;height:44px;display:grid;position:relative}.card-quick-action>button:focus-visible{outline-offset:-4px;outline:2px solid #fff}.card-quick-action>button:active{background-color:#333}.card-quick-action>button[aria-disabled=true]{cursor:wait}.card-quick-action>.card-more{pointer-events:auto;background-color:#101010cf;background-clip:padding-box;border:6px solid #0000;border-radius:2147483647px}.card-quick-action>.card-hover-action{opacity:0;transition:opacity .14s ease-out}.gallery-card:hover .card-hover-action,.gallery-card:focus-within .card-hover-action{pointer-events:auto;opacity:1;transition-duration:0s}.card-hover-action-label{background:inherit;pointer-events:none;--tw-font-weight:650;white-space:nowrap;opacity:0;border-radius:8px 0 0 8px;align-items:center;padding-inline:10px 0;font-size:13px;font-weight:650;transition:opacity .13s ease-out;display:flex;position:absolute;inset:0 100% 0 auto}.card-hover-action:hover,.card-hover-action:focus-visible{border-start-start-radius:0;border-end-start-radius:0}.card-hover-action:hover .card-hover-action-label,.card-hover-action:focus-visible .card-hover-action-label{pointer-events:auto;opacity:1}.list-view .gallery-card:has(>.card-quick-action) .card-meta{padding-inline-end:54px}.poster{aspect-ratio:4/5;background-color:var(--panel);place-items:center;display:grid;position:relative;overflow:hidden}.poster img{object-fit:cover;width:100%;height:100%;transition:transform .25s}@media (hover:hover){.card-link:hover .poster img{transform:scale(1.035)}}.page-count{color:#fff;--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );background:#101010d9;border-radius:5px;padding:3px 6px;font-size:11px;position:absolute;bottom:8px;right:8px}.card-device-source{height:calc(var(--spacing) * 7);width:calc(var(--spacing) * 7);color:#fff;background:#101010e8;border-radius:6px;place-items:center;display:grid;position:absolute;inset-block-start:5px;inset-inline-start:5px}.gallery-card:has(>.card-selector) .card-device-source{inset-inline:auto 5px}.card-meta{min-width:0;padding:11px 12px 13px}.card-tags{gap:var(--spacing);flex-wrap:wrap;margin-bottom:6px;display:flex}.card-tags>span{max-width:100%;padding-inline:var(--spacing);--tw-leading:20px;--tw-font-weight:var(--font-weight-semibold);font-size:11px;line-height:20px;font-weight:var(--font-weight-semibold);overflow-wrap:anywhere;border-radius:5px}.card-category{justify-content:space-between;align-items:center;gap:var(--spacing);height:16.5px;display:flex}.card-stars{color:#e79912;flex-shrink:0;display:flex;position:relative}[data-theme=dark] .card-stars{color:#ffc45b}.card-stars .star-empty{color:var(--line)}.card-stars .star-half{clip-path:inset(0 50% 0 0);position:absolute;top:0}.category,.posted{color:var(--muted);font-size:11px}.card-meta .card-title{-webkit-line-clamp:2;--tw-font-weight:650;overflow-wrap:anywhere;-webkit-box-orient:vertical;min-height:2.6em;margin:4px 0;font-size:14px;font-weight:650;line-height:1.3;display:-webkit-box;overflow:hidden}.card-language{background-color:var(--panel);--tw-leading:1;vertical-align:-2px;width:18px;height:14px;box-shadow:0 0 0 1px var(--line);border-radius:2px;justify-content:center;align-items:center;margin-inline-end:5px;font-size:11px;line-height:1;display:inline-flex;overflow:hidden}.card-language img{object-fit:cover;width:100%;height:100%}.posted{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );display:block}.list-view{--gallery-min-column-width:360px;--gallery-gap:10px}.list-view .card-link{flex-direction:row;align-items:center}.list-view .card-meta:has(.card-category){flex:1}.list-view .poster{flex-shrink:0;width:82px}.list-view .page-count{bottom:4px;right:4px}.detail{grid-template-columns:minmax(0,1fr);grid-template-areas:\"copy\"\"media\"\"tags\";align-items:flex-start;margin-bottom:36px;display:grid}.detail-with-cover{grid-template:\"media copy\"\"media tags\"1fr/minmax(135px,250px) minmax(0,1fr);column-gap:clamp(14px,4vw,48px)}.detail-copy{grid-area:copy}.detail-media{grid-area:media}.detail-cover{border-radius:var(--radius);border:1px solid var(--line);background-color:var(--panel);grid-area:cover;overflow:hidden}.detail-cover img{object-fit:contain;width:100%;height:auto;max-height:min(420px,46svh)}.detail h1{letter-spacing:-.04em;overflow-wrap:anywhere;margin-block:5px 8px;font-size:clamp(23px,3.3vw,45px);font-weight:690;line-height:1.12}.subtitle{overflow-wrap:anywhere;color:var(--muted)}.details-grid{border-block:1px solid var(--line);flex-wrap:wrap;gap:10px 24px;margin-top:16px;padding-block:12px;display:flex}.details-grid dt{color:var(--muted);font-size:11px}.details-grid dd{overflow-wrap:anywhere;margin-top:3px}.details-grid a{margin-block:calc(var(--spacing) * -2);touch-action:manipulation;max-width:100%;padding-block:calc(var(--spacing) * 2);vertical-align:top;text-underline-offset:2px;color:var(--link-text);text-decoration-line:underline;display:inline-block}.detail-tag-groups{grid-area:tags;gap:10px;margin-top:16px;display:grid}.detail-tag-group{grid-template-columns:5.25rem minmax(0,1fr);align-items:flex-start;gap:8px;display:grid}.detail-tag-group dt{--tw-font-weight:var(--font-weight-semibold);font-size:13px;font-weight:var(--font-weight-semibold);overflow-wrap:anywhere;color:var(--muted);padding-block:8px}.detail-tag-group dd{flex-wrap:wrap;gap:6px;display:flex}.detail-tag-group .pill{overflow-wrap:anywhere;white-space:normal;max-inline-size:100%}.detail-tag-group [aria-expanded=true]{border-color:var(--muted);background-color:var(--panel)}.tag-search-popover{color:var(--ink);z-index:11;border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);inline-size:max-content;max-inline-size:min(320px,100vw - 24px);margin:0;padding:10px;position:fixed;inset:0 auto auto 0;box-shadow:0 8px 24px #0003}.tag-search-popover p{--tw-font-weight:650;overflow-wrap:anywhere;margin:0 2px 8px;font-weight:650}.tag-search-add{--add-hover:#d4e6ff;color:var(--link-text);transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration));--tw-duration:.15s;--tw-ease:var(--ease-out);transition-duration:.15s;transition-timing-function:var(--ease-out);background-color:#e4efff;border-color:#7393bd}[data-theme=dark] .tag-search-add{--add-hover:#2b4d78;color:#c5dfff;background-color:#233e62;border-color:#567fb1}.tag-search-popover .tag-search-add:is(:hover,:active){border-color:var(--link-text);background-color:var(--add-hover)}.section-title{border-top:1px solid var(--line);padding-block:15px}.section-title h2{font-size:18px}.thumbnails{--gallery-min-column-width:95px;--gallery-gap:9px}.thumbnail{border:1px solid var(--line);border-radius:var(--radius-lg);background-color:var(--surface);text-align:center;transition:border-color .18s;display:block;overflow:hidden}.thumbnail:hover{border-color:var(--muted)}.pagination{border-top:1px solid var(--line);grid-template-columns:1fr 1fr;gap:8px;margin-top:22px;padding-top:14px;display:grid}.pagination a{justify-self:flex-start}.pagination .next{grid-column:2;justify-self:flex-end}.empty,.notice{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);color:var(--muted);padding:18px}.notice{margin-bottom:20px}.empty .pill{margin-top:8px}@media (max-width:650px){.catalog-title{row-gap:10px}.filters{margin-block:14px 10px}.catalog-grid{--gallery-fixed-columns:2;--gallery-gap:10px}.list-view{--gallery-fixed-columns:1}.thumbnails{--gallery-fixed-columns:4}.detail-with-cover{grid-template:\"cover copy\"\"actions actions\"\"tags tags\"/minmax(87px,29%) minmax(0,1fr)}.detail-with-cover .detail-media{display:contents}.detail-cover img{max-height:min(220px,38svh)}.detail-tag-group{grid-template-columns:minmax(0,1fr);gap:4px}.detail-tag-group dt{padding-block:0}.card-meta{padding-inline:9px}}.eh-app:has(.gallery-comments-drawer[open]){overflow-y:hidden}.gallery-comments-drawer{border-style:var(--tw-border-style);background-color:var(--surface);width:100%;max-width:none;height:100dvh;max-height:none;color:var(--ink);--drawer-offset:translateY(100%);border-width:0;margin:0;padding:0;position:fixed;inset:0 0 auto auto;overflow:hidden}.gallery-comments-drawer::backdrop{background:#0007}.gallery-comments-panel{height:100%;padding-inline:env(safe-area-inset-left) env(safe-area-inset-right)}.gallery-comments-header{z-index:1;background-color:var(--surface);min-height:62px;padding-inline:calc(var(--spacing) * 5);padding-bottom:calc(var(--spacing) * 2);padding-top:max(8px, env(safe-area-inset-top));position:sticky;top:0}.gallery-comments-panel .icon-button.back-to-top{position:absolute}.gallery-comment-link{color:var(--link-text);text-underline-offset:2px;text-decoration-line:underline}.gallery-comments-drawer-enter-active,.gallery-comments-drawer-leave-active{transition:transform .19s cubic-bezier(.25,1,.5,1)}.gallery-comments-drawer-enter-active::backdrop,.gallery-comments-drawer-leave-active::backdrop{transition:opacity .19s}.gallery-comments-drawer-enter-from,.gallery-comments-drawer-leave-to{transform:var(--drawer-offset)}.gallery-comments-drawer-enter-from::backdrop,.gallery-comments-drawer-leave-to::backdrop{opacity:0}@media (min-width:960px){.gallery-comments-drawer{border-left-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-left-width:1px;border-color:var(--line);--drawer-offset:translateX(100%);width:440px}}.book-cache-button[data-status=complete]:disabled:not(.card-hover-action){cursor:default;opacity:1}.book-cache-button[data-status=failed]{border-color:var(--danger-subtle-text)}.book-progress{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );flex-basis:100%;grid-column:1/-1;min-width:0;font-size:13px;container-type:inline-size}.book-progress-summary{min-height:calc(var(--spacing) * 11);cursor:pointer;justify-content:space-between;align-items:center;gap:calc(var(--spacing) * 2);border-radius:var(--radius-lg);padding-inline:calc(var(--spacing) * 2.5);padding-block:calc(var(--spacing) * 1.5);border:1px solid var(--line);list-style-type:none;display:flex}.book-progress-summary::-webkit-details-marker{display:none}.book-progress-summary:is(:hover,:active){background-color:var(--panel)}.book-progress-brief{align-items:center;column-gap:calc(var(--spacing) * 2);row-gap:var(--spacing);flex-wrap:wrap;display:flex}.book-progress-brief .book-progress-heading{gap:var(--spacing)}.book-cache-details:not([open]) .book-progress-title{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.book-cache-details[open] .book-progress-brief{display:none}.book-cache-details[open] .book-progress-title{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium);display:block}.book-cache-details[open] .book-progress-summary{margin-bottom:calc(var(--spacing) * 2)}.book-progress-warning{color:var(--danger-subtle-text)}.book-progress-chevron{color:var(--muted);transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration));flex-shrink:0}.book-cache-details[open] .book-progress-chevron{rotate:180deg}.book-progress progress{margin-block:calc(var(--spacing) * 2);height:var(--spacing);background-color:var(--line);appearance:none;width:100%;color:var(--ink);border:0;border-radius:2147483647px;display:block;overflow:hidden}.book-progress progress::-webkit-progress-bar{background:var(--line)}.book-progress progress::-webkit-progress-value{background:var(--ink);border-radius:inherit}.book-progress progress::-moz-progress-bar{background:var(--ink)}.book-progress-counts{column-gap:calc(var(--spacing) * 3);row-gap:var(--spacing);grid-template-columns:repeat(2,minmax(0,1fr));display:grid}.book-progress-counts>div{align-items:baseline;column-gap:calc(var(--spacing) * 2);flex-wrap:wrap;min-width:0;display:flex}.book-progress-counts dt{color:var(--muted)}.book-progress-counts dd{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium);overflow-wrap:anywhere}@container not (width>=235px){.book-progress-counts{grid-template-columns:repeat(1,minmax(0,1fr))}}@container (width>=490px){.book-progress-counts{column-gap:calc(var(--spacing) * 5);grid-template-columns:repeat(4,minmax(0,1fr))}}.detail-actions .book-progress,.card-action-sheet .book-progress{margin-top:var(--spacing)}.book-row h2{margin-bottom:calc(var(--spacing) * 2)}.book-row{align-items:center;gap:calc(var(--spacing) * 5);border-top-style:var(--tw-border-style);border-top-width:1px;border-color:var(--line);padding-block:calc(var(--spacing) * 5);grid-template-columns:80px minmax(0,1fr) auto;display:grid}.book-row-cover{aspect-ratio:4/5;border-radius:var(--radius-lg);background-color:var(--panel);color:var(--muted);place-items:center;display:grid;overflow:hidden}.book-row-cover img{object-fit:cover;width:100%;height:100%}.book-row-actions{justify-content:flex-end;align-items:center;gap:calc(var(--spacing) * 2);flex-wrap:wrap;display:flex}@media (max-width:800px){.book-row{align-items:flex-start;gap:calc(var(--spacing) * 3);grid-template-columns:minmax(56px,17%) minmax(0,1fr)}.book-row-actions{grid-column:1/-1}}.book-progress-heading{align-items:center;column-gap:calc(var(--spacing) * 1.5);flex-wrap:wrap;display:flex}.book-check-table{margin-top:calc(var(--spacing) * 2);table-layout:fixed;border-collapse:collapse;text-align:right;width:100%}.book-check-table th,.book-check-table td{padding-block:calc(var(--spacing) * .5);--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal);overflow-wrap:anywhere}.book-check-table th{color:var(--muted)}.book-check-table th:first-child{text-align:left}.book-check-table thead{border-bottom-style:var(--tw-border-style);border-bottom-width:1px;border-color:var(--line)}.book-row:has(.book-check-table) .book-row-actions{flex-direction:column;align-items:center;max-width:155px}@media (max-width:800px){.book-row:has(.book-check-table) .book-row-actions{flex-direction:row;align-items:center;max-width:none}}@container (width>=580px){.book-check-table{max-width:460px}}.main:has(.thumbnails){padding-bottom:max(76px, calc(env(safe-area-inset-bottom) + 68px))}.thumbnail-toolbar,.thumbnail-actions{align-items:center;gap:calc(var(--spacing) * 2);flex-wrap:wrap;font-size:12px;display:flex}.thumbnail-toolbar{margin-bottom:calc(var(--spacing) * 3)}.thumbnail-toolbar:has(.thumbnail-sources) .thumbnail-actions{margin-inline-start:auto}.thumbnail-actions .pill{min-height:calc(var(--spacing) * 11);padding-inline:calc(var(--spacing) * 3);--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.thumbnail-retry{color:var(--danger-subtle-text)}.thumbnail-sources button{min-height:calc(var(--spacing) * 11);align-items:center;gap:var(--spacing);padding-inline:calc(var(--spacing) * 2.5);color:var(--muted);border-radius:7px;display:flex}.thumbnail-sources button[aria-pressed=true]{color:var(--ink)}.thumbnail-sources[inert]{opacity:.55}.thumbnail{position:relative;container-type:inline-size}.thumbnail-link{display:block}.thumbnail-caption{height:calc(var(--spacing) * 11);justify-content:space-between;align-items:center;gap:var(--spacing);width:100%;padding-inline:calc(var(--spacing) * 1.5);white-space:nowrap;--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );font-size:12px;display:flex;position:relative}button.thumbnail-caption{background-color:var(--paper)}button.thumbnail-caption:is(:hover,:active){background-color:var(--panel)}.thumbnail :focus-visible{outline-offset:-2px}.thumbnail-number{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.thumbnail-number:only-child{margin-inline:auto}.thumbnail-status{align-items:center;gap:calc(var(--spacing) * .5);color:var(--muted);display:flex}.thumbnail[data-cache=complete] .thumbnail-status{color:var(--success-text)}.thumbnail[data-cache=failed] button.thumbnail-caption{background:var(--danger-subtle-bg)}.thumbnail[data-cache=failed] button.thumbnail-caption:is(:hover,:active){background:var(--danger-subtle-hover)}.thumbnail[data-cache=failed] .thumbnail-status{color:var(--danger-subtle-text)}.thumbnail:is([data-cache=saving],[data-cache=partial]) .thumbnail-status{color:var(--link-text)}.thumbnail-progress{height:calc(var(--spacing) * .5);background-color:var(--line);inset-inline:0;position:absolute;bottom:0}.thumbnail-progress>span{background:var(--link-text);height:100%;display:block}.thumbnail-select{padding:var(--spacing);align-items:flex-start;display:flex;position:absolute;inset:0}.thumbnail-select>span{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5);border-radius:var(--radius-md);background-color:var(--surface);border:1px solid var(--muted);place-items:center;display:grid}.thumbnail.is-selected{border-color:var(--ink);box-shadow:0 0 0 1px var(--ink)}.thumbnail.is-selected .thumbnail-select>span{border-color:var(--ink);background-color:var(--ink);color:var(--surface)}@container not (width>=110px){.thumbnail-caption{flex-direction:column;justify-content:center;gap:0;padding-inline:0}}@container not (width>=66px){.thumbnail[data-cache=failed] .thumbnail-status svg{display:none}}@media (max-width:520px){.thumbnail-actions .pill,.thumbnail-sources button{gap:var(--spacing);padding-inline:calc(var(--spacing) * 2);font-size:12px}.thumbnail-toolbar:has(.thumbnail-retry) .thumbnail-actions .pill:not(.thumbnail-retry) svg{display:none}}@media (max-width:365px){.thumbnail-toolbar:has(.thumbnail-retry) .thumbnail-sources svg{display:none}}@media (prefers-reduced-motion:reduce){.thumbnail-status .animate-spin{animation:none}}.icon-button.back-to-top{right:max(16px, calc(env(safe-area-inset-right) + 8px));bottom:max(16px, calc(env(safe-area-inset-bottom) + 8px));z-index:12;border:1px solid var(--line);background-color:var(--surface);width:48px;height:48px;color:var(--ink);touch-action:manipulation;border-radius:50%;position:fixed;box-shadow:0 4px 18px #0002}.icon-button.back-to-top:active{background-color:var(--panel)}.back-to-top-enter-active,.back-to-top-leave-active{transition:opacity .15s,transform .18s cubic-bezier(.22,1,.36,1)}.back-to-top-enter-from,.back-to-top-leave-to{opacity:0;transform:translateY(6px)}.back-to-top-leave-active{pointer-events:none}.loading-note{right:max(16px, calc(env(safe-area-inset-right) + 8px));bottom:max(16px, calc(env(safe-area-inset-bottom) + 8px));z-index:12;background-color:var(--ink);color:var(--surface);border-radius:9px;align-items:center;gap:8px;padding:8px 14px;font-size:12px;display:flex;position:fixed}.eh-app:has(+.back-to-top) .loading-note{bottom:calc(max(16px, calc(env(safe-area-inset-bottom) + 8px)) + 56px)}.back-to-top.is-reader,.is-reader .loading-note{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 8px)}.is-reader:has(+.back-to-top) .loading-note{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 64px)}.card-action-sheet{overscroll-behavior:contain;border:1px solid var(--line);background-color:var(--surface);width:min(100%,480px);max-width:none;max-height:80dvh;color:var(--ink);border-bottom:0;border-radius:18px 18px 0 0;margin:0 auto;padding:0;position:fixed;inset:auto 0 0;overflow-y:auto}.card-action-sheet::backdrop{background:#0007}.card-action-sheet-panel{padding:8px max(14px, env(safe-area-inset-right)) max(14px, env(safe-area-inset-bottom)) max(14px, env(safe-area-inset-left));grid-template-columns:minmax(0,1fr);gap:8px;display:grid}.card-action-sheet-header{justify-content:space-between;align-items:center;gap:8px;display:flex}.card-action-sheet-header h2{--tw-font-weight:650;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:650;overflow:hidden}.card-action-sheet-button{background-color:var(--panel);--tw-font-weight:var(--font-weight-semibold);min-height:50px;font-weight:var(--font-weight-semibold);touch-action:manipulation;border-radius:10px;align-items:center;gap:12px;padding-inline:14px;display:flex}.card-action-sheet-button:active:not(:disabled){background-color:var(--line)}.card-action-sheet-enter-active,.card-action-sheet-leave-active{transition:transform .19s cubic-bezier(.25,1,.5,1)}.card-action-sheet-enter-active::backdrop,.card-action-sheet-leave-active::backdrop{transition:opacity .19s cubic-bezier(.25,1,.5,1)}.card-action-sheet-enter-from,.card-action-sheet-leave-to{transform:translateY(100%)}.card-action-sheet-enter-from::backdrop,.card-action-sheet-leave-to::backdrop{opacity:0}.card-action-sheet-leave-active{pointer-events:none}.icon-flight{z-index:20;border:1px solid var(--line);background-color:var(--ink);width:34px;height:34px;color:var(--surface);pointer-events:none;opacity:0;border-radius:9px;place-items:center;display:grid;position:fixed;inset:0 auto auto 0;box-shadow:0 4px 14px #0003}.message-toast{z-index:13;inset-inline:max(14px, env(safe-area-inset-left)) max(14px, env(safe-area-inset-right));bottom:max(14px, calc(env(safe-area-inset-bottom) + 6px));background-color:var(--ink);width:min(420px,100% - 32px);min-height:52px;color:var(--surface);border-radius:11px;justify-content:space-between;align-items:center;gap:12px;margin-inline:auto;padding:4px 12px;display:flex;position:fixed;box-shadow:0 4px 18px #0003}.eh-app:has(+.back-to-top) .message-toast{bottom:calc(max(16px, calc(env(safe-area-inset-bottom) + 8px)) + 56px)}.eh-app.is-reader .message-toast{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 8px)}.eh-app.is-reader:has(+.back-to-top) .message-toast{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 64px)}.message-toast p,.message-toast a{align-items:center;gap:8px;display:flex}.message-toast a{--tw-font-weight:650;white-space:nowrap;min-height:44px;padding-inline:4px;font-weight:650}.message-toast a:focus-visible{outline-color:var(--surface)}.message-toast-enter-active,.message-toast-leave-active{transition:opacity .16s ease-out,transform .16s cubic-bezier(.25,1,.5,1)}.message-toast-enter-from,.message-toast-leave-to{opacity:0;transform:translateY(8px)}.message-toast-leave-active{pointer-events:none}.scroll-edge-reveal{pointer-events:none;overflow:clip}.scroll-edge-chip{align-items:center;gap:calc(var(--spacing) * 2);border-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-width:1px;border-color:var(--line);background-color:var(--surface);min-height:34px;padding-inline:calc(var(--spacing) * 3);font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));white-space:nowrap;color:var(--ink);top:50%;left:var(--scroll-edge-center,50%);transform:translate(-50%, -50%) scale(var(--scroll-edge-scale,1));border-radius:2147483647px;display:flex;position:absolute}.infinite-scroll-overlay{pointer-events:none;position:absolute;inset:0}.eh-app>.infinite-scroll-overlay{position:fixed}.infinite-scroll-refresh{z-index:10;inset-inline:0;top:max(var(--masthead-height,0px), env(safe-area-inset-top));position:absolute}.infinite-scroll-end{inset-inline:0;position:absolute;bottom:0}.infinite-scroll-end.reader-end-reveal{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 4px)}.infinite-sentinel-inner{min-height:38px;color:var(--muted);opacity:.92;justify-content:center;align-items:center;gap:10px;transition:transform .36s cubic-bezier(.32,.72,0,1),opacity .22s;display:flex;transform:translateY(0)}.infinite-sentinel-inner.is-loading{transform:translateY(-3px)}.infinite-error{color:var(--muted);align-items:center;gap:10px;font-size:12px;display:inline-flex}.native-frame-notice{z-index:20;align-items:center;gap:calc(var(--spacing) * 2);max-width:calc(100% - 24px);padding-block:calc(var(--spacing) * 2);padding-right:calc(var(--spacing) * 3);padding-left:calc(var(--spacing) * 2);inset:max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) auto auto;color:#fff;background:#161616;border-radius:9px;margin:0;font-size:13px;display:flex;position:fixed}.native-frame-notice a{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold);text-underline-offset:2px;text-decoration-line:underline}.notice-dismiss{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9);border-radius:var(--radius-md);font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height));flex-shrink:0;place-items:center;display:grid}@media (hover:hover){.notice-dismiss:hover{background-color:currentColor}@supports (color:color-mix(in lab, red, red)){.notice-dismiss:hover{background-color:color-mix(in oklab, currentcolor 15%, transparent)}}}.notice-dismiss:active{background-color:currentColor}@supports (color:color-mix(in lab, red, red)){.notice-dismiss:active{background-color:color-mix(in oklab, currentcolor 20%, transparent)}}.native-frame-notice a:focus-visible,.notice-dismiss:focus-visible{outline-color:currentColor}.gallery-selection-bar{--bar-gap:max(12px, env(safe-area-inset-left), env(safe-area-inset-right));z-index:11;inset-inline:var(--sidebar-width,0px) 0;bottom:var(--selection-bottom);width:min(410px, calc(100% - 2 * var(--bar-gap)));color:#fff;background:#212123;border:1px solid #ffffff24;border-radius:17px;align-items:center;margin-inline:auto;padding:8px 5px 8px 16px;display:flex;position:fixed;box-shadow:0 2px 5px #0002,0 10px 28px #0003}.gallery-selection-bar button{transition:background-color .14s ease-out,border-color .14s ease-out,color .14s ease-out,opacity .14s ease-out}.gallery-selection-bar :focus-visible{outline-offset:-3px;outline-color:#fff}.selection-summary{white-space:nowrap;flex:1;align-items:center;gap:11px;min-width:0;font-size:14px;font-weight:500;display:flex;container:selection/inline-size}.selection-count{font-variant-numeric:tabular-nums;font-size:17px}.selection-covers{color:#c8c8cc;flex-shrink:0;place-items:center;width:36px;height:36px;display:grid}.selection-covers>img{object-fit:cover;background:#555;border:1px solid #ffffffb3;border-radius:4px;grid-area:1/1;width:26px;height:34px;box-shadow:0 1px 4px #0004}.selection-covers img:first-child:not(:only-child){transform:translate(-5px)rotate(-12deg)}.selection-covers img+img{transform:translate(5px)rotate(7deg)}.selection-all{border-radius:9px;min-width:72px;height:44px;margin-inline-end:6px;font-weight:500}.gallery-selection-bar .selection-exit{color:#d4d4d8;margin-inline-start:4px}.gallery-selection-bar :is(.selection-all,.selection-exit):is(:hover,:active):not(:disabled){color:#fff;background:#ffffff17}.gallery-selection-bar .selection-apply{min-width:106px;font-size:14px}.gallery-selection-bar .selection-apply.action-button-primary{color:#18181a;background:#fff;border-color:#0000}.gallery-selection-bar .selection-apply.action-button-danger-subtle{--delete-bg:#502e31;--delete-text:#ffb6af;--delete-hover:#64373b}.gallery-selection-bar .selection-apply:focus-visible{outline-color:currentColor}.thumbnail-selection{flex-wrap:wrap}.thumbnail-input{align-items:center;gap:calc(var(--spacing) * 2);white-space:nowrap;min-width:0;flex:1;margin-inline-end:calc(var(--spacing) * 2);display:flex}.thumbnail-input input{height:calc(var(--spacing) * 11);min-width:0;padding-inline:calc(var(--spacing) * 2.5);--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );color:#fff;background:#ffffff0f;border:1px solid #ffffff30;border-radius:9px;flex:1;font-size:16px}.thumbnail-input input::placeholder{color:#bcbcc4}.thumbnail-input input[aria-invalid=true]{border-color:#ffb6af}.selection-error{margin-bottom:calc(var(--spacing) * 1.5);font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));--tw-leading:18px;color:#ffb6af;flex-basis:100%;line-height:18px}.gallery-selection-enter-active,.gallery-selection-leave-active{transition:opacity .14s,transform .18s cubic-bezier(.22,1,.36,1)}.gallery-selection-enter-from,.gallery-selection-leave-to{opacity:0;transform:translateY(8px)}.gallery-selection-leave-active{pointer-events:none}:host>div:has(>.eh-app>.gallery-selection-bar){--selection-bottom:max(18px, env(safe-area-inset-bottom) + 10px, var(--selection-keyboard,0px) + 8px);--selection-offset:calc(var(--selection-bottom) + 76px + var(--selection-extra,0px))}:host>div:has(>.eh-app>.thumbnail-selection .selection-error){--selection-extra:24px}.eh-app:has(>.gallery-selection-bar){--selection-clearance:var(--selection-offset);scroll-padding-bottom:var(--selection-clearance)}.eh-app:has(>.gallery-selection-bar) .main{padding-bottom:var(--selection-clearance)}.eh-app:has(>.gallery-selection-bar) :is(.message-toast,.loading-note,.infinite-scroll-end){bottom:var(--selection-clearance)}@media (max-width:560px){:host>div:has(>.eh-app>.gallery-selection-bar)>.back-to-top{bottom:var(--selection-offset)}.eh-app:has(>.gallery-selection-bar){--selection-clearance:calc(var(--selection-offset) + 56px)}}@media (max-width:419px){.gallery-selection-bar{padding-inline:12px 3px}.selection-summary{gap:8px;font-size:13px}.selection-count{font-size:16px}.selection-all{min-width:66px;margin-inline-end:3px}.gallery-selection-bar .selection-apply{gap:4px;min-width:90px;padding-inline:6px;font-size:13px}.gallery-selection-bar .selection-exit{margin-inline-start:1px}}@media (max-width:374px){.gallery-selection-bar .selection-apply{min-width:76px}.selection-apply svg{display:none}}@container selection not (width>=128px){.selection-covers{display:none}}.reader-controls{flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:4px 8px;padding-block:4px 8px;display:flex}.reader-controls-tools{margin-inline-end:auto}.reader-controls .reading-actions{flex:none}.reader-progress{inset-inline:max(14px, env(safe-area-inset-left)) max(14px, env(safe-area-inset-right));bottom:var(--reader-progress-bottom);z-index:11;width:min(460px, calc(100% - max(28px, env(safe-area-inset-left) + env(safe-area-inset-right))));gap:8px;margin-inline:auto;display:grid;position:fixed}.reader-progress-bar{min-height:var(--reader-progress-height);border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);align-items:center;gap:12px;padding-inline:14px;display:flex;box-shadow:0 4px 18px #0002}.reader-progress-error{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);color:var(--danger-subtle-text);justify-content:space-between;align-items:center;gap:8px;padding:8px;display:flex}.reader-previous-error{top:max(calc(env(safe-area-inset-top) + 12px), calc(var(--masthead-height,0px) + 8px));z-index:11;border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);width:fit-content;max-width:calc(100% - 32px);margin-inline:auto;padding:8px 12px;position:fixed;inset-inline:16px;box-shadow:0 4px 18px #0002}.reader-chapters{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);padding:4px 8px 8px;display:grid;box-shadow:0 4px 18px #0002}.reader-chapters-header{--tw-font-weight:650;justify-content:space-between;align-items:center;padding-inline-start:8px;font-size:14px;font-weight:650;display:flex}.reader-chapter-list{overscroll-behavior-y:contain;max-height:min(300px,40dvh);margin:0;padding:4px;list-style-type:none;position:relative;overflow-y:auto}.reader-chapter-list button{border-radius:var(--radius-lg);text-align:start;overflow-wrap:anywhere;align-items:baseline;gap:10px;width:100%;min-height:44px;padding:9px 8px;display:flex}.reader-chapter-list button:hover:not(:disabled),.reader-chapter-list [aria-current=true]{background-color:var(--panel)}.reader-chapter-list [aria-current=true]{--tw-font-weight:650;font-weight:650}.reader-chapter-number{min-width:2ch;color:var(--muted);--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );flex:none}.reader-progress-preview{left:clamp(39px, calc(8px + (100% - 16px) * var(--reader-progress-ratio)), calc(100% - 39px));transform:translate(-50%)}.reader-progress input{--reader-progress-value:calc(var(--reader-progress-ratio) * 100%);--reader-track:linear-gradient(to right, var(--ink) var(--reader-progress-value), var(--muted) 0);appearance:none;cursor:pointer;touch-action:none;background:0 0;flex:1;min-width:0;height:44px}.reader-progress input:disabled{cursor:default;opacity:.45}.reader-progress input::-webkit-slider-runnable-track{border-radius:var(--radius-sm);background:var(--reader-track);height:4px}.reader-progress input::-moz-range-track{border-radius:var(--radius-sm);background:var(--reader-track);height:4px}.reader-progress input::-webkit-slider-thumb{appearance:none;background-color:var(--ink);border-radius:50%;width:16px;height:16px;margin-top:-6px}.reader-progress input::-moz-range-thumb{background-color:var(--ink);border:0;border-radius:50%;width:16px;height:16px}.reading-actions{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.library-action{min-height:44px}.detail-actions{grid-area:actions;margin-top:12px}.detail-with-cover .detail-actions{grid-template-columns:minmax(0,1fr);display:grid}.detail-reading,.detail-tools{display:contents}.detail-actions .action-button{overflow-wrap:anywhere;white-space:normal;min-inline-size:min(112px,100%);max-inline-size:100%}.detail-actions .favorite-button{min-inline-size:0}.detail-actions svg{flex:none}@media (max-width:650px){.detail-actions{grid-template-columns:repeat(1,minmax(0,1fr));align-items:stretch;display:grid;container-type:inline-size}.detail-reading,.detail-tools{gap:calc(var(--spacing) * 2);display:flex}.detail-actions .action-button{padding-inline:calc(var(--spacing) * 1.5);flex:1;min-inline-size:0}.detail-reading .action-button{min-height:calc(var(--spacing) * 12);font-size:14px}.detail-reading .action-button-primary{flex-grow:1.6}.detail-reading .action-button:not(.action-button-primary) svg{display:none}.detail-tools{flex-wrap:wrap}.detail-tools .action-button{gap:var(--spacing);--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.detail-tools [role=status]{overflow-wrap:anywhere;min-width:0}@container not (width>=420px){.detail-tools:has(.favorite-button):has(.book-cache-button) .action-button{min-height:calc(var(--spacing) * 14);gap:var(--spacing);padding-inline:0;padding-block:calc(var(--spacing) * 1.5);flex-direction:column;font-size:12px}}@container not (width>=320px){.detail-reading .action-button{padding-inline:var(--spacing);font-size:13px}.detail-reading .action-button-primary:not(:only-child) svg{display:none}}}.reading-actions [aria-pressed=true]{background-color:var(--panel)}.reading-actions [aria-pressed=true] svg{fill:currentColor}.confirmation-dialog{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);width:min(420px,100% - 32px);max-height:calc(100% - 32px);color:var(--ink);overscroll-behavior:contain;margin:auto;padding:0;position:fixed;inset:0;box-shadow:0 12px 40px #0004}.confirmation-dialog::backdrop{background:#0008}.confirmation-content h2{--tw-font-weight:var(--font-weight-bold);font-size:18px;font-weight:var(--font-weight-bold)}.confirmation-content p{color:var(--muted);margin-top:8px}.card-quick-action>.action-button-danger-subtle:focus-visible{outline-color:var(--delete-text)}.reader-frames,.reader-buffer,.reader-frame{transition-property:none}.reader-frame,.reader-buffer{border-radius:var(--radius);background-color:var(--panel);place-items:center;min-height:180px;display:grid;overflow:hidden}.eh-app.is-reader{overflow-anchor:none}.reader-surface{--reader-image-max-height:max(360px, 69svh)}.reader-height-probe{pointer-events:none;visibility:hidden;width:0;height:0;max-height:var(--reader-image-max-height);position:absolute}.reader-frame-preview.thumbnail-image{position:absolute;inset:0}.reader-page-image{max-width:100%;max-height:var(--reader-image-max-height);object-fit:contain;-webkit-user-select:none;user-select:none;width:auto;height:auto}.reader-page-image[width][height]{width:min(100%, var(--reader-image-width), calc(var(--reader-image-max-height) * var(--reader-image-ratio)));aspect-ratio:auto var(--reader-image-ratio)}.reader-surface.fit-width .reader-page-image{width:100%;max-height:none}@media (max-width:959px){.reader-main.shell{padding-inline:env(safe-area-inset-left) env(safe-area-inset-right)}.reader-frame,.reader-buffer{border-radius:0}}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-divide-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@keyframes spin{to{transform:rotate(360deg)}}@keyframes loading-dash{0%{stroke-dasharray:1 200;stroke-dashoffset:0}50%{stroke-dasharray:90 150;stroke-dashoffset:-40px}to{stroke-dasharray:90 150;stroke-dashoffset:-120px}}";
	function mount(host, adapter, initialPage, url, storage, nativeLink, syncSettings) {
		let viewActive = (0, vendor.yn)(!0);
		let openingNative = (0, vendor.yn)(!1);
		let frameNotice = (0, vendor.yn)();
		let shadow = host.attachShadow({ mode: "open" });
		let style = document.createElement("style");
		style.textContent = style_default;
		let root = document.createElement("div");
		shadow.append(style, root);
		let app = (0, vendor.Dt)(BetterEhApp_default, {
			adapter,
			initialPage,
			initialUrl: url.href,
			nativeLink,
			viewActive,
			openingNative,
			frameNotice,
			storage,
			syncSettings
		});
		let pinia = (0, vendor.St)();
		app.use(pinia);
		app.use(createPageRouter(adapter, initialPage, url));
		app.onUnmount(() => (0, vendor.wt)(pinia));
		app.mount(root);
		return {
			setActive(active) {
				viewActive.value = active;
			},
			setFrameNotice(notice) {
				frameNotice.value = notice;
			},
			setOpeningNative(opening) {
				openingNative.value = opening;
			},
			unmount: () => app.unmount()
		};
	}
	var native_pull_default = "[data-theme]{--paper:#fafafa;--surface:#fff;--panel:#f0f0f0;--ink:#161616;--muted:#626262;--line:#e1e1e1;--link-text:#1859b6;--selection:#1676cc;--success-text:#087352;--danger-bg:#b42318;--danger-text:#fff;--danger-hover:#912018;--danger-subtle-bg:#fef3f2;--danger-subtle-text:#b42318;--danger-subtle-hover:#fee4e2;--radius:12px;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}[data-theme=dark]{--paper:#101010;--surface:#171717;--panel:#212121;--ink:#f4f4f4;--muted:#a6a6a6;--line:#303030;--link-text:#8cbaff;--success-text:#62d6ab;--danger-bg:#f97066;--danger-text:#280b08;--danger-hover:#fda29b;--danger-subtle-bg:#3b1518;--danger-subtle-text:#fda29b;--danger-subtle-hover:#511c20;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}:host{all:initial;z-index:2147483647;top:0;right:max(12px, env(safe-area-inset-right));pointer-events:none;display:block;position:fixed}button{top:calc(35px + env(safe-area-inset-top));cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent;background:0 0;border:0;width:48px;height:44px;padding:0;display:block;position:relative}.cord{top:calc(-35px - env(safe-area-inset-top));width:2px;height:calc(51px + env(safe-area-inset-top));background:var(--ink);transform-origin:top;pointer-events:none;position:absolute;left:23px}.handle{box-sizing:border-box;width:34px;height:34px;color:var(--surface);background:var(--ink);border-radius:50%;place-items:center;display:grid;position:absolute;top:5px;left:7px;box-shadow:0 2px 6px #0005}.handle:after{content:\"\";border:2px solid;border-width:0 2px 2px 0;width:7px;height:7px;margin-top:-3px;rotate:45deg}button:focus-visible{outline:none}button:focus-visible .handle{outline:2px solid var(--ink);outline-offset:2px;box-shadow:0 0 0 2px var(--surface)}@media (hover:hover){button:hover .handle{background:var(--muted)}}";
	function prefersReducedMotion() {
		return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	}
	function pullTheme() {
		try {
			let saved = localStorage.getItem(themeStorageKey);
			if (saved === "light" || saved === "dark") return saved;
		} catch {}
		return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	}
	function createNativePull(id, resume) {
		let host = document.createElement("div");
		host.id = id;
		let shadow = host.attachShadow({ mode: "open" });
		let style = document.createElement("style");
		style.textContent = native_pull_default;
		shadow.append(style);
		(0, vendor.Ot)((0, vendor.qt)(Button_default, {
			appearance: "plain",
			label: "切回 Better EH",
			tooltip: !0,
			onClick: activate
		}, () => [(0, vendor.qt)("span", { class: "cord" }), (0, vendor.qt)("span", { class: "handle" })]), shadow);
		let button = shadow.querySelector("button");
		let cord = button.querySelector(".cord");
		let handle = button.querySelector(".handle");
		let stowed = "translateY(calc(-100% - 48px - env(safe-area-inset-top)))";
		let resting = "translateY(0)";
		let movement;
		let presentation = 0;
		async function activate() {
			let current = presentation;
			button.disabled = !0;
			let pull = [];
			if (!prefersReducedMotion()) {
				let timing = {
					duration: 140,
					easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
					fill: "forwards"
				};
				let stretch = 1 + 17 / cord.offsetHeight;
				pull = [cord.animate({ transform: ["scaleY(1)", `scaleY(${stretch})`] }, timing), handle.animate({ transform: ["translateY(0)", "translateY(17px)"] }, timing)];
				await Promise.allSettled(pull.map((animation) => animation.finished));
			}
			try {
				current === presentation && host.isConnected && await resume();
			} finally {
				pull.forEach((animation) => animation.cancel());
				current === presentation && (button.disabled = !1);
			}
		}
		async function show(animate) {
			let current = ++presentation;
			button.dataset.theme = pullTheme();
			button.disabled = !0;
			document.body.append(host);
			await move(resting, animate, 70);
			current === presentation && (button.disabled = !1);
		}
		async function hide(animate) {
			let current = ++presentation;
			button.disabled = !0;
			await move(stowed, animate);
			current === presentation && host.remove();
		}
		async function move(to, animate, delay = 0) {
			movement?.cancel();
			let from = to === stowed ? resting : stowed;
			host.style.transform = to;
			if (!animate || prefersReducedMotion()) return;
			let motion = host.animate({ transform: [from, to] }, {
				duration: 260,
				delay,
				easing: "cubic-bezier(0.22, 1, 0.36, 1)",
				fill: "backwards"
			});
			movement = motion;
			await motion.finished.catch(() => void 0);
			movement === motion && (movement = void 0);
		}
		return {
			show,
			hide,
			focus: () => button.focus({ preventScroll: !0 })
		};
	}
	var lockStyles = "\n  html { overscroll-behavior-y: none !important; }\n  html, body {\n    overflow: hidden !important;\n    margin: 0 !important;\n    padding: 0 !important;\n    width: auto !important;\n    min-width: 0 !important;\n    max-width: none !important;\n  }\n";
	function createDocumentLock(interfaceIds) {
		let style = document.createElement("style");
		style.textContent = `${lockStyles}\nbody > :not(:is(${Array.from(interfaceIds, (id) => "#" + CSS.escape(id)).join(", ")})) { display: none !important; }`;
		let originalViewport = document.querySelector("meta[name='viewport']");
		let originalContent = originalViewport?.getAttribute("content");
		let viewport = originalViewport ?? document.createElement("meta");
		let disabled = /* @__PURE__ */ new Set();
		let previousScroll;
		function disableOriginal() {
			for (let element of document.body.children) {
				if (interfaceIds.has(element.id) || element.hasAttribute("inert")) continue;
				element.setAttribute("inert", "");
				disabled.add(element);
			}
		}
		function set(locked, framed = !1) {
			if (locked || framed) disableOriginal();
			else {
				for (let element of disabled) element.removeAttribute("inert");
				disabled.clear();
			}
			if (locked || framed) {
				if (!style.isConnected) {
					previousScroll = [window.scrollX, window.scrollY];
					document.head.append(style);
				}
				viewport.name = "viewport";
				viewport.content = "width=device-width, initial-scale=1, viewport-fit=cover";
				viewport.isConnected || document.head.append(viewport);
			} else {
				style.remove();
				originalViewport ? originalContent == null ? viewport.removeAttribute("content") : viewport.content = originalContent : viewport.remove();
				previousScroll && window.scrollTo(...previousScroll);
				previousScroll = void 0;
			}
		}
		return { set };
	}
	function createNativeFrame(id) {
		let frame;
		function current() {
			try {
				let doc = frame?.contentDocument;
				if (!doc || doc.URL === "about:blank") return;
				return {
					doc,
					url: new URL(doc.URL)
				};
			} catch {
				return;
			}
		}
		function setVisible(visible) {
			if (!frame) return;
			frame.style.visibility = visible ? "visible" : "hidden";
			frame.inert = !visible;
		}
		async function load(url, signal) {
			signal.throwIfAborted();
			if (current()?.url.href === url.href) return !0;
			frame?.remove();
			let next = document.createElement("iframe");
			next.id = id;
			next.title = "原站页面";
			next.style.cssText = "position:fixed;inset:0;z-index:2147483645;width:100%;height:100%;border:0;background:white;visibility:hidden";
			next.inert = !0;
			frame = next;
			let loaded = await new Promise((resolve) => {
				let timer = window.setTimeout(() => finish(!1), 8e3);
				function finish(success) {
					clearTimeout(timer);
					next.removeEventListener("load", onLoad);
					signal.removeEventListener("abort", cancel);
					resolve(success);
				}
				function cancel() {
					finish(!1);
				}
				function onLoad() {
					frame === next && current() && finish(!0);
				}
				signal.addEventListener("abort", cancel, { once: !0 });
				next.addEventListener("load", onLoad);
				document.body.append(next);
				next.contentWindow?.location.replace(url.href);
			});
			if (!loaded) {
				next.remove();
				frame === next && (frame = void 0);
			}
			return loaded;
		}
		return {
			current,
			setVisible,
			load
		};
	}
	var storageKey = "better-eh-sync-pairing";
	var defaults = {
		searchHistory: !0,
		readingHistory: !0,
		readingProgress: !0,
		readLater: !0,
		imageCache: !0,
		pageCache: !0
	};
	function serverUrl(address) {
		let url;
		try {
			url = new URL(address.trim());
		} catch {
			throw Error("请输入完整的同步服务地址，例如 https://sync.example.com。");
		}
		let loopback = [
			"localhost",
			"127.0.0.1",
			"[::1]"
		].includes(url.hostname);
		if (url.protocol !== "https:" && !(loopback && url.protocol === "http:") || url.username || url.password || url.search || url.hash) throw Error("请填写同步服务的 HTTPS 地址。本机测试可以使用回环 HTTP 地址。");
		return url;
	}
	function syncEndpoint(address) {
		let url = serverUrl(address);
		url.pathname = url.pathname.replace(/\/+$/, "") + "/v1/sync";
		return url.href;
	}
	function storedEndpoint(address) {
		if (typeof address == "string" && address) try {
			return syncEndpoint(address);
		} catch {
			return;
		}
	}
	async function initializeSyncSettings(site, cacheRules) {
		if (typeof GM > "u" || typeof GM.getValue != "function" || typeof GM.setValue != "function") return;
		let settings = await GM.getValue(storageKey, null).catch(() => null);
		let features = {
			...defaults,
			...settings?.features
		};
		let enabled = settings?.enabled ?? !!settings?.server;
		let endpoint = storedEndpoint(settings?.server);
		let connection = settings && enabled && endpoint && typeof settings.pairingCode == "string" ? {
			endpoint,
			pairingCode: settings.pairingCode,
			site,
			features
		} : void 0;
		let storage = createStorage(window, connection, {
			loadOrigin: loadOriginImage,
			rules: cacheRules
		});
		function resolveConnection(address, code) {
			let server = serverUrl(address).href;
			let savedCode = endpoint === syncEndpoint(server) ? settings?.pairingCode : void 0;
			let pairingCode = code.trim() || savedCode;
			if (!pairingCode) throw Error("请粘贴该服务端导出的配对码。");
			return {
				server,
				pairingCode
			};
		}
		async function verify({ server, pairingCode }) {
			try {
				let endpoint = syncEndpoint(server);
				await createStorage(window, {
					endpoint,
					pairingCode,
					site,
					features
				}).checkConnection();
			} catch (error) {
				if (error instanceof Error && ["TypeError", "AbortError"].includes(error.name)) throw Error("无法连接同步服务，请检查地址和网络后重试。", { cause: error });
				throw error;
			}
		}
		return {
			storage,
			controls: {
				server: typeof settings?.server == "string" ? settings.server : "",
				enabled,
				features,
				async check(address, code) {
					await verify(resolveConnection(address, code));
				},
				async save(address, code, active, selected) {
					let saved = address.trim() || active ? resolveConnection(address, code) : {
						server: "",
						pairingCode: ""
					};
					active && (saved.server !== settings?.server || saved.pairingCode !== settings?.pairingCode) && await verify(saved);
					await GM.setValue(storageKey, {
						...saved,
						enabled: active,
						features: selected
					});
					window.location.reload();
				},
				async disconnect() {
					await GM.setValue(storageKey, {
						server: "",
						pairingCode: "",
						enabled: !1,
						features
					});
					window.location.reload();
				}
			}
		};
	}
	var rootId = "better-eh-root";
	var pullId = "better-eh-native-pull";
	var frameId = "better-eh-native-frame";
	var revealFlag = "better-eh-reveal";
	var adapters = new Map([...ehCache.hosts.map((host) => [host, ehAdapter]), ...nhCache.hosts.map((host) => [host, nhAdapter])]);
	var cacheRules = createCacheRules([ehCache, nhCache]);
	function nativeLink(href) {
		let url = new URL(href);
		url.searchParams.set(nativePageFlag, "1");
		return url.href;
	}
	function cleanUrl(input) {
		let url = new URL(input);
		url.searchParams.delete(nativePageFlag);
		url.searchParams.delete(revealFlag);
		return url;
	}
	function nativeMode(enabled) {
		try {
			enabled === !0 ? sessionStorage.setItem(nativePageFlag, "1") : enabled === !1 && sessionStorage.removeItem(nativePageFlag);
			return sessionStorage.getItem(nativePageFlag) === "1";
		} catch {
			return !1;
		}
	}
	function homeFromUploads() {
		return document.referrer.startsWith("https://exhentai.org/") ? "https://exhentai.org/" : "https://e-hentai.org/";
	}
	function install() {
		let initial = new URL(location.href);
		let adapter = adapters.get(initial.hostname);
		if (window.top !== window.self || !adapter && initial.hostname !== "upld.e-hentai.org") return;
		if (document.getElementById(rootId) || document.getElementById(pullId)) return;
		let originalUrl = cleanUrl(initial);
		let lock = createDocumentLock(/* @__PURE__ */ new Set([
			rootId,
			pullId,
			frameId
		]));
		let nativeFrame = createNativeFrame(frameId);
		let root;
		let mounted;
		let framed = !1;
		let transition;
		let enhancedUrl;
		let openedNativeUrl;
		let enhancedState;
		let enhancedTitle = "";
		let enhancedFocus;
		let originalTitle = document.title;
		let originalScrollRestoration = history.scrollRestoration;
		let pull = createNativePull(pullId, resume);
		let syncSettings = adapter ? initializeSyncSettings(initial.hostname, cacheRules).catch(() => void 0) : void 0;
		function beginTransition() {
			transition?.abort();
			transition = new AbortController();
			return transition;
		}
		function finishTransition(current) {
			transition === current && (transition = void 0);
		}
		function readInitialPage(doc, url) {
			if (!adapter) return;
			let [navigation] = doc.defaultView?.performance.getEntriesByType("navigation") ?? [];
			let status = navigation?.responseStatus;
			if (status !== 429) {
				let page = adapter.parse(doc, url);
				if (page) return page;
			}
			if (isRateLimited(status, doc.body?.textContent ?? "")) return {
				kind: "rate-limited",
				title: "原站访问限流"
			};
		}
		function rememberMode(original, url) {
			let state = { ...history.state };
			original ? state[nativePageFlag] = !0 : delete state[nativePageFlag];
			nativeMode(original);
			history.replaceState(state, "", url?.href);
		}
		function focusEnhanced() {
			enhancedFocus?.getClientRects().length ? enhancedFocus.focus({ preventScroll: !0 }) : root?.shadowRoot?.querySelector(".eh-app")?.focus({ preventScroll: !0 });
		}
		async function showEnhanced(site, page, url, animate, signal) {
			let previousRoot = root;
			if (!root || enhancedUrl?.href !== url.href) {
				let sync = await syncSettings;
				if (signal.aborted) return;
				let storage = sync?.storage ?? createStorage(window, void 0, {
					loadOrigin: loadOriginImage,
					rules: cacheRules
				});
				mounted?.unmount();
				root?.remove();
				root = document.createElement("div");
				root.id = rootId;
				root.style.zIndex = "2147483646";
				root.addEventListener("click", openOriginal);
				document.body.append(root);
				(previousRoot || cleanUrl(new URL(location.href)).href !== url.href) && history.replaceState({}, "", url.href);
				rememberMode(!1, url);
				mounted = mount(root, site, page, url, storage, nativeLink, sync?.controls);
				enhancedFocus = void 0;
			} else {
				history.replaceState(enhancedState, "", url.href);
				rememberMode(!1);
				root.hidden = !1;
				document.title = enhancedTitle;
				history.scrollRestoration = "manual";
			}
			let surface = root;
			mounted?.setActive(!0);
			surface.inert = !1;
			lock.set(!0, framed);
			focusEnhanced();
			await Promise.all([animateCurtain(surface, !0, animate, signal), pull.hide(animate)]);
			if (!signal.aborted) {
				nativeFrame.setVisible(!1);
				framed = !1;
			}
		}
		async function resume() {
			if (transition) return;
			let currentTransition = beginTransition();
			try {
				let current = framed ? nativeFrame.current() : {
					doc: document,
					url: new URL(location.href)
				};
				if (current) {
					let url = cleanUrl(current.url);
					let resumeUrl = url.href === openedNativeUrl ? enhancedUrl ?? url : url;
					let page = readInitialPage(current.doc, url);
					if (adapter && page) {
						framed || (originalUrl = url);
						await showEnhanced(adapter, page, resumeUrl, !0, currentTransition.signal);
						return;
					}
				}
				let home = new URL(adapter?.home(originalUrl) ?? homeFromUploads());
				home.searchParams.set(revealFlag, "1");
				nativeMode(!1);
				await pull.hide(!0);
				currentTransition.signal.aborted || location.assign(home.href);
			} finally {
				finishTransition(currentTransition);
			}
		}
		function openOriginal(event) {
			if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			let link = event.composedPath().find((node) => node instanceof HTMLAnchorElement);
			if (!link?.hasAttribute("href") || link.target && link.target !== "_self") return;
			let destination = new URL(link.href);
			if (destination.origin !== location.origin || !destination.searchParams.has("better-eh-native")) return;
			event.preventDefault();
			transition || hideEnhanced(cleanUrl(destination), link);
		}
		function revealOriginal(target, surface, needsFrame) {
			enhancedUrl = cleanUrl(new URL(location.href));
			enhancedState = history.state;
			enhancedTitle = document.title;
			enhancedFocus = surface.shadowRoot?.activeElement instanceof HTMLElement ? surface.shadowRoot.activeElement : void 0;
			framed = needsFrame;
			let native = framed ? nativeFrame.current() : void 0;
			openedNativeUrl = target.href;
			rememberMode(!0, cleanUrl(native?.url ?? target));
			document.title = native?.doc.title ?? originalTitle;
			surface.inert = !0;
			mounted?.setActive(!1);
			nativeFrame.setVisible(framed);
			lock.set(!1, framed);
			history.scrollRestoration = originalScrollRestoration;
		}
		async function hideEnhanced(target, trigger) {
			let surface = root;
			let currentApp = mounted;
			if (!surface || !currentApp) return;
			currentApp.setFrameNotice();
			let current = beginTransition();
			let { signal } = current;
			let startingUrl = location.href;
			try {
				let needsFrame = target.href !== originalUrl.href;
				if (needsFrame) {
					currentApp.setOpeningNative(!0);
					if (!await nativeFrame.load(target, signal)) {
						!signal.aborted && location.href === startingUrl && currentApp.setFrameNotice({
							href: nativeLink(target.href),
							trigger
						});
						return;
					}
				}
				if (signal.aborted || location.href !== startingUrl) return;
				revealOriginal(target, surface, needsFrame);
				await Promise.all([animateCurtain(surface, !1, !0, signal), pull.show(!0)]);
				signal.aborted || pull.focus();
			} catch {
				!signal.aborted && !surface.hidden && currentApp.setFrameNotice({
					href: nativeLink(target.href),
					trigger
				});
			} finally {
				signal.aborted || currentApp.setOpeningNative(!1);
				finishTransition(current);
			}
		}
		function showInitialView() {
			let reveal = initial.searchParams.has(revealFlag);
			let original = !reveal && (initial.searchParams.has("better-eh-native") || history.state?.["better-eh-native"] === !0 || !history.state?.entryId && nativeMode());
			let page = original ? void 0 : readInitialPage(document, originalUrl);
			if (adapter && page) {
				let current = beginTransition();
				showEnhanced(adapter, page, originalUrl, reveal, current.signal).finally(() => finishTransition(current));
			} else {
				rememberMode(original, originalUrl);
				pull.show(!1);
			}
		}
		async function restoreNative(target, signal) {
			if (target.href !== originalUrl.href && nativeFrame.current()?.url.href !== target.href) {
				let loaded = await nativeFrame.load(target, signal).catch(() => !1);
				if (signal.aborted) return;
				if (!loaded) {
					location.replace(nativeLink(target.href));
					return;
				}
			}
			framed = target.href !== originalUrl.href;
			nativeFrame.setVisible(framed);
			lock.set(!1, framed);
			document.title = framed && nativeFrame.current()?.doc.title || originalTitle;
			await pull.show(!1);
			signal.aborted || pull.focus();
		}
		showInitialView();
		window.addEventListener("popstate", () => {
			let native = history.state?.[nativePageFlag] === !0;
			let current = beginTransition();
			let wasNative = framed || root?.inert;
			nativeMode(native);
			enhancedUrl = void 0;
			mounted?.setOpeningNative(!1);
			mounted?.setActive(!native);
			if (root) {
				root.hidden = native;
				root.inert = native;
			}
			if (native) {
				history.scrollRestoration = originalScrollRestoration;
				restoreNative(cleanUrl(new URL(location.href)), current.signal).finally(() => finishTransition(current));
			} else {
				lock.set(!!root);
				nativeFrame.setVisible(!1);
				framed = !1;
				history.scrollRestoration = "manual";
				pull.hide(!1);
				wasNative && focusEnhanced();
				finishTransition(current);
			}
		}, { capture: !0 });
		window.addEventListener("pageshow", (event) => {
			event.persisted && nativeMode(history.state?.[nativePageFlag] === !0);
		});
	}
	async function animateCurtain(surface, reveal, animate, signal) {
		let closed = "inset(0 0 100% 0)";
		let open = "inset(0 0 0 0)";
		let motion = animate && !prefersReducedMotion() ? surface.animate({ clipPath: reveal ? [closed, open] : [open, closed] }, {
			duration: reveal ? 360 : 300,
			easing: "cubic-bezier(0.22, 1, 0.36, 1)",
			fill: "forwards"
		}) : void 0;
		let cancel = () => motion?.cancel();
		if (motion) {
			signal.addEventListener("abort", cancel, { once: !0 });
			await motion.finished.catch(() => void 0);
			signal.removeEventListener("abort", cancel);
		}
		!reveal && !signal.aborted && (surface.hidden = !0);
		cancel();
	}
	document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", install, { once: !0 }) : install();
})(BetterEhVendor);

})();
