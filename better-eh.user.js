// ==UserScript==
// @name Better EH
// @name:zh-CN Better EH 画廊浏览器
// @namespace better-eh
// @version 2.0.1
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
 * @vueuse/core@13.9.0 (MIT) — https://github.com/vueuse/vueuse
 * @vueuse/core@15.0.0 (MIT) — https://github.com/vueuse/vueuse
 * @vueuse/shared@13.9.0 (MIT) — https://github.com/vueuse/vueuse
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
 * @vueuse/motion@3.0.3 (MIT) — https://github.com/vueuse/motion
 * The MIT License (MIT)
 *
 * Copyright (c) 2021 Yaël GUILLOUX <yael.guilloux@gmail.com>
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
 * defu@6.1.7 (MIT) — unjs/defu
 * MIT License
 *
 * Copyright (c) Pooya Parsa <pooya@pi0.io>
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
 * framesync@6.1.2 (MIT) — https://github.com/Popmotion/popmotion
 * MIT License
 *
 * Copyright © 2019 Framer BV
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
 * hey-listen@1.0.8 (MIT) — https://github.com/Popmotion/hey-listen
 * MIT License
 *
 * Copyright (c) 2018 Popmotion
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
 * pinia@4.1.0 (MIT) — https://github.com/vuejs/pinia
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
 * popmotion@11.0.5 (MIT) — https://github.com/Popmotion/popmotion/tree/master/packages/popmotion
 * The MIT License (MIT)
 *
 * Copyright © 2019 Framer BV
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 *
 * style-value-types@5.1.2 (MIT) — https://github.com/Popmotion/popmotion/tree/master/packages/style-value-types
 * The MIT License (MIT)
 * Copyright (c) 2018 Popmotion
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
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
 * tslib@2.4.0 (0BSD) — https://github.com/Microsoft/tslib
 * Copyright (c) Microsoft Corporation.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
 * REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
 * AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
 * INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
 * LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
 * OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
 * PERFORMANCE OF THIS SOFTWARE.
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
 */

(function () {
"use strict";
var BetterEhVendor=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=Object.create,n=Object.defineProperty,r=Object.getOwnPropertyDescriptor,i=Object.getOwnPropertyNames,a=Object.getPrototypeOf,o=Object.prototype.hasOwnProperty,s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),c=(e,t,a,s)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var c=i(t),l=0,u=c.length,d;l<u;l++)d=c[l],!o.call(e,d)&&d!==a&&n(e,d,{get:(e=>t[e]).bind(null,d),enumerable:!(s=r(t,d))||s.enumerable});return e},l=(e,r,i)=>(i=e==null?{}:t(a(e)),c(r||!e||!e.__esModule||!o.call(e,`default`)?n(i,`default`,{value:e,enumerable:!0}):i,e)),u=/* @__PURE__ */ (e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")}),d=Uint8Array,f=Uint16Array,p=Int32Array,m=new d([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),h=new d([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),g=new d([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_=function(e,t){for(var n=new f(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new p(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},v=_(m,2),y=v.b,b=v.r;y[28]=258,b[258]=28;var x=_(h,0),S=x.b;x.r;for(var C=new f(32768),w=0;w<32768;++w){var T=(w&43690)>>1|(w&21845)<<1;T=(T&52428)>>2|(T&13107)<<2,T=(T&61680)>>4|(T&3855)<<4,C[w]=((T&65280)>>8|(T&255)<<8)>>1}for(var E=(function(e,t,n){for(var r=e.length,i=0,a=new f(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new f(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new f(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,p=d|(1<<u)-1;d<=p;++d)s[C[d]>>c]=l}else for(s=new f(r),i=0;i<r;++i)e[i]&&(s[i]=C[o[e[i]-1]++]>>15-e[i]);return s}),D=new d(288),w=0;w<144;++w)D[w]=8;for(var w=144;w<256;++w)D[w]=9;for(var w=256;w<280;++w)D[w]=7;for(var w=280;w<288;++w)D[w]=8;for(var ee=new d(32),w=0;w<32;++w)ee[w]=5;var te=/*#__PURE__*/ E(D,9,1),ne=/*#__PURE__*/ E(ee,5,1),O=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},re=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},ie=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},ae=function(e){return(e+7)/8|0},oe=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new d(e.subarray(t,n))},se=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],ce=function(e,t,n){var r=Error(t||se[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,ce),!n)throw r;return r},le=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new d(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new d(i*3));var l=function(e){var t=n.length;if(e>t){var r=new d(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,f=t.p||0,p=t.b||0,_=t.l,v=t.d,b=t.m,x=t.n,C=i*8;do{if(!_){u=re(e,f,1);var w=re(e,f+1,3);if(f+=3,!w){var T=ae(f)+4,D=e[T-4]|e[T-3]<<8,ee=T+D;if(ee>i){c&&ce(0);break}s&&l(p+D),n.set(e.subarray(T,ee),p),t.b=p+=D,t.p=f=ee*8,t.f=u;continue}if(w==1)_=te,v=ne,b=9,x=5;else if(w==2){var se=re(e,f,31)+257,le=re(e,f+10,15)+4,ue=se+re(e,f+5,31)+1;f+=14;for(var de=new d(ue),fe=new d(19),k=0;k<le;++k)fe[g[k]]=re(e,f+k*3,7);f+=le*3;for(var pe=O(fe),me=(1<<pe)-1,he=E(fe,pe,1),k=0;k<ue;){var ge=he[re(e,f,me)];f+=ge&15;var T=ge>>4;if(T<16)de[k++]=T;else{var _e=0,ve=0;for(T==16?(ve=3+re(e,f,3),f+=2,_e=de[k-1]):T==17?(ve=3+re(e,f,7),f+=3):T==18&&(ve=11+re(e,f,127),f+=7);ve--;)de[k++]=_e}}var ye=de.subarray(0,se),be=de.subarray(se);b=O(ye),x=O(be),_=E(ye,b,1),v=E(be,x,1)}else ce(1);if(f>C){c&&ce(0);break}}s&&l(p+131072);for(var xe=(1<<b)-1,Se=(1<<x)-1,Ce=f;;Ce=f){var _e=_[ie(e,f)&xe],we=_e>>4;if(f+=_e&15,f>C){c&&ce(0);break}if(_e||ce(2),we<256)n[p++]=we;else if(we==256){Ce=f,_=null;break}else{var Te=we-254;if(we>264){var k=we-257,Ee=m[k];Te=re(e,f,(1<<Ee)-1)+y[k],f+=Ee}var De=v[ie(e,f)&Se],Oe=De>>4;De||ce(3),f+=De&15;var be=S[Oe];if(Oe>3){var Ee=h[Oe];be+=ie(e,f)&(1<<Ee)-1,f+=Ee}if(f>C){c&&ce(0);break}s&&l(p+131072);var ke=p+Te;if(p<be){var A=a-be,Ae=Math.min(be,ke);for(A+p<0&&ce(3);p<Ae;++p)n[p]=r[A+p]}for(;p<ke;++p)n[p]=n[p-be]}}t.l=_,t.p=Ce,t.b=p,t.f=u,_&&(u=1,t.m=b,t.d=v,t.n=x)}while(!u);return p!=n.length&&o?oe(n,0,p):n.subarray(0,p)},ue=/*#__PURE__*/ new d(0),de=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&ce(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},fe=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};function k(e,t){var n=de(e);return n+8>e.length&&ce(6,`invalid gzip data`),le(e.subarray(n,-8),{i:2},t&&t.out||new d(fe(e)),t&&t.dictionary)}var pe=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{pe.decode(ue,{stream:!0})}catch{}var me=class extends Error{constructor(e){let t;t=e instanceof Error?e.message:typeof e==`string`?e:``,super(t),this.name=this.constructor.name}},he=class extends me{},ge=class extends me{},_e=class extends me{},ve=class extends me{},ye=class extends me{},be=class extends me{},xe=class extends me{},Se=class extends me{},Ce=class extends me{},we=class extends me{},Te=class extends me{},Ee=De(globalThis,{});function De(e,t){return new Proxy(e,{get(n,r,i){return r in t?t[r]:e[r]},set(n,r,i){return r in t&&delete t[r],e[r]=i,!0},deleteProperty(n,r){let i=!1;return r in t&&(delete t[r],i=!0),r in e&&(delete e[r],i=!0),i},ownKeys(n){let r=Reflect.ownKeys(e),i=Reflect.ownKeys(t),a=new Set(i);return[...r.filter(e=>!a.has(e)),...i]},defineProperty(n,r,i){return r in t&&delete t[r],Reflect.defineProperty(e,r,i),!0},getOwnPropertyDescriptor(n,r){return r in t?Reflect.getOwnPropertyDescriptor(t,r):Reflect.getOwnPropertyDescriptor(e,r)},has(n,r){return r in t||r in e}})}async function Oe(){if(Ee!==void 0&&globalThis.crypto!==void 0)return globalThis.crypto.subtle;try{let{webcrypto:e}=await Promise.resolve().then(()=>/* @__PURE__ */ l(Pe()));return e.subtle}catch(e){throw new Te(e)}}var ke=class{constructor(){Object.defineProperty(this,"_api",{enumerable:!0,configurable:!0,writable:!0,value:void 0})}async _setup(){this._api===void 0&&(this._api=await Oe())}},A=/* @__PURE__ */ new Uint8Array,Ae=0n,je=1n,Me=2n,Ne=/* @__PURE__ */ new Uint8Array([75,69,77,0,0]),Pe=/* @__PURE__ */ s(((e,t)=>{t.exports={}})),Fe=e=>typeof e==`object`&&!!e&&typeof e.privateKey==`object`&&typeof e.publicKey==`object`;function Ie(e,t){if(t<=0)throw Error(`i2Osp: too small size`);if(e>=256**t)throw Error(`i2Osp: too large integer`);let n=new Uint8Array(t);for(let r=0;r<t&&e;r++)n[t-(r+1)]=e%256,e=Math.floor(e/256);return n}function Le(...e){let t=0;for(let n of e)t+=n.length;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n}function Re(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=atob(t),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return r}var ze;function Be(){if(ze)return ze;if(Ee!==void 0&&globalThis.crypto!==void 0)return ze=globalThis.crypto,ze;try{if(typeof u==`function`){let{webcrypto:e}=Pe();return ze=e,ze}}catch{}throw Error(`crypto.getRandomValues must be defined`)}async function Ve(){try{return Be()}catch{try{let{webcrypto:e}=await Promise.resolve().then(()=>/* @__PURE__ */ l(Pe()));return ze=e,ze}catch{throw Error(`failed to load Crypto`)}}}function He(e,t){if(e.byteLength!==t.byteLength)throw Error(`xor: different length inputs`);let n=new Uint8Array(e.byteLength);for(let r=0;r<e.byteLength;r++)n[r]=e[r]^t[r];return n}var Ue=/* @__PURE__ */ new Uint8Array([72,80,75,69,45,118,49]);function We(e){return new Uint8Array(j(e))}function j(e){return e instanceof ArrayBuffer?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength).slice().buffer:new Uint8Array(e).slice().buffer}var Ge=class extends ke{constructor(e){super(),Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:1}),Object.defineProperty(this,"hashSize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"_suiteId",{enumerable:!0,configurable:!0,writable:!0,value:A}),Object.defineProperty(this,"algHash",{enumerable:!0,configurable:!0,writable:!0,value:{name:`HMAC`,hash:`SHA-256`,length:256}}),Object.defineProperty(this,"_fallbackExtract",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._fallbackExtract=e}init(e){this._suiteId=e}buildLabeledIkm(e,t){return this._checkInit(),Le(Ue,this._suiteId,e,t)}buildLabeledInfo(e,t,n){return this._checkInit(),Le(new Uint8Array([n>>8,n]),Ue,this._suiteId,e,t)}async extract(e,t){await this._setup();let n=e.byteLength===0?new ArrayBuffer(this.hashSize):j(e),r=j(t);if(n.byteLength!==this.hashSize&&this._fallbackExtract!==void 0)return this._fallbackExtract(new Uint8Array(n),new Uint8Array(r)).buffer;let i=await this._api.importKey(`raw`,n,{name:this.algHash.name,hash:this.algHash.hash},!1,[`sign`]);return await this._api.sign(`HMAC`,i,r)}async expand(e,t,n){if(await this._setup(),n>255*this.hashSize)throw Error(`Entropy limit reached`);let r=j(e),i=await this._api.importKey(`raw`,r,this.algHash,!1,[`sign`]),a=new Uint8Array(n),o=A,s=We(t);for(let e=1,t=0;t<a.length;e++){let n=new Uint8Array(o.length+s.length+1);n.set(o),n.set(s,o.length),n[n.length-1]=e,o=new Uint8Array(await this._api.sign(`HMAC`,i,n));let r=o.subarray(0,Math.min(o.length,a.length-t));a.set(r,t),t+=r.length}return a.buffer}async extractAndExpand(e,t,n,r){await this._setup();let i=j(t),a=await this._api.importKey(`raw`,i,`HKDF`,!1,[`deriveBits`]);return await this._api.deriveBits({name:`HKDF`,hash:this.algHash.hash,salt:j(e),info:j(n)},a,r*8)}async labeledExtract(e,t,n){return await this.extract(e,this.buildLabeledIkm(t,n))}async labeledExpand(e,t,n,r){return await this.expand(e,this.buildLabeledInfo(t,n,r),r)}_checkInit(){if(this._suiteId===A)throw Error(`Not initialized. Call init()`)}},Ke=class extends Ge{constructor(){super(...arguments),Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:1}),Object.defineProperty(this,"hashSize",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"algHash",{enumerable:!0,configurable:!0,writable:!0,value:{name:`HMAC`,hash:`SHA-256`,length:256}})}},qe=/* @__PURE__ */ new Uint8Array([101,97,101,95,112,114,107]),Je=/* @__PURE__ */ new Uint8Array([115,104,97,114,101,100,95,115,101,99,114,101,116]),Ye=class{constructor(e,t,n){Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"secretSize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"encSize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"publicKeySize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"privateKeySize",{enumerable:!0,configurable:!0,writable:!0,value:0}),Object.defineProperty(this,"_prim",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_kdf",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.id=e,this._prim=t,this._kdf=n;let r=new Uint8Array(Ne);r.set(Ie(this.id,2),3),this._kdf.init(r)}async serializePublicKey(e){return await this._prim.serializePublicKey(e)}async deserializePublicKey(e){return await this._prim.deserializePublicKey(j(e))}async serializePrivateKey(e){return await this._prim.serializePrivateKey(e)}async deserializePrivateKey(e){return await this._prim.deserializePrivateKey(j(e))}async importKey(e,t,n=!0){return await this._prim.importKey(e,t,n)}async generateKeyPair(){return await this._prim.generateKeyPair()}async deriveKeyPair(e){let t=j(e);if(t.byteLength>8192)throw new he(`Too long ikm`);return await this._prim.deriveKeyPair(t)}async encap(e){let t;t=e.ekm===void 0?await this.generateKeyPair():Fe(e.ekm)?e.ekm:await this.deriveKeyPair(e.ekm);let n=await this._prim.serializePublicKey(t.publicKey),r=await this._prim.serializePublicKey(e.recipientPublicKey),i=A,a=A,o=A;try{a=new Uint8Array(await this._prim.dh(t.privateKey,e.recipientPublicKey)),i=a;let s=A;if(e.senderKey!==void 0){let t=Fe(e.senderKey)?e.senderKey.privateKey:e.senderKey;o=new Uint8Array(await this._prim.dh(t,e.recipientPublicKey)),i=Le(a,o),a.fill(0),o.fill(0);let n=Fe(e.senderKey)?e.senderKey.publicKey:await this._prim.derivePublicKey(e.senderKey);s=new Uint8Array(await this._prim.serializePublicKey(n))}let c=Le(new Uint8Array(n),new Uint8Array(r),s);return{enc:n,sharedSecret:await this._generateSharedSecret(i,c)}}catch(e){throw new ve(e)}finally{i.fill(0),a.fill(0),o.fill(0)}}async decap(e){let t=j(e.enc),n=await this._prim.deserializePublicKey(t),r=Fe(e.recipientKey)?e.recipientKey.privateKey:e.recipientKey,i=Fe(e.recipientKey)?e.recipientKey.publicKey:await this._prim.derivePublicKey(e.recipientKey),a=await this._prim.serializePublicKey(i),o=A,s=A,c=A;try{s=new Uint8Array(await this._prim.dh(r,n)),o=s;let i=A;e.senderPublicKey!==void 0&&(c=new Uint8Array(await this._prim.dh(r,e.senderPublicKey)),o=Le(s,c),s.fill(0),c.fill(0),i=new Uint8Array(await this._prim.serializePublicKey(e.senderPublicKey)));let l=Le(new Uint8Array(t),new Uint8Array(a),i);return await this._generateSharedSecret(o,l)}catch(e){throw new ye(e)}finally{o.fill(0),s.fill(0),c.fill(0)}}async _generateSharedSecret(e,t){let n=this._kdf.buildLabeledIkm(qe,e);try{let e=this._kdf.buildLabeledInfo(Je,t,this.secretSize);return await this._kdf.extractAndExpand(A,n,e,this.secretSize)}finally{n.fill(0)}}},Xe=[`deriveBits`],Ze=/* @__PURE__ */ new Uint8Array([100,107,112,95,112,114,107]),Qe=/* @__PURE__ */ new Uint8Array([115,107]),$e=class{constructor(e,t,n,r=[]){Object.defineProperty(this,"key",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"type",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"extractable",{enumerable:!0,configurable:!0,writable:!0,value:!0}),Object.defineProperty(this,"algorithm",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"usages",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.key=t,this.type=n,this.algorithm={name:e},this.usages=r,n===`public`&&(this.usages=[])}},et=class{constructor(e,t,n,r){Object.defineProperty(this,"_algName",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_curve",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_hkdf",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_nPk",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_nSk",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._algName=e,this._nPk=t,this._nSk=t,this._curve=n,this._hkdf=r}serializePublicKey(e){try{return Promise.resolve(e.key.buffer)}catch(e){return Promise.reject(new ge(e))}}async deserializePublicKey(e){try{return await this._importRawKey(j(e),!0)}catch(e){throw new _e(e)}}serializePrivateKey(e){try{return Promise.resolve(e.key.buffer)}catch(e){return Promise.reject(new ge(e))}}async deserializePrivateKey(e){try{return await this._importRawKey(j(e),!1)}catch(e){throw new _e(e)}}async importKey(e,t,n){try{if(e===`raw`)return await this._importRawKey(t,n);if(t instanceof ArrayBuffer)throw Error(`Invalid jwk key format`);return await this._importJWK(t,n)}catch(e){throw new _e(e)}}async generateKeyPair(){try{let e;try{e=this._curve.utils.randomSecretKey()}catch{let t=await Ve(),n=new Uint8Array(this._nSk);t.getRandomValues(n),e=n}let t=new $e(this._algName,e,`private`,Xe),n=this._curve.getPublicKey(e);return{publicKey:new $e(this._algName,n,`public`),privateKey:t}}catch(e){throw new Te(e)}}async deriveKeyPair(e){try{let t=j(e),n=await this._hkdf.labeledExtract(A.buffer,Ze,new Uint8Array(t)),r=await this._hkdf.labeledExpand(n,Qe,A,this._nSk),i=new $e(this._algName,new Uint8Array(r),`private`,Xe);return{privateKey:i,publicKey:await this.derivePublicKey(i)}}catch(e){throw new we(e)}}derivePublicKey(e){try{let t=this._curve.getPublicKey(e.key);return Promise.resolve(new $e(this._algName,t,`public`))}catch(e){return Promise.reject(new _e(e))}}dh(e,t){try{return Promise.resolve(this._curve.getSharedSecret(e.key,t.key).buffer)}catch(e){return Promise.reject(new ge(e))}}_importRawKey(e,t){return new Promise((n,r)=>{t&&e.byteLength!==this._nPk&&r(/* @__PURE__ */ Error(`Invalid length of the key`)),!t&&e.byteLength!==this._nSk&&r(/* @__PURE__ */ Error(`Invalid length of the key`)),n(new $e(this._algName,new Uint8Array(e),t?`public`:`private`,t?[]:Xe))})}_importJWK(e,t){return new Promise((n,r)=>{e.kty!==`OKP`&&r(/* @__PURE__ */ Error(`Invalid kty: ${e.kty}`)),e.crv!==this._algName&&r(/* @__PURE__ */ Error(`Invalid crv: ${e.crv}`)),t?(e.d!==void 0&&r(/* @__PURE__ */ Error("Invalid key: `d` should not be set")),typeof e.x!=`string`&&r(/* @__PURE__ */ Error("Invalid key: `x` not found")),n(new $e(this._algName,Re(e.x),`public`))):(typeof e.d!=`string`&&r(/* @__PURE__ */ Error("Invalid key: `d` not found")),n(new $e(this._algName,Re(e.d),`private`,Xe)))})}},tt=[`encrypt`,`decrypt`];function nt(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`}function rt(e,t=``){if(!Number.isSafeInteger(e)||e<0){let n=t&&`"${t}" `;throw Error(`${n}expected integer >0, got ${e}`)}}function it(e,t,n=``){let r=nt(e),i=e?.length,a=t!==void 0;if(!r||a&&i!==t){let o=n&&`"${n}" `,s=a?` of length ${t}`:``,c=r?`length=${i}`:`type=${typeof e}`;throw Error(o+`expected Uint8Array`+s+`, got `+c)}return e}function at(e){if(typeof e==`bigint`){if(!lt(e))throw Error(`positive bigint expected, got `+e)}else rt(e);return e}(/* @__PURE__ */ new Uint8Array((/* @__PURE__ */ new Uint32Array([287454020])).buffer))[0];function ot(e){it(e);let t=Ae;for(let n=e.length-1;n>=0;n--)t=t<<8n|BigInt(e[n]);return t}function st(e,t){rt(t);let n=BigInt(at(e)),r=new Uint8Array(t);for(let e=0;e<t;e++)r[e]=Number(n&255n),n>>=8n;if(n!==0n)throw Error(`number too large`);return r}function ct(e){return Uint8Array.from(e)}function lt(e){return typeof e==`bigint`&&0n<=e}function ut(e,t,n){return lt(e)&&lt(t)&&lt(n)&&t<=e&&e<n}function dt(e,t,n,r){if(!ut(t,n,r))throw Error(`expected valid `+e+`: `+n+` <= n < `+r+`, got `+t)}function ft(e=32){return Be().getRandomValues(new Uint8Array(e))}
 
function pt(e,t){let n=e%t;return n>=0n?n:t+n}function mt(e,t,n){let r=e;for(;t-->Ae;)r*=r,r%=n;return r}function ht(e,t){return function(n){let r=e(n);return{secretKey:r,publicKey:t(r)}}}
 
function gt(e,t){return e+t-(t>>je<<je)}function _t(e){let t=6n*e;return(n,r,i)=>{let a=r+i,o=((t+i-r)*n+r)%e;return{x_2:o,x_3:a-o}}}function vt(e){if(!e||typeof e!=`object`)throw Error(`expected valid options object`);for(let t of[`adjustScalarBytes`,`powPminus2`]){let n=typeof e[t];if(n!==`function`)throw Error(`param "${t}" is invalid: expected function, got ${n}`)}return Object.freeze({...e})}function yt(e){let{P:t,type:n,adjustScalarBytes:r,powPminus2:i,randomBytes:a}=vt(e),o=n===`x25519`;if(!o&&n!==`x448`)throw Error(`invalid type`);let s=a||ft,c=o?255:448,l=_t(t),u=o?32:56,d=o?9n:5n,f=o?121665n:39081n,p=o?Me**254n:Me**447n,m=p+(o?8n*Me**251n-je:4n*Me**445n-je)+je,h=e=>pt(e,t),g=_(d);function _(e){return st(h(e),u)}let v=o?(je<<255n)-je:Ae;function y(e){it(e,u,`uCoordinate`);let t=ot(e);return o&&(t&=v),h(t)}function b(e){return ot(r(ct(it(e,u,`scalar`))))}let x=new Set(o?[Ae,je,t-je,325606250916557431795983626356110631294008115727848805560023387167927233504n,39382357235489614581723060781553021112529911719440698176882885853963445705823n]:[Ae,je,t-je]);function S(e,t){let n=y(t);if(x.has(n))throw Error(`invalid private or public key received`);let r=D(n,b(e));if(r===0n)throw Error(`invalid private or public key received`);return _(r)}let C=h(d);function w(e){let t=D(C,b(e));if(t===0n)throw Error(`invalid private or public key received`);return _(t)}let T=w,E=S;function D(e,n){dt(`u`,e,Ae,t),dt(`scalar`,n,p,m);let r=n,a=e,o=je,s=Ae,u=e,d=je,g=r^r>>je;for(let e=c-1;e>=0;e--){let n=gt(t,g>>BigInt(e));({x_2:o,x_3:u}=l(n,o,u)),{x_2:s,x_3:d}=l(n,s,d);let r=o+s,i=h(r*r),c=o-s,p=h(c*c),m=i-p,_=u+d,v=u-d,y=h(v*r),b=h(_*c),x=y+b,S=y-b;u=h(x*x),d=h(a*h(S*S)),o=h(i*p),s=h(m*(i+f*m))}let _=gt(t,r);({x_2:o,x_3:u}=l(_,o,u)),{x_2:s,x_3:d}=l(_,s,d);let v=i(s);return h(o*v)}let ee={secretKey:u,publicKey:u,seed:u},te=e=>(e===void 0&&(e=s(u)),it(e,ee.seed,`seed`),e),ne={randomSecretKey:te};return Object.freeze({keygen:ht(te,T),getSharedSecret:E,getPublicKey:T,scalarMult:S,scalarMultBase:w,utils:ne,GuBytes:g.slice(),lengths:ee})}
 
var bt=1n,xt=2n,St=3n,Ct=5n,wt=57896044618658097711785492504343953926634992332820282019728792003956564819949n;function Tt(e){let t=10n,n=80n,r=wt,i=e*e%r*e%r,a=mt(mt(i,xt,r)*i%r,bt,r)*e%r,o=mt(a,Ct,r)*a%r,s=mt(o,t,r)*o%r,c=mt(s,20n,r)*s%r,l=mt(c,40n,r)*c%r;return{pow_p_5_8:mt(mt(mt(mt(l,n,r)*l%r,n,r)*l%r,t,r)*o%r,xt,r)*e%r,b2:i}}function Et(e){return e[0]&=248,e[31]&=127,e[31]|=64,e}var Dt=/* @__PURE__ */ (()=>{let e=wt;return yt({P:e,type:`x25519`,powPminus2:t=>{let{pow_p_5_8:n,b2:r}=Tt(t);return pt(mt(n,St,e)*r,e)},adjustScalarBytes:Et})})(),Ot=class extends ke{constructor(e){super(),Object.defineProperty(this,"_rawKey",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_key",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._rawKey=j(e)}async seal(e,t,n){await this._setupKey();let r={name:`AES-GCM`,iv:j(e),additionalData:j(n)};return await this._api.encrypt(r,this._key,j(t))}async open(e,t,n){await this._setupKey();let r={name:`AES-GCM`,iv:j(e),additionalData:j(n)};return await this._api.decrypt(r,this._key,j(t))}async _setupKey(){if(this._key!==void 0)return;await this._setup();let e=await this._importKey(this._rawKey);new Uint8Array(this._rawKey).fill(0),this._key=e}async _importKey(e){return await this._api.importKey(`raw`,e,{name:`AES-GCM`},!0,tt)}},kt=class{constructor(){Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:1}),Object.defineProperty(this,"keySize",{enumerable:!0,configurable:!0,writable:!0,value:16}),Object.defineProperty(this,"nonceSize",{enumerable:!0,configurable:!0,writable:!0,value:12}),Object.defineProperty(this,"tagSize",{enumerable:!0,configurable:!0,writable:!0,value:16})}createEncryptionContext(e){return new Ot(e)}},At=new Uint8Array([115,101,99]),jt=class{constructor(e,t){Object.defineProperty(this,"exporterSecret",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_kdf",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._kdf=e,this.exporterSecret=t}seal(e,t){return Promise.reject(new Te(`Not supported`))}open(e,t){return Promise.reject(new Te(`Not supported`))}async export(e,t){let n=j(e);if(n.byteLength>8192)throw new he(`Too long exporter context`);try{return await this._kdf.labeledExpand(this.exporterSecret,At,new Uint8Array(n),t)}catch(e){throw new be(e)}}},Mt=class extends jt{},Nt=class extends jt{constructor(e,t,n){super(e,t),Object.defineProperty(this,"enc",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.enc=n}},Pt=class extends jt{constructor(e,t){super(e,t.exporterSecret),Object.defineProperty(this,"_ctx",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this._ctx={key:t.aead.createEncryptionContext(t.key),baseNonce:t.baseNonce,seq:t.seq}}computeNonce(e){let t=Ie(e.seq,e.baseNonce.byteLength);return He(e.baseNonce,t).buffer}incrementSeq(e){if(e.seq>2**53-1)throw new Ce(`Message limit reached`);e.seq+=1}},Ft=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},It=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},Lt,Rt=class{constructor(){Lt.set(this,Promise.resolve())}async lock(){let e,t=new Promise(t=>{e=t}),n=Ft(this,Lt,`f`);return It(this,Lt,t,`f`),await n,e}};Lt=/* @__PURE__ */ new WeakMap;var zt=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},Bt=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},Vt,Ht=class extends Pt{constructor(){super(...arguments),Vt.set(this,void 0)}async open(e,t=A.buffer){Bt(this,Vt,zt(this,Vt,`f`)??new Rt,`f`);let n=await zt(this,Vt,`f`).lock(),r;try{r=await this._ctx.key.open(this.computeNonce(this._ctx),j(e),j(t))}catch(e){throw new Se(e)}finally{n()}return this.incrementSeq(this._ctx),r}};Vt=/* @__PURE__ */ new WeakMap;var Ut=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},Wt=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},Gt,Kt=class extends Pt{constructor(e,t,n){super(e,t),Object.defineProperty(this,"enc",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Gt.set(this,void 0),this.enc=n}async seal(e,t=A.buffer){Wt(this,Gt,Ut(this,Gt,`f`)??new Rt,`f`);let n=await Ut(this,Gt,`f`).lock(),r;try{r=await this._ctx.key.seal(this.computeNonce(this._ctx),j(e),j(t))}catch(e){throw new xe(e)}finally{n()}return this.incrementSeq(this._ctx),r}};Gt=/* @__PURE__ */ new WeakMap;function qt(e){if(`auth`in e&&e.auth===!1)throw new Te(`Auth and AuthPSK modes are not supported by this KEM`)}var Jt=new Uint8Array([98,97,115,101,95,110,111,110,99,101]),Yt=new Uint8Array([101,120,112]),Xt=new Uint8Array([105,110,102,111,95,104,97,115,104]),Zt=new Uint8Array([107,101,121]),Qt=new Uint8Array([112,115,107,95,105,100,95,104,97,115,104]),$t=new Uint8Array([115,101,99,114,101,116]),en=new Uint8Array([72,80,75,69,0,0,0,0,0,0]),tn=class extends ke{constructor(e){if(super(),Object.defineProperty(this,"_kem",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_kdf",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_aead",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"_suiteId",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),typeof e.kem==`number`)throw new he(`KemId cannot be used`);if(this._kem=e.kem,typeof e.kdf==`number`)throw new he(`KdfId cannot be used`);if(this._kdf=e.kdf,typeof e.aead==`number`)throw new he(`AeadId cannot be used`);this._aead=e.aead,this._suiteId=new Uint8Array(en),this._suiteId.set(Ie(this._kem.id,2),4),this._suiteId.set(Ie(this._kdf.id,2),6),this._suiteId.set(Ie(this._aead.id,2),8),this._kdf.init(this._suiteId)}get kem(){return this._kem}get kdf(){return this._kdf}get aead(){return this._aead}async createSenderContext(e){e.senderKey!==void 0&&qt(this._kem),this._validateInputLength(e),await this._setup();let t=await this._kem.encap(e),n=(e.psk===void 0?0:1)|(e.senderKey===void 0?0:2);return await this._keyScheduleS(n,t.sharedSecret,t.enc,e)}async createRecipientContext(e){e.senderPublicKey!==void 0&&qt(this._kem),this._validateInputLength(e),await this._setup();let t=await this._kem.decap(e),n=(e.psk===void 0?0:1)|(e.senderPublicKey===void 0?0:2);return await this._keyScheduleR(n,t,e)}async seal(e,t,n=A.buffer){let r=await this.createSenderContext(e);return{ct:await r.seal(t,n),enc:r.enc}}async open(e,t,n=A.buffer){return await(await this.createRecipientContext(e)).open(t,n)}async _keySchedule(e,t,n){let r=n.psk===void 0?A:We(n.psk.id),i=await this._kdf.labeledExtract(A,Qt,r),a=n.info===void 0?A:We(n.info),o=await this._kdf.labeledExtract(A,Xt,a),s=Le(new Uint8Array([e]),new Uint8Array(i),new Uint8Array(o)),c=n.psk===void 0?A:We(n.psk.key),l=this._kdf.buildLabeledIkm($t,c),u=this._kdf.buildLabeledInfo(Yt,s,this._kdf.hashSize),d=await this._kdf.extractAndExpand(t,l,u,this._kdf.hashSize);if(this._aead.id===65535)return{aead:this._aead,exporterSecret:d};let f=this._kdf.buildLabeledInfo(Zt,s,this._aead.keySize),p=await this._kdf.extractAndExpand(t,l,f,this._aead.keySize),m=this._kdf.buildLabeledInfo(Jt,s,this._aead.nonceSize),h=await this._kdf.extractAndExpand(t,l,m,this._aead.nonceSize);return{aead:this._aead,exporterSecret:d,key:p,baseNonce:new Uint8Array(h),seq:0}}async _keyScheduleS(e,t,n,r){let i=await this._keySchedule(e,t,r);return i.key===void 0?new Nt(this._kdf,i.exporterSecret,n):new Kt(this._kdf,i,n)}async _keyScheduleR(e,t,n){let r=await this._keySchedule(e,t,n);return r.key===void 0?new Mt(this._kdf,r.exporterSecret):new Ht(this._kdf,r)}_validateInputLength(e){if(e.info!==void 0&&e.info.byteLength>268435456)throw new he(`Too long info`);if(e.psk!==void 0){if(e.psk.key.byteLength<32)throw new he(`PSK must have at least 32 bytes`);if(e.psk.key.byteLength>8192)throw new he(`Too long psk.key`);if(e.psk.id.byteLength>8192)throw new he(`Too long psk.id`)}}},nn=class extends tn{},rn=class extends Ke{},an=class extends Ke{},on=class extends et{constructor(e){super(`X25519`,32,Dt,e)}derive(e,t){try{return Promise.resolve(this._curve.getSharedSecret(e,t))}catch(e){return Promise.reject(new ge(e))}}},sn=class extends Ye{constructor(){let e=new an;super(32,new on(e),e),Object.defineProperty(this,"id",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"secretSize",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"encSize",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"publicKeySize",{enumerable:!0,configurable:!0,writable:!0,value:32}),Object.defineProperty(this,"privateKeySize",{enumerable:!0,configurable:!0,writable:!0,value:32})}};function cn(e,t){let n=/* @__PURE__ */ new Map;for(let r=0;r<e.length;r++){let i=e[r],a=t(i,r,e);n.has(a)||n.set(a,i)}return Array.from(n.values())}var ln=typeof globalThis==`object`&&globalThis||typeof window==`object`&&window||typeof self==`object`&&self||typeof global==`object`&&global||(function(){return this})(),un=ln.DOMException===void 0?Error:ln.DOMException,dn=class extends un{constructor(e=`The operation was aborted`){super(e)}};function fn(e,{signal:t}={}){return new Promise((n,r)=>{let i=()=>{r(new dn)},a=()=>{clearTimeout(o),i()};if(t?.aborted)return i();let o=setTimeout(()=>{t?.removeEventListener(`abort`,a),n()},e);t?.addEventListener(`abort`,a,{once:!0})})}


// @__NO_SIDE_EFFECTS__
function pn(e){let t=/* @__PURE__ */ Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var M={},mn=[],hn=()=>{},gn=()=>!1,_n=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),vn=e=>e.startsWith(`onUpdate:`),N=Object.assign,yn=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},bn=Object.prototype.hasOwnProperty,P=(e,t)=>bn.call(e,t),F=Array.isArray,xn=e=>Dn(e)===`[object Map]`,Sn=e=>Dn(e)===`[object Set]`,Cn=e=>Dn(e)===`[object Date]`,I=e=>typeof e==`function`,L=e=>typeof e==`string`,wn=e=>typeof e==`symbol`,R=e=>typeof e==`object`&&!!e,Tn=e=>(R(e)||I(e))&&I(e.then)&&I(e.catch),En=Object.prototype.toString,Dn=e=>En.call(e),On=e=>Dn(e).slice(8,-1),kn=e=>Dn(e)===`[object Object]`,An=e=>L(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,jn=/* @__PURE__ */ pn(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),Mn=e=>{let t=/* @__PURE__ */ Object.create(null);return(n=>t[n]||(t[n]=e(n)))},Nn=/-\w/g,z=/* @__PURE__ */ Mn(e=>e.replace(Nn,e=>e.slice(1).toUpperCase())),Pn=/\B([A-Z])/g,Fn=/* @__PURE__ */ Mn(e=>e.replace(Pn,`-$1`).toLowerCase()),In=/* @__PURE__ */ Mn(e=>e.charAt(0).toUpperCase()+e.slice(1)),Ln=/* @__PURE__ */ Mn(e=>e?`on${In(e)}`:``),B=(e,t)=>!Object.is(e,t),Rn=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},zn=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},Bn=e=>{let t=parseFloat(e);return isNaN(t)?e:t},Vn=e=>{let t=L(e)?Number(e):NaN;return isNaN(t)?e:t},Hn,Un=()=>Hn||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function Wn(e){if(F(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=L(r)?Jn(r):Wn(r);if(i)for(let e in i)t[e]=i[e]}return t}if(L(e)||R(e))return e}var Gn=/;(?![^(]*\))/g,Kn=/:([^]+)/,qn=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Jn(e){let t={};return e.replace(qn,e=>e.startsWith(`/*`)?``:e).split(Gn).forEach(e=>{if(e){let n=e.split(Kn);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function Yn(e){let t=``;if(L(e))t=e;else if(F(e))for(let n=0;n<e.length;n++){let r=Yn(e[n]);r&&(t+=r+` `)}else if(R(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var Xn=/* @__PURE__ */ pn(`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`);function Zn(e){return!!e||e===``}function Qn(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=nr(e[i],t[i],n);return r}function $n(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&nr(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function er(e,t,n){let r=xn(e),i=xn(t);if(r||i||(r=Sn(e),i=Sn(t),r||i))return r&&i?$n(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=e.hasOwnProperty(r),a=t.hasOwnProperty(r);if(i&&!a||!i&&a||!nr(e[r],t[r],n))return!1}return String(e)===String(t)}function tr(e,t,n,r){n||=[/* @__PURE__ */ new Map,/* @__PURE__ */ new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function nr(e,t,n){if(e===t)return!0;let r=Cn(e),i=Cn(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=wn(e),i=wn(t),r||i?e===t:(r=F(e),i=F(t),r||i?r&&i?tr(e,t,n,Qn):!1:(r=R(e),i=R(t),r||i?!r||!i?!1:tr(e,t,n,er):String(e)===String(t))))}function rr(e,t){return e.findIndex(e=>nr(e,t))}var ir=e=>!!(e&&e.__v_isRef===!0),ar=e=>L(e)?e:e==null?``:F(e)||R(e)&&(e.toString===En||!I(e.toString))?ir(e)?ar(e.value):JSON.stringify(e,or,2):String(e),or=(e,t)=>ir(t)?or(e,t.value):xn(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[sr(t,r)+` =>`]=n,e),{})}:Sn(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>sr(e))}:wn(t)?sr(t):R(t)&&!F(t)&&!kn(t)?String(t):t,sr=(e,t=``)=>wn(e)?`Symbol(${e.description??t})`:e,V,cr=class{constructor(e=!1){


this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&V&&(V.active?(this.parent=V,this.index=(V.scopes||(V.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=V;try{return V=this,e()}finally{V=t}}}on(){++this._on===1&&(this.prevScope=V,V=this)}off(){if(this._on>0&&--this._on===0){if(V===this)V=this.prevScope;else{let e=V;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function lr(e){return new cr(e)}function ur(){return V}function dr(e,t=!1){V&&(V.active?V.cleanups.push(e):e())}var H,fr=/* @__PURE__ */ new WeakSet,pr=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,V&&(V.active?V.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,fr.has(this)&&(fr.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||_r(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ar(this),br(this);let e=H,t=Er;H=this,Er=!0;try{return this.fn()}finally{xr(this),H=e,Er=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)wr(e);this.deps=this.depsTail=void 0,Ar(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?fr.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Sr(this)&&this.run()}get dirty(){return Sr(this)}},mr=0,hr,gr;function _r(e,t=!1){e.flags|=8,t?(e.next=gr,gr=e):(e.next=hr,hr=e)}function vr(){mr++}function yr(){if(--mr>0)return;if(gr){let e=gr;for(gr=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;hr;){let t=hr;for(hr=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function br(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function xr(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),wr(r),Tr(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Sr(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Cr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Cr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===jr)||(e.globalVersion=jr,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Sr(e))))return;e.flags|=2;let t=e.dep,n=H,r=Er;H=e,Er=!0;try{br(e);let n=e.fn(e._value);(t.version===0||B(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{H=n,Er=r,xr(e),e.flags&=-3}}function wr(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)wr(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Tr(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Er=!0,Dr=[];function Or(){Dr.push(Er),Er=!1}function kr(){let e=Dr.pop();Er=e===void 0||e}function Ar(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=H;H=void 0;try{t()}finally{H=e}}}var jr=0,Mr=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Nr=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!H||!Er||H===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==H)t=this.activeLink=new Mr(H,this),H.deps?(t.prevDep=H.depsTail,H.depsTail.nextDep=t,H.depsTail=t):H.deps=H.depsTail=t,Pr(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=H.depsTail,t.nextDep=void 0,H.depsTail.nextDep=t,H.depsTail=t,H.deps===t&&(H.deps=e)}return t}trigger(e){this.version++,jr++,this.notify(e)}notify(e){vr();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{yr()}}};function Pr(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)Pr(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Fr=/* @__PURE__ */ new WeakMap,Ir=/* @__PURE__ */ Symbol(``),Lr=/* @__PURE__ */ Symbol(``),Rr=/* @__PURE__ */ Symbol(``);function U(e,t,n){if(Er&&H){let t=Fr.get(e);t||Fr.set(e,t=/* @__PURE__ */ new Map);let r=t.get(n);r||(t.set(n,r=new Nr),r.map=t,r.key=n),r.track()}}function zr(e,t,n,r,i,a){let o=Fr.get(e);if(!o){jr++;return}let s=e=>{e&&e.trigger()};if(vr(),t===`clear`)o.forEach(s);else{let i=F(e),a=i&&An(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===Rr||!wn(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(Rr)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(Ir)),xn(e)&&s(o.get(Lr)));break;case`delete`:i||(s(o.get(Ir)),xn(e)&&s(o.get(Lr)));break;case`set`:xn(e)&&s(o.get(Ir))}}yr()}function Br(e,t){let n=Fr.get(e);return n&&n.get(t)}function Vr(e){let t=/* @__PURE__ */ W(e);return t===e||(U(t,`iterate`,Rr),/* @__PURE__ */ Ai(e))?t:/* @__PURE__ */ ki(e)?/* @__PURE__ */ Oi(e)?t.map(e=>Pi(Ni(e))):t.map(Pi):t.map(Ni)}function Hr(e){return U(e=/* @__PURE__ */ W(e),`iterate`,Rr),e}function Ur(e,t){return/* @__PURE__ */ ki(e)?Pi(/* @__PURE__ */ Oi(e)?Ni(t):t):Ni(t)}var Wr={__proto__:null,[Symbol.iterator](){return Gr(this,Symbol.iterator,e=>Ur(this,e))},concat(...e){return Vr(this).concat(...e.map(e=>F(e)?Vr(e):e))},entries(){return Gr(this,`entries`,e=>(e[1]=Ur(this,e[1]),e))},every(e,t){return Jr(this,`every`,e,t,void 0,arguments)},filter(e,t){return Jr(this,`filter`,e,t,e=>e.map(e=>Ur(this,e)),arguments)},find(e,t){return Jr(this,`find`,e,t,e=>Ur(this,e),arguments)},findIndex(e,t){return Jr(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return Jr(this,`findLast`,e,t,e=>Ur(this,e),arguments)},findLastIndex(e,t){return Jr(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return Jr(this,`forEach`,e,t,void 0,arguments)},includes(...e){return Xr(this,`includes`,e)},indexOf(...e){return Xr(this,`indexOf`,e)},join(e){return Vr(this).join(e)},lastIndexOf(...e){return Xr(this,`lastIndexOf`,e)},map(e,t){return Jr(this,`map`,e,t,void 0,arguments)},pop(){return Zr(this,`pop`)},push(...e){return Zr(this,`push`,e)},reduce(e,...t){return Yr(this,`reduce`,e,t)},reduceRight(e,...t){return Yr(this,`reduceRight`,e,t)},shift(){return Zr(this,`shift`)},some(e,t){return Jr(this,`some`,e,t,void 0,arguments)},splice(...e){return Zr(this,`splice`,e)},toReversed(){return Vr(this).toReversed()},toSorted(e){return Vr(this).toSorted(e)},toSpliced(...e){return Vr(this).toSpliced(...e)},unshift(...e){return Zr(this,`unshift`,e)},values(){return Gr(this,`values`,e=>Ur(this,e))}};function Gr(e,t,n){let r=Hr(e),i=r[t],a=i.call(r);if(r!==e&&!/* @__PURE__ */ Ai(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>Kr(a.next(),n),i!==qr[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>Kr(a._next(),n)}return a}function Kr(e,t){return e.done||(e.value=t(e.value)),e}var qr=Array.prototype;function Jr(e,t,n,r,i,a){let o=Hr(e),s=o!==e&&!/* @__PURE__ */ Ai(e),c=o[t];if(c!==qr[t]){let t=c.apply(e,a);return s?Ni(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,Ur(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function Yr(e,t,n,r){let i=Hr(e),a=i!==e&&!/* @__PURE__ */ Ai(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=Ur(e,t)),n.call(this,t,Ur(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?Ur(e,c):c}function Xr(e,t,n){let r=/* @__PURE__ */ W(e);U(r,`iterate`,Rr);let i=r[t](...n);return(i===-1||i===!1)&&/* @__PURE__ */ ji(n[0])?(n[0]=/* @__PURE__ */ W(n[0]),r[t](...n)):i}function Zr(e,t,n=[]){Or(),vr();let r=(/* @__PURE__ */ W(e))[t].apply(e,n);return yr(),kr(),r}var Qr=/* @__PURE__ */ pn(`__proto__,__v_isRef,__isVue`),$r=/* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(wn));function ei(e){wn(e)||(e=String(e));let t=/* @__PURE__ */ W(this);return U(t,`has`,e),t.hasOwnProperty(e)}var ti=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?xi:bi:i?yi:vi).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=F(e);if(!r){let e;if(a&&(e=Wr[t]))return e;if(t===`hasOwnProperty`)return ei}let o=Reflect.get(e,t,/* @__PURE__ */ G(e)?e:n);if((wn(t)?$r.has(t):Qr(t))||(r||U(e,`get`,t),i))return o;if(/* @__PURE__ */ G(o)){let e=a&&An(t)?o:o.value;return r&&R(e)?/* @__PURE__ */ Ti(e):e}return R(o)?r?/* @__PURE__ */ Ti(o):/* @__PURE__ */ Ci(o):o}},ni=class extends ti{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=F(e)&&An(t);if(!this._isShallow){let e=/* @__PURE__ */ ki(i);if(!/* @__PURE__ */ Ai(n)&&!/* @__PURE__ */ ki(n)&&(i=/* @__PURE__ */ W(i),n=/* @__PURE__ */ W(n)),!a&&/* @__PURE__ */ G(i)&&!/* @__PURE__ */ G(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:P(e,t),s=Reflect.set(e,t,n,/* @__PURE__ */ G(e)?e:r);return e===/* @__PURE__ */ W(r)&&s&&(o?B(n,i)&&zr(e,`set`,t,n,i):zr(e,`add`,t,n)),s}deleteProperty(e,t){let n=P(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&zr(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return wn(t)&&$r.has(t)||U(e,`has`,t),n}ownKeys(e){return U(e,`iterate`,F(e)?`length`:Ir),Reflect.ownKeys(e)}},ri=class extends ti{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},ii=/* @__PURE__ */ new ni,ai=/* @__PURE__ */ new ri,oi=/* @__PURE__ */ new ni(!0),si=/* @__PURE__ */ new ri(!0),ci=e=>e,li=e=>Reflect.getPrototypeOf(e);function ui(e,t,n){return function(...r){let i=this.__v_raw,a=/* @__PURE__ */ W(i),o=xn(a),s=e===`entries`||e===Symbol.iterator&&o,c=e===`keys`&&o,l=i[e](...r),u=n?ci:t?Pi:Ni;return!t&&U(a,`iterate`,c?Lr:Ir),N(Object.create(l),{next(){let{value:e,done:t}=l.next();return t?{value:e,done:t}:{value:s?[u(e[0]),u(e[1])]:u(e),done:t}}})}}function di(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function fi(e,t){let n={get(n){let r=this.__v_raw,i=/* @__PURE__ */ W(r),a=/* @__PURE__ */ W(n);e||(B(n,a)&&U(i,`get`,n),U(i,`get`,a));let{has:o}=li(i),s=t?ci:e?Pi:Ni;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&U(/* @__PURE__ */ W(t),`iterate`,Ir),t.size},has(t){let n=this.__v_raw,r=/* @__PURE__ */ W(n),i=/* @__PURE__ */ W(t);return e||(B(t,i)&&U(r,`has`,t),U(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=/* @__PURE__ */ W(a),s=t?ci:e?Pi:Ni;return!e&&U(o,`iterate`,Ir),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return N(n,e?{add:di(`add`),set:di(`set`),delete:di(`delete`),clear:di(`clear`)}:{add(e){let n=/* @__PURE__ */ W(this),r=li(n),i=/* @__PURE__ */ W(e),a=!t&&!/* @__PURE__ */ Ai(e)&&!/* @__PURE__ */ ki(e)?i:e;return r.has.call(n,a)||B(e,a)&&r.has.call(n,e)||B(i,a)&&r.has.call(n,i)||(n.add(a),zr(n,`add`,a,a)),this},set(e,n){t||/* @__PURE__ */ Ai(n)||/* @__PURE__ */ ki(n)||(n=/* @__PURE__ */ W(n));let r=/* @__PURE__ */ W(this),{has:i,get:a}=li(r),o=i.call(r,e);o||=(e=/* @__PURE__ */ W(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?B(n,s)&&zr(r,`set`,e,n,s):zr(r,`add`,e,n),this},delete(e){let t=/* @__PURE__ */ W(this),{has:n,get:r}=li(t),i=n.call(t,e);i||=(e=/* @__PURE__ */ W(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&zr(t,`delete`,e,void 0,a),o},clear(){let e=/* @__PURE__ */ W(this),t=e.size!==0,n=e.clear();return t&&zr(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=ui(r,e,t)}),n}function pi(e,t){let n=fi(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(P(n,i)&&i in r?n:r,i,a)}var mi={get:/* @__PURE__ */ pi(!1,!1)},hi={get:/* @__PURE__ */ pi(!1,!0)},gi={get:/* @__PURE__ */ pi(!0,!1)},_i={get:/* @__PURE__ */ pi(!0,!0)},vi=/* @__PURE__ */ new WeakMap,yi=/* @__PURE__ */ new WeakMap,bi=/* @__PURE__ */ new WeakMap,xi=/* @__PURE__ */ new WeakMap;function Si(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}// @__NO_SIDE_EFFECTS__
function Ci(e){return/* @__PURE__ */ ki(e)?e:Di(e,!1,ii,mi,vi)}// @__NO_SIDE_EFFECTS__
function wi(e){return Di(e,!1,oi,hi,yi)}// @__NO_SIDE_EFFECTS__
function Ti(e){return Di(e,!0,ai,gi,bi)}// @__NO_SIDE_EFFECTS__
function Ei(e){return Di(e,!0,si,_i,xi)}function Di(e,t,n,r,i){if(!R(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=Si(On(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}// @__NO_SIDE_EFFECTS__
function Oi(e){return/* @__PURE__ */ ki(e)?/* @__PURE__ */ Oi(e.__v_raw):!!(e&&e.__v_isReactive)}// @__NO_SIDE_EFFECTS__
function ki(e){return!!(e&&e.__v_isReadonly)}// @__NO_SIDE_EFFECTS__
function Ai(e){return!!(e&&e.__v_isShallow)}// @__NO_SIDE_EFFECTS__
function ji(e){return e?!!e.__v_raw:!1}// @__NO_SIDE_EFFECTS__
function W(e){let t=e&&e.__v_raw;return t?/* @__PURE__ */ W(t):e}function Mi(e){return!P(e,`__v_skip`)&&Object.isExtensible(e)&&zn(e,`__v_skip`,!0),e}var Ni=e=>R(e)?/* @__PURE__ */ Ci(e):e,Pi=e=>R(e)?/* @__PURE__ */ Ti(e):e;// @__NO_SIDE_EFFECTS__
function G(e){return e?e.__v_isRef===!0:!1}// @__NO_SIDE_EFFECTS__
function Fi(e){return Ii(e,!1)}// @__NO_SIDE_EFFECTS__
function K(e){return Ii(e,!0)}function Ii(e,t){return/* @__PURE__ */ G(e)?e:new Li(e,t)}var Li=class{constructor(e,t){this.dep=new Nr,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:/* @__PURE__ */ W(e),this._value=t?e:Ni(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||/* @__PURE__ */ Ai(e)||/* @__PURE__ */ ki(e);e=n?e:/* @__PURE__ */ W(e),B(e,t)&&(this._rawValue=e,this._value=n?e:Ni(e),this.dep.trigger())}};function Ri(e){e.dep&&e.dep.trigger()}function zi(e){return/* @__PURE__ */ G(e)?e.value:e}function q(e){return I(e)?e():zi(e)}var Bi={get:(e,t,n)=>t===`__v_raw`?e:zi(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return/* @__PURE__ */ G(i)&&!/* @__PURE__ */ G(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function Vi(e){return/* @__PURE__ */ Oi(e)?e:new Proxy(e,Bi)}var Hi=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new Nr,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function Ui(e){return new Hi(e)}// @__NO_SIDE_EFFECTS__
function Wi(e){let t=F(e)?Array(e.length):{};for(let n in e)t[n]=Ji(e,n);return t}var Gi=class{constructor(e,t,n){this._object=e,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0,this._key=wn(t)?t:String(t),this._raw=/* @__PURE__ */ W(e);let r=!0,i=e;if(!F(e)||wn(this._key)||!An(this._key))do r=!/* @__PURE__ */ ji(i)||/* @__PURE__ */ Ai(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=zi(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&/* @__PURE__ */ G(this._raw[this._key])){let t=this._object[this._key];if(/* @__PURE__ */ G(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return Br(this._raw,this._key)}},Ki=class{constructor(e){this._getter=e,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}};// @__NO_SIDE_EFFECTS__
function qi(e,t,n){return/* @__PURE__ */ G(e)?e:I(e)?new Ki(e):R(e)&&arguments.length>1?Ji(e,t,n):/* @__PURE__ */ Fi(e)}function Ji(e,t,n){return new Gi(e,t,n)}var Yi=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Nr(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=jr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&H!==this)return _r(this,!0),!0}get value(){let e=this.dep.track();return Cr(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};// @__NO_SIDE_EFFECTS__
function Xi(e,t,n=!1){let r,i;return I(e)?r=e:(r=e.get,i=e.set),new Yi(r,i,n)}var Zi={},Qi=/* @__PURE__ */ new WeakMap,$i=void 0;function ea(e,t=!1,n=$i){if(n){let t=Qi.get(n);t||Qi.set(n,t=[]),t.push(e)}}function ta(e,t,n=M){let{immediate:r,deep:i,once:a,scheduler:o,augmentJob:s,call:c}=n,l=e=>i?e:/* @__PURE__ */ Ai(e)||i===!1||i===0?na(e,1):na(e),u,d,f,p,m=!1,h=!1;if(/* @__PURE__ */ G(e)?(d=()=>e.value,m=/* @__PURE__ */ Ai(e)):/* @__PURE__ */ Oi(e)?(d=()=>l(e),m=!0):F(e)?(h=!0,m=e.some(e=>/* @__PURE__ */ Oi(e)||/* @__PURE__ */ Ai(e)),d=()=>e.map(e=>{if(/* @__PURE__ */ G(e))return e.value;if(/* @__PURE__ */ Oi(e))return l(e);if(I(e))return c?c(e,2):e()})):d=I(e)?t?c?()=>c(e,2):e:()=>{if(f){Or();try{f()}finally{kr()}}let t=$i;$i=u;try{return c?c(e,3,[p]):e(p)}finally{$i=t}}:hn,t&&i){let e=d,t=i===!0?1/0:i;d=()=>na(e(),t)}let g=ur(),_=()=>{u.stop(),g&&g.active&&yn(g.effects,u)};if(a&&t){let e=t;t=(...t)=>{try{return e(...t)}finally{_()}}}let v=h?Array(e.length).fill(Zi):Zi,y=e=>{if(u.flags&1&&(u.dirty||e)){if(t){let n=u.run();if(e||i||m||(h?n.some((e,t)=>B(e,v[t])):B(n,v))){let e=$i;Or();try{f&&f(),$i=u;let e=[n,v===Zi?void 0:h&&v[0]===Zi?[]:v,p];v=n,c?c(t,3,e):t(...e)}finally{$i=e,kr()}}}else u.run()}};return s&&s(y),u=new pr(d),u.scheduler=o?()=>o(y,!1):y,p=e=>ea(e,!1,u),f=u.onStop=()=>{let e=Qi.get(u);if(e){if(c)c(e,4);else for(let t of e)t();Qi.delete(u)}},t?r?y(!0):v=u.run():o?o(y.bind(null,!0),!0):u.run(),_.pause=u.pause.bind(u),_.resume=u.resume.bind(u),_.stop=_,_}function na(e,t=1/0,n){if(t<=0||!R(e)||e.__v_skip||(n||=/* @__PURE__ */ new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,/* @__PURE__ */ G(e))na(e.value,t,n);else if(F(e))for(let r=0;r<e.length;r++)na(e[r],t,n);else if(Sn(e)||xn(e))e.forEach(e=>{na(e,t,n)});else if(kn(e)){for(let r in e)na(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&na(e[r],t,n)}return e}


function ra(e,t,n,r){try{return r?e(...r):e()}catch(e){aa(e,t,n)}}function ia(e,t,n,r){if(I(e)){let i=ra(e,t,n,r);return i&&Tn(i)&&i.catch(e=>{aa(e,t,n,void 0,!0)}),i}if(F(e)){let i=[];for(let a=0;a<e.length;a++)i.push(ia(e[a],t,n,r));return i}}function aa(e,t,n,r=!0,i=!1){let a=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||M;if(t){let r=t.parent,a=t.proxy,s=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t&&!r.isUnmounted&&(!i||r.scope.active)){for(let n=0;n<t.length;n++)if(t[n](e,a,s)===!1)return}r=r.parent}if(o){Or(),ra(o,null,10,[e,a,s]),kr();return}}oa(e,n,a,r,s)}function oa(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var sa=[],ca=-1,la=[],ua=null,da=0,fa=/* @__PURE__ */ Promise.resolve(),pa=null;function ma(e){let t=pa||fa;return e?t.then(this?e.bind(this):e):t}function ha(e){let t=ca+1,n=sa.length;for(;t<n;){let r=t+n>>>1,i=sa[r],a=Ca(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function ga(e){if(!(e.flags&1)){let t=Ca(e),n=sa[sa.length-1];!n||!(e.flags&2)&&t>=Ca(n)?sa.push(e):sa.splice(ha(t),0,e),e.flags|=1,_a()}}function _a(){pa||=fa.then(wa)}function va(e){if(!F(e))ua&&e.id===-1?ua.splice(da+1,0,e):e.flags&1||(la.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)la.push(e[t]);_a()}function ya(e,t,n,r=ca+1){for(;r<sa.length;r++){let n=sa[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;sa.splice(r,1),r=e?r-1:ca,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function ba(e,t,n=0){if(la.length){let e=la,r=0;if(t){e=[];for(let i=0;i<la.length;i++){let a=la[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?la[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>Ca(e)-Ca(t));if(la.length=r,ua){for(let e=0;e<i.length;e++)ua.push(i[e]);return}for(ua=i,da=0;da<ua.length;da++){let e=ua[da];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}ua=null,da=0}}var xa=!1;function Sa(e,t){if(xa){e();return}let n=t===void 0?void 0:new Set(la);e(),xa=!0;try{ya(void 0,t),ba(void 0,n,t)}finally{xa=!1}}var Ca=e=>e.id==null?e.flags&2?-1:1/0:e.id;function wa(e){try{for(ca=0;ca<sa.length;ca++){let e=sa[ca];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ra(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;ca<sa.length;ca++){let e=sa[ca];e&&(e.flags&=-2)}ca=-1,sa.length=0,ba(e),pa=null,(sa.length||la.length)&&wa(e)}}var J=null,Ta=null;function Ea(e){let t=J;return J=e,Ta=e&&e.type.__scopeId||null,t}function Da(e,t=J,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&xc(-1);let i=Ea(t),a=gc.length,o;try{o=e(...n)}finally{for(let e=gc.length;e>a;e--)yc();Ea(i),r._d&&xc(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Oa(e,t){if(J===null)return e;let n=ol(J),r=e.dirs||=[];for(let e=0;e<t.length;e++){let[i,a,o,s=M]=t[e];i&&(I(i)&&(i={mounted:i,updated:i}),i.deep&&na(a),r.push({dir:i,instance:n,value:a,oldValue:void 0,arg:o,modifiers:s}))}return e}function ka(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let s=0;s<a.length;s++){let c=a[s];o?c.oldValue=o[s].value:r===`mounted`&&c.oldValue!==void 0&&(c=N({},c,{oldValue:void 0}));let l=c.dir[r];l&&(Or(),ia(l,n,8,[e.el,c,i,t]),kr())}}function Aa(e,t){if(Gc){let n=Gc.provides,r=Gc.parent&&Gc.parent.provides;r===n&&(n=Gc.provides=Object.create(r)),n[e]=t}}function ja(e,t,n=!1){let r=Kc();if(r||Ss){let i=Ss?Ss._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&I(t)?t.call(r&&r.proxy):t}}function Ma(){return!!(Kc()||Ss)}var Na=/* @__PURE__ */ Symbol.for(`v-scx`),Pa=()=>ja(Na);function Fa(e,t){return Ra(e,null,t)}function Ia(e,t){return Ra(e,null,{flush:`sync`})}function La(e,t,n){return Ra(e,t,n)}function Ra(e,t,n=M){let{immediate:r,deep:i,flush:a,once:o}=n,s=N({},n),c=t&&r||!t&&a!==`post`,l;if(Qc){if(a===`sync`){let e=Pa();l=e.__watcherHandles||=[]}else if(!c){let e=()=>{};return e.stop=hn,e.resume=hn,e.pause=hn,e}}let u=Gc;s.call=(e,t,n)=>ia(e,u,t,n);let d=!1;a===`post`?s.scheduler=e=>{e.i=u,Y(e,u&&u.suspense)}:a!==`sync`&&(d=!0,s.scheduler=(e,t)=>{t?e():ga(e)}),s.augmentJob=e=>{t&&(e.flags|=4),d&&(e.flags|=2,u&&(e.id=u.uid,e.i=u))};let f=ta(e,t,s);return Qc&&(l?l.push(f):c&&f()),f}function za(e,t,n){let r=this.proxy,i=L(e)?e.includes(`.`)?Ba(r,e):()=>r[e]:e.bind(r,r),a;I(t)?a=t:(a=t.handler,n=t);let o=Yc(this),s=Ra(i,a.bind(r),n);return o(),s}function Ba(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Va=/* @__PURE__ */ new WeakMap,Ha=/* @__PURE__ */ Symbol(`_vte`),Ua=e=>e.__isTeleport,Wa=e=>e&&(e.disabled||e.disabled===``),Ga=e=>e&&(e.defer||e.defer===``),Ka=e=>typeof SVGElement<`u`&&e instanceof SVGElement,qa=e=>typeof MathMLElement==`function`&&e instanceof MathMLElement,Ja=(e,t)=>{let n=e&&e.to;return L(n)?t?t(n):null:n},Ya={name:`Teleport`,__isTeleport:!0,process(e,t,n,r,i,a,o,s,c,l){let{mc:u,pc:d,pbc:f,o:{insert:p,querySelector:m,createText:h,createComment:g,parentNode:_}}=l,v=Wa(t.props),{dynamicChildren:y}=t,b=(e,t,n)=>{e.shapeFlag&16&&u(e.children,t,n,i,a,o,s,c)},x=(e=t)=>{let n=Wa(e.props),r=e.target=Ja(e.props,m),a=eo(r,e,h,p);r&&(o!==`svg`&&Ka(r)?o=`svg`:o!==`mathml`&&qa(r)&&(o=`mathml`),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=/* @__PURE__ */ new Set)).add(r),n||(b(e,r,a),$a(e,!1)))},S=e=>{let t=()=>{if(Va.get(e)===t){if(Va.delete(e),Wa(e.props)){let t=_(e.el)||n;b(e,t,e.anchor),$a(e,!0)}x(e)}};Va.set(e,t),Y(t,a)};if(e==null){let e=t.el=h(``),i=t.anchor=h(``);if(p(e,n,r),p(i,n,r),Ga(t.props)||a&&a.pendingBranch){S(t);return}v&&(b(t,n,i),$a(t,!0)),x()}else{t.el=e.el;let r=t.anchor=e.anchor,u=Va.get(e);if(u){u.flags|=8,Va.delete(e),S(t);return}t.targetStart=e.targetStart;let p=t.target=e.target,h=t.targetAnchor=e.targetAnchor,g=Wa(e.props),_=g?n:p,b=g?r:h;if(o===`svg`||Ka(p)?o=`svg`:(o===`mathml`||qa(p))&&(o=`mathml`),y?(f(e.dynamicChildren,y,_,i,a,o,s),oc(e,t,!0)):c||d(e,t,_,b,i,a,o,s,!1),v)g?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):Xa(t,n,r,l,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let e=Ja(t.props,m);e&&(t.target=e,Xa(t,e,null,l,0))}else g&&Xa(t,p,h,l,1);$a(t,v)}},remove(e,t,n,{um:r,o:{remove:i}},a){let{shapeFlag:o,children:s,anchor:c,targetStart:l,targetAnchor:u,target:d,props:f}=e,p=Wa(f),m=a||!p,h=Va.get(e);if(h&&(h.flags|=8,Va.delete(e)),d&&(i(l),i(u)),a&&i(c),!h&&(p||d)&&o&16)for(let e=0;e<s.length;e++){let i=s[e];r(i,t,n,m,!!i.dynamicChildren)}},move:Xa,hydrate:Za};function Xa(e,t,n,{o:{insert:r},m:i},a=2){a===0&&(e.targetStart&&r(e.targetStart,t,n),r(e.targetAnchor,t,n),n=e.targetAnchor);let{el:o,anchor:s,shapeFlag:c,children:l,props:u}=e,d=a===2;if(d&&r(o,t,n),!Va.has(e)&&(!d||Wa(u))&&c&16)for(let e=0;e<l.length;e++)i(l[e],t,n,2);d&&r(s,t,n)}function Za(e,t,n,r,i,a,{o:{nextSibling:o,parentNode:s,querySelector:c,insert:l,createText:u}},d){function f(e,n){let r=n;for(;r;){if(r&&r.nodeType===8){if(r.data===`teleport start anchor`)t.targetStart=r;else if(r.data===`teleport anchor`){t.targetAnchor=r,e._lpa=t.targetAnchor&&o(t.targetAnchor);break}}r=o(r)}}function p(e,t){t.anchor=d(o(e),t,s(e),n,r,i,a)}let m=t.target=Ja(t.props,c),h=Wa(t.props);if(m){let c=m._lpa||m.firstChild;t.shapeFlag&16&&(h?(p(e,t),f(m,c),t.targetAnchor||eo(m,t,u,l,s(e)===m?e:null)):(t.anchor=o(e),f(m,c),t.targetAnchor||eo(m,t,u,l),d(c&&o(c),t,m,n,r,i,a))),$a(t,h)}else h&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}var Qa=Ya;function $a(e,t){let n=e.ctx;if(n&&n.ut){let r,i;for(t?(r=e.el,i=e.anchor):(r=e.targetStart,i=e.targetAnchor);r&&r!==i;)r.nodeType===1&&r.setAttribute(`data-v-owner`,n.uid),r=r.nextSibling;n.ut()}}function eo(e,t,n,r,i=null){let a=t.targetStart=n(``),o=t.targetAnchor=n(``);return a[Ha]=o,e&&(r(a,e,i),r(o,e,i)),o}var to=/* @__PURE__ */ Symbol(`_leaveCb`),no=/* @__PURE__ */ Symbol(`_enterCb`);function ro(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:/* @__PURE__ */ new Map};return Po(()=>{e.isMounted=!0}),Lo(()=>{e.isUnmounting=!0}),e}var io=[Function,Array],ao={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:io,onEnter:io,onAfterEnter:io,onEnterCancelled:io,onBeforeLeave:io,onLeave:io,onAfterLeave:io,onLeaveCancelled:io,onBeforeAppear:io,onAppear:io,onAfterAppear:io,onAppearCancelled:io},oo={name:`BaseTransition`,props:ao,setup(e,{slots:t}){let n=Kc(),r=ro();return()=>{let i=t.default&&ho(t.default(),!0),a=i&&i.length?so(i):n.subTree?Fc():void 0;if(!a)return;let o=/* @__PURE__ */ W(e),{mode:s}=o;if(r.isLeaving)return fo(a);let c=po(a);if(!c)return fo(a);let l=uo(c,o,r,n);c.type!==Z&&mo(c,l);let u=n.subTree&&po(n.subTree);if(u&&u.type!==Z&&!Ec(u,c)&&go(n.subTree)){let e=uo(u,o,r,n);if(mo(u,e),s===`out-in`&&c.type!==Z)return r.isLeaving=!0,e.afterLeave=()=>{if(r.isLeaving=!1,!(n.job.flags&8)){if(n.effect.flags&2){let e=()=>{n.job.flags&8||n.update()};e.i=n,ga(e)}else n.update()}delete e.afterLeave,u=void 0},fo(a);s===`in-out`&&c.type!==Z?e.delayLeave=(e,t,n)=>{let i=lo(r,u);i[String(u.key)]=u,e[to]=()=>{t(),e[to]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{n(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&=void 0;return a}}};function so(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==Z){t=n;break}}return t}var co=oo;function lo(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=/* @__PURE__ */ Object.create(null),n.set(t.type,r)),r}function uo(e,t,n,r){let{appear:i,mode:a,persisted:o=!1,onBeforeEnter:s,onEnter:c,onAfterEnter:l,onEnterCancelled:u,onBeforeLeave:d,onLeave:f,onAfterLeave:p,onLeaveCancelled:m,onBeforeAppear:h,onAppear:g,onAfterAppear:_,onAppearCancelled:v}=t,y=String(e.key),b=lo(n,e),x=(e,t)=>{e&&ia(e,r,9,t)},S=(e,t)=>{let n=t[1];x(e,t),F(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},C={mode:a,persisted:o,beforeEnter(t){let r=s;if(!n.isMounted){if(i)r=h||s;else return}t[to]&&t[to](!0);let a=b[y];if(a&&Ec(e,a)){let e=a.el[to];if(!e){let t=go(a);e=t&&t.el[to]}e&&e()}x(r,[t])},enter(t){if(b[y]===e)return;let r=c,a=l,o=u;if(!n.isMounted){if(i)r=g||c,a=_||l,o=v||u;else return}let s=!1;t[no]=e=>{s||(s=!0,x(e?o:a,[t]),C.delayedLeave&&C.delayedLeave(),t[no]=void 0)};let d=t[no].bind(null,!1);r?S(r,[t,d]):d()},leave(t,r){let i=String(e.key);if(t[no]&&t[no](!0),n.isUnmounting)return r();x(d,[t]);let a=!1;t[to]=n=>{a||(a=!0,r(),x(n?m:p,[t]),t[to]=void 0,b[i]===e&&delete b[i])};let o=t[to].bind(null,!1);b[i]=e,f?S(f,[t,o]):o()},clone(e){let i=uo(e,t,n,r);return i.afterLeave=()=>{C.afterLeave&&C.afterLeave()},i.delayLeave=(e,t,n)=>{C.delayLeave?C.delayLeave(e,t,n):n()},i.delayedLeave=()=>{C.delayedLeave&&C.delayedLeave()},i}};return C}function fo(e){if(Eo(e))return e=Nc(e),e.children=null,e}function po(e){if(!Eo(e))return Ua(e.type)&&e.children?so(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&I(n.default))return n.default()}}function mo(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;mo(Ua(n.type)&&po(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&mo(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===X&&F(e.children)){let n=As(e.children,!1);n&&mo(n,t)}}function ho(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===X?(o.patchFlag&128&&i++,r=r.concat(ho(o.children,t,s))):(t||o.type!==Z)&&r.push(s==null?o:Nc(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function go(e){if(e.component)return go(e.component.subTree);if(e.type===X){let t=F(e.children)&&As(e.children,!1);return t?go(t):void 0}if(e.type!==Z)return e}// @__NO_SIDE_EFFECTS__
function _o(e,t){return I(e)?/* @__PURE__ */ N({name:e.name},t,{setup:e}):e}function vo(){let e=Kc();return e?(e.appContext.config.idPrefix||`v`)+`-`+e.ids[0]+e.ids[1]++:``}function yo(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function bo(e){let t=Kc(),n=/* @__PURE__ */ K(null);if(t){let r=t.refs===M?t.refs={}:t.refs;Object.defineProperty(r,e,{enumerable:!0,get:()=>n.value,set:e=>n.value=e})}return n}function xo(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var So=/* @__PURE__ */ new WeakMap;function Co(e,t,n,r,i=!1){if(F(e)){e.forEach((e,a)=>Co(e,t&&(F(t)?t[a]:t),n,r,i));return}if(To(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Co(e,t,n,r.component.subTree);return}let a=r.shapeFlag&4?ol(r.component):r.el,o=i?null:a,{i:s,r:c}=e,l=t&&t.r,u=s.refs===M?s.refs={}:s.refs,d=s.setupState,f=/* @__PURE__ */ W(d),p=d===M?gn:e=>!xo(u,e)&&P(f,e),m=(e,t)=>!(t&&xo(u,t));if(l!=null&&l!==c){if(wo(t),L(l))u[l]=null,p(l)&&(d[l]=null);else if(/* @__PURE__ */ G(l)){let e=t;m(l,e.k)&&(l.value=null),e.k&&(u[e.k]=null)}}if(I(c))ra(c,s,12,[o,u]);else{let t=L(c),r=/* @__PURE__ */ G(c);if(t||r){let s=()=>{if(e.f){let n=t?p(c)?d[c]:u[c]:m(c)||!e.k?c.value:u[e.k];if(i)F(n)&&yn(n,a);else if(F(n))n.includes(a)||n.push(a);else if(t)u[c]=[a],p(c)&&(d[c]=u[c]);else{let t=[a];m(c,e.k)&&(c.value=t),e.k&&(u[e.k]=t)}}else t?(u[c]=o,p(c)&&(d[c]=o)):r&&(m(c,e.k)&&(c.value=o),e.k&&(u[e.k]=o))};if(o){let t=()=>{s(),So.delete(e)};t.id=-1,So.set(e,t),Y(t,n)}else wo(e),s()}}}function wo(e){let t=So.get(e);t&&(t.flags|=8,So.delete(e))}Un().requestIdleCallback,Un().cancelIdleCallback;var To=e=>!!e.type.__asyncLoader,Eo=e=>e.type.__isKeepAlive;function Do(e,t){ko(e,`a`,t)}function Oo(e,t){ko(e,`da`,t)}function ko(e,t,n=Gc){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(jo(t,r,n),n){let e=n.parent;for(;e&&e.parent;)Eo(e.parent.vnode)&&Ao(r,t,n,e),e=e.parent}}function Ao(e,t,n,r){let i=jo(t,e,r,!0),a=jo(`um`,()=>yn(r[t],i),n);a.flags=16}function jo(e,t,n=Gc,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{Or();let i=Yc(n),a=ia(t,n,e,r);return i(),kr(),a};return r?i.unshift(a):i.push(a),a}}var Mo=e=>(t,n=Gc)=>{Qc&&e!==`sp`||jo(e,(...e)=>t(...e),n)},No=Mo(`bm`),Po=Mo(`m`),Fo=Mo(`bu`),Io=Mo(`u`),Lo=Mo(`bum`),Ro=Mo(`um`),zo=Mo(`sp`),Bo=Mo(`rtg`),Vo=Mo(`rtc`);function Ho(e,t=Gc){jo(`ec`,e,t)}var Uo=`components`,Wo=/* @__PURE__ */ Symbol.for(`v-ndc`);function Go(e){return L(e)?Ko(Uo,e,!1)||e:e||Wo}function Ko(e,t,n=!0,r=!1){let i=J||Gc;if(i){let n=i.type;if(e===Uo){let e=sl(n,!1);if(e&&(e===t||e===z(t)||e===In(z(t))))return n}let a=qo(i[e]||n[e],t)||qo(i.appContext[e],t);return!a&&r?n:a}}function qo(e,t){return e&&(e[t]||e[z(t)]||e[In(z(t))])}function Jo(e,t,n,r){let i,a=n&&n[r],o=F(e);if(o||L(e)){let n=o&&/* @__PURE__ */ Oi(e),r=!1,s=!1;n&&(r=!/* @__PURE__ */ Ai(e),s=/* @__PURE__ */ ki(e),e=Hr(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Pi(Ni(e[n])):Ni(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(R(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}function Yo(e,t){for(let n=0;n<t.length;n++){let r=t[n];if(F(r))for(let t=0;t<r.length;t++)e[r[t].name]=r[t].fn;else r&&(e[r.name]=r.key?(...e)=>{let t=r.fn(...e);return t&&(t.key=r.key),t}:r.fn)}return e}function Xo(e,t,n,r,i,a){if(n??={},J.ce||J.parent&&To(J.parent)&&J.parent.ce){let e=a!=null&&n.key==null?N({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),vc(),wc(X,null,[Ac(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let s=gc.length;vc();let c;try{let i=o&&Zo(o(n)),s=n.key||a||i&&i.key;c=wc(X,{key:(s&&!wn(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=gc.length;e>s;e--)yc();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&c.scopeId&&(c.slotScopeIds=[c.scopeId+`-s`]),c}function Zo(e){return e.some(e=>!Tc(e)||!(e.type===Z||e.type===X&&!Zo(e.children)))?e:null}var Qo=e=>e?Zc(e)?ol(e):Qo(e.parent):null,$o=/* @__PURE__ */ N(/* @__PURE__ */ Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Qo(e.parent),$root:e=>Qo(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>ls(e),$forceUpdate:e=>e.f||=()=>{ga(e.update)},$nextTick:e=>e.n||=ma.bind(e.proxy),$watch:e=>za.bind(e)}),es=(e,t)=>e!==M&&!e.__isScriptSetup&&P(e,t),ts={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:r,data:i,props:a,accessCache:o,type:s,appContext:c}=e;if(t[0]!==`$`){let e=o[t];if(e!==void 0)switch(e){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return a[t]}else if(es(r,t))return o[t]=1,r[t];else if(i!==M&&P(i,t))return o[t]=2,i[t];else if(P(a,t))return o[t]=3,a[t];else if(n!==M&&P(n,t))return o[t]=4,n[t];else is&&(o[t]=0)}let l=$o[t],u,d;if(l)return t===`$attrs`&&U(e.attrs,`get`,``),l(e);if((u=s.__cssModules)&&(u=u[t]))return u;if(n!==M&&P(n,t))return o[t]=4,n[t];if(d=c.config.globalProperties,P(d,t))return d[t]},set({_:e},t,n){let{data:r,setupState:i,ctx:a}=e;return es(i,t)?(i[t]=n,!0):r!==M&&P(r,t)?(r[t]=n,!0):P(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,props:a,type:o}},s){let c;return!!(n[s]||e!==M&&s[0]!==`$`&&P(e,s)||es(t,s)||P(a,s)||P(r,s)||P($o,s)||P(i.config.globalProperties,s)||(c=o.__cssModules)&&c[s])},defineProperty(e,t,n){return n.get==null?P(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function ns(e){return F(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}function rs(e,t){return!e||!t?e||t:F(e)&&F(t)?e.concat(t):N({},ns(e),ns(t))}var is=!0;function as(e){let t=ls(e),n=e.proxy,r=e.ctx;is=!1,t.beforeCreate&&ss(t.beforeCreate,e,`bc`);let{data:i,computed:a,methods:o,watch:s,provide:c,inject:l,created:u,beforeMount:d,mounted:f,beforeUpdate:p,updated:m,activated:h,deactivated:g,beforeDestroy:_,beforeUnmount:v,destroyed:y,unmounted:b,render:x,renderTracked:S,renderTriggered:C,errorCaptured:w,serverPrefetch:T,expose:E,inheritAttrs:D,components:ee,directives:te,filters:ne}=t;if(l&&os(l,r,null),o)for(let e in o){let t=o[e];I(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);R(t)&&(e.data=/* @__PURE__ */ Ci(t))}if(is=!0,a)for(let e in a){let t=a[e],i=ll({get:I(t)?t.bind(n,n):I(t.get)?t.get.bind(n,n):hn,set:!I(t)&&I(t.set)?t.set.bind(n):hn});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e})}if(s)for(let e in s)cs(s[e],r,n,e);if(c){let e=I(c)?c.call(n):c;Reflect.ownKeys(e).forEach(t=>{Aa(t,e[t])})}u&&ss(u,e,`c`);function O(e,t){F(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(O(No,d),O(Po,f),O(Fo,p),O(Io,m),O(Do,h),O(Oo,g),O(Ho,w),O(Vo,S),O(Bo,C),O(Lo,v),O(Ro,b),O(zo,T),F(E)){if(E.length){let t=e.exposed||={};E.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}x&&e.render===hn&&(e.render=x),D!=null&&(e.inheritAttrs=D),ee&&(e.components=ee),te&&(e.directives=te),T&&yo(e)}function os(e,t,n=hn){F(e)&&(e=ms(e));for(let n in e){let r=e[n],i;i=R(r)?`default`in r?ja(r.from||n,r.default,!0):ja(r.from||n):ja(r),/* @__PURE__ */ G(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function ss(e,t,n){ia(F(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function cs(e,t,n,r){let i=r.includes(`.`)?Ba(n,r):()=>n[r];if(L(e)){let n=t[e];I(n)&&La(i,n)}else if(I(e))La(i,e.bind(n));else if(R(e)){if(F(e))e.forEach(e=>cs(e,t,n,r));else{let r=I(e.handler)?e.handler.bind(n):t[e.handler];I(r)&&La(i,r,e)}}}function ls(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>us(c,e,o,!0)),us(c,t,o)),R(t)&&a.set(t,c),c}function us(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&us(e,a,n,!0),i&&i.forEach(t=>us(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=ds[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var ds={data:fs,props:_s,emits:_s,methods:gs,computed:gs,beforeCreate:hs,created:hs,beforeMount:hs,mounted:hs,beforeUpdate:hs,updated:hs,beforeDestroy:hs,beforeUnmount:hs,destroyed:hs,unmounted:hs,activated:hs,deactivated:hs,errorCaptured:hs,serverPrefetch:hs,components:gs,directives:gs,watch:vs,provide:fs,inject:ps};function fs(e,t){return t?e?function(){return N(I(e)?e.call(this,this):e,I(t)?t.call(this,this):t)}:t:e}function ps(e,t){return gs(ms(e),ms(t))}function ms(e){if(F(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function hs(e,t){return e?[...new Set([].concat(e,t))]:t}function gs(e,t){return e?N(/* @__PURE__ */ Object.create(null),e,t):t}function _s(e,t){return e?F(e)&&F(t)?[.../* @__PURE__ */ new Set([...e,...t])]:N(/* @__PURE__ */ Object.create(null),ns(e),ns(t??{})):t}function vs(e,t){if(!e)return t;if(!t)return e;let n=N(/* @__PURE__ */ Object.create(null),e);for(let r in t)n[r]=hs(e[r],t[r]);return n}function ys(){return{app:null,config:{isNativeTag:gn,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:/* @__PURE__ */ Object.create(null),optionsCache:/* @__PURE__ */ new WeakMap,propsCache:/* @__PURE__ */ new WeakMap,emitsCache:/* @__PURE__ */ new WeakMap}}var bs=0;function xs(e,t){return function(n,r=null){I(n)||(n=N({},n)),r!=null&&!R(r)&&(r=null);let i=ys(),a=/* @__PURE__ */ new WeakSet,o=[],s=!1,c=i.app={_uid:bs++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:dl,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&I(e.install)?(a.add(e),e.install(c,...t)):I(e)&&(a.add(e),e(c,...t))),c},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),c},component(e,t){return t?(i.components[e]=t,c):i.components[e]},directive(e,t){return t?(i.directives[e]=t,c):i.directives[e]},mount(a,o,l){if(!s){let u=c._ceVNode||Ac(n,r);return u.appContext=i,l===!0?l=`svg`:l===!1&&(l=void 0),o&&t?t(u,a):e(u,a,l),s=!0,c._container=a,a.__vue_app__=c,ol(u.component)}},onUnmount(e){o.push(e)},unmount(){s&&(ia(o,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return i.provides[e]=t,c},runWithContext(e){let t=Ss;Ss=c;try{return e()}finally{Ss=t}}};return c}}var Ss=null;function Cs(e,t,n=M){let r=Kc(),i=z(t),a=Fn(t),o=ws(e,i),s=Ui((o,s)=>{let c,l=M,u;return Ia(()=>{let t=e[i];B(c,t)&&(c=t,s())}),{get(){return o(),n.get?n.get(c):c},set(e){let o=n.set?n.set(e):e;if(!B(o,c)&&!(l!==M&&B(e,l)))return;let d=r.vnode.props,f=!!(d&&(t in d||i in d||a in d)&&(`onUpdate:${t}`in d||`onUpdate:${i}`in d||`onUpdate:${a}`in d));f||(c=e,s()),r.emit(`update:${t}`,o),B(e,l)&&(B(e,o)&&!B(o,u)||f&&l!==M&&!B(o,c))&&s(),l=e,u=o}}});return s[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?o||M:s,done:!1}:{done:!0}}}},s}var ws=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${z(t)}Modifiers`]||e[`${Fn(t)}Modifiers`];function Ts(e,t,...n){if(e.isUnmounted)return;let r=e.vnode.props||M,i=n,a=t.startsWith(`update:`),o=a&&ws(r,t.slice(7));o&&(o.trim&&(i=n.map(e=>L(e)?e.trim():e)),o.number&&(i=i.map(Bn)));let s,c=r[s=Ln(t)]||r[s=Ln(z(t))];!c&&a&&(c=r[s=Ln(Fn(t))]),c&&ia(c,e,6,i);let l=r[s+`Once`];if(l){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,ia(l,e,6,i)}}var Es=/* @__PURE__ */ new WeakMap;function Ds(e,t,n=!1){let r=n?Es:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},s=!1;if(!I(e)){let r=e=>{let n=Ds(e,t,!0);n&&(s=!0,N(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!s?(R(e)&&r.set(e,null),null):(F(a)?a.forEach(e=>o[e]=null):N(o,a),R(e)&&r.set(e,o),o)}function Os(e,t){return!e||!_n(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),P(e,t[0].toLowerCase()+t.slice(1))||P(e,Fn(t))||P(e,t))}function ks(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:o,attrs:s,emit:c,render:l,renderCache:u,props:d,data:f,setupState:p,ctx:m,inheritAttrs:h}=e,g=Ea(e),_,v;try{if(n.shapeFlag&4){let e=i||r,t=e;_=Ic(l.call(t,e,u,d,p,f,m)),v=s}else{let e=t;_=Ic(e.length>1?e(d,{attrs:s,slots:o,emit:c}):e(d,null)),v=t.props?s:js(s)}}catch(t){gc.length=0,aa(t,e,1),_=Ac(Z)}let y=_;if(v&&h!==!1){let e=Object.keys(v),{shapeFlag:t}=y;e.length&&t&7&&(a&&e.some(vn)&&(v=Ms(v,a)),y=Nc(y,v,!1,!0))}return n.dirs&&(y=Nc(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(n.dirs):n.dirs),n.transition&&mo(Ua(y.type)&&po(y)||y,n.transition),_=y,Ea(g),_}function As(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(Tc(r)){if(r.type!==Z||r.children===`v-if`){if(n)return;n=r}}else return}return n}var js=e=>{let t;for(let n in e)(n===`class`||n===`style`||_n(n))&&((t||={})[n]=e[n]);return t},Ms=(e,t)=>{let n={};for(let r in e)vn(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function Ns(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?Ps(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(Fs(o,r,n)&&!Os(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||Ps(r,o,l):!!o;return!1}function Ps(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!P(e,a)||Fs(t,e,a)&&!Os(n,a))return!0}return!1}function Fs(e,t,n){let r=e[n],i=t[n];return n===`style`&&R(r)&&R(i)?!nr(r,i):r!==i}function Is({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var Ls={},Rs=()=>Object.create(Ls),zs=e=>Object.getPrototypeOf(e)===Ls;function Bs(e,t,n,r=!1){let i={},a=Rs();e.propsDefaults=/* @__PURE__ */ Object.create(null),Hs(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:/* @__PURE__ */ wi(i):e.type.props?i:a,e.attrs=a}function Vs(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=/* @__PURE__ */ W(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Os(e.emitsOptions,o))continue;let u=t[o];if(c){if(P(a,o))u!==a[o]&&(a[o]=u,l=!0);else{let t=z(o);i[t]=Us(c,s,t,u,e,!1)}}else u!==a[o]&&(a[o]=u,l=!0)}}}else{Hs(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(P(t,a)||(r=Fn(a))!==a&&P(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=Us(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&P(t,e)||(delete a[e],l=!0)}l&&zr(e.attrs,`set`,``)}function Hs(e,t,n,r){let[i,a]=e.propsOptions,o=!1,s;if(t)for(let c in t){if(jn(c))continue;let l=t[c],u;i&&P(i,u=z(c))?!a||!a.includes(u)?n[u]=l:(s||={})[u]=l:Os(e.emitsOptions,c)||c in r&&l===r[c]||(r[c]=l,o=!0)}if(a){let t=/* @__PURE__ */ W(n),r=s||M;for(let o=0;o<a.length;o++){let s=a[o];n[s]=Us(i,t,s,r[s],e,!P(r,s))}}return o}function Us(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=P(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&I(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=Yc(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===Fn(n))&&(r=!0))}return r}var Ws=/* @__PURE__ */ new WeakMap;function Gs(e,t,n=!1){let r=n?Ws:t.propsCache,i=r.get(e);if(i)return i;let a=e.props,o={},s=[],c=!1;if(!I(e)){let r=e=>{c=!0;let[n,r]=Gs(e,t,!0);N(o,n),r&&s.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!a&&!c)return R(e)&&r.set(e,mn),mn;if(F(a))for(let e=0;e<a.length;e++){let t=z(a[e]);Ks(t)&&(o[t]=M)}else if(a)for(let e in a){let t=z(e);if(Ks(t)){let n=a[e],r=o[t]=F(n)||I(n)?{type:n}:N({},n),i=r.type,c=!1,l=!0;if(F(i))for(let e=0;e<i.length;++e){let t=i[e],n=I(t)&&t.name;if(n===`Boolean`){c=!0;break}n===`String`&&(l=!1)}else c=I(i)&&i.name===`Boolean`;r[0]=c,r[1]=l,(c||P(r,`default`))&&s.push(t)}}let l=[o,s];return R(e)&&r.set(e,l),l}function Ks(e){return e[0]!==`$`&&!jn(e)}var qs=e=>e===`_`||e===`_ctx`||e===`$stable`,Js=e=>F(e)?e.map(Ic):[Ic(e)],Ys=(e,t,n)=>{if(t._n)return t;let r=Da((...e)=>Js(t(...e)),n);return r._c=!1,r},Xs=(e,t,n)=>{let r=e._ctx;for(let n in e){if(qs(n))continue;let i=e[n];if(I(i))t[n]=Ys(n,i,r);else if(i!=null){let e=Js(i);t[n]=()=>e}}},Zs=(e,t)=>{let n=Js(t);e.slots.default=()=>n},Qs=(e,t,n)=>{for(let r in t)(n||!qs(r))&&(e[r]=t[r])},$s=(e,t,n)=>{let r=e.slots=Rs();if(e.vnode.shapeFlag&32){let e=t._;e?(Qs(r,t,n),n&&zn(r,`_`,e,!0)):Xs(t,r)}else t&&Zs(e,t)},ec=(e,t,n)=>{let{vnode:r,slots:i}=e,a=!0,o=M;if(r.shapeFlag&32){let e=t._;e?n&&e===1?a=!1:Qs(i,t,n):(a=!t.$stable,Xs(t,i)),o=t}else t&&(Zs(e,t),o={default:1});if(a)for(let e in i)!qs(e)&&o[e]==null&&delete i[e]},Y=pc;function tc(e){return nc(e)}function nc(e,t){let n=Un();n.__VUE__=!0;let{insert:r,remove:i,patchProp:a,createElement:o,createText:s,createComment:c,setText:l,setElementText:u,parentNode:d,nextSibling:f,setScopeId:p=hn,insertStaticContent:m}=e,h=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!Ec(e,t)&&(r=pe(e),le(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===mn&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case mc:g(e,t,n,r);break;case Z:_(e,t,n,r);break;case hc:e??v(t,n,r,o);break;case X:ee(e,t,n,r,i,a,o,s,c);break;default:d&1?x(e,t,n,r,i,a,o,s,c):d&6?te(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,he)}u!=null&&i?Co(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&Co(e.ref,null,a,e,!0)},g=(e,t,n,i)=>{if(e==null)r(t.el=s(t.children),n,i);else{let n=t.el=e.el;t.children!==e.children&&l(n,t.children)}},_=(e,t,n,i)=>{e==null?r(t.el=c(t.children||``),n,i):t.el=e.el},v=(e,t,n,r)=>{[e.el,e.anchor]=m(e.children,t,n,r,e.el,e.anchor)},y=({el:e,anchor:t},n,i)=>{let a;for(;e&&e!==t;)a=f(e),r(e,n,i),e=a;r(t,n,i)},b=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=f(e),i(e),e=n;i(t)},x=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)S(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),T(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},S=(e,t,n,i,s,c,l,d)=>{let f,p,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(f=e.el=o(e.type,c,m&&m.is,m),h&8?u(f,e.children):h&16&&w(e.children,f,null,i,s,rc(e,c),l,d),_&&ka(e,null,i,`created`),C(f,e,e.scopeId,l,i),m){for(let e in m)e!==`value`&&!jn(e)&&a(f,e,null,m[e],c,i);`value`in m&&a(f,`value`,null,m.value,c),(p=m.onVnodeBeforeMount)&&Bc(p,i,e)}_&&ka(e,null,i,`beforeMount`);let v=ac(s,g);v?g.beforeEnter(f):g&&!g.persisted&&(f[fc]=!0),r(f,t,n),((p=m&&m.onVnodeMounted)||v||_)&&Y(()=>{try{p&&Bc(p,i,e),v&&g.enter(f),_&&ka(e,null,i,`mounted`)}finally{}},s)},C=(e,t,n,r,i)=>{if(n&&p(e,n),r)for(let t=0;t<r.length;t++)p(e,r[t]);if(i){let n=i.subTree;if(t===n||dc(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;C(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},w=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?Lc(e[l]):Ic(e[l]);h(null,c,t,n,r,i,a,o,s)}},T=(e,t,n,r,i,o,s)=>{let c=t.el=e.el,{patchFlag:l,dynamicChildren:d,dirs:f}=t;l|=e.patchFlag&16;let p=e.props||M,m=t.props||M,h;if(n&&ic(n,!1),(h=m.onVnodeBeforeUpdate)&&Bc(h,n,t,e),f&&ka(t,e,n,`beforeUpdate`),n&&ic(n,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(l=0,s=!1,d=null),(p.innerHTML&&m.innerHTML==null||p.textContent&&m.textContent==null)&&u(c,``),d?E(e.dynamicChildren,d,c,n,r,rc(t,i),o):s||ae(e,t,c,null,n,r,rc(t,i),o,!1),l>0){if(l&16)D(c,p,m,n,i);else if(l&2&&p.class!==m.class&&a(c,`class`,null,m.class,i),l&4&&a(c,`style`,p.style,m.style,i),l&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],o=p[r],s=m[r];(s!==o||r===`value`)&&a(c,r,o,s,i,n)}}l&1&&e.children!==t.children&&u(c,t.children)}else!s&&d==null&&D(c,p,m,n,i);((h=m.onVnodeUpdated)||f)&&Y(()=>{h&&Bc(h,n,t,e),f&&ka(t,e,n,`updated`)},r)},E=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||uc(c),f=u&&(c.type===X||!Ec(c,l)||c.shapeFlag&198)?d(u):n;h(c,l,f,null,r,i,a,o,!0)}},D=(e,t,n,r,i)=>{if(t!==n){if(t!==M)for(let o in t)!jn(o)&&!(o in n)&&a(e,o,t[o],null,i,r);for(let o in n){if(jn(o))continue;let s=n[o],c=t[o];s!==c&&o!==`value`&&a(e,o,c,s,i,r)}`value`in n&&a(e,`value`,t.value,n.value,i)}},ee=(e,t,n,i,a,o,c,l,u)=>{let d=t.el=e?e.el:s(``),f=t.anchor=e?e.anchor:s(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(l=l?l.concat(h):h),e==null?(r(d,n,i),r(f,n,i),w(t.children||[],n,f,a,o,c,l,u)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(E(e.dynamicChildren,m,n,a,o,c,l),(t.key!=null||a&&t===a.subTree)&&oc(e,t,!0)):ae(e,t,n,f,a,o,c,l,u)},te=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):ne(t,n,r,i,a,o,c):O(e,t,c)},ne=(e,t,n,r,i,a,o)=>{let s=e.component=Wc(e,r,i);if(Eo(e)&&(s.ctx.renderer=he),$c(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,re,o,a),!e.el){let r=s.subTree=Ac(Z);_(null,r,t,n),e.placeholder=r.el}}else re(s,e,t,n,i,a,o)},O=(e,t,n)=>{let r=t.component=e.component;if(Ns(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,ie(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},re=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=cc(e);if(n){t&&(t.el=c.el,ie(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?Y(t,i):l())};t.flags=48,Y(t,i)});return}}let u=t,f;ic(e,!1),t?(t.el=c.el,ie(e,t,o)):t=c,n&&Rn(n),(f=t.props&&t.props.onVnodeBeforeUpdate)&&Bc(f,s,t,c),ic(e,!0);let p=ks(e),m=e.subTree;e.subTree=p,h(m,p,d(m.el||uc(m)),pe(m),e,i,a),t.el=p.el,u===null&&Is(e,p.el),r&&Y(r,i),(f=t.props&&t.props.onVnodeUpdated)&&Y(()=>Bc(f,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=To(t);if(ic(e,!1),l&&Rn(l),!m&&(o=c&&c.onVnodeBeforeMount)&&Bc(o,d,t),ic(e,!0),s&&_e){let t=()=>{e.subTree=ks(e),_e(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=ks(e);h(null,o,n,r,e,i,a),t.el=o.el}if(u&&Y(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;Y(()=>Bc(o,d,e),i)}(t.shapeFlag&256||d&&To(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&Y(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new pr(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>ga(u),ic(e,!0),l()},ie=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,Vs(e,t.props,r,n),ec(e,t.children,n),Or(),ya(e),kr()},ae=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,d=e?e.shapeFlag:0,f=t.children,{patchFlag:p,shapeFlag:m}=t;if(p>0){if(p&128){se(l,f,n,r,i,a,o,s,c);return}if(p&256){oe(l,f,n,r,i,a,o,s,c);return}}m&8?(d&16&&k(l,i,a),f!==l&&u(n,f)):d&16?m&16?se(l,f,n,r,i,a,o,s,c):k(l,i,a,!0):(d&8&&u(n,``),m&16&&w(f,n,r,i,a,o,s,c))},oe=(e,t,n,r,i,a,o,s,c)=>{e||=mn,t||=mn;let l=e.length,u=t.length,d=Math.min(l,u),f=0;for(;f<d;f++){let r=t[f]=c?Lc(t[f]):Ic(t[f]);h(e[f],r,n,null,i,a,o,s,c)}l>u?k(e,i,a,!0,!1,d):w(t,n,r,i,a,o,s,c,d)},se=(e,t,n,r,i,a,o,s,c)=>{let l=0,u=t.length,d=e.length-1,f=u-1;for(;l<=d&&l<=f;){let r=e[l],u=t[l]=c?Lc(t[l]):Ic(t[l]);if(Ec(r,u))h(r,u,n,null,i,a,o,s,c);else break;l++}for(;l<=d&&l<=f;){let r=e[d],l=t[f]=c?Lc(t[f]):Ic(t[f]);if(Ec(r,l))h(r,l,n,null,i,a,o,s,c);else break;d--,f--}if(l>d){if(l<=f){let e=f+1,d=e<u?t[e].el:r;for(;l<=f;)h(null,t[l]=c?Lc(t[l]):Ic(t[l]),n,d,i,a,o,s,c),l++}}else if(l>f)for(;l<=d;)le(e[l],i,a,!0),l++;else{let p=l,m=l,g=/* @__PURE__ */ new Map;for(l=m;l<=f;l++){let e=t[l]=c?Lc(t[l]):Ic(t[l]);e.key!=null&&g.set(e.key,l)}let _,v=0,y=f-m+1,b=!1,x=0,S=Array(y);for(l=0;l<y;l++)S[l]=0;for(l=p;l<=d;l++){let r=e[l];if(v>=y){le(r,i,a,!0);continue}let u;if(r.key!=null)u=g.get(r.key);else for(_=m;_<=f;_++)if(S[_-m]===0&&Ec(r,t[_])){u=_;break}u===void 0?le(r,i,a,!0):(S[u-m]=l+1,u>=x?x=u:b=!0,h(r,t[u],n,null,i,a,o,s,c),v++)}let C=b?sc(S):mn;for(_=C.length-1,l=y-1;l>=0;l--){let e=m+l,d=t[e],f=t[e+1],p=e+1<u?f.el||uc(f):r;S[l]===0?h(null,d,n,p,i,a,o,s,c):b&&(_<0||l!==C[_]?ce(d,n,p,2):_--)}}},ce=(e,t,n,a,o=null)=>{let{el:s,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)ce(e.component.subTree,t,n,a);else if(d&128)e.suspense.move(t,n,a);else if(d&64)c.move(e,t,n,he);else if(c===X){r(s,t,n);for(let e=0;e<u.length;e++)ce(u[e],t,n,a);r(e.anchor,t,n)}else if(c===hc)y(e,t,n);else if(a!==2&&d&1&&l){if(a===0)l.persisted&&!s[to]?r(s,t,n):(l.beforeEnter(s),r(s,t,n),Y(()=>l.enter(s),o));else{let{leave:a,delayLeave:o,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?i(s):r(s,t,n)},d=()=>{let e=s._isLeaving||!!s[to];s._isLeaving&&s[to](!0),l.persisted&&!e?u():a(s,()=>{u(),c&&c()})};o?o(s,u,d):d()}}else r(s,t,n)},le=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(Or(),Co(s,null,n,e,!0),kr()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!To(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&Bc(_,t,e),u&6)fe(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&ka(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,he,r):l&&!l.hasOnce&&(a!==X||d>0&&d&64)?k(l,t,n,!1,!0):(a===X&&d&384||!i&&u&16)&&k(c,t,n),r&&ue(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&Y(()=>{_&&Bc(_,t,e),h&&ka(e,null,t,`unmounted`),v&&(e.el=null)},n)},ue=e=>{let{type:t,el:n,anchor:r,transition:a}=e,o=t===X;if(o&&!a){de(n,r);return}if(t===hc){b(e),a&&!a.persisted&&a.afterLeave&&a.afterLeave();return}let s=o?go(e):e,c=()=>{o?d(n)&&de(n,r):i(n),a&&!a.persisted&&a.afterLeave&&a.afterLeave()};if(s&&s.shapeFlag&1&&a&&!a.persisted){let{leave:e,delayLeave:t}=a,n=s.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},de=(e,t)=>{let n;for(;e!==t;)n=f(e),i(e),e=n;i(t)},fe=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;lc(c),lc(l),r&&Rn(r),i.stop(),a?(a.flags|=8,le(o,e,t,n)):o&&(o.transition=e.vnode.transition,le(o,e,t,n)),s&&Y(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,Y(u,t)},k=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)le(e[o],t,n,r,i)},pe=e=>{if(e.shapeFlag&6)return pe(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=f(e.anchor||e.el),n=t&&t[Ha];return n?f(n):t},me=(e,t,n)=>{Sa(()=>{e==null?t._vnode&&le(t._vnode,null,null,!0):h(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:Uc())},he={p:h,um:le,m:ce,r:ue,mt:ne,mc:w,pc:ae,pbc:E,n:pe,o:e},ge,_e;return t&&([ge,_e]=t(he)),{render:me,hydrate:ge,createApp:xs(me,ge)}}function rc({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function ic({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function ac(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function oc(e,t,n=!1){let r=e.children,i=t.children;if(F(r)&&F(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=Lc(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&oc(t,a)),a.type===mc&&(a.patchFlag===-1&&(a=i[e]=Lc(a)),a.el=t.el),a.type===Z&&!a.el&&(a.el=t.el)}}function sc(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function cc(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:cc(t)}function lc(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function uc(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return uc(t.subTree);let n=e.suspense;return n&&n.activeBranch?uc(n.activeBranch):null}var dc=e=>e.__isSuspense,fc=/* @__PURE__ */ Symbol(`_deferredEnter`);function pc(e,t){t&&t.pendingBranch?F(e)?t.effects.push(...e):t.effects.push(e):va(e)}var X=/* @__PURE__ */ Symbol.for(`v-fgt`),mc=/* @__PURE__ */ Symbol.for(`v-txt`),Z=/* @__PURE__ */ Symbol.for(`v-cmt`),hc=/* @__PURE__ */ Symbol.for(`v-stc`),gc=[],_c=null;function vc(e=!1){gc.push(_c=e?null:[])}function yc(){gc.pop(),_c=gc[gc.length-1]||null}var bc=1;function xc(e,t=!1){bc+=e,e<0&&_c&&t&&(_c.hasOnce=!0)}function Sc(e){return e.dynamicChildren=bc>0?_c||mn:null,yc(),bc>0&&_c&&_c.push(e),e}function Cc(e,t,n,r,i,a){return Sc(kc(e,t,n,r,i,a,!0))}function wc(e,t,n,r,i){return Sc(Ac(e,t,n,r,i,!0))}function Tc(e){return e?e.__v_isVNode===!0:!1}function Ec(e,t){return e.type===t.type&&e.key===t.key}var Dc=({key:e})=>e??null,Oc=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:L(e)||/* @__PURE__ */ G(e)||I(e)?{i:J,r:e,k:t,f:!!n}:e);function kc(e,t=null,n=null,r=0,i=null,a=e===X?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Dc(t),ref:t&&Oc(t),scopeId:Ta,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:J};return s?(Rc(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=L(n)?8:16),bc>0&&!o&&_c&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&_c.push(c),c}var Ac=jc;function jc(e,t=null,n=null,r=0,i=null,a=!1){if(e&&e!==Wo||(e=Z),Tc(e)){let r=Nc(e,t,!0);return n&&Rc(r,n),bc>0&&!a&&_c&&(r.shapeFlag&6?_c[_c.indexOf(e)]=r:_c.push(r)),r.patchFlag=-2,r}if(cl(e)&&(e=e.__vccOpts),t){t=Mc(t);let{class:e,style:n}=t;e&&!L(e)&&(t.class=Yn(e)),R(n)&&(/* @__PURE__ */ ji(n)&&!F(n)&&(n=N({},n)),t.style=Wn(n))}let o=L(e)?1:dc(e)?128:Ua(e)?64:R(e)?4:I(e)?2:0;return kc(e,t,n,r,i,o,a,!0)}function Mc(e){return e?/* @__PURE__ */ ji(e)?N({},e):zs(e)?N({},e[rl]||e):e:null}function Nc(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?zc(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&Dc(l),ref:t&&t.ref?n&&a?F(a)?a.concat(Oc(t)):[a,Oc(t)]:Oc(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==X?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Nc(e.ssContent),ssFallback:e.ssFallback&&Nc(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&mo(u,c.clone(u)),u}function Pc(e=` `,t=0){return Ac(mc,null,e,t)}function Fc(e=``,t=!1){return t?(vc(),wc(Z,null,e)):Ac(Z,null,e)}function Ic(e){return e==null||typeof e==`boolean`?Ac(Z):F(e)?Ac(X,null,e.slice()):Tc(e)?Lc(e):Ac(mc,null,String(e))}function Lc(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Nc(e)}function Rc(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(F(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),Rc(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!zs(t)?t._ctx=J:r===3&&J&&(J.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(I(t)){if(r&65){Rc(e,{default:t});return}t={default:t,_ctx:J},n=32}else t=String(t),r&64?(n=16,t=[Pc(t)]):n=8;e.children=t,e.shapeFlag|=n}function zc(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=Yn([t.class,r.class]));else if(e===`style`)t.style=Wn([t.style,r.style]);else if(_n(e)){let n=t[e],i=r[e];i&&n!==i&&!(F(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!vn(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function Bc(e,t,n,r=null){ia(e,t,7,[n,r])}var Vc=/* @__PURE__ */ ys(),Hc=0;function Uc(){return Hc}function Wc(e,t,n){let r=e.type,i=(t?t.appContext:e.appContext)||Vc,a={uid:Hc++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new cr(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Gs(r,i),emitsOptions:Ds(r,i),emit:null,emitted:null,propsDefaults:M,inheritAttrs:r.inheritAttrs,ctx:M,data:M,props:M,attrs:M,slots:M,refs:M,setupState:M,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=Ts.bind(null,a),e.ce&&e.ce(a),a}var Gc=null,Kc=()=>Gc||J,qc,Jc;{let e=Un(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};qc=t(`__VUE_INSTANCE_SETTERS__`,e=>Gc=e),Jc=t(`__VUE_SSR_SETTERS__`,e=>Qc=e)}var Yc=e=>{let t=Gc;return qc(e),e.scope.on(),()=>{e.scope.off(),qc(t)}},Xc=()=>{Gc&&Gc.scope.off(),qc(null)};function Zc(e){return e.vnode.shapeFlag&4}var Qc=!1;function $c(e,t=!1,n=!1){t&&Jc(t);let{props:r,children:i}=e.vnode,a=Zc(e);Bs(e,r,a,t),$s(e,i,n||t);let o=a?el(e,t):void 0;return t&&Jc(!1),o}function el(e,t){let n=e.type;e.accessCache=/* @__PURE__ */ Object.create(null),e.proxy=new Proxy(e.ctx,ts);let{setup:r}=n;if(r){Or();let n=e.setupContext=r.length>1?al(e):null,i=Yc(e),a=ra(r,e,0,[e.props,n]),o=Tn(a);if(kr(),i(),(o||e.sp)&&!To(e)&&yo(e),o){if(a.then(Xc,Xc),t)return a.then(n=>{Jc(!0);try{tl(e,n,t)}finally{Jc(!1)}}).catch(t=>{aa(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else tl(e,a,t)}else nl(e,t)}function tl(e,t,n){I(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:R(t)&&(e.setupState=Vi(t)),nl(e,n)}function nl(e,t,n){let r=e.type;e.render||=r.render||hn;{let t=Yc(e);Or();try{as(e)}finally{kr(),t()}}}var rl=/* @__PURE__ */ Symbol(),il={get(e,t){return U(e,`get`,``),t===rl?e:e[t]}};function al(e){return{attrs:new Proxy(e.attrs,il),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function ol(e){return e.exposed?e.exposeProxy||=new Proxy(Vi(Mi(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in $o)return $o[n](e)},has(e,t){return t in e||t in $o}}):e.proxy}function sl(e,t=!0){return I(e)?e.displayName||e.name:e.name||t&&e.__name}function cl(e){return I(e)&&`__vccOpts`in e}var ll=(e,t)=>/* @__PURE__ */ Xi(e,t,Qc);function ul(e,t,n){try{xc(-1);let r=arguments.length;return r===2?R(t)&&!F(t)?Tc(t)?Ac(e,null,[t]):Ac(e,t):Ac(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Tc(n)&&(n=[n]),Ac(e,t,n))}finally{xc(1)}}var dl=`3.5.45`,fl=void 0,pl=typeof window<`u`&&window.trustedTypes


;if(pl)try{fl=/* @__PURE__ */ pl.createPolicy(`vue`,{createHTML:e=>e})}catch{}var ml=fl?e=>fl.createHTML(e):e=>e,hl=`http://www.w3.org/2000/svg`,gl=`http://www.w3.org/1998/Math/MathML`,_l=typeof document<`u`?document:null,vl=_l&&/* @__PURE__ */ _l.createElement(`template`),yl={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?_l.createElementNS(hl,e):t===`mathml`?_l.createElementNS(gl,e):n?_l.createElement(e,{is:n}):_l.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>_l.createTextNode(e),createComment:e=>_l.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>_l.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{vl.innerHTML=ml(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=vl.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},bl=`transition`,xl=`animation`,Sl=/* @__PURE__ */ Symbol(`_vtc`),Cl={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},wl=/* @__PURE__ */ N({},ao,Cl),Tl=/* @__PURE__ */ (e=>(e.displayName=`Transition`,e.props=wl,e))((e,{slots:t})=>ul(co,Ol(e),t)),El=(e,t=[])=>{F(e)?e.forEach(e=>e(...t)):e&&e(...t)},Dl=e=>e?F(e)?e.some(e=>e.length>1):e.length>1:!1;function Ol(e){let t={};for(let n in e)n in Cl||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:s=`${n}-enter-to`,appearFromClass:c=a,appearActiveClass:l=o,appearToClass:u=s,leaveFromClass:d=`${n}-leave-from`,leaveActiveClass:f=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,m=kl(i),h=m&&m[0],g=m&&m[1],{onBeforeEnter:_,onEnter:v,onEnterCancelled:y,onLeave:b,onLeaveCancelled:x,onBeforeAppear:S=_,onAppear:C=v,onAppearCancelled:w=y}=t,T=(e,t,n,r)=>{e._enterCancelled=r,Ml(e,t?u:s),Ml(e,t?l:o),n&&n()},E=(e,t)=>{e._isLeaving=!1,Ml(e,d),Ml(e,p),Ml(e,f),t&&t()},D=e=>(t,n)=>{let i=e?C:v,o=()=>T(t,e,n);El(i,[t,o]),Nl(()=>{Ml(t,e?c:a),jl(t,e?u:s),Dl(i)||Fl(t,r,h,o)})};return N(t,{onBeforeEnter(e){El(_,[e]),jl(e,a),jl(e,o)},onBeforeAppear(e){El(S,[e]),jl(e,c),jl(e,l)},onEnter:D(!1),onAppear:D(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>E(e,t);jl(e,d),e._enterCancelled?(jl(e,f),zl(e)):(zl(e),jl(e,f)),Nl(()=>{e._isLeaving&&(Ml(e,d),jl(e,p),Dl(b)||Fl(e,r,g,n))}),El(b,[e,n])},onEnterCancelled(e){T(e,!1,void 0,!0),El(y,[e])},onAppearCancelled(e){T(e,!0,void 0,!0),El(w,[e])},onLeaveCancelled(e){E(e),El(x,[e])}})}function kl(e){if(e==null)return null;if(R(e))return[Al(e.enter),Al(e.leave)];{let t=Al(e);return[t,t]}}function Al(e){return Vn(e)}function jl(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[Sl]||(e[Sl]=/* @__PURE__ */ new Set)).add(t)}function Ml(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[Sl];n&&(n.delete(t),n.size||(e[Sl]=void 0))}function Nl(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var Pl=0;function Fl(e,t,n,r){let i=e._endId=++Pl,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=Il(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function Il(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${bl}Delay`),a=r(`${bl}Duration`),o=Ll(i,a),s=r(`${xl}Delay`),c=r(`${xl}Duration`),l=Ll(s,c),u=null,d=0,f=0;t===bl?o>0&&(u=bl,d=o,f=a.length):t===xl?l>0&&(u=xl,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?bl:xl:null,f=u?u===bl?a.length:c.length:0);let p=u===bl&&/\b(?:transform|all)(?:,|$)/.test(r(`${bl}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function Ll(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>Rl(t)+Rl(e[n])))}function Rl(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function zl(e){return(e?e.ownerDocument:document).body.offsetHeight}function Bl(e,t,n){let r=e[Sl];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var Vl=/* @__PURE__ */ Symbol(`_vod`),Hl=/* @__PURE__ */ Symbol(`_vsh`),Ul={name:`show`,beforeMount(e,{value:t},{transition:n}){e[Vl]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):Wl(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),Wl(e,!0),r.enter(e)):r.leave(e,()=>{Wl(e,!1)}):Wl(e,t))},beforeUnmount(e,{value:t}){Wl(e,t)}};function Wl(e,t){e.style.display=t?e[Vl]:`none`,e[Hl]=!t}var Gl=/* @__PURE__ */ Symbol(``),Kl=/(?:^|;)\s*display\s*:/;function ql(e,t,n){let r=e.style,i=L(n),a=!1;if(n&&!i){if(t){if(L(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??Yl(r,t,``)}else for(let e in t)n[e]??Yl(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?Yl(r,i,``):$l(e,i,!L(t)&&t?t[i]:void 0,o)||Yl(r,i,o)}}else if(i){if(t!==n){let e=r[Gl];e&&(n+=`;`+e),r.cssText=n,a=Kl.test(n)}}else t&&e.removeAttribute(`style`);Vl in e&&(i&&t===n||(e[Vl]=a?r.display:``),e[Hl]&&(r.display=`none`))}var Jl=/\s*!important$/;function Yl(e,t,n){if(F(n))n.forEach(n=>Yl(e,t,n));else if(n??=``,t.startsWith(`--`))Jl.test(n)?e.setProperty(t,n.replace(Jl,``),`important`):e.setProperty(t,n);else{let r=Ql(e,t);Jl.test(n)?e.setProperty(Fn(r),n.replace(Jl,``),`important`):e[r]=n}}var Xl=[`Webkit`,`Moz`,`ms`],Zl={};function Ql(e,t){let n=Zl[t];if(n)return n;let r=z(t);if(r!==`filter`&&r in e)return Zl[t]=r;r=In(r);for(let n=0;n<Xl.length;n++){let i=Xl[n]+r;if(i in e)return Zl[t]=i}return t}function $l(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&L(r)&&n===r}var eu=`http://www.w3.org/1999/xlink`;function tu(e,t,n,r,i,a=Xn(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(eu,t.slice(6,t.length)):e.setAttributeNS(eu,t,n):n==null||a&&!Zn(n)?e.removeAttribute(t):e.setAttribute(t,a?``:wn(n)?String(n):n)}function nu(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?ml(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=Zn(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function ru(e,t,n,r){e.addEventListener(t,n,r)}function iu(e,t,n,r){e.removeEventListener(t,n,r)}var au=/* @__PURE__ */ Symbol(`_vei`);function ou(e,t,n,r,i=null){let a=e[au]||(e[au]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=lu(t);r?ru(e,n,a[t]=pu(r,i),s):o&&(iu(e,n,o,s),a[t]=void 0)}}var su=/(Once|Passive|Capture)$/,cu=/^on:?(?:Once|Passive|Capture)$/;function lu(e){let t,n;for(;(n=e.match(su))&&!cu.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):Fn(e.slice(2)),t]}var uu=0,du=/* @__PURE__ */ Promise.resolve(),fu=()=>uu||=(du.then(()=>uu=0),Date.now());function pu(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(F(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&ia(e,t,5,a)}}else ia(r,t,5,[e])};return n.value=e,n.attached=fu(),n}var mu=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,hu=(e,t,n,r,i,a)=>{let o=i===`svg`;t===`class`?Bl(e,r,o):t===`style`?ql(e,n,r):_n(t)?vn(t)||ou(e,t,n,r,a):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):gu(e,t,r,o))?(nu(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||tu(e,t,r,o,a,t!==`value`)):e._isVueCE&&(_u(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!L(r)))?nu(e,z(t),r,a,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),tu(e,t,r,o))};function gu(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&mu(t)&&I(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return mu(t)&&L(n)?!1:t in e}function _u(e,t){let n=e._def.props;if(!n)return!1;let r=z(t);return Array.isArray(n)?n.some(e=>z(e)===r):Object.keys(n).some(e=>z(e)===r)}var vu=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return F(t)?e=>Rn(t,e):t};function yu(e){e.target.composing=!0}function bu(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var xu=/* @__PURE__ */ Symbol(`_assign`),Su=/* @__PURE__ */ Symbol(`_initialValue`);function Cu(e,t,n){return t&&(e=e.trim()),n&&(e=Bn(e)),e}var wu={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[Su]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[Su]=e.defaultValue.replace(/\r\n?/g,`
`))),e[xu]=vu(i);let a=r||i.props&&i.props.type===`number`;ru(e,t?`change`:`input`,t=>{t.target.composing||e[xu](Cu(e.value,n,a))}),(n||a)&&ru(e,`change`,()=>{e.value=Cu(e.value,n,a)}),t||(ru(e,`compositionstart`,yu),ru(e,`compositionend`,bu),ru(e,`change`,bu))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[Su];delete e[Su],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[xu](Cu(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[xu]=vu(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?Bn(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},Tu={deep:!0,created(e,t,n){e[xu]=vu(n),ru(e,`change`,()=>{let t=e._modelValue,n=Au(e),r=e.checked,i=e[xu];if(F(t)){let e=rr(t,n),a=e!==-1;if(r&&!a)i(t.concat(n));else if(!r&&a){let n=[...t];n.splice(e,1),i(n)}}else if(Sn(t)){let e=new Set(t);r?e.add(n):e.delete(n),i(e)}else i(ju(e,r))})},mounted:Eu,beforeUpdate(e,t,n){e[xu]=vu(n),Eu(e,t,n)}};function Eu(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(F(t))i=rr(t,r.props.value)>-1;else if(Sn(t))i=t.has(r.props.value);else{if(t===n)return;i=nr(t,ju(e,!0))}e.checked!==i&&(e.checked=i)}var Du={deep:!0,created(e,{value:t,modifiers:{number:n}},r){e._modelValue=t,ru(e,`change`,()=>{let t=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?Bn(Au(e)):Au(e)),r=e.multiple,i=r?Sn(e._modelValue)?new Set(t):t:t[0],a=e._pendingValue=[r,r?F(i)?t.slice():t:i];try{e[xu](i)}finally{ma(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[xu]=vu(r)},mounted(e,{value:t,modifiers:{number:n}}){ku(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[xu]=vu(n)},updated(e,{value:t,modifiers:{number:n}}){let r=e._pendingValue;e._pendingValue=void 0,r&&r[0]===e.multiple&&Ou(t,r[1],r[0])||ku(e,t,n)}};function Ou(e,t,n){if(!n||F(e))return nr(e,t);if(Sn(e)){if(e.size!==t.length)return!1;for(let n of t)if(!e.has(n))return!1;return!0}return!1}function ku(e,t,n=!1){let r=e.multiple,i=F(t);if(!r||i||Sn(t)){for(let a=0,o=e.options.length;a<o;a++){let o=e.options[a],s=Au(o);if(r){if(i){let e=typeof s;o.selected=e===`string`||e===`number`?t.some(e=>String(e)===String(s)):rr(t,s)>-1}else o.selected=t.has(s)||n&&typeof s==`string`&&t.has(Bn(s))}else if(nr(Au(o),t)){e.selectedIndex!==a&&(e.selectedIndex=a);return}}!r&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function Au(e){return`_value`in e?e._value:e.value}function ju(e,t){let n=t?`_trueValue`:`_falseValue`;return n in e?e[n]:t}var Mu=[`ctrl`,`shift`,`alt`,`meta`],Nu={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Mu.some(n=>e[`${n}Key`]&&!t.includes(n))},Pu=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=Nu[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},Fu={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},Iu=(e,t)=>{let n=e._withKeys||={},r=t.join(`.`);return n[r]||(n[r]=(n=>{if(!(`key`in n))return;let r=Fn(n.key);if(t.some(e=>e===r||Fu[e]===r))return e(n)}))},Lu=/* @__PURE__ */ N({patchProp:hu},yl),Ru;function zu(){return Ru||=tc(Lu)}var Bu=((...e)=>{let t=zu().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Hu(e);if(!r)return;let i=t._component;I(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,Vu(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function Vu(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Hu(e){return L(e)?document.querySelector(e):e}


var Uu=typeof window<`u`,Wu,Gu=e=>Wu=e,Ku=Symbol();function qu(e){return e&&typeof e==`object`&&Object.prototype.toString.call(e)===`[object Object]`&&typeof e.toJSON!=`function`}var Ju=typeof window==`object`&&window.window===window?window:typeof self==`object`&&self.self===self?self:typeof global==`object`&&global.global===global?global:typeof globalThis==`object`?globalThis:{HTMLElement:null};function Yu(e,{autoBom:t=!1}={}){return t&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type)?new Blob([`﻿`,e],{type:e.type}):e}function Xu(e,t,n){let r=new XMLHttpRequest;r.open(`GET`,e),r.responseType=`blob`,r.onload=function(){td(r.response,t,n)},r.onerror=function(){console.error(`could not download file`)},r.send()}function Zu(e){let t=new XMLHttpRequest;t.open(`HEAD`,e,!1);try{t.send()}catch{}return t.status>=200&&t.status<=299}function Qu(e){try{e.dispatchEvent(new MouseEvent(`click`))}catch{let t=new MouseEvent(`click`,{bubbles:!0,cancelable:!0,view:window,detail:0,screenX:80,screenY:20,clientX:80,clientY:20,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1,button:0,relatedTarget:null});e.dispatchEvent(t)}}var $u=typeof navigator==`object`?navigator:{userAgent:``},ed=/Macintosh/.test($u.userAgent)&&/AppleWebKit/.test($u.userAgent)&&!/Safari/.test($u.userAgent),td=Uu?typeof HTMLAnchorElement<`u`&&`download`in HTMLAnchorElement.prototype&&!ed?nd:`msSaveOrOpenBlob`in $u?rd:id:()=>{};function nd(e,t=`download`,n){let r=document.createElement(`a`);r.download=t,r.rel=`noopener`,typeof e==`string`?(r.href=e,r.origin===location.origin?Qu(r):Zu(r.href)?Xu(e,t,n):(r.target=`_blank`,Qu(r))):(r.href=URL.createObjectURL(e),setTimeout(function(){URL.revokeObjectURL(r.href)},4e4),setTimeout(function(){Qu(r)},0))}function rd(e,t=`download`,n){if(typeof e==`string`){if(Zu(e))Xu(e,t,n);else{let t=document.createElement(`a`);t.href=e,t.target=`_blank`,setTimeout(function(){Qu(t)})}}else navigator.msSaveOrOpenBlob(Yu(e,n),t)}function id(e,t,n,r){if(r||=open(``,`_blank`),r&&(r.document.title=r.document.body.innerText=`downloading...`),typeof e==`string`)return Xu(e,t,n);let i=e.type===`application/octet-stream`,a=/constructor/i.test(String(Ju.HTMLElement))||`safari`in Ju,o=/CriOS\/[\d]+/.test(navigator.userAgent);if((o||i&&a||ed)&&typeof FileReader<`u`){let t=new FileReader;t.onloadend=function(){let e=t.result;if(typeof e!=`string`)throw r=null,Error(`Wrong reader.result type`);e=o?e:e.replace(/^data:[^;]*;/,`data:attachment/file;`),r?r.location.href=e:location.assign(e),r=null},t.readAsDataURL(e)}else{let t=URL.createObjectURL(e);r?r.location.assign(t):location.href=t,r=null,setTimeout(function(){URL.revokeObjectURL(t)},4e4)}}var{assign:ad}=Object;function od(){let e=lr(!0),t=e.run(()=>/* @__PURE__ */ Fi({})),n=[],r=[],i=Mi({install(e){Gu(i),i._a=e,e.provide(Ku,i),e.config.globalProperties.$pinia=i,r.forEach(e=>n.push(e)),r=[]},use(e){return this._a?n.push(e):r.push(e),this},_p:n,_a:null,_e:e,_s:/* @__PURE__ */ new Map,state:t});return i}function sd(e){e._e.stop(),e._s.clear(),e._p.splice(0),e.state.value={},e._a=null}var cd=()=>{};function ld(e,t,n,r=cd){e.add(t);let i=()=>{e.delete(t)&&r()};return!n&&ur()&&dr(i),i}function ud(e,...t){e.forEach(e=>{e(...t)})}var dd=e=>e(),fd=Symbol(),pd=Symbol();function md(e,t){e instanceof Map&&t instanceof Map?t.forEach((t,n)=>e.set(n,t)):e instanceof Set&&t instanceof Set&&t.forEach(e.add,e);for(let n in t){if(!Object.hasOwn(t,n))continue;let r=t[n],i=e[n];if(qu(i)&&qu(r)&&Object.hasOwn(e,n)&&!/* @__PURE__ */ G(r)&&!/* @__PURE__ */ Oi(r)){e[n]=md(i,r);let t=(/* @__PURE__ */ W(e))[n];/* @__PURE__ */ G(t)&&/* @__PURE__ */ Ai(t)&&Ri(t)}else e[n]=r}return e}var hd=Symbol();function gd(e){return!e||typeof e!=`object`||!Object.hasOwn(e,hd)}var{assign:_d}=Object;function vd(e){return!!(/* @__PURE__ */ G(e)&&e.effect)}function yd(e,t,n,r){let{state:i,actions:a,getters:o}=t,s=n.state.value[e],c;function l(){return s||
/* istanbul ignore if */
(n.state.value[e]=i?i():{}),_d(/* @__PURE__ */ Wi(n.state.value[e]),a,Object.keys(o||{}).reduce((t,r)=>(t[r]=Mi(ll(()=>{Gu(n);let t=n._s.get(e);return o[r].call(t,t)})),t),{}))}return c=bd(e,l,t,n,r,!0),c}function bd(e,t,n={},r,i,a){let o,s=_d({actions:{}},n),c={deep:!0},l,u,d=/* @__PURE__ */ new Set,f=/* @__PURE__ */ new Set,p,m=r.state.value[e];!a&&!m&&
/* istanbul ignore if */
(r.state.value[e]={});let h;function g(t){let n;l=u=!1,typeof t==`function`?(t(r.state.value[e]),n={type:`patch function`,storeId:e,events:p}):(md(r.state.value[e],t),n={type:`patch object`,payload:t,storeId:e,events:p});let i=h=Symbol();ma().then(()=>{h===i&&(l=!0)}),u=!0,ud(d,n,r.state.value[e])}let _=a?function(){let{state:e}=n,t=e?e():{};this.$patch(e=>{_d(e,t)})}:cd;function v(){o.stop(),d.clear(),f.clear(),r._s.delete(e)}let y=(t,n=``)=>{if(fd in t)return t[pd]=n,t;let i=function(){Gu(r);let n=Array.from(arguments),a=/* @__PURE__ */ new Set,o=/* @__PURE__ */ new Set;function s(e){a.add(e)}function c(e){o.add(e)}ud(f,{args:n,name:i[pd],store:b,after:s,onError:c});let l;try{l=t.apply(this&&this.$id===e?this:b,n)}catch(e){throw ud(o,e),e}return l instanceof Promise?l.then(e=>(ud(a,e),e)).catch(e=>(ud(o,e),Promise.reject(e))):(ud(a,l),l)};return i[fd]=!0,i[pd]=n,i},b=/* @__PURE__ */ Ci({_p:r,$id:e,$onAction:ld.bind(null,f),$patch:g,$reset:_,$subscribe(t,n={}){if(d.has(t))return cd;let i=ld(d,t,n.detached,()=>a()),a=o.run(()=>La(()=>r.state.value[e],r=>{(n.flush===`sync`?u:l)&&t({storeId:e,type:`direct`,events:p},r)},_d({},c,n)));return i},$dispose:v});r._s.set(e,b);let x=(r._a&&r._a.runWithContext||dd)(()=>r._e.run(()=>(o=lr()).run(()=>t({action:y}))));for(let t in x){let n=x[t];/* @__PURE__ */ G(n)&&!vd(n)||/* @__PURE__ */ Oi(n)?a||(m&&gd(n)&&(/* @__PURE__ */ G(n)?n.value=m[t]:((n instanceof Set||n instanceof Map)&&n.clear(),md(n,m[t]))),r.state.value[e][t]=n):typeof n==`function`&&(x[t]=y(n,t),s.actions[t]=n)}return _d(b,x),_d(/* @__PURE__ */ W(b),x),Object.defineProperty(b,"$state",{get:()=>r.state.value[e],set:e=>{g(t=>{_d(t,e)})}}),r._p.forEach(e=>{let t=o.run(()=>e({store:b,app:r._a,pinia:r,options:s}));_d(b,t)}),m&&a&&n.hydrate&&n.hydrate(b.$state,m),l=!0,u=!0,b}
/*! #__NO_SIDE_EFFECTS__ */
function xd(e,t,n){let r,i=typeof t==`function`;r=i?n:t;function a(n,a){let o=Ma();return n||=o?ja(Ku,null):null,n&&Gu(n),n=Wu,n._s.has(e)||(i?bd(e,t,r,n):yd(e,r,n)),n._s.get(e)}return a.$id=e,a}function Sd(e){let t=/* @__PURE__ */ W(e),n={};for(let r in t){let i=t[r];i?.effect?n[r]=ll({get:()=>e[r],set(t){e[r]=t}}):(/* @__PURE__ */ G(i)||/* @__PURE__ */ Oi(i))&&(n[r]=/* @__PURE__ */ qi(e,r))}return n}function Cd(e,t){return ur()?(dr(e,t),!0):!1}var wd=/* @__PURE__ */ new WeakMap,Td=/* @__NO_SIDE_EFFECTS__ */ (...e)=>{let t=e[0],n=Kc()?.proxy??ur();if(n==null&&!Ma())throw Error(`injectLocal must be called in setup`);return n&&wd.has(n)&&t in wd.get(n)?wd.get(n)[t]:ja(...e)},Ed=typeof window<`u`&&typeof document<`u`;typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope;var Dd=e=>e!=null,Od=Object.prototype.toString,kd=e=>Od.call(e)===`[object Object]`,Q=()=>{},Ad=/* #__PURE__ */ jd();function jd(){var e,t;return Ed&&!!((e=window)!=null&&(e=e.navigator)!=null&&e.userAgent)&&(/iP(?:ad|hone|od)/.test(window.navigator.userAgent)||((t=window)==null||(t=t.navigator)==null?void 0:t.maxTouchPoints)>2&&/iPad|Macintosh/.test(window?.navigator.userAgent))}function Md(...e){if(e.length!==1)return/* @__PURE__ */ qi(...e);let t=e[0];return typeof t==`function`?/* @__PURE__ */ Ti(Ui(()=>({get:t,set:Q}))):/* @__PURE__ */ Fi(t)}function Nd(e,t){function n(...n){return new Promise((r,i)=>{Promise.resolve(e(()=>t.apply(this,n),{fn:t,thisArg:this,args:n})).then(r).catch(i)})}return`cancel`in e&&Object.assign(n,{cancel:e.cancel,flush:e.flush,isPending:e.isPending}),n}var Pd=e=>e();function Fd(e,t={}){let n,r,i=Q,a=Q,o=/* @__PURE__ */ K(!1),s=e=>{clearTimeout(e),i(),i=Q},c;return Object.assign(l=>{let u=q(e),d=q(t.maxWait);return n&&s(n),u<=0||d!==void 0&&d<=0?(r&&=(s(r),void 0),o.value=!1,Promise.resolve(l())):(o.value=!0,new Promise((e,f)=>{i=t.rejectOnCancel?f:e,a=e,c=l,d&&!r&&(r=setTimeout(()=>{n&&s(n),r=void 0,o.value=!1,e(c())},d)),n=setTimeout(()=>{r&&s(r),r=void 0,o.value=!1,e(l())},u)}))},{cancel:()=>{n&&=(s(n),void 0),r&&=(s(r),void 0),o.value=!1,a=Q},flush:()=>{if(o.value){n&&=(clearTimeout(n),void 0),r&&=(clearTimeout(r),void 0),o.value=!1;let e=a;i=Q,a=Q,e(c())}},isPending:/* @__PURE__ */ Ei(o)})}function Id(...e){let t=0,n,r=!0,i=Q,a,o,s,c,l;!/* @__PURE__ */ G(e[0])&&typeof e[0]==`object`?{delay:o,trailing:s=!0,leading:c=!0,rejectOnCancel:l=!1}=e[0]:[o,s=!0,c=!0,l=!1]=e;let u=()=>{n&&(clearTimeout(n),n=void 0,i(),i=Q)};return e=>{let d=q(o),f=Date.now()-t,p=()=>a=e();return u(),d<=0?(t=Date.now(),p()):(f>d?(t=Date.now(),(c||!r)&&p()):s&&(a=new Promise((e,a)=>{i=l?a:e,n=setTimeout(()=>{t=Date.now(),r=!0,e(p()),u()},Math.max(0,d-f))})),!c&&!n&&(n=setTimeout(()=>r=!0,d)),r=!1,a)}}function Ld(e=Pd,t={}){let{initialState:n=`active`}=t,r=Md(n===`active`);function i(){r.value=!1}function a(){r.value=!0}return{isActive:/* @__PURE__ */ Ei(r),pause:i,resume:a,eventFilter:(...t)=>{r.value&&e(...t)}}}function Rd(e){return e.endsWith(`rem`)?Number.parseFloat(e)*16:Number.parseFloat(e)}function zd(e){return Array.isArray(e)?e:[e]}function Bd(e){return e||Kc()}function Vd(e,t=200,n={}){return Nd(Fd(t,n),e)}function Hd(e,t=200,n=!0,r=!0,i=!1){return Nd(Id(t,n,r,i),e)}function Ud(e,t,n={}){let{eventFilter:r=Pd,...i}=n;return La(e,Nd(r,t),i)}function Wd(e,t,n={}){let{eventFilter:r,initialState:i=`active`,...a}=n,{eventFilter:o,pause:s,resume:c,isActive:l}=Ld(r,{initialState:i});return{stop:Ud(e,t,{...a,eventFilter:o}),pause:s,resume:c,isActive:l}}function Gd(e,t=!0,n){Bd(n)?Po(e,n):t?e():ma(e)}function Kd(e,t,n={}){let{immediate:r=!0,immediateCallback:i=!1}=n,a=/* @__PURE__ */ K(!1),o;function s(){o&&=(clearTimeout(o),void 0)}function c(){a.value=!1,s()}function l(...n){i&&e(),s(),a.value=!0,o=setTimeout(()=>{a.value=!1,o=void 0,e(...n)},q(t))}return r&&(a.value=!0,Ed&&l()),Cd(c),{isPending:/* @__PURE__ */ Ei(a),start:l,stop:c}}function qd(e,t,n){return La(e,t,{...n,immediate:!0})}var Jd=Ed?window:void 0;Ed&&window.document,Ed&&window.navigator,Ed&&window.location;function Yd(e){let t=q(e);return t?.$el??t}function Xd(...e){let t=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)),n=ll(()=>{let t=zd(q(e[0])).filter(e=>e!=null);return t.every(e=>typeof e!=`string`)?t:void 0});return qd(()=>[n.value?.map(e=>Yd(e))??[Jd].filter(e=>e!=null),zd(q(n.value?e[1]:e[0])),zd(zi(n.value?e[2]:e[1])),q(n.value?e[3]:e[2])],([e,n,r,i],a,o)=>{if(!e?.length||!n?.length||!r?.length)return;let s=kd(i)?{...i}:i,c=e.flatMap(e=>n.flatMap(n=>r.map(r=>t(e,n,r,s))));o(()=>{c.forEach(e=>e())})},{flush:`post`})}var Zd=!1;function Qd(e,t,n={}){let{window:r=Jd,ignore:i=[],capture:a=!0,detectIframe:o=!1,controls:s=!1}=n;if(!r)return s?{stop:Q,cancel:Q,trigger:Q}:Q;if(Ad&&!Zd){Zd=!0;let e={passive:!0};Array.from(r.document.body.children).forEach(t=>t.addEventListener(`click`,Q,e)),r.document.documentElement.addEventListener(`click`,Q,e)}let c=!0,l=e=>q(i).some(t=>{if(typeof t==`string`)return Array.from(r.document.querySelectorAll(t)).some(t=>t===e.target||e.composedPath().includes(t));{let n=Yd(t);return n&&(e.target===n||e.composedPath().includes(n))}});function u(e){let t=q(e);return t&&t.$.subTree.shapeFlag===16}function d(e,t){let n=q(e),r=n.$.subTree&&n.$.subTree.children;return r==null||!Array.isArray(r)?!1:r.some(e=>e.el===t.target||t.composedPath().includes(e.el))}let f=n=>{let r=Yd(e);n.target!=null&&(!(r instanceof Element)&&u(e)&&d(e,n)||r&&r!==n.target&&!n.composedPath().includes(r)&&(`detail`in n&&n.detail===0&&(c=!l(n)),c?t(n):c=!0))},p=!1,m=[Xd(r,`click`,e=>{p||(p=!0,setTimeout(()=>{p=!1},0),f(e))},{passive:!0,capture:a}),Xd(r,`pointerdown`,t=>{let n=Yd(e);c=!l(t)&&!(!n||t.composedPath().includes(n))},{passive:!0}),o&&Xd(r,`blur`,n=>{setTimeout(()=>{let i=Yd(e),a=r.document.activeElement;for(;a?.shadowRoot;)a=a.shadowRoot.activeElement;a?.tagName===`IFRAME`&&!i?.contains(r.document.activeElement)&&t(n)},0)},{passive:!0})].filter(Boolean),h=()=>m.forEach(e=>e());return s?{stop:h,cancel:()=>{c=!1},trigger:e=>{c=!0,f(e),c=!1}}:h}function $d(){let e=/* @__PURE__ */ K(!1),t=Kc();return t&&Po(()=>{e.value=!0},t),e}/* @__NO_SIDE_EFFECTS__ */
function ef(e){let t=$d();return ll(()=>(t.value,!!e()))}function tf(e,t,n={}){let{window:r=Jd,...i}=n,a,o=/* @__PURE__ */ ef(()=>r&&`MutationObserver`in r),s=()=>{a&&=(a.disconnect(),void 0)},c=La(ll(()=>{let t=zd(q(e)).map(Yd).filter(Dd);return new Set(t)}),e=>{s(),o.value&&e.size&&(a=new MutationObserver(t),e.forEach(e=>a.observe(e,i)))},{immediate:!0,flush:`post`}),l=()=>a?.takeRecords(),u=()=>{c(),s()};return Cd(u),{isSupported:o,stop:u,takeRecords:l}}var nf=Symbol(`vueuse-ssr-width`);/* @__NO_SIDE_EFFECTS__ */
function rf(){let e=Ma()?/* @__PURE__ */ Td(nf,null):null;return typeof e==`number`?e:void 0}function af(e,t={}){let{window:n=Jd,ssrWidth:r=/* @__PURE__ */ rf()}=t,i=/* @__PURE__ */ ef(()=>n&&`matchMedia`in n&&typeof n.matchMedia==`function`),a=/* @__PURE__ */ K(typeof r==`number`),o=/* @__PURE__ */ K(),s=/* @__PURE__ */ K(!1);return Fa(()=>{if(a.value){a.value=!i.value;let t=q(e).split(`,`);s.value=t.some(e=>{let t=e.includes(`not all`),n=e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),i=e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),a=!!(n||i);return n&&a&&(a=r>=Rd(n[1])),i&&a&&(a=r<=Rd(i[1])),t?!a:a})}else i.value&&(o.value=n.matchMedia(q(e)),s.value=o.value.matches)}),Xd(o,`change`,e=>{s.value=e.matches},{passive:!0}),ll(()=>s.value)}var of=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{},sf=`__vueuse_ssr_handlers__`,cf=/* #__PURE__ */ lf();function lf(){return sf in of||(of[sf]=of[sf]||{}),of[sf]}function uf(e,t){return cf[e]||t}function df(e){return af(`(prefers-color-scheme: dark)`,e)}function ff(e){return e==null?`any`:e instanceof Set?`set`:e instanceof Map?`map`:e instanceof Date?`date`:typeof e==`boolean`?`boolean`:typeof e==`string`?`string`:typeof e==`object`?`object`:Number.isNaN(e)?`any`:`number`}var pf={boolean:{read:e=>e===`true`,write:e=>String(e)},object:{read:e=>JSON.parse(e),write:e=>JSON.stringify(e)},number:{read:e=>Number.parseFloat(e),write:e=>String(e)},any:{read:e=>e,write:e=>String(e)},string:{read:e=>e,write:e=>String(e)},map:{read:e=>new Map(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e.entries()))},set:{read:e=>new Set(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e))},date:{read:e=>new Date(e),write:e=>e.toISOString()}},mf=`vueuse-storage`;function hf(e,t,n,r={}){let{flush:i=`pre`,deep:a=!0,listenToStorageChanges:o=!0,writeDefaults:s=!0,mergeDefaults:c=!1,shallow:l,window:u=Jd,eventFilter:d,onError:f=e=>{console.error(e)},initOnMounted:p}=r,m=(l?K:Fi)(typeof t==`function`?t():t),h=ll(()=>q(e));if(!n)try{n=uf(`getDefaultStorage`,()=>Jd?.localStorage)()}catch(e){f(e)}if(!n)return m;let g=q(t),_=ff(g),v=r.serializer??pf[_],{pause:y,resume:b}=Wd(m,e=>C(e),{flush:i,deep:a,eventFilter:d});La(h,()=>T(),{flush:i});let x=!1;u&&o&&(n instanceof Storage?Xd(u,`storage`,e=>{(!p||x)&&T(e)},{passive:!0}):Xd(u,mf,e=>{(!p||x)&&E(e)})),p?Gd(()=>{x=!0,T()}):T();function S(e,t){if(u){let r={key:h.value,oldValue:e,newValue:t,storageArea:n};u.dispatchEvent(n instanceof Storage?new StorageEvent(`storage`,r):new CustomEvent(mf,{detail:r}))}}function C(e){try{let t=n.getItem(h.value);if(e==null)S(t,null),n.removeItem(h.value);else{let r=v.write(e);t!==r&&(n.setItem(h.value,r),S(t,r))}}catch(e){f(e)}}function w(e){let t=e?e.newValue:n.getItem(h.value);if(t==null)return s&&g!=null&&n.setItem(h.value,v.write(g)),g;if(!e&&c){let e=v.read(t);return typeof c==`function`?c(e,g):_===`object`&&!Array.isArray(e)?{...g,...e}:e}return typeof t==`string`?v.read(t):t}function T(e){if(!(e&&e.storageArea!==n)){if(e&&e.key==null)m.value=g;else if(!(e&&e.key!==h.value)){y();try{let t=v.write(m.value);(e===void 0||e?.newValue!==t)&&(m.value=w(e))}catch(e){f(e)}finally{e?ma(b):b()}}}}function E(e){T(e.detail)}return m}function gf(e,t,n={}){let{window:r=Jd,...i}=n,a,o=/* @__PURE__ */ ef(()=>r&&`ResizeObserver`in r),s=()=>{a&&=(a.disconnect(),void 0)},c=La(ll(()=>{let t=q(e);return Array.isArray(t)?t.map(e=>Yd(e)):[Yd(t)]}),e=>{if(s(),o.value&&r){a=new ResizeObserver(t);for(let t of e)t instanceof Element&&a.observe(t,i)}},{immediate:!0,flush:`post`}),l=()=>{s(),c()};return Cd(l),{isSupported:o,stop:l}}function _f(e,t={width:0,height:0},n={}){let{window:r=Jd,box:i=`content-box`}=n,a=ll(()=>{var t;return(t=Yd(e))==null||(t=t.namespaceURI)==null?void 0:t.includes(`svg`)}),o=/* @__PURE__ */ K(t.width),s=/* @__PURE__ */ K(t.height),{stop:c}=gf(e,([t])=>{let n=i===`border-box`?t.borderBoxSize:i===`content-box`?t.contentBoxSize:t.devicePixelContentBoxSize;if(r&&a.value){let t=Yd(e);if(t){let e=t.getBoundingClientRect();o.value=e.width,s.value=e.height}}else if(n){let e=zd(n);o.value=e.reduce((e,{inlineSize:t})=>e+t,0),s.value=e.reduce((e,{blockSize:t})=>e+t,0)}else o.value=t.contentRect.width,s.value=t.contentRect.height},n);Gd(()=>{let n=Yd(e);if(n&&`offsetWidth`in n){if(i===`content-box`&&r){let e=r.getComputedStyle(n),t=Number.parseFloat(e.paddingLeft)+Number.parseFloat(e.paddingRight),i=Number.parseFloat(e.paddingTop)+Number.parseFloat(e.paddingBottom),a=Number.parseFloat(e.borderLeftWidth)+Number.parseFloat(e.borderRightWidth),c=Number.parseFloat(e.borderTopWidth)+Number.parseFloat(e.borderBottomWidth);o.value=n.offsetWidth-t-a,s.value=n.offsetHeight-i-c}else o.value=n.offsetWidth,s.value=n.offsetHeight}else n&&(o.value=t.width,s.value=t.height)});let l=La(()=>Yd(e),e=>{o.value=e?t.width:0,s.value=e?t.height:0});function u(){c(),l()}return{width:o,height:s,stop:u}}function vf(e,t,n={}){let{root:r,rootMargin:i,threshold:a=0,window:o=Jd,immediate:s=!0}=n,c=/* @__PURE__ */ ef(()=>o&&`IntersectionObserver`in o),l=ll(()=>zd(q(e)).map(Yd).filter(Dd)),u=Q,d=/* @__PURE__ */ K(s),f=c.value?La(()=>[l.value,Yd(r),q(i),d.value],([e,n,r])=>{if(u(),!d.value||!e.length)return;let i=new IntersectionObserver(t,{root:Yd(n),rootMargin:r,threshold:a});e.forEach(e=>e&&i.observe(e)),u=()=>{i.disconnect(),u=Q}},{immediate:s,flush:`post`}):Q,p=()=>{u(),f(),d.value=!1};return Cd(p),{isSupported:c,isActive:d,pause(){u(),d.value=!1},resume(){d.value=!0},stop:p}}var yf=1;function bf(e,t={}){let{throttle:n=0,idle:r=200,onStop:i=Q,onScroll:a=Q,offset:o={left:0,right:0,top:0,bottom:0},observe:s={mutation:!1},eventListenerOptions:c={capture:!1,passive:!0},behavior:l=`auto`,window:u=Jd,onError:d=e=>{console.error(e)}}=t,f=typeof s==`boolean`?{mutation:s}:s,p=/* @__PURE__ */ K(0),m=/* @__PURE__ */ K(0),h=ll({get(){return p.value},set(e){_(e,void 0)}}),g=ll({get(){return m.value},set(e){_(void 0,e)}});function _(t,n){var r,i;if(!u)return;let a=q(e);if(!a)return;(r=a instanceof Document?u.document.body:a)==null||r.scrollTo({top:q(n)??g.value,left:q(t)??h.value,behavior:q(l)});let o=(a==null||(i=a.document)==null?void 0:i.documentElement)||a?.documentElement||a;h!=null&&(p.value=o.scrollLeft),g!=null&&(m.value=o.scrollTop)}let v=/* @__PURE__ */ K(!1),y=/* @__PURE__ */ Ci({left:!0,right:!1,top:!0,bottom:!1}),b=/* @__PURE__ */ Ci({left:!1,right:!1,top:!1,bottom:!1}),x=e=>{v.value&&(v.value=!1,b.left=!1,b.right=!1,b.top=!1,b.bottom=!1,i(e))},S=Vd(x,n+r),C=e=>{var t;if(!u)return;let n=(e==null||(t=e.document)==null?void 0:t.documentElement)||e?.documentElement||Yd(e),{display:r,flexDirection:i,direction:a}=u.getComputedStyle(n),s=a===`rtl`?-1:1,c=n.scrollLeft;b.left=c<p.value,b.right=c>p.value;let l=Math.abs(c*s)<=(o.left||0),d=Math.abs(c*s)+n.clientWidth>=n.scrollWidth-(o.right||0)-yf;r===`flex`&&i===`row-reverse`?(y.left=d,y.right=l):(y.left=l,y.right=d),p.value=c;let f=n.scrollTop;e===u.document&&!f&&(f=u.document.body.scrollTop),b.top=f<m.value,b.bottom=f>m.value;let h=Math.abs(f)<=(o.top||0),g=Math.abs(f)+n.clientHeight>=n.scrollHeight-(o.bottom||0)-yf;r===`flex`&&i===`column-reverse`?(y.top=g,y.bottom=h):(y.top=h,y.bottom=g),m.value=f},w=e=>{if(!u)return;let t=e.target.documentElement??e.target;C(t),v.value=!0,S(e),a(e)};return Xd(e,`scroll`,n?Hd(w,n,!0,!1):w,c),Gd(()=>{try{let t=q(e);if(!t)return;C(t)}catch(e){d(e)}}),f?.mutation&&e!=null&&e!==u&&e!==document&&tf(e,()=>{let t=q(e);t&&C(t)},{attributes:!0,childList:!0,subtree:!0}),Xd(e,`scrollend`,x,c),{x:h,y:g,isScrolling:v,arrivedState:y,directions:b,measure(){let t=q(e);u&&t&&C(t)}}}function xf(e,t,n={}){let{window:r=Jd}=n;return hf(e,t,r?.localStorage,n)}function Sf(e){let t=af(`(prefers-reduced-motion: reduce)`,e);return ll(()=>t.value?`reduce`:`no-preference`)}


var Cf={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},wf=(...e)=>{


let t=/* @__PURE__ */ new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)};


function Tf(e){return e!=null}function Ef(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??Cf.width,a=e.size??e.height??Cf.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?wf(...c):wf(`lucide`,...s,...c),u=t.absoluteStrokeWidth?Number(t.strokeWidth??Cf[`stroke-width`])*Number(e.size??e.width??Cf.width)/Number(t.size??t.width??Cf.width):t.strokeWidth??Cf[`stroke-width`];return[`svg`,{...Object.entries(Cf).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&Tf(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&Tf(t.width)&&{[r(`width`)]:t.width},...`height`in t&&Tf(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}


var Df=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},Of=e=>e===``,kf=e=>e?.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),Af=/* @__PURE__ */ Symbol(`lucide-icons`)






;function jf(){return ja(Af,{})}


var Mf=({name:e,iconNode:t,"icon-node":n,icon:r={name:e&&kf(e),node:t??n??[],size:24,aliases:[]},absoluteStrokeWidth:i,"absolute-stroke-width":a,nonScalingStroke:o,"non-scaling-stroke":s,strokeWidth:c,"stroke-width":l,size:u,width:d=u,height:f=u,color:p,...m},{slots:h})=>{let{size:g,color:_,strokeWidth:v=2,absoluteStrokeWidth:y=!1,nonScalingStroke:b=!1,class:x=``}=jf(),S=Of(i)||Of(a)||i===!0||a===!0||y===!0,C=Of(o)||Of(s)||o===!0||s===!0||b===!0;delete m.class;let w=h.default?.(),[,T,E=[]]=Ef(r,{color:p??_,width:d??u??g,height:f??u??g,strokeWidth:c??l??v,absoluteStrokeWidth:S,nonScalingStroke:C,className:x,hasA11yProp:w!=null&&w.length>0||Df(m),attributes:m});return ul(`svg`,T,[...E.map(([e,t])=>ul(e,t)),...w??[]])};


function $(e,t=[]){let n=typeof e==`string`?{name:e,node:t}:e;return(e,{slots:t})=>ul(Mf,{...e,icon:n},t.default?{default:t.default}:void 0)}


var Nf=$({name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`,key:`s699le`}],[`path`,{d:`m19 12-7 7-7-7`,key:`1idqje`}]]}),Pf=$({name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]}),Ff=$({name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]}),If=$({name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]}),Lf=$({name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`,key:`hav0vg`}],[`path`,{d:`M12 19V5`,key:`x0mq9r`}]]}),Rf=$({name:`bookmark`,size:24,node:[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}]]}),zf=$({name:`cable`,size:24,node:[[`path`,{d:`M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z`,key:`trhst0`}],[`path`,{d:`M17 21v-2`,key:`ds4u3f`}],[`path`,{d:`M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10`,key:`1mo9zo`}],[`path`,{d:`M21 21v-2`,key:`eo0ou`}],[`path`,{d:`M3 5V3`,key:`1k5hjh`}],[`path`,{d:`M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z`,key:`1dd30t`}],[`path`,{d:`M7 5V3`,key:`1t1388`}]]}),Bf=$({name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]}),Vf=$({name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]}),Hf=$({name:`chevron-up`,size:24,node:[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]}),Uf=$({name:`cloud-off`,size:24,node:[[`path`,{d:`M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057`,key:`1uxyv8`}],[`path`,{d:`M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78`,key:`99tcn7`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]}),Wf=$({name:`cloud`,size:24,node:[[`path`,{d:`M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z`,key:`p7xjir`}]]}),Gf=$({name:`compass`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,key:`9ktpf1`}]]}),Kf=$({name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]}),qf=$({name:`ellipsis`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}],[`circle`,{cx:`19`,cy:`12`,r:`1`,key:`1wjl8i`}],[`circle`,{cx:`5`,cy:`12`,r:`1`,key:`1pcz8c`}]],aliases:[`more-horizontal`]}),Jf=$({name:`external-link`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]}),Yf=$({name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]}),Xf=$({name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]}),Zf=$({name:`flame`,size:24,node:[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`,key:`1slcih`}]]}),Qf=$({name:`grid-2x2`,size:24,node:[[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`M3 12h18`,key:`1i2n21`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}]],aliases:[`grid-2-x-2`]}),$f=$({name:`heart`,size:24,node:[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,key:`mvr1a0`}]]}),ep=$({name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]],aliases:[`home`]}),tp=$({name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}],[`circle`,{cx:`9`,cy:`9`,r:`2`,key:`af1f0g`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,key:`1xmnt7`}]]}),np=$({name:`library-big`,size:24,node:[[`rect`,{width:`8`,height:`18`,x:`3`,y:`3`,rx:`1`,key:`oynpb5`}],[`path`,{d:`M7 3v18`,key:`bbkbws`}],[`path`,{d:`M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z`,key:`1qboyk`}]]}),rp=$({name:`list`,size:24,node:[[`path`,{d:`M3 5h.01`,key:`18ugdj`}],[`path`,{d:`M3 12h.01`,key:`nlz23k`}],[`path`,{d:`M3 19h.01`,key:`noohij`}],[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M8 12h13`,key:`1za7za`}],[`path`,{d:`M8 19h13`,key:`m83p4d`}]]}),ip=$({name:`map-pin`,size:24,node:[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]}),ap=$({name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]}),op=$({name:`message-square`,size:24,node:[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}]]}),sp=$({name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`,key:`48i651`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`,key:`1svkeh`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`,key:`vw1qmm`}]]}),cp=$({name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]}),lp=$({name:`pipette`,size:24,node:[[`path`,{d:`m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12`,key:`1y3wsu`}],[`path`,{d:`m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z`,key:`110lr1`}],[`path`,{d:`m2 22 .414-.414`,key:`jhxm08`}]]}),up=$({name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]}),dp=$({name:`refresh-cw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]}),fp=$({name:`rotate-ccw-clock`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}],[`path`,{d:`M12 7v5l4 2`,key:`1fdv2h`}]],aliases:[`history`]}),pp=$({name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]}),mp=$({name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]}),hp=$({name:`smartphone`,size:24,node:[[`rect`,{width:`14`,height:`20`,x:`5`,y:`2`,rx:`2`,ry:`2`,key:`1yt0o3`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}]]}),gp=$({name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]}),_p=$({name:`tag`,size:24,node:[[`path`,{d:`M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z`,key:`vktsd0`}],[`circle`,{cx:`7.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`kqv944`}]]}),vp=$({name:`tags`,size:24,node:[[`path`,{d:`M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z`,key:`16rjxf`}],[`path`,{d:`M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193`,key:`178nd4`}],[`circle`,{cx:`10.5`,cy:`6.5`,r:`.5`,fill:`currentColor`,key:`12ikhr`}]]}),yp=$({name:`trash`,size:24,node:[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]],aliases:[`trash-2`]}),bp=$({name:`upload`,size:24,node:[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]}),xp=$({name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]})




















































































;function Sp(e){return typeof e==`object`?e.key:e}function Cp(e,t){let n=e.length;return new Proxy(e,{get(e,r,i){if(typeof r==`string`){let i=r.charCodeAt(0);if(i>=48&&i<=57){let i=+r;if(Number.isInteger(i)&&i>=0&&i<n){let n=e[i];if(typeof n!=`object`){let r=t[i*2];n=e[i]={index:i,key:n,start:r,size:t[i*2+1],end:r+t[i*2+1],lane:0}}return n}}if(r===`length`)return n}return Reflect.get(e,r,i)}})}function wp(e,t,n){let r=n.initialDeps??[],i,a=!0;function o(){let o=e();return(o.length!==r.length||o.some((e,t)=>r[t]!==e))&&(r=o,i=t(...o),n?.onChange&&!(a&&n.skipInitialOnChange)&&n.onChange(i),a=!1),i}return o.updateDeps=e=>{r=e},o}function Tp(e,t){if(e===void 0)throw Error(`Unexpected undefined${t?`: ${t}`:``}`);return e}var Ep=(e,t)=>Math.abs(e-t)<1.01,Dp=(e,t,n)=>{let r;return Object.assign(function(...i){e.clearTimeout(r),r=e.setTimeout(()=>t.apply(this,i),n)},{cancel:()=>{e.clearTimeout(r)}})};function Op({offset:e,isScrolling:t,elementMax:n,holdOffset:r,scrollOffset:i,pendingWrite:a,clampedMaxAtWrite:o}){return t&&a===null&&e===i?`spurious`:a!==null&&Math.abs(e-a.target)<1.5?`readBack`:a!==null&&!a.smooth&&n!==null&&a.target>n+r+.5&&Math.abs(e-(n+r))<1.5||a!==null&&!a.smooth&&a.lowMaxes?.some(t=>Math.abs(e-t)<1.5)?`clampedReadBack`:o!==null&&Math.abs(e-o)<1.5?`clampedEcho`:`external`}var kp=e=>e===`smooth`||e===`smoothFinishing`;function Ap({kind:e,offset:t,command:n,target:r}){return e!==`spurious`&&e!==`readBack`&&e!==`clampedReadBack`&&n?.index!=null&&n.phase!==`queued`&&!kp(n.phase)&&!Ep(t,n.lastTargetOffset)&&!Ep(t,r())&&e!==`clampedEcho`}var jp=40;function Mp(e){let t=e[e.length-1];if(t===void 0)return!1;let n=e.length-2;for(;n>=0&&t.t-e[n].t<jp;)n--;if(n<0)return!1;let r=e[n],i=n-1;for(;i>=0&&r.t-e[i].t<jp;)i--;if(i<0)return!1;let a=e[i],o=(t.offset-r.offset)/(t.t-r.t),s=(r.offset-a.offset)/(r.t-a.t);return o*s>=0&&Math.abs(o)>=2*Math.abs(s)&&Math.abs(o)-Math.abs(s)>=.8}function Np(e){let t=e[e.length-1];if(t===void 0)return!1;let n=e.length-2;for(;n>=0&&t.t-e[n].t<jp;)n--;if(n<0)return!1;let r=e[n];return Math.abs(t.offset-r.offset)/(t.t-r.t)>=.05}var Pp,Fp=()=>{if(Pp!==void 0)return Pp;if(typeof navigator>`u`)return Pp=!1;if(/iP(hone|od|ad)/.test(navigator.userAgent))return Pp=!0;let e=navigator.maxTouchPoints;return Pp=navigator.platform===`MacIntel`&&e!==void 0&&e>0},Ip,Lp=()=>Ip===void 0?Ip=Fp()&&typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(`overflow-anchor: auto`):Ip,Rp=()=>!Fp()||Lp(),zp={capture:!0,passive:!0},Bp=class{constructor(e){this.host=e,this._touch=null,this.inMotion=()=>this._touch!==null&&this._touch.phase!==`lateFling`,this.dragging=()=>this._touch?.phase===`down`&&this._touch.moved,this.tail=()=>this._touch?.phase===`tail`?this._touch.moved?`fling`:`tap`:null,this.onScroll=({isScrolling:e,ownReadBack:t,moved:n,external:r})=>(e&&this._touch?.phase===`tail`?this._openTail(this._touch.moved||!t,!1):this._touch?.phase===`lateFling`&&(this.host.now()>this._touch.until?this._touch=null:r&&e&&n&&this._openTail(!0,!1)),!t&&e&&n&&this._touch?.phase===`down`?(this._touch.moved=!0,!0):!1),this.touchStart=()=>{this.end(),this._touch={phase:`down`,moved:!1}},this.touchEnd=()=>{let e=this._touch?.phase===`down`&&this._touch.moved;this.end(),this._openTail(e,e)},this.end=()=>{let e=this.host.getWindow();this._touch?.phase===`tail`&&e!=null&&e.clearTimeout(this._touch.timerId),this._touch=null},this.listen=e=>{let t=()=>this.touchStart(),n=()=>this.touchEnd();return e.addEventListener(`touchstart`,t,zp),e.addEventListener(`touchend`,n,zp),e.addEventListener(`touchcancel`,n,zp),()=>{e.removeEventListener(`touchstart`,t,zp),e.removeEventListener(`touchend`,n,zp),e.removeEventListener(`touchcancel`,n,zp),this.end()}},this._openTail=(e,t)=>{let n=this.host.getWindow();if(n==null)return;this.end();let r={phase:`tail`,moved:e,awaitingFling:t,timerId:n.setTimeout(()=>{this.host.tailStillMoving()?this._openTail(r.moved,r.awaitingFling):(this._touch=r.awaitingFling?{phase:`lateFling`,until:this.host.now()+1e3}:null,this.host.onTailClosed())},150)};this._touch=r}}get touch(){return this._touch}},Vp=e=>{let{clientWidth:t,clientHeight:n}=e;return{width:t,height:n}},Hp=e=>{let t=/* @__PURE__ */ new Set;return{schedule:n=>{let r=e.requestAnimationFrame(()=>{t.delete(r),n()});t.add(r)},cancel:()=>{t.forEach(t=>e.cancelAnimationFrame(t)),t.clear()}}},Up=e=>e,Wp=e=>{let t=e.overscan*Math.max(e.lanes??1,1),n=Math.max(e.startIndex-t,0),r=Math.min(e.endIndex+t,e.count-1)-n+1,i=Array(r);for(let e=0;e<r;e++)i[e]=n+e;return i},Gp=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=e.targetWindow;if(!r)return;let i=e=>{let{width:n,height:r}=e;t({width:Math.round(n),height:Math.round(r)})};if(i(Vp(n)),!r.ResizeObserver)return()=>{};let a=Hp(r),o=new r.ResizeObserver(()=>{let t=()=>{i(Vp(n))};e.options.useAnimationFrameWithResizeObserver?a.schedule(t):t()});return o.observe(n,{box:`content-box`}),()=>{o.unobserve(n),a.cancel()}},Kp={passive:!0},qp=typeof window>`u`||`onscrollend`in window,Jp=(e,t,n)=>{let r=e.scrollElement;if(!r)return;let i=e.targetWindow;if(!i)return;let a=e.options.useScrollendEvent&&qp,o=0,s=a?null:Dp(i,()=>t(n(r),!1),e.options.isScrollingResetDelay),c=e=>()=>{o=n(r),s?.(),t(o,e)},l=c(!0),u=c(!1);return r.addEventListener(`scroll`,l,Kp),a&&r.addEventListener(`scrollend`,u,Kp),()=>{r.removeEventListener(`scroll`,l),a&&r.removeEventListener(`scrollend`,u),s?.cancel()}},Yp=(e,t)=>Jp(e,t,t=>{let{horizontal:n,isRtl:r}=e.options;return n?t.scrollLeft*(r&&-1||1):t.scrollTop}),Xp=(e,t,n)=>{if(n.options.useCachedMeasurements){let t=n.indexFromElement(e),r=n.options.getItemKey(t);return n.itemSizeCache.get(r)??n.options.estimateSize(t)}if(t?.borderBoxSize){let e=t.borderBoxSize[0];if(e)return Math.round(e[n.options.horizontal?`inlineSize`:`blockSize`])}if(!t){let t=n.indexFromElement(e),r=n.options.getItemKey(t),i=n.itemSizeCache.get(r);if(i!==void 0)return i}return e[n.options.horizontal?`offsetWidth`:`offsetHeight`]},Zp=(e,{adjustments:t=0,behavior:n},r)=>{var i;let{scrollElement:a,options:o}=r,s=e+t,c=o.horizontal&&o.isRtl&&a!==null&&`ownerDocument`in a;(i=a?.scrollTo)==null||i.call(a,{[o.horizontal?`left`:`top`]:c?-s:s,behavior:n})},Qp=(e,t)=>e===`smooth`?t?`smoothLanded`:`smooth`:`instant`,$p=e=>e?.phase===`smooth`||e?.phase===`smoothLanded`;function em(e,t,n,r){if(t===0)return!1;let i=r(0),a=/* @__PURE__ */ new Set,o=0;for(;o<e;){let e=n(o);if(e===i)break;a.add(e),o++}let s=e-o;if(s===0||s>=t)return!1;for(let e=0;e<s;e++)if(r(e)!==n(o+e))return!1;for(let e=s;e<t;e++)if(a.has(r(e)))return!1;return!0}var tm=class{constructor(e){this.unsubs=[],this.scrollElement=null,this.targetWindow=null,this.isScrolling=!1,this.scrollState=null,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache=/* @__PURE__ */ new Map,this.itemSizeCacheVersion=0,this.laneAssignments=/* @__PURE__ */ new Map,this.pendingMin=null,this.prevLanes=void 0,this.lanesChangedFlag=!1,this.lanesSettling=!1,this.pendingScrollAnchor=null,this.scrollRect=null,this.scrollOffset=null,this.scrollDirection=null,this._holdOffset=0,this._reportedOverscroll=!1,this._iosGesture=new Bp({getWindow:()=>this.targetWindow,now:()=>this.now(),tailStillMoving:()=>{let e=this.scrollState;if(e?.phase!==`queued`||this.pendingWrite!==null)return!1;let t=this._readElementOffset();return t===null||this._lastElementOffset===null||Math.abs(t-this._lastElementOffset)<1?!1:(this._lastElementOffset=t,e.samples=[...e.samples??[],{t:this.now(),offset:t}],!0)},onTailClosed:()=>{let e=this.scrollState;e?.phase===`queued`&&Np(e.samples??[])&&(this.scrollState=null),this._flushHoldIfReady(!0),this._writeAwaitingCommand(),this._retryClampedAdjustment()}}),this._lastElementOffset=null,this.pendingWrite=null,this._clampedAdjustment=null,this.elementsCache=/* @__PURE__ */ new Map,this._resizeBatch=null,this.now=()=>{var e;return((e=this.targetWindow?.performance)?.now)?.call(e)??Date.now()},this.observer=/* @__PURE__ */ (()=>{let e=null,t=null,n=!1,r=!1,i=/* @__PURE__ */ new Set,a=()=>{if(e)return e;let r=this.targetWindow;if(!r||!r.ResizeObserver)return null;let i=t=Hp(r);return e=new r.ResizeObserver(e=>{let t=()=>{let t={sync:!1};this._resizeBatch=t;try{e.forEach(o)}finally{this._resizeBatch=null,t.notify&&(this.notify(t.sync),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment(),this.measureElement(null))}};if(this.options.useAnimationFrameWithResizeObserver)i.schedule(t);else{n=!0;try{t()}finally{n=!1}}})},o=e=>{let t=e.target,n=this.indexFromElement(t);if(t.isConnected)this.isIndexInRange(n)&&this.shouldMeasureDuringScroll(n)&&this.resizeItem(n,this.options.measureElement(t,e,this));else{this.observer.unobserve(t);for(let[e,n]of this.elementsCache)if(n===t){this.elementsCache.delete(e);break}}};return{disconnect:()=>{var n;(n=a())==null||n.disconnect(),t?.cancel(),i.clear(),r=!1,e=null,t=null},observe:o=>{let s=a();s&&(n?(i.add(o),r||(r=!0,t?.schedule(()=>{r=!1,i.forEach(t=>{t.isConnected&&e?.observe(t,{box:`border-box`})}),i.clear()}))):s.observe(o,{box:`border-box`}))},unobserve:e=>{var t;i.delete(e),(t=a())==null||t.unobserve(e)}}})(),this.range=null,this.setOptions=e=>{let t={debug:!1,initialOffset:0,overscan:1,paddingStart:0,paddingEnd:0,scrollPaddingStart:0,scrollPaddingEnd:0,horizontal:!1,getItemKey:Up,rangeExtractor:Wp,onChange:()=>{},measureElement:Xp,initialRect:{width:0,height:0},scrollMargin:0,gap:0,indexAttribute:`data-index`,initialMeasurementsCache:[],lanes:1,anchorTo:`start`,followOnAppend:!1,scrollEndThreshold:1,isScrollingResetDelay:150,enabled:!0,isRtl:!1,useScrollendEvent:!1,useAnimationFrameWithResizeObserver:!1,laneAssignmentMode:`estimate`,useCachedMeasurements:!1};for(let n in e){let r=e[n];r!==void 0&&(t[n]=r)}let n=this.options,r=null,i=null,a=!1;if(n!==void 0&&n.enabled&&t.enabled&&t.anchorTo===`end`&&this.scrollElement!==null){let e=n.count,o=t.count,s=this.getMeasurements(),c=this._singleLaneMeasurements?.items??s,l=e=>Sp(c[e]),u=e>0?l(0):null,d=e>0?l(e-1):null;if(o!==e||e>0&&o>0&&(t.getItemKey(0)!==u||t.getItemKey(o-1)!==d)){a=!0;let c=e>0?this.getVirtualItemForOffset(this.getScrollOffset())??s[0]:null;c&&(r=[c.key,this.getScrollOffset()-c.start]);let u=t.followOnAppend===!0?`auto`:t.followOnAppend||null;u&&o>0&&this.isAtEnd(n.scrollEndThreshold)&&(e===0||t.getItemKey(o-1)!==d)&&(o>e||em(e,o,l,t.getItemKey))&&(i=u)}}this.options=t,a&&(this.pendingMin=0,this.itemSizeCacheVersion++);let o=null;if(r&&this.scrollOffset!==null&&!this._awaitingCommandReadBack()){let[e,t]=r,n=this.getMeasurements(),{count:a,getItemKey:s}=this.options,c=0;for(;c<a&&s(c)!==e;)c++;if(c<a){let e=n[c];if(e){let n=Math.max(0,e.start+t);!i&&n!==this.scrollOffset&&(o=n-this.scrollOffset,this.scrollOffset=n)}}}i?this.pendingScrollAnchor={kind:`follow`,behavior:i}:o!==null&&(this._canWriteScroll()?this.pendingScrollAnchor={kind:`anchor`,delta:o}:(this._holdOffset+=o,this._followOffsetTarget(o)))},this.notify=e=>{var t,n;(n=(t=this.options).onChange)==null||n.call(t,this,e)},this.maybeNotify=wp(()=>(this.calculateRange(),[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]),e=>{this.notify(e)},{key:!1,debug:()=>this.options.debug,initialDeps:[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]}),this.cleanup=()=>{var e;this.unsubs.filter(Boolean).forEach(e=>e()),this.unsubs=[],this.observer.disconnect(),this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null,(e=this._momentumStop)==null||e.restore(),this._momentumStop=null,this.isScrolling=!1,this.scrollDirection=null,this._holdOffset=0,this._reportedOverscroll=!1,this._clampedAdjustment=null,this.pendingWrite=null,this.scrollElement=null,this.targetWindow=null},this._didMount=()=>()=>{this.cleanup()},this._willUpdate=()=>{let e=this.options.enabled?this.options.getScrollElement():null;if(this.scrollElement!==e){if(this.cleanup(),!e){this.maybeNotify();return}this.scrollElement=e,this.targetWindow=this.scrollElement&&`ownerDocument`in this.scrollElement?this.scrollElement.ownerDocument.defaultView:this.scrollElement?.window??null,this.elementsCache.forEach(e=>{this.observer.observe(e)}),this.unsubs.push(this.options.observeElementRect(this,e=>{this.scrollRect=e,this.maybeNotify()})),this.unsubs.push(this.options.observeElementOffset(this,(e,t)=>{let n=t?this._elementMaxScrollOffset():null,r=this._reportedOverscroll;this._reportedOverscroll=e<0||n!==null&&e>n+1;let i=e;this._lastElementOffset=i,e=this._toLayoutOffset(e);let a=this._classifyScrollEvent(e,t,n);if(a===`spurious`)return;a===`readBack`?e=this.pendingWrite.target:a===`clampedReadBack`&&this.scrollState?.index!=null&&e<this.getMaxScrollOffset()-1.5?this.scrollState.lastTargetOffset=e:Ap({kind:a,offset:e,command:this.scrollState,target:()=>this.getScrollStateTarget(this.scrollState)})&&(this.scrollState=null),this.pendingWrite=null,this._clampedAdjustment!==null&&Math.abs(e-this._clampedAdjustment.maxAtWrite)>=1.5&&(this._clampedAdjustment=null);let o=this.getScrollOffset(),s=this.scrollDirection;this.scrollDirection=t?o===e?this.scrollDirection:o<e?`forward`:`backward`:null,this.scrollOffset=e,this.isScrolling=t;let c=this.scrollState;if(c?.phase===`queued`&&a===`external`&&t){if(r||this._reportedOverscroll)c.samples=[];else{let e=this.now();c.samples=[...(c.samples??[]).filter(t=>e-t.t<=200),{t:e,offset:i}],(s!==null&&this.scrollDirection!==s||Mp(c.samples))&&(this.scrollState=null)}}this._iosGesture.onScroll({isScrolling:t,ownReadBack:a===`readBack`,moved:e!==o,external:a===`external`&&this.scrollState?.phase!==`smooth`&&this.scrollState?.phase!==`smoothFinishing`})&&this.scrollState?.phase===`queued`&&(this.scrollState=null),this._flushHoldIfReady(!0),this.scrollState&&this.scheduleScrollReconcile(),this.maybeNotify()})),`addEventListener`in this.scrollElement&&this.unsubs.push(this._iosGesture.listen(this.scrollElement)),this._scrollToOffset(this.getScrollOffset())}this._noteClampMax();let t=this.pendingScrollAnchor;this.pendingScrollAnchor=null,t&&this.scrollElement&&this.options.enabled&&(t.kind===`anchor`?this._canWriteScroll()?$p(this.scrollState)&&!Ep(this.getScrollOffset()-t.delta,this.scrollState.lastTargetOffset)||(this._followOffsetTarget(t.delta),this._scrollToOffset(this.getScrollOffset())):(this._holdOffset+=t.delta,this._followOffsetTarget(t.delta),this.notify(!1)):this.scrollToEnd({behavior:t.behavior})),this._flushHoldIfReady(!1),this._retryClampedAdjustment()},this._classifyScrollEvent=(e,t,n)=>Op({offset:e,isScrolling:t,elementMax:n,holdOffset:this._holdOffset,scrollOffset:this.scrollOffset,pendingWrite:this.pendingWrite,clampedMaxAtWrite:this._clampedAdjustment?.maxAtWrite??null}),this._retryClampedAdjustment=()=>{if(this._clampedAdjustment===null||!this.scrollElement||!this.options.enabled||!this._canWriteScroll())return;let{target:e,maxAtWrite:t}=this._clampedAdjustment,n=this.getMaxScrollOffset();n>t+.5&&(this._clampedAdjustment=e>n+.5?{target:e,maxAtWrite:n}:null,this._scrollToOffset(e))},this._writeAwaitingCommand=()=>{let e=this.scrollState;if(e===null||e.phase!==`queued`)return;let{behavior:t}=e;this.getMeasurements();let n=this.getScrollStateTarget(e);e.lastTargetOffset=n,this._clampedAdjustment=null,e.phase=Qp(t,e.index!=null&&Ep(n,this.getScrollOffset())),this._scrollToOffset(n,{behavior:t}),this.scheduleScrollReconcile()},this._readElementOffset=()=>{let e=this.scrollElement;if(e==null)return null;let{horizontal:t,isRtl:n}=this.options;return typeof e.scrollTop==`number`?t?e.scrollLeft*(n&&-1||1):e.scrollTop:typeof e.scrollY==`number`?t?e.scrollX:e.scrollY:null},this._canWriteScroll=()=>!(Fp()&&this._iosGesture.inMotion())&&!this._reportedOverscroll,this._flushHoldIfReady=e=>{if(this._holdOffset===0||!this.scrollElement||!this.options.enabled||!this._canWriteScroll()||this.scrollState?.phase===`smooth`)return;this._holdOffset=0,this.scrollOffset!==null&&this.scrollOffset<0&&(this.scrollOffset=0),this.notify(e);let t=this.getCommandWrittenOffset()??this.getScrollOffset();this._clampedAdjustment=this._clampedBy(t),this._scrollToOffset(t)},this.rafId=null,this.getSize=()=>this.options.enabled?(this.scrollRect=this.scrollRect??this.options.initialRect,this.scrollRect[this.options.horizontal?`width`:`height`]):(this.scrollRect=null,0),this.getScrollOffset=()=>this.options.enabled?(this.scrollOffset=this.scrollOffset??(typeof this.options.initialOffset==`function`?this.options.initialOffset():this.options.initialOffset),this.scrollOffset):(this.scrollOffset=null,0),this.getMeasurementOptions=wp(()=>[this.options.count,this.options.paddingStart,this.options.scrollMargin,this.options.getItemKey,this.options.enabled,this.options.lanes,this.options.laneAssignmentMode,this.options.gap],(e,t,n,r,i,a,o,s)=>(this.prevLanes!==void 0&&this.prevLanes!==a&&(this.lanesChangedFlag=!0),this.prevLanes=a,this.pendingMin=null,{count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s}),{key:!1}),this.isIndexInRange=e=>e>=0&&e<this.options.count,this.getMeasurements=wp(()=>[this.getMeasurementOptions(),this.itemSizeCacheVersion],({count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s},c)=>{let l=this.itemSizeCache;if(!i)return this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),[];if(this.laneAssignments.size>e)for(let t of this.laneAssignments.keys())t>=e&&this.laneAssignments.delete(t);this.lanesChangedFlag&&(this.lanesChangedFlag=!1,this.lanesSettling=!0,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.pendingMin=null),this.measurementsCache.length===0&&!this.lanesSettling&&(this.measurementsCache=this.options.initialMeasurementsCache,this.measurementsCache.forEach(e=>{this.itemSizeCache.set(e.key,e.size)}));let u=this.lanesSettling?0:this.pendingMin??0;if(this.pendingMin=null,this.lanesSettling&&this.measurementsCache.length===e&&(this.lanesSettling=!1),a===1){let i=e*2,a=this._singleLaneMeasurements?.flat;if(!a||a.length<i){let e=new Float64Array(i);a&&u>0&&e.set(a.subarray(0,u*2)),a=e}let o=u===0?Array(e):this._singleLaneMeasurements.items.slice(),c;if(u===0)c=t+n;else{let e=u-1;c=a[e*2]+a[e*2+1]+s}for(let t=u;t<e;t++){let e=r(t);o[t]=e;let n=l.get(e),i=typeof n==`number`?n:this.options.estimateSize(t);a[t*2]=c,a[t*2+1]=i,c+=i+s}this._singleLaneMeasurements={flat:a,items:o};let d=Cp(o,a);return this.measurementsCache=d,d}let d=this.measurementsCache.slice(0,u),f=Array(a).fill(void 0),p=new Float64Array(a),m=0;for(let e=0;e<u;e++){let t=d[e];t&&(f[t.lane]===void 0&&m++,f[t.lane]=e,p[t.lane]=t.end)}for(let i=u;i<e;i++){let e=r(i),c=this.laneAssignments.get(i),u,h,g=o===`estimate`||l.has(e);if(c!==void 0&&this.options.lanes>1){u=c;let e=f[u],r=e===void 0?void 0:d[e];h=r?r.end+s:t+n}else if(m===a){let e=0,t=p[0],n=f[0];for(let r=1;r<a;r++){let i=p[r];(i<t||i===t&&f[r]<n)&&(e=r,t=i,n=f[r])}u=e,h=t+s,g&&this.laneAssignments.set(i,u)}else u=i%this.options.lanes,h=t+n,g&&this.laneAssignments.set(i,u);let _=l.get(e),v=typeof _==`number`?_:this.options.estimateSize(i),y=h+v;d[i]={index:i,start:h,size:v,end:y,key:e,lane:u},f[u]===void 0&&m++,f[u]=i,p[u]=y}return this.measurementsCache=d,d},{key:!1,debug:()=>this.options.debug}),this.calculateRange=wp(()=>[this.getMeasurements(),this.getSize(),this.getScrollOffset(),this.options.lanes,this._getLayoutTotalSize()+this.options.scrollMargin],(e,t,n,r,i)=>{if(e.length===0||t===0)return this.range=null,null;let a=Math.max(i-t,0);return this.range=im(e,t,Math.min(n,a),r,r===1&&this._singleLaneMeasurements!==null?this._singleLaneMeasurements.flat:null),this.range},{key:!1,debug:()=>this.options.debug}),this.getVirtualIndexes=wp(()=>{let e=null,t=null,n=this.calculateRange();return n&&(e=n.startIndex,t=n.endIndex),this.maybeNotify.updateDeps([this.isScrolling,e,t]),[this.options.rangeExtractor,this.options.overscan,this.options.count,e,t,this.options.lanes]},(e,t,n,r,i,a)=>r===null||i===null?[]:e({startIndex:r,endIndex:i,overscan:t,count:n,lanes:a}),{key:!1,debug:()=>this.options.debug}),this.indexFromElement=e=>{let t=this.options.indexAttribute,n=e.getAttribute(t);return n?parseInt(n,10):(console.warn(`Missing attribute name '${t}={index}' on measured element.`),-1)},this.shouldMeasureDuringScroll=e=>{if(!$p(this.scrollState))return!0;let t=this.scrollState.index??this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;if(t!==void 0&&this.range){let n=Math.max(this.options.overscan,Math.ceil((this.range.endIndex-this.range.startIndex)/2)),r=Math.max(0,t-n),i=Math.min(this.options.count-1,t+n);return e>=r&&e<=i}return!0},this.measureElement=e=>{if(!e){this.elementsCache.forEach((e,t)=>{e.isConnected||(this.observer.unobserve(e),this.elementsCache.delete(t))});return}let t=this.indexFromElement(e);if(!this.isIndexInRange(t))return;let n=this.options.getItemKey(t),r=this.elementsCache.get(n);r!==e&&(r&&this.observer.unobserve(r),this.observer.observe(e),this.elementsCache.set(n,e)),e.isConnected&&(!this.isScrolling||this.scrollState)&&this.shouldMeasureDuringScroll(t)&&this.resizeItem(t,this.options.measureElement(e,void 0,this))},this.resizeItem=(e,t)=>{var n;if(!this.isIndexInRange(e))return;this._resizeBatch?.sync&&this.getMeasurements();let r,i,a,o=this._singleLaneMeasurements?.flat;if(this.options.lanes===1&&o!=null)a=this.options.getItemKey(e),i=o[e*2],r=o[e*2+1];else{let t=this.measurementsCache[e];if(!t)return;a=t.key,i=t.start,r=t.size}let s=this.itemSizeCache.get(a)??r,c=t-s;if(c!==0){let o=this.options.anchorTo===`end`&&!$p(this.scrollState)&&this.getVirtualDistanceFromEnd()<=this.options.scrollEndThreshold,l=o?this._getLayoutTotalSize():0,u=this.getScrollOffset(),d=this.itemSizeCache.has(a)?i+s<=u&&this.scrollDirection!==`backward`:i<u,f=!$p(this.scrollState)&&(this.shouldAdjustScrollPositionOnItemSizeChange===void 0?d:this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e]??{index:e,key:a,start:i,size:r,end:i+r,lane:0},c,this));(this.pendingMin===null||e<this.pendingMin)&&(this.pendingMin=e),this.itemSizeCache.set(a,t),this.itemSizeCacheVersion++;let p=!1;if(this._awaitingCommandReadBack()||(o?p=this.applyScrollAdjustment(this._getLayoutTotalSize()-l):f&&(p=this.applyScrollAdjustment(c))),this._resizeBatch){this._resizeBatch.notify=!0,(n=this._resizeBatch).sync||(n.sync=p);return}this.notify(p),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment()}},this.getVirtualItems=wp(()=>[this.getVirtualIndexes(),this.getMeasurements(),this._holdOffset],(e,t,n)=>{let r=[];for(let i=0,a=e.length;i<a;i++){let a=t[e[i]];r.push(n===0?a:{...a,start:a.start-n,end:a.end-n})}return r},{key:!1,debug:()=>this.options.debug}),this.getVirtualItemForOffset=e=>{let t=this.getMeasurements();if(t.length===0)return;let n=this._singleLaneMeasurements?.flat,r=this.options.lanes===1&&n!=null;return Tp(t[nm(0,t.length-1,r?e=>n[e*2]:e=>Tp(t[e]).start,e)])},this._noteClampMax=()=>{if(!this._awaitingCommandReadBack())return;let e=this._elementMaxScrollOffset();if(e===null)return;let t=this.pendingWrite,n=Math.max(e,0)+this._holdOffset;if(n>=t.target)return;let r=t.lowMaxes??=[];r[r.length-1]!==n&&r.push(n)},this.getMaxScrollOffset=()=>(this._elementMaxScrollOffset()??0)+this._holdOffset,this._toLayoutOffset=e=>{let t=e+this._holdOffset;return this.pendingScrollAnchor?.kind===`anchor`&&(t+=this.pendingScrollAnchor.delta),t},this._elementMaxScrollOffset=()=>{let e=this.scrollElement;if(e===null)return null;if(`scrollHeight`in e)return this.options.horizontal?e.scrollWidth-e.clientWidth:e.scrollHeight-e.clientHeight;if(`document`in e){let t=e.document.documentElement;return this.options.horizontal?t.scrollWidth-e.innerWidth:t.scrollHeight-e.innerHeight}return null},this._momentumStop=null,this._stopMomentum=e=>{let t=this.scrollElement,n=this.targetWindow;if(t===null||n===null)return;let r=`document`in t?t.document.scrollingElement:t;if(!r?.style)return;if(this._momentumStop){this._momentumStop.done=e;return}let{style:i}=r,a=this.options.horizontal?`overflow-x`:`overflow-y`,o=i.getPropertyValue(a),s=i.getPropertyPriority(a),c=()=>this.options.horizontal?r.clientHeight:r.clientWidth,l=c();if(i.setProperty(a,`hidden`,`important`),c()!==l){i.setProperty(a,o,s);return}let u={restore:()=>i.getPropertyValue(a)!==`hidden`||i.getPropertyPriority(a)!==`important`?!1:(i.setProperty(a,o,s),!0),done:e};this._momentumStop=u,n.requestAnimationFrame(()=>n.requestAnimationFrame(()=>{this._momentumStop===u&&(this._momentumStop=null,u.restore()&&u.done())}))},this._clampedBy=e=>{let t=this._elementMaxScrollOffset();if(t===null)return null;let n=t+this._holdOffset;return e>n+.5?{target:e,maxAtWrite:n}:null},this.getVirtualDistanceFromEnd=()=>Math.max(this._getLayoutTotalSize()+this.options.scrollMargin-this.getSize()-this.getScrollOffset(),0),this.getDistanceFromEnd=()=>Math.max(this.getMaxScrollOffset()-this.getScrollOffset(),0),this.isAtEnd=(e=this.options.scrollEndThreshold)=>this.getDistanceFromEnd()<=e,this.getOffsetForAlignment=(e,t,n=0)=>{if(!this.scrollElement)return 0;let r=this.getSize(),i=this.getScrollOffset();t===`auto`&&(t=e>=i+r?`end`:`start`),t===`center`?e+=(n-r)/2:t===`end`&&(e-=r);let a=this.getMaxScrollOffset();return Math.max(Math.min(a,e),0)},this.getOffsetForIndex=(e,t=`auto`)=>{e=Math.max(0,Math.min(e,this.options.count-1));let n=this.getSize(),r=this.getScrollOffset(),i=this.getMeasurements()[e];if(!i)return;if(t===`auto`){if(i.end>=r+n-this.options.scrollPaddingEnd)t=`end`;else if(i.start<=r+this.options.scrollPaddingStart)t=`start`;else return[r,t]}if(t===`end`&&e===this.options.count-1){let e=this.getMaxScrollOffset(),n=e-this.options.paddingEnd+this.options.scrollPaddingEnd;return[Math.max(Math.min(n,e),0),t]}let a=t===`end`?i.end+this.options.scrollPaddingEnd:i.start-this.options.scrollPaddingStart;return[this.getOffsetForAlignment(a,t,i.size),t]},this.scrollToOffset=(e,{align:t=`start`,behavior:n=`auto`}={})=>{this._startScroll({index:null,align:t},this.getOffsetForAlignment(e,t),n,`absolute`)},this.scrollToIndex=(e,{align:t=`auto`,behavior:n=`auto`}={})=>{e=Math.max(0,Math.min(e,this.options.count-1));let r=this.getOffsetForIndex(e,t);if(!r)return;let[i,a]=r;this._startScroll({index:e,align:a},i,n,`absolute`)},this.scrollBy=(e,{behavior:t=`auto`}={})=>{let n=this.getOffsetForAlignment((this.getCommandWrittenOffset()??this.getScrollOffset())+e,`start`);this._startScroll({index:null,align:`start`},n,t,`relative`)},this.scrollToEnd=({behavior:e=`auto`}={})=>{this.options.count>0?this._startScroll({index:this.options.count-1,align:`end`,toEnd:!0},Math.max(this.getMaxScrollOffset(),0),e,`absolute`):this.scrollToOffset(Math.max(this.getTotalSize()-this.getSize(),0),{behavior:e})},this.cancelScroll=()=>{this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null},this.getTotalSize=()=>Math.max(this._getLayoutTotalSize()-this._holdOffset,0),this._getLayoutTotalSize=()=>{let e=this.getMeasurements(),t;if(e.length===0)t=this.options.paddingStart;else if(this.options.lanes===1){let n=e.length-1,r=this._singleLaneMeasurements?.flat;t=r==null?e[n]?.end??0:r[n*2]+r[n*2+1]}else{let n=Array(this.options.lanes).fill(null),r=e.length-1;for(;r>=0&&n.some(e=>e===null);){let t=e[r];n[t.lane]===null&&(n[t.lane]=t.end),r--}t=Math.max(...n.filter(e=>e!==null))}return Math.max(t-this.options.scrollMargin+this.options.paddingEnd,0)},this.takeSnapshot=()=>{let e=[];if(this.itemSizeCache.size===0)return e;let t=this.getMeasurements();for(let n of t)n&&this.itemSizeCache.has(n.key)&&e.push({index:n.index,key:n.key,start:n.start,size:n.size,end:n.end,lane:n.lane});return e},this._scrollToOffset=(e,{adjustments:t,behavior:n}={})=>{let r={target:e+(t??0),smooth:n===`smooth`};return this.pendingWrite=r,this.options.scrollToFn(e-this._holdOffset,{behavior:n,adjustments:t},this),r},this.getCommandWrittenOffset=()=>this.scrollState!==null&&this.pendingWrite!==null&&!this.pendingWrite.smooth?this.pendingWrite.target:null,this._awaitingCommandReadBack=()=>{let e=this.getCommandWrittenOffset();return!(Fp()&&this._iosGesture.dragging())&&e!==null&&!Ep(e,this.getScrollOffset())},this._followOffsetTarget=e=>{this.scrollState!==null&&this.scrollState.index==null&&(this.scrollState.lastTargetOffset+=e)},this.measure=()=>{this.pendingMin=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.itemSizeCacheVersion++,this.notify(!1)},this.setOptions(e)}get scrollAdjustments(){return 0}applyScrollAdjustment(e,t){if(e===0)return!1;if(this._followOffsetTarget(e),this._canWriteScroll()){let n=this.getScrollOffset();this._clampedAdjustment=this._clampedBy(n+e);let r=this._scrollToOffset(n,{adjustments:e,behavior:t});return this.scrollOffset!==null&&(this.pendingWrite===r&&(this.scrollOffset+=e),this.scrollOffset<0&&(this.scrollOffset=0)),!0}return this._holdOffset+=e,this.scrollOffset!==null&&(this.scrollOffset+=e),!0}scheduleScrollReconcile(){this.targetWindow?this.rafId??=this.targetWindow.requestAnimationFrame(()=>{this.rafId=null,this.reconcileScroll()}):this.scrollState=null}getScrollStateTarget(e){let t=e.toEnd?[Math.max(this.getMaxScrollOffset(),0)]:e.index==null?void 0:this.getOffsetForIndex(e.index,e.align);return t?t[0]:e.lastTargetOffset}reconcileScroll(){if(!this.scrollState||!this.scrollElement)return;if(this.now()-this.scrollState.startedAt>5e3){this.scrollState=null;return}if(this.scrollState.phase===`queued`){this.scheduleScrollReconcile();return}this.getMeasurements();let e=this.getScrollStateTarget(this.scrollState),t=this.scrollState.index==null?1:this.options.useAnimationFrameWithResizeObserver?3:2,n=e!==this.scrollState.lastTargetOffset;if(!n&&Ep(e,this.getScrollOffset())){if(this.scrollState.phase===`smooth`?this.scrollState.phase=`smoothLanded`:this.scrollState.phase===`smoothFinishing`&&(this.scrollState.phase=`instant`),this.scrollState.stableFrames++,this.scrollState.stableFrames>=t){this.getScrollOffset()!==e&&this._scrollToOffset(e,{behavior:`auto`}),this.scrollState=null;return}}else if(this.scrollState.stableFrames=0,n){let t=this.getSize()||600,n=Math.abs(e-this.getScrollOffset()),r=$p(this.scrollState)&&n>t;this.scrollState.lastTargetOffset=e,r?this.scrollState.phase=`smooth`:this.scrollState.phase===`smooth`?this.scrollState.phase=`smoothFinishing`:this.scrollState.phase===`smoothLanded`&&(this.scrollState.phase=`instant`),this._scrollToOffset(e,{behavior:r?`smooth`:`auto`})}this.scheduleScrollReconcile()}_startScroll(e,t,n,r){this.pendingScrollAnchor=null,this._clampedAdjustment=null;let i=this._iosGesture.tail();if(r===`absolute`&&i!==null){if(i===`fling`&&Rp()){this._stopMomentum(()=>{this.scrollState?.phase!==`queued`||this._iosGesture.tail()!==`fling`||this._reportedOverscroll||(this._iosGesture.end(),this._flushHoldIfReady(!0),this._writeAwaitingCommand())}),this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,phase:`queued`,behavior:n,samples:[]},this.scheduleScrollReconcile();return}this._iosGesture.end()}this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,behavior:n,phase:Qp(n,e.index!=null&&Ep(t,this.getScrollOffset()))},this._scrollToOffset(t,{behavior:n}),this.scheduleScrollReconcile()}},nm=(e,t,n,r)=>{for(;e<=t;){let i=(e+t)/2|0,a=n(i);if(a<r)e=i+1;else if(a>r)t=i-1;else return i}return e>0?e-1:0};function rm(e,t,n){let r=0;for(;r<=t;){let i=(r+t)/2|0,a=e[i*2];if(a<n)r=i+1;else if(a>n)t=i-1;else return i}return r>0?r-1:0}function im(e,t,n,r,i){let a=e.length-1;if(e.length<=r)return{startIndex:0,endIndex:a};if(r===1&&i!==null){let e=rm(i,a,n),r=e,o=n+t;for(;r<a&&i[r*2]+i[r*2+1]<o;)r++;return{startIndex:e,endIndex:r}}let o=nm(0,a,t=>e[t].start,n),s=o;if(r===1)for(;s<a&&e[s].end<n+t;)s++;else if(r>1){let i=Array(r).fill(0);for(;s<a&&i.some(e=>e<n+t);){let t=e[s];i[t.lane]=t.end,s++}let c=Array(r).fill(n+t);for(;o>=0&&c.some(e=>e>=n);){let t=e[o];c[t.lane]=t.start,o--}o=Math.max(0,o-o%r),s=Math.min(a,s+(r-1-s%r))}return{startIndex:o,endIndex:s}}function am(e){let t=new tm(zi(e)),n=/* @__PURE__ */ K(t),r=t._didMount();return La(()=>zi(e).getScrollElement(),()=>{t._willUpdate()},{immediate:!0}),La(()=>zi(e),e=>{t.setOptions({...e,onChange:(t,r)=>{var i;Ri(n),(i=e.onChange)==null||i.call(e,t,r)}}),t._willUpdate(),Ri(n)},{immediate:!0}),dr(r),n}function om(e){return am(ll(()=>({observeElementRect:Gp,observeElementOffset:Yp,scrollToFn:Zp,...zi(e)})))}var sm=typeof window<`u`&&typeof document<`u`;typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope;function cm(e){return e||Kc()}function lm(e,t){cm(t)&&Ro(e,t)}sm&&window.document,sm&&window.navigator,sm&&window.location;var um=1/60*1e3,dm=typeof performance<`u`?()=>performance.now():()=>Date.now(),fm=typeof window<`u`?e=>window.requestAnimationFrame(e):e=>setTimeout(()=>e(dm()),um);function pm(e){let t=[],n=[],r=0,i=!1,a=!1,o=/* @__PURE__ */ new WeakSet,s={schedule:(e,a=!1,s=!1)=>{let c=s&&i,l=c?t:n;return a&&o.add(e),l.indexOf(e)===-1&&(l.push(e),c&&i&&(r=t.length)),e},cancel:e=>{let t=n.indexOf(e);t!==-1&&n.splice(t,1),o.delete(e)},process:c=>{if(i)a=!0;else{if(i=!0,[t,n]=[n,t],n.length=0,r=t.length,r)for(let n=0;n<r;n++){let r=t[n];r(c),o.has(r)&&(s.schedule(r),e())}i=!1,a&&(a=!1,s.process(c))}}};return s}var mm=40,hm=!0,gm=!1,_m=!1,vm={delta:0,timestamp:0},ym=[`read`,`update`,`preRender`,`render`,`postRender`],bm=ym.reduce((e,t)=>(e[t]=pm(()=>gm=!0),e),{}),xm=ym.reduce((e,t)=>{let n=bm[t];return e[t]=(e,t=!1,r=!1)=>(gm||Tm(),n.schedule(e,t,r)),e},{}),Sm=ym.reduce((e,t)=>(e[t]=bm[t].cancel,e),{});ym.reduce((e,t)=>(e[t]=()=>bm[t].process(vm),e),{});var Cm=e=>bm[e].process(vm),wm=e=>{gm=!1,vm.delta=hm?um:Math.max(Math.min(e-vm.timestamp,mm),1),vm.timestamp=e,_m=!0,ym.forEach(Cm),_m=!1,gm&&(hm=!1,fm(wm))},Tm=()=>{gm=!0,hm=!0,_m||fm(wm)},Em=()=>vm;function Dm(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n}var Om=(e,t,n)=>Math.min(Math.max(n,e),t),km=.001,Am=.01,jm=.05;function Mm({duration:e=800,bounce:t=.25,velocity:n=0,mass:r=1}){let i,a,o=1-t;o=Om(jm,1,o),e=Om(Am,10,e/1e3),o<1?(i=t=>{let r=t*o,i=r*e,a=r-n,s=Fm(t,o),c=Math.exp(-i);return km-a/s*c},a=t=>{let r=t*o*e,a=r*n+n,s=o**2*t**2*e,c=Math.exp(-r),l=Fm(t**2,o);return(-i(t)+km>0?-1:1)*((a-s)*c)/l}):(i=t=>-.001+Math.exp(-t*e)*((t-n)*e+1),a=t=>Math.exp(-t*e)*((n-t)*(e*e)));let s=5/e,c=Pm(i,a,s);if(e*=1e3,isNaN(c))return{stiffness:100,damping:10,duration:e};{let t=c**2*r;return{stiffness:t,damping:o*2*Math.sqrt(r*t),duration:e}}}var Nm=12;function Pm(e,t,n){let r=n;for(let n=1;n<Nm;n++)r-=e(r)/t(r);return r}function Fm(e,t){return e*Math.sqrt(1-t*t)}var Im=[`duration`,`bounce`],Lm=[`stiffness`,`damping`,`mass`];function Rm(e,t){return t.some(t=>e[t]!==void 0)}function zm(e){let t=Object.assign({velocity:0,stiffness:100,damping:10,mass:1,isResolvedFromDuration:!1},e);if(!Rm(e,Lm)&&Rm(e,Im)){let n=Mm(e);t=Object.assign(Object.assign(Object.assign({},t),n),{velocity:0,mass:1}),t.isResolvedFromDuration=!0}return t}function Bm(e){var{from:t=0,to:n=1,restSpeed:r=2,restDelta:i}=e,a=Dm(e,[`from`,`to`,`restSpeed`,`restDelta`]);let o={done:!1,value:t},{stiffness:s,damping:c,mass:l,velocity:u,duration:d,isResolvedFromDuration:f}=zm(a),p=Vm,m=Vm;function h(){let e=u?-(u/1e3):0,r=n-t,a=c/(2*Math.sqrt(s*l)),o=Math.sqrt(s/l)/1e3;if(i===void 0&&(i=Math.min(Math.abs(n-t)/100,.4)),a<1){let t=Fm(o,a);p=i=>{let s=Math.exp(-a*o*i);return n-s*((e+a*o*r)/t*Math.sin(t*i)+r*Math.cos(t*i))},m=n=>{let i=Math.exp(-a*o*n);return a*o*i*(Math.sin(t*n)*(e+a*o*r)/t+r*Math.cos(t*n))-i*(Math.cos(t*n)*(e+a*o*r)-t*r*Math.sin(t*n))}}else if(a===1)p=t=>n-Math.exp(-o*t)*(r+(e+o*r)*t);else{let t=o*Math.sqrt(a*a-1);p=i=>{let s=Math.exp(-a*o*i),c=Math.min(t*i,300);return n-s*((e+a*o*r)*Math.sinh(c)+t*r*Math.cosh(c))/t}}}return h(),{next:e=>{let t=p(e);if(f)o.done=e>=d;else{let a=m(e)*1e3,s=Math.abs(a)<=r,c=Math.abs(n-t)<=i;o.done=s&&c}return o.value=o.done?n:t,o},flipTarget:()=>{u=-u,[t,n]=[n,t],h()}}}Bm.needsInterpolation=(e,t)=>typeof e==`string`||typeof t==`string`;var Vm=e=>0,Hm=(e,t,n)=>{let r=t-e;return r===0?1:(n-e)/r},Um=(e,t,n)=>-n*e+n*t+e,Wm=(e,t)=>n=>Math.max(Math.min(n,t),e),Gm=e=>e%1?Number(e.toFixed(5)):e,Km=/(-)?([\d]*\.?[\d])+/g,qm=/(#[0-9a-f]{6}|#[0-9a-f]{3}|#(?:[0-9a-f]{2}){2,4}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,Jm=/^(#[0-9a-f]{3}|#(?:[0-9a-f]{2}){2,4}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;function Ym(e){return typeof e==`string`}var Xm={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>e},Zm=Object.assign(Object.assign({},Xm),{transform:Wm(0,1)});Object.assign(Object.assign({},Xm),{default:1});var Qm=(e=>({test:t=>Ym(t)&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}))(`%`);Object.assign(Object.assign({},Qm),{parse:e=>Qm.parse(e)/100,transform:e=>Qm.transform(e*100)});var $m=(e,t)=>n=>!!(Ym(n)&&Jm.test(n)&&n.startsWith(e)||t&&Object.prototype.hasOwnProperty.call(n,t)),eh=(e,t,n)=>r=>{if(!Ym(r))return r;let[i,a,o,s]=r.match(Km);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},th={test:$m(`hsl`,`hue`),parse:eh(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+Qm.transform(Gm(t))+`, `+Qm.transform(Gm(n))+`, `+Gm(Zm.transform(r))+`)`},nh=Wm(0,255),rh=Object.assign(Object.assign({},Xm),{transform:e=>Math.round(nh(e))}),ih={test:$m(`rgb`,`red`),parse:eh(`red`,`green`,`blue`),transform:({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+rh.transform(e)+`, `+rh.transform(t)+`, `+rh.transform(n)+`, `+Gm(Zm.transform(r))+`)`};function ah(e){let t=``,n=``,r=``,i=``;return e.length>5?(t=e.substr(1,2),n=e.substr(3,2),r=e.substr(5,2),i=e.substr(7,2)):(t=e.substr(1,1),n=e.substr(2,1),r=e.substr(3,1),i=e.substr(4,1),t+=t,n+=n,r+=r,i+=i),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}}var oh={test:$m(`#`),parse:ah,transform:ih.transform},sh={test:e=>ih.test(e)||oh.test(e)||th.test(e),parse:e=>ih.test(e)?ih.parse(e):th.test(e)?th.parse(e):oh.parse(e),transform:e=>Ym(e)?e:e.hasOwnProperty(`red`)?ih.transform(e):th.transform(e)},ch="${c}",lh="${n}";function uh(e){return isNaN(e)&&Ym(e)&&(e.match(Km)?.length??0)+(e.match(qm)?.length??0)>0}function dh(e){typeof e==`number`&&(e=`${e}`);let t=[],n=0,r=e.match(qm);r&&(n=r.length,e=e.replace(qm,ch),t.push(...r.map(sh.parse)));let i=e.match(Km);return i&&(e=e.replace(Km,lh),t.push(...i.map(Xm.parse))),{values:t,numColors:n,tokenised:e}}function fh(e){return dh(e).values}function ph(e){let{values:t,numColors:n,tokenised:r}=dh(e),i=t.length;return e=>{let t=r;for(let r=0;r<i;r++)t=t.replace(r<n?ch:lh,r<n?sh.transform(e[r]):Gm(e[r]));return t}}var mh=e=>typeof e==`number`?0:e;function hh(e){let t=fh(e);return ph(e)(t.map(mh))}var gh={test:uh,parse:fh,createTransformer:ph,getAnimatableNone:hh},_h=/* @__PURE__ */ new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function vh(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(Km)||[];if(!r)return e;let i=n.replace(r,``),a=+!!_h.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var yh=/([a-z-]*)\(.*?\)/g;Object.assign(Object.assign({},gh),{getAnimatableNone:e=>{let t=e.match(yh);return t?t.map(vh).join(` `):e}});function bh(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function xh({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=bh(s,r,e+1/3),a=bh(s,r,e),o=bh(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}var Sh=(e,t,n)=>{let r=e*e,i=t*t;return Math.sqrt(Math.max(0,n*(i-r)+r))},Ch=[oh,ih,th],wh=e=>Ch.find(t=>t.test(e)),Th=e=>`'${e}' is not an animatable color. Use the equivalent color code instead.`,Eh=(e,t)=>{let n=wh(e),r=wh(t);Th(e),Th(t);let i=n.parse(e),a=r.parse(t);n===th&&(i=xh(i),n=ih),r===th&&(a=xh(a),r=ih);let o=Object.assign({},i);return e=>{for(let t in o)t!==`alpha`&&(o[t]=Sh(i[t],a[t],e));return o.alpha=Um(i.alpha,a.alpha,e),n.transform(o)}},Dh=e=>typeof e==`number`,Oh=(e,t)=>n=>t(e(n)),kh=(...e)=>e.reduce(Oh);function Ah(e,t){return Dh(e)?n=>Um(e,t,n):sh.test(e)?Eh(e,t):Ph(e,t)}var jh=(e,t)=>{let n=[...e],r=n.length,i=e.map((e,n)=>Ah(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}},Mh=(e,t)=>{let n=Object.assign(Object.assign({},e),t),r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=Ah(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}};function Nh(e){let t=gh.parse(e),n=t.length,r=0,i=0,a=0;for(let e=0;e<n;e++)r||typeof t[e]==`number`?r++:t[e].hue===void 0?i++:a++;return{parsed:t,numNumbers:r,numRGB:i,numHSL:a}}var Ph=(e,t)=>{let n=gh.createTransformer(t),r=Nh(e),i=Nh(t);return r.numHSL===i.numHSL&&r.numRGB===i.numRGB&&r.numNumbers>=i.numNumbers?kh(jh(r.parsed,i.parsed),n):(`${e}${t}`,n=>`${n>0?t:e}`)},Fh=(e,t)=>n=>Um(e,t,n);function Ih(e){if(typeof e==`number`)return Fh;if(typeof e==`string`)return sh.test(e)?Eh:Ph;if(Array.isArray(e))return jh;if(typeof e==`object`)return Mh}function Lh(e,t,n){let r=[],i=n||Ih(e[0]),a=e.length-1;for(let n=0;n<a;n++){let a=i(e[n],e[n+1]);t&&(a=kh(Array.isArray(t)?t[n]:t,a)),r.push(a)}return r}function Rh([e,t],[n]){return r=>n(Hm(e,t,r))}function zh(e,t){let n=e.length,r=n-1;return i=>{let a=0,o=!1;if(i<=e[0]?o=!0:i>=e[r]&&(a=r-1,o=!0),!o){let t=1;for(;t<n&&!(e[t]>i||t===r);t++);a=t-1}let s=Hm(e[a],e[a+1],i);return t[a](s)}}function Bh(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let a=e.length;t.length,!r||!Array.isArray(r)||(r.length,a-1),e[0]>e[a-1]&&(e=[].concat(e),t=[].concat(t),e.reverse(),t.reverse());let o=Lh(t,r,i),s=a===2?Rh(e,o):zh(e,o);return n?t=>s(Om(e[0],e[a-1],t)):s}var Vh=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,Hh=e=>t=>t**+e,Uh=e=>t=>t*t*((e+1)*t-e),Wh=e=>{let t=Uh(e);return e=>(e*=2)<1?.5*t(e):.5*(2-2**(-10*(e-1)))},Gh=1.525,Kh=Vh(Hh(2));Wh(Gh);function qh(e,t){return e.map(()=>t||Kh).splice(0,e.length-1)}function Jh(e){let t=e.length;return e.map((e,n)=>n===0?0:n/(t-1))}function Yh(e,t){return e.map(e=>e*t)}function Xh({from:e=0,to:t=1,ease:n,offset:r,duration:i=300}){let a={done:!1,value:e},o=Array.isArray(t)?t:[e,t],s=Yh(r&&r.length===o.length?r:Jh(o),i);function c(){return Bh(s,o,{ease:Array.isArray(n)?n:qh(o,n)})}let l=c();return{next:e=>(a.value=l(e),a.done=e>=i,a),flipTarget:()=>{o.reverse(),l=c()}}}function Zh({velocity:e=0,from:t=0,power:n=.8,timeConstant:r=350,restDelta:i=.5,modifyTarget:a}){let o={done:!1,value:t},s=n*e,c=t+s,l=a===void 0?c:a(c);return l!==c&&(s=l-t),{next:e=>{let t=-s*Math.exp(-e/r);return o.done=!(t>i||t<-i),o.value=o.done?l:l+t,o},flipTarget:()=>{}}}var Qh={keyframes:Xh,spring:Bm,decay:Zh};function $h(e){if(Array.isArray(e.to))return Xh;if(Qh[e.type])return Qh[e.type];let t=new Set(Object.keys(e));return t.has(`ease`)||t.has(`duration`)&&!t.has(`dampingRatio`)?Xh:t.has(`dampingRatio`)||t.has(`stiffness`)||t.has(`mass`)||t.has(`damping`)||t.has(`restSpeed`)||t.has(`restDelta`)?Bm:Xh}function eg(e,t,n=0){return e-t-n}function tg(e,t,n=0,r=!0){return r?eg(t+-e,t,n):t-(e-t)+n}function ng(e,t,n,r){return r?e>=t+n:e<=-n}var rg=e=>{let t=({delta:t})=>e(t);return{start:()=>xm.update(t,!0),stop:()=>Sm.update(t)}};function ig(e){var t,{from:n,autoplay:r=!0,driver:i=rg,elapsed:a=0,repeat:o=0,repeatType:s=`loop`,repeatDelay:c=0,onPlay:l,onStop:u,onComplete:d,onRepeat:f,onUpdate:p}=e,m=Dm(e,[`from`,`autoplay`,`driver`,`elapsed`,`repeat`,`repeatType`,`repeatDelay`,`onPlay`,`onStop`,`onComplete`,`onRepeat`,`onUpdate`]);let{to:h}=m,g,_=0,v=m.duration,y,b=!1,x=!0,S,C=$h(m);(t=C).needsInterpolation?.call(t,n,h)&&(S=Bh([0,100],[n,h],{clamp:!1}),n=0,h=100);let w=C(Object.assign(Object.assign({},m),{from:n,to:h}));function T(){_++,s===`reverse`?(x=_%2==0,a=tg(a,v,c,x)):(a=eg(a,v,c),s===`mirror`&&w.flipTarget()),b=!1,f&&f()}function E(){g.stop(),d&&d()}function D(e){if(x||(e=-e),a+=e,!b){let e=w.next(Math.max(0,a));y=e.value,S&&(y=S(y)),b=x?e.done:a<=0}p?.(y),b&&(_===0&&(v??=a),_<o?ng(a,v,c,x)&&T():E())}function ee(){l?.(),g=i(D),g.start()}return r&&ee(),{stop:()=>{u?.(),g.stop()}}}function ag(e,t){return t?1e3/t*e:0}var og=class{subscriptions=/* @__PURE__ */ new Set;add(e){return this.subscriptions.add(e),()=>this.subscriptions.delete(e)}notify(e,t,n){if(this.subscriptions.size)for(let r of this.subscriptions)r(e,t,n)}clear(){this.subscriptions.clear()}};function sg(e){return!Number.isNaN(Number.parseFloat(e))}var cg=class{current;prev;timeDelta=0;lastUpdated=0;updateSubscribers=new og;stopAnimation;canTrackVelocity=!1;constructor(e){this.prev=this.current=e,this.canTrackVelocity=sg(this.current)}onChange(e){return this.updateSubscribers.add(e)}clearListeners(){this.updateSubscribers.clear()}set(e){this.updateAndNotify(e)}updateAndNotify=e=>{this.prev=this.current,this.current=e;let{delta:t,timestamp:n}=Em();this.lastUpdated!==n&&(this.timeDelta=t,this.lastUpdated=n),xm.postRender(this.scheduleVelocityCheck),this.updateSubscribers.notify(this.current)};get(){return this.current}getPrevious(){return this.prev}getVelocity(){return this.canTrackVelocity?ag(Number.parseFloat(this.current)-Number.parseFloat(this.prev),this.timeDelta):0}scheduleVelocityCheck=()=>xm.postRender(this.velocityCheck);velocityCheck=({timestamp:e})=>{this.canTrackVelocity||=sg(this.current),e!==this.lastUpdated&&(this.prev=this.current)};start(e){return this.stop(),new Promise(t=>{let{stop:n}=e(t);this.stopAnimation=n}).then(()=>this.clearAnimation())}stop(){this.stopAnimation&&this.stopAnimation(),this.clearAnimation()}isAnimating(){return!!this.stopAnimation}clearAnimation(){this.stopAnimation=null}destroy(){this.updateSubscribers.clear(),this.stop()}};function lg(e){return new cg(e)}var{isArray:ug}=Array;function dg(){let e=/* @__PURE__ */ Fi({}),t=t=>{let n=t=>{e.value[t]&&(e.value[t].stop(),e.value[t].destroy(),delete e.value[t])};t?ug(t)?t.forEach(n):n(t):Object.keys(e.value).forEach(n)};return lm(t),{motionValues:e,get:(t,n,r)=>{if(e.value[t])return e.value[t];let i=lg(n);return i.onChange(e=>r[t]=e),e.value[t]=i,i},stop:t}}function fg(e){return Array.isArray(e)}function pg(){return{type:`spring`,stiffness:500,damping:25,restDelta:.5,restSpeed:10}}function mg(e){return{type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restDelta:.01,restSpeed:10}}function hg(e){return{type:`spring`,stiffness:550,damping:e===0?100:30,restDelta:.01,restSpeed:10}}function gg(){return{type:`keyframes`,ease:`linear`,duration:300}}function _g(e){return{type:`keyframes`,duration:800,values:e}}var vg={default:hg,x:pg,y:pg,z:pg,rotate:pg,rotateX:pg,rotateY:pg,rotateZ:pg,scaleX:mg,scaleY:mg,scale:mg,backgroundColor:gg,color:gg,opacity:gg};function yg(e,t){let n;return n=fg(t)?_g:vg[e]||vg.default,{to:t,...n(t)}}({...Xm});var bg=[``,`X`,`Y`,`Z`],xg=[`perspective`,`translate`,`scale`,`rotate`,`skew`],Sg=[`transformPerspective`,`x`,`y`,`z`];xg.forEach(e=>{bg.forEach(t=>{let n=e+t;Sg.push(n)})}),new Set(Sg);var Cg={preset:{type:String,required:!1},instance:{type:Object,required:!1},variants:{type:Object,required:!1},initial:{type:Object,required:!1},enter:{type:Object,required:!1},leave:{type:Object,required:!1},visible:{type:Object,required:!1},visibleOnce:{type:Object,required:!1},hovered:{type:Object,required:!1},tapped:{type:Object,required:!1},focused:{type:Object,required:!1},delay:{type:[Number,String],required:!1},duration:{type:[Number,String],required:!1}};({...Cg}),{...Cg};function wg(e,t){let{stop:n,get:r}=dg();return{values:e,stop:n,set:n=>Promise.all(Object.entries(n).map(([n,i])=>{let a=r(n,e[n],e);return a.start(e=>{let r={type:`spring`,...t||yg(n,i)};return ig({from:a.get(),to:i,velocity:a.getVelocity(),onUpdate:e=>a.set(e),onComplete:e,...r})})}))}}return e.$=af,e.$t=qi,e.A=Xf,e.At=rs,e.B=Bf,e.Bt=Go,e.C=rp,e.Ct=Fc,e.D=$f,e.Dt=Ac,e.E=ep,e.Et=Pc,e.F=Gf,e.Ft=Ro,e.G=Ff,e.Gt=Da,e.H=Rf,e.Ht=Cs,e.I=Wf,e.It=vc,e.J=Qd,e.Jt=dr,e.K=Pf,e.Kt=Oa,e.L=Uf,e.Lt=Aa,e.M=Jf,e.Mt=ma,e.N=qf,e.Nt=Lo,e.O=Qf,e.Ot=_o,e.P=Kf,e.Pt=Po,e.Q=xf,e.Qt=K,e.R=Hf,e.Rt=Jo,e.S=ip,e.St=wc,e.T=tp,e.Tt=Yo,e.U=Lf,e.Ut=bo,e.V=zf,e.Vt=vo,e.W=If,e.Wt=La,e.X=Xd,e.Xt=Fi,e.Y=_f,e.Yt=Ci,e.Z=vf,e.Zt=wi,e._=lp,e._t=Pu,e.a=xp,e.an=fn,e.at=Kd,e.b=op,e.bt=ll,e.c=vp,e.cn=nn,e.ct=sd,e.d=hp,e.dn=k,e.dt=Bu,e.en=Ri,e.et=df,e.f=mp,e.ft=Tu,e.g=up,e.gt=Iu,e.h=dp,e.ht=Ul,e.i=Zp,e.in=ar,e.it=Vd,e.j=Yf,e.jt=zc,e.k=Zf,e.kt=ja,e.l=_p,e.ln=rn,e.lt=Sd,e.m=fp,e.mt=wu,e.n=om,e.nn=Yn,e.nt=gf,e.o=bp,e.on=cn,e.ot=od,e.p=pp,e.pt=Du,e.q=Nf,e.qt=G,e.r=Wp,e.rn=Wn,e.rt=bf,e.s=yp,e.sn=sn,e.st=xd,e.t=wg,e.tn=zi,e.tt=Sf,e.u=gp,e.un=kt,e.ut=Tl,e.v=cp,e.vt=X,e.w=np,e.wt=Cc,e.x=ap,e.xt=kc,e.y=sp,e.yt=Qa,e.z=Vf,e.zt=Xo,e})({});
(function(vendor) {
	function readText(element) {
		return element?.textContent?.trim().replace(/\s+/g, " ") ?? "";
	}
	function resolveHttpUrl(value, base) {
		if (!value?.trim()) return;
		try {
			const url = new URL(value, base);
			if ((url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password) return url;
		} catch {
			return;
		}
	}
	function readLocalLink(element, base) {
		const href = element?.getAttribute("href")?.trim();
		if (!href || href.startsWith("#")) return;
		const target = resolveHttpUrl(href, base);
		if (target?.origin === base.origin) return target;
	}
	function readImageUrl(image, base) {
		return (resolveHttpUrl(image?.getAttribute("data-src"), base) ?? resolveHttpUrl(image?.getAttribute("src"), base))?.href;
	}
	function localHref(value, base) {
		const url = resolveHttpUrl(value, base);
		if (!url || url.host !== base.host) return;
		url.protocol = base.protocol;
		return url.href;
	}
	function linkifyComment(text, base) {
		const parts = [];
		let end = 0;
		for (const match of text.matchAll(/(?:[a-z][\w+.-]*:\/\/|\/\/|[a-z\d-]+(?:\.[a-z\d-]+)+(?=\/))[^\s<>"'()[\]{}，。！？；：、]+/gi)) {
			const address = match[0].replace(/[.,!?;:]+$/, "");
			const absolute = /^(?:[a-z][\w+.-]*:)?\/\//i.test(address);
			if (!absolute && /[\w@./%-]/.test(text.charAt(match.index - 1))) continue;
			const href = localHref(absolute ? address : "//" + address, base);
			if (!href) continue;
			if (match.index > end) parts.push({ text: text.slice(end, match.index) });
			parts.push({
				text: address,
				href
			});
			end = match.index + address.length;
		}
		if (end < text.length) parts.push({ text: text.slice(end) });
		return parts;
	}
	function commentBody(element, base) {
		const copy = element.cloneNode(true);
		for (const node of copy.querySelectorAll("script, style, template")) node.remove();
		for (const lineBreak of copy.querySelectorAll("br")) lineBreak.replaceWith("\n");
		for (const block of copy.querySelectorAll("blockquote, div, li, p, pre")) {
			block.before("\n");
			block.after("\n");
		}
		const parts = [];
		let pendingText = "";
		function collect(node) {
			if (node.nodeType === Node.TEXT_NODE) {
				pendingText += node.nodeValue ?? "";
				return;
			}
			if (node.nodeType !== Node.ELEMENT_NODE) return;
			const element = node;
			const href = element.tagName === "A" ? element.getAttribute("href") : null;
			if (href !== null) {
				parts.push(...linkifyComment(pendingText, base));
				pendingText = "";
				parts.push({
					text: element.textContent ?? "",
					href: localHref(href, base)
				});
				return;
			}
			for (const child of node.childNodes) collect(child);
		}
		collect(copy);
		parts.push(...linkifyComment(pendingText, base));
		const first = parts[0];
		const last = parts.at(-1);
		if (first) first.text = first.text.trimStart();
		if (last) last.text = last.text.trimEnd();
		return parts.filter((part) => part.text);
	}
	var nativePageFlag = "better-eh-native";
	function catalogCacheGroup(url, paginationParams) {
		const group = new URL(url);
		group.pathname = group.pathname.replace(/\/$/, "");
		group.hash = "";
		for (const parameter of paginationParams) group.searchParams.delete(parameter);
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
		const tokens = searchTokens(query);
		const index = tokens.findIndex(({ start, end }) => caret > start && caret <= end);
		const current = tokens[index];
		if (!current) return [];
		const candidates = [current];
		let next = current;
		for (const previous of tokens.slice(Math.max(0, index - 4), index).reverse()) {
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
		const text = normalize$1(value);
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
		const length = Math.min(value.text.length, 99);
		if (value.text.startsWith(needle.text)) return 100 + length;
		if (value.compact.startsWith(needle.compact)) return 200 + length;
		if (value.text.includes(needle.text)) return 300 + length;
		return value.compact.includes(needle.compact) ? 400 + length : Infinity;
	}
	function completeTagEntries(entries, contexts, frequencies) {
		for (const { namespace, needle, phrase, replace } of contexts) {
			const term = searchable(needle);
			if (!term.text) continue;
			const best = [];
			for (const entry of entries) {
				if (namespace && entry.namespace !== namespace) continue;
				const score = Math.min(matchScore(entry.name, term), matchScore(entry.translation, term));
				if (phrase && score >= 200) continue;
				if (!Number.isFinite(score)) continue;
				const tier = score < 100 ? score : Math.floor(score / 100) + 1;
				const frequency = frequencies?.get(entry.key) ?? 0;
				const rank = best.findIndex((result) => (tier - result.tier || result.frequency - frequency || score - result.score) < 0);
				if (rank < 0 && best.length === 8) continue;
				const option = replace(entry.key, entry.label);
				if (!option) continue;
				best.splice(rank < 0 ? best.length : rank, 0, {
					option,
					score,
					tier,
					frequency
				});
				if (best.length > 8) best.pop();
			}
			if (best.length) return best.map(({ option }) => option);
		}
		return [];
	}
	function createTagDirectoryLoader(sources, parse) {
		let directory;
		async function download() {
			for (const source of sources) {
				const request = new AbortController();
				const timeout = setTimeout(() => request.abort(), 8e3);
				try {
					const response = await fetch(source, {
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
			throw new Error("标签词库加载失败。");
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
		const gallery = address.site + "/gallery/" + address.galleryId;
		if (address.page) return { name: gallery + "/reader/" + address.page + "/page.json" };
		const batch = gallery + "/thumbnails/" + address.batch;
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
					const url = new URL(href);
					const site = url.hostname;
					if (url.origin !== "https://" + site || url.username || url.password) return;
					const address = sites.find((rules) => rules.hosts.includes(site))?.parseAddress(url);
					return address && {
						...address,
						site
					};
				} catch {
					return;
				}
			},
			async imageKey(href) {
				const url = new URL(href);
				url.hash = "";
				if (!url.search) for (const rules of sites) {
					const key = rules.imageKey(url);
					if (key) return key;
				}
				const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(url.href));
				return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
			}
		};
	}
	var numeric = (value) => Number(value.match(/\d[\d,]*/)?.[0].replace(/,/g, "")) || 0;
	var background = (style) => style?.backgroundImage.match(/^url\(["']?(.*?)["']?\)$/)?.[1];
	function link(element, base) {
		const target = readLocalLink(element, base);
		if (target && target.href !== base.href) return target.href;
	}
	function image(element, base) {
		const img = element.matches("img") ? element : element.querySelector("img[data-src], img");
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
		const url = new URL(gallery);
		if (batch) url.searchParams.set("p", String(batch));
		else url.searchParams.delete("p");
		url.hash = "";
		return url.href;
	}
	function searchUrl$1(base, query) {
		const target = new URL("/", base);
		if (query) target.searchParams.set("f_search", query);
		for (const key of defaultFilterParams) if (base.searchParams.get(key) === "on") target.searchParams.set(key, "on");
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
		const pathname = url.pathname.replace(/\/$/, "");
		if (galleryPath$1.exec(url.pathname)?.[1]) return {
			kind: "gallery",
			key: new URL(pathname, url).href
		};
		const reader = readerPath$1.exec(url.pathname)?.[1];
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
			native: true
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
			native: true
		},
		{
			id: "uploads",
			label: "我的上传",
			href: "https://upld.e-hentai.org/manage",
			native: true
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
	function gallerySummary(row, anchor, base) {
		const href = link(anchor, base);
		const title = readText(anchor.querySelector(".glink") ?? anchor);
		if (!href || !title) return;
		const coverArea = row.querySelector(".glthumb, .gl1e, .gl1t, .gl2c, .gl2m");
		const posted = readText(row.querySelector("[id^='posted_'], [id^='postedpop_']"));
		const count = Array.from(row.querySelectorAll("div,span")).find((element) => /^\d[\d,]* pages?$/i.test(readText(element)));
		return {
			href,
			title,
			posted,
			cover: coverArea ? image(coverArea, base) : image(row, base),
			category: readText(row.querySelector(".cn, .cs")),
			pages: numeric(readText(count))
		};
	}
	function firstCatalogPage(base) {
		const target = new URL(base);
		for (const key of catalogPaginationParams) target.searchParams.delete(key);
		target.hash = "";
		return target;
	}
	function defaultFilters(base) {
		if (base.pathname !== "/") return;
		const disabled = defaultFilterParams.every((key) => base.searchParams.get(key) === "on");
		const target = firstCatalogPage(base);
		for (const key of defaultFilterParams) if (disabled) target.searchParams.delete(key);
		else target.searchParams.set(key, "on");
		return {
			href: target.href,
			disabled
		};
	}
	function categories(doc, base) {
		const mask = numeric(base.searchParams.get("f_cats") ?? "");
		return Array.from(doc.querySelectorAll("[id^='cat_']")).flatMap((element) => {
			const bit = numeric(element.id);
			const label = readText(element);
			if (!bit || !label) return [];
			const target = firstCatalogPage(base);
			const filter = (mask ? mask : 1023 ^ bit) ^ (mask ? bit : 0);
			if (filter && filter !== 1023) target.searchParams.set("f_cats", String(filter));
			else target.searchParams.delete("f_cats");
			return [{
				href: target.href,
				label,
				selected: Boolean(mask && !(mask & bit))
			}];
		});
	}
	function parseCatalog$1(doc, base) {
		if (!doc.querySelector(".itg, #f_search, .searchnav, .ip")) return;
		const entries = /* @__PURE__ */ new Map();
		for (const anchor of doc.querySelectorAll(".itg a[href*='/g/']")) {
			if (!anchor.querySelector(".glink") && !anchor.matches(".glink")) continue;
			const row = anchor.closest("tr, .gl1t, .gl1e, .gl1m") ?? anchor.parentElement;
			if (!row) continue;
			const gallery = gallerySummary(row, anchor, base);
			if (gallery) entries.set(gallery.href, gallery);
		}
		const query = base.searchParams.get("f_search") ?? "";
		const section = ehNavigation(base).find((item) => item.id !== "home" && new URL(item.href).pathname === base.pathname);
		return {
			kind: "catalog",
			title: base.pathname === "/favorites.php" ? "收藏夹" : query ? "搜索结果" : section?.label ?? "画廊索引",
			query,
			items: [...entries.values()],
			categories: categories(doc, base),
			defaultFilters: defaultFilters(base),
			previous: link(doc.querySelector("#uprev, #dprev"), base),
			next: link(doc.querySelector("#unext, #dnext"), base)
		};
	}
	function parseComments$1(doc, base) {
		const section = doc.querySelector("#cdiv");
		if (!section) return;
		const items = Array.from(section.querySelectorAll(".c6[id^='comment_']")).flatMap((element) => {
			const body = commentBody(element, base);
			if (!body.length) return [];
			const row = element.closest(".c1");
			const header = row?.querySelector(".c3");
			const author = header?.querySelector("a")?.textContent?.trim() ?? "";
			const posted = header?.textContent?.match(/Posted on\s+(.+?)\s+by:/i)?.[1] ?? "";
			const score = row?.querySelector(".c4")?.textContent?.match(/\bScore:?\s*([+-]?\d+)/i)?.[1];
			return [{
				id: element.id,
				author,
				posted,
				body,
				score: score ? Number(score) : void 0
			}];
		});
		if (base.searchParams.get("hc") !== "1") for (const link of section.querySelectorAll("#chd a[href*='hc=1']")) {
			const target = readLocalLink(link, base);
			if (!target || target.pathname.replace(/\/$/, "") !== base.pathname.replace(/\/$/, "") || target.searchParams.get("hc") !== "1") continue;
			const hiddenCount = link.closest("p")?.textContent?.match(/(\d[\d,]*)\s+more comments?\b/i)?.[1];
			const hidden = Number(hiddenCount?.replace(/,/g, ""));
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
		if (typeof GM === "undefined" || typeof GM.xmlHttpRequest !== "function") return;
		try {
			const request = GM.xmlHttpRequest({
				method: "GET",
				url: ehTagCountUrl,
				responseType: "blob",
				anonymous: true,
				timeout: 8e3,
				onprogress(event) {
					if (event.loaded > maxCompressedBytes) request.abort();
				}
			});
			const { status, response } = await request;
			if (status !== 200 || !response || response.size < 18 || response.size > maxCompressedBytes) return;
			const buffer = await response.arrayBuffer();
			const size = new DataView(buffer).getUint32(buffer.byteLength - 4, true);
			if (!size || size > maxUncompressedBytes) return;
			const bytes = (0, vendor.dn)(new Uint8Array(buffer), { out: new Uint8Array(size) });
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
		const colon = key.indexOf(":");
		return `${colon < 0 ? "" : key.slice(0, colon + 1)}"${key.slice(colon + 1)}$"`;
	}
	function record(value) {
		return typeof value === "object" && value !== null && !Array.isArray(value);
	}
	function makeDirectory$1(raw) {
		if (!record(raw) || !Array.isArray(raw.data)) throw new Error("标签词库格式有误。");
		const entries = [];
		const translations = /* @__PURE__ */ new Map();
		for (const group of raw.data) {
			if (!record(group) || typeof group.namespace !== "string" || !record(group.data)) continue;
			const namespace = group.namespace;
			if (!namespaces$1.has(namespace)) continue;
			for (const [term, item] of Object.entries(group.data)) {
				if (!record(item) || typeof item.name !== "string" || /["$\\\r\n]/.test(term)) continue;
				const key = namespace + ":" + term;
				const label = item.name.trim();
				if (!label) continue;
				entries.push(tagSearchEntry(namespace, key, term, label));
				translations.set(normalize(key), label);
			}
		}
		if (!entries.length) throw new Error("标签词库为空。");
		function translate(key) {
			const value = normalize(key);
			const colon = value.indexOf(":");
			if (colon < 0) return;
			const namespace = value.slice(0, colon).trim();
			return translations.get((namespaceAliases.get(namespace) ?? namespace) + ":" + value.slice(colon + 1).trim());
		}
		function complete(query, caret, frequencies) {
			const contexts = searchCompletionRanges(query, caret).flatMap((range) => completionContext(query, caret, range) ?? []);
			return completeTagEntries(entries, contexts, frequencies);
		}
		let prepared;
		return {
			translate,
			complete,
			prepareCompletion() {
				prepared ??= loadEhTagCounts().then((csv) => {
					const frequencies = csv && readFrequencies(csv, entries);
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
		const [header, ...rows] = csv.split(/\r?\n/);
		const counts = /* @__PURE__ */ new Map();
		if (header !== "tag_name,len") return counts;
		const keys = new Map(entries.map(({ key }) => [normalize(key), key]));
		for (const row of rows) {
			const comma = row.indexOf(",");
			if (comma <= 0) continue;
			const key = keys.get(normalize(row.slice(0, comma)));
			const count = Number(row.slice(comma + 1));
			if (key && Number.isSafeInteger(count) && count > (counts.get(key) ?? 0)) counts.set(key, count);
		}
		return counts;
	}
	function completionContext(query, caret, { start, end, existing, phrase }) {
		let input = normalize(query.slice(start, caret));
		const modifier = input.match(/^[-~]/)?.[0] ?? "";
		input = input.slice(modifier.length);
		const qualifier = input.startsWith("weak:") ? "weak:" : "";
		input = input.slice(qualifier.length);
		const colon = input.indexOf(":");
		const prefix = colon < 0 ? "" : input.slice(0, colon);
		const namespace = namespaceAliases.get(prefix) ?? prefix;
		if (namespace && namespace !== "tag" && !namespaces$1.has(namespace)) return;
		const needle = input.slice(colon + 1).replace(/^"|"$/g, "").trim();
		if (!needle || /["$]/.test(needle)) return;
		const suffix = query.slice(end) || " ";
		return {
			namespace: namespace && namespace !== "tag" ? namespace : void 0,
			needle,
			phrase,
			replace(key, label) {
				const value = modifier + qualifier + exactTagTerm(key);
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
		const href = link(anchor, base);
		if (!href) return;
		const index = numeric(new URL(href).pathname.split("-").at(-1) ?? "");
		const tile = anchor.querySelector("[style*='background']");
		const sprite = resolveHttpUrl(background(tile?.style), base)?.href;
		const width = numeric(tile?.style.width ?? "");
		const height = numeric(tile?.style.height ?? "");
		if (!sprite || !width || !height) return {
			href,
			index,
			image: image(anchor, base),
			galleryPageHref: base.href
		};
		const [x = "0", y = "0"] = (tile?.style.backgroundPosition || "0 0").split(" ");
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
		const current = doc.querySelector(".ptt .ptds, .ptb .ptds");
		return {
			previous: link(current?.previousElementSibling?.querySelector("a"), base),
			next: link(current?.nextElementSibling?.querySelector("a"), base)
		};
	}
	function galleryFavorite$1(doc, base) {
		const label = readText(doc.querySelector("#gdf #favoritelink"));
		const gid = galleryPath$1.exec(base.pathname)?.[1];
		const token = base.pathname.split("/")[3];
		if (!label || !gid || !token) return;
		const target = new URL("/gallerypopups.php", base);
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
		const title = readText(doc.querySelector("#gn")) || readText(doc.querySelector("#gj"));
		if (!title) return;
		const info = new Map(Array.from(doc.querySelectorAll("#gdd tr"), (row) => [readText(row.querySelector(".gdt1")).replace(/:$/, ""), readText(row.querySelector(".gdt2"))]));
		const cover = doc.querySelector("#gd1 [style*='background']");
		const coverUrl = resolveHttpUrl(background(cover?.style), base)?.href ?? (cover && image(cover, base)) ?? void 0;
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
				const label = readText(anchor);
				if (!label) return [];
				const namespace = readText(anchor.closest("tr")?.querySelector(".tc")).replace(/:$/, "").trim();
				const key = namespace ? namespace + ":" + label : label;
				const searchTerm = exactTagTerm(key);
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
		const handler = doc.querySelector("#loadfail")?.getAttribute("onclick") ?? "";
		const key = /^\s*(?:return\s+)?nl\(\s*(['"])([\w-]+)\1\s*\)\s*;?\s*$/.exec(handler)?.[2];
		if (!key || key === base.searchParams.get("nl")) return;
		const url = new URL(base);
		url.searchParams.set("nl", key);
		url.hash = "";
		return url.href;
	}
	function readerOriginalHref(doc, base) {
		const route = readerPath$1.exec(base.pathname);
		if (!route) return;
		const [, galleryId, index] = route;
		for (const anchor of doc.querySelectorAll("#i6 a[href]")) {
			const href = link(anchor, base);
			if (!href) continue;
			const url = new URL(href);
			const originalPath = /^\/fullimg\/(\d+)\/(\d+)(?:\/|$)/.exec(url.pathname);
			if (originalPath?.[1] === galleryId && originalPath?.[2] === index) return href;
			if (url.pathname === "/fullimg.php" && url.searchParams.get("gid") === galleryId && url.searchParams.get("page") === index) return href;
		}
	}
	function parseReader$1(doc, base) {
		const element = doc.querySelector("img#img");
		if (!element) return;
		const src = image(element, base);
		if (!src) return;
		const counters = Array.from(doc.querySelectorAll("#i2 .sn span"), (span) => numeric(readText(span)));
		const frame = {
			href: base.href,
			image: src,
			reloadHref: readerReloadHref(doc, base),
			originalHref: readerOriginalHref(doc, base),
			width: numeric(element.style.width || element.getAttribute("width") || ""),
			height: numeric(element.style.height || element.getAttribute("height") || ""),
			index: numeric(base.pathname.split("-").at(-1) ?? "") || counters[0] || 1
		};
		const galleryLink = link(doc.querySelector("#i5 a[href*='/g/'], #i7 a[href*='/g/'], .sb a[href*='/g/']"), base);
		const gallery = galleryLink ? new URL(galleryLink) : void 0;
		gallery?.searchParams.delete("p");
		const firstPagePath = base.pathname.replace(/-\d+\/?$/, "-1").split("/").at(-1);
		const first = Array.from(doc.querySelectorAll("#first, #i2 .sn a[href], #i5 .sn a[href]"), (anchor) => link(anchor, base)).find((href) => {
			if (!href) return false;
			const pathname = new URL(href).pathname.replace(/\/$/, "");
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
		const url = new URL("/mytags", base);
		if (group !== "1") url.searchParams.set("tagset", group);
		return url;
	}
	function readApi(doc, url) {
		if (url.hostname !== "e-hentai.org" && url.hostname !== "exhentai.org") return;
		const host = url.hostname === "exhentai.org" ? "s.exhentai.org" : "api.e-hentai.org";
		for (const script of doc.querySelectorAll("script:not([src])")) {
			const code = script.textContent ?? "";
			const userId = Number(code.match(/\bapiuid\s*=\s*(\d+)/)?.[1]);
			const key = code.match(/\bapikey\s*=\s*["']([a-z0-9_-]+)["']/i)?.[1];
			if (userId > 0 && key) return {
				url: "https://" + host + "/api.php",
				userId,
				key
			};
		}
	}
	function readTag(row) {
		const id = row.id.match(/^usertag_([1-9]\d*)$/)?.[1];
		if (!id) return;
		const name = row.querySelector("[id^='tagpreview_']")?.getAttribute("title")?.trim() || row.querySelector("a[href*='/tag/']")?.textContent?.trim();
		if (!name) return;
		const input = (prefix) => row.querySelector("input[id^='" + prefix + "_']");
		const weight = Number(input("tagweight")?.value ?? 10);
		return {
			id,
			name,
			watched: input("tagwatch")?.checked ?? false,
			hidden: input("taghide")?.checked ?? false,
			weight: Number.isFinite(weight) ? weight : 10,
			color: input("tagcolor")?.value.trim() ?? ""
		};
	}
	function buildTagsPage(data, source) {
		return {
			...data,
			async submit(change) {
				if (change.kind === "edit") {
					if (!source.api || !data.tags.some((tag) => tag.id === change.id)) throw new Error("请在原站编辑此标签。");
					await saveTag(source.api, change);
					const { kind: _kind, ...preferences } = change;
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
		const response = await fetch(api.url, {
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
		if (!response.ok) throw new Error("保存标签失败（HTTP " + response.status + "）。");
		const result = await response.json();
		if (!result || typeof result !== "object") throw new Error("原站未确认保存。");
		if ("login" in result && result.login) throw new Error("请先在原站登录。");
		if ("error" in result && typeof result.error === "string" && result.error) throw new Error(result.error);
		if (!("tagid" in result) || Number(result.tagid) !== Number(change.id)) throw new Error("原站未确认保存。");
	}
	function tagFormBody(page, source, change) {
		const body = new URLSearchParams(source.hiddenFields);
		body.set("tagname_new", "");
		body.set("tagcolor_new", "");
		body.set("tagweight_new", "10");
		if (change.kind === "add") {
			if (!page.canAdd) throw new Error("此标签组无法添加标签。");
			body.set("usertag_action", "add");
			body.set("tagname_new", change.name);
			body.set("tagcolor_new", change.color);
			body.set("tagweight_new", String(change.weight));
			if (change.watched) body.set("tagwatch_new", "on");
			if (change.hidden) body.set("taghide_new", "on");
		} else {
			if (!change.ids.length || change.ids.some((id) => !page.tags.some((tag) => tag.id === id))) throw new Error("请重新选择要操作的标签。");
			const target = change.kind === "move" ? change.target : "0";
			if (change.kind === "move" && !page.groups.some((group) => group.id === target && group.id !== page.activeGroup)) throw new Error("请选择其他标签组。");
			body.set("usertag_action", "mass");
			body.set("usertag_target", target);
			for (const id of change.ids) body.append("modify_usertags[]", id);
		}
		return body;
	}
	async function submitTagForm(page, source, change) {
		const body = tagFormBody(page, source, change);
		const response = await fetch(source.url, {
			method: "POST",
			credentials: "same-origin",
			body
		});
		if (!response.ok) throw new Error("标签操作失败（HTTP " + response.status + "）。");
		const url = new URL(response.url || source.url.href);
		const template = document.createElement("template");
		template.innerHTML = await response.text();
		const updated = url.origin === source.url.origin && parseTags$1(template.content, url);
		if (!updated || updated.activeGroup !== page.activeGroup) throw new Error("无法确认操作结果，请在原站检查。");
		if (change.kind === "add") {
			const name = change.name.trim().toLowerCase();
			const matchingTag = updated.tags.some((tag) => tag.name.toLowerCase() === name);
			const addedTag = updated.tags.some((tag) => !page.tags.some((saved) => saved.id === tag.id));
			if (!matchingTag && !addedTag) throw new Error("原站未添加此标签，请检查标签名称。");
		} else if (updated.tags.some((tag) => change.ids.includes(tag.id))) throw new Error("部分标签仍在原分组，请检查后重试。");
		return updated;
	}
	function parseTags$1(doc, url) {
		if (url.pathname.replace(/\/$/, "") !== "/mytags") return;
		const form = doc.querySelector("#usertag_form");
		const tagList = doc.querySelector("#usertags_outer");
		if (!form || !tagList) return;
		const select = doc.querySelector("#tagset_outer select");
		const activeGroup = select?.value || url.searchParams.get("tagset") || "1";
		const groups = Array.from(select?.options ?? [], (option) => ({
			id: option.value,
			label: (option.textContent ?? "").trim() || option.value,
			href: tagsUrl(url, option.value).href
		}));
		const tags = Array.from(tagList.querySelectorAll(":scope > [id^='usertag_']")).flatMap((row) => readTag(row) ?? []);
		const api = readApi(doc, url);
		const hiddenFields = Array.from(form.querySelectorAll("input[type='hidden'][name]:enabled")).filter((input) => ![
			"usertag_action",
			"usertag_target",
			"modify_usertags[]"
		].includes(input.name)).map((input) => [input.name, input.value]);
		return buildTagsPage({
			kind: "tags",
			title: "我的标签",
			groups,
			activeGroup,
			groupEnabled: doc.querySelector("#tagset_enable")?.checked ?? true,
			defaultColor: doc.querySelector("#tagcolor")?.value.trim() ?? "",
			tags,
			canAdd: Boolean(form.querySelector("#tagname_new:enabled")),
			canEdit: Boolean(api)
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
		parse(doc, url) {
			if (url.pathname.replace(/\/$/, "") === "/mytags") return parseTags$1(doc, url);
			if (isNativePage(url)) return;
			if (galleryPath$1.test(url.pathname)) return parseGallery$1(doc, url);
			if (readerPath$1.test(url.pathname)) return parseReader$1(doc, url);
			return parseCatalog$1(doc, url);
		}
	};
	var pagePath$1 = /^\/(?:g\/([1-9]\d{0,15})\/[\w-]+|s\/[\w-]+\/([1-9]\d{0,15})-([1-9]\d{0,8}))\/?$/;
	var imagePath$1 = /^\/([a-z])\/((?:[a-z\d]+\/){0,4}[a-z0-9_-]+)\.(jpg|jpeg|png|gif|webp|avif)$/;
	var ehCache = {
		hosts: ["e-hentai.org", "exhentai.org"],
		parseAddress(url) {
			const match = pagePath$1.exec(url.pathname);
			const galleryId = match && (match[1] ?? match[2]);
			const batch = url.searchParams.get("p") ?? "0";
			if (!galleryId || !/^\d{1,8}$/.test(batch)) return;
			return {
				galleryId,
				page: match?.[3] ? Number(match[3]) : void 0,
				batch: Number(batch) + 1,
				fullComments: url.searchParams.get("hc") === "1"
			};
		},
		imageKey(url) {
			const { hostname } = url;
			if (hostname === "ehgt.org" || hostname.endsWith(".ehgt.org") || hostname === "s.exhentai.org") {
				const asset = imagePath$1.exec(url.pathname);
				if (asset?.[2] && asset[2].length <= 110) return asset[1] + "-" + asset[2].replaceAll("/", "_") + "-" + asset[3];
			}
		}
	};
	function positiveInteger(value) {
		const number = Number(value?.trim().replace(/,/g, ""));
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
	var tagPath = new RegExp(`^/(${tagNamespaces.map(([, type]) => type).join("|")})/[^/]+/?$`);
	var favoritesPath = "/user/favorites";
	function galleryUrl(base, id) {
		return new URL(`/g/${id}/`, base).href;
	}
	function readerUrl(base, id, index) {
		return new URL(`/g/${id}/${index}/`, base).href;
	}
	function searchUrl(base, query) {
		const target = new URL("/search/", base);
		target.searchParams.set("q", query);
		return target.href;
	}
	function canonicalGalleryUrl(url) {
		const id = galleryPath.exec(url.pathname)?.[1];
		return id ? galleryUrl(url, id) : url.href;
	}
	function readerPageUrl(gallery, index) {
		const id = galleryPath.exec(gallery.pathname)?.[1];
		if (id && Number.isSafeInteger(index) && index > 0) return readerUrl(gallery, id, index);
	}
	var searchPath = /^\/search(?:\/popular(?:-(?:today|week|month))?)?\/?$/;
	function catalogTitle(doc, url) {
		const path = url.pathname.replace(/\/$/, "");
		if (path === "") return "画廊索引";
		if (path === "/user/favorites") return "收藏夹";
		if (searchPath.test(path)) return "搜索结果";
		const section = path.replace(/\/popular(?:-(?:today|week|month))?$/, "");
		if (tagPath.test(path) || tagPath.test(section)) return readText(doc.querySelector("#content h1, .index-container h1")) || "标签画廊";
	}
	function parseCard(card, base) {
		const anchor = card.querySelector("a.cover[href]") ?? card.querySelector("a[href^='/g/']");
		const target = readLocalLink(anchor, base);
		const id = target && galleryPath.exec(target.pathname)?.[1];
		const caption = card.querySelector(".caption");
		const image = anchor?.querySelector("img");
		const title = readText(caption) || caption?.getAttribute("title")?.trim() || image?.getAttribute("alt")?.trim();
		if (!id || !title) return;
		const pageCount = readText(card.querySelector(".page-count")).match(/^(\d[\d,]*)(?:\s+pages?)?$/i)?.[1];
		const time = card.querySelector("time");
		return {
			href: galleryUrl(base, id),
			title,
			cover: readImageUrl(image, base),
			category: readText(card.querySelector(".category")),
			pages: positiveInteger(card.getAttribute("data-num-pages")) || positiveInteger(pageCount),
			posted: time?.getAttribute("datetime") || readText(time)
		};
	}
	function paginationLink(doc, base, selector) {
		const target = readLocalLink(doc.querySelector(selector), base);
		if (target && target.pathname.replace(/\/$/, "") === base.pathname.replace(/\/$/, "") && target.search !== base.search) return target.href;
	}
	function parseCatalog(doc, base) {
		const title = catalogTitle(doc, base);
		if (!title) return;
		const home = base.pathname === "/";
		const favorites = base.pathname.replace(/\/$/, "") === favoritesPath;
		const cards = doc.querySelectorAll(".index-container .gallery, #content .gallery");
		if (!cards.length && !doc.querySelector(favorites ? "#favcontainer, .index-container" : ".index-container")) {
			if (!searchPath.test(base.pathname) || !doc.querySelector("#content .no-results")) return;
		}
		const entries = /* @__PURE__ */ new Map();
		const featured = /* @__PURE__ */ new Map();
		for (const card of cards) {
			const gallery = parseCard(card, base);
			if (!gallery) continue;
			const group = home && card.closest(".index-popular") ? featured : entries;
			if (!group.has(gallery.href)) group.set(gallery.href, gallery);
		}
		if (cards.length && !entries.size && !featured.size) return;
		const query = base.searchParams.get("q") ?? "";
		return {
			kind: "catalog",
			title,
			query,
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
		const target = new URL(`/api/v2/galleries/${galleryId}/comments`, base);
		target.searchParams.set("page", String(page));
		target.searchParams.set("per_page", String(perPage));
		return target.href;
	}
	function galleryCommentsUrl(gallery, perPage) {
		const id = galleryPath.exec(gallery.pathname)?.[1];
		if (id) return commentsUrl(gallery, id, 1, perPage);
	}
	function parseComments(doc, base, galleryId) {
		const section = doc.querySelector("#comments");
		if (!section) return {
			items: [],
			moreHref: commentsUrl(base, galleryId, 1)
		};
		const elements = Array.from(section.querySelectorAll(commentSelector));
		const items = elements.flatMap((element) => {
			const content = element.querySelector(".body");
			if (!content) return [];
			const body = commentBody(content, base);
			if (!body.length) return [];
			const time = element.querySelector("time");
			return [{
				id: element.id,
				body,
				author: readText(element.querySelector(".username")),
				posted: readText(time) || time?.getAttribute("datetime")?.slice(0, 10) || ""
			}];
		});
		const pages = section.querySelectorAll(".comments-page[data-page]");
		const lastPage = pages[pages.length - 1];
		const page = positiveInteger(lastPage?.getAttribute("data-page")) || 1;
		const count = lastPage?.querySelectorAll(commentSelector).length ?? elements.length;
		return {
			items,
			moreHref: count >= pageSize && page < maxPage ? commentsUrl(base, galleryId, page + 1) : void 0,
			total: count < pageSize ? elements.length : void 0
		};
	}
	function isRecord$1(value) {
		return Boolean(value && typeof value === "object");
	}
	function parseCommentsResponse(body, url) {
		const galleryId = /^\/api\/v2\/galleries\/([1-9]\d*)\/comments\/?$/.exec(url.pathname)?.[1];
		const page = positiveInteger(url.searchParams.get("page"));
		const perPage = positiveInteger(url.searchParams.get("per_page")) || pageSize;
		const payload = JSON.parse(body);
		if (!galleryId || !page || !isRecord$1(payload) || !Array.isArray(payload.result) || typeof payload.num_pages !== "number" || !Number.isSafeInteger(payload.num_pages) || payload.num_pages < 0) throw new Error("评论响应格式有误。");
		const rows = payload.result;
		return {
			items: rows.flatMap((row) => {
				if (!isRecord$1(row) || row.gallery_id !== Number(galleryId) || typeof row.id !== "number" || !Number.isSafeInteger(row.id) || typeof row.body !== "string" || !row.body.trim()) return [];
				const date = typeof row.post_date === "number" ? /* @__PURE__ */ new Date(row.post_date * 1e3) : void 0;
				return [{
					id: `comment-${row.id}`,
					author: isRecord$1(row.poster) && typeof row.poster.username === "string" ? row.poster.username : "",
					posted: date && Number.isFinite(date.getTime()) ? date.toISOString().slice(0, 10) : "",
					body: linkifyComment(row.body.trim(), url)
				}];
			}),
			total: typeof payload.total === "number" && Number.isSafeInteger(payload.total) && payload.total >= 0 ? payload.total : void 0,
			moreHref: rows.length && page < Math.min(payload.num_pages, maxPage) ? commentsUrl(url, galleryId, page + 1, perPage) : void 0
		};
	}
	function accessToken() {
		const cookie = document.cookie.match(/(?:^|;\s*)access_token=([^;]+)/)?.[1];
		if (cookie) return decodeURIComponent(cookie);
	}
	async function submitFavorite(url, saved) {
		if (url.origin !== location.origin) throw new Error("请在原站操作收藏。");
		const method = saved ? "POST" : "DELETE";
		const options = {
			credentials: "same-origin",
			redirect: "error"
		};
		const send = (token) => fetch(url, {
			...options,
			method,
			headers: { Authorization: "User " + token }
		});
		const token = accessToken();
		let response = token ? await send(token) : void 0;
		if (!response || response.status === 401) {
			const refreshedToken = (await fetch(new URL("/auth/refresh", url), {
				...options,
				method: "POST"
			})).ok && accessToken();
			if (!refreshedToken) throw new Error("请在原站登录后重试。");
			response = await send(refreshedToken);
		}
		if (response.status === 401 || response.status === 403) throw new Error("请在原站登录后重试。");
		if (!response.ok) throw new Error("收藏操作失败，站点返回 HTTP " + response.status + "。");
		const result = await response.json();
		if (!result || typeof result !== "object" || !("favorited" in result) || typeof result.favorited !== "boolean") throw new Error("无法确认收藏状态，请重试。");
		return result.favorited;
	}
	function galleryFavorite(doc, base, id) {
		const label = readText(doc.querySelector("button#favorite:not([disabled])")?.querySelector(".text"));
		if (label !== "Favorite" && label !== "Unfavorite") return;
		return galleryFavoriteAction(base, id, label === "Unfavorite");
	}
	function galleryFavoriteAction(base, id, saved) {
		const url = new URL(`/api/v2/galleries/${id}/favorite`, base);
		return {
			saved,
			submit: (enabled) => submitFavorite(url, enabled)
		};
	}
	var searchTag = new RegExp(`^(${tagNamespaces.map(([, type]) => type).join("|")}):(?:"[^"]+"|[^"\\s]+)$`, "i");
	function parseTags(doc, base) {
		const tags = /* @__PURE__ */ new Map();
		for (const anchor of doc.querySelectorAll("#tags a.tag, #tags a.tagchip")) {
			const link = readLocalLink(anchor, base);
			if (!link) continue;
			const query = /^\/search\/?$/.test(link.pathname) ? link.searchParams.get("q") ?? "" : "";
			const exactTerm = searchTag.exec(query);
			const namespace = tagPath.exec(link.pathname)?.[1] ?? exactTerm?.[1]?.toLowerCase();
			const label = readText(anchor.querySelector(".name"));
			if (!namespace || !label) continue;
			const key = `${namespace}:${label}`;
			const searchTerm = exactTerm?.[0] ?? (/"/.test(label) ? void 0 : `${namespace}:"${label}"`);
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
		const thumbnails = /* @__PURE__ */ new Map();
		for (const anchor of doc.querySelectorAll("#thumbnail-container a[href], a.gallerythumb[href]")) {
			const target = readLocalLink(anchor, base);
			const route = target && readerPath.exec(target.pathname);
			const index = positiveInteger(route?.[2]);
			if (route?.[1] === id && index) thumbnails.set(index, {
				href: readerUrl(base, id, index),
				index,
				image: readImageUrl(anchor.querySelector("img"), base),
				galleryPageHref: base.href
			});
		}
		return [...thumbnails.values()].sort((a, b) => a.index - b.index);
	}
	function pageCount(doc, base) {
		for (const row of doc.querySelectorAll("#tags .tag-container")) {
			const count = readText(row).match(/^Pages:\s*(\d[\d,]*)(?:\s|$)/i)?.[1];
			if (count) return positiveInteger(count);
			for (const anchor of row.querySelectorAll("a[href]")) {
				const query = readLocalLink(anchor, base)?.searchParams.get("q") ?? "";
				const pages = /^pages:(\d+)$/i.exec(query)?.[1];
				if (pages) return positiveInteger(pages);
			}
		}
		return 0;
	}
	function parseGallery(doc, base, id) {
		const title = readText(doc.querySelector("#info h1"));
		if (!title) return;
		const tags = parseTags(doc, base);
		const thumbnails = parseThumbnails(doc, base, id);
		const time = doc.querySelector("#tags time");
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
		const reader = readerPath.exec(url.pathname)?.[1];
		if (reader) return {
			kind: "reader",
			key: galleryUrl(url, reader)
		};
		const gallery = galleryPath.exec(url.pathname)?.[1];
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
				native: true
			}
		];
	}
	function parseReader(doc, base, id, index) {
		const element = doc.querySelector("#image-container img");
		const image = readImageUrl(element, base);
		if (!image || !index) return;
		const total = positiveInteger(readText(doc.querySelector(".num-pages")));
		if (total && index > total) return;
		const nextLink = readLocalLink(doc.querySelector(".reader-bar a.next, .pagination a.next, #image-container a"), base);
		const nextRoute = nextLink && readerPath.exec(nextLink.pathname);
		const hasNext = total ? index < total : nextRoute?.[1] === id && positiveInteger(nextRoute[2]) === index + 1;
		const heading = Array.from(doc.querySelectorAll("h1 a[href], h2 a[href]")).find((anchor) => {
			const target = readLocalLink(anchor, base);
			return target && galleryPath.exec(target.pathname)?.[1] === id && readText(anchor);
		});
		const documentTitle = readText(doc.querySelector("title")).replace(/(?:\s+[-–—]\s+Page\s+\d+)?\s*[-|–—»]\s*nhentai(?:\.net)?$/i, "");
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
		const cacheKey = `${type ?? ""}:${query}`;
		const cached = cache.get(cacheKey);
		if (cached) return cached;
		const response = await fetch("/api/v2/tags/search", {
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
		if (!response.ok) throw new Error("标签联想请求失败。");
		const result = await response.json();
		if (!Array.isArray(result)) throw new Error("标签联想响应格式有误。");
		const rows = result;
		const tags = /* @__PURE__ */ new Map();
		for (const row of rows.slice(0, limit$1)) {
			if (!row || typeof row !== "object" || !("type" in row) || typeof row.type !== "string" || !namespaces.has(row.type) || type && row.type !== type || !("name" in row) || typeof row.name !== "string") continue;
			const label = row.name.trim();
			if (!label || /["\\\r\n]/.test(label)) continue;
			const key = `${row.type}:${label}`;
			tags.set(key.toLowerCase(), {
				key,
				label
			});
		}
		const matches = [...tags.values()];
		cache.set(cacheKey, matches);
		const oldest = cache.keys().next().value;
		if (cache.size > 64 && oldest) cache.delete(oldest);
		return matches;
	}
	function tagCompletionContexts(query, caret) {
		return searchCompletionRanges(query, caret).flatMap(({ start, end, existing, phrase }) => {
			const input = query.slice(start, caret).normalize("NFKC").toLowerCase();
			const sign = input.startsWith("-") ? "-" : "";
			const value = input.slice(sign.length);
			const colon = value.indexOf(":");
			const namespace = colon === -1 ? void 0 : tagTypes.get(value.slice(0, colon));
			if (colon !== -1 && !namespace) return [];
			const needle = value.slice(colon + 1).replace(/^"/, "").trim();
			if (!needle || /"/.test(needle)) return [];
			const prefix = query.slice(0, start);
			const suffix = query.slice(end) || " ";
			return [{
				namespace,
				needle,
				phrase,
				replace(key, label) {
					const colon = key.indexOf(":");
					const replacement = `${sign}${key.slice(0, colon + 1)}"${key.slice(colon + 1)}"`;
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
		const contexts = tagCompletionContexts(query, caret);
		const candidates = contexts.length > 1 ? [contexts[0], contexts.at(-1)] : contexts;
		for (const context of candidates) {
			if (!context || context.needle.length < 2 && !containsHan.test(context.needle)) continue;
			const options = (await findTags(context.needle, context.namespace, signal)).flatMap(({ key, label }) => context.replace(key, label) ?? []);
			if (options.length) return options;
		}
		return [];
	};
	var dictionaryPath = "@l2studio/nhentai-tags@0.3.5/dist/index.js";
	var dictionarySources = ["https://cdn.jsdelivr.net/npm/" + dictionaryPath, "https://unpkg.com/" + dictionaryPath];
	function makeDirectory(source) {
		const labels = /* @__PURE__ */ new Map();
		const entries = [];
		const groups = new Map(Array.from(source.matchAll(/^    (\w+): \{\r?\n([\s\S]*?)^    \},?$/gm), (match) => [match[1], match[2]]));
		for (const [group, type] of tagNamespaces) {
			const rows = groups.get(group);
			if (!rows) throw new Error("标签词库格式有误。");
			for (const [, quoted, bare, text] of rows.matchAll(/^        (?:'((?:\\.|[^'\\])*)'|([\w$]+)): \{ id: \d+, text: '((?:\\.|[^'\\])*)' \},?$/gm)) {
				const name = (bare ?? quoted)?.replace(/\\'/g, "'");
				const label = text?.replace(/\\'/g, "'").trim().replace(/[\t\r\n]+/g, " ");
				if (!name || /["\\\t\r\n]/.test(name)) continue;
				const key = type + ":" + name;
				const translated = label && containsHan.test(label) && label.toLowerCase() !== name.toLowerCase() ? label : void 0;
				if (translated) labels.set(key.toLowerCase(), translated);
				entries.push(tagSearchEntry(type, key, name, translated ?? name));
			}
		}
		if (!entries.length) throw new Error("标签词库为空。");
		return {
			translate: (key) => labels.get(key.trim().toLowerCase()),
			complete(query, caret) {
				const contexts = tagCompletionContexts(query, caret).filter(({ needle }) => needle.length >= 2 || containsHan.test(needle));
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
			const reader = readerPath.exec(url.pathname);
			if (reader?.[1]) return parseReader(doc, url, reader[1], positiveInteger(reader[2]));
			const id = galleryPath.exec(url.pathname)?.[1];
			if (id) return parseGallery(doc, url, id);
			return parseCatalog(doc, url);
		}
	};
	var pagePath = /^\/g\/([1-9]\d{0,15})(?:\/([1-9]\d{0,8}))?\/?$/;
	var imagePath = /^\/galleries\/(\d{1,16})\/(cover|thumb|\d{1,9}t?)\.(jpg|jpeg|png|gif|webp|avif)$/;
	var nhCache = {
		hosts: ["nhentai.net"],
		parseAddress(url) {
			const match = pagePath.exec(url.pathname);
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
				const asset = imagePath.exec(url.pathname);
				if (asset) return asset[1] + "-" + asset[2] + "-" + asset[3];
			}
		}
	};
	var suite = new vendor.cn({
		kem: new vendor.sn(),
		kdf: new vendor.ln(),
		aead: new vendor.un()
	});
	var encoder = new TextEncoder();
	var decoder = new TextDecoder("utf-8", { fatal: true });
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
		const bytes = new Uint8Array(parts.reduce((length, part) => length + part.length, 0));
		let offset = 0;
		for (const part of parts) {
			bytes.set(part, offset);
			offset += part.length;
		}
		return bytes;
	}
	function encodePayload(data, bytes) {
		const json = encoder.encode(JSON.stringify(data));
		return bytes ? joinBytes(json, /* @__PURE__ */ new Uint8Array(1), bytes) : json;
	}
	function decodePayload(plaintext) {
		const payload = new Uint8Array(plaintext);
		const boundary = payload.indexOf(0);
		const json = boundary === -1 ? payload : payload.subarray(0, boundary);
		return {
			data: JSON.parse(decoder.decode(json)),
			bytes: boundary === -1 ? void 0 : payload.subarray(boundary + 1)
		};
	}
	function parsePairingCode(code) {
		const match = /^better-eh-v1\.([\w-]{43})\.([\w-]{43})$/.exec(code);
		if (!match?.[1] || !match[2]) throw new Error("同步配对码格式不正确。");
		return {
			publicKey: Uint8Array.from(atob(match[1].replaceAll("-", "+").replaceAll("_", "/")), (byte) => byte.charCodeAt(0)),
			accessKey: match[2]
		};
	}
	async function responseParameters(context, enc, nonce) {
		const secret = await context.export(responseInfo, keySize);
		const input = await crypto.subtle.importKey("raw", secret, "HKDF", false, ["deriveBits", "deriveKey"]);
		const parameters = {
			name: "HKDF",
			hash: "SHA-256",
			salt: joinBytes(enc, nonce)
		};
		const [key, iv] = await Promise.all([crypto.subtle.deriveKey({
			...parameters,
			info: encoder.encode("key")
		}, input, {
			name: "AES-GCM",
			length: 128
		}, false, ["encrypt", "decrypt"]), crypto.subtle.deriveBits({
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
		const { publicKey, accessKey } = parsePairingCode(pairingCode);
		const recipientPublicKey = await suite.kem.deserializePublicKey(publicKey);
		const context = await suite.createSenderContext({
			recipientPublicKey,
			info: requestInfo
		});
		const enc = new Uint8Array(context.enc);
		const ciphertext = await context.seal(encodePayload({
			accessKey,
			payload
		}, bytes));
		async function openResponseWithBytes(response) {
			if (response.length < 32) throw new Error("同步响应密文不完整。");
			const nonce = response.subarray(0, keySize);
			const { key, algorithm } = await responseParameters(context, enc, nonce);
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
	async function post(endpoint, body) {
		const abort = new AbortController();
		const timeout = setTimeout(() => abort.abort(), 1e4);
		try {
			const response = await fetch(endpoint, {
				method: "POST",
				credentials: "omit",
				redirect: "error",
				headers: { "Content-Type": syncContentType },
				signal: abort.signal,
				body
			});
			if (!response.ok) throw new Error(response.status === 401 ? "同步配对失败，请检查配对码和服务地址。" : `同步服务返回错误（${response.status}）。`);
			return await response.arrayBuffer();
		} finally {
			clearTimeout(timeout);
		}
	}
	function createSyncTransport(endpoint, pairingCode, site, scope) {
		return async (cursor, changes) => {
			const payload = {
				site,
				cursor,
				changes,
				scope
			};
			let result;
			for (let attempt = 0; attempt < 2; attempt++) {
				const request = await createSyncRequest(pairingCode, payload);
				try {
					result = await request.openResponse(new Uint8Array(await post(endpoint, request.body)));
					break;
				} catch (error) {
					const networkFailure = error instanceof Error && ["TypeError", "AbortError"].includes(error.name);
					if (attempt !== 0 || !networkFailure) throw error;
				}
			}
			const envelope = result;
			const data = envelope?.data;
			if (envelope?.status === 400 || envelope?.status === 409) throw new Error(`同步服务拒绝了请求（${envelope.status}）。`);
			if (envelope?.status !== 200 || !data || !Number.isSafeInteger(data.cursor) || typeof data.hasMore !== "boolean" || !Array.isArray(data.records) || !Array.isArray(data.outcomes)) throw new Error("同步服务返回了无法识别的数据。");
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
		const requestSync = createSyncTransport(endpoint, pairingCode, site, scope);
		const { userAgent, maxTouchPoints } = browser.navigator;
		const sourceDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent) || /Macintosh/i.test(userAgent) && maxTouchPoints > 1 ? "mobile" : "desktop";
		const records = {
			search: /* @__PURE__ */ new Map(),
			history: /* @__PURE__ */ new Map(),
			progress: /* @__PURE__ */ new Map(),
			later: /* @__PURE__ */ new Map()
		};
		const listeners = /* @__PURE__ */ new Set();
		let cursor = 0;
		let queue = Promise.resolve();
		let pendingRead;
		const unconfirmed = /* @__PURE__ */ new Map();
		function applyRecords(updates) {
			for (const record of updates.filter(({ collection }) => enabled[collection])) {
				const collection = records[record.collection];
				if (record.entry) collection.set(record.key, record);
				else if (record.collection === "search" && !record.key) collection.clear();
				else collection.delete(record.key);
			}
			listeners.forEach((listen) => listen(updates));
		}
		async function finishRead(response, keepReceived = false) {
			const updates = [...response.records];
			try {
				while (response.hasMore) {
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
			const result = queue.then(task);
			queue = result.then(() => void 0, () => void 0);
			return result;
		}
		function prepare(mutation) {
			const key = retryKey(mutation);
			const previous = key && unconfirmed.get(key);
			return previous && previous.type === mutation.type ? previous : {
				...mutation,
				id: crypto.randomUUID(),
				baseRevision: cursor
			};
		}
		async function sendBatch(changes) {
			const response = await requestSync(cursor, changes).catch(() => void 0);
			const receipts = new Map(response?.outcomes.map(({ id, status }) => [id, status]));
			const results = changes.map((change) => {
				const status = receipts.get(change.id) ?? "unknown";
				const key = retryKey(change);
				if (key) {
					unconfirmed.delete(key);
					if (status === "unknown") unconfirmed.set(key, change);
				}
				return status;
			});
			const oldest = unconfirmed.keys();
			while (unconfirmed.size > 512) {
				const key = oldest.next();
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
				const results = mutations.map(() => "unsent");
				let refreshFailed = false;
				for (let offset = 0; offset < mutations.length; offset += requestLimit) {
					const batch = mutations.slice(offset, offset + requestLimit).map(prepare);
					const { response, results: received } = await sendBatch(batch);
					results.splice(offset, batch.length, ...received);
					if (!response || !await finishRead(response, true).then(() => true, () => false)) {
						refreshFailed = true;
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
				const { results, refreshFailed } = await write(mutations);
				if (results.includes("conflict")) throw new Error("记录已在其他设备修改，请重新操作。");
				if (refreshFailed || results.some((status) => status !== "applied")) throw new Error("同步未完成，请重试。");
				return;
			}
			pendingRead ??= enqueue(async () => finishRead(await requestSync(cursor, []))).finally(() => {
				pendingRead = void 0;
			});
			return pendingRead;
		}
		const enabled = {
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
					searchHistory: false,
					readingHistory: false,
					readingProgress: false,
					readLater: false
				})(0, []);
			}
		};
	}
	var limit = 64;
	var byteLimit = 50331648;
	var concurrency = 3;
	function createCacheWrites() {
		const pending = /* @__PURE__ */ new Map();
		const active = /* @__PURE__ */ new Set();
		let bytes = 0;
		function drain() {
			for (const [key, task] of pending) {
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
			const previous = pending.get(key);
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
		const images = /* @__PURE__ */ new Map();
		let bytes = 0;
		return {
			read: (key) => images.get(key),
			write(key, image) {
				const previous = images.get(key);
				if (previous === image || image.size > capacity$1) return;
				bytes -= previous?.size ?? 0;
				images.delete(key);
				images.set(key, image);
				bytes += image.size;
				for (const [old, blob] of images) {
					if (bytes <= capacity$1) break;
					images.delete(old);
					bytes -= blob.size;
				}
			}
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
		const starts = (signature) => signature.every((byte, index) => bytes[index] === byte);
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
		const header = String.fromCharCode(...bytes.subarray(0, 16));
		if (/^GIF8[79]a/.test(header)) return "gif";
		if (header.startsWith("RIFF") && header.slice(8, 12) === "WEBP") return "webp";
		if (header.slice(4, 8) === "ftyp" && /^(avif|avis)$/.test(header.slice(8, 12))) return "avif";
	}
	async function downloadImage(load, source, signal) {
		signal.throwIfAborted();
		const result = await load(source, signal);
		if (!result || result.image.size > 33554432 || signal.aborted) return;
		const extension = cachedImageExtension(new Uint8Array(await result.image.slice(0, 16).arrayBuffer()));
		return extension ? {
			...result,
			image: new Blob([result.image], { type: cachedImageType(extension) })
		} : void 0;
	}
	function shareGalleryImageLoads(load) {
		const pending = /* @__PURE__ */ new Map();
		return async (url, signal, galleryPageHref) => {
			signal.throwIfAborted();
			const key = JSON.stringify([url, galleryPageHref]);
			let entry = pending.get(key);
			if (!entry) {
				const controller = new AbortController();
				entry = {
					readers: 0,
					controller,
					result: load(url, controller.signal, galleryPageHref).finally(() => {
						if (pending.get(key)?.controller === controller) pending.delete(key);
					})
				};
				pending.set(key, entry);
			}
			const request = entry;
			request.readers++;
			const detach = () => {
				if (--request.readers === 0 && pending.get(key) === request) {
					pending.delete(key);
					request.controller.abort();
				}
			};
			signal.addEventListener("abort", detach, { once: true });
			try {
				const result = await request.result;
				return signal.aborted ? void 0 : result;
			} finally {
				signal.removeEventListener("abort", detach);
				if (!signal.aborted) detach();
			}
		};
	}
	function createImageCacheLoaders(loadOrigin, site, rules, sync) {
		const local = createLocalImageCache();
		const queue = createCacheWrites();
		async function read(key, signal, resource) {
			signal.throwIfAborted();
			const found = local.read(key);
			if (found || !sync || !resource) return found;
			const remote = await sync.read(resource, signal);
			signal.throwIfAborted();
			const current = local.read(key);
			if (!current && remote) local.write(key, remote);
			return current ?? remote;
		}
		function backfill(key, image, url, resource, replace) {
			local.write(key, image);
			if (sync && resource) queue(key, image.size, () => sync.write(resource, image, url, replace));
		}
		async function download(source, key, signal, resource) {
			const result = await downloadImage(loadOrigin, source, signal);
			if (!result) return;
			let saved = false;
			return {
				image: result.image,
				cache() {
					if (!saved && !signal.aborted) {
						saved = true;
						backfill(key, result.image, result.url, resource, source.recovering);
					}
				}
			};
		}
		const loadReaderImage = async (frame, signal, onOrigin) => {
			if (signal.aborted) return;
			const address = rules.address(frame.href);
			const resource = address?.page && address.site === site ? {
				kind: "reader",
				site,
				pageHref: frame.href
			} : void 0;
			const key = address?.page ? [
				address.site,
				address.galleryId,
				address.page
			].join("/") : frame.href;
			if (!frame.recovering) {
				const cached = await read(key, signal, resource);
				if (cached) return { image: cached };
			}
			signal.throwIfAborted();
			onOrigin?.();
			return download(frame, key, signal, resource);
		};
		const loadGalleryImage = async (image, signal, galleryPageHref) => {
			if (signal.aborted) return;
			const source = new URL(image);
			source.hash = "";
			const asset = await rules.imageKey(source.href);
			const address = galleryPageHref && rules.address(galleryPageHref);
			const resource = !galleryPageHref ? {
				kind: "cover",
				site,
				imageKey: asset
			} : address && !address.page && address.site === site ? {
				kind: "thumbnail",
				site,
				pageHref: galleryPageHref,
				imageKey: asset
			} : void 0;
			const key = resource?.kind === "cover" ? [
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
			].join("/") : JSON.stringify([galleryPageHref, source.href]);
			const cached = await read(key, signal, resource);
			return cached ? { image: cached } : download({ image: source.href }, key, signal, resource);
		};
		return {
			loadReaderImage,
			loadGalleryImage: shareGalleryImageLoads(loadGalleryImage)
		};
	}
	function createCacheTransport(url, pairingCode, contentType) {
		let available = true;
		return async (payload, timeoutMs, signal, bytes) => {
			if (!available) return;
			signal?.throwIfAborted();
			const request = await createSyncRequest(pairingCode, payload, bytes);
			const controller = new AbortController();
			const abort = () => controller.abort();
			const timeout = setTimeout(abort, timeoutMs);
			signal?.addEventListener("abort", abort, { once: true });
			try {
				signal?.throwIfAborted();
				const response = await fetch(url, {
					method: "POST",
					credentials: "omit",
					redirect: "error",
					headers: { "Content-Type": contentType },
					body: request.body,
					signal: controller.signal
				});
				if (response.status === 404) available = false;
				if (response.ok) return await request.openResponseWithBytes(new Uint8Array(await response.arrayBuffer()));
			} finally {
				signal?.removeEventListener("abort", abort);
				clearTimeout(timeout);
			}
		};
	}
	function createImageSync(endpoint, pairingCode, imageKey) {
		const exchange = createCacheTransport(new URL("image-cache", endpoint), pairingCode, imageCacheContentType);
		return {
			async read(resource, signal) {
				const bytes = (await exchange({
					action: "get",
					resource
				}, 5e3, signal).catch(() => void 0))?.bytes;
				const extension = bytes && bytes.length <= 33554432 && cachedImageExtension(bytes);
				return extension && bytes ? new Blob([bytes], { type: cachedImageType(extension) }) : void 0;
			},
			async write(resource, image, url, replace = false) {
				const payload = {
					action: "put",
					resource: {
						...resource,
						imageKey: resource.imageKey ?? await imageKey(url)
					},
					replace: replace ? true : void 0
				};
				await exchange(payload, 3e4, void 0, new Uint8Array(await image.arrayBuffer()));
			}
		};
	}
	var pageLimit = 48;
	var groupLimit = 12;
	function pageKey(kind, href) {
		if (kind === "gallery" || kind === "reader") {
			const url = new URL(href);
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
		const oldest = map.keys().next();
		if (!oldest.done) map.delete(oldest.value);
	}
	function createLocalPageCache() {
		const groupsByKind = /* @__PURE__ */ new Map();
		const get = ({ kind, key }, href) => {
			const groups = groupsByKind.get(kind);
			const pages = groups?.get(key);
			const address = pageKey(kind, href);
			const entry = pages?.get(address);
			if (groups && pages && entry) {
				touch(groups, key, pages);
				touch(pages, address, entry);
			}
			return entry;
		};
		const set = ({ kind, key }, href, entry) => {
			const groups = groupsByKind.get(kind) ?? /* @__PURE__ */ new Map();
			const pages = groups.get(key) ?? /* @__PURE__ */ new Map();
			touch(pages, pageKey(kind, href), entry);
			trim(pages, pageLimit);
			touch(groups, key, pages);
			trim(groups, groupLimit);
			groupsByKind.set(kind, groups);
		};
		const update = (kind, updateEntry) => {
			const groups = groupsByKind.get(kind);
			if (!groups) return;
			for (const [key, pages] of groups) {
				for (const [href, entry] of pages) {
					const updated = updateEntry(entry);
					if (updated) pages.set(href, updated);
					else pages.delete(href);
				}
				if (!pages.size) groups.delete(key);
			}
			if (!groups.size) groupsByKind.delete(kind);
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
	function createPageOrigin(initiallyRateLimited) {
		let availableAt = Date.now() + 900;
		let blockedUntil = initiallyRateLimited ? Date.now() + rateLimitDelay : 0;
		return async function read(url, signal, refresh, parse) {
			if (signal.aborted) throw signal.reason;
			if (blockedUntil > Date.now()) throw new Error("站点触发了访问限流，请稍后重试。");
			const wait = availableAt - Date.now();
			if (wait > 0) await (0, vendor.an)(wait);
			if (signal.aborted) throw signal.reason;
			try {
				const response = await fetch(url, {
					credentials: "same-origin",
					signal,
					cache: refresh ? "reload" : "default"
				});
				const body = await response.text();
				if (isRateLimited(response.status, body)) {
					const retryAfter = response.headers.get("Retry-After");
					const milliseconds = retryAfter && /^\d+$/.test(retryAfter) ? Number(retryAfter) * 1e3 : Date.parse(retryAfter ?? "") - Date.now();
					blockedUntil = Date.now() + (milliseconds > 0 ? milliseconds : rateLimitDelay);
					throw new Error("站点触发了访问限流，请稍后重试。");
				}
				if (!response.ok) throw new Error("站点返回 HTTP " + response.status + "。");
				const finalUrl = new URL(response.url || url.href);
				if (finalUrl.origin !== url.origin || response.redirected && /^\/login\/?$/.test(finalUrl.pathname)) throw new Error("请在原站完成登录后重试。");
				return parse(body, finalUrl);
			} finally {
				availableAt = Math.max(availableAt, Date.now() + 900);
			}
		};
	}
	function pageUrl(href) {
		const url = new URL(href, location.href);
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
		const finalUrl = resolveHttpUrl(entry.url, url);
		if (!finalUrl || finalUrl.origin !== url.origin) return;
		const group = adapter.pageCacheGroup(url);
		const finalGroup = adapter.pageCacheGroup(finalUrl);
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
	function createPageLoader(adapter, initialUrl, initialPage, sharedCache) {
		const cache = createLocalPageCache();
		const read = createPageOrigin(initialPage.kind === "rate-limited");
		const initial = pageUrl(initialUrl);
		let tail = Promise.resolve();
		const favorites = /* @__PURE__ */ new Map();
		const refreshing = /* @__PURE__ */ new Map();
		let tagWrite;
		if (initialPage.kind !== "rate-limited") remember(initial, {
			url: initialUrl,
			page: initialPage
		});
		function enqueue(run) {
			const task = tail.then(run);
			tail = task.catch(() => void 0);
			return task;
		}
		function trackRefresh(key, task) {
			refreshing.set(key, task);
			return task.finally(() => {
				if (refreshing.get(key) === task) refreshing.delete(key);
			});
		}
		function rememberFavorite(group, favorite) {
			favorites.delete(group);
			favorites.set(group, favorite);
			const oldest = favorites.keys().next();
			if (favorites.size > 48 && !oldest.done) favorites.delete(oldest.value);
			cache.update("gallery", (entry) => entry.page.kind === "gallery" && adapter.pageCacheGroup(new URL(entry.url)).key === group ? {
				...entry,
				page: {
					...entry.page,
					favorite,
					favoriteNeedsRefresh: false
				}
			} : entry);
		}
		function remember(url, entry) {
			const group = adapter.pageCacheGroup(url);
			if (entry.page.kind === "gallery") rememberFavorite(group.key, entry.page.favorite);
			cache.set(group, url.href, entry);
			if (sharedCache && group.kind === entry.page.kind) {
				const snapshot = pageSnapshot(entry);
				if (snapshot) sharedCache.write(url, snapshot);
			}
		}
		async function readShared(url, kind, signal) {
			if (sharedCache && (kind === "gallery" || kind === "reader")) {
				const cached = await sharedCache.read(url, signal).catch(() => void 0);
				signal.throwIfAborted();
				return cached && restorePage(adapter, url, cached, favorites);
			}
		}
		function load(href, signal, refresh = false) {
			const url = pageUrl(href);
			if (url.origin !== location.origin) return Promise.reject(/* @__PURE__ */ new Error("此链接需要在原站打开。"));
			const group = adapter.pageCacheGroup(url);
			const groupKey = group.kind + ":" + group.key;
			if (!refresh && !refreshing.has(groupKey) && !(tagWrite && (group.kind === "catalog" || group.kind === "tags"))) {
				const cached = cache.get(group, url.href);
				if (cached && !signal.aborted) return Promise.resolve(cached);
			}
			const task = enqueue(async () => {
				signal.throwIfAborted();
				const cached = cache.get(group, url.href);
				if (cached && !refresh) return cached;
				if (!refresh) {
					const shared = await readShared(url, group.kind, signal);
					if (shared) {
						cache.set(group, url.href, shared);
						return shared;
					}
				}
				const entry = await read(url, signal, refresh, (html, finalUrl) => {
					const template = document.createElement("template");
					template.innerHTML = html;
					const page = adapter.parse(template.content, finalUrl);
					if (!page) throw new Error("无法读取此页面，可以从原站打开。");
					if (page.kind === "catalog") page.items = (0, vendor.on)(page.items, (item) => item.href);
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
			const { parseCommentsResponse } = adapter;
			if (parseCommentsResponse) {
				const url = pageUrl(href);
				if (url.origin !== location.origin) throw new Error("评论链接无效。");
				return enqueue(() => read(url, signal, refresh, parseCommentsResponse));
			}
			const comments = await readGalleryComments(href, signal, refresh);
			if (comments.moreHref) throw new Error("无法读取完整评论。");
			return comments;
		}
		async function readGalleryComments(href, signal, refresh) {
			const { page } = await load(href, signal, refresh);
			if (page.kind !== "gallery" || !page.comments) throw new Error("无法读取评论。");
			return page.comments;
		}
		function refreshGalleryComments(href, signal) {
			const url = adapter.galleryCommentsUrl?.(pageUrl(href));
			return url ? loadComments(url, signal, true) : readGalleryComments(href, signal, true);
		}
		async function loadGalleryCommentTotal(href, signal) {
			const url = adapter.galleryCommentsUrl?.(pageUrl(href), 1);
			if (url) return (await loadComments(url, signal, false)).total;
		}
		async function updateGalleryFavorite(gallery) {
			const favorite = gallery.favorite;
			if (favorite && "submit" in favorite) {
				const group = adapter.pageCacheGroup(pageUrl(gallery.href)).key;
				return trackRefresh("gallery:" + group, enqueue(async () => {
					const current = favorites.has(group) ? favorites.get(group) : favorite;
					if (!current) throw new Error("当前原站会话无法操作收藏。");
					if (!("submit" in current)) return current;
					const saved = await current.submit(!current.saved);
					const updated = {
						...current,
						saved
					};
					rememberFavorite(group, updated);
					return updated;
				}));
			}
			const { page } = await load(gallery.href, new AbortController().signal, true);
			if (page.kind !== "gallery" || !page.favorite) throw new Error("无法确认收藏状态，请刷新页面后重试。");
			return page.favorite;
		}
		function submitTagChange(href, page, change) {
			const task = enqueue(async () => {
				const updated = await page.submit(change);
				const url = pageUrl(href);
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
				if (tagWrite === task) tagWrite = void 0;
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
	var pageCacheContentType = "application/vnd.better-eh.page-cache";
	function decodeCachedPage(bytes) {
		if (!bytes.length || bytes.length > 1048576) return;
		try {
			const entry = JSON.parse(new TextDecoder().decode(bytes));
			const page = entry?.page;
			if (typeof entry?.url !== "string" || typeof page?.title !== "string") return;
			if (page.kind === "gallery" && typeof page.href === "string" && Number.isSafeInteger(page.pages) && Array.isArray(page.tags) && Array.isArray(page.thumbnails) && (page.favorite === void 0 || page.favorite && typeof page.favorite.saved === "boolean" && (page.favorite.href === void 0 || typeof page.favorite.href === "string")) || page.kind === "reader" && typeof page.image === "string" && Number.isSafeInteger(page.index) && Number.isSafeInteger(page.total) && (page.frames === void 0 || Array.isArray(page.frames))) return entry;
		} catch {
			return;
		}
	}
	function createSharedPageCache(endpoint, pairingCode, rules) {
		const exchange = createCacheTransport(new URL("page-cache", endpoint), pairingCode, pageCacheContentType);
		const queue = createCacheWrites();
		return {
			async read(url, signal) {
				const reply = await exchange({
					action: "get",
					pageHref: url.href
				}, 2e3, signal);
				return reply?.bytes && decodeCachedPage(reply.bytes);
			},
			write(url, entry) {
				const address = rules.address(url.href);
				if (address) {
					const bytes = new TextEncoder().encode(JSON.stringify(entry));
					if (bytes.length <= 1048576) queue(pageCacheNames(address).name, bytes.length, async () => {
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
		const limit = capacity[collection];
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
	function mergeReadingHistory(entry, previous, useIncomingVisit = true, useIncomingProgress = true) {
		const newest = useIncomingVisit ? entry : previous ?? entry;
		const oldest = newest === entry ? previous : entry;
		return {
			...newest,
			gallery: mergeReadingGallery(newest.gallery, oldest?.gallery),
			progress: (useIncomingProgress ? entry.progress : void 0) ?? previous?.progress
		};
	}
	function saveLocally(library, galleries, savedAt) {
		const saved = new Set(library.later.map((entry) => entry.gallery.href));
		const visited = new Map(library.history.map((entry) => [entry.gallery.href, entry.gallery]));
		const added = [];
		for (const gallery of galleries) if (!saved.has(gallery.href)) {
			saved.add(gallery.href);
			added.push({
				gallery: mergeReadingGallery(gallery, visited.get(gallery.href)),
				savedAt
			});
		}
		return added.length ? added.concat(library.later) : library.later;
	}
	function visitLocally(history, gallery, visitedAt) {
		const { href } = gallery;
		const old = history.find((entry) => entry.gallery.href === href);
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
		const previous = Object.entries(library.progress ?? {}).filter(([key]) => key !== href);
		return Object.fromEntries(partitionRecent("progress", [...previous, [href, progress]].reverse()).retained.reverse());
	}
	var storageKey$2 = "better-eh-reading-library-v1";
	var all = {
		readingHistory: true,
		readingProgress: true,
		readLater: true
	};
	function isRecord(value) {
		return typeof value === "object" && value !== null && !Array.isArray(value);
	}
	function isUrl(value, origin) {
		if (typeof value !== "string") return false;
		try {
			const url = new URL(value);
			return /^https?:$/.test(url.protocol) && (!origin || url.origin === origin);
		} catch {
			return false;
		}
	}
	function isDate(value) {
		return typeof value === "number" && Number.isFinite(new Date(value).getTime());
	}
	function isGallery(value, origin) {
		return isRecord(value) && isUrl(value.href, origin) && typeof value.title === "string" && typeof value.pages === "number" && Number.isSafeInteger(value.pages) && value.pages >= 0 && (value.cover === void 0 || isUrl(value.cover));
	}
	function isProgress(value, origin) {
		return isRecord(value) && isUrl(value.href, origin) && typeof value.index === "number" && Number.isSafeInteger(value.index) && value.index > 0;
	}
	function removeHistory(library, hrefs, local) {
		if (!local.readingHistory && !local.readingProgress) return library;
		const history = local.readingHistory ? library.history.filter((entry) => !hrefs.has(entry.gallery.href)) : library.history;
		const progress = local.readingProgress ? Object.fromEntries(Object.entries(library.progress ?? {}).filter(([href]) => !hrefs.has(href))) : library.progress;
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
				const later = saveLocally(library, change.type === "save-for-later" ? [change.gallery] : change.galleries, time);
				return later === library.later ? library : {
					...library,
					later
				};
			}
			case "remove-from-later":
			case "remove-from-history":
			case "remove-many": {
				const section = change.type === "remove-many" ? change.section : change.type === "remove-from-history" ? "history" : "later";
				const hrefs = new Set(change.type === "remove-many" ? change.hrefs : [change.href]);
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
			const stored = browser.localStorage.getItem(storageKey$2);
			if (stored === null) return {
				history: [],
				later: []
			};
			const value = JSON.parse(stored);
			if (!isRecord(value)) throw new Error("阅读记录格式有误。");
			const readHistory = scope.readingHistory || scope.readingProgress && !isRecord(value.progress);
			if (readHistory && !Array.isArray(value.history) || scope.readLater && !Array.isArray(value.later)) throw new Error("阅读记录格式有误。");
			const origin = browser.location.origin;
			const history = (readHistory ? value.history : []).filter((entry) => isRecord(entry) && isGallery(entry.gallery, origin) && isDate(entry.visitedAt) && (entry.progress === void 0 || isProgress(entry.progress, origin)));
			const later = (scope.readLater ? value.later : []).filter((entry) => isRecord(entry) && isGallery(entry.gallery, origin) && isDate(entry.savedAt));
			const progress = scope.readingProgress && isRecord(value.progress) ? Object.fromEntries(Object.entries(value.progress).filter((entry) => isUrl(entry[0], origin) && isProgress(entry[1], origin))) : void 0;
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
					const library = read(all);
					const updated = applyChange(library, change, time, local);
					if (updated !== library) browser.localStorage.setItem(storageKey$2, JSON.stringify(updated));
					return updated;
				}
				return browser.navigator.locks ? browser.navigator.locks.request(storageKey$2, mutate) : mutate();
			},
			subscribe(onChange) {
				const listener = (event) => {
					if (event.key === storageKey$2 || event.key === null) onChange();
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
			const { gallery, progress } = change;
			const changes = [];
			if (scope.readingHistory) changes.push({
				type: "put-history",
				entry: {
					gallery,
					visitedAt: time,
					sourceDevice
				}
			});
			if (scope.readingProgress && progress) changes.push({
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
			const galleries = change.type === "save-for-later" ? [change.gallery] : [...change.galleries].reverse();
			return scope.readLater ? galleries.map((gallery) => ({
				type: "put-later",
				entry: {
					gallery,
					savedAt: time,
					sourceDevice
				}
			})) : [];
		}
		const section = change.type === "remove-many" ? change.section : change.type === "remove-from-history" ? "history" : "later";
		const hrefs = change.type === "remove-many" ? change.hrefs : [change.href];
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
			const href = "href" in change ? change.href : "entry" in change && "gallery" in change.entry && change.entry.gallery.href;
			if (!href) return;
			const status = statusAt(index);
			if (!items.has(href) || status !== "applied") items.set(href, status);
		});
	}
	function createReadingLibrary(browser, scope, client) {
		const localScope = {
			readingHistory: !scope.readingHistory,
			readingProgress: !scope.readingProgress,
			readLater: !scope.readLater
		};
		const local = createBrowserReadingLibrary(browser, localScope);
		const remoteSections = [];
		if (scope.readingHistory) remoteSections.push("history");
		if (scope.readingProgress) remoteSections.push("progress");
		if (scope.readLater) remoteSections.push("later");
		const syncLibrary = remoteSections.length ? client : void 0;
		const listeners = /* @__PURE__ */ new Set();
		const notify = () => {
			for (const listener of listeners) listener();
		};
		async function snapshot() {
			const stored = remoteSections.length === 3 ? {
				history: [],
				later: []
			} : await local.read().catch(() => void 0);
			const source = stored ?? {
				history: [],
				later: []
			};
			const progress = readProgress(source, scope.readingProgress ? client : void 0);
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
				const items = /* @__PURE__ */ new Map();
				const localChanges = mutationsFor(change, time, {
					...localScope,
					searchHistory: false
				}, "desktop");
				if (localChanges.length) {
					const status = await local.apply(change, time).then(() => "applied", () => "failed");
					recordResults(items, localChanges, () => status);
					notify();
				}
				const mutations = syncLibrary ? mutationsFor(change, time, scope, syncLibrary.sourceDevice) : [];
				if (!syncLibrary || !mutations.length) return { items };
				const { results, refreshFailed } = await syncLibrary.write(mutations);
				recordResults(items, mutations, (index) => results[index] ?? "unknown");
				return {
					items,
					refreshFailed
				};
			},
			subscribe(onChange) {
				listeners.add(onChange);
				const offLocal = local.subscribe(onChange);
				const offSync = syncLibrary?.subscribe((changes) => {
					if (changes.some(({ collection }) => collection !== "search")) onChange();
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
		const terms = value.flatMap((item) => typeof item === "string" && item.trim() ? [item.trim()] : []);
		return partitionRecent("search", [...new Set(terms)]).retained;
	}
	function createBrowserSearchHistory(browser) {
		function readTerms() {
			return parseTerms(browser.localStorage.getItem(storageKey$1));
		}
		function update(build) {
			function write() {
				const terms = build();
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
				const term = query.trim();
				if (!term) return readTerms().map((item) => ({ term: item }));
				return update(() => partitionRecent("search", [term, ...readTerms().filter((item) => item !== term)]).retained);
			},
			async clear() {
				return update(() => []);
			},
			subscribe(onChange) {
				const listener = (event) => {
					if (event.storageArea === browser.localStorage && (event.key === storageKey$1 || event.key === null)) onChange(readTerms().map((term) => ({ term })));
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
					if (changes.some(({ collection }) => collection === "search")) onChange(snapshot());
				});
			}
		};
	}
	function createSearchHistory(browser, client) {
		return client ? createSyncedSearchHistory(client) : createBrowserSearchHistory(browser);
	}
	var disabled = {
		searchHistory: false,
		readingHistory: false,
		readingProgress: false,
		readLater: false,
		imageCache: false,
		pageCache: false
	};
	function createStorage(browser, connection, images) {
		const features = connection?.features ?? disabled;
		const scope = {
			searchHistory: features.searchHistory,
			readingHistory: features.readingHistory,
			readingProgress: features.readingProgress,
			readLater: features.readLater
		};
		const client = connection && createSyncClient(connection.endpoint, connection.pairingCode, connection.site, scope, browser);
		const pageSync = connection && features.pageCache && images ? createSharedPageCache(connection.endpoint, connection.pairingCode, images.rules) : void 0;
		const imageSync = connection && features.imageCache && images ? createImageSync(connection.endpoint, connection.pairingCode, images.rules.imageKey) : void 0;
		return {
			searchHistory: createSearchHistory(browser, features.searchHistory ? client : void 0),
			readingLibrary: createReadingLibrary(browser, scope, client),
			...images && createImageCacheLoaders(images.loadOrigin, browser.location.hostname, images.rules, imageSync),
			createPageLoader(adapter, initialUrl, initialPage) {
				return createPageLoader(adapter, initialUrl, initialPage, pageSync);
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
		const url = new URL(source.image);
		if (!canRequestImage(url) || signal.aborted) return;
		const sameOrigin = url.origin === location.origin;
		if (sameOrigin && source.image !== source.originalHref || typeof GM === "undefined" || typeof GM.xmlHttpRequest !== "function") {
			const response = await fetch(url, {
				credentials: "same-origin",
				signal,
				cache: source.recovering ? "reload" : "default"
			});
			return response.ok ? {
				image: await response.blob(),
				url: response.url || url.href
			} : void 0;
		}
		const headers = location.origin === "https://exhentai.org" && url.hostname === "s.exhentai.org" ? { Referer: "https://exhentai.org/" } : void 0;
		const request = GM.xmlHttpRequest({
			method: "GET",
			url: url.href,
			responseType: "blob",
			headers,
			anonymous: !sameOrigin,
			nocache: source.recovering,
			timeout: 1e4,
			onprogress: (event) => {
				if (event.loaded > 33554432) request.abort();
			}
		});
		const abort = () => request.abort();
		signal.addEventListener("abort", abort, { once: true });
		try {
			const result = await request;
			return result.status === 200 ? {
				image: result.response,
				url: result.finalUrl || url.href
			} : void 0;
		} finally {
			signal.removeEventListener("abort", abort);
		}
	};
	var sections = [
		"history",
		"progress",
		"later"
	];
	var useReadingLibraryStore = (0, vendor.st)("reading-library", () => {
		const library = (0, vendor.Qt)({
			history: [],
			later: []
		});
		const loadingLibrary = (0, vendor.Qt)(false);
		const savingLibrary = (0, vendor.Qt)(false);
		const refreshing = (0, vendor.Qt)(false);
		const localUnavailable = (0, vendor.Qt)(false);
		const remoteUnavailable = (0, vendor.Qt)(false);
		const remoteSections = (0, vendor.Qt)([]);
		const bookmarksBusy = (0, vendor.bt)(() => sectionBusy("later") || savingLibrary.value);
		const historyByGalleryHref = (0, vendor.bt)(() => new Map(library.value.history.map((entry) => [entry.gallery.href, entry])));
		const savedGalleryUrls = (0, vendor.bt)(() => new Set(library.value.later.map((entry) => entry.gallery.href)));
		const progressByGalleryHref = (0, vendor.bt)(() => library.value.progress ?? {});
		const sectionErrors = (0, vendor.bt)(() => {
			const errors = {};
			for (const section of sections) if (remoteSections.value.includes(section)) {
				if (remoteUnavailable.value) errors[section] = "同步未完成，当前显示已读取的记录。";
			} else if (localUnavailable.value) errors[section] = "无法读取本地阅读记录。";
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
					const snapshot = await source.read();
					library.value = snapshot.library;
					localUnavailable.value = snapshot.localUnavailable;
				} catch {
					localUnavailable.value = true;
				}
			});
			return queue;
		}
		async function readLibrary() {
			const source = repository;
			if (!source || loadingLibrary.value || refreshing.value) return;
			loadingLibrary.value = true;
			await publish(source);
			loadingLibrary.value = false;
			if (!source.refresh) return;
			refreshing.value = true;
			try {
				await source.refresh();
				await publish(source);
				remoteUnavailable.value = false;
			} catch {
				remoteUnavailable.value = true;
			} finally {
				refreshing.value = false;
			}
		}
		async function changeLibrary(change) {
			const source = repository;
			const explicit = change.type !== "visit";
			if (!source || explicit && savingLibrary.value) return;
			if (explicit) savingLibrary.value = true;
			try {
				const result = await source.apply(change, Date.now());
				if (result.refreshFailed !== void 0) remoteUnavailable.value = result.refreshFailed;
				await publish(source);
				return result;
			} catch {
				return;
			} finally {
				if (explicit) savingLibrary.value = false;
			}
		}
		(0, vendor.Jt)(() => {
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
	var useTagDirectoryStore = (0, vendor.st)("tag-directory", () => {
		const directory = (0, vendor.Qt)();
		const loading = (0, vendor.Qt)(false);
		const failed = (0, vendor.Qt)(false);
		let pending;
		async function load(adapter) {
			if (!adapter.loadTagDirectory || directory.value) return;
			if (pending) return pending;
			loading.value = true;
			failed.value = false;
			pending = adapter.loadTagDirectory().then((loaded) => {
				directory.value = loaded;
			}).catch(() => {
				failed.value = true;
			}).finally(() => {
				loading.value = false;
				pending = void 0;
			});
			return pending;
		}
		async function prepareCompletion(adapter) {
			await load(adapter);
			const current = directory.value;
			const prepared = await current?.prepareCompletion?.().catch(() => void 0);
			if (prepared && current === directory.value) directory.value = prepared;
		}
		return {
			directory,
			loading,
			failed,
			load,
			prepareCompletion,
			translate: (0, vendor.bt)(() => directory.value?.translate)
		};
	});
	var librarySections = {
		history: "浏览历史",
		later: "稍后阅读"
	};
	function libraryUrl(home, section) {
		const url = new URL(home, location.href);
		url.hash = "better-eh-" + section;
		return url.href;
	}
	function libraryPage(url, home) {
		for (const section of ["history", "later"]) if (url === libraryUrl(home, section)) return {
			kind: "library",
			section,
			title: librarySections[section]
		};
	}
	var ActionButton_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "ActionButton",
		props: {
			href: {},
			variant: {}
		},
		setup(__props) {
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.St)((0, vendor.Bt)(__props.href ? "a" : "button"), {
					href: __props.href,
					type: __props.href ? void 0 : "button",
					class: (0, vendor.nn)(["pill action-button", __props.variant && __props.variant !== "secondary" ? "action-button-" + __props.variant : void 0])
				}, {
					default: (0, vendor.Gt)(() => [(0, vendor.zt)(_ctx.$slots, "default")]),
					_: 3
				}, 8, [
					"href",
					"type",
					"class"
				]);
			};
		}
	});
	var _hoisted_1$37 = [
		"aria-busy",
		"aria-labelledby",
		"aria-describedby"
	];
	var _hoisted_2$25 = { class: "confirmation-content p-5 wrap-anywhere" };
	var _hoisted_3$19 = ["id"];
	var _hoisted_4$15 = ["id"];
	var _hoisted_5$14 = {
		key: 0,
		role: "alert"
	};
	var _hoisted_6$13 = { class: "confirmation-actions mt-[18px] flex flex-wrap justify-end gap-2" };
	var ConfirmationDialog_default = /* @__PURE__ */ (0, vendor.Ot)({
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
			const emit = __emit;
			const dialog = (0, vendor.Ut)("dialog");
			const id = (0, vendor.Vt)();
			(0, vendor.Pt)(() => dialog.value?.showModal());
			(0, vendor.Nt)(() => dialog.value?.close());
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("dialog", {
					ref_key: "dialog",
					ref: dialog,
					class: "confirmation-dialog",
					role: "alertdialog",
					"aria-busy": __props.busy,
					"aria-labelledby": (0, vendor.tn)(id) + "-title",
					"aria-describedby": (0, vendor.tn)(id) + "-message",
					onCancel: _cache[2] || (_cache[2] = (0, vendor._t)(($event) => !__props.busy && emit("cancel"), ["prevent"])),
					onClick: _cache[3] || (_cache[3] = (0, vendor._t)(($event) => !__props.busy && emit("cancel"), ["self"])),
					onTouchmove: _cache[4] || (_cache[4] = (0, vendor._t)(() => {}, ["self", "prevent"])),
					onWheel: _cache[5] || (_cache[5] = (0, vendor._t)(() => {}, ["self", "prevent"]))
				}, [(0, vendor.xt)("div", _hoisted_2$25, [
					(0, vendor.xt)("h2", { id: (0, vendor.tn)(id) + "-title" }, (0, vendor.in)(__props.title), 9, _hoisted_3$19),
					(0, vendor.xt)("p", { id: (0, vendor.tn)(id) + "-message" }, (0, vendor.in)(__props.message), 9, _hoisted_4$15),
					__props.error ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_5$14, (0, vendor.in)(__props.error), 1)) : (0, vendor.Ct)("", true),
					(0, vendor.xt)("div", _hoisted_6$13, [(0, vendor.Dt)(ActionButton_default, {
						autofocus: "",
						disabled: __props.busy,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("cancel"))
					}, {
						default: (0, vendor.Gt)(() => [..._cache[6] || (_cache[6] = [(0, vendor.Et)("取消", -1)])]),
						_: 1
					}, 8, ["disabled"]), (0, vendor.Dt)(ActionButton_default, {
						variant: "danger",
						disabled: __props.busy,
						onClick: _cache[1] || (_cache[1] = ($event) => emit("confirm"))
					}, {
						default: (0, vendor.Gt)(() => [(0, vendor.Et)((0, vendor.in)(__props.confirmLabel), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])], 40, _hoisted_1$37);
			};
		}
	});
	var _hoisted_1$36 = ["aria-labelledby"];
	var _hoisted_2$24 = { class: "card-action-sheet-panel" };
	var _hoisted_3$18 = { class: "card-action-sheet-header" };
	var _hoisted_4$14 = ["id"];
	var _hoisted_5$13 = ["disabled"];
	var GalleryActionSheet_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "GalleryActionSheet",
		props: {
			title: {},
			busy: { type: Boolean },
			removalSection: {}
		},
		emits: ["close", "submit"],
		setup(__props, { expose: __expose, emit: __emit }) {
			const emit = __emit;
			const dialog = (0, vendor.Ut)("dialog");
			const titleId = (0, vendor.Vt)();
			(0, vendor.Pt)(() => dialog.value?.showModal());
			__expose({ closeDialog: () => dialog.value?.close() });
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("dialog", {
					ref_key: "dialog",
					ref: dialog,
					class: "card-action-sheet",
					"aria-labelledby": (0, vendor.tn)(titleId),
					onCancel: _cache[2] || (_cache[2] = (0, vendor._t)(($event) => emit("close"), ["prevent"])),
					onClick: _cache[3] || (_cache[3] = (0, vendor._t)(($event) => emit("close"), ["self"])),
					onTouchmove: _cache[4] || (_cache[4] = (0, vendor._t)(() => {}, ["self", "prevent"])),
					onWheel: _cache[5] || (_cache[5] = (0, vendor._t)(() => {}, ["self", "prevent"]))
				}, [(0, vendor.xt)("div", _hoisted_2$24, [(0, vendor.xt)("header", _hoisted_3$18, [(0, vendor.xt)("h2", { id: (0, vendor.tn)(titleId) }, (0, vendor.in)(__props.title), 9, _hoisted_4$14), (0, vendor.xt)("button", {
					class: "icon-button",
					type: "button",
					"aria-label": "关闭画廊操作",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
				}, [(0, vendor.Dt)((0, vendor.tn)(vendor.a), {
					size: 20,
					"aria-hidden": "true"
				})])]), (0, vendor.xt)("button", {
					class: (0, vendor.nn)(["card-action-sheet-button", { "action-button-danger-subtle": __props.removalSection }]),
					type: "button",
					autofocus: "",
					disabled: __props.busy,
					onClick: _cache[1] || (_cache[1] = ($event) => emit("submit", $event))
				}, [__props.removalSection ? ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.s), {
					key: 0,
					size: 19,
					"aria-hidden": "true"
				})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.H), {
					key: 1,
					size: 19,
					"aria-hidden": "true"
				})), (0, vendor.Et)(" " + (0, vendor.in)(__props.removalSection ? `从${(0, vendor.tn)(librarySections)[__props.removalSection]}移除` : "添加到稍后阅读"), 1)], 10, _hoisted_5$13)])], 40, _hoisted_1$36);
			};
		}
	});
	var _hoisted_1$35 = { id: "gallery-tag-search-label" };
	var TagSearchPopover_default = /* @__PURE__ */ (0, vendor.Ot)({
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
			const props = __props;
			const emit = __emit;
			const panel = (0, vendor.Ut)("panel");
			const toggleButton = (0, vendor.Ut)("toggleButton");
			function place() {
				const popup = panel.value;
				if (!popup) return false;
				const anchor = props.anchor.getBoundingClientRect();
				const header = props.anchor.closest(".eh-app")?.querySelector(".masthead");
				const { width, height } = popup.getBoundingClientRect();
				const gutter = 12;
				const gap = 8;
				const topEdge = Math.max(gutter, header?.getBoundingClientRect().bottom ?? 0);
				const bottomEdge = window.innerHeight - gutter;
				if (!props.anchor.isConnected || anchor.bottom <= topEdge || anchor.top >= bottomEdge) {
					emit("dismiss", false);
					return false;
				}
				const below = anchor.bottom + gap;
				const above = anchor.top - gap - height;
				const top = below + height <= bottomEdge ? below : above;
				popup.style.left = Math.max(gutter, Math.min(anchor.left, window.innerWidth - width - gutter)) + "px";
				popup.style.top = Math.max(topEdge, Math.min(top, bottomEdge - height)) + "px";
				return true;
			}
			function onFocusout(event) {
				if (event.relatedTarget instanceof Node && !panel.value?.contains(event.relatedTarget)) emit("dismiss", false);
			}
			(0, vendor.Pt)(() => {
				if (place()) toggleButton.value?.focus({ preventScroll: true });
			});
			(0, vendor.J)(panel, () => emit("dismiss", false), { ignore: [(0, vendor.$t)(props, "anchor")] });
			(0, vendor.X)(() => props.anchor.closest(".eh-app"), "scroll", place, { passive: true });
			(0, vendor.X)(window, "resize", place);
			(0, vendor.nt)(panel, place);
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("div", {
					id: "gallery-tag-search",
					ref_key: "panel",
					ref: panel,
					class: "tag-search-popover",
					role: "dialog",
					"aria-labelledby": "gallery-tag-search-label",
					onKeydown: _cache[3] || (_cache[3] = (0, vendor.gt)((0, vendor._t)(($event) => emit("dismiss", true), ["stop", "prevent"]), ["esc"])),
					onFocusout
				}, [(0, vendor.xt)("p", _hoisted_1$35, (0, vendor.in)(__props.label), 1), (0, vendor.xt)("div", {
					class: "tag-search-popover-actions flex flex-wrap gap-2",
					onMousedown: _cache[2] || (_cache[2] = (0, vendor._t)(() => {}, ["prevent"]))
				}, [(0, vendor.xt)("button", {
					ref_key: "toggleButton",
					ref: toggleButton,
					class: (0, vendor.nn)(["pill action-button", { "action-button-danger-subtle": __props.inSearch }]),
					type: "button",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("toggle"))
				}, (0, vendor.in)(__props.inSearch ? "从搜索框移除" : "添加到搜索框"), 3), (0, vendor.Dt)(ActionButton_default, {
					variant: "primary",
					href: __props.href,
					onClick: _cache[1] || (_cache[1] = ($event) => emit("search", $event))
				}, {
					default: (0, vendor.Gt)(() => [..._cache[4] || (_cache[4] = [(0, vendor.Et)("直接搜索", -1)])]),
					_: 1
				}, 8, ["href"])], 32)], 544);
			};
		}
	});
	var _hoisted_1$34 = { role: "status" };
	var _hoisted_2$23 = ["href"];
	var AppGalleryOverlays_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "AppGalleryOverlays",
		props: {
			gallerySearch: {},
			library: {},
			home: {}
		},
		emits: ["navigate"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const { tagSearch, tagInSearch, toggleTagInSearch, runTagSearch, dismissTagSearch } = props.gallerySearch;
			const { cardActionSheet, cardRemovalSection, closeCardActionSheet, restoreCardActionFocus, submitCardAction, removalDialog, removalError, closeRemoval, confirmRemoval, libraryNotice, stopLibraryNotice, startLibraryNotice } = props.library;
			const { savingLibrary, bookmarksBusy } = (0, vendor.lt)(useReadingLibraryStore());
			const tags = useTagDirectoryStore();
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [
					(0, vendor.tn)(tagSearch) ? ((0, vendor.It)(), (0, vendor.St)(TagSearchPopover_default, {
						key: (0, vendor.tn)(tagSearch).href,
						anchor: (0, vendor.tn)(tagSearch).trigger,
						label: (0, vendor.tn)(tagSearch).tag.key && (0, vendor.tn)(tags).translate?.((0, vendor.tn)(tagSearch).tag.key) || (0, vendor.tn)(tagSearch).tag.label,
						href: (0, vendor.tn)(tagSearch).href,
						"in-search": (0, vendor.tn)(tagInSearch),
						onToggle: (0, vendor.tn)(toggleTagInSearch),
						onSearch: (0, vendor.tn)(runTagSearch),
						onDismiss: (0, vendor.tn)(dismissTagSearch)
					}, null, 8, [
						"anchor",
						"label",
						"href",
						"in-search",
						"onToggle",
						"onSearch",
						"onDismiss"
					])) : (0, vendor.Ct)("", true),
					(0, vendor.Dt)(vendor.ut, {
						name: "card-action-sheet",
						onAfterLeave: (0, vendor.tn)(restoreCardActionFocus)
					}, {
						default: (0, vendor.Gt)(() => [(0, vendor.tn)(cardActionSheet) ? ((0, vendor.It)(), (0, vendor.St)(GalleryActionSheet_default, {
							key: 0,
							ref: __props.library.cardActionDialog,
							title: (0, vendor.tn)(cardActionSheet).gallery.title,
							busy: (0, vendor.tn)(bookmarksBusy),
							"removal-section": (0, vendor.tn)(cardRemovalSection),
							onClose: (0, vendor.tn)(closeCardActionSheet),
							onSubmit: (0, vendor.tn)(submitCardAction)
						}, null, 8, [
							"title",
							"busy",
							"removal-section",
							"onClose",
							"onSubmit"
						])) : (0, vendor.Ct)("", true)]),
						_: 1
					}, 8, ["onAfterLeave"]),
					(0, vendor.tn)(removalDialog) ? ((0, vendor.It)(), (0, vendor.St)(ConfirmationDialog_default, (0, vendor.jt)({ key: 1 }, (0, vendor.tn)(removalDialog), {
						busy: (0, vendor.tn)(savingLibrary),
						error: (0, vendor.tn)(removalError),
						onConfirm: (0, vendor.tn)(confirmRemoval),
						onCancel: (0, vendor.tn)(closeRemoval)
					}), null, 16, [
						"busy",
						"error",
						"onConfirm",
						"onCancel"
					])) : (0, vendor.Ct)("", true),
					(0, vendor.xt)("span", {
						ref: __props.gallerySearch.tagFlightElement,
						class: "icon-flight",
						"aria-hidden": "true"
					}, [(0, vendor.Dt)((0, vendor.tn)(vendor.l), { size: 17 })], 512),
					(0, vendor.xt)("span", {
						ref: __props.library.bookmarkFlightElement,
						class: "icon-flight",
						"aria-hidden": "true"
					}, [(0, vendor.Dt)((0, vendor.tn)(vendor.H), { size: 17 })], 512),
					(0, vendor.Dt)(vendor.ut, { name: "bookmark-notice" }, {
						default: (0, vendor.Gt)(() => [(0, vendor.tn)(libraryNotice) ? ((0, vendor.It)(), (0, vendor.wt)("div", {
							key: 0,
							class: "bookmark-notice",
							onFocusin: _cache[1] || (_cache[1] = (...args) => (0, vendor.tn)(stopLibraryNotice) && (0, vendor.tn)(stopLibraryNotice)(...args)),
							onFocusout: _cache[2] || (_cache[2] = (...args) => (0, vendor.tn)(startLibraryNotice) && (0, vendor.tn)(startLibraryNotice)(...args))
						}, [(0, vendor.xt)("p", _hoisted_1$34, [!(0, vendor.tn)(libraryNotice).failed ? ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.B), {
							key: 0,
							size: 18,
							"aria-hidden": "true"
						})) : (0, vendor.Ct)("", true), (0, vendor.Et)(" " + (0, vendor.in)((0, vendor.tn)(libraryNotice).text), 1)]), (0, vendor.tn)(libraryNotice).saved ? ((0, vendor.It)(), (0, vendor.wt)("a", {
							key: 0,
							ref: __props.library.bookmarkNoticeDestination,
							href: (0, vendor.tn)(libraryUrl)(__props.home, "later"),
							onClick: _cache[0] || (_cache[0] = ($event) => emit("navigate", $event, (0, vendor.tn)(libraryUrl)(__props.home, "later")))
						}, " 去看看 ", 8, _hoisted_2$23)) : (0, vendor.Ct)("", true)], 32)) : (0, vendor.Ct)("", true)]),
						_: 1
					})
				], 64);
			};
		}
	});
	function isPrimaryClick(event) {
		return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
	}
	var themeStorageKey = "better-eh-theme";
	var usePreferencesStore = (0, vendor.st)("preferences", () => {
		const prefersDark = (0, vendor.et)();
		const theme = (0, vendor.Q)(themeStorageKey, prefersDark.value ? "dark" : "light");
		const layout = (0, vendor.Q)("better-eh-layout", "grid");
		const desktopReaderFit = (0, vendor.Q)("better-eh-reader-fit", "screen");
		const narrowReaderFit = (0, vendor.Q)("better-eh-reader-fit-narrow", "width");
		const desktopNavigation = (0, vendor.$)("(min-width: 960px)");
		const readerFit = (0, vendor.bt)(() => desktopNavigation.value ? desktopReaderFit.value : narrowReaderFit.value);
		function toggleTheme() {
			theme.value = theme.value === "dark" ? "light" : "dark";
		}
		function toggleReaderFit() {
			const preference = desktopNavigation.value ? desktopReaderFit : narrowReaderFit;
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
	var _hoisted_1$33 = [
		"aria-label",
		"aria-pressed",
		"aria-haspopup",
		"aria-disabled",
		"disabled"
	];
	var _hoisted_2$22 = {
		class: "card-hover-action-label",
		"aria-hidden": "true"
	};
	var GalleryCardAction_default = /* @__PURE__ */ (0, vendor.Ot)({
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
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("button", {
					class: (0, vendor.nn)(["card-hover-action", { "action-button-danger-subtle": __props.destructive }]),
					type: "button",
					"aria-label": __props.label + "：" + __props.title,
					"aria-pressed": __props.pressed,
					"aria-haspopup": __props.destructive ? "dialog" : void 0,
					"aria-disabled": __props.pressed !== void 0 ? __props.busy : void 0,
					disabled: __props.pressed === void 0 && __props.busy
				}, [__props.destructive ? ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.s), {
					key: 0,
					size: 18,
					"aria-hidden": "true"
				})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.H), {
					key: 1,
					size: 18,
					"aria-hidden": "true"
				})), (0, vendor.xt)("span", _hoisted_2$22, [(0, vendor.zt)(_ctx.$slots, "default", {}, () => [(0, vendor.Et)((0, vendor.in)(__props.label), 1)])])], 10, _hoisted_1$33);
			};
		}
	});
	var _hoisted_1$32 = [
		"aria-label",
		"title",
		"aria-pressed",
		"aria-haspopup",
		"disabled"
	];
	var BookmarkButton_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "BookmarkButton",
		props: {
			saved: { type: Boolean },
			busy: { type: Boolean },
			compact: { type: Boolean },
			catalogTitle: {}
		},
		emits: ["toggle"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			return (_ctx, _cache) => {
				return __props.catalogTitle !== void 0 ? ((0, vendor.It)(), (0, vendor.St)(GalleryCardAction_default, {
					key: 0,
					title: __props.catalogTitle,
					label: __props.saved ? "从稍后阅读移除" : "稍后阅读",
					pressed: __props.saved,
					destructive: __props.saved,
					busy: __props.busy,
					onClick: _cache[0] || (_cache[0] = ($event) => emit("toggle", $event))
				}, {
					default: (0, vendor.Gt)(() => [(0, vendor.Et)((0, vendor.in)(__props.saved ? "从稍后阅读移除" : "添加到稍后阅读"), 1)]),
					_: 1
				}, 8, [
					"title",
					"label",
					"pressed",
					"destructive",
					"busy"
				])) : __props.compact ? ((0, vendor.It)(), (0, vendor.wt)("button", {
					key: 1,
					type: "button",
					class: (0, vendor.nn)(["icon-button", { "action-button-danger-subtle": __props.saved }]),
					"aria-label": __props.saved ? "从稍后阅读移除" : "稍后阅读",
					title: __props.saved ? "从稍后阅读移除" : "稍后阅读",
					"aria-pressed": __props.saved,
					"aria-haspopup": __props.saved ? "dialog" : void 0,
					disabled: __props.busy,
					onClick: _cache[1] || (_cache[1] = ($event) => emit("toggle", $event))
				}, [(0, vendor.Dt)((0, vendor.tn)(vendor.H), {
					size: 18,
					"aria-hidden": "true"
				})], 10, _hoisted_1$32)) : ((0, vendor.It)(), (0, vendor.St)(ActionButton_default, {
					key: 2,
					variant: __props.saved ? "danger-subtle" : "secondary",
					"aria-pressed": __props.saved,
					"aria-haspopup": __props.saved ? "dialog" : void 0,
					disabled: __props.busy,
					onClick: _cache[2] || (_cache[2] = ($event) => emit("toggle", $event))
				}, {
					default: (0, vendor.Gt)(() => [(0, vendor.Dt)((0, vendor.tn)(vendor.H), {
						size: 17,
						"aria-hidden": "true"
					}), (0, vendor.Et)(" " + (0, vendor.in)(__props.saved ? "从稍后阅读移除" : "稍后阅读"), 1)]),
					_: 1
				}, 8, [
					"variant",
					"aria-pressed",
					"aria-haspopup",
					"disabled"
				]));
			};
		}
	});
	var _hoisted_1$31 = {
		class: "relative align-middle text-[0]",
		"aria-live": "polite",
		"aria-busy": "true"
	};
	var LoadingSpinner_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "LoadingSpinner",
		props: { size: {} },
		setup(__props) {
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("div", _hoisted_1$31, [((0, vendor.It)(), (0, vendor.wt)("svg", {
					class: "relative inline-block max-h-full max-w-full align-middle",
					style: (0, vendor.rn)({
						width: __props.size + "px",
						height: __props.size + "px"
					}),
					viewBox: "25 25 50 50",
					"aria-hidden": "true"
				}, [..._cache[0] || (_cache[0] = [(0, vendor.xt)("circle", {
					cx: "50",
					cy: "50",
					r: "20",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "3",
					"stroke-linecap": "round",
					class: "[stroke-dasharray:28_126] motion-safe:animate-loading-spinner"
				}, null, -1)])], 4))]);
			};
		}
	});
	var _hoisted_1$30 = {
		id: "better-eh-masthead",
		class: "masthead"
	};
	var _hoisted_2$21 = ["inert"];
	var _hoisted_3$17 = { class: "header-brand" };
	var _hoisted_4$13 = ["aria-expanded"];
	var _hoisted_5$12 = ["href"];
	var _hoisted_6$12 = { class: "brand-symbol" };
	var _hoisted_7$12 = { key: 0 };
	var _hoisted_8$10 = [
		"href",
		"aria-label",
		"title"
	];
	var _hoisted_9$10 = ["aria-controls", "aria-expanded"];
	var _hoisted_10$10 = ["title"];
	var _hoisted_11$10 = ["aria-controls", "aria-expanded"];
	var _hoisted_12$9 = { class: "header-actions flex items-center gap-2" };
	var _hoisted_13$9 = { class: "header-tools flex items-center" };
	var _hoisted_14$8 = ["disabled"];
	var _hoisted_15$7 = ["aria-label"];
	var _hoisted_16$6 = ["href", "aria-disabled"];
	var _hoisted_17$6 = {
		key: 0,
		class: "shell reader-controls"
	};
	var _hoisted_18$4 = { class: "reading-actions" };
	var _hoisted_19$4 = {
		key: 1,
		class: "progress-bar",
		role: "progressbar",
		"aria-label": "正在加载页面"
	};
	var AppHeader_default = /* @__PURE__ */ (0, vendor.Ot)({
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
			const emit = __emit;
			const preferences = usePreferencesStore();
			const { theme, readerFit } = (0, vendor.lt)(preferences);
			const searchToggle = (0, vendor.Ut)("searchToggle");
			const brand = (0, vendor.Ut)("brand");
			const readerActionsTarget = (0, vendor.Ut)("readerActionsTarget");
			const readerToolsTarget = (0, vendor.Ut)("readerToolsTarget");
			__expose({
				searchIcon: () => searchToggle.value?.querySelector("svg") ?? void 0,
				focusSearchToggle: () => searchToggle.value?.focus({ preventScroll: true }),
				focusNavigation: () => (searchToggle.value ?? brand.value)?.focus({ preventScroll: true })
			});
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("header", _hoisted_1$30, [
					(0, vendor.xt)("div", {
						class: (0, vendor.nn)(["shell header-inner", {
							"header-with-back": __props.back,
							"header-compact-search": __props.compactSearch,
							"reader-header": __props.wideReader,
							invisible: !__props.compactSearch && __props.searchOpen
						}]),
						inert: !__props.compactSearch && __props.searchOpen
					}, [
						(0, vendor.xt)("div", _hoisted_3$17, [
							__props.hasNavigation ? ((0, vendor.It)(), (0, vendor.wt)("button", {
								key: 0,
								class: "icon-button site-nav-toggle",
								type: "button",
								"aria-label": "打开站点导航",
								"aria-haspopup": "dialog",
								"aria-controls": "better-eh-site-menu",
								"aria-expanded": __props.menuOpen,
								onClick: _cache[0] || (_cache[0] = ($event) => emit("openSiteMenu"))
							}, [(0, vendor.Dt)((0, vendor.tn)(vendor.x), {
								size: 21,
								"aria-hidden": "true"
							})], 8, _hoisted_4$13)) : (0, vendor.Ct)("", true),
							(0, vendor.xt)("a", {
								ref_key: "brand",
								ref: brand,
								class: "brand",
								href: __props.home,
								"aria-label": "Better EH 首页",
								onClick: _cache[1] || (_cache[1] = ($event) => emit("navigate", $event, __props.home))
							}, [(0, vendor.xt)("span", _hoisted_6$12, [(0, vendor.Dt)((0, vendor.tn)(vendor.w), { size: 19 })]), !__props.isReader ? ((0, vendor.It)(), (0, vendor.wt)("strong", _hoisted_7$12, "Better EH")) : (0, vendor.Ct)("", true)], 8, _hoisted_5$12),
							__props.back ? ((0, vendor.It)(), (0, vendor.wt)("a", {
								key: 1,
								class: "icon-button header-back",
								href: __props.back.href,
								"aria-label": __props.back.label,
								title: __props.back.label,
								onClick: _cache[2] || (_cache[2] = ($event) => emit("goBack", $event))
							}, [(0, vendor.Dt)((0, vendor.tn)(vendor.K), {
								size: 21,
								"aria-hidden": "true"
							})], 8, _hoisted_8$10)) : (0, vendor.Ct)("", true),
							__props.compactSearch && (__props.isReader || __props.back) ? ((0, vendor.It)(), (0, vendor.wt)("button", {
								key: 2,
								ref_key: "searchToggle",
								ref: searchToggle,
								class: "icon-button",
								type: "button",
								"aria-label": "搜索画廊或标签",
								title: "搜索画廊或标签",
								"aria-haspopup": "dialog",
								"aria-controls": __props.searchOpen ? "better-eh-gallery-search" : void 0,
								"aria-expanded": __props.searchOpen,
								onClick: _cache[3] || (_cache[3] = ($event) => emit("openSearch"))
							}, [(0, vendor.Dt)((0, vendor.tn)(vendor.p), {
								size: 20,
								"aria-hidden": "true"
							})], 8, _hoisted_9$10)) : (0, vendor.Ct)("", true),
							__props.isReader ? ((0, vendor.It)(), (0, vendor.wt)("p", {
								key: 3,
								class: "reader-header-title",
								title: __props.readerTitle
							}, (0, vendor.in)(__props.readerTitle), 9, _hoisted_10$10)) : (0, vendor.Ct)("", true)
						]),
						!__props.compactSearch || !__props.isReader && !__props.back ? ((0, vendor.It)(), (0, vendor.wt)("button", {
							key: 0,
							ref_key: "searchToggle",
							ref: searchToggle,
							class: "search-form flex min-h-11 w-full items-center gap-2.5 rounded-xl text-left",
							type: "button",
							"aria-label": "搜索画廊或标签",
							"aria-haspopup": "dialog",
							"aria-controls": __props.searchOpen ? "better-eh-gallery-search" : void 0,
							"aria-expanded": __props.searchOpen,
							onClick: _cache[4] || (_cache[4] = ($event) => emit("openSearch"))
						}, [(0, vendor.Dt)((0, vendor.tn)(vendor.p), {
							size: 18,
							class: "shrink-0 text-muted",
							"aria-hidden": "true"
						}), (0, vendor.xt)("span", { class: (0, vendor.nn)(["truncate", { "text-muted": !__props.search }]) }, (0, vendor.in)(__props.search || "搜索画廊或标签"), 3)], 8, _hoisted_11$10)) : (0, vendor.Ct)("", true),
						(0, vendor.xt)("div", _hoisted_12$9, [__props.isReader ? (0, vendor.Kt)(((0, vendor.It)(), (0, vendor.wt)("div", {
							key: 0,
							ref_key: "readerActionsTarget",
							ref: readerActionsTarget,
							class: "reader-header-actions"
						}, null, 512)), [[vendor.ht, __props.wideReader]]) : (0, vendor.Ct)("", true), ((0, vendor.It)(), (0, vendor.St)(vendor.yt, {
							to: readerToolsTarget.value,
							disabled: !__props.isReader || !__props.smallReaderHeader || !readerToolsTarget.value
						}, [(0, vendor.xt)("div", _hoisted_13$9, [
							(0, vendor.xt)("button", {
								class: "icon-button",
								type: "button",
								"aria-label": "刷新页面",
								title: "刷新页面",
								disabled: __props.refreshBlocked,
								onClick: _cache[5] || (_cache[5] = ($event) => emit("refresh"))
							}, [__props.refreshingContent ? ((0, vendor.It)(), (0, vendor.St)(LoadingSpinner_default, {
								key: 0,
								size: 18,
								"aria-hidden": "true"
							})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.h), {
								key: 1,
								size: 18,
								"aria-hidden": "true"
							}))], 8, _hoisted_14$8),
							(0, vendor.xt)("button", {
								class: "icon-button theme-button",
								type: "button",
								"aria-label": (0, vendor.tn)(theme) === "dark" ? "切换白色主题" : "切换黑色主题",
								onClick: _cache[6] || (_cache[6] = (...args) => (0, vendor.tn)(preferences).toggleTheme && (0, vendor.tn)(preferences).toggleTheme(...args))
							}, [(0, vendor.tn)(theme) !== "dark" ? ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.v), {
								key: 0,
								size: 19
							})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.u), {
								key: 1,
								size: 19
							}))], 8, _hoisted_15$7),
							__props.nativeHref ? ((0, vendor.It)(), (0, vendor.wt)("a", {
								key: 0,
								class: "icon-button native-button",
								href: __props.nativeHref,
								"aria-disabled": __props.openingNative || void 0,
								"aria-label": "打开原站",
								title: "打开原站"
							}, [__props.openingNative ? ((0, vendor.It)(), (0, vendor.St)(LoadingSpinner_default, {
								key: 0,
								size: 18,
								"aria-hidden": "true"
							})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.M), {
								key: 1,
								size: 18,
								"aria-hidden": "true"
							}))], 8, _hoisted_16$6)) : (0, vendor.Ct)("", true)
						])], 8, ["to", "disabled"]))])
					], 10, _hoisted_2$21),
					(0, vendor.zt)(_ctx.$slots, "default"),
					__props.isReader ? (0, vendor.Kt)(((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_17$6, [(0, vendor.Kt)((0, vendor.xt)("div", {
						ref_key: "readerToolsTarget",
						ref: readerToolsTarget,
						class: "reader-controls-tools"
					}, null, 512), [[vendor.ht, __props.smallReaderHeader]]), ((0, vendor.It)(), (0, vendor.St)(vendor.yt, {
						to: readerActionsTarget.value,
						disabled: !__props.wideReader || !readerActionsTarget.value
					}, [(0, vendor.xt)("div", _hoisted_18$4, [__props.canBookmark ? ((0, vendor.It)(), (0, vendor.St)(BookmarkButton_default, {
						key: 0,
						compact: "",
						saved: __props.savedForLater,
						busy: __props.bookmarksBusy,
						onToggle: _cache[7] || (_cache[7] = ($event) => emit("toggleBookmark", $event))
					}, null, 8, ["saved", "busy"])) : (0, vendor.Ct)("", true), (0, vendor.xt)("button", {
						class: "pill library-action",
						type: "button",
						onClick: _cache[8] || (_cache[8] = (...args) => (0, vendor.tn)(preferences).toggleReaderFit && (0, vendor.tn)(preferences).toggleReaderFit(...args))
					}, (0, vendor.in)((0, vendor.tn)(readerFit) === "screen" ? "适应宽度" : "适应屏幕"), 1)])], 8, ["to", "disabled"]))], 512)), [[vendor.ht, !__props.wideReader]]) : (0, vendor.Ct)("", true),
					__props.busy ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_19$4)) : (0, vendor.Ct)("", true)
				]);
			};
		}
	});
	var useSearchHistoryStore = (0, vendor.st)("search-history", () => {
		const recent = (0, vendor.Qt)([]);
		const error = (0, vendor.Qt)("");
		const clearing = (0, vendor.Qt)(false);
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
				return true;
			} catch {
				error.value = failure;
				return false;
			}
		}
		async function refresh() {
			const source = repository;
			if (source) await update(() => source.read(), "无法读取搜索历史。");
		}
		function remember(query) {
			const term = query.trim();
			if (!term) return;
			const source = repository;
			if (source) {
				const time = Date.now();
				update(() => source.remember(term, time), "无法保存搜索历史。");
			}
		}
		async function clear() {
			const source = repository;
			if (!source || clearing.value) return false;
			clearing.value = true;
			try {
				return await update(() => source.clear(), "无法清空搜索历史，请重试。");
			} finally {
				clearing.value = false;
			}
		}
		(0, vendor.Jt)(() => unsubscribe?.());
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
	var _hoisted_1$29 = [
		"title",
		"aria-label",
		"data-source-device"
	];
	var DeviceSourceIcon_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "DeviceSourceIcon",
		props: { device: {} },
		setup(__props) {
			const props = __props;
			const label = (0, vendor.bt)(() => props.device === "desktop" ? "来自电脑端" : "来自手机端");
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("span", {
					title: label.value,
					"aria-label": label.value,
					"data-source-device": __props.device,
					role: "img"
				}, [((0, vendor.It)(), (0, vendor.St)((0, vendor.Bt)(__props.device === "desktop" ? (0, vendor.tn)(vendor.y) : (0, vendor.tn)(vendor.d)), {
					size: 16,
					"aria-hidden": "true"
				}))], 8, _hoisted_1$29);
			};
		}
	});
	var _hoisted_1$28 = { class: "search-editor-row flex items-center gap-2" };
	var _hoisted_2$20 = { class: "search-box flex flex-1 items-center" };
	var _hoisted_3$16 = [
		"placeholder",
		"aria-expanded",
		"aria-controls",
		"aria-activedescendant"
	];
	var _hoisted_4$12 = ["disabled"];
	var _hoisted_5$11 = {
		key: 0,
		class: "tag-suggestions"
	};
	var _hoisted_6$11 = { class: "flex items-center justify-between gap-2 px-2.5 text-xs text-muted" };
	var _hoisted_7$11 = ["id"];
	var _hoisted_8$9 = [
		"id",
		"aria-selected",
		"onClick"
	];
	var _hoisted_9$9 = { class: "flex items-center gap-2.5" };
	var _hoisted_10$9 = ["id"];
	var _hoisted_11$9 = [
		"id",
		"aria-selected",
		"onClick"
	];
	var _hoisted_12$8 = {
		key: 2,
		class: "tag-suggestions tag-suggestion-status"
	};
	var _hoisted_13$8 = { role: "status" };
	var _hoisted_14$7 = {
		key: 3,
		class: "px-2.5 pt-5 text-muted"
	};
	var _hoisted_15$6 = {
		key: 4,
		class: "px-2.5 pt-2 text-muted",
		role: "status"
	};
	var TagSearchBox_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "TagSearchBox",
		props: /*@__PURE__*/ (0, vendor.At)({
			completeTags: { type: Function },
			placeholder: {}
		}, {
			"modelValue": { required: true },
			"modelModifiers": {}
		}),
		emits: /*@__PURE__*/ (0, vendor.At)([
			"add",
			"load",
			"search",
			"selectHistory"
		], ["update:modelValue"]),
		setup(__props, { expose: __expose, emit: __emit }) {
			const { directory, loading, failed } = (0, vendor.lt)(useTagDirectoryStore());
			const searchHistory = useSearchHistoryStore();
			const { recent, error: historyError, clearing } = (0, vendor.lt)(searchHistory);
			const props = __props;
			const emit = __emit;
			const query = (0, vendor.Ht)(__props, "modelValue");
			const control = (0, vendor.Ut)("control");
			const list = (0, vendor.Ut)("list");
			const listId = (0, vendor.Vt)();
			const focused = (0, vendor.Qt)(false);
			const composing = (0, vendor.Qt)(false);
			const dismissed = (0, vendor.Qt)(false);
			const confirmClearHistory = (0, vendor.Qt)(false);
			const caret = (0, vendor.Qt)(0);
			const activeIndex = (0, vendor.Qt)(-1);
			const remoteOptions = (0, vendor.Qt)([]);
			const remotePending = (0, vendor.Qt)(false);
			__expose({ focus: () => control.value?.focus({ preventScroll: true }) });
			const canSuggest = (0, vendor.bt)(() => focused.value && !composing.value && !dismissed.value);
			const historyOptions = (0, vendor.bt)(() => !query.value.trim() && !composing.value ? recent.value : []);
			const localOptions = (0, vendor.bt)(() => canSuggest.value && !historyOptions.value.length ? directory.value?.complete(query.value, caret.value) ?? [] : []);
			const suggestions = (0, vendor.bt)(() => {
				if (!canSuggest.value || historyOptions.value.length) return [];
				if (localOptions.value.length || !props.completeTags) return localOptions.value;
				return remoteOptions.value.map((option) => ({
					...option,
					label: directory.value?.translate(option.key) ?? option.label
				}));
			});
			const canRequest = (0, vendor.bt)(() => canSuggest.value && Boolean(directory.value) && !historyOptions.value.length && !localOptions.value.length);
			(0, vendor.Wt)([
				query,
				caret,
				canRequest
			], ([text, position, enabled], _, onCleanup) => {
				remoteOptions.value = [];
				const complete = props.completeTags;
				if (!complete || !enabled || !text.trim()) return;
				const request = new AbortController();
				let timeout;
				const timer = setTimeout(async () => {
					remotePending.value = true;
					timeout = setTimeout(() => {
						request.abort();
						remotePending.value = false;
					}, 8e3);
					try {
						const options = await complete(text, position, request.signal);
						if (!request.signal.aborted) remoteOptions.value = options;
					} catch {} finally {
						clearTimeout(timeout);
						if (!request.signal.aborted) remotePending.value = false;
					}
				}, 200);
				onCleanup(() => {
					clearTimeout(timer);
					clearTimeout(timeout);
					remotePending.value = false;
					request.abort();
				});
			});
			const optionCount = (0, vendor.bt)(() => historyOptions.value.length || suggestions.value.length);
			const activeId = (0, vendor.bt)(() => activeIndex.value >= 0 && activeIndex.value < optionCount.value ? listId + "-" + activeIndex.value : void 0);
			(0, vendor.Wt)([historyOptions, suggestions], () => {
				activeIndex.value = -1;
			});
			function readCaret() {
				caret.value = control.value?.selectionStart ?? query.value.length;
			}
			function onFocus() {
				focused.value = true;
				dismissed.value = false;
				readCaret();
				emit("load");
			}
			function retryTags() {
				control.value?.focus({ preventScroll: true });
				emit("load");
			}
			function onBlur(event) {
				if (event.currentTarget instanceof Element && event.relatedTarget instanceof Node) {
					if (event.currentTarget.contains(event.relatedTarget)) return;
				}
				focused.value = false;
			}
			function reopenOptions() {
				dismissed.value = false;
				readCaret();
			}
			function clearSearch() {
				query.value = "";
				control.value?.focus({ preventScroll: true });
				reopenOptions();
			}
			async function closeClearHistory() {
				confirmClearHistory.value = false;
				await (0, vendor.Mt)();
				control.value?.focus({ preventScroll: true });
			}
			async function clearHistory() {
				if (await searchHistory.clear()) await closeClearHistory();
			}
			function onKeydown(event) {
				if (composing.value || event.isComposing) return;
				const count = optionCount.value;
				const canDismiss = remotePending.value || suggestions.value.length;
				if (event.key === "Escape" && canDismiss) {
					event.preventDefault();
					dismissed.value = true;
				} else if (count && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
					event.preventDefault();
					const step = event.key === "ArrowDown" ? 1 : -1;
					const current = activeIndex.value;
					activeIndex.value = current < 0 && step < 0 ? count - 1 : (current + step + count) % count;
					list.value?.children[activeIndex.value]?.scrollIntoView({ block: "nearest" });
				} else if (event.key === "Enter") {
					const term = historyOptions.value[activeIndex.value]?.term;
					if (term) {
						event.preventDefault();
						emit("selectHistory", term);
						return;
					}
					const option = suggestions.value[activeIndex.value];
					if (option) {
						event.preventDefault();
						emit("add", option.query);
					} else if (!query.value.trim()) {
						event.preventDefault();
						emit("search");
					}
				}
			}
			function submit() {
				if (!composing.value && query.value.trim()) emit("add", query.value);
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("form", {
					class: "search-form relative min-w-0",
					role: "search",
					onFocusout: onBlur,
					onSubmit: (0, vendor._t)(submit, ["prevent"])
				}, [
					(0, vendor.xt)("div", _hoisted_1$28, [(0, vendor.xt)("div", _hoisted_2$20, [
						(0, vendor.Kt)((0, vendor.xt)("input", {
							ref_key: "control",
							ref: control,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => query.value = $event),
							type: "search",
							role: "combobox",
							placeholder: __props.placeholder,
							"aria-label": "搜索画廊或标签",
							"aria-autocomplete": "list",
							"aria-expanded": optionCount.value > 0,
							"aria-controls": optionCount.value ? (0, vendor.tn)(listId) : void 0,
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
							onCompositionstart: _cache[1] || (_cache[1] = ($event) => composing.value = true),
							onCompositionend: _cache[2] || (_cache[2] = ($event) => composing.value = false)
						}, null, 40, _hoisted_3$16), [[vendor.mt, query.value]]),
						query.value ? ((0, vendor.It)(), (0, vendor.wt)("button", {
							key: 0,
							type: "button",
							class: "icon-button search-clear",
							"aria-label": "清除搜索内容",
							title: "清除搜索内容",
							onClick: clearSearch
						}, [(0, vendor.Dt)((0, vendor.tn)(vendor.a), {
							size: 16,
							"aria-hidden": "true"
						})])) : (0, vendor.Ct)("", true),
						(0, vendor.xt)("button", {
							type: "submit",
							class: "icon-button",
							"aria-label": "添加条件",
							title: "添加条件",
							disabled: !query.value.trim(),
							onMousedown: _cache[3] || (_cache[3] = (0, vendor._t)(() => {}, ["prevent"]))
						}, [(0, vendor.Dt)((0, vendor.tn)(vendor.g), {
							size: 20,
							"aria-hidden": "true"
						})], 40, _hoisted_4$12)
					]), (0, vendor.zt)(_ctx.$slots, "actions")]),
					(0, vendor.zt)(_ctx.$slots, "default"),
					historyOptions.value.length ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_5$11, [(0, vendor.xt)("div", _hoisted_6$11, [_cache[9] || (_cache[9] = (0, vendor.xt)("span", null, "最近搜索", -1)), (0, vendor.xt)("button", {
						type: "button",
						class: "min-h-11 rounded-md px-2 hover:bg-panel",
						"aria-haspopup": "dialog",
						onMousedown: _cache[4] || (_cache[4] = (0, vendor._t)(() => {}, ["prevent"])),
						onClick: _cache[5] || (_cache[5] = ($event) => confirmClearHistory.value = true)
					}, " 清空历史 ", 32)]), (0, vendor.xt)("ul", {
						id: (0, vendor.tn)(listId),
						ref_key: "list",
						ref: list,
						class: "m-0 list-none p-0",
						role: "listbox",
						"aria-label": "最近搜索"
					}, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(historyOptions.value, ({ term, sourceDevice }, index) => {
						return (0, vendor.It)(), (0, vendor.wt)("li", {
							id: (0, vendor.tn)(listId) + "-" + index,
							key: term,
							role: "option",
							"aria-selected": index === activeIndex.value,
							onMousedown: _cache[6] || (_cache[6] = (0, vendor._t)(() => {}, ["prevent"])),
							onClick: ($event) => emit("selectHistory", term)
						}, [(0, vendor.xt)("span", _hoisted_9$9, [sourceDevice ? ((0, vendor.It)(), (0, vendor.St)(DeviceSourceIcon_default, {
							key: 0,
							class: "shrink-0 text-muted",
							device: sourceDevice
						}, null, 8, ["device"])) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.m), {
							key: 1,
							size: 16,
							class: "shrink-0 text-muted",
							"aria-hidden": "true"
						})), (0, vendor.xt)("span", null, (0, vendor.in)(term), 1)])], 40, _hoisted_8$9);
					}), 128))], 8, _hoisted_7$11)])) : suggestions.value.length ? ((0, vendor.It)(), (0, vendor.wt)("ul", {
						key: 1,
						id: (0, vendor.tn)(listId),
						ref_key: "list",
						ref: list,
						class: "tag-suggestions",
						role: "listbox",
						"aria-label": "标签联想"
					}, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(suggestions.value, (option, index) => {
						return (0, vendor.It)(), (0, vendor.wt)("li", {
							id: (0, vendor.tn)(listId) + "-" + index,
							key: option.key,
							role: "option",
							"aria-selected": index === activeIndex.value,
							onMousedown: _cache[7] || (_cache[7] = (0, vendor._t)(() => {}, ["prevent"])),
							onClick: ($event) => emit("add", option.query)
						}, [(0, vendor.xt)("span", null, (0, vendor.in)(option.label), 1), (0, vendor.xt)("small", null, (0, vendor.in)(option.key), 1)], 40, _hoisted_11$9);
					}), 128))], 8, _hoisted_10$9)) : canSuggest.value && query.value.trim() && ((0, vendor.tn)(loading) || (0, vendor.tn)(failed)) ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_12$8, [(0, vendor.xt)("p", _hoisted_13$8, (0, vendor.in)((0, vendor.tn)(loading) ? "正在加载标签词库…" : "标签词库加载失败"), 1), (0, vendor.tn)(failed) && !(0, vendor.tn)(loading) ? ((0, vendor.It)(), (0, vendor.wt)("button", {
						key: 0,
						class: "pill",
						type: "button",
						onMousedown: _cache[8] || (_cache[8] = (0, vendor._t)(() => {}, ["prevent"])),
						onClick: retryTags
					}, "重试", 32)) : (0, vendor.Ct)("", true)])) : !query.value.trim() && !(0, vendor.tn)(recent).length && !(0, vendor.tn)(historyError) ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_14$7, "还没有搜索记录")) : (0, vendor.Ct)("", true),
					(0, vendor.tn)(historyError) && !confirmClearHistory.value ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_15$6, (0, vendor.in)((0, vendor.tn)(historyError)), 1)) : (0, vendor.Ct)("", true),
					confirmClearHistory.value ? ((0, vendor.It)(), (0, vendor.St)(ConfirmationDialog_default, {
						key: 5,
						title: "清空搜索历史？",
						message: "将删除所有最近的搜索记录。",
						"confirm-label": "清空",
						busy: (0, vendor.tn)(clearing),
						error: (0, vendor.tn)(historyError),
						onCancel: closeClearHistory,
						onConfirm: clearHistory
					}, null, 8, ["busy", "error"])) : (0, vendor.Ct)("", true)
				], 32);
			};
		}
	});
	var _hoisted_1$27 = ["aria-label", "aria-labelledby"];
	var _hoisted_2$19 = {
		key: 0,
		class: "sticky top-0 z-3 flex items-center gap-2 border-b border-line bg-surface py-1.5 pt-[max(6px,env(safe-area-inset-top))] pr-[max(16px,env(safe-area-inset-right))] pl-[max(12px,env(safe-area-inset-left))]"
	};
	var _hoisted_3$15 = {
		key: 0,
		class: "my-3"
	};
	var _hoisted_4$11 = { class: "mb-2 flex items-center justify-between gap-2 px-2.5 text-xs text-muted" };
	var _hoisted_5$10 = {
		class: "m-0 flex list-none flex-wrap gap-2 p-0",
		"aria-labelledby": "better-eh-search-conditions"
	};
	var _hoisted_6$10 = ["aria-label", "onClick"];
	var _hoisted_7$10 = { class: "min-w-0 wrap-anywhere" };
	var GallerySearchPanel_default = /* @__PURE__ */ (0, vendor.Ot)({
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
			const props = __props;
			const emit = __emit;
			const panel = (0, vendor.Ut)("panel");
			const searchBox = (0, vendor.Ut)("searchBox");
			const draft = (0, vendor.Qt)("");
			const conditions = (0, vendor.Qt)(searchTokens(props.query).map(({ text }) => text));
			const canSearch = (0, vendor.bt)(() => Boolean(conditions.value.length || draft.value.trim() || props.query));
			const confirmClear = (0, vendor.Qt)(false);
			const viewport = window.visualViewport;
			(0, vendor.X)(viewport, ["resize", "scroll"], fitViewport);
			(0, vendor.Pt)(() => {
				fitViewport();
				panel.value?.showModal();
			});
			(0, vendor.Nt)(() => panel.value?.close());
			function fitViewport() {
				const element = panel.value;
				if (props.desktop || !element || !viewport) return;
				const scale = viewport.scale;
				element.style.setProperty("--search-height", `${viewport.height * scale}px`);
				element.style.setProperty("--search-top", scale <= 1.01 ? `${viewport.offsetTop}px` : "0px");
			}
			function addConditions(query) {
				const added = searchTokens(query).map(({ text }) => text);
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
				confirmClear.value = false;
				conditions.value = [];
				await (0, vendor.Mt)();
				searchBox.value?.focus();
			}
			function search() {
				if (!canSearch.value) return;
				emit("search", [...conditions.value, draft.value.trim()].filter(Boolean).join(" "));
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("dialog", {
					id: "better-eh-gallery-search",
					ref_key: "panel",
					ref: panel,
					class: (0, vendor.nn)(__props.desktop ? "search-panel-desktop" : "search-panel-mobile"),
					"aria-label": __props.desktop ? "搜索画廊" : void 0,
					"aria-labelledby": __props.desktop ? void 0 : "better-eh-gallery-search-title",
					onCancel: _cache[7] || (_cache[7] = (0, vendor._t)(($event) => emit("close"), ["self", "prevent"])),
					onClick: _cache[8] || (_cache[8] = (0, vendor._t)(($event) => __props.desktop && emit("close"), ["self"])),
					onTouchmove: _cache[9] || (_cache[9] = (0, vendor._t)(() => {}, ["self", "prevent"])),
					onWheel: _cache[10] || (_cache[10] = (0, vendor._t)(() => {}, ["self", "prevent"]))
				}, [(0, vendor.xt)("div", { class: (0, vendor.nn)({ "search-panel-mobile-content": !__props.desktop }) }, [!__props.desktop ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_2$19, [
					(0, vendor.xt)("button", {
						class: "icon-button",
						type: "button",
						"aria-label": "返回",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
					}, [(0, vendor.Dt)((0, vendor.tn)(vendor.K), {
						size: 22,
						"aria-hidden": "true"
					})]),
					_cache[12] || (_cache[12] = (0, vendor.xt)("h2", {
						id: "better-eh-gallery-search-title",
						class: "grow text-[17px] font-[650]"
					}, "搜索画廊", -1)),
					(0, vendor.Dt)(ActionButton_default, {
						class: "min-h-11 px-4",
						variant: "primary",
						disabled: !canSearch.value,
						onClick: search
					}, {
						default: (0, vendor.Gt)(() => [..._cache[11] || (_cache[11] = [(0, vendor.Et)("搜索", -1)])]),
						_: 1
					}, 8, ["disabled"])
				])) : (0, vendor.Ct)("", true), (0, vendor.Dt)(TagSearchBox_default, {
					ref_key: "searchBox",
					ref: searchBox,
					modelValue: draft.value,
					"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => draft.value = $event),
					class: (0, vendor.nn)(__props.desktop ? "shell pb-4" : "pt-3 pr-[max(16px,env(safe-area-inset-right))] pb-[max(16px,env(safe-area-inset-bottom))] pl-[max(16px,env(safe-area-inset-left))]"),
					"complete-tags": __props.completeTags,
					placeholder: conditions.value.length ? "添加更多条件" : "输入关键词或标签",
					onLoad: _cache[5] || (_cache[5] = ($event) => emit("loadTags")),
					onAdd: addConditions,
					onSearch: search,
					onSelectHistory: restoreHistory
				}, (0, vendor.Tt)({
					default: (0, vendor.Gt)(() => [conditions.value.length ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_3$15, [(0, vendor.xt)("div", _hoisted_4$11, [_cache[14] || (_cache[14] = (0, vendor.xt)("h3", {
						id: "better-eh-search-conditions",
						class: "font-medium"
					}, "搜索条件", -1)), (0, vendor.xt)("button", {
						class: "min-h-11 rounded-md px-2 hover:bg-panel",
						type: "button",
						"aria-label": "清空全部搜索条件",
						"aria-haspopup": "dialog",
						onMousedown: _cache[2] || (_cache[2] = (0, vendor._t)(() => {}, ["prevent"])),
						onClick: _cache[3] || (_cache[3] = ($event) => confirmClear.value = true)
					}, " 清空全部 ", 32)]), (0, vendor.xt)("ul", _hoisted_5$10, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(conditions.value, (term, index) => {
						return (0, vendor.It)(), (0, vendor.wt)("li", {
							key: index,
							class: "max-w-full min-w-0"
						}, [(0, vendor.xt)("button", {
							class: "search-condition flex min-h-11 max-w-full touch-manipulation items-center gap-2 rounded-xl text-left text-[13px] font-[550]",
							type: "button",
							"aria-label": "移除 " + term,
							onClick: ($event) => removeCondition(index)
						}, [(0, vendor.xt)("span", _hoisted_7$10, (0, vendor.in)(term), 1), (0, vendor.Dt)((0, vendor.tn)(vendor.a), {
							size: 16,
							class: "shrink-0 text-muted",
							"aria-hidden": "true"
						})], 8, _hoisted_6$10)]);
					}), 128))])])) : (0, vendor.Ct)("", true)]),
					_: 2
				}, [__props.desktop ? {
					name: "actions",
					fn: (0, vendor.Gt)(() => [(0, vendor.Dt)(ActionButton_default, {
						variant: "primary",
						disabled: !canSearch.value,
						onClick: search
					}, {
						default: (0, vendor.Gt)(() => [..._cache[13] || (_cache[13] = [(0, vendor.Et)(" 搜索 ", -1)])]),
						_: 1
					}, 8, ["disabled"]), (0, vendor.xt)("button", {
						class: "icon-button",
						type: "button",
						"aria-label": "关闭搜索",
						title: "关闭搜索",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("close"))
					}, [(0, vendor.Dt)((0, vendor.tn)(vendor.a), {
						size: 20,
						"aria-hidden": "true"
					})])]),
					key: "0"
				} : void 0]), 1032, [
					"modelValue",
					"class",
					"complete-tags",
					"placeholder"
				])], 2), confirmClear.value ? ((0, vendor.It)(), (0, vendor.St)(ConfirmationDialog_default, {
					key: 0,
					title: "清空全部搜索条件？",
					message: "将移除所有已添加的标签。",
					"confirm-label": "清空",
					busy: false,
					error: "",
					onCancel: _cache[6] || (_cache[6] = ($event) => confirmClear.value = false),
					onConfirm: clearConditions
				})) : (0, vendor.Ct)("", true)], 42, _hoisted_1$27);
			};
		}
	});
	var _hoisted_1$26 = {
		class: "site-nav grid gap-1",
		"aria-label": "站点导航"
	};
	var _hoisted_2$18 = [
		"data-section",
		"href",
		"aria-current",
		"onClick"
	];
	var SiteNavLinks_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "SiteNavLinks",
		props: {
			items: {},
			currentUrl: {}
		},
		emits: ["select"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			const icons = {
				home: vendor.E,
				watched: vendor.j,
				popular: vendor.k,
				torrents: vendor.P,
				favorites: vendor.D,
				settings: vendor.f,
				uploads: vendor.o,
				tags: vendor.c,
				history: vendor.m,
				later: vendor.H,
				"sync-settings": vendor.I
			};
			function isCurrent(href, currentUrl) {
				const target = new URL(href);
				return target.origin === currentUrl.origin && target.pathname.replace(/\/$/, "") === currentUrl.pathname.replace(/\/$/, "") && Array.from(target.searchParams).every(([key, value]) => (currentUrl.searchParams.get(key) ?? "") === value) && (target.hash.startsWith("#better-eh-") || currentUrl.hash.startsWith("#better-eh-") ? target.hash === currentUrl.hash : true);
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("nav", _hoisted_1$26, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(__props.items, (item) => {
					return (0, vendor.It)(), (0, vendor.wt)("a", {
						key: item.id,
						class: "site-nav-link",
						"data-section": item.id,
						href: item.href,
						"aria-current": isCurrent(item.href, __props.currentUrl) ? "page" : void 0,
						onClick: ($event) => emit("select", $event, item)
					}, [
						((0, vendor.It)(), (0, vendor.St)((0, vendor.Bt)(icons[item.id] ?? (0, vendor.tn)(vendor.F)), {
							size: 18,
							"aria-hidden": "true"
						})),
						(0, vendor.xt)("span", null, (0, vendor.in)(item.label), 1),
						item.native ? ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.W), {
							key: 0,
							class: "site-nav-native opacity-[.72]",
							size: 14,
							"aria-hidden": "true"
						})) : (0, vendor.Ct)("", true)
					], 8, _hoisted_2$18);
				}), 128))]);
			};
		}
	});
	var _hoisted_1$25 = { class: "site-menu-panel" };
	var _hoisted_2$17 = { class: "site-menu-header" };
	var SiteMenu_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "SiteMenu",
		props: {
			items: {},
			currentUrl: {}
		},
		emits: ["close", "select"],
		setup(__props, { expose: __expose, emit: __emit }) {
			const emit = __emit;
			const dialog = (0, vendor.Ut)("dialog");
			__expose({ dialog });
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("dialog", {
					id: "better-eh-site-menu",
					ref_key: "dialog",
					ref: dialog,
					class: "site-menu",
					"aria-labelledby": "better-eh-site-menu-title",
					onCancel: _cache[2] || (_cache[2] = (0, vendor._t)(($event) => emit("close"), ["prevent"])),
					onClick: _cache[3] || (_cache[3] = (0, vendor._t)(($event) => emit("close"), ["self"]))
				}, [(0, vendor.xt)("div", _hoisted_1$25, [(0, vendor.xt)("div", _hoisted_2$17, [_cache[4] || (_cache[4] = (0, vendor.xt)("h2", {
					id: "better-eh-site-menu-title",
					class: "text-[16px] font-[650]"
				}, "站点导航", -1)), (0, vendor.xt)("button", {
					class: "icon-button",
					type: "button",
					"aria-label": "关闭站点导航",
					autofocus: "",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
				}, [(0, vendor.Dt)((0, vendor.tn)(vendor.a), {
					size: 20,
					"aria-hidden": "true"
				})])]), (0, vendor.Dt)(SiteNavLinks_default, {
					items: __props.items,
					"current-url": __props.currentUrl,
					onSelect: _cache[1] || (_cache[1] = (event, item) => emit("select", event, item))
				}, null, 8, ["items", "current-url"])])], 544);
			};
		}
	});
	var _hoisted_1$24 = {
		key: 0,
		class: "site-sidebar"
	};
	var AppNavigation_default = /* @__PURE__ */ (0, vendor.Ot)({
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
			const props = __props;
			const emit = __emit;
			const { search, searchOpen, openSearch, closeSearch, loadTags, submitSearch } = props.searchPanel;
			const { home, nativeHref, navigationItems, activeUrl, back, goBack, refreshPage } = props.routing;
			const header = (0, vendor.Ut)("header");
			const siteMenu = (0, vendor.Ut)("siteMenu");
			const menuOpen = (0, vendor.Qt)(false);
			const smallReaderHeader = (0, vendor.$)("(max-width: 480px)");
			const wideReader = (0, vendor.bt)(() => props.desktop && props.isReader);
			const compactSearch = (0, vendor.bt)(() => !props.desktop);
			function openSiteMenu() {
				const dialog = siteMenu.value?.dialog;
				if (!dialog || dialog.open) return;
				dialog.showModal();
				menuOpen.value = true;
			}
			function closeSiteMenu() {
				siteMenu.value?.dialog?.close();
				menuOpen.value = false;
			}
			function selectSection(event, item) {
				if (!isPrimaryClick(event)) return;
				closeSiteMenu();
				if (!item.native) emit("navigate", event, item.href);
			}
			(0, vendor.Wt)(() => props.isReader, (reading) => {
				if (reading) closeSiteMenu();
			}, { immediate: true });
			(0, vendor.Wt)(() => props.desktop, (wide) => {
				if (wide) closeSiteMenu();
			});
			__expose({
				searchIcon: () => header.value?.searchIcon(),
				focusSearchToggle: () => header.value?.focusSearchToggle(),
				focusNavigation: () => header.value?.focusNavigation()
			});
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [
					(0, vendor.Kt)((0, vendor.Dt)(AppHeader_default, {
						ref_key: "header",
						ref: header,
						search: (0, vendor.tn)(search),
						"search-open": (0, vendor.tn)(searchOpen),
						home: (0, vendor.tn)(home),
						back: (0, vendor.tn)(back),
						"has-navigation": (0, vendor.tn)(navigationItems).length > 0,
						"menu-open": menuOpen.value,
						"compact-search": compactSearch.value,
						"wide-reader": wideReader.value,
						"small-reader-header": (0, vendor.tn)(smallReaderHeader),
						"is-reader": __props.isReader,
						"reader-title": __props.readerTitle,
						busy: __props.busy,
						"refresh-blocked": __props.refreshBlocked,
						"refreshing-content": __props.refreshing,
						"native-href": (0, vendor.tn)(nativeHref),
						"opening-native": __props.openingNative,
						"can-bookmark": __props.canBookmark,
						"saved-for-later": __props.savedForLater,
						"bookmarks-busy": __props.bookmarksBusy,
						onNavigate: _cache[0] || (_cache[0] = (event, href) => emit("navigate", event, href)),
						onGoBack: (0, vendor.tn)(goBack),
						onOpenSiteMenu: openSiteMenu,
						onOpenSearch: _cache[1] || (_cache[1] = ($event) => (0, vendor.tn)(openSearch)()),
						onRefresh: (0, vendor.tn)(refreshPage),
						onToggleBookmark: _cache[2] || (_cache[2] = ($event) => emit("toggleBookmark", $event))
					}, {
						default: (0, vendor.Gt)(() => [(0, vendor.tn)(searchOpen) ? ((0, vendor.It)(), (0, vendor.St)(GallerySearchPanel_default, {
							key: 0,
							query: (0, vendor.tn)(search),
							desktop: !compactSearch.value,
							"complete-tags": __props.completeTags,
							onClose: (0, vendor.tn)(closeSearch),
							onLoadTags: (0, vendor.tn)(loadTags),
							onSearch: (0, vendor.tn)(submitSearch)
						}, null, 8, [
							"query",
							"desktop",
							"complete-tags",
							"onClose",
							"onLoadTags",
							"onSearch"
						])) : (0, vendor.Ct)("", true)]),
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
					]), [[vendor.ht, __props.visible]]),
					(0, vendor.tn)(navigationItems).length ? (0, vendor.Kt)(((0, vendor.It)(), (0, vendor.wt)("aside", _hoisted_1$24, [(0, vendor.Dt)(SiteNavLinks_default, {
						items: (0, vendor.tn)(navigationItems),
						"current-url": (0, vendor.tn)(activeUrl),
						onSelect: selectSection
					}, null, 8, ["items", "current-url"])], 512)), [[vendor.ht, __props.visible]]) : (0, vendor.Ct)("", true),
					(0, vendor.tn)(navigationItems).length ? ((0, vendor.It)(), (0, vendor.St)(SiteMenu_default, {
						key: 1,
						ref_key: "siteMenu",
						ref: siteMenu,
						items: (0, vendor.tn)(navigationItems),
						"current-url": (0, vendor.tn)(activeUrl),
						onClose: closeSiteMenu,
						onSelect: selectSection
					}, null, 8, ["items", "current-url"])) : (0, vendor.Ct)("", true)
				], 64);
			};
		}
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
		const clicked = source instanceof HTMLElement ? source.closest("[data-gallery-href]") : null;
		if (!viewport.scrollTop && !clicked) return;
		const bounds = viewport.getBoundingClientRect();
		const visibleTop = Math.max(bounds.top, viewport.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0);
		const isVisible = (card) => {
			const { top, bottom } = card.getBoundingClientRect();
			return bottom > visibleTop && top < bounds.bottom;
		};
		const card = clicked && viewport.contains(clicked) && isVisible(clicked) ? clicked : Array.from(viewport.querySelectorAll("[data-gallery-href]")).find(isVisible);
		const href = card?.dataset.galleryHref;
		const group = card?.closest("[data-gallery-group]")?.dataset.galleryGroup;
		if (card && href && group) return {
			href,
			group,
			offset: card.getBoundingClientRect().top - bounds.top
		};
	}
	function provideGalleryResizePosition() {
		const viewport = (0, vendor.kt)(galleryViewportKey)?.viewport;
		const resizePosition = (0, vendor.Qt)();
		(0, vendor.Lt)(galleryResizePositionKey, resizePosition);
		(0, vendor.X)(() => viewport?.value, "scroll", () => {
			const scroll = viewport?.value;
			const top = resizePosition.value?.scrollTop;
			if (!scroll || top === void 0 || Math.abs(scroll.scrollTop - top) <= 1) return;
			const clampedTop = Math.min(top, Math.max(0, scroll.scrollHeight - scroll.clientHeight));
			if (Math.abs(scroll.scrollTop - clampedTop) > 1) resizePosition.value = void 0;
		}, { passive: true });
	}
	var galleryImageLoaderKey = Symbol("gallery image loader");
	var urls = /* @__PURE__ */ new WeakMap();
	function retainGalleryImageUrl(image) {
		const entry = urls.get(image) ?? {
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
	function useGalleryImage(image, target, eager, galleryPage) {
		const loadImage = (0, vendor.kt)(galleryImageLoaderKey, void 0);
		const source = (0, vendor.Qt)();
		const visible = (0, vendor.Qt)(false);
		let cacheImage;
		if (loadImage) {
			const { stop, isSupported } = (0, vendor.Z)(target, ([entry]) => {
				if (entry?.isIntersecting) {
					visible.value = true;
					stop();
				}
			}, { rootMargin: "240px" });
			visible.value = !isSupported.value;
		}
		(0, vendor.Wt)([
			image,
			() => !loadImage || eager() || visible.value,
			() => galleryPage?.()
		], ([url, ready, galleryPageHref], _, onCleanup) => {
			cacheImage = void 0;
			source.value = void 0;
			if (!loadImage) {
				source.value = url;
				return;
			}
			if (!url || !ready) return;
			const request = new AbortController();
			let objectUrl;
			onCleanup(() => {
				request.abort();
				objectUrl?.release();
			});
			loadImage(url, request.signal, galleryPageHref).catch(() => void 0).then((result) => {
				if (!request.signal.aborted) {
					objectUrl = result && retainGalleryImageUrl(result.image);
					cacheImage = result?.cache;
					source.value = objectUrl?.url ?? url;
				}
			});
		}, { immediate: true });
		function loaded() {
			cacheImage?.();
			cacheImage = void 0;
		}
		function failed() {
			cacheImage = void 0;
			source.value = image();
		}
		return {
			source,
			loaded,
			failed
		};
	}
	var _hoisted_1$23 = ["src", "loading"];
	var GalleryCover_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "GalleryCover",
		props: {
			image: {},
			lazy: { type: Boolean }
		},
		setup(__props) {
			const props = __props;
			const cover = (0, vendor.Ut)("cover");
			const { source, loaded, failed } = useGalleryImage(() => props.image, cover, () => !props.lazy);
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("img", {
					ref_key: "cover",
					ref: cover,
					src: (0, vendor.tn)(source),
					alt: "",
					loading: __props.lazy ? "lazy" : "eager",
					decoding: "async",
					onLoad: _cache[0] || (_cache[0] = (...args) => (0, vendor.tn)(loaded) && (0, vendor.tn)(loaded)(...args)),
					onError: _cache[1] || (_cache[1] = (...args) => (0, vendor.tn)(failed) && (0, vendor.tn)(failed)(...args))
				}, null, 40, _hoisted_1$23);
			};
		}
	});
	function afterRenderedFrame() {
		return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
	}
	var _hoisted_1$22 = ["data-gallery-group"];
	var _hoisted_2$16 = ["data-index", "onFocusin"];
	var GalleryRows_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "GalleryRows",
		props: {
			items: {},
			group: {},
			estimateRowSize: { type: Function }
		},
		setup(__props) {
			const props = __props;
			const context = (0, vendor.kt)(galleryViewportKey);
			const providedResizePosition = (0, vendor.kt)(galleryResizePositionKey);
			if (!context || !providedResizePosition) throw new Error("GalleryRows needs the parent gallery list and app scroll container.");
			const resizePosition = providedResizePosition;
			const { viewport, restoration, returningToTop } = context;
			const list = (0, vendor.Ut)("list");
			const geometry = (0, vendor.Qt)({
				width: 0,
				columns: 1,
				gap: 0,
				offset: 0,
				headerHeight: 0
			});
			const focusedRow = (0, vendor.Qt)();
			const restoringRow = (0, vendor.Qt)();
			const resizeAnchor = (0, vendor.Qt)();
			const columns = (0, vendor.bt)(() => geometry.value.columns);
			const count = (0, vendor.bt)(() => Math.ceil(props.items.length / columns.value));
			const rowKey = (0, vendor.bt)(() => {
				const { items } = props;
				const columnCount = columns.value;
				return (index) => items[index * columnCount]?.href ?? index;
			});
			const rangeExtractor = (0, vendor.bt)(() => {
				const retained = [focusedRow.value, restoringRow.value].filter((index) => index !== void 0);
				return (range) => {
					const visible = (0, vendor.r)(range);
					for (const index of retained) if (index < range.count && !visible.includes(index)) visible.push(index);
					return visible.sort((a, b) => a - b);
				};
			});
			function updateGeometry() {
				const node = list.value;
				const scroll = viewport.value;
				if (!node || !scroll) return;
				const bounds = node.getBoundingClientRect();
				const { width } = bounds;
				if (!width) return;
				const style = getComputedStyle(node);
				const gap = Number.parseFloat(style.getPropertyValue("--gallery-gap"));
				const minWidth = Number.parseFloat(style.getPropertyValue("--gallery-min-column-width"));
				const columns = Number(style.getPropertyValue("--gallery-fixed-columns")) || Math.max(1, Math.floor((width + gap) / (minWidth + gap)));
				const offset = Math.round(bounds.top - scroll.getBoundingClientRect().top + scroll.scrollTop);
				const headerHeight = scroll.querySelector(".masthead")?.getBoundingClientRect().height ?? 0;
				const previous = geometry.value;
				const resized = width !== previous.width || columns !== previous.columns || gap !== previous.gap;
				if (resized && previous.width && !returningToTop.value) {
					const anchor = resizePosition.value?.anchor ?? anchorBeforeResize(scroll.scrollTop);
					if (anchor?.group === props.group) {
						resizePosition.value = { anchor };
						resizeAnchor.value = { ...anchor };
					}
				}
				if (resized || offset !== previous.offset || headerHeight !== previous.headerHeight) geometry.value = {
					width,
					columns,
					gap,
					offset,
					headerHeight
				};
			}
			const virtualizer = (0, vendor.n)((0, vendor.bt)(() => {
				const { width, columns, gap, offset } = geometry.value;
				const cardWidth = (width - (columns - 1) * gap) / columns;
				const { items, estimateRowSize } = props;
				return {
					count: count.value,
					enabled: width > 0,
					getScrollElement: () => viewport.value,
					getItemKey: rowKey.value,
					gap,
					scrollMargin: offset,
					overscan: 3,
					useAnimationFrameWithResizeObserver: true,
					rangeExtractor: rangeExtractor.value,
					estimateSize: (index) => estimateRowSize(items.slice(index * columns, (index + 1) * columns), cardWidth),
					measureElement(element, entry, instance) {
						const bounds = entry?.borderBoxSize[0] ?? element.getBoundingClientRect();
						const measuredWidth = "inlineSize" in bounds ? bounds.inlineSize : bounds.width;
						if (Math.abs(measuredWidth - width) > 1) {
							const index = Number(element.dataset.index);
							return instance.itemSizeCache.get(instance.options.getItemKey(index)) ?? instance.options.estimateSize(index);
						}
						return "blockSize" in bounds ? bounds.blockSize : bounds.height;
					}
				};
			}));
			const rows = (0, vendor.bt)(() => virtualizer.value.getVirtualItems().map((row) => ({
				index: row.index,
				top: row.start - geometry.value.offset,
				items: props.items.slice(row.index * columns.value, (row.index + 1) * columns.value)
			})));
			function anchorBeforeResize(scrollTop) {
				const { columns, offset, headerHeight, gap } = geometry.value;
				const visibleTop = scrollTop + headerHeight;
				const instance = virtualizer.value;
				if (scrollTop <= 1 || visibleTop < offset || visibleTop >= offset + instance.getTotalSize()) return;
				const row = instance.getVirtualItemForOffset(visibleTop);
				const visibleRow = row && row.end <= visibleTop ? instance.getVirtualItemForOffset(row.end + gap + .01) : row;
				const href = visibleRow && props.items[visibleRow.index * columns]?.href;
				if (visibleRow && href) return {
					href,
					group: props.group,
					offset: visibleRow.start - scrollTop
				};
			}
			(0, vendor.Wt)([returningToTop, resizeAnchor], ([returning, anchor]) => {
				virtualizer.value.shouldAdjustScrollPositionOnItemSizeChange = returning || anchor ? () => false : void 0;
			}, {
				immediate: true,
				flush: "sync"
			});
			(0, vendor.Wt)([
				list,
				viewport,
				() => props.estimateRowSize
			], updateGeometry, { flush: "post" });
			let geometryFrame = 0;
			(0, vendor.nt)(() => [
				viewport.value,
				viewport.value?.querySelector(".masthead"),
				list.value,
				list.value?.closest("main")
			], () => {
				cancelAnimationFrame(geometryFrame);
				geometryFrame = requestAnimationFrame(updateGeometry);
			});
			(0, vendor.Jt)(() => {
				cancelAnimationFrame(geometryFrame);
				if (resizePosition.value?.anchor.group === props.group) resizePosition.value = void 0;
			});
			function measureRows() {
				list.value?.querySelectorAll(".gallery-row").forEach(virtualizer.value.measureElement);
			}
			function measureRow(element) {
				virtualizer.value.measureElement(element instanceof HTMLElement ? element : null);
			}
			(0, vendor.Wt)([
				() => geometry.value.width,
				columns,
				() => props.estimateRowSize
			], async () => {
				virtualizer.value.measure();
				await (0, vendor.Mt)();
				measureRows();
			}, { flush: "post" });
			function restoreRow(node, scroll, index, anchor, resized) {
				const row = node.querySelector(`[data-index="${index}"]`);
				if (!row) return;
				const bounds = row.getBoundingClientRect();
				const viewportTop = scroll.getBoundingClientRect().top;
				const headerBottom = (scroll.querySelector(".masthead")?.getBoundingClientRect().bottom ?? viewportTop) - viewportTop;
				const offset = anchor.offset < scroll.clientHeight && anchor.offset + bounds.height > headerBottom ? anchor.offset : headerBottom;
				const top = bounds.top - viewportTop + scroll.scrollTop - offset;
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
			(0, vendor.Wt)([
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
				const anchor = resized ?? (historyAnchor !== previousHistory || node !== previousNode ? historyAnchor : void 0);
				const scroll = viewport.value;
				if (!anchor || anchor.group !== props.group || !node || !scroll) return;
				const item = props.items.findIndex((item) => item.href === anchor.href);
				if (item < 0) {
					if (resized) {
						resizePosition.value = void 0;
						resizeAnchor.value = void 0;
					}
					return;
				}
				let cancelled = false;
				onCleanup(() => {
					cancelled = true;
					restoringRow.value = void 0;
				});
				const index = Math.floor(item / columns.value);
				restoringRow.value = index;
				await afterRenderedFrame();
				if (cancelled) return;
				updateGeometry();
				measureRows();
				await (0, vendor.Mt)();
				if (cancelled) return;
				const row = restoreRow(node, scroll, index, anchor, resized);
				requestAnimationFrame(() => {
					if (cancelled) return;
					restoringRow.value = void 0;
					if (resized) {
						if (!row) resizePosition.value = void 0;
						resizeAnchor.value = void 0;
					}
				});
			}, { flush: "post" });
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("div", {
					ref_key: "list",
					ref: list,
					class: "gallery-rows",
					style: (0, vendor.rn)({
						height: (0, vendor.tn)(virtualizer).getTotalSize() + "px",
						"--gallery-columns": columns.value
					}),
					"data-gallery-group": __props.group,
					role: "list",
					onFocusout: _cache[0] || (_cache[0] = ($event) => focusedRow.value = void 0)
				}, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(rows.value, (row) => {
					return (0, vendor.It)(), (0, vendor.wt)("div", {
						key: row.items[0]?.href ?? row.index,
						ref_for: true,
						ref: measureRow,
						class: "gallery-row",
						"data-index": row.index,
						style: (0, vendor.rn)({ transform: `translateY(${row.top}px)` }),
						role: "presentation",
						onFocusin: ($event) => focusedRow.value = row.index
					}, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(row.items, (item, index) => {
						return (0, vendor.zt)(_ctx.$slots, "default", {
							item,
							position: row.index * columns.value + index + 1
						}, void 0, void 0, item.href);
					}), 128))], 44, _hoisted_2$16);
				}), 128))], 44, _hoisted_1$22);
			};
		}
	});
	var _hoisted_1$21 = ["aria-labelledby"];
	var _hoisted_2$15 = { class: "catalog-title flex flex-wrap items-end justify-between gap-4" };
	var _hoisted_3$14 = ["id"];
	var _hoisted_4$10 = {
		key: 0,
		class: "query"
	};
	var _hoisted_5$9 = { class: "catalog-controls" };
	var _hoisted_6$9 = { class: "count" };
	var _hoisted_7$9 = ["disabled"];
	var _hoisted_8$8 = { class: "flex min-w-0 items-center gap-2" };
	var _hoisted_9$8 = {
		class: "view-switch flex",
		role: "group",
		"aria-label": "浏览布局"
	};
	var _hoisted_10$8 = ["aria-pressed"];
	var _hoisted_11$8 = ["aria-pressed"];
	var _hoisted_12$7 = {
		key: 0,
		class: "gallery-selection-bar",
		role: "group",
		"aria-label": "批量操作"
	};
	var _hoisted_13$7 = ["disabled"];
	var _hoisted_14$6 = {
		class: "count grow",
		role: "status"
	};
	var _hoisted_15$5 = ["id"];
	var _hoisted_16$5 = [
		"data-gallery-href",
		"data-scroll-item",
		"aria-posinset",
		"aria-setsize"
	];
	var _hoisted_17$5 = {
		key: 0,
		class: "card-selector"
	};
	var _hoisted_18$3 = { class: "card-selector-box" };
	var _hoisted_19$3 = [
		"aria-label",
		"checked",
		"disabled",
		"onChange"
	];
	var _hoisted_20$3 = { class: "poster" };
	var _hoisted_21$2 = {
		key: 3,
		class: "page-count"
	};
	var _hoisted_22$2 = { class: "card-meta" };
	var _hoisted_23$2 = {
		key: 0,
		class: "category"
	};
	var _hoisted_24$2 = ["datetime"];
	var _hoisted_25$2 = {
		key: 2,
		class: "posted"
	};
	var _hoisted_26$2 = {
		key: 1,
		class: "card-quick-action"
	};
	var _hoisted_27$2 = {
		key: 1,
		class: "catalog-empty"
	};
	var GalleryList_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "GalleryList",
		props: /*@__PURE__*/ (0, vendor.At)({
			title: {},
			query: {},
			items: {},
			itemsTitle: {},
			featured: {},
			listKey: {},
			bulkAction: {},
			selectionBusy: { type: Boolean }
		}, {
			"selecting": {
				type: Boolean,
				required: true
			},
			"selectingModifiers": {}
		}),
		emits: /*@__PURE__*/ (0, vendor.At)(["navigate", "applySelection"], ["update:selecting"]),
		setup(__props, { emit: __emit }) {
			const props = __props;
			const { layout } = (0, vendor.lt)(usePreferencesStore());
			const selecting = (0, vendor.Ht)(__props, "selecting");
			const emit = __emit;
			const headingId = (0, vendor.Vt)();
			const dateFormat = new Intl.DateTimeFormat("zh-CN", {
				dateStyle: "medium",
				timeStyle: "short"
			});
			const selectionStart = (0, vendor.Ut)("selectionStart");
			const selectionExit = (0, vendor.Ut)("selectionExit");
			const selectedHrefs = (0, vendor.Qt)(/* @__PURE__ */ new Set());
			provideGalleryResizePosition();
			const estimateRowSize = (0, vendor.bt)(() => {
				const listView = layout.value === "list";
				return (items, cardWidth) => {
					let metaHeight = 68.4;
					for (const item of items) {
						const lines = Number(Boolean(item.category)) + Number(item.recordedAt !== void 0 || Boolean(item.posted));
						metaHeight = Math.max(metaHeight, 68.4 + 16.5 * lines);
					}
					return 2 + (listView ? Math.max(102.5, metaHeight) : Math.max(0, cardWidth - 2) * 1.25 + metaHeight);
				};
			});
			const groups = (0, vendor.bt)(() => {
				const main = {
					id: "main",
					title: props.itemsTitle,
					items: props.items
				};
				return props.featured ? [{
					id: "featured",
					...props.featured
				}, main] : [main];
			});
			const allItems = (0, vendor.bt)(() => {
				if (!props.featured) return props.items;
				const unique = new Map(props.featured.items.map((item) => [item.href, item]));
				for (const item of props.items) unique.set(item.href, item);
				return [...unique.values()];
			});
			const selectedItems = (0, vendor.bt)(() => allItems.value.filter((item) => selectedHrefs.value.has(item.href)));
			const allSelected = (0, vendor.bt)(() => allItems.value.length > 0 && selectedItems.value.length === allItems.value.length);
			(0, vendor.Wt)(selecting, (active) => {
				if (!active) selectedHrefs.value = /* @__PURE__ */ new Set();
			});
			async function toggleSelection() {
				selecting.value = !selecting.value;
				await (0, vendor.Mt)();
				(selecting.value ? selectionExit.value : selectionStart.value)?.focus();
			}
			function changeSelection(href, event) {
				if (!(event.target instanceof HTMLInputElement)) return;
				const next = new Set(selectedHrefs.value);
				if (event.target.checked) next.add(href);
				else next.delete(href);
				selectedHrefs.value = next;
			}
			function deselect(hrefs) {
				const remaining = new Set(selectedHrefs.value);
				for (const href of hrefs) remaining.delete(href);
				selectedHrefs.value = remaining;
			}
			function toggleAll() {
				selectedHrefs.value = new Set(allSelected.value ? [] : allItems.value.map((item) => item.href));
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("section", { "aria-labelledby": (0, vendor.tn)(headingId) }, [
					(0, vendor.xt)("div", _hoisted_2$15, [(0, vendor.xt)("div", null, [(0, vendor.xt)("h1", {
						id: (0, vendor.tn)(headingId),
						tabindex: "-1"
					}, (0, vendor.in)(__props.title), 9, _hoisted_3$14), __props.query ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_4$10, (0, vendor.in)(__props.query), 1)) : (0, vendor.Ct)("", true)]), (0, vendor.xt)("div", _hoisted_5$9, [
						(0, vendor.xt)("span", _hoisted_6$9, (0, vendor.in)(allItems.value.length) + " 个画廊", 1),
						(0, vendor.zt)(_ctx.$slots, "controls"),
						allItems.value.length && !selecting.value ? ((0, vendor.It)(), (0, vendor.wt)("button", {
							key: 0,
							ref_key: "selectionStart",
							ref: selectionStart,
							type: "button",
							class: "pill action-button",
							disabled: __props.selectionBusy,
							onClick: toggleSelection
						}, " 多选 ", 8, _hoisted_7$9)) : (0, vendor.Ct)("", true),
						(0, vendor.xt)("div", _hoisted_8$8, [(0, vendor.zt)(_ctx.$slots, "view-options"), (0, vendor.xt)("div", _hoisted_9$8, [(0, vendor.xt)("button", {
							class: "icon-button",
							type: "button",
							"aria-label": "网格视图",
							"aria-pressed": (0, vendor.tn)(layout) !== "list",
							onClick: _cache[0] || (_cache[0] = ($event) => layout.value = "grid")
						}, [(0, vendor.Dt)((0, vendor.tn)(vendor.O), {
							size: 17,
							"aria-hidden": "true"
						})], 8, _hoisted_10$8), (0, vendor.xt)("button", {
							class: "icon-button",
							type: "button",
							"aria-label": "列表视图",
							"aria-pressed": (0, vendor.tn)(layout) === "list",
							onClick: _cache[1] || (_cache[1] = ($event) => layout.value = "list")
						}, [(0, vendor.Dt)((0, vendor.tn)(vendor.C), {
							size: 18,
							"aria-hidden": "true"
						})], 8, _hoisted_11$8)])])
					])]),
					(0, vendor.zt)(_ctx.$slots, "filters"),
					(0, vendor.zt)(_ctx.$slots, "notice"),
					selecting.value ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_12$7, [
						(0, vendor.xt)("button", {
							ref_key: "selectionExit",
							ref: selectionExit,
							type: "button",
							class: "pill action-button",
							disabled: __props.selectionBusy,
							onClick: toggleSelection
						}, " 退出多选 ", 8, _hoisted_13$7),
						(0, vendor.Dt)(ActionButton_default, {
							disabled: __props.selectionBusy || !allItems.value.length,
							onClick: toggleAll
						}, {
							default: (0, vendor.Gt)(() => [(0, vendor.Et)((0, vendor.in)(allSelected.value ? "取消全选" : "全选"), 1)]),
							_: 1
						}, 8, ["disabled"]),
						(0, vendor.xt)("span", _hoisted_14$6, "已选 " + (0, vendor.in)(selectedItems.value.length) + " 项", 1),
						(0, vendor.Dt)(ActionButton_default, {
							variant: __props.bulkAction === "delete" ? "danger-subtle" : "primary",
							disabled: __props.selectionBusy || !selectedItems.value.length,
							"aria-haspopup": __props.bulkAction === "delete" ? "dialog" : void 0,
							onClick: _cache[2] || (_cache[2] = ($event) => emit("applySelection", selectedItems.value, $event, deselect))
						}, {
							default: (0, vendor.Gt)(() => [(0, vendor.Et)((0, vendor.in)(__props.bulkAction === "save" ? "批量加入稍后阅读" : "批量删除"), 1)]),
							_: 1
						}, 8, [
							"variant",
							"disabled",
							"aria-haspopup"
						])
					])) : (0, vendor.Ct)("", true),
					((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(groups.value, (group) => {
						return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, { key: group.id }, [group.title && group.items.length ? ((0, vendor.It)(), (0, vendor.wt)("h2", {
							key: 0,
							id: (0, vendor.tn)(headingId) + "-" + group.id,
							class: "mt-8 border-b border-(--line) pb-3 text-xl font-semibold"
						}, (0, vendor.in)(group.title), 9, _hoisted_15$5)) : (0, vendor.Ct)("", true), group.items.length ? ((0, vendor.It)(), (0, vendor.St)(GalleryRows_default, {
							key: __props.listKey,
							class: (0, vendor.nn)(["catalog-grid", { "list-view": (0, vendor.tn)(layout) === "list" }]),
							items: group.items,
							group: group.id,
							"estimate-row-size": estimateRowSize.value,
							"aria-labelledby": group.title ? (0, vendor.tn)(headingId) + "-" + group.id : (0, vendor.tn)(headingId)
						}, {
							default: (0, vendor.Gt)(({ item, position }) => [(0, vendor.xt)("article", {
								class: (0, vendor.nn)(["gallery-card", { "is-selected": selecting.value && selectedHrefs.value.has(item.href) }]),
								"data-gallery-href": item.href,
								"data-scroll-item": group.id === "main" ? item.href : void 0,
								"aria-posinset": position,
								"aria-setsize": group.items.length,
								role: "listitem"
							}, [
								selecting.value ? ((0, vendor.It)(), (0, vendor.wt)("label", _hoisted_17$5, [(0, vendor.xt)("span", _hoisted_18$3, [(0, vendor.xt)("input", {
									type: "checkbox",
									"aria-label": "选择 " + item.title,
									checked: selectedHrefs.value.has(item.href),
									disabled: __props.selectionBusy,
									onChange: ($event) => changeSelection(item.href, $event)
								}, null, 40, _hoisted_19$3)])])) : (0, vendor.Ct)("", true),
								((0, vendor.It)(), (0, vendor.St)((0, vendor.Bt)(selecting.value ? "div" : "a"), {
									class: "card-link",
									href: selecting.value ? void 0 : item.href,
									onClick: ($event) => !selecting.value && emit("navigate", $event, item.href)
								}, {
									default: (0, vendor.Gt)(() => [(0, vendor.xt)("div", _hoisted_20$3, [
										item.cover ? ((0, vendor.It)(), (0, vendor.St)(GalleryCover_default, {
											key: 0,
											image: item.cover,
											lazy: ""
										}, null, 8, ["image"])) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.T), {
											key: 1,
											size: 24,
											class: "muted",
											"aria-hidden": "true"
										})),
										item.sourceDevice ? ((0, vendor.It)(), (0, vendor.St)(DeviceSourceIcon_default, {
											key: 2,
											class: "card-device-source",
											device: item.sourceDevice
										}, null, 8, ["device"])) : (0, vendor.Ct)("", true),
										item.progressIndex || item.pages ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_21$2, [item.progressIndex && item.pages >= item.progressIndex ? ((0, vendor.It)(), (0, vendor.wt)(vendor.vt, { key: 0 }, [(0, vendor.Et)((0, vendor.in)(item.progressIndex) + "/" + (0, vendor.in)(item.pages) + " 页 ", 1)], 64)) : item.progressIndex ? ((0, vendor.It)(), (0, vendor.wt)(vendor.vt, { key: 1 }, [(0, vendor.Et)("第 " + (0, vendor.in)(item.progressIndex) + " 页", 1)], 64)) : ((0, vendor.It)(), (0, vendor.wt)(vendor.vt, { key: 2 }, [(0, vendor.Et)((0, vendor.in)(item.pages) + " 页", 1)], 64))])) : (0, vendor.Ct)("", true)
									]), (0, vendor.xt)("div", _hoisted_22$2, [
										item.category ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_23$2, (0, vendor.in)(item.category), 1)) : (0, vendor.Ct)("", true),
										((0, vendor.It)(), (0, vendor.St)((0, vendor.Bt)(group.title ? "h3" : "h2"), { class: "card-title" }, {
											default: (0, vendor.Gt)(() => [(0, vendor.Et)((0, vendor.in)(item.title), 1)]),
											_: 2
										}, 1024)),
										item.recordedAt !== void 0 ? ((0, vendor.It)(), (0, vendor.wt)("time", {
											key: 1,
											class: "posted",
											datetime: new Date(item.recordedAt).toISOString()
										}, (0, vendor.in)((0, vendor.tn)(dateFormat).format(item.recordedAt)), 9, _hoisted_24$2)) : item.posted ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_25$2, (0, vendor.in)(item.posted), 1)) : (0, vendor.Ct)("", true)
									])]),
									_: 2
								}, 1032, ["href", "onClick"])),
								!selecting.value && _ctx.$slots.quickAction ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_26$2, [(0, vendor.zt)(_ctx.$slots, "quickAction", { item })])) : (0, vendor.Ct)("", true)
							], 10, _hoisted_16$5)]),
							_: 2
						}, 1032, [
							"class",
							"items",
							"group",
							"estimate-row-size",
							"aria-labelledby"
						])) : (0, vendor.Ct)("", true)], 64);
					}), 128)),
					!allItems.value.length ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_27$2, [(0, vendor.zt)(_ctx.$slots, "empty")])) : (0, vendor.Ct)("", true)
				], 8, _hoisted_1$21);
			};
		}
	});
	var _hoisted_1$20 = [
		"aria-label",
		"aria-expanded",
		"aria-disabled"
	];
	var GalleryMoreButton_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "GalleryMoreButton",
		props: {
			title: {},
			expanded: { type: Boolean },
			busy: { type: Boolean }
		},
		setup(__props) {
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("button", {
					class: "card-more",
					type: "button",
					"aria-label": "画廊操作：" + __props.title,
					"aria-haspopup": "dialog",
					"aria-expanded": __props.expanded,
					"aria-disabled": __props.busy
				}, [(0, vendor.Dt)((0, vendor.tn)(vendor.N), {
					size: 20,
					"aria-hidden": "true"
				})], 8, _hoisted_1$20);
			};
		}
	});
	var _hoisted_1$19 = ["aria-checked", "aria-busy"];
	var _hoisted_2$14 = {
		key: 0,
		class: "filters flex",
		"aria-label": "画廊分类"
	};
	var _hoisted_3$13 = [
		"aria-current",
		"href",
		"onClick"
	];
	var _hoisted_4$9 = { class: "empty" };
	var CatalogPage_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "CatalogPage",
		props: /*@__PURE__*/ (0, vendor.At)({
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
			"selecting": {
				type: Boolean,
				required: true
			},
			"selectingModifiers": {}
		}),
		emits: /*@__PURE__*/ (0, vendor.At)([
			"navigate",
			"changeFilters",
			"saveSelected",
			"toggleReadLater",
			"openActions"
		], ["update:selecting"]),
		setup(__props, { emit: __emit }) {
			const props = __props;
			const selecting = (0, vendor.Ht)(__props, "selecting");
			const emit = __emit;
			const filtersPending = (0, vendor.bt)(() => Boolean(props.pendingUrl && props.pendingUrl === props.page.defaultFilters?.href));
			const filtersDisabled = (0, vendor.bt)(() => {
				const disabled = props.page.defaultFilters?.disabled ?? false;
				return filtersPending.value ? !disabled : disabled;
			});
			function toggleFilters(event) {
				const filters = props.page.defaultFilters;
				if (filters) emit("changeFilters", filtersPending.value ? void 0 : filters.href, event.currentTarget);
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.St)(GalleryList_default, {
					selecting: selecting.value,
					"onUpdate:selecting": _cache[0] || (_cache[0] = ($event) => selecting.value = $event),
					title: __props.page.title,
					query: __props.page.query,
					items: __props.items,
					"items-title": __props.page.itemsTitle,
					featured: __props.featured,
					"list-key": __props.listKey,
					"bulk-action": "save",
					"selection-busy": __props.busy,
					onNavigate: _cache[1] || (_cache[1] = (event, href) => emit("navigate", event, href)),
					onApplySelection: _cache[2] || (_cache[2] = (items, event, deselect) => emit("saveSelected", items, event, deselect))
				}, {
					"view-options": (0, vendor.Gt)(() => [__props.page.defaultFilters ? ((0, vendor.It)(), (0, vendor.wt)("button", {
						key: 0,
						class: "pill action-button filter-switch",
						type: "button",
						role: "switch",
						"aria-checked": filtersDisabled.value,
						"aria-busy": filtersPending.value,
						onClick: toggleFilters
					}, [..._cache[3] || (_cache[3] = [(0, vendor.Et)(" 忽略过滤 ", -1), (0, vendor.xt)("span", {
						class: "filter-switch-track",
						"aria-hidden": "true"
					}, null, -1)])], 8, _hoisted_1$19)) : (0, vendor.Ct)("", true)]),
					filters: (0, vendor.Gt)(() => [__props.page.categories.length ? ((0, vendor.It)(), (0, vendor.wt)("nav", _hoisted_2$14, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(__props.page.categories, (category) => {
						return (0, vendor.It)(), (0, vendor.wt)("a", {
							key: category.label,
							class: "pill",
							"aria-current": category.selected ? "true" : void 0,
							href: category.href,
							onClick: ($event) => emit("navigate", $event, category.href)
						}, (0, vendor.in)(category.label), 9, _hoisted_3$13);
					}), 128))])) : (0, vendor.Ct)("", true)]),
					empty: (0, vendor.Gt)(() => [(0, vendor.xt)("p", _hoisted_4$9, (0, vendor.in)(__props.page.emptyMessage ?? "没有找到画廊。可以试试其他关键词或分类。"), 1)]),
					quickAction: (0, vendor.Gt)(({ item }) => [__props.desktop ? ((0, vendor.It)(), (0, vendor.St)(BookmarkButton_default, {
						key: 0,
						"catalog-title": item.title,
						saved: __props.savedHrefs.has(item.href),
						busy: __props.busy,
						onToggle: ($event) => emit("toggleReadLater", $event, item)
					}, null, 8, [
						"catalog-title",
						"saved",
						"busy",
						"onToggle"
					])) : ((0, vendor.It)(), (0, vendor.St)(GalleryMoreButton_default, {
						key: 1,
						title: item.title,
						expanded: __props.openActionHref === item.href,
						busy: __props.busy,
						onClick: ($event) => emit("openActions", $event, item)
					}, null, 8, [
						"title",
						"expanded",
						"busy",
						"onClick"
					]))]),
					_: 1
				}, 8, [
					"selecting",
					"title",
					"query",
					"items",
					"items-title",
					"featured",
					"list-key",
					"selection-busy"
				]);
			};
		}
	});
	function appendUnique(current, incoming, key) {
		const seen = new Set(current.map(key));
		return current.concat(incoming.filter((item) => {
			const itemKey = key(item);
			if (seen.has(itemKey)) return false;
			seen.add(itemKey);
			return true;
		}));
	}
	async function stopScrollMomentum(viewport) {
		viewport.classList.add("stop-scroll");
		await afterRenderedFrame();
		viewport.classList.remove("stop-scroll");
	}
	var _hoisted_1$18 = [
		"aria-label",
		"title",
		"disabled"
	];
	var BackToTopButton_default = /* @__PURE__ */ (0, vendor.Ot)({
		inheritAttrs: false,
		__name: "BackToTopButton",
		props: {
			visible: { type: Boolean },
			label: { default: "回到顶部" },
			title: {},
			disabled: { type: Boolean }
		},
		setup(__props) {
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.St)(vendor.ut, { name: "back-to-top" }, {
					default: (0, vendor.Gt)(() => [__props.visible ? ((0, vendor.It)(), (0, vendor.wt)("button", (0, vendor.jt)({ key: 0 }, _ctx.$attrs, {
						class: "icon-button back-to-top",
						type: "button",
						"aria-label": __props.label,
						title: __props.title ?? __props.label,
						disabled: __props.disabled
					}), [(0, vendor.Dt)((0, vendor.tn)(vendor.U), {
						size: 21,
						"aria-hidden": "true"
					})], 16, _hoisted_1$18)) : (0, vendor.Ct)("", true)]),
					_: 1
				});
			};
		}
	});
	var edgeResistance = .55;
	function isAtEdge(element, viewport, bottom, edgeDistance) {
		if (edgeDistance(element) > 1) return false;
		if (!bottom) return (viewport?.offsetTop ?? 0) <= 1;
		return !viewport || viewport.scale <= 1.01 || viewport.offsetTop + viewport.height >= element.getBoundingClientRect().bottom - 1;
	}
	function acceptsScrollEdgeTarget(target, element) {
		if (!(target instanceof Element)) return true;
		if (target.closest("dialog") !== element.closest("dialog")) return false;
		if (target.closest("select, textarea, [contenteditable], .site-sidebar, .tag-suggestions")) return false;
		const input = target.closest("input");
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
		const resisted = Math.max(0, raw) * edgeResistance;
		return maxDistance * resisted / (maxDistance + resisted);
	}
	function removeEdgeResistance(displacement, maxDistance) {
		return displacement * maxDistance / (edgeResistance * (maxDistance - displacement));
	}
	var momentumGap = 120;
	var firstMomentumGap = 250;
	function createEdgeMomentum(options) {
		const { direction } = options;
		let momentum;
		function track(element, event) {
			const { getPull, blocked, atEdge, edgeDistance, enterNativeEdge, rebound } = options;
			const top = element.scrollTop;
			const current = getPull();
			const previous = current?.nativeSample ?? momentum;
			if (!previous) return;
			const elapsed = event.timeStamp - previous.time;
			const advance = direction * (previous.top - top);
			const viewport = window.visualViewport;
			if (current) {
				if (!current.nativeScroll || current.rawOffset !== void 0 || !advance) return;
				const boundary = atEdge(element, viewport);
				let speed;
				if (advance > 0 && elapsed <= momentumGap) speed = boundary && previous.speed || advance * 1e3 / Math.max(8, elapsed);
				current.nativeSample = {
					top,
					time: event.timeStamp,
					speed
				};
				if (advance > 0 && boundary && !blocked() && current.crossing && current.scale <= 1.01) enterNativeEdge(current, current.crossing, viewport, Math.max(8, elapsed));
				return;
			}
			const fling = momentum;
			if (!fling) return;
			const gap = fling.first ? firstMomentumGap : momentumGap;
			if (blocked() || elapsed > gap || advance < 0 || (viewport?.scale ?? 1) > 1.01) {
				momentum = void 0;
				return;
			}
			if (atEdge(element, viewport) && advance > 0) {
				momentum = void 0;
				const distanceToEdge = advance + Math.min(0, edgeDistance(element));
				const impactAge = fling.first ? 0 : Math.max(0, elapsed - distanceToEdge * 1e3 / fling.speed);
				rebound(fling.speed, impactAge);
			} else {
				if (!advance) return;
				const speed = advance * 1e3 / Math.max(8, elapsed);
				momentum = {
					top,
					time: event.timeStamp,
					speed,
					first: false
				};
			}
		}
		function clear() {
			momentum = void 0;
		}
		function finishScroll() {
			if (!momentum?.first) clear();
		}
		function begin(top, time, speed) {
			momentum = {
				top,
				time,
				speed,
				first: true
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
		const { bottom, direction, blocked, dragging, indicator, distance, scrollFromEdge, atEdge, edgeDistance, leaveEdge, paintPull, beginPull, reversePull, rebound, settle, stopMotion, resetStretch, mergeCarriedOffset } = stretch;
		const { totalOffset, ready } = stretch.feedback;
		const { releaseCarriedOffset } = handoff;
		let pull;
		const momentum = createEdgeMomentum({
			direction,
			getPull: () => pull,
			blocked: () => blocked.value,
			atEdge,
			edgeDistance,
			enterNativeEdge,
			rebound
		});
		function viewportAtEdge(current, viewport) {
			const element = surface.value;
			return !!element && atEdge(element, viewport) && (!current.edge || Math.abs((viewport?.offsetLeft ?? 0) - current.edge.viewportLeft) * current.scale <= 6) && Math.abs((viewport?.scale ?? 1) - current.scale) <= .01;
		}
		function detach() {
			const current = pull;
			current?.listeners.abort();
			pull = void 0;
			dragging.value = false;
			return current;
		}
		function cancel() {
			momentum.clear();
			const current = detach();
			if (current && !releaseCarriedOffset(0) && (current.rawOffset !== void 0 || current.holdingSpring)) settle(0);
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
			const element = surface.value;
			if (!element) return;
			if (!bottom || totalOffset.value) scrollFromEdge.value = Math.max(0, edgeDistance(element));
			momentum.track(element, event);
		}
		function recognizeVerticalPull(current, finger) {
			if (current.vertical) return true;
			const dx = Math.abs(finger.x - current.start.x);
			const dy = Math.abs(finger.y - current.start.y);
			if (Math.max(dx, dy) < 6) return false;
			if (dx >= dy) {
				cancel();
				return false;
			}
			current.vertical = true;
			return true;
		}
		function reachPullEdge(current, finger, viewport, travel, elapsed, previousEdgeDistance) {
			if (!viewportAtEdge(current, viewport)) {
				leaveEdge(current, true);
				if (current.scale <= 1.01) {
					current.nativeScroll = true;
					current.crossing = travel > 0 ? {
						...finger,
						excess: Math.max(0, travel - current.lastEdgeDistance * current.scale)
					} : void 0;
				}
				return false;
			}
			if (!current.edge) {
				if (travel <= 0) return false;
				if (current.nativeScroll && current.scale <= 1.01) {
					const excess = current.crossing ? current.crossing.excess + travel : Math.max(0, travel - previousEdgeDistance * current.scale);
					enterNativeEdge(current, {
						...finger,
						excess
					}, viewport, elapsed);
					return false;
				}
				const overshoot = current.scale <= 1.01 ? Math.max(0, travel - previousEdgeDistance) : 0;
				current.edge = {
					x: finger.x,
					y: finger.y - direction * overshoot,
					viewportLeft: viewport?.offsetLeft ?? 0
				};
			}
			return true;
		}
		function sampleTouch(current, element, y, travel, time) {
			if (travel && !totalOffset.value) {
				current.loadingHandoff = false;
				current.layoutAnchor = void 0;
			}
			const elapsed = Math.max(8, time - current.time);
			current.velocity = travel * 1e3 / elapsed;
			current.lastFingerY = y;
			current.lastEdgeDistance = Math.max(0, edgeDistance(element));
			scrollFromEdge.value = current.lastEdgeDistance;
			current.time = time;
			return elapsed;
		}
		function move(event) {
			const current = pull;
			if (!current) return;
			const element = surface.value;
			const viewport = window.visualViewport;
			const touch = event.touches[0];
			if (!element || !touch || event.touches.length !== 1 || touch.identifier !== current.id || blocked.value || Math.abs((viewport?.scale ?? 1) - current.scale) > .01) {
				cancel();
				return;
			}
			const finger = getFingerPosition(touch, current.scale, viewport);
			if (!recognizeVerticalPull(current, finger)) return;
			const previousEdgeDistance = current.lastEdgeDistance;
			const travel = direction * (finger.y - current.lastFingerY);
			const elapsed = sampleTouch(current, element, finger.y, travel, event.timeStamp);
			if (!reachPullEdge(current, finger, viewport, travel, elapsed, previousEdgeDistance) || !current.edge) return;
			if (travel < 0 && current.rawOffset !== void 0) {
				reversePull(current, element, event, travel, elapsed);
				return;
			}
			const dy = direction * (finger.y - current.edge.y);
			if (travel < 0 && (current.rawOffset ?? 0) + dy <= 6) {
				leaveEdge(current);
				return;
			}
			if (current.rawOffset === void 0) {
				const dx = Math.abs(finger.x - current.edge.x);
				if (dy <= 6 || !current.nativeScroll && dy <= dx) return;
				beginPull(current);
			}
			if (indicator.value && event.cancelable && current.scale <= 1.01) event.preventDefault();
			paintPull(current, (current.rawOffset ?? 0) + dy - 6, elapsed);
		}
		function start(event) {
			cancel();
			const element = surface.value;
			const touch = event.touches[0];
			const target = event.target;
			if (blocked.value || !element || !touch || event.touches.length !== 1 || !acceptsScrollEdgeTarget(target, element)) return;
			const viewport = window.visualViewport;
			const zoom = viewport?.scale ?? 1;
			const atBoundary = atEdge(element, viewport);
			const holdingSpring = atBoundary && distance.value > 0;
			if (holdingSpring) stopMotion();
			const start = getFingerPosition(touch, zoom, viewport);
			const listeners = new AbortController();
			const top = element.scrollTop;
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
			const source = target ?? element;
			const { signal } = listeners;
			const onMove = (event) => move(event);
			const onEnd = (event) => void end(event);
			source.addEventListener("touchmove", onMove, {
				capture: true,
				passive: false,
				signal
			});
			source.addEventListener("touchend", onEnd, {
				passive: true,
				signal
			});
			source.addEventListener("touchcancel", onEnd, {
				passive: true,
				signal
			});
		}
		function releaseNativeMomentum(current, event, velocity, cancelled) {
			const element = surface.value;
			const sample = current.nativeSample;
			const nativeSpeed = event.timeStamp - sample.time <= 80 ? sample.speed : void 0;
			const speed = nativeSpeed ?? velocity;
			if (current.nativeScroll && !blocked.value && element && !reducedMotion.value && velocity >= 0 && speed > 0 && !event.touches.length) {
				const top = element.scrollTop;
				if (!cancelled || nativeSpeed !== void 0 || direction * (current.startScrollTop - top) > 1) {
					if (atEdge(element, window.visualViewport)) rebound(speed);
					else momentum.begin(top, event.timeStamp, speed);
				}
			}
		}
		async function end(event) {
			const readyToRefresh = ready.value;
			const current = detach();
			if (!current) return;
			const cancelled = event.type === "touchcancel";
			const velocity = event.timeStamp - current.time < 80 ? current.velocity : 0;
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
			const target = (0, vendor.bt)(() => bottom && blocked.value ? null : surface.value);
			(0, vendor.X)(target, "touchstart", start, { passive: true });
			(0, vendor.X)(target, "scroll", trackMomentum, { passive: true });
			(0, vendor.X)(target, [
				"pointerdown",
				"wheel",
				"keydown"
			], momentum.clear, { passive: true });
			(0, vendor.X)(target, "scrollend", momentum.finishScroll, { passive: true });
			(0, vendor.Wt)(blocked, (value) => {
				if (!value) return;
				cancel();
				if (bottom) resetStretch();
			});
			(0, vendor.Jt)(detach);
		}
		observePull();
		return {
			captureLoad: () => handoff.captureLoad(() => pull),
			reconcileEdge: () => handoff.reconcileEdge(pull)
		};
	}
	function useScrollEdgeHandoff(surface, stretch) {
		const { direction, dragging, indicator, scrollFromEdge, edgeDistance, atEdge, leaveEdge, settleCarriedOffset } = stretch;
		const { carriedOffset, totalOffset } = stretch.feedback;
		function absorbOffset(element, pixels) {
			const before = element.scrollTop;
			element.scrollTo({
				top: before - direction * pixels,
				behavior: "instant"
			});
			scrollFromEdge.value = Math.max(0, edgeDistance(element));
			const remaining = pixels + direction * (element.scrollTop - before);
			carriedOffset.value = remaining > 1 ? remaining : 0;
		}
		function releaseCarriedOffset(velocity) {
			if (!carriedOffset.value) return false;
			const element = surface.value;
			if (element && edgeDistance(element) > 1) absorbOffset(element, carriedOffset.value);
			if (!carriedOffset.value) return false;
			settleCarriedOffset(velocity);
			return true;
		}
		function captureLoad(getPull) {
			const current = getPull();
			const element = surface.value;
			if (!current || !element || indicator.value === "refresh") return;
			if (!current.loadingHandoff && (indicator.value || !totalOffset.value || !dragging.value && !current.holdingSpring)) return;
			return {
				anchor: current.layoutAnchor,
				restore(anchor, shift) {
					if (getPull() !== current || surface.value !== element) return false;
					const pixels = totalOffset.value - direction * shift;
					leaveEdge(current);
					absorbOffset(element, pixels);
					current.loadingHandoff = true;
					current.layoutAnchor = anchor;
					current.lastEdgeDistance = Math.max(0, edgeDistance(element));
					current.velocity = 0;
					return true;
				}
			};
		}
		function reconcileEdge(current) {
			const element = surface.value;
			if (element) scrollFromEdge.value = Math.max(0, edgeDistance(element));
			if (!current || !element || atEdge(element, window.visualViewport)) return;
			if (carriedOffset.value && edgeDistance(element) > 1) absorbOffset(element, carriedOffset.value);
			if (current.edge && !atEdge(element, window.visualViewport)) {
				leaveEdge(current, true);
				if (current.scale <= 1.01) current.nativeScroll = true;
			}
		}
		return {
			captureLoad,
			reconcileEdge,
			releaseCarriedOffset
		};
	}
	var minReboundSpeed = 60;
	var maxReboundDistance = 40;
	var maxImpactAge = 1e3 / 60;
	function useScrollEdgeMotion(reducedMotion) {
		const position = (0, vendor.Yt)({ y: 0 });
		const spring = {
			stiffness: 340,
			damping: 37,
			restDelta: .15,
			restSpeed: 3,
			velocity: 0
		};
		const { set, stop: stopSpring } = (0, vendor.t)(position, spring);
		let reboundFrame = 0;
		function stop() {
			cancelAnimationFrame(reboundFrame);
			stopSpring();
		}
		function settle(target, velocity = 0) {
			stop();
			if (reducedMotion.value) position.y = target;
			else {
				spring.velocity = velocity;
				set({ y: target });
			}
		}
		function rebound(speed, impactAge = 0) {
			if (reducedMotion.value || speed < minReboundSpeed) return false;
			stop();
			const decay = Math.max(spring.damping / 2, speed / (Math.E * maxReboundDistance));
			const started = performance.now() - Math.min(maxImpactAge, impactAge);
			const frame = (now) => {
				const seconds = Math.max(0, now - started) / 1e3;
				const stretch = speed * seconds * Math.exp(-decay * seconds);
				if (seconds > 1 / decay && stretch < spring.restDelta) {
					position.y = 0;
					return;
				}
				position.y = stretch;
				reboundFrame = requestAnimationFrame(frame);
			};
			frame(performance.now());
			return true;
		}
		(0, vendor.Jt)(stop);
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
		const bottom = edge === "bottom";
		const edgeIndicator = bottom ? "limit" : "refresh";
		const blocked = (0, vendor.bt)(() => !indicatorEnabled.value && !bounceAtLoadingEdge.value);
		const direction = bottom ? -1 : 1;
		const { position, settle, rebound: playRebound, stop: stopMotion } = useScrollEdgeMotion(reducedMotion);
		const dragging = (0, vendor.Qt)(false);
		const indicator = (0, vendor.Qt)();
		const scale = (0, vendor.Qt)(1);
		const distance = (0, vendor.bt)(() => Math.max(0, position.y));
		const offset = (0, vendor.bt)(() => distance.value / scale.value);
		const carriedOffset = (0, vendor.Qt)(0);
		const totalOffset = (0, vendor.bt)(() => offset.value + carriedOffset.value);
		const scrollFromEdge = (0, vendor.Qt)(0);
		const exposedOffset = (0, vendor.bt)(() => Math.max(0, totalOffset.value - scrollFromEdge.value));
		const feedback = createFeedback();
		function createFeedback() {
			const ready = (0, vendor.bt)(() => indicator.value === "refresh" && dragging.value && scrollFromEdge.value <= 1 && exposedOffset.value * scale.value >= triggerDistance);
			const needsMore = (0, vendor.bt)(() => bounceAtLoadingEdge.value && (dragging.value || carriedOffset.value > 0));
			const revealOffset = (0, vendor.bt)(() => Math.min(maxDistance / scale.value, exposedOffset.value));
			const refreshOffset = (0, vendor.bt)(() => !bottom && (indicator.value === "refresh" || indicatorEnabled.value && carriedOffset.value) ? revealOffset.value : 0);
			const limitOffset = (0, vendor.bt)(() => bottom && indicatorEnabled.value && (indicator.value === "limit" || carriedOffset.value) ? revealOffset.value : 0);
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
		function leaveEdge(current, edgeMoved = false) {
			current.edge = void 0;
			if (current.rawOffset === void 0 && !current.holdingSpring) return;
			current.rawOffset = void 0;
			current.holdingSpring = false;
			dragging.value = false;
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
			const next = applyEdgeResistance(raw, maxDistance);
			current.velocity = Math.max(-600, Math.min(600, (next - distance.value) * 1e3 / elapsed));
			position.y = next;
		}
		function beginPull(current) {
			stopMotion();
			const stretch = offset.value * current.scale;
			const rest = Math.min(stretch, 149);
			carriedOffset.value += (stretch - rest) / current.scale;
			position.y = rest;
			current.rawOffset = removeEdgeResistance(rest, maxDistance);
			current.holdingSpring = false;
			scale.value = current.scale;
			indicator.value = indicatorEnabled.value ? edgeIndicator : void 0;
			dragging.value = true;
		}
		function reversePull(current, element, event, travel, elapsed) {
			const remaining = distance.value + carriedOffset.value * current.scale + travel;
			const controlsScroll = indicator.value && event.cancelable && current.scale <= 1.01;
			if (controlsScroll) event.preventDefault();
			if (remaining <= 0) {
				carriedOffset.value = 0;
				leaveEdge(current);
				if (controlsScroll) {
					element.scrollTo({
						top: element.scrollTop + direction * (-remaining / current.scale),
						behavior: "instant"
					});
					current.lastEdgeDistance = Math.max(0, edgeDistance(element));
					current.nativeScroll = true;
				}
				return;
			}
			const next = Math.max(0, distance.value + travel);
			carriedOffset.value = Math.max(0, remaining - next) / current.scale;
			position.y = next;
			current.rawOffset = removeEdgeResistance(next, maxDistance);
			if (current.edge) current.edge.y = current.lastFingerY - direction * 6;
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
		const stretch = useScrollEdgeStretch(options.edge, indicatorEnabled, bounceAtLoadingEdge, reducedMotion);
		const gesture = useScrollEdgeGesture(surface, indicatorEnabled, reducedMotion, options, stretch, useScrollEdgeHandoff(surface, stretch));
		return {
			...stretch.feedback,
			...gesture
		};
	}
	function useScrollEdgeFeedback(surface, content, reducedMotion, refreshBlocked, refresh, reachedEnd, loadingEdges) {
		const top = useScrollEdgePull(surface, (0, vendor.bt)(() => !refreshBlocked.value), (0, vendor.bt)(() => loadingEdges.value.top), reducedMotion, {
			edge: "top",
			refresh
		});
		const bottom = useScrollEdgePull(surface, reachedEnd, (0, vendor.bt)(() => loadingEdges.value.bottom), reducedMotion, { edge: "bottom" });
		(0, vendor.nt)(() => [surface.value, content.value], () => {
			top.reconcileEdge();
			bottom.reconcileEdge();
		});
		const contentOffset = (0, vendor.bt)(() => top.totalOffset.value - bottom.totalOffset.value);
		const edgePreload = (0, vendor.bt)(() => top.needsMore.value ? "previous" : bottom.needsMore.value ? "next" : void 0);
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
	var _hoisted_1$17 = {
		class: "infinite-sentinel grid min-h-[94px] place-items-center pt-6 pb-[38px]",
		"aria-live": "polite"
	};
	var _hoisted_2$13 = {
		key: 1,
		class: "infinite-error"
	};
	var LoadMoreIndicator_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "LoadMoreIndicator",
		props: {
			loading: { type: Boolean },
			error: {},
			showHint: { type: Boolean }
		},
		emits: ["load", "retry"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("div", _hoisted_1$17, [(0, vendor.xt)("div", { class: (0, vendor.nn)(["infinite-sentinel-inner", { "is-loading": __props.loading }]) }, [__props.loading ? ((0, vendor.It)(), (0, vendor.St)(LoadingSpinner_default, {
					key: 0,
					size: 18
				})) : __props.error ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_2$13, [(0, vendor.xt)("span", null, (0, vendor.in)(__props.error), 1), (0, vendor.xt)("button", {
					class: "pill",
					type: "button",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("retry"))
				}, "重试")])) : __props.showHint ? ((0, vendor.It)(), (0, vendor.wt)("button", {
					key: 2,
					class: "infinite-hint min-h-9 rounded-[9px] px-3 py-1.5 text-[12px] text-muted [border:1px_solid_var(--line)] active:[transform:scale(.97)]",
					type: "button",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("load"))
				}, " 继续下滑加载更多 ")) : (0, vendor.Ct)("", true)], 2)]);
			};
		}
	});
	var _hoisted_1$16 = ["aria-hidden", "role"];
	var _hoisted_2$12 = {
		key: 0,
		class: "scroll-edge-chip"
	};
	var _hoisted_3$12 = {
		key: 1,
		class: "scroll-edge-chip pull-refresh-chip"
	};
	var ScrollEdgeIndicator_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "ScrollEdgeIndicator",
		props: {
			offset: {},
			ready: { type: Boolean },
			refreshing: { type: Boolean },
			edge: {}
		},
		setup(__props) {
			const reveal = (0, vendor.Ut)("reveal");
			const visual = window.visualViewport;
			function positionChip() {
				const element = reveal.value;
				if (!element || !visual) return;
				if (visual.scale <= 1.01) {
					element.style.removeProperty("--scroll-edge-center");
					element.style.removeProperty("--scroll-edge-scale");
					return;
				}
				const bounds = element.getBoundingClientRect();
				const left = Math.max(bounds.left, visual.offsetLeft);
				const right = Math.min(bounds.right, visual.offsetLeft + visual.width);
				element.style.setProperty("--scroll-edge-center", (left + right) / 2 - bounds.left + "px");
				element.style.setProperty("--scroll-edge-scale", String(1 / visual.scale));
			}
			(0, vendor.Wt)(reveal, positionChip, { flush: "post" });
			(0, vendor.X)(() => reveal.value ? visual : null, ["resize", "scroll"], positionChip, { passive: true });
			return (_ctx, _cache) => {
				return __props.offset > 0 ? ((0, vendor.It)(), (0, vendor.wt)("div", {
					key: 0,
					ref_key: "reveal",
					ref: reveal,
					class: "scroll-edge-reveal",
					style: (0, vendor.rn)({ height: __props.offset + "px" }),
					"aria-hidden": __props.edge ? void 0 : true,
					role: __props.edge ? "status" : void 0
				}, [__props.edge === "bottom" ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_2$12, "已经到底了")) : ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_3$12, [__props.refreshing ? ((0, vendor.It)(), (0, vendor.St)(LoadingSpinner_default, {
					key: 0,
					size: 16
				})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.q), {
					key: 1,
					size: 16,
					class: (0, vendor.nn)({ "pull-refresh-ready": __props.ready })
				}, null, 8, ["class"])), (0, vendor.Et)(" " + (0, vendor.in)(__props.refreshing ? "正在刷新" : __props.ready ? "松手刷新" : "下拉刷新"), 1)]))], 12, _hoisted_1$16)) : (0, vendor.Ct)("", true);
			};
		}
	});
	var _hoisted_1$15 = { class: "infinite-scroll-overlay" };
	var InfiniteScroll_default = /* @__PURE__ */ (0, vendor.Ot)({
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
				default: true
			},
			showLoadHint: { type: Boolean },
			preloadDistance: {},
			loadInterval: {},
			canPreload: {
				type: Boolean,
				default: true
			},
			preloadDirection: {},
			virtual: { type: Boolean },
			contentAs: {},
			contentAttrs: {},
			endIndicatorClass: {},
			itemKeys: {}
		},
		setup(__props, { expose: __expose }) {
			const props = __props;
			const viewport = (0, vendor.Ut)("viewport");
			const content = (0, vendor.Ut)("content");
			const motion = (0, vendor.tt)();
			const visual = window.visualViewport;
			const zoomed = (0, vendor.Qt)((visual?.scale ?? 1) > 1.01);
			(0, vendor.X)(visual, "resize", () => {
				zoomed.value = (visual?.scale ?? 1) > 1.01;
			});
			(0, vendor.nt)(() => viewport.value?.querySelector(":scope > header"), ([entry]) => {
				if (entry) {
					const height = entry.target.getBoundingClientRect().height + "px";
					viewport.value?.style.setProperty("--masthead-height", height);
				}
			});
			const refreshingPull = (0, vendor.Qt)(false);
			async function refreshFromEdge() {
				refreshingPull.value = true;
				try {
					await props.refresh();
				} finally {
					refreshingPull.value = false;
				}
			}
			const { pullReady, refreshOffset, endOffset, contentOffset, edgePreload, captureLoad, clearHandoff } = useScrollEdgeFeedback(viewport, content, (0, vendor.bt)(() => motion.value === "reduce"), (0, vendor.bt)(() => !props.active || Boolean(props.refreshBlocked || props.refreshing || refreshingPull.value)), refreshFromEdge, (0, vendor.bt)(() => props.active && props.reachedEnd && !props.refreshing && !refreshingPull.value), (0, vendor.bt)(() => {
				const active = props.active && !props.refreshing && !refreshingPull.value;
				return {
					top: active && Boolean(props.hasPrevious),
					bottom: active && (props.hasMore || Boolean(props.loading))
				};
			}));
			const contentStyle = (0, vendor.bt)(() => contentOffset.value ? { transform: `translateY(${contentOffset.value}px)` } : void 0);
			async function preserveEdgePosition(direction) {
				const handoff = captureLoad(direction);
				const element = viewport.value;
				const container = content.value;
				if (!handoff || !element || !container) return false;
				let anchor = handoff.anchor;
				if (!anchor || !container.contains(anchor)) {
					anchor = void 0;
					const bounds = element.getBoundingClientRect();
					for (const item of container.querySelectorAll("[data-scroll-item]")) {
						const position = item.getBoundingClientRect();
						anchor = item;
						if (position.bottom > bounds.top && position.top < bounds.bottom) break;
					}
				}
				const anchorTop = anchor?.getBoundingClientRect().top ?? 0;
				await (0, vendor.Mt)();
				await (0, vendor.Mt)();
				if (content.value !== container) return false;
				const shift = anchor && container.contains(anchor) ? anchor.getBoundingClientRect().top - anchorTop : 0;
				return handoff.restore(anchor, shift);
			}
			(0, vendor.Wt)(() => props.itemKeys, async (items, previous) => {
				const first = previous?.[0];
				if (!previous || first === void 0) return;
				if (!items?.includes(first)) clearHandoff();
				if (!items || items.length <= previous.length) return;
				const count = items.length - previous.length;
				const last = previous.at(-1);
				const append = items[0] === first && items[previous.length - 1] === last;
				const prepend = items[count] === first && items.at(-1) === last;
				if (!append && !prepend) return;
				const container = content.value;
				if (!container || !await preserveEdgePosition(append ? "next" : "previous")) return;
				if (content.value !== container || props.itemKeys !== items || motion.value === "reduce") return;
				const added = new Set(append ? items.slice(previous.length) : items.slice(0, count));
				for (const item of container.querySelectorAll("[data-scroll-item]")) if (added.has(item.dataset.scrollItem ?? "")) item.animate({ opacity: [0, 1] }, {
					duration: 180,
					easing: "ease-out"
				});
			});
			const canLoad = (0, vendor.bt)(() => props.active && !props.loadingBlocked && !props.refreshing && !refreshingPull.value && !refreshOffset.value);
			const showFooter = (0, vendor.bt)(() => props.hasMore || props.loading || props.error);
			const loadingPage = (0, vendor.Qt)(false);
			const preloadTimer = (0, vendor.at)(checkPreload, () => props.loadInterval ?? 100, { immediate: false });
			let disposed = false;
			(0, vendor.Jt)(() => {
				disposed = true;
			});
			async function requestMore(direction = "next", retry = false) {
				if (!canLoad.value || props.loading || loadingPage.value) return;
				loadingPage.value = true;
				try {
					await (retry ? props.retryLoadMore ?? props.loadMore : props.loadMore)(direction);
				} finally {
					loadingPage.value = false;
					if (!disposed) preloadTimer.start();
				}
			}
			function checkPreload() {
				const element = viewport.value;
				if (!element?.clientHeight || !canLoad.value || props.loading || loadingPage.value) return;
				const pulling = edgePreload.value;
				const direction = pulling === "previous" && props.hasPrevious && !props.previousError ? pulling : pulling === "next" && props.hasMore && !props.error ? pulling : props.preloadDirection;
				if (direction) requestMore(direction);
				else if (!preloadTimer.isPending.value && props.canPreload && props.hasMore && !props.error && element.scrollHeight - element.clientHeight - element.scrollTop <= props.preloadDistance + 1) requestMore();
			}
			(0, vendor.X)(viewport, "scroll", checkPreload, { passive: true });
			(0, vendor.nt)(() => [viewport.value, content.value], checkPreload);
			(0, vendor.Wt)(() => [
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
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("div", {
					ref_key: "viewport",
					ref: viewport,
					class: (0, vendor.nn)(["infinite-scroll", { "is-zoomed": zoomed.value }])
				}, [
					(0, vendor.zt)(_ctx.$slots, "header"),
					((0, vendor.It)(), (0, vendor.St)((0, vendor.Bt)(__props.contentAs ?? "div"), (0, vendor.jt)({
						ref_key: "content",
						ref: content,
						class: "transition-none"
					}, __props.contentAttrs ?? {}, { style: contentStyle.value }), {
						default: (0, vendor.Gt)(() => [
							__props.virtual && _ctx.$slots.virtual ? (0, vendor.zt)(_ctx.$slots, "virtual", {
								viewport: viewport.value,
								preserveEdgePosition
							}, void 0, void 0, 0) : (0, vendor.zt)(_ctx.$slots, "default", {
								viewport: viewport.value,
								preserveEdgePosition
							}, void 0, void 0, 1),
							showFooter.value ? ((0, vendor.It)(), (0, vendor.St)(LoadMoreIndicator_default, {
								key: 2,
								loading: Boolean(__props.loading),
								error: __props.error,
								"show-hint": Boolean(__props.showLoadHint),
								onLoad: _cache[0] || (_cache[0] = ($event) => requestMore()),
								onRetry: _cache[1] || (_cache[1] = ($event) => requestMore("next", true))
							}, null, 8, [
								"loading",
								"error",
								"show-hint"
							])) : (0, vendor.Ct)("", true),
							(0, vendor.zt)(_ctx.$slots, "after-content")
						]),
						_: 3
					}, 16, ["style"])),
					(0, vendor.xt)("div", _hoisted_1$15, [(0, vendor.Dt)(ScrollEdgeIndicator_default, {
						class: "infinite-scroll-refresh",
						offset: (0, vendor.tn)(refreshOffset),
						ready: (0, vendor.tn)(pullReady),
						refreshing: __props.refreshing || refreshingPull.value
					}, null, 8, [
						"offset",
						"ready",
						"refreshing"
					]), (0, vendor.Dt)(ScrollEdgeIndicator_default, {
						class: (0, vendor.nn)(["infinite-scroll-end", __props.endIndicatorClass]),
						offset: (0, vendor.tn)(endOffset),
						edge: "bottom"
					}, null, 8, ["class", "offset"])]),
					(0, vendor.zt)(_ctx.$slots, "after", { pullOffset: (0, vendor.tn)(refreshOffset) })
				], 2);
			};
		}
	});
	var _hoisted_1$14 = {
		key: 0,
		class: "tabular-nums"
	};
	var _hoisted_2$11 = ["aria-labelledby"];
	var _hoisted_3$11 = { class: "gallery-comments-header flex items-center justify-between gap-3 border-b border-solid border-line" };
	var _hoisted_4$8 = ["id"];
	var _hoisted_5$8 = {
		key: 0,
		class: "text-[13px] font-normal text-muted tabular-nums"
	};
	var _hoisted_6$8 = { class: "flex items-center gap-1" };
	var _hoisted_7$8 = ["disabled"];
	var _hoisted_8$7 = {
		key: 0,
		class: "py-3 text-muted",
		role: "status"
	};
	var _hoisted_9$7 = {
		key: 1,
		role: "list",
		class: "m-0 list-none divide-y divide-solid divide-line p-0"
	};
	var _hoisted_10$7 = ["data-scroll-item"];
	var _hoisted_11$7 = { class: "flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5" };
	var _hoisted_12$6 = { class: "font-semibold" };
	var _hoisted_13$6 = {
		key: 0,
		class: "text-[12px] text-muted"
	};
	var _hoisted_14$5 = {
		key: 1,
		class: "ml-auto text-[12px] whitespace-nowrap text-muted tabular-nums"
	};
	var _hoisted_15$4 = { class: "mt-1.5 leading-relaxed whitespace-pre-wrap" };
	var _hoisted_16$4 = ["href", "onClick"];
	var _hoisted_17$4 = {
		key: 2,
		class: "py-5 text-muted"
	};
	var GalleryComments_default = /* @__PURE__ */ (0, vendor.Ot)({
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
			const props = __props;
			const emit = __emit;
			const titleId = (0, vendor.Vt)();
			const dialog = (0, vendor.Ut)("dialog");
			const scroll = (0, vendor.Ut)("scroll");
			const viewport = (0, vendor.bt)(() => scroll.value?.viewport ?? null);
			const trigger = (0, vendor.Ut)("trigger");
			const open = (0, vendor.Qt)(false);
			const loaded = (0, vendor.Qt)();
			const comments = (0, vendor.bt)(() => loaded.value ?? props.comments);
			const fetchedTotal = (0, vendor.Qt)();
			const total = (0, vendor.bt)(() => comments.value?.total ?? fetchedTotal.value);
			const scrollItemKeys = (0, vendor.bt)(() => comments.value?.items.map((comment) => String(comment.id)));
			const loading = (0, vendor.Qt)(false);
			const failed = (0, vendor.Qt)(false);
			const refreshing = (0, vendor.Qt)(false);
			const refreshFailed = (0, vendor.Qt)(false);
			const motion = (0, vendor.tt)();
			const reducedMotion = (0, vendor.bt)(() => motion.value === "reduce");
			const pullBlocked = (0, vendor.bt)(() => !open.value || !props.active || refreshing.value);
			const reachedEnd = (0, vendor.bt)(() => Boolean(comments.value?.items.length && !comments.value.moreHref && !loading.value && !failed.value));
			const { y: scrollY, isScrolling, measure } = (0, vendor.rt)(viewport);
			const closeButton = (0, vendor.Ut)("closeButton");
			let stoppingScroll = false;
			let request;
			const scrollPositions = /* @__PURE__ */ new Map();
			(0, vendor.Wt)([
				() => props.active,
				() => props.galleryHref,
				total
			], async ([active, href, count], _, onCleanup) => {
				if (!active || count !== void 0 || !props.loadCommentTotal) return;
				const controller = new AbortController();
				onCleanup(() => controller.abort());
				try {
					const result = await props.loadCommentTotal(href, controller.signal);
					if (!controller.signal.aborted) fetchedTotal.value = result;
				} catch {}
			}, { immediate: true });
			function saveScrollPosition() {
				if (viewport.value) scrollPositions.set(props.galleryHref, viewport.value.scrollTop);
			}
			function cancelRequest() {
				request?.abort();
				request = void 0;
				loading.value = false;
				failed.value = false;
				refreshing.value = false;
				refreshFailed.value = false;
			}
			function close() {
				saveScrollPosition();
				open.value = false;
				cancelRequest();
			}
			function openLink(event, href) {
				emit("navigate", event, href);
				if (event.defaultPrevented) close();
			}
			async function loadMore() {
				const current = comments.value;
				if (!open.value || !current?.moreHref || request) return;
				const controller = new AbortController();
				request = controller;
				const refresh = failed.value;
				loading.value = true;
				failed.value = false;
				try {
					const result = await props.loadComments(current.moreHref, controller.signal, refresh);
					if (!controller.signal.aborted) loaded.value = {
						items: appendUnique(current.items, result.items, (comment) => comment.id),
						total: result.total ?? current.total,
						moreHref: result.moreHref
					};
				} catch {
					if (!controller.signal.aborted) failed.value = true;
				} finally {
					if (request === controller) {
						request = void 0;
						loading.value = false;
					}
				}
			}
			async function refresh() {
				if (pullBlocked.value) return;
				request?.abort();
				const controller = new AbortController();
				request = controller;
				loading.value = false;
				refreshing.value = true;
				refreshFailed.value = false;
				try {
					const result = await props.refreshComments(props.galleryHref, controller.signal);
					if (controller.signal.aborted) return;
					loaded.value = result;
					failed.value = false;
					viewport.value?.scrollTo({
						top: 0,
						behavior: "instant"
					});
				} catch {
					if (!controller.signal.aborted) refreshFailed.value = true;
				} finally {
					if (request === controller) {
						request = void 0;
						refreshing.value = false;
					}
				}
			}
			async function backToTop() {
				const element = viewport.value;
				if (!element || stoppingScroll) return;
				if (isScrolling.value) {
					stoppingScroll = true;
					await stopScrollMomentum(element);
					stoppingScroll = false;
					if (!open.value || viewport.value !== element) return;
				}
				closeButton.value?.focus({ preventScroll: true });
				element.scrollTo({
					top: 0,
					behavior: reducedMotion.value ? "instant" : "smooth"
				});
			}
			(0, vendor.Wt)(dialog, (element) => {
				if (!element) return;
				element.showModal();
				measure();
				const top = scrollPositions.get(props.galleryHref);
				if (top !== void 0) requestAnimationFrame(() => viewport.value?.scrollTo({
					top,
					behavior: "instant"
				}));
			}, { flush: "post" });
			(0, vendor.Wt)(() => props.comments, () => {
				cancelRequest();
				loaded.value = void 0;
				fetchedTotal.value = void 0;
			});
			(0, vendor.Wt)(() => props.active, (active) => {
				if (!active) {
					dialog.value?.close();
					close();
				}
			}, { flush: "sync" });
			(0, vendor.Nt)(() => {
				dialog.value?.close();
				cancelRequest();
			});
			function restoreFocus() {
				if (!open.value && props.active) trigger.value?.focus({ preventScroll: true });
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [(0, vendor.xt)("button", {
					ref_key: "trigger",
					ref: trigger,
					class: "pill shrink-0 whitespace-nowrap max-[960px]:min-h-[44px]!",
					type: "button",
					"aria-haspopup": "dialog",
					onClick: _cache[0] || (_cache[0] = ($event) => open.value = true)
				}, [
					(0, vendor.Dt)((0, vendor.tn)(vendor.b), {
						size: 15,
						"aria-hidden": "true"
					}),
					_cache[3] || (_cache[3] = (0, vendor.Et)(" 评论", -1)),
					total.value !== void 0 ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_1$14, (0, vendor.in)(total.value), 1)) : (0, vendor.Ct)("", true)
				], 512), (0, vendor.Dt)(vendor.ut, {
					name: "gallery-comments-drawer",
					onAfterLeave: restoreFocus
				}, {
					default: (0, vendor.Gt)(() => [open.value ? ((0, vendor.It)(), (0, vendor.wt)("dialog", {
						key: 0,
						ref_key: "dialog",
						ref: dialog,
						class: "gallery-comments-drawer",
						"aria-labelledby": (0, vendor.tn)(titleId),
						onCancel: (0, vendor._t)(close, ["prevent"]),
						onClick: (0, vendor._t)(close, ["self"]),
						onWheel: _cache[1] || (_cache[1] = (0, vendor._t)(() => {}, ["self", "prevent"])),
						onTouchmove: _cache[2] || (_cache[2] = (0, vendor._t)(() => {}, ["self", "prevent"]))
					}, [(0, vendor.Dt)(InfiniteScroll_default, {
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
						"has-more": Boolean(comments.value?.moreHref),
						error: failed.value ? "评论加载失败。" : void 0,
						"reached-end": reachedEnd.value,
						active: open.value && __props.active,
						"preload-distance": 140,
						"aria-busy": loading.value || refreshing.value
					}, {
						header: (0, vendor.Gt)(() => [(0, vendor.xt)("header", _hoisted_3$11, [(0, vendor.xt)("h2", {
							id: (0, vendor.tn)(titleId),
							class: "flex items-baseline gap-2 text-[18px] font-bold"
						}, [_cache[4] || (_cache[4] = (0, vendor.Et)(" 评论 ", -1)), total.value !== void 0 ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_5$8, (0, vendor.in)(total.value), 1)) : (0, vendor.Ct)("", true)], 8, _hoisted_4$8), (0, vendor.xt)("div", _hoisted_6$8, [(0, vendor.xt)("button", {
							class: "icon-button",
							type: "button",
							"aria-label": "刷新评论",
							title: "刷新评论",
							disabled: refreshing.value,
							onClick: refresh
						}, [refreshing.value ? ((0, vendor.It)(), (0, vendor.St)(LoadingSpinner_default, {
							key: 0,
							size: 18
						})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.h), {
							key: 1,
							size: 18,
							"aria-hidden": "true"
						}))], 8, _hoisted_7$8), (0, vendor.xt)("button", {
							ref_key: "closeButton",
							ref: closeButton,
							class: "icon-button",
							type: "button",
							"aria-label": "关闭评论",
							autofocus: "",
							onClick: close
						}, [(0, vendor.Dt)((0, vendor.tn)(vendor.a), {
							size: 20,
							"aria-hidden": "true"
						})], 512)])])]),
						default: (0, vendor.Gt)(() => [refreshFailed.value ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_8$7, "刷新评论失败，可点击刷新按钮重试。")) : (0, vendor.Ct)("", true), comments.value?.items.length ? ((0, vendor.It)(), (0, vendor.wt)("ul", _hoisted_9$7, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(comments.value.items, (comment) => {
							return (0, vendor.It)(), (0, vendor.wt)("li", {
								key: comment.id,
								class: "py-4 wrap-anywhere",
								"data-scroll-item": comment.id
							}, [(0, vendor.xt)("div", _hoisted_11$7, [
								(0, vendor.xt)("span", _hoisted_12$6, (0, vendor.in)(comment.author || "未知作者"), 1),
								comment.posted ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_13$6, (0, vendor.in)(comment.posted), 1)) : (0, vendor.Ct)("", true),
								comment.score !== void 0 ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_14$5, " 评分 " + (0, vendor.in)(comment.score), 1)) : (0, vendor.Ct)("", true)
							]), (0, vendor.xt)("p", _hoisted_15$4, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(comment.body, (part, index) => {
								return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, { key: index }, [part.href ? ((0, vendor.It)(), (0, vendor.wt)("a", {
									key: 0,
									class: "gallery-comment-link",
									href: part.href,
									onClick: ($event) => openLink($event, part.href)
								}, (0, vendor.in)(part.text), 9, _hoisted_16$4)) : ((0, vendor.It)(), (0, vendor.wt)(vendor.vt, { key: 1 }, [(0, vendor.Et)((0, vendor.in)(part.text), 1)], 64))], 64);
							}), 128))])], 8, _hoisted_10$7);
						}), 128))])) : !comments.value?.moreHref ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_17$4, (0, vendor.in)(comments.value ? "暂无评论" : "无法读取评论。"), 1)) : (0, vendor.Ct)("", true)]),
						after: (0, vendor.Gt)(() => [(0, vendor.Dt)(BackToTopButton_default, {
							visible: (0, vendor.tn)(scrollY) > 1,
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
					])], 40, _hoisted_2$11)) : (0, vendor.Ct)("", true)]),
					_: 1
				})], 64);
			};
		}
	});
	var _hoisted_1$13 = {
		key: 0,
		class: "col-span-full basis-full text-[13px] text-muted",
		role: "status"
	};
	var GalleryFavoriteButton_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "GalleryFavoriteButton",
		props: {
			page: {},
			favorite: {},
			updateFavorite: { type: Function }
		},
		setup(__props) {
			const props = __props;
			const busy = (0, vendor.Qt)(false);
			const message = (0, vendor.Qt)("");
			async function changeFavorite(event) {
				if (!isPrimaryClick(event)) return;
				if (busy.value) {
					event.preventDefault();
					return;
				}
				const { page, favorite } = props;
				message.value = "";
				busy.value = true;
				try {
					if (favorite && "href" in favorite) {
						const popup = window.open(favorite.href, "_blank", "popup,width=675,height=415");
						if (!popup) return;
						event.preventDefault();
						await new Promise((resolve) => {
							const timer = window.setInterval(() => {
								if (!popup.closed) return;
								window.clearInterval(timer);
								resolve();
							}, 400);
						});
					}
					const updated = await props.updateFavorite(page);
					if (!favorite) return;
					if (updated.saved !== favorite.saved) message.value = updated.saved ? "已加入收藏夹" : "已取消收藏";
					else if ("submit" in favorite) message.value = "站点未更新收藏状态，请重试。";
				} catch (error) {
					message.value = error instanceof Error ? error.message : "收藏操作失败，请重试。";
				} finally {
					busy.value = false;
				}
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [(0, vendor.Dt)(ActionButton_default, {
					class: "favorite-button",
					href: __props.favorite && "href" in __props.favorite ? __props.favorite.href : void 0,
					target: __props.favorite && "href" in __props.favorite ? "_blank" : void 0,
					rel: __props.favorite && "href" in __props.favorite ? "noopener" : void 0,
					disabled: busy.value && (!__props.favorite || "submit" in __props.favorite) ? true : void 0,
					"aria-busy": busy.value,
					title: __props.favorite?.saved ? "href" in __props.favorite ? "管理收藏" : "取消收藏" : void 0,
					onClick: changeFavorite
				}, {
					default: (0, vendor.Gt)(() => [busy.value ? ((0, vendor.It)(), (0, vendor.St)(LoadingSpinner_default, {
						key: 0,
						size: 17,
						"aria-hidden": "true"
					})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.D), {
						key: 1,
						size: 17,
						fill: __props.favorite?.saved ? "currentColor" : "none",
						"aria-hidden": "true"
					}, null, 8, ["fill"])), (0, vendor.Et)(" " + (0, vendor.in)(!__props.favorite ? "查看收藏状态" : __props.favorite.saved ? "href" in __props.favorite ? "已收藏" : "取消收藏" : "加入收藏"), 1)]),
					_: 1
				}, 8, [
					"href",
					"target",
					"rel",
					"disabled",
					"aria-busy",
					"title"
				]), message.value ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_1$13, (0, vendor.in)(message.value), 1)) : (0, vendor.Ct)("", true)], 64);
			};
		}
	});
	var _hoisted_1$12 = ["src"];
	var _hoisted_2$10 = ["src", "loading"];
	var _hoisted_3$10 = {
		key: 2,
		class: "muted grid h-full place-items-center"
	};
	var ThumbnailTile_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "ThumbnailTile",
		props: {
			thumb: {},
			fill: { type: Boolean }
		},
		setup(__props) {
			const props = __props;
			const tile = (0, vendor.Ut)("tile");
			const { width, height } = (0, vendor.Y)(tile);
			const { source, loaded, failed } = useGalleryImage(() => props.thumb.image, tile, () => Boolean(props.fill), () => props.thumb.galleryPageHref);
			const crop = (0, vendor.bt)(() => {
				const sprite = props.thumb.sprite;
				if (!sprite) return;
				const scale = Math.min(width.value / sprite.width, height.value / sprite.height);
				return {
					width: sprite.width + "px",
					height: sprite.height + "px",
					left: (width.value - sprite.width * scale) / 2 + "px",
					top: (height.value - sprite.height * scale) / 2 + "px",
					transform: "scale(" + scale + ")"
				};
			});
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("div", {
					ref_key: "tile",
					ref: tile,
					class: (0, vendor.nn)(["thumbnail-image relative overflow-hidden bg-panel", __props.fill ? "size-full" : "aspect-[4/5]"])
				}, [crop.value ? ((0, vendor.It)(), (0, vendor.wt)("span", {
					key: 0,
					class: "thumbnail-sprite absolute origin-top-left overflow-hidden",
					style: (0, vendor.rn)(crop.value)
				}, [(0, vendor.tn)(source) && __props.thumb.sprite ? ((0, vendor.It)(), (0, vendor.wt)("img", {
					key: 0,
					class: "absolute max-w-none",
					src: (0, vendor.tn)(source),
					style: (0, vendor.rn)({
						left: __props.thumb.sprite.x + "px",
						top: __props.thumb.sprite.y + "px"
					}),
					alt: "",
					decoding: "async",
					onLoad: _cache[0] || (_cache[0] = (...args) => (0, vendor.tn)(loaded) && (0, vendor.tn)(loaded)(...args)),
					onError: _cache[1] || (_cache[1] = (...args) => (0, vendor.tn)(failed) && (0, vendor.tn)(failed)(...args))
				}, null, 44, _hoisted_1$12)) : (0, vendor.Ct)("", true)], 4)) : __props.thumb.image ? ((0, vendor.It)(), (0, vendor.wt)("img", {
					key: 1,
					class: "size-full object-contain",
					src: (0, vendor.tn)(source),
					alt: "",
					loading: __props.fill ? "eager" : "lazy",
					decoding: "async",
					onLoad: _cache[2] || (_cache[2] = (...args) => (0, vendor.tn)(loaded) && (0, vendor.tn)(loaded)(...args)),
					onError: _cache[3] || (_cache[3] = (...args) => (0, vendor.tn)(failed) && (0, vendor.tn)(failed)(...args))
				}, null, 40, _hoisted_2$10)) : ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_3$10, (0, vendor.in)(__props.thumb.index), 1))], 2);
			};
		}
	});
	var _hoisted_1$11 = { class: "detail-copy" };
	var _hoisted_2$9 = { class: "category" };
	var _hoisted_3$9 = { key: 0 };
	var _hoisted_4$7 = {
		key: 0,
		class: "subtitle"
	};
	var _hoisted_5$7 = {
		key: 1,
		class: "details-grid"
	};
	var _hoisted_6$7 = { class: "detail-media" };
	var _hoisted_7$7 = {
		key: 0,
		class: "detail-cover"
	};
	var _hoisted_8$6 = { class: "reading-actions detail-actions" };
	var _hoisted_9$6 = {
		key: 0,
		class: "detail-tag-groups",
		"aria-label": "画廊标签"
	};
	var _hoisted_10$6 = { class: "section-title flex items-center justify-between gap-2" };
	var _hoisted_11$6 = { class: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5" };
	var _hoisted_12$5 = ["id"];
	var _hoisted_13$5 = {
		key: 0,
		class: "count whitespace-nowrap"
	};
	var _hoisted_14$4 = [
		"aria-posinset",
		"aria-setsize",
		"data-gallery-href",
		"data-scroll-item"
	];
	var _hoisted_15$3 = [
		"href",
		"aria-label",
		"onClick"
	];
	var _hoisted_16$3 = { class: "thumbnail-number block p-1 text-[12px] tabular-nums" };
	var _hoisted_17$3 = {
		key: 1,
		class: "empty"
	};
	var GalleryDetail_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "GalleryDetail",
		props: {
			page: {},
			galleryProgress: {},
			galleryReadHref: {},
			savedForLater: { type: Boolean },
			bookmarksBusy: { type: Boolean },
			activeTag: {},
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
			const props = __props;
			const tags = useTagDirectoryStore();
			const thumbnailsHeading = (0, vendor.Vt)();
			provideGalleryResizePosition();
			function estimateThumbnailRowSize(_items, width) {
				return Math.max(0, width - 2) * 1.25 + 28;
			}
			const emit = __emit;
			const metadata = (0, vendor.bt)(() => {
				const gallery = props.page;
				return [
					{
						label: "语言",
						value: gallery.language
					},
					{
						label: "上传者",
						value: gallery.uploader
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
			const tagGroupLabels = /* @__PURE__ */ new Map([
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
			const galleryTagGroups = (0, vendor.bt)(() => {
				const gallery = props.page;
				const groups = /* @__PURE__ */ new Map();
				for (const tag of gallery.tags) {
					const tags = groups.get(tag.namespace);
					if (tags) tags.push(tag);
					else groups.set(tag.namespace, [tag]);
				}
				return Array.from(groups, ([namespace, tags]) => ({
					namespace,
					label: namespace ? tagGroupLabels.get(namespace) ?? namespace : "未分类",
					tags
				}));
			});
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [
					(0, vendor.xt)("section", { class: (0, vendor.nn)(["detail", { "detail-with-cover": __props.page.cover }]) }, [
						(0, vendor.xt)("div", _hoisted_1$11, [
							(0, vendor.xt)("p", _hoisted_2$9, [(0, vendor.Et)((0, vendor.in)(__props.page.category), 1), __props.page.pages ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_3$9, " / " + (0, vendor.in)(__props.page.pages) + " 页", 1)) : (0, vendor.Ct)("", true)]),
							(0, vendor.xt)("h1", null, (0, vendor.in)(__props.page.title), 1),
							__props.page.subtitle && __props.page.subtitle !== __props.page.title ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_4$7, (0, vendor.in)(__props.page.subtitle), 1)) : (0, vendor.Ct)("", true),
							metadata.value.length ? ((0, vendor.It)(), (0, vendor.wt)("dl", _hoisted_5$7, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(metadata.value, (item) => {
								return (0, vendor.It)(), (0, vendor.wt)("div", { key: item.label }, [(0, vendor.xt)("dt", null, (0, vendor.in)(item.label), 1), (0, vendor.xt)("dd", null, (0, vendor.in)(item.value), 1)]);
							}), 128))])) : (0, vendor.Ct)("", true)
						]),
						(0, vendor.xt)("div", _hoisted_6$7, [__props.page.cover ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_7$7, [(0, vendor.Dt)(GalleryCover_default, { image: __props.page.cover }, null, 8, ["image"])])) : (0, vendor.Ct)("", true), (0, vendor.xt)("div", _hoisted_8$6, [
							__props.galleryProgress ? ((0, vendor.It)(), (0, vendor.St)(ActionButton_default, {
								key: 0,
								variant: "primary",
								href: __props.galleryProgress.href,
								onClick: _cache[0] || (_cache[0] = ($event) => emit("navigate", $event, __props.galleryProgress.href))
							}, {
								default: (0, vendor.Gt)(() => [(0, vendor.Et)(" 从第 " + (0, vendor.in)(__props.galleryProgress.index) + " 页开始阅读 ", 1), (0, vendor.Dt)((0, vendor.tn)(vendor.G), {
									size: 17,
									"aria-hidden": "true"
								})]),
								_: 1
							}, 8, ["href"])) : (0, vendor.Ct)("", true),
							__props.galleryReadHref || __props.galleryProgress ? ((0, vendor.It)(), (0, vendor.St)(ActionButton_default, {
								key: 1,
								variant: __props.galleryProgress ? "secondary" : "primary",
								href: __props.galleryReadHref,
								onClick: _cache[1] || (_cache[1] = ($event) => emit("startReading", $event))
							}, {
								default: (0, vendor.Gt)(() => [(0, vendor.Et)((0, vendor.in)(__props.galleryProgress ? "从头开始阅读" : "进入阅读") + " ", 1), (0, vendor.Dt)((0, vendor.tn)(vendor.G), {
									size: 17,
									"aria-hidden": "true"
								})]),
								_: 1
							}, 8, ["variant", "href"])) : (0, vendor.Ct)("", true),
							(0, vendor.Dt)(BookmarkButton_default, {
								saved: __props.savedForLater,
								busy: __props.bookmarksBusy,
								onToggle: _cache[2] || (_cache[2] = ($event) => emit("toggleBookmark", $event))
							}, null, 8, ["saved", "busy"]),
							__props.page.favorite || __props.page.favoriteNeedsRefresh ? ((0, vendor.It)(), (0, vendor.St)(GalleryFavoriteButton_default, {
								key: __props.page.href,
								page: __props.page,
								favorite: __props.page.favorite,
								"update-favorite": __props.updateFavorite
							}, null, 8, [
								"page",
								"favorite",
								"update-favorite"
							])) : (0, vendor.Ct)("", true)
						])]),
						galleryTagGroups.value.length ? ((0, vendor.It)(), (0, vendor.wt)("dl", _hoisted_9$6, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(galleryTagGroups.value, (group) => {
							return (0, vendor.It)(), (0, vendor.wt)("div", {
								key: group.namespace ?? "",
								class: "detail-tag-group"
							}, [(0, vendor.xt)("dt", null, (0, vendor.in)(group.label), 1), (0, vendor.xt)("dd", null, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(group.tags, (tag) => {
								return (0, vendor.It)(), (0, vendor.St)((0, vendor.Bt)(tag.href ? "a" : "span"), {
									key: tag.key ?? tag.href ?? tag.label,
									class: "pill",
									href: tag.href,
									title: tag.key ?? tag.label,
									"aria-haspopup": tag.href && tag.searchTerm ? "dialog" : void 0,
									"aria-expanded": tag.href && tag.searchTerm ? __props.activeTag === tag : void 0,
									"aria-controls": __props.activeTag === tag ? "gallery-tag-search" : void 0,
									onClick: ($event) => emit("tag", $event, tag)
								}, {
									default: (0, vendor.Gt)(() => [(0, vendor.Et)((0, vendor.in)(tag.key && (0, vendor.tn)(tags).translate?.(tag.key) || tag.label), 1)]),
									_: 2
								}, 1032, [
									"href",
									"title",
									"aria-haspopup",
									"aria-expanded",
									"aria-controls",
									"onClick"
								]);
							}), 128))])]);
						}), 128))])) : (0, vendor.Ct)("", true)
					], 2),
					(0, vendor.xt)("div", _hoisted_10$6, [(0, vendor.xt)("div", _hoisted_11$6, [(0, vendor.xt)("h2", { id: (0, vendor.tn)(thumbnailsHeading) }, "页面缩略图", 8, _hoisted_12$5), __props.page.thumbnails.length ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_13$5, (0, vendor.in)(__props.page.thumbnails[0]?.index) + "–" + (0, vendor.in)(__props.page.thumbnails.at(-1)?.index) + " 页 ", 1)) : (0, vendor.Ct)("", true)]), ((0, vendor.It)(), (0, vendor.St)(GalleryComments_default, {
						key: __props.page.href,
						"gallery-href": __props.page.href,
						comments: __props.page.comments,
						active: __props.active,
						"load-comments": __props.loadComments,
						"refresh-comments": __props.refreshComments,
						"load-comment-total": __props.loadCommentTotal,
						onNavigate: _cache[3] || (_cache[3] = (event, href) => emit("openCommentLink", event, href))
					}, null, 8, [
						"gallery-href",
						"comments",
						"active",
						"load-comments",
						"refresh-comments",
						"load-comment-total"
					]))]),
					__props.page.thumbnails.length ? ((0, vendor.It)(), (0, vendor.St)(GalleryRows_default, {
						key: __props.page.href,
						class: "thumbnails",
						group: "thumbnails",
						"aria-labelledby": (0, vendor.tn)(thumbnailsHeading),
						items: __props.page.thumbnails,
						"estimate-row-size": estimateThumbnailRowSize
					}, {
						default: (0, vendor.Gt)(({ item: thumb, position }) => [(0, vendor.xt)("div", {
							role: "listitem",
							"aria-posinset": position,
							"aria-setsize": __props.page.thumbnails.length,
							"data-gallery-href": thumb.href,
							"data-scroll-item": thumb.href
						}, [(0, vendor.xt)("a", {
							href: thumb.href,
							class: "thumbnail",
							"aria-label": "阅读第 " + thumb.index + " 页",
							onClick: ($event) => emit("navigate", $event, thumb.href)
						}, [(0, vendor.Dt)(ThumbnailTile_default, { thumb }, null, 8, ["thumb"]), (0, vendor.xt)("span", _hoisted_16$3, (0, vendor.in)(thumb.index), 1)], 8, _hoisted_15$3)], 8, _hoisted_14$4)]),
						_: 1
					}, 8, ["aria-labelledby", "items"])) : ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_17$3, "没有可用的页面缩略图。"))
				], 64);
			};
		}
	});
	function useReaderPreviews(frames, visible, loadThumbnails) {
		const previews = (0, vendor.Zt)(/* @__PURE__ */ new Map());
		const loadedImages = (0, vendor.Zt)(/* @__PURE__ */ new Map());
		const attempted = /* @__PURE__ */ new Set();
		let request;
		const { start: schedule, stop } = (0, vendor.at)(loadNext, 120, { immediate: false });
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
		async function loadNext() {
			if (!visible.value || request) return;
			const frame = frames.value.find((frame) => !isLoaded(frame) && !previews.get(frame.chapter)?.has(frame.index) && !attempted.has(frame.href));
			if (!frame) return;
			const controller = new AbortController();
			request = controller;
			try {
				const items = await loadThumbnails(frame.chapter, frame.index, controller.signal);
				if (!controller.signal.aborted) {
					const batch = new Map(previews.get(frame.chapter));
					for (const item of items) if (item.image) batch.set(item.index, item);
					previews.set(frame.chapter, batch);
					attempted.add(frame.href);
				}
			} catch {
				if (!controller.signal.aborted) {
					for (const candidate of frames.value) if (candidate.chapter === frame.chapter) attempted.add(candidate.href);
					attempted.add(frame.href);
				}
			} finally {
				if (request === controller) {
					request = void 0;
					if (visible.value) schedule();
				}
			}
		}
		function cancel() {
			stop();
			request?.abort();
			request = void 0;
		}
		(0, vendor.Wt)([frames, visible], ([, active]) => {
			if (active) schedule();
			else cancel();
		}, {
			immediate: true,
			flush: "post"
		});
		(0, vendor.Jt)(cancel);
		return {
			isLoaded,
			previewFor,
			markLoaded,
			markFailed
		};
	}
	function useReaderScrollPosition(props, framesElement, viewportState, layout, updateGeometry, showPage) {
		const { endSpace, seekingPage, restoringPage, edgeTranslation } = viewportState;
		const { slots, virtualizer, rendered } = layout;
		function findPage(container, chapter, index) {
			return container.querySelector(`[data-reader-chapter="${chapter}"][data-reader-index="${index}"]`);
		}
		function captureHistoryAnchor(chapter, index) {
			const viewport = props.viewport;
			const container = framesElement.value;
			const frame = props.frames.find((frame) => frame.chapter === chapter && frame.index === index);
			if (!viewport || !container || !frame) return;
			const bounds = findPage(container, chapter, index)?.getBoundingClientRect();
			const line = viewport.getBoundingClientRect().top + Math.floor(viewport.clientHeight / 3);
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
			const bounds = target.getBoundingClientRect();
			const viewportBounds = viewport.getBoundingClientRect();
			const line = Math.floor(viewport.clientHeight / 3);
			const headerHeight = viewport.querySelector(".masthead")?.offsetHeight ?? 0;
			const offset = anchor?.progress === void 0 ? Math.min(line, Math.max(headerHeight + 8, line - bounds.height / 2)) : line - bounds.height * anchor.progress;
			const position = bounds.top - viewportBounds.top + viewport.scrollTop - (anchor ? edgeTranslation(container) : 0);
			return anchor?.atStart ? 0 : Math.max(0, Math.round(position - offset));
		}
		async function waitForPage(container, chapter, index, signal, anchor) {
			if (anchor) updateGeometry();
			await (0, vendor.Mt)();
			let target = findPage(container, chapter, index);
			if (anchor && !target && !signal.aborted) {
				await afterRenderedFrame();
				target = findPage(container, chapter, index);
			}
			return target;
		}
		async function scrollToPage(chapter, index, signal, anchor) {
			const viewport = props.viewport;
			const container = framesElement.value;
			const frame = props.frames.find((frame) => frame.chapter === chapter && frame.index === index && (!anchor || anchor.href === frame.href));
			if (!viewport || !container || !frame || signal.aborted) return false;
			const request = { href: frame.href };
			seekingPage.value = request;
			restoringPage.value = void 0;
			try {
				const target = await waitForPage(container, chapter, index, signal, anchor);
				if (!target || signal.aborted) return false;
				const top = targetScrollTop(target, viewport, container, anchor);
				const extra = Math.ceil(top - (viewport.scrollHeight - viewport.clientHeight));
				if (extra > 0) {
					endSpace.value += extra;
					await (0, vendor.Mt)();
				}
				if (signal.aborted) return false;
				if (anchor) {
					viewportState.invalidateScrollWrites();
					viewport.scrollTo({
						top,
						behavior: "instant"
					});
				} else virtualizer.value.scrollToOffset(top, { behavior: "instant" });
				return true;
			} finally {
				if (seekingPage.value === request) seekingPage.value = void 0;
			}
		}
		function restoreHistoryAnchor(anchor, signal) {
			if (!signal.aborted && anchor.imageSizes.size) layout.restoreImageSizes(anchor.imageSizes);
			return scrollToPage(anchor.chapter, anchor.index, signal, anchor);
		}
		(0, vendor.Wt)([
			() => props.scrollTop,
			() => props.trackPosition,
			rendered
		], () => {
			const viewport = props.viewport;
			if (!viewport || !props.trackPosition || seekingPage.value || restoringPage.value) return;
			const line = Math.floor(viewport.clientHeight / 3) + viewport.scrollTop;
			const item = virtualizer.value.getVirtualItems().find(({ start, end }) => end > line && start < line + 24);
			const slot = item && slots.value[item.index];
			const frame = slot && "frame" in slot ? slot.frame : void 0;
			if (frame) showPage(frame.chapter, frame.index);
		}, { flush: "post" });
		return {
			scrollToPage,
			captureHistoryAnchor,
			restoreHistoryAnchor
		};
	}
	function useReaderViewport(props, framesElement, heightProbe, fitWidth) {
		const geometry = (0, vendor.Qt)({
			width: 0,
			maxHeight: 0,
			viewportHeight: 0,
			offset: 0,
			widthMode: false
		});
		const endSpace = (0, vendor.Qt)(0);
		const seekingPage = (0, vendor.Qt)();
		const restoringPage = (0, vendor.Qt)();
		const prepending = (0, vendor.Qt)(false);
		let scrollWrite = 0;
		let savedResize;
		function invalidateScrollWrites() {
			scrollWrite += 1;
		}
		function edgeTranslation(container) {
			const transform = container.closest("main")?.style.transform;
			return transform ? new DOMMatrixReadOnly(transform).m42 : 0;
		}
		const writeScroll = (offset, options, instance) => {
			const viewport = instance.scrollElement;
			if (!viewport) return;
			const write = ++scrollWrite;
			const apply = () => {
				if (write !== scrollWrite || props.viewport !== viewport) return;
				const before = viewport.scrollTop;
				(0, vendor.i)(offset, options, instance);
				if (savedResize && Math.abs(before - savedResize.scrollTop) <= 1) savedResize.scrollTop = viewport.scrollTop;
			};
			if (options.behavior === void 0 || options.adjustments !== void 0) queueMicrotask(() => void (0, vendor.Mt)(apply));
			else apply();
		};
		function observe(layout) {
			const { slots, virtualizer } = layout;
			const restoreAfterResize = (0, vendor.it)(restorePosition, 80);
			restoreOnPrepend();
			(0, vendor.X)(() => props.viewport, "scroll", () => {
				const viewport = props.viewport;
				if (!viewport || !savedResize || restoringPage.value) return;
				const lastTop = savedResize.scrollTop;
				const clampedTop = Math.min(lastTop, Math.max(0, viewport.scrollHeight - viewport.clientHeight));
				if (Math.abs(viewport.scrollTop - lastTop) > 1 && Math.abs(viewport.scrollTop - clampedTop) > 1) savedResize = void 0;
			}, { passive: true });
			(0, vendor.Wt)([
				() => props.returningToTop,
				seekingPage,
				restoringPage
			], ([returning, seeking, restoring]) => {
				if (returning || seeking) savedResize = void 0;
				virtualizer.value.shouldAdjustScrollPositionOnItemSizeChange = returning || seeking || restoring ? () => false : void 0;
			}, {
				immediate: true,
				flush: "sync"
			});
			(0, vendor.Wt)([
				framesElement,
				() => props.viewport,
				() => props.loadPreviousFailure,
				fitWidth
			], updateGeometry, { flush: "post" });
			let resizeFrame = 0;
			(0, vendor.nt)(() => [
				props.viewport,
				framesElement.value,
				framesElement.value?.closest("main")
			], () => {
				cancelAnimationFrame(resizeFrame);
				resizeFrame = requestAnimationFrame(updateGeometry);
			});
			(0, vendor.Jt)(() => {
				invalidateScrollWrites();
				cancelAnimationFrame(resizeFrame);
				restoringPage.value = void 0;
			});
			(0, vendor.Wt)([
				() => geometry.value.width,
				() => geometry.value.maxHeight,
				() => geometry.value.widthMode
			], () => {
				virtualizer.value.measure();
			}, { flush: "post" });
			function updateGeometry() {
				const container = framesElement.value;
				const viewport = props.viewport;
				const probe = heightProbe.value;
				if (!container || !viewport || !probe || !container.clientWidth) return;
				const bounds = container.getBoundingClientRect();
				const width = bounds.width;
				const viewportHeight = viewport.clientHeight;
				const maxHeight = Number.parseFloat(getComputedStyle(probe).maxHeight) || Math.max(360, viewportHeight * .69);
				const offset = bounds.top - viewport.getBoundingClientRect().top + viewport.scrollTop - edgeTranslation(container);
				const widthMode = fitWidth.value;
				const previous = geometry.value;
				const reflow = width !== previous.width || maxHeight !== previous.maxHeight || viewportHeight !== previous.viewportHeight || widthMode !== previous.widthMode;
				const restoring = restoringPage.value;
				const anchor = reflow && previous.width && props.trackPosition && !props.returningToTop && !seekingPage.value ? restoring ?? savedResize?.anchor ?? captureResizeAnchor(viewport) : void 0;
				const request = anchor && { ...anchor };
				if (request) restoringPage.value = request;
				if (reflow || Math.abs(offset - previous.offset) > .5) geometry.value = {
					width,
					maxHeight,
					viewportHeight,
					offset,
					widthMode
				};
				if (request) restoreAfterResize(viewport, container, request);
			}
			function captureResizeAnchor(viewport) {
				if (viewport.scrollTop <= 1) return;
				const line = viewport.scrollTop + Math.floor(geometry.value.viewportHeight / 3);
				const row = virtualizer.value.getVirtualItemForOffset(line);
				const slot = row && slots.value[row.index];
				const frame = slot && "frame" in slot ? slot.frame : void 0;
				if (row && frame) return {
					href: frame.href,
					progress: Math.max(0, Math.min(1, (line - row.start) / row.size))
				};
			}
			function restoreOnPrepend() {
				(0, vendor.Wt)(() => slots.value[0]?.key, (first, previous) => {
					if (!previous || !first || !slots.value.some((slot) => slot.key === previous)) return;
					const viewport = props.viewport;
					const container = framesElement.value;
					const main = container?.closest("main");
					if (viewport && container && main) {
						const bottom = container.getBoundingClientRect().bottom - edgeTranslation(container) + endSpace.value + parseFloat(getComputedStyle(main).paddingBottom);
						const unused = viewport.getBoundingClientRect().bottom - bottom;
						if (unused > 0) endSpace.value += Math.ceil(unused);
					}
					prepending.value = true;
					(0, vendor.Mt)(() => prepending.value = false);
				}, { flush: "sync" });
			}
			async function restorePosition(viewport, container, request) {
				await afterRenderedFrame();
				if (restoringPage.value !== request) return;
				const index = props.frames.findIndex((frame) => frame.href === request.href);
				const target = container.querySelector(`[data-index="${index}"]`);
				if (target && props.trackPosition && !props.returningToTop && !seekingPage.value) {
					const bounds = target.getBoundingClientRect();
					const offset = Math.floor(viewport.clientHeight / 3) - Math.min(Math.max(0, bounds.height - 1), bounds.height * request.progress);
					const top = bounds.top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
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
		const { geometry, seekingPage, restoringPage, prepending, writeScroll } = viewport;
		const gap = 18;
		const minHeight = 180;
		const focusedPage = (0, vendor.Qt)();
		const imageSizes = (0, vendor.Zt)(/* @__PURE__ */ new Map());
		const entryPage = props.frames[0]?.href;
		const headBuffer = (0, vendor.bt)(() => props.frames[0]?.href !== entryPage ? props.buffer.head : []);
		const slots = (0, vendor.bt)(() => [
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
			const size = dimensions(frame);
			const ratio = size.width && size.height ? size.height / size.width : 1.4;
			const scaled = widthMode ? width * ratio : Math.min(maxHeight, Math.min(width, size.width || width) * ratio);
			return Math.max(minHeight, scaled);
		}
		const virtualizer = createVirtualizer();
		const totalHeight = (0, vendor.bt)(() => virtualizer.value.getTotalSize());
		const rendered = (0, vendor.bt)(() => {
			const { offset } = geometry.value;
			return virtualizer.value.getVirtualItems().flatMap((item) => {
				const slot = slots.value[item.index];
				if (!slot || !("frame" in slot)) return [];
				const { frame, position } = slot;
				const size = dimensions(frame);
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
		const renderedBuffer = (0, vendor.bt)(() => virtualizer.value.getVirtualItems().flatMap((item) => {
			const slot = slots.value[item.index];
			if (!slot || "frame" in slot) return [];
			return [{
				key: slot.key,
				top: item.start - geometry.value.offset,
				height: item.size
			}];
		}));
		function createVirtualizer() {
			const rangeExtractor = (0, vendor.bt)(() => {
				const retained = [focusedPage.value, (seekingPage.value ?? restoringPage.value)?.href].filter(Boolean).map((href) => slots.value.findIndex((slot) => "frame" in slot && slot.frame.href === href));
				const pagesBehind = props.preloadPaused ? 0 : props.pagesBehind;
				const pagesAhead = props.preloadPaused ? 0 : props.pagesAhead;
				return ({ startIndex, endIndex, count }) => {
					const start = Math.max(0, startIndex - pagesBehind);
					const end = Math.min(count - 1, endIndex + pagesAhead);
					const range = Array.from({ length: end - start + 1 }, (_, index) => start + index);
					for (const index of retained) if (index >= 0 && (index < start || index > end) && !range.includes(index)) range.push(index);
					return range.sort((a, b) => a - b);
				};
			});
			return (0, vendor.n)((0, vendor.bt)(() => {
				const rows = slots.value;
				const { width, maxHeight, offset, widthMode, viewportHeight } = geometry.value;
				return {
					count: rows.length,
					enabled: width > 0,
					anchorTo: prepending.value ? "end" : "start",
					getScrollElement: () => props.viewport,
					getItemKey: (position) => rows[position]?.key ?? position,
					estimateSize: (position) => {
						const row = rows[position];
						return row && "frame" in row ? estimateHeight(row.frame, width, maxHeight, widthMode) : Math.max(minHeight, maxHeight / 2, viewportHeight / 2);
					},
					gap,
					paddingEnd: gap,
					scrollMargin: offset,
					scrollToFn: writeScroll,
					rangeExtractor: rangeExtractor.value,
					useAnimationFrameWithResizeObserver: true
				};
			}));
		}
		function recordImageSize(position, url, event) {
			const image = event.target;
			if (!(image instanceof HTMLImageElement) || !image.naturalWidth || !image.naturalHeight) return;
			const frame = props.frames[position];
			if (frame?.image !== url) return;
			const previous = dimensions(frame);
			if (previous.width === image.naturalWidth && previous.height === image.naturalHeight) return;
			props.preserveEdgePosition();
			imageSizes.set(url, {
				width: image.naturalWidth,
				height: image.naturalHeight
			});
			const { width, maxHeight, widthMode } = geometry.value;
			virtualizer.value.resizeItem(position + headBuffer.value.length, estimateHeight(frame, width, maxHeight, widthMode));
		}
		function snapshotImageSizes() {
			return new Map(imageSizes);
		}
		function restoreImageSizes(sizes) {
			for (const [url, size] of sizes) imageSizes.set(url, size);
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
		const viewport = useReaderViewport(props, framesElement, heightProbe, fitWidth);
		const layout = useReaderVirtualLayout(props, viewport);
		const { updateGeometry } = viewport.observe(layout);
		const position = useReaderScrollPosition(props, framesElement, viewport, layout, updateGeometry, showPage);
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
	var _hoisted_1$10 = ["src"];
	var ReaderFrameImage_default = /* @__PURE__ */ (0, vendor.Ot)({
		inheritAttrs: false,
		__name: "ReaderFrameImage",
		props: {
			frame: {},
			loadImage: { type: Function }
		},
		emits: ["load", "error"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const source = (0, vendor.Qt)("");
			const showPreview = (0, vendor.Qt)(false);
			let cacheImage;
			(0, vendor.Wt)([
				() => props.frame.href,
				() => props.frame.image,
				() => props.frame.originalHref,
				() => props.loadImage
			], (_, __, onCleanup) => {
				const { frame, loadImage } = props;
				cacheImage = void 0;
				showPreview.value = !loadImage;
				if (!loadImage) {
					source.value = frame.image;
					return;
				}
				source.value = "";
				const request = new AbortController();
				let objectUrl;
				onCleanup(() => {
					request.abort();
					if (objectUrl) URL.revokeObjectURL(objectUrl);
				});
				loadImage(frame, request.signal, () => {
					showPreview.value = true;
				}).catch(() => void 0).then((result) => {
					if (request.signal.aborted) return;
					objectUrl = result && URL.createObjectURL(result.image);
					cacheImage = result?.cache;
					if (!objectUrl) showPreview.value = true;
					source.value = objectUrl ?? frame.image;
				});
			}, { immediate: true });
			function imageLoaded(event) {
				cacheImage?.();
				cacheImage = void 0;
				emit("load", event);
			}
			function imageFailed(event) {
				cacheImage = void 0;
				if (source.value !== props.frame.image) {
					showPreview.value = true;
					source.value = props.frame.image;
				} else emit("error", event);
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [showPreview.value ? (0, vendor.zt)(_ctx.$slots, "preview", {}, void 0, void 0, 0) : (0, vendor.Ct)("", true), source.value ? ((0, vendor.It)(), (0, vendor.wt)("img", (0, vendor.jt)({ key: 1 }, _ctx.$attrs, {
					src: source.value,
					onLoad: imageLoaded,
					onError: imageFailed
				}), null, 16, _hoisted_1$10)) : (0, vendor.Ct)("", true)], 64);
			};
		}
	});
	var _hoisted_1$9 = { class: "sr-only" };
	var _hoisted_2$8 = {
		key: 0,
		class: "reader-previous-error infinite-error",
		role: "status"
	};
	var _hoisted_3$8 = ["disabled"];
	var _hoisted_4$6 = [
		"data-index",
		"data-reader-href",
		"data-scroll-item",
		"data-reader-chapter",
		"data-reader-index",
		"onFocusin"
	];
	var _hoisted_5$6 = {
		key: 2,
		class: "empty frame-error relative mx-4 mt-4 self-start"
	};
	var _hoisted_6$6 = { role: "status" };
	var _hoisted_7$6 = { class: "flex flex-wrap gap-x-2" };
	var _hoisted_8$5 = ["onClick"];
	var _hoisted_9$5 = ["onClick"];
	var _hoisted_10$5 = ["href"];
	var _hoisted_11$5 = {
		key: 3,
		class: "pointer-events-none absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-surface text-ink shadow-sm",
		role: "status"
	};
	var _hoisted_12$4 = { class: "sr-only" };
	var _hoisted_13$4 = { class: "reader-page-label absolute right-2.5 bottom-2.5 rounded-md bg-[#101010d9] px-[7px] py-[3px] text-[11px] text-white tabular-nums" };
	var ReaderPages_default = /* @__PURE__ */ (0, vendor.Ot)({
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
			const props = __props;
			const emit = __emit;
			const preferences = usePreferencesStore();
			const framesElement = (0, vendor.Ut)("framesElement");
			const heightProbe = (0, vendor.Ut)("heightProbe");
			const fitWidth = (0, vendor.bt)(() => preferences.readerFit === "width");
			const { rendered, renderedBuffer, totalHeight, endSpace, focusedPage, recordImageSize, scrollToPage, captureHistoryAnchor, restoreHistoryAnchor } = useReaderVirtualizer(props, framesElement, heightProbe, fitWidth, (chapter, index) => emit("showPage", chapter, index));
			const { isLoaded, previewFor, markLoaded, markFailed } = useReaderPreviews((0, vendor.bt)(() => rendered.value.map(({ frame }) => frame)), (0, vendor.bt)(() => props.active && props.trackPosition && !props.preloadPaused), props.loadThumbnails);
			const renderedPages = (0, vendor.bt)(() => rendered.value.map((page) => {
				const { frame } = page;
				const broken = props.brokenImages.has(frame.href);
				const loading = props.retryingImages.has(frame.href) || !broken && !isLoaded(frame);
				return {
					...page,
					broken,
					loading,
					preview: previewFor(frame)
				};
			}));
			function imageLoaded(frame, position, event) {
				const image = event.currentTarget;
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
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [(0, vendor.xt)("h1", _hoisted_1$9, (0, vendor.in)(__props.title), 1), (0, vendor.xt)("div", { class: (0, vendor.nn)(["reader-surface mx-auto block w-[min(100%,1000px)] overflow-visible bg-transparent", { "fit-width": fitWidth.value }]) }, [
					__props.loadPreviousFailure ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_2$8, [(0, vendor.xt)("span", null, (0, vendor.in)(__props.loadPreviousFailure), 1), (0, vendor.xt)("button", {
						class: "pill",
						type: "button",
						disabled: __props.busy,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("retryPrevious"))
					}, "重试加载前一张", 8, _hoisted_3$8)])) : (0, vendor.Ct)("", true),
					(0, vendor.xt)("div", {
						ref_key: "framesElement",
						ref: framesElement,
						class: "reader-frames relative",
						style: (0, vendor.rn)({ height: (0, vendor.tn)(totalHeight) + "px" }),
						onFocusout: _cache[1] || (_cache[1] = ($event) => focusedPage.value = void 0)
					}, [
						(0, vendor.xt)("span", {
							ref_key: "heightProbe",
							ref: heightProbe,
							class: "reader-height-probe",
							"aria-hidden": "true"
						}, null, 512),
						((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)((0, vendor.tn)(renderedBuffer), ({ key, top, height }) => {
							return (0, vendor.It)(), (0, vendor.wt)("div", {
								key,
								class: "reader-buffer absolute inset-x-0 top-0",
								style: (0, vendor.rn)({
									transform: "translateY(" + top + "px)",
									height: height + "px"
								}),
								"aria-hidden": "true"
							}, [(0, vendor.Dt)(LoadingSpinner_default, { size: 24 })], 4);
						}), 128)),
						((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(renderedPages.value, ({ frame, position, top, width, height, pageHeight, preview, broken, loading }) => {
							return (0, vendor.It)(), (0, vendor.wt)("article", {
								key: frame.href,
								class: "reader-frame absolute inset-x-0 top-0",
								style: (0, vendor.rn)({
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
								!broken ? ((0, vendor.It)(), (0, vendor.St)(ReaderFrameImage_default, {
									key: frame.image,
									class: "reader-page-image relative",
									frame,
									"load-image": __props.loadReaderImage,
									width,
									height,
									style: (0, vendor.rn)(width && height ? {
										"--reader-image-width": width + "px",
										"--reader-image-ratio": width / height
									} : void 0),
									alt: "第 " + frame.index + " 页",
									loading: "eager",
									decoding: "async",
									draggable: "false",
									onLoad: ($event) => imageLoaded(frame, position, $event),
									onError: () => {
										(0, vendor.tn)(markFailed)(frame);
										emit("imageError", frame);
									}
								}, {
									preview: (0, vendor.Gt)(() => [preview ? ((0, vendor.It)(), (0, vendor.St)(ThumbnailTile_default, {
										key: 0,
										thumb: preview,
										class: "reader-frame-preview pointer-events-none absolute inset-0 opacity-70",
										fill: "",
										"aria-hidden": "true"
									}, null, 8, ["thumb"])) : (0, vendor.Ct)("", true)]),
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
								])) : preview ? ((0, vendor.It)(), (0, vendor.St)(ThumbnailTile_default, {
									key: 1,
									thumb: preview,
									class: "reader-frame-preview pointer-events-none absolute inset-0 opacity-70",
									fill: "",
									"aria-hidden": "true"
								}, null, 8, ["thumb"])) : (0, vendor.Ct)("", true),
								broken && !loading ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_5$6, [(0, vendor.xt)("p", _hoisted_6$6, (0, vendor.in)(__props.imageRetryErrors.get(frame.href) ?? "图片加载失败。"), 1), (0, vendor.xt)("div", _hoisted_7$6, [
									(0, vendor.xt)("button", {
										class: "pill",
										type: "button",
										onClick: ($event) => emit("retryImage", frame)
									}, "重试图片", 8, _hoisted_8$5),
									frame.originalHref ? ((0, vendor.It)(), (0, vendor.wt)("button", {
										key: 0,
										class: "pill",
										type: "button",
										onClick: ($event) => emit("loadOriginalImage", frame)
									}, " 加载原图 ", 8, _hoisted_9$5)) : (0, vendor.Ct)("", true),
									__props.nativeLink ? ((0, vendor.It)(), (0, vendor.wt)("a", {
										key: 1,
										class: "pill",
										href: __props.nativeLink(frame.href)
									}, "打开原站", 8, _hoisted_10$5)) : (0, vendor.Ct)("", true)
								])])) : (0, vendor.Ct)("", true),
								__props.active && loading ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_11$5, [(0, vendor.Dt)(LoadingSpinner_default, {
									size: 20,
									"aria-hidden": "true"
								}), (0, vendor.xt)("span", _hoisted_12$4, "正在加载第 " + (0, vendor.in)(frame.index) + " 页图片", 1)])) : (0, vendor.Ct)("", true),
								(0, vendor.xt)("span", _hoisted_13$4, (0, vendor.in)(frame.index), 1)
							], 44, _hoisted_4$6);
						}), 128))
					], 36),
					(0, vendor.tn)(endSpace) ? ((0, vendor.It)(), (0, vendor.wt)("div", {
						key: 1,
						style: (0, vendor.rn)({ height: (0, vendor.tn)(endSpace) + "px" }),
						"aria-hidden": "true"
					}, null, 4)) : (0, vendor.Ct)("", true)
				], 2)], 64);
			};
		}
	});
	var _hoisted_1$8 = {
		key: 0,
		class: "notice library-notice",
		role: "status"
	};
	var _hoisted_2$7 = {
		key: 0,
		class: "empty",
		role: "status"
	};
	var _hoisted_3$7 = {
		key: 1,
		class: "empty"
	};
	var ReadingLibraryPage_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "ReadingLibraryPage",
		props: /*@__PURE__*/ (0, vendor.At)({
			section: {},
			startingReading: { type: Boolean },
			desktop: { type: Boolean },
			openActionHref: {}
		}, {
			"selecting": {
				type: Boolean,
				required: true
			},
			"selectingModifiers": {}
		}),
		emits: /*@__PURE__*/ (0, vendor.At)([
			"navigate",
			"remove",
			"openActions",
			"readAll"
		], ["update:selecting"]),
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const readingLibrary = useReadingLibraryStore();
			const { library, historyByGalleryHref, progressByGalleryHref, sectionErrors, savingLibrary: saving } = (0, vendor.lt)(readingLibrary);
			const selecting = (0, vendor.Ht)(__props, "selecting");
			const loading = (0, vendor.bt)(() => readingLibrary.sectionBusy(props.section));
			const error = (0, vendor.bt)(() => sectionErrors.value[props.section] ?? sectionErrors.value.progress);
			const rows = (0, vendor.bt)(() => {
				if (props.section === "history") return library.value.history.map((entry) => ({
					...entry.gallery,
					recordedAt: entry.visitedAt,
					progressIndex: entry.progress?.index,
					sourceDevice: entry.sourceDevice
				}));
				return library.value.later.map((entry) => {
					const history = historyByGalleryHref.value.get(entry.gallery.href);
					return {
						...entry.gallery,
						pages: history?.gallery.pages || entry.gallery.pages,
						recordedAt: entry.savedAt,
						progressIndex: progressByGalleryHref.value[entry.gallery.href]?.index,
						sourceDevice: entry.sourceDevice
					};
				});
			});
			const removalType = (0, vendor.bt)(() => props.section === "history" ? "remove-from-history" : "remove-from-later");
			const removalLabel = (0, vendor.bt)(() => `从${librarySections[props.section]}移除`);
			function removeSelected(items, event) {
				emit("remove", {
					type: "remove-many",
					section: props.section,
					hrefs: items.map((item) => item.href)
				}, event);
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.St)(GalleryList_default, {
					selecting: selecting.value,
					"onUpdate:selecting": _cache[1] || (_cache[1] = ($event) => selecting.value = $event),
					title: (0, vendor.tn)(librarySections)[__props.section],
					items: rows.value,
					"list-key": __props.section,
					"bulk-action": "delete",
					"selection-busy": loading.value || (0, vendor.tn)(saving),
					onNavigate: _cache[2] || (_cache[2] = (event, href) => emit("navigate", event, href)),
					onApplySelection: removeSelected
				}, {
					controls: (0, vendor.Gt)(() => [__props.section === "later" && rows.value.length && !selecting.value ? ((0, vendor.It)(), (0, vendor.St)(ActionButton_default, {
						key: 0,
						variant: "primary",
						disabled: loading.value || (0, vendor.tn)(saving) || __props.startingReading,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("readAll"))
					}, {
						default: (0, vendor.Gt)(() => [(0, vendor.Et)((0, vendor.in)(__props.startingReading ? "正在打开…" : "全部阅读"), 1)]),
						_: 1
					}, 8, ["disabled"])) : (0, vendor.Ct)("", true)]),
					notice: (0, vendor.Gt)(() => [error.value ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_1$8, [(0, vendor.xt)("p", null, (0, vendor.in)(error.value), 1), (0, vendor.Dt)(ActionButton_default, {
						disabled: loading.value,
						onClick: (0, vendor.tn)(readingLibrary).readLibrary
					}, {
						default: (0, vendor.Gt)(() => [..._cache[3] || (_cache[3] = [(0, vendor.Et)("重新读取", -1)])]),
						_: 1
					}, 8, ["disabled", "onClick"])])) : (0, vendor.Ct)("", true)]),
					empty: (0, vendor.Gt)(() => [loading.value ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_2$7, "正在读取阅读记录…")) : !error.value ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_3$7, (0, vendor.in)(__props.section === "history" ? "浏览过的画廊会出现在这里。" : "可从画廊详情或阅读页添加稍后阅读。"), 1)) : (0, vendor.Ct)("", true)]),
					quickAction: (0, vendor.Gt)(({ item }) => [__props.desktop ? ((0, vendor.It)(), (0, vendor.St)(GalleryCardAction_default, {
						key: 0,
						destructive: "",
						label: removalLabel.value,
						title: item.title,
						busy: loading.value || (0, vendor.tn)(saving),
						onClick: ($event) => emit("remove", {
							type: removalType.value,
							href: item.href
						}, $event, item.title)
					}, null, 8, [
						"label",
						"title",
						"busy",
						"onClick"
					])) : ((0, vendor.It)(), (0, vendor.St)(GalleryMoreButton_default, {
						key: 1,
						title: item.title,
						expanded: __props.openActionHref === item.href,
						busy: loading.value || (0, vendor.tn)(saving),
						onClick: ($event) => emit("openActions", $event, item, __props.section)
					}, null, 8, [
						"title",
						"expanded",
						"busy",
						"onClick"
					]))]),
					_: 1
				}, 8, [
					"selecting",
					"title",
					"items",
					"list-key",
					"selection-busy"
				]);
			};
		}
	});
	var _hoisted_1$7 = ["aria-labelledby"];
	var _hoisted_2$6 = { class: "sync-heading" };
	var _hoisted_3$6 = ["id"];
	var _hoisted_4$5 = { class: "sync-layout" };
	var _hoisted_5$5 = { class: "sync-main" };
	var _hoisted_6$5 = { class: "sync-state-icon" };
	var _hoisted_7$5 = { class: "min-w-0" };
	var _hoisted_8$4 = {
		key: 0,
		class: "sync-active-server"
	};
	var _hoisted_9$4 = { key: 1 };
	var _hoisted_10$4 = ["id"];
	var _hoisted_11$4 = { class: "sync-field" };
	var _hoisted_12$3 = ["for"];
	var _hoisted_13$3 = ["id", "disabled"];
	var _hoisted_14$3 = { class: "sync-field" };
	var _hoisted_15$2 = ["for"];
	var _hoisted_16$2 = [
		"id",
		"placeholder",
		"aria-describedby",
		"disabled"
	];
	var _hoisted_17$2 = ["id"];
	var _hoisted_18$2 = { class: "sync-actions" };
	var _hoisted_19$2 = {
		key: 0,
		class: "sync-feedback sync-feedback-success",
		role: "status"
	};
	var _hoisted_20$2 = {
		key: 1,
		class: "sync-feedback sync-feedback-error",
		role: "alert"
	};
	var _hoisted_21$1 = {
		key: 1,
		class: "sync-unavailable"
	};
	var _hoisted_22$1 = {
		key: 2,
		class: "sync-disconnect"
	};
	var _hoisted_23$1 = ["aria-labelledby"];
	var _hoisted_24$1 = ["id"];
	var _hoisted_25$1 = { class: "sync-switch-row sync-switch-master" };
	var _hoisted_26$1 = ["form", "disabled"];
	var _hoisted_27$1 = ["disabled"];
	var _hoisted_28$1 = ["onUpdate:modelValue", "form"];
	var SyncSettingsPage_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "SyncSettingsPage",
		props: { settings: {} },
		setup(__props) {
			const props = __props;
			const id = (0, vendor.Vt)();
			const title = (0, vendor.Ut)("title");
			const server = (0, vendor.Xt)(props.settings?.server ?? "");
			const pairingCode = (0, vendor.Xt)("");
			const enabled = (0, vendor.Xt)(props.settings?.enabled ?? false);
			const features = (0, vendor.Xt)(props.settings && { ...props.settings.features });
			const active = (0, vendor.bt)(() => props.settings?.enabled && Object.values(props.settings.features).some(Boolean));
			const switches = [
				{
					key: "searchHistory",
					label: "搜索历史",
					icon: vendor.p
				},
				{
					key: "readingHistory",
					label: "浏览历史",
					icon: vendor.m
				},
				{
					key: "readingProgress",
					label: "阅读进度",
					icon: vendor.S
				},
				{
					key: "readLater",
					label: "稍后阅读",
					icon: vendor.H
				},
				{
					key: "imageCache",
					label: "图片缓存",
					icon: vendor.T
				},
				{
					key: "pageCache",
					label: "页面缓存",
					icon: vendor.A
				}
			];
			const busy = (0, vendor.Xt)();
			const checkingSucceeded = (0, vendor.Xt)(false);
			const error = (0, vendor.Xt)("");
			const confirmDisconnect = (0, vendor.Xt)(false);
			(0, vendor.Pt)(() => title.value?.focus({ preventScroll: true }));
			function resetFeedback() {
				checkingSucceeded.value = false;
				error.value = "";
			}
			async function run(action) {
				const settings = props.settings;
				if (!settings || busy.value) return;
				resetFeedback();
				busy.value = action;
				try {
					if (action === "disconnect") await settings.disconnect();
					else if (action === "check") {
						await settings.check(server.value, pairingCode.value);
						checkingSucceeded.value = true;
					} else if (features.value) await settings.save(server.value, pairingCode.value, enabled.value, features.value);
				} catch (cause) {
					error.value = cause instanceof Error ? cause.message : "操作失败，请重试。";
				} finally {
					busy.value = void 0;
				}
			}
			function changeDisconnectConfirmation(show) {
				resetFeedback();
				confirmDisconnect.value = show;
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("section", {
					class: "sync-settings",
					"aria-labelledby": (0, vendor.tn)(id) + "-title"
				}, [
					(0, vendor.xt)("header", _hoisted_2$6, [(0, vendor.xt)("h1", {
						id: (0, vendor.tn)(id) + "-title",
						ref_key: "title",
						ref: title,
						tabindex: "-1"
					}, "同步设置", 8, _hoisted_3$6), _cache[8] || (_cache[8] = (0, vendor.xt)("p", null, "在自己的设备之间同步 Better EH 数据。", -1))]),
					(0, vendor.xt)("div", _hoisted_4$5, [(0, vendor.xt)("div", _hoisted_5$5, [
						(0, vendor.xt)("div", { class: (0, vendor.nn)(["sync-state", { "sync-state-enabled": active.value }]) }, [(0, vendor.xt)("span", _hoisted_6$5, [active.value ? ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.I), {
							key: 0,
							size: 22,
							"aria-hidden": "true"
						})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.L), {
							key: 1,
							size: 22,
							"aria-hidden": "true"
						}))]), (0, vendor.xt)("div", _hoisted_7$5, [(0, vendor.xt)("h2", null, (0, vendor.in)(active.value ? "同步已启用" : __props.settings?.server ? "同步已暂停" : "仅使用本地存储"), 1), __props.settings?.server ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_8$4, (0, vendor.in)(__props.settings.server), 1)) : ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_9$4, "连接同步服务后，其他设备也能访问同步记录。"))])], 2),
						__props.settings ? ((0, vendor.It)(), (0, vendor.wt)("form", {
							key: 0,
							id: (0, vendor.tn)(id) + "-form",
							class: "sync-form",
							novalidate: "",
							onSubmit: _cache[3] || (_cache[3] = (0, vendor._t)(($event) => run("save"), ["prevent"])),
							onInput: resetFeedback
						}, [
							(0, vendor.xt)("div", _hoisted_11$4, [(0, vendor.xt)("label", { for: (0, vendor.tn)(id) + "-server" }, "同步服务地址", 8, _hoisted_12$3), (0, vendor.Kt)((0, vendor.xt)("input", {
								id: (0, vendor.tn)(id) + "-server",
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => server.value = $event),
								type: "url",
								inputmode: "url",
								placeholder: "https://sync.example.com",
								autocomplete: "off",
								autocapitalize: "off",
								spellcheck: "false",
								required: "",
								disabled: Boolean(busy.value)
							}, null, 8, _hoisted_13$3), [[vendor.mt, server.value]])]),
							(0, vendor.xt)("div", _hoisted_14$3, [
								(0, vendor.xt)("label", { for: (0, vendor.tn)(id) + "-pairing" }, "配对码", 8, _hoisted_15$2),
								(0, vendor.Kt)((0, vendor.xt)("input", {
									id: (0, vendor.tn)(id) + "-pairing",
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => pairingCode.value = $event),
									type: "password",
									placeholder: __props.settings.server ? "已保存配对码" : "粘贴服务端导出的配对码",
									"aria-describedby": (0, vendor.tn)(id) + "-pairing-help",
									autocomplete: "off",
									autocapitalize: "off",
									spellcheck: "false",
									disabled: Boolean(busy.value)
								}, null, 8, _hoisted_16$2), [[vendor.mt, pairingCode.value]]),
								(0, vendor.xt)("p", { id: (0, vendor.tn)(id) + "-pairing-help" }, (0, vendor.in)(__props.settings.server ? "服务地址相同时，留空会继续使用已保存的配对码。" : "在自己的其他设备上使用相同的地址和配对码。"), 9, _hoisted_17$2)
							]),
							(0, vendor.xt)("div", _hoisted_18$2, [(0, vendor.Dt)(ActionButton_default, {
								type: "submit",
								variant: "primary",
								disabled: Boolean(busy.value)
							}, {
								default: (0, vendor.Gt)(() => [busy.value === "save" ? ((0, vendor.It)(), (0, vendor.St)(LoadingSpinner_default, {
									key: 0,
									size: 16,
									"aria-hidden": "true"
								})) : (0, vendor.Ct)("", true), (0, vendor.Et)(" " + (0, vendor.in)(busy.value === "save" ? "正在保存…" : "保存设置"), 1)]),
								_: 1
							}, 8, ["disabled"]), (0, vendor.Dt)(ActionButton_default, {
								disabled: Boolean(busy.value),
								onClick: _cache[2] || (_cache[2] = ($event) => run("check"))
							}, {
								default: (0, vendor.Gt)(() => [busy.value === "check" ? ((0, vendor.It)(), (0, vendor.St)(LoadingSpinner_default, {
									key: 0,
									size: 16,
									"aria-hidden": "true"
								})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.V), {
									key: 1,
									size: 16,
									"aria-hidden": "true"
								})), (0, vendor.Et)(" " + (0, vendor.in)(busy.value === "check" ? "正在测试…" : "测试连接"), 1)]),
								_: 1
							}, 8, ["disabled"])]),
							checkingSucceeded.value ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_19$2, "连接测试成功。")) : (0, vendor.Ct)("", true),
							error.value && !confirmDisconnect.value ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_20$2, (0, vendor.in)(error.value), 1)) : (0, vendor.Ct)("", true)
						], 40, _hoisted_10$4)) : ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_21$1, "当前脚本管理器无法保存同步设置。")),
						__props.settings?.server ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_22$1, [(0, vendor.Dt)(ActionButton_default, {
							variant: "danger-subtle",
							disabled: Boolean(busy.value),
							onClick: _cache[4] || (_cache[4] = ($event) => changeDisconnectConfirmation(true))
						}, {
							default: (0, vendor.Gt)(() => [..._cache[9] || (_cache[9] = [(0, vendor.Et)(" 断开同步 ", -1)])]),
							_: 1
						}, 8, ["disabled"])])) : (0, vendor.Ct)("", true)
					]), features.value ? ((0, vendor.It)(), (0, vendor.wt)("section", {
						key: 0,
						class: "sync-scope",
						"aria-labelledby": (0, vendor.tn)(id) + "-scope",
						onInput: resetFeedback
					}, [
						(0, vendor.xt)("h2", { id: (0, vendor.tn)(id) + "-scope" }, "同步内容", 8, _hoisted_24$1),
						(0, vendor.xt)("label", _hoisted_25$1, [_cache[10] || (_cache[10] = (0, vendor.xt)("span", null, "启用同步", -1)), (0, vendor.Kt)((0, vendor.xt)("input", {
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => enabled.value = $event),
							form: (0, vendor.tn)(id) + "-form",
							class: "sync-switch",
							type: "checkbox",
							role: "switch",
							disabled: Boolean(busy.value)
						}, null, 8, _hoisted_26$1), [[vendor.ft, enabled.value]])]),
						(0, vendor.xt)("fieldset", {
							class: "sync-feature-list",
							disabled: !enabled.value || Boolean(busy.value),
							"aria-label": "单项同步和缓存开关"
						}, [((0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(switches, ({ key, label, icon }) => {
							return (0, vendor.xt)("label", {
								key,
								class: "sync-switch-row"
							}, [
								((0, vendor.It)(), (0, vendor.St)((0, vendor.Bt)(icon), {
									size: 17,
									"aria-hidden": "true"
								})),
								(0, vendor.xt)("span", null, (0, vendor.in)(label), 1),
								(0, vendor.Kt)((0, vendor.xt)("input", {
									"onUpdate:modelValue": ($event) => features.value[key] = $event,
									form: (0, vendor.tn)(id) + "-form",
									class: "sync-switch",
									type: "checkbox",
									role: "switch"
								}, null, 8, _hoisted_28$1), [[vendor.ft, features.value[key]]])
							]);
						}), 64))], 8, _hoisted_27$1),
						_cache[11] || (_cache[11] = (0, vendor.xt)("p", null, "开关仅作用于这台设备，保存后生效。", -1))
					], 40, _hoisted_23$1)) : (0, vendor.Ct)("", true)]),
					confirmDisconnect.value ? ((0, vendor.It)(), (0, vendor.St)(ConfirmationDialog_default, {
						key: 0,
						title: "断开这台设备的同步？",
						message: "这台设备会切回本地存储，服务器上的同步记录会继续保留。",
						"confirm-label": "断开同步",
						busy: busy.value === "disconnect",
						error: error.value,
						onCancel: _cache[6] || (_cache[6] = ($event) => changeDisconnectConfirmation(false)),
						onConfirm: _cache[7] || (_cache[7] = ($event) => run("disconnect"))
					}, null, 8, ["busy", "error"])) : (0, vendor.Ct)("", true)
				], 8, _hoisted_1$7);
			};
		}
	});
	var _hoisted_1$6 = { class: "tags-field" };
	var _hoisted_2$5 = ["aria-label", "aria-controls"];
	var _hoisted_3$5 = ["id", "aria-labelledby"];
	var _hoisted_4$4 = { class: "tag-color-panel" };
	var _hoisted_5$4 = { class: "tag-color-header" };
	var _hoisted_6$4 = ["id"];
	var _hoisted_7$4 = { class: "tag-color-content" };
	var _hoisted_8$3 = { class: "tag-color-presets" };
	var _hoisted_9$3 = { class: "tag-color-swatches" };
	var _hoisted_10$3 = ["title"];
	var _hoisted_11$3 = [
		"name",
		"value",
		"checked",
		"aria-label",
		"onChange"
	];
	var _hoisted_12$2 = { class: "tag-color-check" };
	var _hoisted_13$2 = { class: "tag-color-native" };
	var _hoisted_14$2 = ["value"];
	var _hoisted_15$1 = { class: "tag-color-custom" };
	var _hoisted_16$1 = { class: "tag-color-hex" };
	var _hoisted_17$1 = [
		"aria-invalid",
		"aria-describedby",
		"onKeydown"
	];
	var _hoisted_18$1 = ["id"];
	var _hoisted_19$1 = { class: "tag-color-footer" };
	var _hoisted_20$1 = ["disabled"];
	var TagColorPicker_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "TagColorPicker",
		props: /*@__PURE__*/ (0, vendor.At)({ defaultColor: {} }, {
			"modelValue": { required: true },
			"modelModifiers": {}
		}),
		emits: ["update:modelValue"],
		setup(__props) {
			const swatches = [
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
			const props = __props;
			const color = (0, vendor.Ht)(__props, "modelValue");
			const dialogId = (0, vendor.Vt)();
			const dialog = (0, vendor.Ut)("dialog");
			const trigger = (0, vendor.Ut)("trigger");
			const draft = (0, vendor.Qt)("");
			function normalize(value) {
				const hex = value.trim().toLowerCase().replace(/^#/, "");
				if (!value.trim()) return "";
				if (/^[0-9a-f]{6}$/.test(hex)) return "#" + hex;
				if (/^[0-9a-f]{3}$/.test(hex)) return "#" + [...hex].map((digit) => digit.repeat(2)).join("");
			}
			const normalized = (0, vendor.bt)(() => normalize(draft.value));
			const invalid = (0, vendor.bt)(() => normalized.value === void 0 && draft.value !== color.value);
			const previewColor = (0, vendor.bt)(() => normalized.value || (invalid.value ? color.value : draft.value) || props.defaultColor);
			const nativeColor = (0, vendor.bt)(() => normalize(previewColor.value) || "#000000");
			function open() {
				draft.value = color.value;
				dialog.value?.showModal();
			}
			function close() {
				dialog.value?.close();
				trigger.value?.focus({ preventScroll: true });
			}
			function confirm() {
				if (invalid.value) return;
				if (draft.value !== color.value && normalized.value !== void 0) color.value = normalized.value;
				close();
			}
			function pickNative(event) {
				if (event.target instanceof HTMLInputElement) draft.value = event.target.value;
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [(0, vendor.xt)("div", _hoisted_1$6, [_cache[4] || (_cache[4] = (0, vendor.xt)("span", null, "颜色", -1)), (0, vendor.xt)("button", {
					ref_key: "trigger",
					ref: trigger,
					class: "tag-color-trigger",
					type: "button",
					"aria-label": "选择标签颜色，当前：" + (color.value || "默认颜色"),
					"aria-haspopup": "dialog",
					"aria-controls": (0, vendor.tn)(dialogId),
					onClick: open
				}, [
					(0, vendor.xt)("span", {
						class: "tag-color",
						style: (0, vendor.rn)({ backgroundColor: color.value || __props.defaultColor }),
						"aria-hidden": "true"
					}, null, 4),
					(0, vendor.xt)("span", null, (0, vendor.in)(color.value || "默认颜色"), 1),
					(0, vendor.Dt)((0, vendor.tn)(vendor.z), {
						size: 15,
						"aria-hidden": "true"
					})
				], 8, _hoisted_2$5)]), (0, vendor.xt)("dialog", {
					id: (0, vendor.tn)(dialogId),
					ref_key: "dialog",
					ref: dialog,
					class: "tag-color-dialog",
					"aria-labelledby": (0, vendor.tn)(dialogId) + "-title",
					onClick: (0, vendor._t)(close, ["self"]),
					onCancel: (0, vendor._t)(close, ["prevent"]),
					onTouchmove: _cache[2] || (_cache[2] = (0, vendor._t)(() => {}, ["self", "prevent"])),
					onWheel: _cache[3] || (_cache[3] = (0, vendor._t)(() => {}, ["self", "prevent"]))
				}, [(0, vendor.xt)("div", _hoisted_4$4, [
					(0, vendor.xt)("header", _hoisted_5$4, [(0, vendor.xt)("h3", { id: (0, vendor.tn)(dialogId) + "-title" }, "选择标签颜色", 8, _hoisted_6$4), (0, vendor.xt)("button", {
						class: "icon-button",
						type: "button",
						autofocus: "",
						"aria-label": "关闭颜色面板",
						onClick: close
					}, [(0, vendor.Dt)((0, vendor.tn)(vendor.a), {
						size: 20,
						"aria-hidden": "true"
					})])]),
					(0, vendor.xt)("div", _hoisted_7$4, [
						(0, vendor.xt)("fieldset", _hoisted_8$3, [_cache[5] || (_cache[5] = (0, vendor.xt)("legend", null, "预设颜色", -1)), (0, vendor.xt)("div", _hoisted_9$3, [((0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(swatches, (swatch) => {
							return (0, vendor.xt)("label", {
								key: swatch.value,
								class: "tag-color-swatch",
								title: swatch.name
							}, [(0, vendor.xt)("input", {
								type: "radio",
								name: (0, vendor.tn)(dialogId) + "-preset",
								value: swatch.value,
								checked: normalized.value === swatch.value,
								"aria-label": swatch.name,
								onChange: ($event) => draft.value = swatch.value
							}, null, 40, _hoisted_11$3), (0, vendor.xt)("span", {
								class: "tag-color-chip",
								style: (0, vendor.rn)({ backgroundColor: swatch.value }),
								"aria-hidden": "true"
							}, [(0, vendor.xt)("span", _hoisted_12$2, [(0, vendor.Dt)((0, vendor.tn)(vendor.B), { size: 14 })])], 4)], 8, _hoisted_10$3);
						}), 64))])]),
						(0, vendor.xt)("label", _hoisted_13$2, [
							(0, vendor.xt)("span", {
								class: "tag-color-preview",
								style: (0, vendor.rn)({ backgroundColor: previewColor.value }),
								"aria-hidden": "true"
							}, null, 4),
							_cache[6] || (_cache[6] = (0, vendor.xt)("span", null, "打开系统取色器", -1)),
							(0, vendor.Dt)((0, vendor.tn)(vendor._), {
								size: 18,
								"aria-hidden": "true"
							}),
							(0, vendor.xt)("input", {
								value: nativeColor.value,
								type: "color",
								onInput: pickNative,
								onChange: pickNative
							}, null, 40, _hoisted_14$2)
						]),
						(0, vendor.xt)("div", _hoisted_15$1, [(0, vendor.xt)("label", _hoisted_16$1, [_cache[7] || (_cache[7] = (0, vendor.xt)("span", null, "色值", -1)), (0, vendor.Kt)((0, vendor.xt)("input", {
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => draft.value = $event),
							type: "text",
							placeholder: "#RRGGBB",
							spellcheck: "false",
							autocapitalize: "off",
							"aria-invalid": invalid.value || void 0,
							"aria-describedby": invalid.value ? (0, vendor.tn)(dialogId) + "-error" : void 0,
							onKeydown: (0, vendor.gt)((0, vendor._t)(confirm, ["prevent"]), ["enter"])
						}, null, 40, _hoisted_17$1), [[vendor.mt, draft.value]])]), (0, vendor.xt)("button", {
							class: "pill",
							type: "button",
							onClick: _cache[1] || (_cache[1] = ($event) => draft.value = "")
						}, "恢复默认")]),
						invalid.value ? ((0, vendor.It)(), (0, vendor.wt)("p", {
							key: 0,
							id: (0, vendor.tn)(dialogId) + "-error",
							class: "tag-color-error",
							role: "status"
						}, " 输入 3 位或 6 位十六进制色值。 ", 8, _hoisted_18$1)) : (0, vendor.Ct)("", true)
					]),
					(0, vendor.xt)("footer", _hoisted_19$1, [(0, vendor.xt)("button", {
						class: "pill",
						type: "button",
						onClick: close
					}, "取消"), (0, vendor.xt)("button", {
						class: "pill tags-primary",
						type: "button",
						disabled: invalid.value,
						onClick: confirm
					}, "应用颜色", 8, _hoisted_20$1)])
				])], 40, _hoisted_3$5)], 64);
			};
		}
	});
	var _hoisted_1$5 = ["aria-label"];
	var _hoisted_2$4 = { key: 0 };
	var _hoisted_3$4 = ["disabled"];
	var _hoisted_4$3 = {
		key: 0,
		class: "tags-field"
	};
	var _hoisted_5$3 = { class: "tags-field" };
	var _hoisted_6$3 = { class: "tags-check" };
	var _hoisted_7$3 = { class: "tags-check" };
	var _hoisted_8$2 = {
		key: 1,
		class: "notice",
		role: "alert"
	};
	var _hoisted_9$2 = { class: "flex flex-wrap gap-2" };
	var _hoisted_10$2 = ["disabled"];
	var _hoisted_11$2 = ["disabled"];
	var TagEditor_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "TagEditor",
		props: {
			tag: {},
			defaultColor: {},
			saving: { type: Boolean },
			error: {}
		},
		emits: ["save", "cancel"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const form = (0, vendor.Ut)("form");
			const name = (0, vendor.Xt)("");
			const preferences = (0, vendor.Yt)({
				color: props.tag?.color ?? "",
				weight: props.tag?.weight ?? 10,
				watched: props.tag?.watched ?? false,
				hidden: props.tag?.hidden ?? false
			});
			(0, vendor.Pt)(() => {
				if (!props.tag) form.value?.focus();
			});
			function submit() {
				if (props.saving || typeof preferences.weight !== "number" || !Number.isInteger(preferences.weight)) return;
				if (props.tag) emit("save", {
					kind: "edit",
					id: props.tag.id,
					...preferences
				});
				else if (name.value.trim()) emit("save", {
					kind: "add",
					name: name.value.trim(),
					...preferences
				});
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("form", {
					ref_key: "form",
					ref: form,
					class: "tags-editor",
					"aria-label": __props.tag ? "编辑标签 " + __props.tag.name : "添加标签",
					tabindex: "-1",
					onSubmit: (0, vendor._t)(submit, ["prevent"])
				}, [
					!__props.tag ? ((0, vendor.It)(), (0, vendor.wt)("h2", _hoisted_2$4, "添加标签")) : (0, vendor.Ct)("", true),
					(0, vendor.xt)("fieldset", {
						class: "tags-fields",
						disabled: __props.saving
					}, [
						!__props.tag ? ((0, vendor.It)(), (0, vendor.wt)("label", _hoisted_4$3, [_cache[6] || (_cache[6] = (0, vendor.Et)(" 标签名称 ", -1)), (0, vendor.Kt)((0, vendor.xt)("input", {
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => name.value = $event),
							placeholder: "namespace:tag",
							required: ""
						}, null, 512), [[vendor.mt, name.value]])])) : (0, vendor.Ct)("", true),
						(0, vendor.Dt)(TagColorPicker_default, {
							modelValue: preferences.color,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => preferences.color = $event),
							"default-color": __props.defaultColor
						}, null, 8, ["modelValue", "default-color"]),
						(0, vendor.xt)("label", _hoisted_5$3, [_cache[7] || (_cache[7] = (0, vendor.Et)(" 权重 ", -1)), (0, vendor.Kt)((0, vendor.xt)("input", {
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => preferences.weight = $event),
							type: "number",
							min: "-99",
							max: "99",
							step: "1",
							required: ""
						}, null, 512), [[
							vendor.mt,
							preferences.weight,
							void 0,
							{ number: true }
						]])]),
						(0, vendor.xt)("label", _hoisted_6$3, [(0, vendor.Kt)((0, vendor.xt)("input", {
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => preferences.watched = $event),
							type: "checkbox"
						}, null, 512), [[vendor.ft, preferences.watched]]), _cache[8] || (_cache[8] = (0, vendor.Et)(" 关注", -1))]),
						(0, vendor.xt)("label", _hoisted_7$3, [(0, vendor.Kt)((0, vendor.xt)("input", {
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => preferences.hidden = $event),
							type: "checkbox"
						}, null, 512), [[vendor.ft, preferences.hidden]]), _cache[9] || (_cache[9] = (0, vendor.Et)(" 隐藏", -1))])
					], 8, _hoisted_3$4),
					__props.error ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_8$2, (0, vendor.in)(__props.error), 1)) : (0, vendor.Ct)("", true),
					(0, vendor.xt)("div", _hoisted_9$2, [(0, vendor.xt)("button", {
						class: "pill tags-primary",
						type: "submit",
						disabled: __props.saving
					}, (0, vendor.in)(__props.saving ? "保存中…" : "保存"), 9, _hoisted_10$2), (0, vendor.xt)("button", {
						class: "pill",
						type: "button",
						disabled: __props.saving,
						onClick: _cache[5] || (_cache[5] = ($event) => emit("cancel"))
					}, "取消", 8, _hoisted_11$2)])
				], 40, _hoisted_1$5);
			};
		}
	});
	var _hoisted_1$4 = ["aria-busy"];
	var _hoisted_2$3 = { class: "tags-heading flex flex-wrap items-center justify-between gap-3" };
	var _hoisted_3$3 = { id: "tags-title" };
	var _hoisted_4$2 = ["aria-expanded", "disabled"];
	var _hoisted_5$2 = {
		key: 0,
		class: "tags-groups my-5 flex flex-wrap gap-2",
		"aria-label": "标签组"
	};
	var _hoisted_6$2 = [
		"aria-current",
		"href",
		"onClick"
	];
	var _hoisted_7$2 = { class: "tags-tools flex flex-wrap items-center justify-between gap-3" };
	var _hoisted_8$1 = { class: "tags-filter" };
	var _hoisted_9$1 = { class: "count" };
	var _hoisted_10$1 = { key: 0 };
	var _hoisted_11$1 = {
		key: 0,
		class: "notice",
		role: "alert"
	};
	var _hoisted_12$1 = {
		key: 1,
		class: "tags-status my-3 text-muted",
		role: "status"
	};
	var _hoisted_13$1 = {
		key: 3,
		class: "tags-bulk flex flex-wrap items-center gap-2"
	};
	var _hoisted_14$1 = { class: "count" };
	var _hoisted_15 = ["disabled"];
	var _hoisted_16 = ["disabled"];
	var _hoisted_17 = ["disabled"];
	var _hoisted_18 = ["value"];
	var _hoisted_19 = ["disabled"];
	var _hoisted_20 = ["disabled"];
	var _hoisted_21 = ["disabled"];
	var _hoisted_22 = {
		key: 4,
		class: "tags-list",
		"aria-label": "当前组的标签"
	};
	var _hoisted_23 = { class: "tags-row-header" };
	var _hoisted_24 = { class: "tags-check" };
	var _hoisted_25 = [
		"value",
		"aria-label",
		"disabled"
	];
	var _hoisted_26 = { class: "tag-info flex flex-wrap items-center gap-x-2.5 gap-y-1" };
	var _hoisted_27 = ["title"];
	var _hoisted_28 = {
		key: 0,
		class: "tag-state"
	};
	var _hoisted_29 = {
		key: 1,
		class: "tag-state"
	};
	var _hoisted_30 = { class: "tag-weight" };
	var _hoisted_31 = [
		"aria-label",
		"aria-expanded",
		"aria-controls",
		"disabled",
		"onClick"
	];
	var _hoisted_32 = ["id"];
	var _hoisted_33 = {
		key: 0,
		class: "tag-edit-status",
		role: "status"
	};
	var _hoisted_34 = {
		key: 5,
		class: "empty"
	};
	var TagsPanel_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "TagsPanel",
		props: {
			page: {},
			commit: { type: Function }
		},
		emits: ["navigate"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const tags = useTagDirectoryStore();
			const filter = (0, vendor.Xt)("");
			const editor = (0, vendor.Qt)();
			const editorId = (0, vendor.Vt)();
			const selected = (0, vendor.Xt)([]);
			const target = (0, vendor.Xt)("");
			const confirmRemove = (0, vendor.Xt)(false);
			const saving = (0, vendor.Xt)(false);
			const feedback = (0, vendor.Qt)();
			const groups = (0, vendor.bt)(() => props.page.groups.filter((group) => group.id !== props.page.activeGroup));
			const rows = (0, vendor.bt)(() => {
				const query = filter.value.trim().toLowerCase();
				const visible = props.page.tags.filter((tag) => tag.name.toLowerCase().includes(query) || tags.translate?.(tag.name)?.toLowerCase().includes(query));
				const editedId = editor.value?.tagId;
				const edited = editedId === void 0 ? void 0 : props.page.tags.find((tag) => tag.id === editedId);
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
			(0, vendor.Wt)(selected, () => {
				confirmRemove.value = false;
			}, { deep: true });
			async function closeEditor() {
				const trigger = editor.value?.trigger;
				editor.value = void 0;
				await (0, vendor.Mt)();
				trigger?.focus({ preventScroll: true });
			}
			function toggleEditor(event, tagId) {
				const trigger = event.currentTarget;
				if (!(trigger instanceof HTMLButtonElement)) return;
				if (feedback.value?.type === "error") feedback.value = void 0;
				if (editor.value?.trigger === trigger) closeEditor();
				else editor.value = {
					trigger,
					tagId
				};
			}
			function makeInert(element) {
				element.setAttribute("inert", "");
			}
			async function apply(change, message) {
				if (saving.value) return false;
				saving.value = true;
				feedback.value = void 0;
				const tagId = change.kind === "edit" ? change.id : void 0;
				try {
					await props.commit(change);
					feedback.value = {
						type: "status",
						tagId,
						text: message
					};
					return true;
				} catch (reason) {
					feedback.value = {
						type: "error",
						tagId,
						text: reason instanceof Error ? reason.message : "标签操作失败。"
					};
					return false;
				} finally {
					saving.value = false;
				}
			}
			async function save(change) {
				if (await apply(change, change.kind === "edit" ? "已保存标签。" : "已添加标签。")) await closeEditor();
			}
			async function move() {
				const ids = [...selected.value];
				if (target.value && await apply({
					kind: "move",
					ids,
					target: target.value
				}, "已移动所选标签。")) selected.value = [];
			}
			async function remove() {
				if (await apply({
					kind: "remove",
					ids: [...selected.value]
				}, "已删除所选标签。")) selected.value = [];
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("section", {
					"aria-labelledby": "tags-title",
					"aria-busy": saving.value
				}, [
					(0, vendor.xt)("div", _hoisted_2$3, [(0, vendor.xt)("h1", _hoisted_3$3, (0, vendor.in)(__props.page.title), 1), __props.page.canAdd ? ((0, vendor.It)(), (0, vendor.wt)("button", {
						key: 0,
						class: "pill tags-primary",
						type: "button",
						"aria-expanded": Boolean(editor.value && editor.value.tagId === void 0),
						disabled: saving.value,
						onClick: toggleEditor
					}, [(0, vendor.Dt)((0, vendor.tn)(vendor.g), {
						size: 17,
						"aria-hidden": "true"
					}), _cache[6] || (_cache[6] = (0, vendor.Et)(" 添加标签 ", -1))], 8, _hoisted_4$2)) : (0, vendor.Ct)("", true)]),
					__props.page.groups.length ? ((0, vendor.It)(), (0, vendor.wt)("nav", _hoisted_5$2, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(__props.page.groups, (group) => {
						return (0, vendor.It)(), (0, vendor.wt)("a", {
							key: group.id,
							class: "pill",
							"aria-current": group.id === __props.page.activeGroup ? "true" : void 0,
							href: group.href,
							onClick: ($event) => emit("navigate", $event, group.href)
						}, (0, vendor.in)(group.label), 9, _hoisted_6$2);
					}), 128))])) : (0, vendor.Ct)("", true),
					(0, vendor.xt)("div", _hoisted_7$2, [(0, vendor.xt)("label", _hoisted_8$1, [(0, vendor.Dt)((0, vendor.tn)(vendor.p), {
						size: 17,
						"aria-hidden": "true"
					}), (0, vendor.Kt)((0, vendor.xt)("input", {
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => filter.value = $event),
						type: "search",
						"aria-label": "筛选标签",
						placeholder: "筛选标签"
					}, null, 512), [[vendor.mt, filter.value]])]), (0, vendor.xt)("span", _hoisted_9$1, [(0, vendor.Et)((0, vendor.in)(rows.value.count) + " / " + (0, vendor.in)(__props.page.tags.length) + " 个标签", 1), !__props.page.groupEnabled ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_10$1, " · 组已停用")) : (0, vendor.Ct)("", true)])]),
					feedback.value && feedback.value.tagId === void 0 ? ((0, vendor.It)(), (0, vendor.wt)(vendor.vt, { key: 1 }, [feedback.value.type === "error" ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_11$1, (0, vendor.in)(feedback.value.text), 1)) : ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_12$1, (0, vendor.in)(feedback.value.text), 1))], 64)) : (0, vendor.Ct)("", true),
					editor.value && editor.value.tagId === void 0 ? ((0, vendor.It)(), (0, vendor.St)(TagEditor_default, {
						key: 2,
						"default-color": __props.page.defaultColor,
						saving: saving.value,
						onSave: save,
						onCancel: closeEditor
					}, null, 8, ["default-color", "saving"])) : (0, vendor.Ct)("", true),
					selected.value.length ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_13$1, [(0, vendor.xt)("span", _hoisted_14$1, "已选 " + (0, vendor.in)(selected.value.length) + " 个", 1), confirmRemove.value ? ((0, vendor.It)(), (0, vendor.wt)(vendor.vt, { key: 0 }, [(0, vendor.xt)("button", {
						class: "pill action-button-danger",
						type: "button",
						disabled: saving.value,
						onClick: remove
					}, " 确认删除所选标签 ", 8, _hoisted_15), (0, vendor.xt)("button", {
						class: "pill",
						type: "button",
						disabled: saving.value,
						onClick: _cache[1] || (_cache[1] = ($event) => confirmRemove.value = false)
					}, "取消", 8, _hoisted_16)], 64)) : ((0, vendor.It)(), (0, vendor.wt)(vendor.vt, { key: 1 }, [
						groups.value.length ? (0, vendor.Kt)(((0, vendor.It)(), (0, vendor.wt)("select", {
							key: 0,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => target.value = $event),
							class: "tags-select",
							"aria-label": "移动目标标签组",
							disabled: saving.value
						}, [_cache[7] || (_cache[7] = (0, vendor.xt)("option", { value: "" }, "选择目标组", -1)), ((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(groups.value, (group) => {
							return (0, vendor.It)(), (0, vendor.wt)("option", {
								key: group.id,
								value: group.id
							}, (0, vendor.in)(group.label), 9, _hoisted_18);
						}), 128))], 8, _hoisted_17)), [[vendor.pt, target.value]]) : (0, vendor.Ct)("", true),
						groups.value.length ? ((0, vendor.It)(), (0, vendor.wt)("button", {
							key: 1,
							class: "pill",
							type: "button",
							disabled: saving.value || !target.value,
							onClick: move
						}, " 移动 ", 8, _hoisted_19)) : (0, vendor.Ct)("", true),
						(0, vendor.xt)("button", {
							class: "pill action-button-danger-subtle",
							type: "button",
							disabled: saving.value,
							onClick: _cache[3] || (_cache[3] = ($event) => confirmRemove.value = true)
						}, " 删除 ", 8, _hoisted_20),
						(0, vendor.xt)("button", {
							class: "pill",
							type: "button",
							disabled: saving.value,
							onClick: _cache[4] || (_cache[4] = ($event) => selected.value = [])
						}, "清除选择", 8, _hoisted_21)
					], 64))])) : (0, vendor.Ct)("", true),
					rows.value.tags.length ? (0, vendor.Kt)(((0, vendor.It)(), (0, vendor.wt)("ul", _hoisted_22, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(rows.value.tags, (tag) => {
						return (0, vendor.Kt)(((0, vendor.It)(), (0, vendor.wt)("li", {
							key: tag.id,
							class: "tags-row [border-bottom:1px_solid_var(--line)]"
						}, [
							(0, vendor.xt)("div", _hoisted_23, [
								(0, vendor.xt)("label", _hoisted_24, [(0, vendor.Kt)((0, vendor.xt)("input", {
									"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => selected.value = $event),
									type: "checkbox",
									value: tag.id,
									"aria-label": "选择 " + tag.name,
									disabled: saving.value
								}, null, 8, _hoisted_25), [[vendor.ft, selected.value]])]),
								(0, vendor.xt)("div", _hoisted_26, [
									(0, vendor.xt)("span", {
										class: "tag-color",
										style: (0, vendor.rn)({ backgroundColor: tag.color || __props.page.defaultColor }),
										"aria-hidden": "true"
									}, null, 4),
									(0, vendor.xt)("strong", {
										class: "tag-name wrap-anywhere",
										title: tag.name
									}, (0, vendor.in)((0, vendor.tn)(tags).translate?.(tag.name) || tag.name), 9, _hoisted_27),
									tag.watched ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_28, "关注")) : (0, vendor.Ct)("", true),
									tag.hidden ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_29, "隐藏")) : (0, vendor.Ct)("", true),
									(0, vendor.xt)("span", _hoisted_30, "权重 " + (0, vendor.in)(tag.weight), 1)
								]),
								__props.page.canEdit ? ((0, vendor.It)(), (0, vendor.wt)("button", {
									key: 0,
									class: "pill",
									type: "button",
									"aria-label": (editor.value?.tagId === tag.id ? "收起 " : "编辑 ") + tag.name,
									"aria-expanded": editor.value?.tagId === tag.id,
									"aria-controls": editor.value?.tagId === tag.id ? (0, vendor.tn)(editorId) + "-" + tag.id : void 0,
									disabled: saving.value,
									onClick: ($event) => toggleEditor($event, tag.id)
								}, (0, vendor.in)(editor.value?.tagId === tag.id ? "收起" : "编辑"), 9, _hoisted_31)) : (0, vendor.Ct)("", true)
							]),
							(0, vendor.Dt)(vendor.ut, {
								name: "tag-expand",
								onBeforeLeave: makeInert
							}, {
								default: (0, vendor.Gt)(() => [editor.value?.tagId === tag.id ? ((0, vendor.It)(), (0, vendor.wt)("div", {
									key: 0,
									id: (0, vendor.tn)(editorId) + "-" + tag.id,
									class: "tags-row-editor"
								}, [(0, vendor.xt)("div", null, [(0, vendor.Dt)(TagEditor_default, {
									tag,
									"default-color": __props.page.defaultColor,
									saving: saving.value,
									error: feedback.value?.type === "error" && feedback.value.tagId === tag.id ? feedback.value.text : void 0,
									onSave: save,
									onCancel: closeEditor
								}, null, 8, [
									"tag",
									"default-color",
									"saving",
									"error"
								])])], 8, _hoisted_32)) : (0, vendor.Ct)("", true)]),
								_: 2
							}, 1024),
							feedback.value?.type === "status" && feedback.value.tagId === tag.id ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_33, (0, vendor.in)(feedback.value.text), 1)) : (0, vendor.Ct)("", true)
						])), [[vendor.ht, tag.id !== rows.value.hiddenId]]);
					}), 128))], 512)), [[vendor.ht, rows.value.count > 0]]) : (0, vendor.Ct)("", true),
					!rows.value.count ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_34, (0, vendor.in)(filter.value.trim() ? "没有匹配的标签。" : "此组还没有标签。"), 1)) : (0, vendor.Ct)("", true)
				], 8, _hoisted_1$4);
			};
		}
	});
	var _hoisted_1$3 = {
		key: 0,
		class: "notice flex flex-wrap items-center gap-3",
		role: "alert"
	};
	var _hoisted_2$2 = { class: "grow" };
	var _hoisted_3$2 = ["href"];
	var _hoisted_4$1 = {
		key: 1,
		class: "notice",
		role: "status"
	};
	var _hoisted_5$1 = {
		key: 7,
		class: "notice"
	};
	var _hoisted_6$1 = { class: "flex flex-wrap gap-2" };
	var _hoisted_7$1 = ["href", "onClick"];
	var AppPageContent_default = /* @__PURE__ */ (0, vendor.Ot)({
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
			const props = __props;
			const emit = __emit;
			const { page, navigate, currentUrl, pending, failure, restoringReader, activeReader: reader, loadPreviousFailure, readerRevision, retryNavigation, retryLoadMore, commitTagChange } = props.navigation;
			const { home, galleryReadHref, openCommentLink, startGalleryReading } = props.routing;
			const { selectingGalleries, readingGallery, galleryProgress, savedForLater, catalogLists, savedCatalogHrefs, cardActionSheet, openCardActionSheet, toggleReadLater, saveSelectedForLater, requestRemoval, readAll } = props.library;
			const { readerSeekFailure, readerFrames, scrollY, returningToTop, readerPagesAhead, readerPagesBehind, readerProgressDragging, readerBuffer, brokenImages, imageRetryErrors, retryingImages, markBroken, rememberImage, retryImage, loadOriginalImage } = props.readerUi;
			const { tagSearch, openTagSearch } = props.gallerySearch;
			const { sectionErrors, bookmarksBusy } = (0, vendor.lt)(useReadingLibraryStore());
			const libraryError = (0, vendor.bt)(() => sectionErrors.value.progress ?? sectionErrors.value.later);
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [
					(0, vendor.tn)(failure) && !(0, vendor.tn)(readerSeekFailure) ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_1$3, [
						(0, vendor.xt)("span", _hoisted_2$2, (0, vendor.in)((0, vendor.tn)(failure).message), 1),
						(0, vendor.xt)("button", {
							type: "button",
							class: "pill",
							onClick: _cache[0] || (_cache[0] = (...args) => (0, vendor.tn)(retryNavigation) && (0, vendor.tn)(retryNavigation)(...args))
						}, "重试"),
						__props.nativeLink ? ((0, vendor.It)(), (0, vendor.wt)("a", {
							key: 0,
							class: "pill",
							href: __props.nativeLink((0, vendor.tn)(failure).url)
						}, "打开原站", 8, _hoisted_3$2)) : (0, vendor.Ct)("", true)
					])) : (0, vendor.Ct)("", true),
					((0, vendor.tn)(page).kind === "catalog" || (0, vendor.tn)(readingGallery)) && libraryError.value ? ((0, vendor.It)(), (0, vendor.wt)("p", _hoisted_4$1, (0, vendor.in)(libraryError.value), 1)) : (0, vendor.Ct)("", true),
					(0, vendor.tn)(page).kind === "catalog" ? ((0, vendor.It)(), (0, vendor.St)(CatalogPage_default, {
						key: 2,
						selecting: (0, vendor.tn)(selectingGalleries),
						"onUpdate:selecting": _cache[1] || (_cache[1] = ($event) => (0, vendor.qt)(selectingGalleries) ? selectingGalleries.value = $event : null),
						page: (0, vendor.tn)(page),
						items: (0, vendor.tn)(catalogLists).items,
						featured: (0, vendor.tn)(catalogLists).featured,
						"list-key": (0, vendor.tn)(currentUrl),
						"saved-hrefs": (0, vendor.tn)(savedCatalogHrefs),
						busy: (0, vendor.tn)(bookmarksBusy),
						desktop: __props.desktop,
						"pending-url": (0, vendor.tn)(pending),
						"open-action-href": (0, vendor.tn)(cardActionSheet)?.gallery.href,
						onNavigate: _cache[2] || (_cache[2] = (event, href) => emit("navigate", event, href)),
						onChangeFilters: _cache[3] || (_cache[3] = (href, source) => (0, vendor.tn)(navigate)(href ?? (0, vendor.tn)(currentUrl), "push", void 0, void 0, source)),
						onSaveSelected: (0, vendor.tn)(saveSelectedForLater),
						onToggleReadLater: _cache[4] || (_cache[4] = (event, gallery) => (0, vendor.tn)(toggleReadLater)(event.currentTarget, gallery)),
						onOpenActions: (0, vendor.tn)(openCardActionSheet)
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
						"onSaveSelected",
						"onOpenActions"
					])) : (0, vendor.tn)(page).kind === "gallery" ? ((0, vendor.It)(), (0, vendor.St)(GalleryDetail_default, {
						key: 3,
						page: (0, vendor.tn)(page),
						"gallery-progress": (0, vendor.tn)(galleryProgress),
						"gallery-read-href": (0, vendor.tn)(galleryReadHref),
						"saved-for-later": (0, vendor.tn)(savedForLater),
						"bookmarks-busy": (0, vendor.tn)(bookmarksBusy),
						"active-tag": (0, vendor.tn)(tagSearch)?.tag,
						active: __props.active,
						"update-favorite": __props.navigation.updateGalleryFavorite,
						"load-comments": __props.navigation.loadGalleryComments,
						"refresh-comments": __props.navigation.refreshGalleryComments,
						"load-comment-total": __props.navigation.loadGalleryCommentTotal,
						onNavigate: _cache[5] || (_cache[5] = (event, href) => emit("navigate", event, href)),
						onOpenCommentLink: (0, vendor.tn)(openCommentLink),
						onStartReading: (0, vendor.tn)(startGalleryReading),
						onToggleBookmark: _cache[6] || (_cache[6] = ($event) => (0, vendor.tn)(toggleReadLater)($event.currentTarget, (0, vendor.tn)(readingGallery))),
						onTag: (0, vendor.tn)(openTagSearch)
					}, null, 8, [
						"page",
						"gallery-progress",
						"gallery-read-href",
						"saved-for-later",
						"bookmarks-busy",
						"active-tag",
						"active",
						"update-favorite",
						"load-comments",
						"refresh-comments",
						"load-comment-total",
						"onOpenCommentLink",
						"onStartReading",
						"onTag"
					])) : (0, vendor.tn)(page).kind === "tags" ? ((0, vendor.It)(), (0, vendor.St)(TagsPanel_default, {
						key: (0, vendor.tn)(currentUrl),
						page: (0, vendor.tn)(page),
						commit: (0, vendor.tn)(commitTagChange),
						onNavigate: _cache[7] || (_cache[7] = (event, href) => emit("navigate", event, href))
					}, null, 8, ["page", "commit"])) : (0, vendor.tn)(page).kind === "library" ? ((0, vendor.It)(), (0, vendor.St)(ReadingLibraryPage_default, {
						key: (0, vendor.tn)(page).section,
						selecting: (0, vendor.tn)(selectingGalleries),
						"onUpdate:selecting": _cache[8] || (_cache[8] = ($event) => (0, vendor.qt)(selectingGalleries) ? selectingGalleries.value = $event : null),
						section: (0, vendor.tn)(page).section,
						"starting-reading": Boolean((0, vendor.tn)(pending)),
						desktop: __props.desktop,
						"open-action-href": (0, vendor.tn)(cardActionSheet)?.gallery.href,
						onNavigate: _cache[9] || (_cache[9] = (event, href) => emit("navigate", event, href)),
						onOpenActions: (0, vendor.tn)(openCardActionSheet),
						onRemove: _cache[10] || (_cache[10] = (change, event, title) => (0, vendor.tn)(requestRemoval)(change, event.currentTarget, title)),
						onReadAll: (0, vendor.tn)(readAll)
					}, null, 8, [
						"selecting",
						"section",
						"starting-reading",
						"desktop",
						"open-action-href",
						"onOpenActions",
						"onReadAll"
					])) : (0, vendor.tn)(page).kind === "sync-settings" ? ((0, vendor.It)(), (0, vendor.St)(SyncSettingsPage_default, {
						key: 6,
						settings: __props.syncSettings
					}, null, 8, ["settings"])) : (0, vendor.tn)(page).kind === "rate-limited" ? ((0, vendor.It)(), (0, vendor.wt)("section", _hoisted_5$1, [
						(0, vendor.xt)("h1", null, (0, vendor.in)((0, vendor.tn)(page).title), 1),
						_cache[12] || (_cache[12] = (0, vendor.xt)("p", null, "你仍可从浏览历史或稍后阅读打开已缓存的画廊和阅读页。", -1)),
						(0, vendor.xt)("div", _hoisted_6$1, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)((0, vendor.tn)(librarySections), (label, section) => {
							return (0, vendor.It)(), (0, vendor.wt)("a", {
								key: section,
								class: "pill",
								href: (0, vendor.tn)(libraryUrl)((0, vendor.tn)(home), section),
								onClick: ($event) => emit("navigate", $event, (0, vendor.tn)(libraryUrl)((0, vendor.tn)(home), section))
							}, (0, vendor.in)(label), 9, _hoisted_7$1);
						}), 128))])
					])) : ((0, vendor.It)(), (0, vendor.St)(ReaderPages_default, {
						key: (0, vendor.tn)(readerRevision),
						ref: __props.navigation.readerPages,
						title: (0, vendor.tn)(reader)?.title,
						frames: (0, vendor.tn)(readerFrames),
						viewport: __props.viewport,
						"preserve-edge-position": __props.preserveEdgePosition,
						active: __props.active,
						"load-thumbnails": __props.navigation.loadReaderThumbnails,
						"load-reader-image": __props.loadReaderImage,
						"scroll-top": (0, vendor.tn)(scrollY),
						"track-position": !(0, vendor.tn)(pending) && !(0, vendor.tn)(restoringReader),
						"returning-to-top": (0, vendor.tn)(returningToTop),
						"pages-ahead": (0, vendor.tn)(readerPagesAhead),
						"pages-behind": (0, vendor.tn)(readerPagesBehind),
						"preload-paused": (0, vendor.tn)(readerProgressDragging),
						buffer: (0, vendor.tn)(readerBuffer),
						busy: __props.busy,
						"broken-images": (0, vendor.tn)(brokenImages),
						"image-retry-errors": (0, vendor.tn)(imageRetryErrors),
						"retrying-images": (0, vendor.tn)(retryingImages),
						"load-previous-failure": (0, vendor.tn)(loadPreviousFailure),
						"native-link": __props.nativeLink,
						onRetryPrevious: _cache[11] || (_cache[11] = ($event) => (0, vendor.tn)(retryLoadMore)("previous")),
						onImageError: (0, vendor.tn)(markBroken),
						onImageLoad: (0, vendor.tn)(rememberImage),
						onRetryImage: (0, vendor.tn)(retryImage),
						onLoadOriginalImage: (0, vendor.tn)(loadOriginalImage),
						onShowPage: __props.navigation.showReaderFrame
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
					]))
				], 64);
			};
		}
	});
	var _hoisted_1$2 = {
		id: "better-eh-reader-progress",
		class: "reader-progress"
	};
	var _hoisted_2$1 = {
		key: 0,
		class: "reader-progress-error",
		role: "alert"
	};
	var _hoisted_3$1 = ["onKeydown"];
	var _hoisted_4 = { class: "reader-chapters-header" };
	var _hoisted_5 = [
		"aria-current",
		"disabled",
		"onClick"
	];
	var _hoisted_6 = { class: "reader-chapter-number" };
	var _hoisted_7 = { class: "reader-progress-bar" };
	var _hoisted_8 = {
		key: 0,
		class: "reader-progress-preview pointer-events-none absolute bottom-[calc(100%+16px)] z-1 w-[108px] overflow-hidden rounded-ui border border-solid border-line bg-surface shadow-lg",
		"aria-hidden": "true"
	};
	var _hoisted_9 = { class: "grid h-[min(132px,28dvh)] place-items-center bg-panel text-muted" };
	var _hoisted_10 = {
		key: 1,
		class: "text-xs"
	};
	var _hoisted_11 = { class: "px-2 py-1 text-center text-xs font-semibold tabular-nums" };
	var _hoisted_12 = [
		"max",
		"value",
		"disabled",
		"aria-valuetext"
	];
	var _hoisted_13 = { class: "reader-count min-w-[58px] text-center font-[650] whitespace-nowrap tabular-nums" };
	var _hoisted_14 = ["aria-label", "aria-expanded"];
	var ReaderProgress_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "ReaderProgress",
		props: /*@__PURE__*/ (0, vendor.At)({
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
			"chaptersOpen": {
				type: Boolean,
				required: true
			},
			"chaptersOpenModifiers": {},
			"dragging": {
				type: Boolean,
				required: true
			},
			"draggingModifiers": {}
		}),
		emits: /*@__PURE__*/ (0, vendor.At)([
			"retry",
			"preview",
			"cancelPreview"
		], ["update:chaptersOpen", "update:dragging"]),
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const chaptersOpen = (0, vendor.Ht)(__props, "chaptersOpen");
			const dragging = (0, vendor.Ht)(__props, "dragging");
			const chapterToggle = (0, vendor.Ut)("chapterToggle");
			const chapterList = (0, vendor.Ut)("chapterList");
			const pointer = (0, vendor.Qt)();
			const disabled = (0, vendor.bt)(() => props.totalPages < 2 || props.pending && !props.seekingReader);
			const previewPage = (0, vendor.bt)(() => props.visible && !disabled.value && pointer.value !== void 0 ? props.currentPage : void 0);
			const progress = (0, vendor.bt)(() => props.totalPages > 1 ? (props.currentPage - 1) / (props.totalPages - 1) : 0);
			const thumbnails = (0, vendor.Zt)(/* @__PURE__ */ new Map());
			const thumbnail = (0, vendor.bt)(() => previewPage.value === void 0 ? void 0 : thumbnails.get(previewPage.value));
			const failedPage = (0, vendor.Qt)();
			const { start: scheduleThumbnail, stop: stopThumbnail } = (0, vendor.at)(loadThumbnail, 100, { immediate: false });
			let request;
			async function loadThumbnail() {
				const index = previewPage.value;
				if (index === void 0 || thumbnails.has(index) || failedPage.value === index || request) return;
				const controller = new AbortController();
				request = controller;
				try {
					const items = await props.loadThumbnails(props.activeChapter, index, controller.signal);
					if (controller.signal.aborted) return;
					for (const item of items) if (item.image) thumbnails.set(item.index, item);
					if (!thumbnails.has(index)) thumbnails.set(index, void 0);
				} catch {
					if (!controller.signal.aborted) failedPage.value = index;
				} finally {
					if (request === controller) {
						request = void 0;
						if (previewPage.value !== void 0 && previewPage.value !== index) scheduleThumbnail();
					}
				}
			}
			function startDrag(event) {
				if (disabled.value || !event.isPrimary || event.button !== 0) return;
				chaptersOpen.value = false;
				failedPage.value = void 0;
				pointer.value = event.pointerId;
				dragging.value = true;
			}
			function stopDrag() {
				pointer.value = void 0;
				dragging.value = false;
				stopThumbnail();
			}
			(0, vendor.X)(window, ["pointerup", "pointercancel"], (event) => {
				if (event.pointerId === pointer.value) stopDrag();
			});
			(0, vendor.X)(window, "blur", stopDrag);
			(0, vendor.Wt)(previewPage, (index) => {
				if (index !== void 0) scheduleThumbnail();
				else stopThumbnail();
			});
			(0, vendor.Wt)([() => props.visible, disabled], ([visible, blocked]) => {
				if (!visible || blocked) stopDrag();
			});
			(0, vendor.Wt)(() => props.galleryHref, () => {
				stopDrag();
				request?.abort();
				request = void 0;
				thumbnails.clear();
			});
			(0, vendor.Jt)(() => {
				stopDrag();
				request?.abort();
			});
			async function toggleChapterList() {
				chaptersOpen.value = !chaptersOpen.value;
				await (0, vendor.Mt)();
				if (chaptersOpen.value) {
					const list = chapterList.value;
					const active = list?.querySelector("[aria-current='true']");
					if (active) list?.scrollTo({
						top: active.offsetTop,
						behavior: "instant"
					});
				} else chapterToggle.value?.focus({ preventScroll: true });
			}
			async function selectReaderChapter(chapter) {
				if (await props.openChapter(chapter) && chaptersOpen.value) await toggleChapterList();
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("div", _hoisted_1$2, [
					__props.error ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_2$1, [(0, vendor.xt)("span", null, (0, vendor.in)(__props.error), 1), (0, vendor.xt)("button", {
						type: "button",
						class: "pill",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("retry"))
					}, "重试")])) : (0, vendor.Ct)("", true),
					__props.chapters ? (0, vendor.Kt)(((0, vendor.It)(), (0, vendor.wt)("section", {
						key: 1,
						id: "better-eh-reader-chapters",
						class: "reader-chapters",
						"aria-labelledby": "better-eh-reader-chapters-title",
						onKeydown: (0, vendor.gt)((0, vendor._t)(toggleChapterList, ["stop"]), ["esc"])
					}, [(0, vendor.xt)("header", _hoisted_4, [_cache[3] || (_cache[3] = (0, vendor.xt)("h2", { id: "better-eh-reader-chapters-title" }, "章节", -1)), (0, vendor.xt)("button", {
						class: "icon-button",
						type: "button",
						"aria-label": "收起章节列表",
						"aria-controls": "better-eh-reader-chapters",
						onClick: toggleChapterList
					}, [(0, vendor.Dt)((0, vendor.tn)(vendor.z), {
						size: 20,
						"aria-hidden": "true"
					})])]), (0, vendor.xt)("ol", {
						ref_key: "chapterList",
						ref: chapterList,
						class: "reader-chapter-list"
					}, [((0, vendor.It)(true), (0, vendor.wt)(vendor.vt, null, (0, vendor.Rt)(__props.chapters, (chapter, index) => {
						return (0, vendor.It)(), (0, vendor.wt)("li", { key: chapter.href }, [(0, vendor.xt)("button", {
							type: "button",
							"aria-current": index === __props.activeChapter ? "true" : void 0,
							disabled: __props.pending,
							onClick: ($event) => selectReaderChapter(index)
						}, [(0, vendor.xt)("span", _hoisted_6, (0, vendor.in)(index + 1), 1), (0, vendor.xt)("span", null, (0, vendor.in)(chapter.title), 1)], 8, _hoisted_5)]);
					}), 128))], 512)], 40, _hoisted_3$1)), [[vendor.ht, chaptersOpen.value]]) : (0, vendor.Ct)("", true),
					(0, vendor.xt)("div", _hoisted_7, [
						(0, vendor.xt)("div", {
							class: "relative flex min-w-0 flex-1",
							style: (0, vendor.rn)({ "--reader-progress-ratio": progress.value })
						}, [previewPage.value !== void 0 ? ((0, vendor.It)(), (0, vendor.wt)("div", _hoisted_8, [(0, vendor.xt)("div", _hoisted_9, [thumbnail.value ? ((0, vendor.It)(), (0, vendor.St)(ThumbnailTile_default, {
							key: 0,
							thumb: thumbnail.value,
							fill: ""
						}, null, 8, ["thumb"])) : failedPage.value === previewPage.value || (0, vendor.tn)(thumbnails).has(previewPage.value) ? ((0, vendor.It)(), (0, vendor.wt)("span", _hoisted_10, "暂无缩略图")) : ((0, vendor.It)(), (0, vendor.St)(LoadingSpinner_default, {
							key: 2,
							size: 20
						}))]), (0, vendor.xt)("div", _hoisted_11, (0, vendor.in)(previewPage.value) + " / " + (0, vendor.in)(__props.totalPages) + " 页 ", 1)])) : (0, vendor.Ct)("", true), (0, vendor.xt)("input", {
							type: "range",
							min: "1",
							max: Math.max(1, __props.totalPages),
							value: __props.currentPage,
							disabled: disabled.value,
							"aria-label": "阅读进度",
							"aria-valuetext": `第 ${__props.currentPage} 页${__props.totalPages ? `，共 ${__props.totalPages} 页` : ""}`,
							onInput: _cache[1] || (_cache[1] = ($event) => emit("preview", $event)),
							onPointerdown: startDrag,
							onPointercancel: _cache[2] || (_cache[2] = ($event) => emit("cancelPreview"))
						}, null, 40, _hoisted_12)], 4),
						(0, vendor.xt)("output", _hoisted_13, (0, vendor.in)(__props.currentPage) + " / " + (0, vendor.in)(__props.totalPages || "—") + " 页", 1),
						__props.chapters ? ((0, vendor.It)(), (0, vendor.wt)("button", {
							key: 0,
							ref_key: "chapterToggle",
							ref: chapterToggle,
							type: "button",
							class: "icon-button",
							"aria-label": chaptersOpen.value ? "收起章节列表" : "展开章节列表",
							"aria-expanded": chaptersOpen.value,
							"aria-controls": "better-eh-reader-chapters",
							onClick: toggleChapterList
						}, [chaptersOpen.value ? ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.z), {
							key: 0,
							size: 20,
							"aria-hidden": "true"
						})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.R), {
							key: 1,
							size: 20,
							"aria-hidden": "true"
						}))], 8, _hoisted_14)) : (0, vendor.Ct)("", true)
					])
				]);
			};
		}
	});
	var _hoisted_1$1 = ["aria-label", "aria-expanded"];
	var AppReaderControls_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "AppReaderControls",
		props: {
			navigation: {},
			readerUi: {},
			readerTotal: {},
			desktop: { type: Boolean },
			active: { type: Boolean }
		},
		setup(__props) {
			const props = __props;
			const { activeReader: reader, readingQueue, readerChapter, currentUrl, pending, seekingReader, retryNavigation } = props.navigation;
			const { readerChrome, chromeVisible, chaptersOpen, readerProgressDragging, readerDisplayIndex, readerSeekFailure, toggleReaderChrome, selectReaderChapter, previewReaderPage, clearReaderPreview } = props.readerUi;
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [(0, vendor.tn)(reader) && __props.desktop ? ((0, vendor.It)(), (0, vendor.wt)("button", {
					key: 0,
					class: "icon-button reader-menu-toggle",
					type: "button",
					"aria-label": (0, vendor.tn)(readerChrome) ? "隐藏阅读菜单" : "显示阅读菜单",
					"aria-expanded": (0, vendor.tn)(readerChrome),
					"aria-controls": "better-eh-masthead better-eh-reader-progress",
					onClick: _cache[0] || (_cache[0] = (...args) => (0, vendor.tn)(toggleReaderChrome) && (0, vendor.tn)(toggleReaderChrome)(...args))
				}, [(0, vendor.tn)(readerChrome) ? ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.a), {
					key: 0,
					size: 21,
					"aria-hidden": "true"
				})) : ((0, vendor.It)(), (0, vendor.St)((0, vendor.tn)(vendor.x), {
					key: 1,
					size: 21,
					"aria-hidden": "true"
				}))], 8, _hoisted_1$1)) : (0, vendor.Ct)("", true), (0, vendor.tn)(reader) ? (0, vendor.Kt)(((0, vendor.It)(), (0, vendor.St)(ReaderProgress_default, {
					key: 1,
					"chapters-open": (0, vendor.tn)(chaptersOpen),
					"onUpdate:chaptersOpen": _cache[1] || (_cache[1] = ($event) => (0, vendor.qt)(chaptersOpen) ? chaptersOpen.value = $event : null),
					dragging: (0, vendor.tn)(readerProgressDragging),
					"onUpdate:dragging": _cache[2] || (_cache[2] = ($event) => (0, vendor.qt)(readerProgressDragging) ? readerProgressDragging.value = $event : null),
					chapters: (0, vendor.tn)(readingQueue),
					"active-chapter": (0, vendor.tn)(readerChapter),
					"current-page": (0, vendor.tn)(readerDisplayIndex),
					"total-pages": __props.readerTotal,
					visible: (0, vendor.tn)(chromeVisible) && __props.active,
					"gallery-href": __props.navigation.readerGalleryUrl((0, vendor.tn)(reader)) ?? (0, vendor.tn)(currentUrl),
					pending: Boolean((0, vendor.tn)(pending)),
					"seeking-reader": (0, vendor.tn)(seekingReader),
					error: (0, vendor.tn)(readerSeekFailure)?.message,
					"open-chapter": (0, vendor.tn)(selectReaderChapter),
					"load-thumbnails": __props.navigation.loadReaderThumbnails,
					onRetry: (0, vendor.tn)(retryNavigation),
					onPreview: (0, vendor.tn)(previewReaderPage),
					onCancelPreview: (0, vendor.tn)(clearReaderPreview)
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
				])), [[vendor.ht, (0, vendor.tn)(chromeVisible)]]) : (0, vendor.Ct)("", true)], 64);
			};
		}
	});
	var _hoisted_1 = {
		class: "pagination",
		"aria-label": "分页"
	};
	var _hoisted_2 = ["href"];
	var _hoisted_3 = ["href"];
	var PageLinks_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "PageLinks",
		props: {
			previous: {},
			next: {}
		},
		emits: ["navigate"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)("nav", _hoisted_1, [__props.previous ? ((0, vendor.It)(), (0, vendor.wt)("a", {
					key: 0,
					class: "pill",
					href: __props.previous,
					onClick: _cache[0] || (_cache[0] = ($event) => emit("navigate", $event, __props.previous))
				}, [(0, vendor.Dt)((0, vendor.tn)(vendor.K), {
					size: 16,
					"aria-hidden": "true"
				}), _cache[2] || (_cache[2] = (0, vendor.Et)(" 上一页 ", -1))], 8, _hoisted_2)) : (0, vendor.Ct)("", true), __props.next ? ((0, vendor.It)(), (0, vendor.wt)("a", {
					key: 1,
					class: "pill next",
					href: __props.next,
					onClick: _cache[1] || (_cache[1] = ($event) => emit("navigate", $event, __props.next))
				}, [_cache[3] || (_cache[3] = (0, vendor.Et)(" 下一页 ", -1)), (0, vendor.Dt)((0, vendor.tn)(vendor.G), {
					size: 16,
					"aria-hidden": "true"
				})], 8, _hoisted_3)) : (0, vendor.Ct)("", true)]);
			};
		}
	});
	function syncSettingsUrl(home) {
		const url = new URL(home);
		url.hash = "better-eh-sync-settings";
		return url.href;
	}
	function useAppRouting(navigation, readerUi, library, adapter, getNativeLink, readLibrary, activate, canConfigureSync) {
		const { page, currentUrl, readNavigationState, readingQueue, navigate, activeReader: reader } = navigation;
		const { readerFrames, activeFramePosition } = readerUi;
		const { galleryProgress, readingGallery } = library;
		const links = createLinks();
		function createLinks() {
			const activeUrl = (0, vendor.bt)(() => new URL(currentUrl.value));
			const home = (0, vendor.bt)(() => adapter.home(activeUrl.value));
			return {
				activeUrl,
				home,
				nativeHref: (0, vendor.bt)(() => page.value.kind === "library" || page.value.kind === "sync-settings" ? void 0 : getNativeLink()?.(readerFrames.value[activeFramePosition.value]?.href ?? currentUrl.value)),
				navigationItems: (0, vendor.bt)(() => {
					const nativeLink = getNativeLink();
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
						...canConfigureSync() ? [{
							id: "sync-settings",
							label: "同步设置",
							href: syncSettingsUrl(home.value)
						}] : []
					];
				}),
				galleryReadHref: (0, vendor.bt)(() => {
					const current = page.value;
					if (current.kind !== "gallery") return;
					const thumbnails = current.thumbnails;
					return adapter.readerPageUrl?.(new URL(current.href), 1) ?? (galleryProgress.value ? thumbnails.find((thumb) => thumb.index === 1)?.href : thumbnails[0]?.href);
				}),
				back: (0, vendor.bt)(() => {
					const current = page.value;
					if (current.kind === "sync-settings") {
						const previous = readNavigationState()?.previousUrl;
						return {
							href: previous ?? home.value,
							label: "返回",
							useHistory: Boolean(previous)
						};
					}
					if (current.kind !== "reader" && current.kind !== "gallery") return;
					const state = readNavigationState();
					const previous = state?.previousUrl;
					if (current.kind === "gallery") return {
						href: previous ?? home.value,
						label: "返回",
						useHistory: Boolean(state?.betterEh)
					};
					if (readingQueue.value) return {
						href: libraryUrl(home.value, "later"),
						label: "返回稍后阅读",
						useHistory: state?.previousKind === "library"
					};
					const gallery = reader.value?.gallery;
					if (previous && state?.previousKind === "gallery") {
						const previousGallery = new URL(previous);
						const galleryUrl = gallery && new URL(gallery);
						if (!galleryUrl || previousGallery.origin === galleryUrl.origin && previousGallery.pathname.replace(/\/$/, "") === galleryUrl.pathname.replace(/\/$/, "")) return {
							href: previous,
							label: "返回画廊",
							useHistory: true
						};
					}
					return {
						href: gallery ?? home.value,
						label: gallery ? "返回画廊" : "返回首页",
						useHistory: false
					};
				})
			};
		}
		function refreshPage() {
			if (page.value.kind === "library") return readLibrary();
			return navigate(currentUrl.value, "refresh");
		}
		function refreshFromTop() {
			const first = readerFrames.value[0];
			if (!reader.value || !first) return refreshPage();
			const chapters = readingQueue.value;
			return navigate(first.href, "refresh", void 0, chapters && {
				chapters,
				chapter: first.chapter
			});
		}
		function openCommentLink(event, href) {
			const url = new URL(href);
			const { kind } = adapter.pageCacheGroup(url);
			if (!url.hash && (kind === "gallery" || kind === "reader")) activate(event, href);
		}
		function startGalleryReading(event) {
			if (links.galleryReadHref.value) activate(event, links.galleryReadHref.value);
			else navigate(readingGallery.value?.href, "gallery-start");
		}
		function goBack(event) {
			const destination = links.back.value;
			if (!destination || !isPrimaryClick(event)) return;
			event.preventDefault();
			if (location.href !== currentUrl.value) return;
			if (destination.useHistory) history.back();
			else navigate(destination.href, "replace");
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
		const refreshBlocked = (0, vendor.bt)(() => page.value.kind === "sync-settings" || Boolean(pending.value || savingTags.value));
		return {
			refreshBlocked,
			pullRefreshBlocked: (0, vendor.bt)(() => refreshBlocked.value || hasPrevious.value || loadingPrevious.value),
			virtual: (0, vendor.bt)(() => page.value.kind !== "tags" && page.value.kind !== "sync-settings" && page.value.kind !== "rate-limited"),
			scrollItemKeys: (0, vendor.bt)(() => {
				const current = page.value;
				if (current.kind === "catalog") return current.items.map((item) => item.href);
				if (current.kind === "gallery") return current.thumbnails.map((item) => item.href);
				if (current.kind === "reader") return readerFrames.value.map((frame) => frame.href);
			}),
			contentAttrs: (0, vendor.bt)(() => ({
				class: {
					"shell main": true,
					"reader-main": Boolean(reader.value)
				},
				"aria-busy": busy.value,
				tabindex: reader.value && !desktopNavigation.value ? 0 : void 0,
				"aria-label": reader.value && !desktopNavigation.value ? "阅读内容，按回车切换菜单" : void 0,
				onClick: tapReader,
				onKeydown: (event) => {
					if (event.key === "Enter" && event.target === event.currentTarget && reader.value && !desktopNavigation.value) toggleReaderChrome();
				}
			}))
		};
	}
	function getFlightCenter(element) {
		const bounds = element.getBoundingClientRect();
		if (!bounds.width || !bounds.height) return;
		const x = bounds.left + bounds.width / 2;
		const y = bounds.top + bounds.height / 2;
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
		const last = page.frames?.at(-1)?.index ?? page.index;
		return Boolean(page.next && (!page.total || last < page.total));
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
			if (!start || !destination || !token.value || reducedMotion.value) return false;
			const end = getFlightCenter(destination);
			if (!end) return false;
			cancel();
			const arcHeight = Math.min(160, Math.hypot(end.x - start.x, end.y - start.y) * .35);
			const frames = Array.from({ length: 9 }, (_, step) => {
				const progress = step / 8;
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
			return true;
		}
		(0, vendor.Jt)(cancel);
		return {
			cancel,
			fly
		};
	}
	function useBookmarkFlight(app, reducedMotion) {
		const token = (0, vendor.Qt)(null);
		const noticeDestination = (0, vendor.Qt)(null);
		const { cancel, fly } = useIconFlight(token, reducedMotion);
		function sidebarDestination() {
			const sidebar = app.value?.querySelector(".site-sidebar");
			const icon = sidebar?.querySelector("[data-section='later'] svg");
			if (!sidebar || !icon) return;
			const point = getFlightCenter(icon);
			const { top, bottom } = sidebar.getBoundingClientRect();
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
		const statuses = [...result.items.values()];
		return [
			["applied", "已完成"],
			["conflict", "存在冲突"],
			["unknown", "未确认"],
			["unsent", "未发送"],
			["failed", "本地保存失败"]
		].flatMap(([status, label]) => {
			const count = statuses.filter((value) => value === status).length;
			return count ? [`${count} 项${label}`] : [];
		}).join("，") + "。";
	}
	function useGalleryLibrary({ adapter, navigation, app, desktop, reducedMotion }) {
		const { activeReader: reader, currentUrl, readerGalleryUrl, page, readerChapter, readerIndex, readerSections, readingQueue, startReadingQueue } = navigation;
		const readingLibrary = useReadingLibraryStore();
		const { library, savingLibrary, bookmarksBusy, historyByGalleryHref, progressByGalleryHref, savedGalleryUrls } = (0, vendor.lt)(readingLibrary);
		const { changeLibrary } = readingLibrary;
		const selectingGalleries = (0, vendor.Qt)(false);
		const cardActionSheet = (0, vendor.Qt)();
		const cardActionDialog = (0, vendor.Qt)(null);
		let cardActionTrigger;
		const libraryNotice = (0, vendor.Qt)();
		const { start: startLibraryNotice, stop: stopLibraryNotice } = (0, vendor.at)(() => libraryNotice.value = void 0, 4800, { immediate: false });
		const bookmarkFlight = useBookmarkFlight(app, reducedMotion);
		const pendingRemoval = (0, vendor.Qt)();
		const removalError = (0, vendor.Qt)("");
		const removalDialog = (0, vendor.bt)(() => {
			const request = pendingRemoval.value;
			if (!request) return;
			if (request.change.type === "remove-many") {
				const section = librarySections[request.change.section];
				return {
					title: `从${section}批量删除？`,
					message: `将从${section}移除所选的 ${request.change.hrefs.length} 条记录。`,
					confirmLabel: "确认删除"
				};
			}
			const section = request.change.type === "remove-from-history" ? librarySections.history : librarySections.later;
			return {
				title: `从${section}移除？`,
				message: `将从${section}移除《${request.title}》。`,
				confirmLabel: "确认删除"
			};
		});
		const derived = createGalleryLists();
		const { readingGallery, cardRemovalSection } = derived;
		function watchLibrary() {
			(0, vendor.Wt)(currentUrl, () => {
				selectingGalleries.value = false;
				pendingRemoval.value = void 0;
				cardActionSheet.value = void 0;
				cardActionTrigger = void 0;
				libraryNotice.value = void 0;
				stopLibraryNotice();
				bookmarkFlight.cancel();
			});
			(0, vendor.Wt)([
				currentUrl,
				readerIndex,
				navigation.restoringReader
			], () => {
				if (navigation.restoringReader.value) return;
				const gallery = readingGallery.value;
				if (!gallery) return;
				const section = readerSections.value.find(({ chapter }) => chapter === readerChapter.value);
				const frame = (section && readerPageFrames(section.page, section.url))?.find(({ index }) => index === readerIndex.value);
				const progress = frame ? {
					href: frame.href,
					index: frame.index
				} : void 0;
				changeLibrary({
					type: "visit",
					gallery,
					progress
				});
			}, {
				immediate: true,
				flush: "post"
			});
			(0, vendor.Wt)(desktop, (wide) => {
				if (wide) closeCardActionSheet();
			});
		}
		function createGalleryLists() {
			const readingGallery = (0, vendor.bt)(() => {
				const current = page.value;
				if (current.kind === "gallery") {
					const { href, cover, pages, title } = current;
					return {
						href: galleryKey(href),
						cover,
						pages,
						title
					};
				}
				if (reader.value) {
					const queued = readingQueue.value?.[readerChapter.value];
					if (queued) return {
						...queued,
						pages: reader.value.total || queued.pages
					};
					const href = readerGalleryUrl(reader.value);
					if (href) return {
						href: galleryKey(href),
						title: reader.value.title,
						pages: reader.value.total
					};
				}
			});
			const galleryProgress = (0, vendor.bt)(() => {
				if (page.value.kind !== "gallery" || !readingGallery.value) return;
				const progress = progressByGalleryHref.value[readingGallery.value.href];
				return progress && progress.index > 1 ? progress : void 0;
			});
			const savedForLater = (0, vendor.bt)(() => savedGalleryUrls.value.has(readingGallery.value?.href ?? ""));
			const cardRemovalSection = (0, vendor.bt)(() => {
				const sheet = cardActionSheet.value;
				if (!sheet) return;
				return sheet.section ?? (savedGalleryUrls.value.has(galleryKey(sheet.gallery.href)) ? "later" : void 0);
			});
			const catalogLists = (0, vendor.bt)(() => {
				const current = page.value;
				if (current.kind !== "catalog") return { items: [] };
				const historyByHref = historyByGalleryHref.value;
				const progressByHref = progressByGalleryHref.value;
				const hasProgress = Object.keys(progressByHref).length > 0;
				const withProgress = (items) => {
					if (!hasProgress) return items;
					return items.map((item) => {
						const href = galleryKey(item.href);
						const progress = progressByHref[href];
						if (!progress) return item;
						return {
							...item,
							pages: item.pages || historyByHref.get(href)?.gallery.pages || 0,
							progressIndex: progress.index
						};
					});
				};
				const featured = current.featured;
				return {
					items: withProgress(current.items),
					featured: featured && {
						...featured,
						items: withProgress(featured.items)
					}
				};
			});
			const savedCatalogHrefs = (0, vendor.bt)(() => {
				const saved = savedGalleryUrls.value;
				if (!saved.size) return /* @__PURE__ */ new Set();
				const { items, featured } = catalogLists.value;
				const galleries = featured ? [...featured.items, ...items] : items;
				return new Set(galleries.filter((item) => saved.has(galleryKey(item.href))).map((item) => item.href));
			});
			return {
				readingGallery,
				readerTotal: (0, vendor.bt)(() => {
					if (!reader.value) return 0;
					const href = readingGallery.value?.href;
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
			const url = new URL(href);
			return adapter.canonicalGalleryUrl?.(url) ?? url.href;
		}
		function requestRemoval(change, source, title) {
			if (savingLibrary.value || pendingRemoval.value) return;
			const trigger = source instanceof HTMLElement ? source : void 0;
			libraryNotice.value = void 0;
			stopLibraryNotice();
			removalError.value = "";
			pendingRemoval.value = {
				change,
				trigger,
				title
			};
		}
		async function closeRemoval() {
			const trigger = pendingRemoval.value?.trigger;
			const url = currentUrl.value;
			pendingRemoval.value = void 0;
			await (0, vendor.Mt)();
			if (url !== currentUrl.value) return;
			(trigger?.isConnected ? trigger : app.value?.querySelector(".catalog-title h1"))?.focus({ preventScroll: true });
		}
		async function confirmRemoval() {
			const request = pendingRemoval.value;
			if (!request || savingLibrary.value) return;
			removalError.value = "";
			const result = await changeLibrary(request.change);
			if (pendingRemoval.value !== request) return;
			const hrefs = request.change.type === "remove-many" ? request.change.hrefs : [request.change.href];
			const remaining = hrefs.filter((href) => result?.items.get(href) !== "applied");
			if (remaining.length) {
				removalError.value = writeFeedback(result);
				if (request.change.type === "remove-many" && remaining.length < hrefs.length) pendingRemoval.value = {
					...request,
					change: {
						...request.change,
						hrefs: remaining
					}
				};
				return;
			}
			const url = currentUrl.value;
			if (request.change.type === "remove-many") selectingGalleries.value = false;
			await closeRemoval();
			if (currentUrl.value !== url) return;
			libraryNotice.value = { text: removalMessages[request.change.type] };
			startLibraryNotice();
		}
		function openCardActionSheet(event, gallery, section) {
			if (bookmarksBusy.value || !(event.currentTarget instanceof HTMLElement)) return;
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
			if (!pendingRemoval.value) cardActionTrigger?.focus({ preventScroll: true });
			cardActionTrigger = void 0;
		}
		function submitCardAction(event) {
			const selection = cardActionSheet.value;
			if (!selection) return;
			const section = cardRemovalSection.value;
			closeCardActionSheet();
			if (section) {
				cardActionDialog.value?.closeDialog();
				requestRemoval({
					type: section === "history" ? "remove-from-history" : "remove-from-later",
					href: selection.section ? selection.gallery.href : galleryKey(selection.gallery.href)
				}, selection.trigger, selection.gallery.title);
				return;
			}
			const start = getBookmarkOrigin(event.currentTarget);
			cardActionDialog.value?.closeDialog();
			toggleReadLater(selection.trigger, selection.gallery, start);
		}
		async function showBookmarkResult(saved, start, options = {}) {
			const { batch, added = saved, message } = options;
			const flewToSidebar = added && bookmarkFlight.fly(start, bookmarkFlight.sidebarDestination());
			if (flewToSidebar && !batch) return;
			libraryNotice.value = saved ? {
				text: batch ? "所选画廊已在稍后阅读" : "已加入稍后阅读",
				saved: true
			} : {
				text: message ?? "保存失败，请重试",
				failed: true
			};
			const notice = libraryNotice.value;
			startLibraryNotice();
			if (!added || flewToSidebar) return;
			await (0, vendor.Mt)();
			if (libraryNotice.value === notice) bookmarkFlight.flyToNotice(start);
		}
		async function toggleReadLater(source, gallery, start = getBookmarkOrigin(source)) {
			if (!gallery || bookmarksBusy.value) return;
			const { title, cover, pages } = gallery;
			const href = galleryKey(gallery.href);
			if (savedGalleryUrls.value.has(href)) {
				requestRemoval({
					type: "remove-from-later",
					href
				}, source, title);
				return;
			}
			libraryNotice.value = void 0;
			stopLibraryNotice();
			bookmarkFlight.cancel();
			const url = currentUrl.value;
			const result = await changeLibrary({
				type: "save-for-later",
				gallery: {
					href,
					title,
					cover,
					pages
				}
			});
			if (url === currentUrl.value) await showBookmarkResult(result?.items.get(href) === "applied", start, { message: writeFeedback(result) });
		}
		async function saveSelectedForLater(items, event, deselect) {
			if (bookmarksBusy.value || !items.length) return;
			const start = getBookmarkOrigin(event.currentTarget);
			const url = currentUrl.value;
			libraryNotice.value = void 0;
			stopLibraryNotice();
			bookmarkFlight.cancel();
			const galleries = items.map(({ href, title, cover, pages }) => ({
				href: galleryKey(href),
				title,
				cover,
				pages
			}));
			const hasNewGallery = galleries.some(({ href }) => !savedGalleryUrls.value.has(href));
			const result = await changeLibrary({
				type: "save-many-for-later",
				galleries
			});
			const completed = items.filter(({ href }) => result?.items.get(galleryKey(href)) === "applied");
			if (url !== currentUrl.value) return;
			const saved = completed.length === items.length;
			if (saved) {
				selectingGalleries.value = false;
				await (0, vendor.Mt)();
				if (url !== currentUrl.value) return;
				app.value?.querySelector(".catalog-title h1")?.focus({ preventScroll: true });
			}
			if (!saved) deselect(completed.map(({ href }) => href));
			await showBookmarkResult(saved, start, {
				batch: true,
				added: saved && hasNewGallery,
				message: writeFeedback(result)
			});
		}
		function readAll() {
			const chapters = /* @__PURE__ */ new Map();
			for (const { gallery } of library.value.later) {
				const href = galleryKey(gallery.href);
				if (!chapters.has(href)) chapters.set(href, {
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
			libraryNotice,
			stopLibraryNotice,
			startLibraryNotice,
			toggleReadLater,
			saveSelectedForLater,
			readAll
		};
	}
	function useGallerySearch(adapter, navigation, header, compactSearch, reducedMotion, activate) {
		const { currentUrl, page, navigate } = navigation;
		const searchOpen = (0, vendor.Qt)(false);
		const tagFlightElement = (0, vendor.Qt)(null);
		const tagFlight = useIconFlight(tagFlightElement, reducedMotion);
		const search = (0, vendor.Qt)(page.value.kind === "catalog" ? page.value.query : "");
		const tagSearch = (0, vendor.Qt)();
		const remainingTerms = (0, vendor.bt)(() => {
			const selected = tagSearch.value?.term.toLowerCase();
			if (!selected) return;
			const terms = searchTokens(search.value);
			const remaining = terms.filter(({ text }) => text.toLowerCase() !== selected);
			if (remaining.length !== terms.length) return remaining;
		});
		const tagInSearch = (0, vendor.bt)(() => remainingTerms.value !== void 0);
		const tags = useTagDirectoryStore();
		const { remember, refresh } = useSearchHistoryStore();
		function watchSearchContext() {
			(0, vendor.Wt)(currentUrl, () => {
				tagFlight.cancel();
				searchOpen.value = false;
				tagSearch.value = void 0;
				if (page.value.kind === "catalog") search.value = page.value.query;
			});
			(0, vendor.Wt)(compactSearch, () => {
				tagFlight.cancel();
				searchOpen.value = false;
			});
			(0, vendor.Wt)(() => page.value.kind, (kind) => {
				if (kind === "gallery" || kind === "tags") tags.load(adapter);
			}, { immediate: true });
		}
		function loadTags() {
			return tags.prepareCompletion(adapter);
		}
		function submitSearch(value = search.value) {
			searchOpen.value = false;
			const query = value.trim();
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
			const trigger = event.currentTarget;
			tagSearch.value = tagSearch.value?.trigger === trigger ? void 0 : {
				tag,
				trigger,
				href: tag.href,
				term: tag.searchTerm
			};
		}
		function dismissTagSearch(restoreFocus) {
			const trigger = tagSearch.value?.trigger;
			tagSearch.value = void 0;
			if (restoreFocus) trigger?.focus({ preventScroll: true });
		}
		async function toggleTagInSearch() {
			const selection = tagSearch.value;
			if (!selection) return;
			const { term, trigger } = selection;
			const remaining = remainingTerms.value;
			const start = remaining ? void 0 : getFlightCenter(trigger);
			dismissTagSearch(true);
			search.value = remaining ? remaining.map(({ text }) => text).join(" ") : [search.value.trimEnd(), term].filter(Boolean).join(" ");
			await (0, vendor.Mt)();
			if (start) tagFlight.fly(start, header.value?.searchIcon());
		}
		function runTagSearch(event) {
			if (!isPrimaryClick(event)) return;
			const selection = tagSearch.value;
			dismissTagSearch(true);
			if (!selection) return;
			remember(selection.term);
			activate(event, selection.href);
		}
		function openSearch() {
			searchOpen.value = true;
			refresh();
		}
		async function closeSearch(restoreFocus = true) {
			if (!searchOpen.value) return;
			searchOpen.value = false;
			await (0, vendor.Mt)();
			if (restoreFocus) header.value?.focusSearchToggle();
		}
		watchSearchContext();
		return {
			search,
			searchOpen,
			tagSearch,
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
	function createNavigationPager({ route, reader }, pagination, loader, { firstReaderPage, lastReaderPage, readerTargetUrl }, viewActive) {
		let appendController;
		function cancelLoadMore() {
			appendController?.abort();
		}
		function nextLoad(direction) {
			if (viewActive?.value === false || route.pending.value || appendController || !route.currentUrl.value) return;
			const prepend = direction === "previous";
			const routePage = route.page.value;
			const leading = prepend ? reader.firstSection.value : void 0;
			const current = leading?.page ?? routePage;
			if (current.kind === "tags" || current.kind === "library" || current.kind === "sync-settings" || current.kind === "rate-limited" || prepend && current.kind !== "reader") return;
			const chapter = prepend ? reader.previousChapter.value : current.kind === "reader" && !readerHasNext(current) ? reader.nextChapter.value : void 0;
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
			const { leading, chapter, routePage } = load;
			if (!chapter) return false;
			if (leading && entry.page.kind === "reader") {
				reader.earlierSections.value = [{
					chapter: leading.chapter - 1,
					url: entry.url,
					page: queuedReaderPage(entry.page, chapter)
				}, ...reader.earlierSections.value];
				return true;
			}
			const next = await firstReaderPage(entry, signal);
			if (signal.aborted || route.page.value !== routePage) return false;
			reader.earlierSections.value = reader.readerSections.value;
			reader.tailChapter.value += 1;
			reader.tailUrl.value = next.url;
			route.page.value = queuedReaderPage(next.page, chapter);
			return true;
		}
		function appendPage(load, entry, direction, targetUrl) {
			const { current, leading, routeUrl } = load;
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
			const nextPage = mergeFrames(current, entry.page, routeUrl, entry.url, targetUrl, direction, Boolean(reader.readingQueue.value));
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
			const load = nextLoad(direction);
			if (!load) return;
			const { prepend, routePage, leading, current, chapter, loading, errorMessage } = load;
			const request = new AbortController();
			appendController = request;
			loading.value = true;
			try {
				const targetUrl = chapter?.href ?? current[direction] ?? (prepend && current.kind === "reader" ? await readerTargetUrl(current, firstReaderIndex(current) - 1, request.signal) : void 0);
				if (!targetUrl) return;
				const entry = prepend && chapter ? await lastReaderPage(chapter, request.signal) : await loader.load(targetUrl, request.signal);
				if (request.signal.aborted || route.page.value !== routePage) return;
				if (leading && entry.page.kind !== "reader") throw new Error("无法加载上一页。");
				if (chapter) {
					if (!await appendChapter(load, entry, request.signal)) return;
				} else appendPage(load, entry, direction, targetUrl);
				errorMessage.value = void 0;
			} catch (error) {
				if (!request.signal.aborted) errorMessage.value = error instanceof Error ? error.message : "加载更多失败。";
			} finally {
				if (appendController === request) {
					appendController = void 0;
					loading.value = false;
				}
			}
		}
		async function retryLoadMore(direction = "next") {
			if (route.pending.value || appendController) return;
			if (direction === "next") pagination.loadMoreFailure.value = void 0;
			await loadMore(direction);
		}
		return {
			loadMore,
			cancelLoadMore,
			retryLoadMore
		};
	}
	function mergeFrames(current, nextPage, routeUrl, nextUrl, targetUrl, direction, hasQueue) {
		const prepend = direction === "previous";
		const oldFrames = readerPageFrames(current, routeUrl);
		const incoming = readerPageFrames(nextPage, nextUrl);
		const firstIndex = firstReaderIndex(current);
		const lastIndex = oldFrames.at(-1)?.index ?? current.index;
		const adjacentFrames = incoming.filter((frame) => prepend ? frame.index < firstIndex : frame.index > lastIndex);
		if (prepend && hasQueue && !adjacentFrames.some((frame) => frame.index === firstIndex - 1)) throw new Error(`找不到第 ${firstIndex - 1} 页。`);
		const frames = prepend ? appendUnique(adjacentFrames, oldFrames, (item) => item.href) : appendUnique(oldFrames, adjacentFrames, (item) => item.href);
		const nextLink = nextPage[direction];
		const boundary = nextLink === targetUrl || frames.length === oldFrames.length ? void 0 : nextLink;
		return {
			...current,
			[direction]: boundary,
			frames
		};
	}
	function createNavigationState(adapter, initialPage, initialUrl) {
		const currentUrl = (0, vendor.Xt)(initialUrl);
		function localPage(url) {
			const home = adapter.home(new URL(url));
			return url === syncSettingsUrl(home) ? {
				kind: "sync-settings",
				title: "同步设置"
			} : libraryPage(url, home);
		}
		const initialQueue = initialPage.kind === "reader" ? readNavigationState()?.readingQueue : void 0;
		const initialChapter = initialQueue?.chapters[initialQueue.chapter];
		const page = (0, vendor.Qt)(localPage(initialUrl) ?? (initialPage.kind === "reader" ? queuedReaderPage(initialPage, initialChapter) : initialPage));
		return {
			route: {
				currentUrl,
				page,
				pending: (0, vendor.Xt)(),
				failure: (0, vendor.Qt)(),
				refreshing: (0, vendor.Xt)(false),
				returningToStart: (0, vendor.Xt)(false),
				seekingReader: (0, vendor.Xt)(false),
				restoringReader: (0, vendor.Xt)(false),
				savingTags: (0, vendor.Xt)(false),
				galleryRestoration: (0, vendor.Qt)()
			},
			reader: createReaderState(page, initialPage, initialUrl, initialQueue),
			localPage
		};
	}
	function createReaderState(page, initialPage, initialUrl, initialQueue) {
		const readingQueue = (0, vendor.Qt)(initialQueue?.chapters);
		const readerChapter = (0, vendor.Xt)(initialQueue?.chapter ?? 0);
		const tailChapter = (0, vendor.Xt)(readerChapter.value);
		const tailUrl = (0, vendor.Xt)(initialUrl);
		const earlierSections = (0, vendor.Qt)([]);
		const readerSections = (0, vendor.bt)(() => page.value.kind === "reader" ? [...earlierSections.value, {
			chapter: tailChapter.value,
			url: tailUrl.value,
			page: page.value
		}] : []);
		const activeReader = (0, vendor.bt)(() => readerSections.value.find((section) => section.chapter === readerChapter.value)?.page);
		const firstSection = (0, vendor.bt)(() => readerSections.value[0]);
		const previousChapter = (0, vendor.bt)(() => {
			const first = firstSection.value;
			return first && firstReaderIndex(first.page) === 1 ? readingQueue.value?.[first.chapter - 1] : void 0;
		});
		const nextChapter = (0, vendor.bt)(() => readingQueue.value?.[tailChapter.value + 1]);
		return {
			readerIndex: (0, vendor.Xt)(initialPage.kind === "reader" ? initialPage.index : 0),
			readerRevision: (0, vendor.Xt)(0),
			readerPages: (0, vendor.Qt)(null),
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
		const loadingMore = (0, vendor.Xt)(false);
		const loadMoreFailure = (0, vendor.Qt)();
		const loadingPrevious = (0, vendor.Xt)(false);
		const loadPreviousFailure = (0, vendor.Qt)();
		const hasMore = (0, vendor.bt)(() => {
			const current = route.page.value;
			if (current.kind === "reader") return readerHasNext(current) || Boolean(reader.nextChapter.value);
			return "next" in current && Boolean(current.next);
		});
		const reachedEnd = (0, vendor.bt)(() => {
			if (viewActive?.value === false || hasMore.value || route.pending.value || route.failure.value || loadMoreFailure.value) return false;
			if (loadingMore.value || loadingPrevious.value) return false;
			const current = route.page.value;
			if (current.kind === "catalog") return Boolean(current.items.length || current.featured?.items.length);
			if (current.kind === "gallery") return current.thumbnails.length > 0;
			return current.kind === "reader" && (!current.total || (current.frames?.at(-1)?.index ?? current.index) >= current.total);
		});
		const canLoadNextPage = (0, vendor.bt)(() => {
			const current = route.page.value;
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
			canLoadNextChapter: (0, vendor.bt)(() => Boolean(reader.nextChapter.value) && !canLoadNextPage.value && reader.readerChapter.value === reader.tailChapter.value),
			hasPrevious: (0, vendor.bt)(() => {
				const first = reader.firstSection.value;
				if (!first) return false;
				return Boolean(reader.previousChapter.value || firstReaderIndex(first.page) > 1 && (first.page.previous || reader.readingQueue.value && first.page.gallery));
			})
		};
	}
	var snapshotLimit = 12;
	var usePagedHistoryStore = (0, vendor.st)("paged-history", () => {
		const snapshots = (0, vendor.Qt)({
			catalog: /* @__PURE__ */ new Map(),
			gallery: /* @__PURE__ */ new Map(),
			"rate-limited": /* @__PURE__ */ new Map(),
			reader: /* @__PURE__ */ new Map()
		});
		function remember(id, snapshot, entries) {
			const { catalog, gallery, reader, "rate-limited": rateLimited } = snapshots.value;
			catalog.delete(id);
			gallery.delete(id);
			rateLimited.delete(id);
			reader.delete(id);
			entries.set(id, snapshot);
			if (entries.size > snapshotLimit) {
				const oldest = entries.keys().next();
				if (!oldest.done) entries.delete(oldest.value);
			}
			(0, vendor.en)(snapshots);
		}
		function save(id, snapshot) {
			remember(id, snapshot, snapshots.value[snapshot.page.kind]);
		}
		function saveReader(id, snapshot) {
			remember(id, snapshot, snapshots.value.reader);
		}
		function restore(id, url) {
			const { catalog, gallery, "rate-limited": rateLimited } = snapshots.value;
			const snapshot = id && (catalog.get(id) ?? gallery.get(id) ?? rateLimited.get(id));
			if (snapshot && snapshot.url === url) return snapshot;
		}
		function restoreReader(id, url) {
			const snapshot = id && snapshots.value.reader.get(id);
			if (snapshot && snapshot.url === url) return snapshot;
		}
		function clearCatalogs(matches) {
			const { catalog } = snapshots.value;
			if (!matches) catalog.clear();
			else for (const [id, snapshot] of catalog) if (matches(snapshot.url)) catalog.delete(id);
			(0, vendor.en)(snapshots);
		}
		function updateGalleryFavorite(matches, favorite) {
			for (const snapshot of snapshots.value.gallery.values()) if (snapshot.page.kind === "gallery" && matches(snapshot.url)) snapshot.page = {
				...snapshot.page,
				favorite,
				favoriteNeedsRefresh: false
			};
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
	function newHistoryId() {
		return Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(2))).join("-");
	}
	function useNavigationHistory() {
		const pagedHistory = usePagedHistoryStore();
		const scrollPositions = /* @__PURE__ */ new Map();
		let entryId = readNavigationState()?.entryId ?? newHistoryId();
		if (!readNavigationState()?.entryId) history.replaceState({
			...readNavigationState(),
			entryId
		}, "");
		function isCurrentEntry() {
			return readNavigationState()?.entryId === entryId;
		}
		function remember(url, page, viewport, source, reader) {
			if (page.kind === "reader") {
				if (reader) pagedHistory.saveReader(entryId, {
					url,
					...reader
				});
				return;
			}
			const position = captureScrollPosition(viewport, source);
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
				const oldest = scrollPositions.keys().next();
				if (scrollPositions.size > 24 && !oldest.done) scrollPositions.delete(oldest.value);
			}
		}
		function commit(url, previousUrl, previousKind, readingQueue, push) {
			const previous = readNavigationState();
			const nextId = push ? newHistoryId() : previous?.entryId ?? newHistoryId();
			const state = {
				...previous,
				entryId: nextId,
				readingQueue
			};
			if (push) history.pushState({
				entryId: nextId,
				betterEh: true,
				previousUrl,
				previousKind,
				readingQueue
			}, "", url);
			else if (url !== location.href || state.readingQueue || previous?.readingQueue || !previous?.entryId) history.replaceState(state, "", url);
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
				const position = scrollPositions.get(entryId);
				return position?.url === url ? position : void 0;
			},
			clearCatalogs: pagedHistory.clearCatalogs,
			updateGalleryFavorite: pagedHistory.updateGalleryFavorite
		};
	}
	function createReaderPageResolver(adapter, loader, readerGalleryUrl) {
		async function firstReaderPage(entry, signal) {
			const gallery = entry.page.kind === "gallery" ? entry.page : void 0;
			const first = gallery && (adapter.readerPageUrl?.(new URL(gallery.href), 1) ?? gallery.thumbnails.find((thumbnail) => thumbnail.index === 1)?.href);
			const result = first ? await loader.load(first, signal) : entry;
			if (result.page.kind !== "reader" || result.page.index !== 1) throw new Error("找不到第 1 页。");
			return {
				url: result.url,
				page: result.page
			};
		}
		async function readerTargetUrl(current, index, signal) {
			const first = firstReaderIndex(current);
			const last = current.frames?.at(-1)?.index ?? current.index;
			const known = current.frames?.find((frame) => frame.index === index)?.href ?? (index === first - 1 ? current.previous : index === last + 1 ? current.next : void 0) ?? (index === 1 ? current.first : void 0);
			if (known) return known;
			const href = readerGalleryUrl(current);
			if (!href) throw new Error(`找不到第 ${index} 页。`);
			return galleryReaderUrl(new URL(href), index, signal);
		}
		async function galleryReaderUrl(gallery, index, signal, firstPage) {
			const direct = adapter.readerPageUrl?.(gallery, index);
			if (direct) return direct;
			const target = (await galleryThumbnails(gallery, index, signal, firstPage)).find((thumbnail) => thumbnail.index === index);
			if (!target) throw new Error(`找不到第 ${index} 页。`);
			return target.href;
		}
		async function galleryThumbnails(gallery, index, signal, firstPage) {
			const batchUrl = adapter.galleryThumbnailPageUrl;
			const page = firstPage ?? (await loader.load(batchUrl?.(gallery, 0) ?? gallery.href, signal)).page;
			if (page.kind !== "gallery") return [];
			const thumbnails = page.thumbnails;
			if (thumbnails.some((thumbnail) => thumbnail.index === index)) return thumbnails;
			const pageSize = thumbnails.at(-1)?.index ?? 0;
			if (!batchUrl || !pageSize || thumbnails[0]?.index !== 1 || index <= pageSize) return [];
			const batch = await loader.load(batchUrl(gallery, Math.floor((index - 1) / pageSize)), signal);
			return batch.page.kind === "gallery" ? batch.page.thumbnails : [];
		}
		async function lastReaderPage(gallery, signal) {
			const url = new URL(gallery.href);
			const entry = await loader.load(adapter.galleryThumbnailPageUrl?.(url, 0) ?? url.href, signal);
			if (entry.page.kind !== "gallery") throw new Error("无法打开上一章。");
			let total = entry.page.pages || gallery.pages;
			if (!total) {
				const first = await firstReaderPage(entry, signal);
				if (first.page.total === 1 || !first.page.total && !first.page.next) return first;
				total = first.page.total;
			}
			if (!total) throw new Error("找不到上一章的最后一页。");
			const href = await galleryReaderUrl(url, total, signal, entry.page);
			const last = await loader.load(href, signal);
			if (last.page.kind !== "reader" || last.page.index !== total) throw new Error("找不到上一章的最后一页。");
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
		const { route, reader } = state;
		const resolver = createReaderPageResolver(adapter, loader, readerGalleryUrl);
		const { galleryThumbnails } = resolver;
		function showReaderFrame(chapter, index) {
			if (viewActive?.value === false || !pageHistory.isCurrentEntry()) return;
			const chapters = reader.readingQueue.value;
			if (chapter !== reader.readerChapter.value && chapters) {
				const section = reader.readerSections.value.find((item) => item.chapter === chapter);
				if (!section) return;
				const url = section.page.frames?.find((frame) => frame.index === index)?.href ?? section.url;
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
			const state = readNavigationState();
			return current.gallery ?? (state?.previousKind === "gallery" ? state.previousUrl : void 0);
		}
		async function scrollToReaderFrame(chapter, index, signal, onPositioned) {
			if (!await reader.readerPages.value?.scrollToPage(chapter, index, signal)) return false;
			if (!signal.aborted) {
				route.restoringReader.value = false;
				showReaderFrame(chapter, index);
				onPositioned();
			}
			return true;
		}
		async function restoreReaderPosition(snapshot, title, signal) {
			const positioned = await reader.readerPages.value?.restoreHistoryAnchor(snapshot.anchor, signal);
			if (signal.aborted) return;
			if (!positioned) throw new Error("无法恢复阅读位置。");
			document.title = (reader.activeReader.value?.title ?? title) + " · Better EH";
			route.restoringReader.value = false;
		}
		function captureSnapshot() {
			const tail = reader.readerSections.value.at(-1);
			const anchor = tail && reader.readerPages.value?.captureHistoryAnchor(reader.readerChapter.value, reader.readerIndex.value);
			return tail && anchor ? {
				anchor,
				tail,
				earlier: reader.earlierSections.value
			} : void 0;
		}
		function syncReaderOnNavigation(entry, readerQueue, readerSnapshot) {
			const savedTail = readerSnapshot?.tail;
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
			const entry = await loader.load(frame.reloadHref ?? frame.href, signal, true);
			if (entry.page.kind !== "reader" || entry.page.index !== frame.index || adapter.pageCacheGroup(new URL(entry.url)).key !== adapter.pageCacheGroup(new URL(frame.href)).key) throw new Error("原站没有返回这一页的图片。");
			return entry.page.frames?.find((item) => item.index === frame.index) ?? readerFrame(entry.page, entry.url);
		}
		async function loadReaderThumbnails(chapter, index, signal) {
			const section = reader.readerSections.value.find((section) => section.chapter === chapter);
			const href = section && readerGalleryUrl(section.page);
			return href ? galleryThumbnails(new URL(href), index, signal) : [];
		}
		function controls(navigate) {
			function returnToReaderStart(chapter = reader.readerChapter.value, index = reader.readerIndex.value) {
				const current = reader.activeReader.value;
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
				const chapters = reader.readingQueue.value;
				const gallery = chapters?.[chapter];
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
	function useRouteNavigation(state, pagination, cancelLoadMore, loader, pageHistory, readerNavigation, view) {
		const { route, reader, localPage } = state;
		const { viewport, pageContent, viewActive } = view;
		const { syncReaderOnNavigation, captureSnapshot, restoreReaderPosition, scrollToReaderFrame, resolver } = readerNavigation;
		const { firstReaderPage, readerTargetUrl } = resolver;
		let active;
		let pageEntrance;
		function showPageEntrance() {
			pageEntrance?.cancel();
			if (viewActive?.value === false || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			pageEntrance = pageContent.value?.animate([{ opacity: 0 }, { opacity: 1 }], {
				duration: 230,
				easing: "ease-in-out"
			});
		}
		function cancelReaderSeek() {
			if (!route.seekingReader.value) return;
			active?.abort();
			active = void 0;
			route.seekingReader.value = false;
			route.pending.value = void 0;
		}
		function describeNavigation(mode, queue) {
			const reload = mode === "refresh";
			const readerStart = mode === "reader-start";
			const galleryStart = mode === "gallery-start";
			const readerSeek = mode === "reader-seek";
			const queueChapter = mode === "queue-chapter";
			const queueStart = mode === "queue-start";
			const fromStart = readerStart || galleryStart || queueStart || queueChapter;
			const push = mode === "push" || galleryStart || queueStart;
			const current = reader.activeReader.value;
			const chapters = reader.readingQueue.value;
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
			const { reload, readerStart, readerSeek, fromStart, current } = plan;
			if (readerSeek && (!current || !index || !Number.isSafeInteger(index) || index < 1)) return;
			if ((reload || readerStart) && (route.pending.value || route.savingTags.value)) return;
			active?.abort();
			cancelLoadMore();
			pagination.loadMoreFailure.value = void 0;
			pagination.loadPreviousFailure.value = void 0;
			route.refreshing.value = reload;
			route.returningToStart.value = readerStart;
			route.seekingReader.value = readerSeek;
			const keepReader = mode === "pop" && route.page.value.kind === "reader" && pageHistory.isCurrentEntry();
			if (url === route.currentUrl.value && !reload && !fromStart && !readerSeek && (mode !== "pop" || keepReader) && !route.restoringReader.value) {
				active = void 0;
				route.pending.value = void 0;
				route.failure.value = void 0;
				return;
			}
			const request = new AbortController();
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
			const { reload, readerSeek, fromStart, push } = plan;
			const local = localPage(target);
			const historyId = mode === "pop" ? readNavigationState()?.entryId : void 0;
			const restored = pageHistory.restorePage(historyId, target);
			const readerSnapshot = pageHistory.restoreReader(historyId, target);
			const savedTail = readerSnapshot?.tail;
			let entry = local ? {
				url: target,
				page: local
			} : restored ?? (savedTail ? {
				url: target,
				page: savedTail.page
			} : await loader.load(target, signal, reload));
			if (signal.aborted) return;
			if (readerSeek && (entry.page.kind !== "reader" || entry.page.index !== index)) throw new Error(`找不到第 ${index} 页。`);
			if (fromStart) entry = await firstReaderPage(entry, signal);
			if (signal.aborted) return;
			if (push && entry.url === route.currentUrl.value) return;
			return {
				entry,
				restored,
				readerSnapshot
			};
		}
		async function commitEntry(loaded, mode, plan, signal, source) {
			const { entry, restored, readerSnapshot } = loaded;
			const { nextQueue, reload, push } = plan;
			const readerQueue = entry.page.kind === "reader" ? nextQueue : void 0;
			if (!reload && !route.restoringReader.value) pageHistory.remember(route.currentUrl.value, route.page.value, viewport.value, source, captureSnapshot());
			pageHistory.commit(entry.url, route.currentUrl.value, route.page.value.kind, readerQueue, push);
			route.restoringReader.value = Boolean(readerSnapshot);
			route.galleryRestoration.value = void 0;
			route.currentUrl.value = entry.url;
			route.page.value = syncReaderOnNavigation(entry, readerQueue, readerSnapshot);
			document.title = entry.page.title + " · Better EH";
			await (0, vendor.Mt)();
			if (signal.aborted) return;
			if (readerSnapshot) {
				await restoreReaderPosition(readerSnapshot, entry.page.title, signal);
				if (signal.aborted) return;
			} else {
				const position = restored ?? (mode === "pop" ? pageHistory.restoreScrollPosition(entry.url) : void 0);
				viewport.value?.scrollTo({
					top: position?.scrollTop ?? 0,
					behavior: "instant"
				});
				route.galleryRestoration.value = position?.anchor;
			}
			if (!reload) showPageEntrance();
		}
		async function navigate(url, mode = "push", index, queue, source) {
			if (!url) return;
			const plan = describeNavigation(mode, queue);
			const request = beginNavigation(url, mode, plan, index);
			if (!request) return;
			try {
				const target = await resolveTarget(url, plan, request.signal, index, queue);
				if (!target) return;
				const loaded = await loadEntry(target, mode, plan, request.signal, index);
				if (!loaded || request.signal.aborted) return;
				await commitEntry(loaded, mode, plan, request.signal, source);
			} catch (error) {
				if (!request.signal.aborted) route.failure.value = {
					url,
					mode,
					index,
					queue,
					message: error instanceof Error ? error.message : "页面加载失败。"
				};
			} finally {
				if (active === request) {
					active = void 0;
					route.pending.value = void 0;
					route.refreshing.value = false;
					route.returningToStart.value = false;
					route.seekingReader.value = false;
				}
			}
		}
		function retryNavigation() {
			const request = route.failure.value;
			if (request) navigate(request.url, request.mode, request.index, request.queue);
		}
		function connectLifecycle() {
			const stopNavigation = () => {
				active?.abort();
				cancelLoadMore();
				pageEntrance?.cancel();
			};
			(0, vendor.Pt)(() => {
				const local = localPage(route.currentUrl.value);
				if (local?.kind === "sync-settings") document.title = local.title + " · Better EH";
				showPageEntrance();
			});
			(0, vendor.Jt)(stopNavigation);
			if (viewActive) (0, vendor.Wt)(viewActive, (visible) => {
				if (!visible) stopNavigation();
			});
			history.scrollRestoration = "manual";
			(0, vendor.X)(window, "popstate", () => {
				if (history.state?.["better-eh-native"] !== true) navigate(location.href, "pop");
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
			const favorite = await loader.updateGalleryFavorite(gallery);
			const url = new URL(gallery.href);
			const group = adapter.pageCacheGroup(url).key;
			const matchesGallery = (href) => adapter.pageCacheGroup(new URL(href)).key === group;
			pageCache.update("gallery", (entry) => entry.page.kind === "gallery" && matchesGallery(entry.url) ? {
				...entry,
				page: {
					...entry.page,
					favorite,
					favoriteNeedsRefresh: false
				}
			} : entry);
			pageHistory.updateGalleryFavorite(matchesGallery, favorite);
			if (route.page.value.kind === "gallery" && matchesGallery(route.page.value.href)) route.page.value = {
				...route.page.value,
				favorite,
				favoriteNeedsRefresh: false
			};
			const href = adapter.navigation?.(url).find((item) => item.id === "favorites")?.href;
			if (href) {
				const favorites = new URL(href);
				const matchesFavorites = (href) => {
					const candidate = new URL(href);
					return candidate.origin === favorites.origin && candidate.pathname.replace(/\/$/, "") === favorites.pathname.replace(/\/$/, "");
				};
				pageCache.update("catalog", (entry) => matchesFavorites(entry.url) ? void 0 : entry);
				pageHistory.clearCatalogs(matchesFavorites);
			}
			return favorite;
		}
		async function commitTagChange(change) {
			const current = route.page.value;
			if (current.kind !== "tags") return;
			if (route.refreshing.value || route.savingTags.value) throw new Error("请等当前操作完成后再试。");
			route.savingTags.value = true;
			try {
				const updated = await loader.submitTagChange(route.currentUrl.value, current, change);
				pageHistory.clearCatalogs();
				if (route.page.value.kind === "tags" && route.page.value.activeGroup === updated.activeGroup) route.page.value = updated;
			} finally {
				route.savingTags.value = false;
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
		const state = createNavigationState(adapter, initialPage, initialUrl);
		const { route } = state;
		const pagination = createPaginationState(state, viewActive);
		const loader = createPageLoader(adapter, state.localPage(initialUrl) ? adapter.home(new URL(initialUrl)) : initialUrl, initialPage);
		const pageHistory = useNavigationHistory();
		const readerNavigation = useReaderNavigation(state, adapter, loader, pageHistory, viewActive);
		const pager = createNavigationPager(state, pagination, loader, readerNavigation.resolver, viewActive);
		const router = useRouteNavigation(state, pagination, pager.cancelLoadMore, loader, pageHistory, readerNavigation, {
			viewport,
			pageContent,
			viewActive
		});
		const siteActions = useSitePageActions(adapter, route, loader, loader.cache, pageHistory);
		return {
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
		const url = new URL(href);
		return url.origin + url.pathname.replace(/\/$/, "");
	}
	var usePageCacheStore = (0, vendor.st)("page-cache", () => {
		const readerImages = (0, vendor.Zt)(/* @__PURE__ */ new Map());
		function getReaderImage(href) {
			return readerImages.get(readerImageKey(href));
		}
		function setReaderImage(frame) {
			const key = readerImageKey(frame.href);
			readerImages.delete(key);
			readerImages.set(key, frame);
			const oldest = readerImages.keys().next();
			if (readerImages.size > readerImageLimit && !oldest.done) readerImages.delete(oldest.value);
		}
		function forgetReaderImage(href, image) {
			const key = readerImageKey(href);
			return readerImages.get(key)?.image === image && readerImages.delete(key);
		}
		return {
			getReaderImage,
			setReaderImage,
			forgetReaderImage
		};
	});
	function useReaderImages(frames, revision, loadImage, viewActive) {
		const cache = usePageCacheStore();
		const brokenImages = (0, vendor.Zt)(/* @__PURE__ */ new Set());
		const imageRetryErrors = (0, vendor.Zt)(/* @__PURE__ */ new Map());
		const requests = (0, vendor.Zt)(/* @__PURE__ */ new Map());
		const replacements = (0, vendor.Zt)(/* @__PURE__ */ new Map());
		const readerFrames = (0, vendor.bt)(() => frames.value.map((frame) => {
			const replacement = replacements.get(frame.href) ?? cache.getReaderImage(frame.href);
			return replacement ? {
				...frame,
				...replacement,
				href: frame.href,
				originalHref: replacement.originalHref ?? frame.originalHref
			} : frame;
		}));
		function cancelRetries() {
			for (const request of requests.values()) request.abort();
			requests.clear();
		}
		(0, vendor.Wt)(revision, () => {
			cancelRetries();
			brokenImages.clear();
			imageRetryErrors.clear();
			replacements.clear();
		}, { flush: "sync" });
		if (viewActive) (0, vendor.Wt)(viewActive, (active) => {
			if (!active) cancelRetries();
		});
		(0, vendor.Jt)(cancelRetries);
		function markBroken(frame) {
			const { href, image } = frame;
			const initial = frames.value.find((item) => item.href === href);
			const replaced = replacements.get(href);
			const cached = cache.getReaderImage(href);
			if (!initial || (replaced ?? cached ?? initial).image !== image) return;
			if (cache.forgetReaderImage(href, image) && !replaced && initial.image !== image) return;
			brokenImages.add(href);
		}
		function rememberImage(frame, size) {
			const candidate = replacements.get(frame.href);
			if (candidate?.image !== frame.image) return;
			const initial = frames.value.find((item) => item.href === frame.href);
			if (initial && initial.image !== frame.image) cache.setReaderImage({
				...frame,
				...size,
				recovering: void 0
			});
			if (candidate.recovering) replacements.delete(frame.href);
		}
		function canRetry(href) {
			return brokenImages.has(href) && !requests.has(href) && viewActive?.value !== false;
		}
		function loadOriginalImage(frame) {
			const { href, originalHref } = frame;
			if (!originalHref || !canRetry(href)) return;
			replacements.set(href, {
				...frame,
				image: originalHref,
				recovering: true
			});
			imageRetryErrors.delete(href);
			brokenImages.delete(href);
		}
		async function retryImage(frame) {
			const { href } = frame;
			if (!canRetry(href)) return;
			imageRetryErrors.delete(href);
			if (!frame.reloadHref) {
				const source = frame.image === frame.originalHref ? frames.value.find((item) => item.href === href) : frame;
				replacements.set(href, {
					...source ?? frame,
					recovering: true
				});
				brokenImages.delete(href);
				return;
			}
			const request = new AbortController();
			requests.set(href, request);
			try {
				const replacement = await loadImage(frame, request.signal);
				if (request.signal.aborted) return;
				replacements.set(href, {
					...replacement,
					recovering: true
				});
				brokenImages.delete(href);
			} catch (error) {
				if (!request.signal.aborted) imageRetryErrors.set(href, error instanceof Error ? error.message : "无法重新加载图片。");
			} finally {
				if (requests.get(href) === request) requests.delete(href);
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
		const { activeReader: reader, page, pending, failure, seekingReader, readerIndex, readerChapter, readingQueue, currentUrl, navigate, cancelReaderSeek, openReaderChapter } = navigation;
		const readerChrome = (0, vendor.Qt)(false);
		const chaptersOpen = (0, vendor.Qt)(false);
		const readerProgressDragging = (0, vendor.Qt)(false);
		(0, vendor.Wt)(readerProgressDragging, (dragging) => {
			if (dragging) navigation.cancelLoadMore();
		}, { flush: "sync" });
		const chromeVisible = (0, vendor.bt)(() => !reader.value || readerChrome.value);
		const readerPreview = (0, vendor.Qt)();
		let readerSeekVersion = 0;
		const { start: scheduleReaderSeek, stop: stopReaderSeek } = (0, vendor.at)(commitReaderSeek, 350, { immediate: false });
		const readerDisplayIndex = (0, vendor.bt)(() => readerPreview.value ?? readerIndex.value);
		const readerSeekFailure = (0, vendor.bt)(() => failure.value?.mode === "reader-seek" || failure.value?.mode === "queue-chapter" ? failure.value : void 0);
		function watchNavigation() {
			(0, vendor.Wt)(currentUrl, () => {
				if (!seekingReader.value) clearReaderPreview();
			});
			(0, vendor.Wt)(readingQueue, () => {
				chaptersOpen.value = false;
			});
			(0, vendor.Wt)(() => page.value.kind, (kind) => {
				if (kind !== "reader") {
					readerChrome.value = false;
					clearReaderPreview();
				}
			}, { immediate: true });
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
			if (readerSeekFailure.value) failure.value = void 0;
			cancelReaderSeek();
			scheduleReaderSeek();
		}
		async function commitReaderSeek() {
			const index = readerPreview.value;
			const version = readerSeekVersion;
			if (reader.value && index && index !== readerIndex.value && !pending.value) await navigate(currentUrl.value, "reader-seek", index);
			if (version === readerSeekVersion) readerPreview.value = void 0;
		}
		function toggleReaderChrome() {
			readerChrome.value = !readerChrome.value;
			if (!readerChrome.value) chaptersOpen.value = false;
		}
		async function selectReaderChapter(chapter) {
			if (chapter === readerChapter.value) return false;
			clearReaderPreview();
			await openReaderChapter(chapter);
			return chapter === readerChapter.value;
		}
		function tapReader(event) {
			if (!reader.value || desktopNavigation.value || !isPrimaryClick(event)) return;
			if (event.target instanceof Element && !event.target.closest("a, button, input, [role='alert']")) toggleReaderChrome();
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
		const { activeReader: reader, pending, readerIndex, readerChapter, readingQueue, currentUrl, returnToReaderStart } = navigation;
		const { chromeVisible, clearReaderPreview } = controls;
		const returningToTop = (0, vendor.Qt)(false);
		const { start: scheduleReturnToTopEnd } = (0, vendor.at)(() => returningToTop.value = false, 200, { immediate: false });
		const { y: scrollY, isScrolling } = (0, vendor.rt)(app, { onScroll: () => {
			if (returningToTop.value) scheduleReturnToTopEnd();
		} });
		let stoppingScroll = false;
		const readerStartsLater = (0, vendor.bt)(() => (reader.value?.frames?.[0]?.index ?? reader.value?.index ?? 1) > 1);
		const showBackToTop = (0, vendor.bt)(() => chromeVisible.value && (readingQueue.value ? readerChapter.value > 0 || readerIndex.value > 1 : scrollY.value > 1 || readerStartsLater.value));
		const backToTopTitle = (0, vendor.bt)(() => {
			if (!reader.value) return "回到顶部";
			if (!readingQueue.value) return "回到第 1 页";
			return readerIndex.value === 1 ? "回到上一章第 1 页" : "回到当前章第 1 页";
		});
		(0, vendor.Wt)(currentUrl, () => returningToTop.value = false);
		async function backToTop() {
			const viewport = app.value;
			if (!viewport || pending.value || stoppingScroll) return;
			const url = currentUrl.value;
			const queue = readingQueue.value;
			const chapter = readerChapter.value;
			const index = readerIndex.value;
			if (queue) clearReaderPreview();
			if (isScrolling.value) {
				stoppingScroll = true;
				await stopScrollMomentum(viewport);
				stoppingScroll = false;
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
				returningToTop.value = true;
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
		const images = createReaderImages(navigation, viewActive);
		return {
			...images,
			...createReaderPreload(navigation, images.readerFrames)
		};
	}
	function createReaderImages(navigation, viewActive) {
		const { readerSections } = navigation;
		return useReaderImages((0, vendor.bt)(() => readerSections.value.flatMap(({ chapter, url, page }) => readerPageFrames(page, url).map((frame) => ({
			...frame,
			chapter
		})))), navigation.readerRevision, navigation.loadReaderImage, viewActive);
	}
	function createReaderPreload(navigation, readerFrames) {
		const { readerChapter, readerIndex, readerSections, readingQueue, hasPrevious, hasMore, loadPreviousFailure, loadMoreFailure, canLoadNextPage } = navigation;
		const readerPagesAhead = 5;
		const readerPagesBehind = 3;
		const activeFramePosition = (0, vendor.bt)(() => readerFrames.value.findIndex((frame) => frame.chapter === readerChapter.value && frame.index === readerIndex.value));
		const scrollDirection = (0, vendor.Qt)();
		(0, vendor.Wt)(navigation.readerRevision, () => scrollDirection.value = void 0, { flush: "post" });
		(0, vendor.Wt)([readerChapter, readerIndex], ([chapter, index], [previousChapter, previousIndex]) => {
			if (chapter !== previousChapter) scrollDirection.value = chapter < previousChapter ? "previous" : "next";
			else if (index !== previousIndex) scrollDirection.value = index < previousIndex ? "previous" : "next";
		});
		return {
			activeFramePosition,
			readerPagesAhead,
			readerPagesBehind,
			readerBuffer: (0, vendor.bt)(() => {
				const first = readerFrames.value[0];
				const last = readerFrames.value.at(-1);
				const chapters = readingQueue.value;
				const head = [];
				const tail = [];
				if (first && hasPrevious.value && !loadPreviousFailure.value) {
					const chapter = first.index > 1 ? first.chapter : first.chapter - 1;
					const index = first.index > 1 ? first.index - 1 : chapters?.[chapter]?.pages || 0;
					head.push(`${chapter}:${index}`);
					if (index > 1) head.unshift(`${chapter}:${index - 1}`);
				}
				if (last && hasMore.value && !loadMoreFailure.value) {
					if (canLoadNextPage.value) {
						const total = readerSections.value.at(-1)?.page.total;
						tail.push(`${last.chapter}:${last.index + 1}`);
						if (!total || last.index + 2 <= total) tail.push(`${last.chapter}:${last.index + 2}`);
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
		const { activeReader: reader, pending, loadingMore, loadingPrevious, hasPrevious, loadPreviousFailure, loadMoreFailure, canLoadNextPage, canLoadNextChapter } = navigation;
		return {
			readerPreloadDirection: (0, vendor.bt)(() => {
				const position = activeFramePosition.value;
				if (position < 0 || readerPreview.value || pending.value || loadingMore.value || loadingPrevious.value) return;
				const ahead = readerFrames.value.length - 1 - position;
				const needPrevious = position < readerPagesBehind && hasPrevious.value && !loadPreviousFailure.value;
				const needNext = !loadMoreFailure.value && (canLoadNextPage.value && ahead < readerPagesAhead || canLoadNextChapter.value && ahead === 0);
				if (needPrevious && needNext && scrollDirection.value) return scrollDirection.value;
				if (needPrevious && (!needNext || position < ahead)) return "previous";
				return needNext ? "next" : void 0;
			}),
			canPreloadAtBottom: (0, vendor.bt)(() => !reader.value || canLoadNextChapter.value && !readerPreview.value && !loadingPrevious.value)
		};
	}
	function useReader(options) {
		const { app, navigation } = options;
		const controls = useReaderControls(options);
		const scroll = useReaderScroll(options, controls);
		const buffer = useReaderBuffer(options);
		const preloads = useReaderPreloadDirection(navigation, controls, buffer);
		(0, vendor.Pt)(async () => {
			await (0, vendor.Mt)();
			if (document.activeElement === document.body) app.value?.focus({ preventScroll: true });
		});
		return {
			...controls,
			...scroll,
			...buffer,
			...preloads
		};
	}
	var BetterEhApp_default = /* @__PURE__ */ (0, vendor.Ot)({
		__name: "BetterEhApp",
		props: {
			adapter: {},
			initialPage: {},
			initialUrl: {},
			nativeLink: { type: Function },
			viewActive: {},
			openingNative: {},
			storage: {},
			syncSettings: {}
		},
		setup(__props) {
			const props = __props;
			const scroll = (0, vendor.Ut)("scroll");
			if (props.storage.loadGalleryImage) (0, vendor.Lt)(galleryImageLoaderKey, props.storage.loadGalleryImage);
			const app = (0, vendor.bt)(() => scroll.value?.viewport ?? null);
			const header = (0, vendor.Ut)("header");
			const navigation = useNavigation(props.adapter, props.initialPage, props.initialUrl, app, (0, vendor.bt)(() => scroll.value?.content ?? null), props.viewActive, props.storage.createPageLoader);
			const { page, navigate, pending, refreshing, returningToStart, seekingReader, activeReader: reader, loadingMore, loadMoreFailure, loadingPrevious, loadPreviousFailure, hasMore, reachedEnd, hasPrevious, loadMore, retryLoadMore } = navigation;
			const { theme, desktopNavigation } = (0, vendor.lt)(usePreferencesStore());
			const readingLibrary = useReadingLibraryStore();
			readingLibrary.initialize(props.storage.readingLibrary);
			const { bookmarksBusy } = (0, vendor.lt)(readingLibrary);
			const { readLibrary } = readingLibrary;
			useSearchHistoryStore().initialize(props.storage.searchHistory);
			(0, vendor.Pt)(() => document.addEventListener("visibilitychange", refreshLibraryWhenVisible));
			(0, vendor.Ft)(() => document.removeEventListener("visibilitychange", refreshLibraryWhenVisible));
			(0, vendor.Wt)(() => page.value.kind, (kind) => {
				if (kind === "library") readLibrary();
			});
			(0, vendor.Wt)(() => props.viewActive?.value, refreshLibraryWhenVisible);
			const motion = (0, vendor.tt)();
			const reducedMotion = (0, vendor.bt)(() => motion.value === "reduce");
			const compactSearch = (0, vendor.bt)(() => !desktopNavigation.value);
			const busy = (0, vendor.bt)(() => Boolean(pending.value || loadingMore.value || loadingPrevious.value));
			const galleryLibrary = useGalleryLibrary({
				adapter: props.adapter,
				navigation,
				app,
				desktop: desktopNavigation,
				reducedMotion
			});
			const { readingGallery, readerTotal, savedForLater, toggleReadLater } = galleryLibrary;
			const gallerySearch = useGallerySearch(props.adapter, navigation, header, compactSearch, reducedMotion, activate);
			const { searchOpen, closeSearch } = gallerySearch;
			const readerUi = useReader({
				app,
				navigation,
				viewActive: props.viewActive,
				desktopNavigation,
				reducedMotion,
				focusNavigation: () => header.value?.focusNavigation()
			});
			const { chromeVisible, readerProgressDragging, readerPreloadDirection, canPreloadAtBottom, showBackToTop, returningToTop, backToTopTitle, backToTop } = readerUi;
			(0, vendor.Wt)([chromeVisible, () => props.viewActive?.value], ([visible, active]) => {
				if (!visible || active === false) closeSearch(false);
			});
			(0, vendor.Lt)(galleryViewportKey, {
				viewport: app,
				restoration: navigation.galleryRestoration,
				returningToTop
			});
			const { refreshBlocked, pullRefreshBlocked, virtual, scrollItemKeys, contentAttrs } = useAppScroll(navigation, readerUi, desktopNavigation, busy);
			const routing = useAppRouting(navigation, readerUi, galleryLibrary, props.adapter, () => props.nativeLink, readLibrary, activate, () => Boolean(props.syncSettings));
			const { home, navigationItems, refreshFromTop } = routing;
			const libraryRefreshing = (0, vendor.bt)(() => page.value.kind === "library" && readingLibrary.sectionBusy(page.value.section));
			function refreshLibraryWhenVisible() {
				if (document.visibilityState === "visible" && props.viewActive?.value !== false) readLibrary();
			}
			function activate(event, url) {
				if (!url || !isPrimaryClick(event)) return;
				event.preventDefault();
				navigate(url, "push", void 0, void 0, event.currentTarget);
			}
			return (_ctx, _cache) => {
				return (0, vendor.It)(), (0, vendor.wt)(vendor.vt, null, [(0, vendor.Dt)(InfiniteScroll_default, {
					ref_key: "scroll",
					ref: scroll,
					class: (0, vendor.nn)(["eh-app", {
						"has-site-nav": !(0, vendor.tn)(reader) && (0, vendor.tn)(navigationItems).length,
						"is-reader": (0, vendor.tn)(reader)
					}]),
					"content-attrs": (0, vendor.tn)(contentAttrs),
					"item-keys": (0, vendor.tn)(scrollItemKeys),
					"content-as": "main",
					virtual: (0, vendor.tn)(virtual),
					refresh: (0, vendor.tn)(refreshFromTop),
					"refresh-blocked": (0, vendor.tn)(searchOpen) || (0, vendor.tn)(pullRefreshBlocked) || libraryRefreshing.value,
					refreshing: (0, vendor.tn)(refreshing) || libraryRefreshing.value,
					"load-more": (0, vendor.tn)(loadMore),
					"retry-load-more": (0, vendor.tn)(retryLoadMore),
					"loading-blocked": Boolean((0, vendor.tn)(pending) || (0, vendor.tn)(loadingPrevious) || (0, vendor.tn)(readerProgressDragging)),
					loading: (0, vendor.tn)(loadingMore),
					"has-more": (0, vendor.tn)(hasMore),
					error: (0, vendor.tn)(loadMoreFailure),
					"previous-error": (0, vendor.tn)(loadPreviousFailure),
					"reached-end": (0, vendor.tn)(reachedEnd),
					"has-previous": (0, vendor.tn)(hasPrevious) || (0, vendor.tn)(loadingPrevious),
					active: __props.viewActive?.value !== false,
					"show-load-hint": (0, vendor.tn)(page).kind !== "reader",
					"preload-distance": (0, vendor.tn)(reader) ? 180 : 760,
					"load-interval": 900,
					"can-preload": (0, vendor.tn)(canPreloadAtBottom),
					"preload-direction": (0, vendor.tn)(readerPreloadDirection),
					"end-indicator-class": { "reader-end-reveal": Boolean((0, vendor.tn)(reader) && (0, vendor.tn)(chromeVisible)) },
					"data-theme": (0, vendor.tn)(theme),
					lang: "zh-CN",
					role: "region",
					"aria-label": "Better EH",
					tabindex: "0"
				}, {
					header: (0, vendor.Gt)(() => [(0, vendor.Dt)(AppNavigation_default, {
						ref_key: "header",
						ref: header,
						routing: (0, vendor.tn)(routing),
						"search-panel": (0, vendor.tn)(gallerySearch),
						"complete-tags": __props.adapter.completeTags,
						visible: (0, vendor.tn)(chromeVisible),
						desktop: (0, vendor.tn)(desktopNavigation),
						"is-reader": Boolean((0, vendor.tn)(reader)),
						"reader-title": (0, vendor.tn)(reader)?.title,
						busy: busy.value,
						"refresh-blocked": (0, vendor.tn)(refreshBlocked) || libraryRefreshing.value,
						refreshing: (0, vendor.tn)(refreshing) || libraryRefreshing.value,
						"opening-native": __props.openingNative?.value,
						"can-bookmark": Boolean((0, vendor.tn)(readingGallery)),
						"saved-for-later": (0, vendor.tn)(savedForLater),
						"bookmarks-busy": (0, vendor.tn)(bookmarksBusy),
						onNavigate: activate,
						onToggleBookmark: _cache[0] || (_cache[0] = ($event) => (0, vendor.tn)(toggleReadLater)($event.currentTarget, (0, vendor.tn)(readingGallery)))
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
					[(0, vendor.tn)(virtual) ? "virtual" : "default"]: (0, vendor.Gt)(({ viewport, preserveEdgePosition }) => [(0, vendor.Dt)(AppPageContent_default, {
						navigation: (0, vendor.tn)(navigation),
						routing: (0, vendor.tn)(routing),
						library: (0, vendor.tn)(galleryLibrary),
						"reader-ui": (0, vendor.tn)(readerUi),
						"gallery-search": (0, vendor.tn)(gallerySearch),
						"sync-settings": __props.syncSettings,
						"load-reader-image": __props.storage.loadReaderImage,
						viewport,
						"preserve-edge-position": preserveEdgePosition,
						"native-link": __props.nativeLink,
						active: __props.viewActive?.value !== false,
						desktop: (0, vendor.tn)(desktopNavigation),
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
					"after-content": (0, vendor.Gt)(() => [((0, vendor.tn)(page).kind === "catalog" || (0, vendor.tn)(page).kind === "gallery") && ((0, vendor.tn)(page).previous || (0, vendor.tn)(page).next) ? ((0, vendor.It)(), (0, vendor.St)(PageLinks_default, {
						key: 0,
						previous: (0, vendor.tn)(page).previous,
						next: (0, vendor.tn)(page).next,
						onNavigate: activate
					}, null, 8, ["previous", "next"])) : (0, vendor.Ct)("", true)]),
					after: (0, vendor.Gt)(({ pullOffset }) => [
						(0, vendor.Dt)(AppReaderControls_default, {
							navigation: (0, vendor.tn)(navigation),
							"reader-ui": (0, vendor.tn)(readerUi),
							"reader-total": (0, vendor.tn)(readerTotal),
							desktop: (0, vendor.tn)(desktopNavigation),
							active: __props.viewActive?.value !== false
						}, null, 8, [
							"navigation",
							"reader-ui",
							"reader-total",
							"desktop",
							"active"
						]),
						(0, vendor.Dt)(AppGalleryOverlays_default, {
							"gallery-search": (0, vendor.tn)(gallerySearch),
							library: (0, vendor.tn)(galleryLibrary),
							home: (0, vendor.tn)(home),
							onNavigate: activate
						}, null, 8, [
							"gallery-search",
							"library",
							"home"
						]),
						__props.openingNative?.value || (0, vendor.tn)(pending) ? ((0, vendor.It)(), (0, vendor.wt)("div", {
							key: 0,
							class: (0, vendor.nn)(!__props.openingNative?.value && (0, vendor.tn)(refreshing) && pullOffset > 0 ? "sr-only" : "loading-note"),
							role: "status"
						}, [(0, vendor.Dt)(LoadingSpinner_default, {
							size: 17,
							"aria-hidden": "true"
						}), (0, vendor.Et)(" " + (0, vendor.in)(__props.openingNative?.value ? "正在打开原站…" : (0, vendor.tn)(seekingReader) ? "正在跳页" : (0, vendor.tn)(returningToStart) ? "正在返回第 1 页" : (0, vendor.tn)(refreshing) ? "正在刷新" : "正在加载"), 1)], 2)) : (0, vendor.Ct)("", true)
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
				]), (0, vendor.Dt)(BackToTopButton_default, {
					visible: (0, vendor.tn)(showBackToTop),
					class: (0, vendor.nn)({ "is-reader": (0, vendor.tn)(reader) }),
					"data-theme": (0, vendor.tn)(theme),
					lang: "zh-CN",
					title: (0, vendor.tn)(backToTopTitle),
					disabled: Boolean((0, vendor.tn)(pending)),
					onClick: (0, vendor.tn)(backToTop)
				}, null, 8, [
					"visible",
					"class",
					"data-theme",
					"title",
					"disabled",
					"onClick"
				])], 64);
			};
		}
	});
	var style_default = "@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-ease:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-white:#fff;--spacing:.25rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--leading-relaxed:1.625;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--animate-loading-spinner:loading-dash 1.5s ease-in-out infinite}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.inset-x-0{inset-inline:0}.top-0{top:0}.top-2\\.5{top:calc(var(--spacing) * 2.5)}.right-2\\.5{right:calc(var(--spacing) * 2.5)}.bottom-2\\.5{bottom:calc(var(--spacing) * 2.5)}.bottom-\\[calc\\(100\\%\\+16px\\)\\]{bottom:calc(100% + 16px)}.z-1{z-index:1}.z-3{z-index:3}.col-span-full{grid-column:1/-1}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.m-0{margin:0}.mx-4{margin-inline:calc(var(--spacing) * 4)}.mx-auto{margin-inline:auto}.my-3{margin-block:calc(var(--spacing) * 3)}.my-5{margin-block:calc(var(--spacing) * 5)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-8{margin-top:calc(var(--spacing) * 8)}.mt-\\[18px\\]{margin-top:18px}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.aspect-\\[4\\/5\\]{aspect-ratio:4/5}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-full{width:100%;height:100%}.h-\\[min\\(132px\\,28dvh\\)\\]{height:min(132px,28dvh)}.h-full{height:100%}.max-h-full{max-height:100%}.min-h-9{min-height:calc(var(--spacing) * 9)}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-\\[94px\\]{min-height:94px}.w-\\[108px\\]{width:108px}.w-\\[min\\(100\\%\\,1000px\\)\\]{width:min(100%,1000px)}.w-full{width:100%}.max-w-full{max-width:100%}.max-w-none{max-width:none}.min-w-0{min-width:0}.min-w-\\[58px\\]{min-width:58px}.flex-1{flex:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.basis-full{flex-basis:100%}.origin-top-left{transform-origin:0 0}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.touch-manipulation{touch-action:manipulation}.resize{resize:both}.list-none{list-style-type:none}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.justify-between{justify-content:space-between}.justify-end{justify-content:flex-end}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-x-2\\.5{column-gap:calc(var(--spacing) * 2.5)}.gap-y-0\\.5{row-gap:calc(var(--spacing) * .5)}.gap-y-1{row-gap:var(--spacing)}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-solid>:not(:last-child)){--tw-border-style:solid;border-style:solid}:where(.divide-line>:not(:last-child)){border-color:var(--line)}.self-start{align-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.rounded-\\[9px\\]{border-radius:9px}.rounded-full{border-radius:2147483647px}.rounded-md{border-radius:var(--radius-md)}.rounded-ui{border-radius:var(--radius)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-solid{--tw-border-style:solid;border-style:solid}.border-\\(--line\\),.border-line{border-color:var(--line)}.bg-\\[\\#101010d9\\]{background-color:#101010d9}.bg-panel{background-color:var(--panel)}.bg-surface{background-color:var(--surface)}.bg-transparent{background-color:#0000}.object-contain{object-fit:contain}.p-0{padding:0}.p-1{padding:var(--spacing)}.p-5{padding:calc(var(--spacing) * 5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-\\[7px\\]{padding-inline:7px}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-5{padding-block:calc(var(--spacing) * 5)}.py-\\[3px\\]{padding-block:3px}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-5{padding-top:calc(var(--spacing) * 5)}.pt-6{padding-top:calc(var(--spacing) * 6)}.pt-\\[max\\(6px\\,env\\(safe-area-inset-top\\)\\)\\]{padding-top:max(6px, env(safe-area-inset-top))}.pr-\\[max\\(16px\\,env\\(safe-area-inset-right\\)\\)\\]{padding-right:max(16px, env(safe-area-inset-right))}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pb-4{padding-bottom:calc(var(--spacing) * 4)}.pb-\\[38px\\]{padding-bottom:38px}.pb-\\[env\\(safe-area-inset-bottom\\)\\]{padding-bottom:env(safe-area-inset-bottom)}.pb-\\[max\\(16px\\,env\\(safe-area-inset-bottom\\)\\)\\]{padding-bottom:max(16px, env(safe-area-inset-bottom))}.pl-\\[max\\(12px\\,env\\(safe-area-inset-left\\)\\)\\]{padding-left:max(12px, env(safe-area-inset-left))}.pl-\\[max\\(16px\\,env\\(safe-area-inset-left\\)\\)\\]{padding-left:max(16px, env(safe-area-inset-left))}.text-center{text-align:center}.text-left{text-align:left}.align-middle{vertical-align:middle}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[11px\\]{font-size:11px}.text-\\[12px\\]{font-size:12px}.text-\\[13px\\]{font-size:13px}.text-\\[16px\\]{font-size:16px}.text-\\[17px\\]{font-size:17px}.text-\\[18px\\]{font-size:18px}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.font-\\[550\\]{--tw-font-weight:550;font-weight:550}.font-\\[650\\]{--tw-font-weight:650;font-weight:650}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.wrap-anywhere{overflow-wrap:anywhere}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.text-\\[0\\]{color:0}.text-ink{color:var(--ink)}.text-muted{color:var(--muted)}.text-white{color:var(--color-white)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-70{opacity:.7}.opacity-\\[\\.72\\]{opacity:.72}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition-none{transition-property:none}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.\\[border-bottom\\:1px_solid_var\\(--line\\)\\]{border-bottom:1px solid var(--line)}.\\[border\\:1px_solid_var\\(--line\\)\\]{border:1px solid var(--line)}.\\[stroke-dasharray\\:28_126\\]{stroke-dasharray:28 126}@media (hover:hover){.hover\\:bg-panel:hover{background-color:var(--panel)}}.active\\:\\[transform\\:scale\\(\\.97\\)\\]:active{transform:scale(.97)}@media (prefers-reduced-motion:no-preference){.motion-safe\\:animate-loading-spinner{animation:var(--animate-loading-spinner)}}@media not all and (min-width:960px){.max-\\[960px\\]\\:min-h-\\[44px\\]\\!{min-height:44px!important}}}[data-theme]{--paper:#fafafa;--surface:#fff;--panel:#f0f0f0;--ink:#161616;--muted:#626262;--line:#e1e1e1;--link-text:#1859b6;--danger-bg:#b42318;--danger-text:#fff;--danger-hover:#912018;--danger-subtle-bg:#fef3f2;--danger-subtle-text:#b42318;--danger-subtle-hover:#fee4e2;--radius:12px;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}[data-theme=dark]{--paper:#101010;--surface:#171717;--panel:#212121;--ink:#f4f4f4;--muted:#a6a6a6;--line:#303030;--link-text:#8cbaff;--danger-bg:#f97066;--danger-text:#280b08;--danger-hover:#fda29b;--danger-subtle-bg:#3b1518;--danger-subtle-text:#fda29b;--danger-subtle-hover:#511c20;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}:host{all:initial;touch-action:manipulation;display:block;position:fixed;inset:0}:host([hidden]){display:none}*,:before,:after{box-sizing:border-box}h1,h2,p,dl,dd{margin:0}a,button{color:inherit}a{text-decoration:none}button,input{font:inherit}button{cursor:pointer;background:0 0;border:0;padding:0}button:disabled{cursor:default;opacity:.35}img,svg{display:block}:focus-visible{outline:2px solid var(--ink);outline-offset:3px}.infinite-scroll{overscroll-behavior-y:none;-webkit-overflow-scrolling:touch;overflow:hidden auto}.infinite-scroll.is-zoomed{overscroll-behavior-y:auto}.eh-app{background-color:var(--paper);height:100dvh;color:var(--ink);text-align:left;overflow-anchor:auto;font:400 14px/1.5 Inter,system-ui,sans-serif}.eh-app:not(.is-reader){scrollbar-gutter:stable}.stop-scroll{overflow-y:hidden}.shell{--shell-width:1440px;width:min(var(--shell-width), 100%);padding-inline:max(38px, env(safe-area-inset-left)) max(38px, env(safe-area-inset-right));margin-inline:auto}@media (prefers-reduced-motion:reduce){*,:before,:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}}.masthead{z-index:10;border-bottom:1px solid var(--line);background-color:var(--surface);padding-top:env(safe-area-inset-top);position:sticky;top:0}.pull-refresh-chip svg{transition:transform .16s}.pull-refresh-ready{transform:rotate(180deg)}.header-inner{grid-template-columns:minmax(0,1fr) clamp(440px,54%,720px) minmax(0,1fr);align-items:center;gap:18px;min-height:70px;display:grid}.header-with-back{width:auto;margin-inline:0 max(0px, calc((100% - var(--shell-width)) / 2));padding-inline-start:max(12px, env(safe-area-inset-left))}.header-inner.header-compact-search{grid-template-columns:minmax(0,1fr) auto;position:relative}.header-inner.header-compact-search:has(>.search-form){row-gap:calc(var(--spacing) * 2);padding-block:calc(var(--spacing) * 2)}.header-actions{--header-tools-gap:8px;justify-self:flex-end}.header-tools{gap:var(--header-tools-gap,4px)}.header-brand{align-items:center;gap:4px;display:flex}.brand{letter-spacing:-.04em;white-space:nowrap;align-items:center;gap:10px;width:fit-content;font-size:18px;display:inline-flex}.brand-symbol{background-color:var(--ink);width:35px;height:35px;color:var(--surface);border-radius:9px;place-items:center;display:grid}.search-box{border-radius:var(--radius-xl);background-color:var(--panel);min-width:0;padding:0 5px 0 14px;position:relative}.header-inner>button.search-form{background-color:var(--panel);padding-inline:calc(var(--spacing) * 3.5)}@media (hover:hover){.header-inner>button.search-form:hover{background-color:var(--line)}}.header-inner>button.search-form:active{background-color:var(--line)}.header-compact-search>button.search-form{grid-column:1/-1;grid-row-start:2}.search-panel-desktop{overscroll-behavior:contain;border-style:var(--tw-border-style);border-width:0;border-bottom-style:var(--tw-border-style);border-bottom-width:1px;border-color:var(--line);background-color:var(--surface);width:100%;max-width:none;color:var(--ink);--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);padding:0;padding-top:env(safe-area-inset-top);inset-inline:0;max-height:min(540px,76dvh);margin:0;position:fixed;top:0;overflow-y:auto}.search-panel-desktop::backdrop{background:#0006}.search-panel-desktop .search-editor-row{z-index:1;background-color:var(--surface);min-height:70px;position:sticky;top:0}.search-panel-mobile{border-style:var(--tw-border-style);background-color:var(--surface);width:100%;max-width:none;height:100%;max-height:none;color:var(--ink);border-width:0;margin:0;padding:0;position:fixed;inset:0;overflow:hidden}.search-panel-mobile::backdrop{background:var(--surface)}.search-panel-mobile-content{overscroll-behavior:contain;top:var(--search-top,0px);height:var(--search-height,100%);max-height:calc(100% - var(--search-top,0px));position:relative;overflow-y:auto}.search-box:has(>input:focus){outline:1px solid var(--muted)}.search-box input{width:100%;min-width:0;color:var(--ink);background:0 0;border:0;outline:0;font-size:16px}.search-box input::placeholder{color:var(--muted)}.search-box input::-webkit-search-cancel-button{display:none}.search-box>.search-clear{color:var(--muted)}.search-box>.icon-button{border-radius:var(--radius-xl);touch-action:manipulation;background-clip:content-box;padding:4px}.search-box>.icon-button:hover:not(:disabled),.search-box>.icon-button:active{background-color:var(--line)}.search-box>.icon-button:focus-visible{outline-offset:-3px}.tag-suggestions{margin-top:calc(var(--spacing) * 3);list-style-type:none}.tag-suggestions [role=option]{min-height:calc(var(--spacing) * 12);cursor:pointer;overflow-wrap:anywhere;border-radius:7px;align-content:center;padding:5px 10px;display:grid}.tag-suggestions [role=option][aria-selected=true],.tag-suggestions [role=option]:active{background-color:var(--panel)}@media (hover:hover){.tag-suggestions [role=option]:hover{background-color:var(--panel)}}.tag-suggestions small,.tag-suggestion-status{color:var(--muted);font-size:12px}.tag-suggestion-status{justify-content:space-between;align-items:center;gap:8px;min-height:44px;padding:6px 10px;display:flex}.tag-suggestion-status button{min-height:36px}.search-condition{border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--panel);padding-inline:calc(var(--spacing) * 3)}.search-condition:active{background-color:var(--line)}.icon-button{border-radius:9px;flex:none;place-items:center;width:44px;height:44px;display:inline-grid}.icon-button:hover:not(:disabled),.header-back:active{background-color:var(--panel)}.header-back{touch-action:manipulation}.site-sidebar{display:none}.site-nav-toggle{-webkit-tap-highlight-color:transparent}.site-nav-toggle:active{background-color:var(--panel)}.site-nav-link{touch-action:manipulation;border-radius:var(--radius-lg);--tw-font-weight:550;min-height:44px;color:var(--muted);border:1px solid #0000;grid-template-columns:18px minmax(0,1fr) auto;align-items:center;gap:12px;padding:8px 12px;font-size:14px;font-weight:550;transition:background-color .13s,color .13s;display:grid}.site-nav-link:hover,.site-nav-link:active,.site-nav-link[aria-current=page]{background-color:var(--panel);color:var(--ink)}.site-nav-link[aria-current=page]{border-color:var(--line);--tw-font-weight:650;font-weight:650}.site-menu{overscroll-behavior:contain;width:100%;max-width:none;height:100%;max-height:none;color:var(--ink);background:0 0;border:0;margin:0;padding:0;position:fixed;inset:0;overflow:hidden}.site-menu::backdrop{background:#0007}.site-menu-panel{overscroll-behavior-y:contain;width:min(300px,100% - 48px);height:100%;padding:max(12px, env(safe-area-inset-top)) 12px max(16px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));background-color:var(--surface);border-inline-end:1px solid var(--line);overflow-y:auto}.site-menu[open] .site-menu-panel{animation:.22s cubic-bezier(.22,1,.36,1) site-menu-enter}.site-menu-header{justify-content:space-between;align-items:center;padding:2px 0 8px 12px;display:flex}@keyframes site-menu-enter{0%{transform:translate(-100%)}to{transform:translate(0)}}@media (min-width:960px){.has-site-nav{grid-template-rows:auto 1fr;grid-template-columns:216px minmax(0,1fr);display:grid}.has-site-nav .masthead{grid-column:1/-1}.site-sidebar{top:calc(71px + env(safe-area-inset-top));height:calc(100vh - 71px - env(safe-area-inset-top));height:calc(100dvh - 71px - env(safe-area-inset-top));overscroll-behavior-y:contain;padding:22px 12px max(16px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));border-inline-end:1px solid var(--line);background-color:var(--surface);align-self:flex-start;display:block;position:sticky;overflow-y:auto}.site-nav-toggle{display:none}}.progress-bar{background-color:var(--line);width:100%;height:2px;position:absolute;bottom:-1px;left:0;overflow:hidden}.progress-bar:after{content:\"\";background-color:var(--ink);width:27%;height:2px;animation:1.2s ease-in-out infinite loading;display:block}@keyframes loading{0%{transform:translate(-100%)}to{transform:translate(370%)}}.is-reader .masthead{position:fixed;inset-inline:0}.is-reader .header-brand{min-width:0}.is-reader .header-brand .brand{flex:none;display:inline-flex}.is-reader .brand-symbol{display:grid}.reader-header-title{--tw-font-weight:650;text-overflow:ellipsis;white-space:nowrap;min-width:0;margin-inline-start:8px;font-size:16px;font-weight:650;overflow:hidden}@media (min-width:651px) and (max-width:959px){.is-reader .header-inner:not(.header-compact-search){grid-template-columns:minmax(0,1fr) minmax(144px,30%) auto;gap:12px}}@media (min-width:960px){.header-inner>button.search-form{min-height:calc(var(--spacing) * 12);font-size:15px}.reader-header{grid-template-columns:minmax(0,1fr) clamp(160px,100% - 800px,440px) minmax(0,1fr);gap:16px;width:100%;margin-inline:0;padding-inline:0}.reader-header .header-brand{padding-inline-start:max(12px, env(safe-area-inset-left))}.reader-header .header-actions{margin-inline-end:max(78px, calc(env(safe-area-inset-right) + 62px))}.reader-header-actions{border-inline-end:1px solid var(--line);padding-inline-end:12px}.reader-header-actions .reading-actions{flex-wrap:nowrap}.is-reader .site-sidebar{inset:var(--masthead-height,71px) auto 0 0;z-index:9;width:216px;height:auto;position:fixed}}.icon-button.reader-menu-toggle{top:max(12px, calc(env(safe-area-inset-top) + 12px));right:max(14px, env(safe-area-inset-right));z-index:12;border:1px solid var(--line);background-color:var(--surface);touch-action:manipulation;position:fixed;box-shadow:0 4px 18px #0002}@media (max-width:650px){.header-inner{grid-template-columns:1fr auto;gap:5px;padding-block:8px}.header-inner>.search-form{grid-area:2/1/3/3}}@media (max-width:420px){.header-with-back .header-brand{gap:2px}.header-with-back .header-actions{--header-tools-gap:4px;gap:4px}.header-with-back .brand{border-radius:9px;flex:none;justify-content:center;width:44px;height:44px}.header-with-back .brand strong{display:none}.header-with-back .brand-symbol{display:grid}.eh-app:not(.is-reader) .header-compact-search :is(.header-brand,.header-tools)>:is(.icon-button,.brand){width:clamp(32px,11.875vw,44px)}}@media (max-width:480px){.is-reader .header-inner.header-compact-search{grid-template-columns:minmax(0,1fr)}.is-reader .header-actions{display:none}.reader-header-title{margin-inline-start:4px;font-size:14px}}@media (min-width:421px) and (max-width:480px){.header-compact-search .brand strong{display:none}}@media (max-width:360px){.brand-symbol{display:none}}.tag-color-trigger{border:1px solid var(--line);touch-action:manipulation;border-radius:var(--radius-lg);background-color:var(--paper);text-align:left;min-width:164px;min-height:38px;color:var(--ink);align-items:center;gap:8px;padding:6px 10px;display:inline-flex}.tag-color-trigger>span:nth-child(2){--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );flex:1}.tag-color-dialog{border:1px solid var(--line);overscroll-behavior:contain;border-radius:var(--radius-2xl);background-color:var(--surface);width:min(440px,100vw - 32px);max-width:none;max-height:calc(100dvh - 32px);color:var(--ink);margin:auto;padding:0;position:fixed;inset:0;box-shadow:0 20px 60px #0004}.tag-color-dialog::backdrop{background:#0007}.tag-color-panel{grid-template-rows:auto minmax(0,1fr) auto;max-height:min(620px,100dvh - 32px);display:grid}.tag-color-header,.tag-color-footer{justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;display:flex}.tag-color-header{border-bottom:1px solid var(--line)}.tag-color-header h3{--tw-font-weight:650;font-size:17px;font-weight:650}.tag-color-content{overscroll-behavior:contain;padding:16px;overflow-y:auto}.tag-color-presets{border:0;min-width:0;margin:0 0 16px;padding:0}.tag-color-presets legend{color:var(--muted);margin-bottom:8px;padding:0;font-size:13px}.tag-color-swatches{grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;display:grid}.tag-color-swatch{touch-action:manipulation;min-height:44px;display:block;position:relative}.tag-color-swatch input{z-index:1;cursor:pointer;opacity:0;width:100%;height:100%;margin:0;position:absolute;inset:0}.tag-color-chip{border-radius:var(--radius-lg);place-items:center;min-height:44px;transition:filter .12s;display:grid;box-shadow:inset 0 0 0 1px #0002}.tag-color-swatch:active .tag-color-chip{filter:brightness(.86)}.tag-color-swatch input:focus-visible+.tag-color-chip{outline:2px solid var(--ink);outline-offset:2px}.tag-color-check{color:#fff;opacity:0;background:#161616;border:1px solid #fff;border-radius:50%;place-items:center;width:22px;height:22px;transition:opacity .12s;display:grid}.tag-color-swatch input:checked+.tag-color-chip .tag-color-check{opacity:1}.tag-color-custom{align-items:flex-end;gap:8px;margin-top:18px;display:flex}.tag-color-hex{min-width:0;color:var(--muted);flex:1;gap:4px;font-size:12px;display:grid}.tag-color-hex input{border:1px solid var(--line);border-radius:var(--radius-lg);background-color:var(--paper);min-width:0;min-height:38px;color:var(--ink);--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );padding:6px 10px;font-size:16px}.tag-color-hex input[aria-invalid=true]{border-color:#c00}.tag-color-native{border:1px solid var(--line);touch-action:manipulation;background-color:var(--paper);border-radius:10px;grid-template-columns:48px minmax(0,1fr) auto;align-items:center;gap:12px;min-height:64px;padding:8px 12px 8px 8px;display:grid;position:relative}.tag-color-native:hover{border-color:var(--muted)}.tag-color-preview{border:1px solid var(--line);border-radius:var(--radius-md);background-color:var(--panel);width:48px;height:46px}.tag-color-native input{cursor:pointer;opacity:0;width:100%;height:100%;position:absolute;inset:0}.tag-color-native:has(input:focus-visible){outline:2px solid var(--ink);outline-offset:3px}.tag-color-error{color:#c00;margin-top:8px;font-size:12px}.tag-color-footer{border-top:1px solid var(--line);justify-content:flex-end}@media (prefers-reduced-motion:no-preference){.tag-color-dialog[open]{animation:.18s cubic-bezier(.22,1,.36,1) color-panel-enter}}@keyframes color-panel-enter{0%{opacity:0;transform:translateY(16px)}}@media (max-width:650px){.tag-color-header,.tag-color-content,.tag-color-footer{padding-inline:max(14px, env(safe-area-inset-left)) max(14px, env(safe-area-inset-right))}.tag-color-dialog{border-inline:0;border-bottom:0;border-radius:16px 16px 0 0;width:100%;max-height:none;margin:auto 0 0}.tag-color-panel{max-height:min(640px,88dvh)}.tag-color-footer{padding-bottom:max(12px, env(safe-area-inset-bottom))}.tag-color-custom .pill,.tag-color-footer .pill{min-height:44px}}@media (max-width:420px){.tag-color-swatches{grid-template-columns:repeat(4,minmax(0,1fr))}}.tags-heading h1{letter-spacing:-.04em;font-size:clamp(30px,4vw,48px);line-height:1.15}.pill.tags-primary{border-color:var(--ink);background-color:var(--ink);color:var(--surface)}.tags-tools,.tags-bulk{margin-block:16px}.tags-filter{border:1px solid var(--line);border-radius:var(--radius-lg);background-color:var(--surface);min-height:42px;color:var(--muted);align-items:center;gap:8px;padding-inline:12px;display:flex}.tags-filter input{width:min(210px,58vw);color:var(--ink);background:0 0;font-size:16px}.tags-editor{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);gap:12px;margin-block:16px;padding:16px;display:grid}.tags-editor h2{--tw-font-weight:650;font-size:18px;font-weight:650}.tags-fields{flex-wrap:wrap;align-items:flex-end;gap:12px;min-width:0;display:flex}.tags-field{max-width:100%;color:var(--muted);gap:4px;font-size:13px;display:grid}.tags-field input,.tags-select{border:1px solid var(--line);border-radius:var(--radius-lg);background-color:var(--paper);max-width:100%;min-height:38px;color:var(--ink);padding:6px 10px;font-size:16px}.tags-field input[type=number]{width:86px}.tags-check{cursor:pointer;align-items:center;gap:6px;min-height:38px;display:inline-flex}.tags-row-header>.tags-check{justify-content:center}.tags-check input{width:16px;height:16px;accent-color:var(--ink)}.tags-list{border-top:1px solid var(--line);margin:0;padding:0;list-style-type:none}.tags-row-header{grid-template-columns:38px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:59px;padding-block:6px;display:grid}.tag-color{border:1px solid var(--line);border-radius:50%;flex:none;width:10px;height:10px}.tag-state,.tag-weight{color:var(--muted);font-size:12px}.tag-state{border-radius:var(--radius-sm);background-color:var(--panel);padding:1px 5px}.tags-row-header>.pill{grid-column:3}.tags-row-header>.pill[aria-expanded=true]{background-color:var(--panel)}.tags-row-editor{grid-template-rows:1fr;display:grid}.tags-row-editor>div{min-width:0;min-height:0}.tags-row-editor .tags-editor{margin:0 0 8px;padding:12px}.tags-row-editor .notice{margin:0}.tag-edit-status{color:var(--muted);margin:0 0 8px;font-size:13px}@media (prefers-reduced-motion:no-preference){.tag-expand-enter-active,.tag-expand-leave-active{transition:grid-template-rows .18s cubic-bezier(.22,1,.36,1),opacity .12s;overflow:clip}.tag-expand-enter-from,.tag-expand-leave-to{opacity:0;grid-template-rows:0fr}}@media (pointer:coarse){.tags-row-header>.pill,.tags-row-editor .pill,.tags-row-editor .tags-check,.tags-row-editor .tags-field input,.tags-row-editor .tag-color-trigger{min-height:44px}.tags-row-header>.pill{min-width:44px}}.main{padding-top:clamp(30px,4.3vw,58px);padding-bottom:max(40px, env(safe-area-inset-bottom))}.reader-main{min-height:100%;padding-top:max(12px, env(safe-area-inset-top));padding-bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 16px)}.is-reader{--reader-progress-bottom:max(12px, calc(env(safe-area-inset-bottom) + 6px));--reader-progress-height:58px}@media (max-width:650px){.shell{padding-inline:max(14px, env(safe-area-inset-left)) max(14px, env(safe-area-inset-right))}}.sync-settings{--sync-accent:#17634f;--sync-tint:#e0f1ea;max-width:900px;margin-inline:auto}[data-theme=dark] .sync-settings{--sync-accent:#95dbc5;--sync-tint:#1e3931}.sync-heading{padding-bottom:24px}.sync-heading h1{letter-spacing:-.045em;font-size:clamp(26px,4vw,36px);font-weight:700;line-height:1.2}.sync-heading h1:focus{outline:none}.sync-heading p{color:var(--muted);margin-top:9px}.sync-layout{grid-template-columns:minmax(0,1fr) minmax(226px,.5fr);align-items:start;gap:clamp(20px,4vw,40px);display:grid}.sync-main{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)}.sync-state{border-bottom:1px solid var(--line);align-items:center;gap:13px;padding:clamp(16px,3.2vw,24px);display:flex}.sync-state-icon{background:var(--panel);height:44px;color:var(--muted);border-radius:13px;flex:0 0 44px;place-items:center;display:grid}.sync-state-enabled .sync-state-icon{background:var(--sync-tint);color:var(--sync-accent)}.sync-state h2,.sync-scope h2{font-size:16px;font-weight:680}.sync-state p,.sync-field p,.sync-scope p,.sync-unavailable{color:var(--muted);font-size:13px;line-height:1.55}.sync-active-server{overflow-wrap:anywhere}.sync-form{gap:20px;padding:clamp(16px,3.2vw,24px);display:grid}.sync-field{gap:7px;min-width:0;display:grid}.sync-field label{font-weight:650}.sync-field input{border:1px solid var(--line);background:var(--paper);width:100%;min-width:0;min-height:44px;color:var(--ink);border-radius:8px;padding:8px 12px;font-size:16px}.sync-field input::placeholder{color:var(--muted)}.sync-actions{flex-wrap:wrap;gap:8px;display:flex}.sync-actions .action-button,.sync-disconnect .action-button{min-height:44px}.sync-feedback{overflow-wrap:anywhere;border-radius:8px;padding:9px 12px}.sync-feedback-success{background:var(--sync-tint);color:var(--sync-accent)}.sync-feedback-error{background:var(--danger-subtle-bg);color:var(--danger-subtle-text)}.sync-disconnect,.sync-unavailable{padding:14px clamp(16px,3.2vw,24px)}.sync-disconnect{border-top:1px solid var(--line)}.sync-scope{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);padding:clamp(16px,3.2vw,24px)}.sync-feature-list{border:0;min-width:0;margin:0 0 12px;padding:0}.sync-switch-row{align-items:center;gap:10px;min-height:44px;display:flex}.sync-switch-master{border-bottom:1px solid var(--line);margin-block:6px;font-weight:650}.sync-switch{appearance:none;border:1px solid var(--line);background:var(--panel);cursor:pointer;border-radius:99px;flex:none;width:42px;height:24px;margin-inline-start:auto;padding:3px}.sync-switch:before{background:var(--muted);content:\"\";border-radius:50%;width:16px;height:16px;display:block}.sync-switch:checked{background:var(--sync-accent);border-color:var(--sync-accent)}.sync-switch:checked:before{background:var(--surface);transform:translate(18px)}.sync-feature-list:disabled{opacity:.55}.sync-switch:disabled{cursor:default}.sync-scope svg{color:var(--muted)}@media (max-width:640px){.sync-layout{grid-template-columns:minmax(0,1fr)}}.catalog-title h1{letter-spacing:-.065em;font-size:clamp(40px,5vw,66px);font-weight:750;line-height:1.09}.catalog-controls{flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-inline-start:auto;display:flex}.query{overflow-wrap:anywhere;color:var(--muted);margin-top:7px}.count,.muted{color:var(--muted)}.count{white-space:nowrap;font-size:13px}.view-switch{border:1px solid var(--line);border-radius:11px;padding:3px}.view-switch .icon-button{width:35px;height:33px;color:var(--muted);border-radius:7px}.view-switch [aria-pressed=true]{background-color:var(--panel);color:var(--ink)}.filter-switch{flex-shrink:0}.filter-switch-track{--thumb-size:12px;--thumb-inset:2px;background-color:var(--panel);border:1px solid var(--line);border-radius:2147483647px;width:32px;height:18px;position:relative}.filter-switch-track:before{content:\"\";background-color:var(--muted);width:var(--thumb-size);height:var(--thumb-size);border-radius:2147483647px;margin-block:auto;transition:inset-inline-start .12s;position:absolute;inset-block:0;inset-inline-start:var(--thumb-inset)}.filter-switch[aria-checked=true] .filter-switch-track{background-color:var(--ink);border-color:var(--ink)}.filter-switch[aria-checked=true] .filter-switch-track:before{background-color:var(--surface);inset-inline-start:calc(100% - var(--thumb-size) - var(--thumb-inset))}@media (pointer:coarse){.view-switch .icon-button{width:44px;height:44px}}.filters{scrollbar-width:thin;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;gap:7px;margin-block:24px 22px;padding:4px 3px 8px;overflow-x:auto}.pill{white-space:nowrap;border:1px solid var(--line);background-color:var(--surface);border-radius:9px;justify-content:center;align-items:center;gap:6px;min-height:36px;padding:6px 13px;font-size:13px;display:inline-flex}.pill:hover:not(:disabled){border-color:var(--muted)}.pill[aria-current=true],.pill.action-button-primary{border-color:var(--ink);background-color:var(--ink);color:var(--surface)}.pill.action-button{touch-action:manipulation;--tw-font-weight:var(--font-weight-semibold);min-height:44px;font-weight:var(--font-weight-semibold);padding:8px 12px}.pill.action-button-primary:hover{opacity:.85}.eh-app:has(.gallery-rows){overflow-anchor:none}.gallery-rows{--gallery-fixed-columns:0;position:relative}.catalog-grid{--gallery-min-column-width:192px;--gallery-gap:18px;margin-top:18px}.gallery-row{grid-template-columns:repeat(var(--gallery-columns), minmax(0, 1fr));column-gap:var(--gallery-gap);inset-inline:0;display:grid;position:absolute;top:0}.catalog-empty,.library-notice{margin-top:18px}.library-notice{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;display:flex}.gallery-selection-bar{top:calc(var(--masthead-height,71px) + 8px);z-index:3;border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);flex-wrap:wrap;align-items:center;gap:8px;margin-top:12px;padding:8px;display:flex;position:sticky}.gallery-selection-bar>:is(.action-button-primary,.action-button-danger-subtle){margin-inline-start:auto}.gallery-card{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);flex-direction:column;min-width:0;transition:border-color .18s;display:flex;position:relative}.card-link{border-radius:inherit;flex-direction:column;flex:1;display:flex;overflow:hidden}.gallery-card:hover{border-color:var(--muted)}.gallery-card.is-selected{border-color:var(--ink);box-shadow:0 0 0 1px var(--ink)}.card-selector{z-index:1;border-radius:inherit;cursor:pointer;padding:5px;position:absolute;inset:0}.card-selector-box{border:1px solid var(--line);border-radius:var(--radius-lg);background-color:var(--surface);place-items:center;width:44px;height:44px;display:grid}.card-selector input{width:20px;height:20px;accent-color:var(--ink);cursor:inherit}.card-quick-action{pointer-events:none;position:absolute;inset-block-start:5px;inset-inline-end:5px}.card-quick-action>button{border-radius:var(--radius-lg);color:#fff;touch-action:manipulation;-webkit-tap-highlight-color:transparent;background:#161616e8;place-items:center;width:44px;height:44px;display:grid;position:relative}.card-quick-action>button:focus-visible{outline-offset:-4px;outline:2px solid #fff}.card-quick-action>button:active{background:#333}.card-quick-action>button[aria-disabled=true]{cursor:wait}.card-quick-action>.card-more{pointer-events:auto}.card-hover-action{opacity:0;transition:opacity .14s ease-out}.gallery-card:hover .card-hover-action,.gallery-card:focus-within .card-hover-action{pointer-events:auto;opacity:1;transition-duration:0s}.card-hover-action-label{background:inherit;pointer-events:none;--tw-font-weight:650;white-space:nowrap;opacity:0;border-radius:8px 0 0 8px;align-items:center;padding-inline:10px 0;font-size:13px;font-weight:650;transition:opacity .13s ease-out;display:flex;position:absolute;inset:0 100% 0 auto}.card-hover-action:hover,.card-hover-action:focus-visible{border-start-start-radius:0;border-end-start-radius:0}.card-hover-action:hover .card-hover-action-label,.card-hover-action:focus-visible .card-hover-action-label{pointer-events:auto;opacity:1}.list-view .gallery-card:has(>.card-quick-action) .card-meta{padding-inline-end:54px}.poster{aspect-ratio:4/5;background-color:var(--panel);place-items:center;display:grid;position:relative;overflow:hidden}.poster img{object-fit:cover;width:100%;height:100%;transition:transform .25s}@media (hover:hover){.card-link:hover .poster img{transform:scale(1.035)}}.page-count{color:#fff;--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );background:#101010d9;border-radius:5px;padding:3px 6px;font-size:11px;position:absolute;bottom:8px;right:8px}.card-device-source{height:calc(var(--spacing) * 7);width:calc(var(--spacing) * 7);color:#fff;background:#101010e8;border-radius:6px;place-items:center;display:grid;position:absolute;inset-block-start:5px;inset-inline-start:5px}.gallery-card:has(>.card-selector) .card-device-source{inset-inline:auto 5px}.card-meta{min-width:0;padding:11px 12px 13px}.category,.posted{color:var(--muted);font-size:11px}.card-meta .card-title{-webkit-line-clamp:2;--tw-font-weight:650;overflow-wrap:anywhere;-webkit-box-orient:vertical;min-height:2.6em;margin:4px 0;font-size:14px;font-weight:650;line-height:1.3;display:-webkit-box;overflow:hidden}.posted{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.list-view{--gallery-min-column-width:360px;--gallery-gap:10px}.list-view .card-link{flex-direction:row;align-items:center}.list-view .poster{flex-shrink:0;width:82px}.list-view .page-count{bottom:4px;right:4px}.detail{grid-template-columns:minmax(0,1fr);grid-template-areas:\"copy\"\"media\"\"tags\";align-items:flex-start;margin-bottom:36px;display:grid}.detail-with-cover{grid-template:\"media copy\"\"media tags\"1fr/minmax(135px,250px) minmax(0,1fr);column-gap:clamp(14px,4vw,48px)}.detail-copy{grid-area:copy}.detail-media{grid-area:media}.detail-cover{border-radius:var(--radius);border:1px solid var(--line);background-color:var(--panel);grid-area:cover;overflow:hidden}.detail-cover img{object-fit:contain;width:100%;height:auto;max-height:min(420px,46svh)}.detail h1{letter-spacing:-.04em;overflow-wrap:anywhere;margin-block:5px 8px;font-size:clamp(23px,3.3vw,45px);font-weight:690;line-height:1.12}.subtitle{overflow-wrap:anywhere;color:var(--muted)}.details-grid{border-block:1px solid var(--line);flex-wrap:wrap;gap:10px 24px;margin-top:16px;padding-block:12px;display:flex}.details-grid dt{color:var(--muted);font-size:11px}.details-grid dd{overflow-wrap:anywhere;margin-top:3px}.detail-tag-groups{grid-area:tags;gap:10px;margin-top:16px;display:grid}.detail-tag-group{grid-template-columns:5.25rem minmax(0,1fr);align-items:flex-start;gap:8px;display:grid}.detail-tag-group dt{--tw-font-weight:var(--font-weight-semibold);font-size:13px;font-weight:var(--font-weight-semibold);overflow-wrap:anywhere;color:var(--muted);padding-block:8px}.detail-tag-group dd{flex-wrap:wrap;gap:6px;display:flex}.detail-tag-group .pill{overflow-wrap:anywhere;white-space:normal;max-inline-size:100%}.detail-tag-group [aria-expanded=true]{border-color:var(--muted);background-color:var(--panel)}.tag-search-popover{z-index:11;border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);inline-size:max-content;max-inline-size:min(320px,100vw - 24px);padding:10px;position:fixed;inset:0 auto auto 0;box-shadow:0 8px 24px #0003}.tag-search-popover p{--tw-font-weight:650;overflow-wrap:anywhere;margin:0 2px 8px;font-weight:650}.section-title{border-top:1px solid var(--line);padding-block:15px}.section-title h2{font-size:18px}.thumbnails{--gallery-min-column-width:95px;--gallery-gap:9px}.thumbnail{border:1px solid var(--line);border-radius:var(--radius-lg);background-color:var(--surface);text-align:center;transition:border-color .18s;display:block;overflow:hidden}.thumbnail:hover{border-color:var(--muted)}.pagination{border-top:1px solid var(--line);grid-template-columns:1fr 1fr;gap:8px;margin-top:22px;padding-top:14px;display:grid}.pagination a{justify-self:flex-start}.pagination .next{grid-column:2;justify-self:flex-end}.empty,.notice{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);color:var(--muted);padding:18px}.notice{margin-bottom:20px}.empty .pill{margin-top:8px}@media (max-width:650px){.catalog-title{row-gap:10px}.filters{margin-block:14px 10px}.catalog-grid{--gallery-fixed-columns:2;--gallery-gap:10px}.list-view{--gallery-fixed-columns:1}.thumbnails{--gallery-fixed-columns:4}.detail-with-cover{grid-template:\"cover copy\"\"actions actions\"\"tags tags\"/minmax(87px,29%) minmax(0,1fr)}.detail-with-cover .detail-media{display:contents}.detail-cover img{max-height:min(220px,38svh)}.detail-tag-group{grid-template-columns:minmax(0,1fr);gap:4px}.detail-tag-group dt{padding-block:0}.card-meta{padding-inline:9px}}.eh-app:has(.gallery-comments-drawer[open]){overflow-y:hidden}.gallery-comments-drawer{border-style:var(--tw-border-style);background-color:var(--surface);width:100%;max-width:none;height:100dvh;max-height:none;color:var(--ink);--drawer-offset:translateY(100%);border-width:0;margin:0;padding:0;position:fixed;inset:0 0 auto auto;overflow:hidden}.gallery-comments-drawer::backdrop{background:#0007}.gallery-comments-panel{height:100%;padding-inline:env(safe-area-inset-left) env(safe-area-inset-right)}.gallery-comments-header{z-index:1;background-color:var(--surface);min-height:62px;padding-inline:calc(var(--spacing) * 5);padding-bottom:calc(var(--spacing) * 2);padding-top:max(8px, env(safe-area-inset-top));position:sticky;top:0}.gallery-comments-panel .icon-button.back-to-top{position:absolute}.gallery-comment-link{color:var(--link-text);text-underline-offset:2px;text-decoration-line:underline}.gallery-comments-drawer-enter-active,.gallery-comments-drawer-leave-active{transition:transform .19s cubic-bezier(.25,1,.5,1)}.gallery-comments-drawer-enter-active::backdrop,.gallery-comments-drawer-leave-active::backdrop{transition:opacity .19s}.gallery-comments-drawer-enter-from,.gallery-comments-drawer-leave-to{transform:var(--drawer-offset)}.gallery-comments-drawer-enter-from::backdrop,.gallery-comments-drawer-leave-to::backdrop{opacity:0}@media (min-width:960px){.gallery-comments-drawer{border-left-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-left-width:1px;border-color:var(--line);--drawer-offset:translateX(100%);width:440px}}.icon-button.back-to-top{right:max(16px, calc(env(safe-area-inset-right) + 8px));bottom:max(16px, calc(env(safe-area-inset-bottom) + 8px));z-index:12;border:1px solid var(--line);background-color:var(--surface);width:48px;height:48px;color:var(--ink);touch-action:manipulation;border-radius:50%;position:fixed;box-shadow:0 4px 18px #0002}.icon-button.back-to-top:active{background-color:var(--panel)}.back-to-top-enter-active,.back-to-top-leave-active{transition:opacity .15s,transform .18s cubic-bezier(.22,1,.36,1)}.back-to-top-enter-from,.back-to-top-leave-to{opacity:0;transform:translateY(6px)}.back-to-top-leave-active{pointer-events:none}.loading-note{right:max(16px, calc(env(safe-area-inset-right) + 8px));bottom:max(16px, calc(env(safe-area-inset-bottom) + 8px));z-index:12;background-color:var(--ink);color:var(--surface);border-radius:9px;align-items:center;gap:8px;padding:8px 14px;font-size:12px;display:flex;position:fixed}.eh-app:has(+.back-to-top) .loading-note{bottom:calc(max(16px, calc(env(safe-area-inset-bottom) + 8px)) + 56px)}.back-to-top.is-reader,.is-reader .loading-note{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 8px)}.is-reader:has(+.back-to-top) .loading-note{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 64px)}.card-action-sheet{overscroll-behavior:contain;border:1px solid var(--line);background-color:var(--surface);width:min(100%,480px);max-width:none;max-height:80dvh;color:var(--ink);border-bottom:0;border-radius:18px 18px 0 0;margin:0 auto;padding:0;position:fixed;inset:auto 0 0;overflow-y:auto}.card-action-sheet::backdrop{background:#0007}.card-action-sheet-panel{padding:8px max(14px, env(safe-area-inset-right)) max(14px, env(safe-area-inset-bottom)) max(14px, env(safe-area-inset-left));grid-template-columns:minmax(0,1fr);gap:8px;display:grid}.card-action-sheet-header{justify-content:space-between;align-items:center;gap:8px;display:flex}.card-action-sheet-header h2{--tw-font-weight:650;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:650;overflow:hidden}.card-action-sheet-button{background-color:var(--panel);--tw-font-weight:var(--font-weight-semibold);min-height:50px;font-weight:var(--font-weight-semibold);touch-action:manipulation;border-radius:10px;align-items:center;gap:12px;padding-inline:14px;display:flex}.card-action-sheet-button:active:not(:disabled){background-color:var(--line)}.card-action-sheet-enter-active,.card-action-sheet-leave-active{transition:transform .19s cubic-bezier(.25,1,.5,1)}.card-action-sheet-enter-active::backdrop,.card-action-sheet-leave-active::backdrop{transition:opacity .19s cubic-bezier(.25,1,.5,1)}.card-action-sheet-enter-from,.card-action-sheet-leave-to{transform:translateY(100%)}.card-action-sheet-enter-from::backdrop,.card-action-sheet-leave-to::backdrop{opacity:0}.card-action-sheet-leave-active{pointer-events:none}.icon-flight{z-index:20;border:1px solid var(--line);background-color:var(--ink);width:34px;height:34px;color:var(--surface);pointer-events:none;opacity:0;border-radius:9px;place-items:center;display:grid;position:fixed;inset:0 auto auto 0;box-shadow:0 4px 14px #0003}.bookmark-notice{z-index:13;inset-inline:max(14px, env(safe-area-inset-left)) max(14px, env(safe-area-inset-right));bottom:max(14px, calc(env(safe-area-inset-bottom) + 6px));background-color:var(--ink);width:min(420px,100% - 32px);min-height:52px;color:var(--surface);border-radius:11px;justify-content:space-between;align-items:center;gap:12px;margin-inline:auto;padding:4px 12px;display:flex;position:fixed;box-shadow:0 4px 18px #0003}.eh-app:has(+.back-to-top) .bookmark-notice{bottom:calc(max(16px, calc(env(safe-area-inset-bottom) + 8px)) + 56px)}.eh-app.is-reader .bookmark-notice{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 8px)}.eh-app.is-reader:has(+.back-to-top) .bookmark-notice{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 64px)}.bookmark-notice p,.bookmark-notice a{align-items:center;gap:8px;display:flex}.bookmark-notice a{--tw-font-weight:650;white-space:nowrap;min-height:44px;padding-inline:4px;font-weight:650}.bookmark-notice a:focus-visible{outline-color:var(--surface)}.bookmark-notice-enter-active,.bookmark-notice-leave-active{transition:opacity .16s ease-out,transform .16s cubic-bezier(.25,1,.5,1)}.bookmark-notice-enter-from,.bookmark-notice-leave-to{opacity:0;transform:translateY(8px)}.bookmark-notice-leave-active{pointer-events:none}.scroll-edge-reveal{pointer-events:none;overflow:clip}.scroll-edge-chip{align-items:center;gap:calc(var(--spacing) * 2);border-style:var(--tw-border-style);--tw-border-style:solid;border-style:solid;border-width:1px;border-color:var(--line);background-color:var(--surface);min-height:34px;padding-inline:calc(var(--spacing) * 3);font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));white-space:nowrap;color:var(--ink);top:50%;left:var(--scroll-edge-center,50%);transform:translate(-50%, -50%) scale(var(--scroll-edge-scale,1));border-radius:2147483647px;display:flex;position:absolute}.infinite-scroll-overlay{pointer-events:none;position:absolute;inset:0}.eh-app>.infinite-scroll-overlay{position:fixed}.infinite-scroll-refresh{z-index:10;inset-inline:0;top:max(var(--masthead-height,0px), env(safe-area-inset-top));position:absolute}.infinite-scroll-end{inset-inline:0;position:absolute;bottom:0}.infinite-scroll-end.reader-end-reveal{bottom:calc(var(--reader-progress-bottom) + var(--reader-progress-height) + 4px)}.infinite-sentinel-inner{min-height:38px;color:var(--muted);opacity:.92;justify-content:center;align-items:center;gap:10px;transition:transform .36s cubic-bezier(.32,.72,0,1),opacity .22s;display:flex;transform:translateY(0)}.infinite-sentinel-inner.is-loading{transform:translateY(-3px)}.infinite-error{color:var(--muted);align-items:center;gap:10px;font-size:12px;display:inline-flex}.native-frame-notice{z-index:20;align-items:center;gap:calc(var(--spacing) * 2);max-width:calc(100% - 24px);padding-block:calc(var(--spacing) * 2);padding-right:calc(var(--spacing) * 3);padding-left:calc(var(--spacing) * 2);inset:max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) auto auto;color:#fff;background:#161616;border-radius:9px;margin:0;font-size:13px;display:flex;position:fixed}.native-frame-notice a{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold);text-underline-offset:2px;text-decoration-line:underline}.notice-dismiss{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9);border-radius:var(--radius-md);font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height));flex-shrink:0;place-items:center;display:grid}@media (hover:hover){.notice-dismiss:hover{background-color:currentColor}@supports (color:color-mix(in lab, red, red)){.notice-dismiss:hover{background-color:color-mix(in oklab, currentcolor 15%, transparent)}}}.notice-dismiss:active{background-color:currentColor}@supports (color:color-mix(in lab, red, red)){.notice-dismiss:active{background-color:color-mix(in oklab, currentcolor 20%, transparent)}}.native-frame-notice a:focus-visible,.notice-dismiss:focus-visible{outline-color:currentColor}.reader-controls{flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:4px 8px;padding-block:4px 8px;display:flex}.reader-controls-tools{margin-inline-end:auto}.reader-controls .reading-actions{flex:none}.reader-progress{inset-inline:max(14px, env(safe-area-inset-left)) max(14px, env(safe-area-inset-right));bottom:var(--reader-progress-bottom);z-index:11;width:min(460px, calc(100% - max(28px, env(safe-area-inset-left) + env(safe-area-inset-right))));gap:8px;margin-inline:auto;display:grid;position:fixed}.reader-progress-bar{min-height:var(--reader-progress-height);border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);align-items:center;gap:12px;padding-inline:14px;display:flex;box-shadow:0 4px 18px #0002}.reader-progress-error{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);color:var(--danger-subtle-text);justify-content:space-between;align-items:center;gap:8px;padding:8px;display:flex}.reader-previous-error{top:max(calc(env(safe-area-inset-top) + 12px), calc(var(--masthead-height,0px) + 8px));z-index:11;border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);width:fit-content;max-width:calc(100% - 32px);margin-inline:auto;padding:8px 12px;position:fixed;inset-inline:16px;box-shadow:0 4px 18px #0002}.reader-chapters{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);padding:4px 8px 8px;display:grid;box-shadow:0 4px 18px #0002}.reader-chapters-header{--tw-font-weight:650;justify-content:space-between;align-items:center;padding-inline-start:8px;font-size:14px;font-weight:650;display:flex}.reader-chapter-list{overscroll-behavior-y:contain;max-height:min(300px,40dvh);margin:0;padding:4px;list-style-type:none;position:relative;overflow-y:auto}.reader-chapter-list button{border-radius:var(--radius-lg);text-align:start;overflow-wrap:anywhere;align-items:baseline;gap:10px;width:100%;min-height:44px;padding:9px 8px;display:flex}.reader-chapter-list button:hover:not(:disabled),.reader-chapter-list [aria-current=true]{background-color:var(--panel)}.reader-chapter-list [aria-current=true]{--tw-font-weight:650;font-weight:650}.reader-chapter-number{min-width:2ch;color:var(--muted);--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );flex:none}.reader-progress-preview{left:clamp(39px, calc(8px + (100% - 16px) * var(--reader-progress-ratio)), calc(100% - 39px));transform:translate(-50%)}.reader-progress input{--reader-progress-value:calc(var(--reader-progress-ratio) * 100%);--reader-track:linear-gradient(to right, var(--ink) var(--reader-progress-value), var(--muted) 0);appearance:none;cursor:pointer;touch-action:none;background:0 0;flex:1;min-width:0;height:44px}.reader-progress input:disabled{cursor:default;opacity:.45}.reader-progress input::-webkit-slider-runnable-track{border-radius:var(--radius-sm);background:var(--reader-track);height:4px}.reader-progress input::-moz-range-track{border-radius:var(--radius-sm);background:var(--reader-track);height:4px}.reader-progress input::-webkit-slider-thumb{appearance:none;background-color:var(--ink);border-radius:50%;width:16px;height:16px;margin-top:-6px}.reader-progress input::-moz-range-thumb{background-color:var(--ink);border:0;border-radius:50%;width:16px;height:16px}.reading-actions{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.library-action{min-height:44px}.detail-actions{grid-area:actions;margin-top:12px}.detail-with-cover .detail-actions{grid-template-columns:minmax(0,1fr);display:grid}@media (max-width:650px){.detail-with-cover .detail-actions{display:flex}}.detail-actions .action-button{overflow-wrap:anywhere;white-space:normal;min-inline-size:min(112px,100%);max-inline-size:100%}.detail-actions .favorite-button{min-inline-size:0}.detail-actions svg{flex:none}.reading-actions [aria-pressed=true]{background-color:var(--panel)}.reading-actions [aria-pressed=true] svg{fill:currentColor}.confirmation-dialog{border:1px solid var(--line);border-radius:var(--radius);background-color:var(--surface);width:min(420px,100% - 32px);max-height:calc(100% - 32px);color:var(--ink);overscroll-behavior:contain;margin:auto;padding:0;position:fixed;inset:0;box-shadow:0 12px 40px #0004}.confirmation-dialog::backdrop{background:#0008}.confirmation-content h2{--tw-font-weight:var(--font-weight-bold);font-size:18px;font-weight:var(--font-weight-bold)}.confirmation-content p{color:var(--muted);margin-top:8px}.action-button-danger{--delete-bg:var(--danger-bg);--delete-text:var(--danger-text);--delete-hover:var(--danger-hover)}.action-button-danger-subtle{--delete-bg:var(--danger-subtle-bg);--delete-text:var(--danger-subtle-text);--delete-hover:var(--danger-subtle-hover)}.eh-app :is(button,a):is(.action-button-danger,.action-button-danger-subtle){border-color:var(--delete-bg);background:var(--delete-bg);color:var(--delete-text)}.eh-app :is(button,a):is(.action-button-danger,.action-button-danger-subtle):is(:hover,:active):not(:disabled,[aria-disabled=true]){border-color:var(--delete-hover);background:var(--delete-hover)}.card-quick-action>.action-button-danger-subtle:focus-visible{outline-color:var(--delete-text)}.reader-frames,.reader-buffer,.reader-frame{transition-property:none}.reader-frame,.reader-buffer{border-radius:var(--radius);background-color:var(--panel);place-items:center;min-height:180px;display:grid;overflow:hidden}.eh-app.is-reader{overflow-anchor:none}.reader-surface{--reader-image-max-height:max(360px, 69svh)}.reader-height-probe{pointer-events:none;visibility:hidden;width:0;height:0;max-height:var(--reader-image-max-height);position:absolute}.reader-frame-preview.thumbnail-image{position:absolute;inset:0}.reader-page-image{max-width:100%;max-height:var(--reader-image-max-height);object-fit:contain;-webkit-user-select:none;user-select:none;width:auto;height:auto}.reader-page-image[width][height]{width:min(100%, var(--reader-image-width), calc(var(--reader-image-max-height) * var(--reader-image-ratio)));aspect-ratio:auto var(--reader-image-ratio)}.reader-surface.fit-width .reader-page-image{width:100%;max-height:none}@media (max-width:959px){.reader-main.shell{padding-inline:env(safe-area-inset-left) env(safe-area-inset-right)}.reader-frame,.reader-buffer{border-radius:0}}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-divide-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@keyframes loading-dash{0%{stroke-dasharray:1 200;stroke-dashoffset:0}50%{stroke-dasharray:90 150;stroke-dashoffset:-40px}to{stroke-dasharray:90 150;stroke-dashoffset:-120px}}";
	function mount(host, adapter, initialPage, url, storage, nativeLink, syncSettings) {
		const viewActive = (0, vendor.Qt)(true);
		const openingNative = (0, vendor.Qt)(false);
		const shadow = host.attachShadow({ mode: "open" });
		const style = document.createElement("style");
		style.textContent = style_default;
		const root = document.createElement("div");
		shadow.append(style, root);
		const app = (0, vendor.dt)(BetterEhApp_default, {
			adapter,
			initialPage,
			initialUrl: url.href,
			nativeLink,
			viewActive,
			openingNative,
			storage,
			syncSettings
		});
		const pinia = (0, vendor.ot)();
		app.use(pinia);
		app.onUnmount(() => (0, vendor.ct)(pinia));
		app.mount(root);
		return {
			setActive(active) {
				viewActive.value = active;
			},
			setOpeningNative(opening) {
				openingNative.value = opening;
			},
			unmount: () => app.unmount()
		};
	}
	var native_pull_default = "[data-theme]{--paper:#fafafa;--surface:#fff;--panel:#f0f0f0;--ink:#161616;--muted:#626262;--line:#e1e1e1;--link-text:#1859b6;--danger-bg:#b42318;--danger-text:#fff;--danger-hover:#912018;--danger-subtle-bg:#fef3f2;--danger-subtle-text:#b42318;--danger-subtle-hover:#fee4e2;--radius:12px;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}[data-theme=dark]{--paper:#101010;--surface:#171717;--panel:#212121;--ink:#f4f4f4;--muted:#a6a6a6;--line:#303030;--link-text:#8cbaff;--danger-bg:#f97066;--danger-text:#280b08;--danger-hover:#fda29b;--danger-subtle-bg:#3b1518;--danger-subtle-text:#fda29b;--danger-subtle-hover:#511c20;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}:host{all:initial;z-index:2147483647;top:0;right:max(12px, env(safe-area-inset-right));pointer-events:none;display:block;position:fixed}button{top:calc(35px + env(safe-area-inset-top));cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent;background:0 0;border:0;width:48px;height:44px;padding:0;display:block;position:relative}.cord{top:calc(-35px - env(safe-area-inset-top));width:2px;height:calc(51px + env(safe-area-inset-top));background:var(--ink);transform-origin:top;pointer-events:none;position:absolute;left:23px}.handle{box-sizing:border-box;width:34px;height:34px;color:var(--surface);background:var(--ink);border-radius:50%;place-items:center;display:grid;position:absolute;top:5px;left:7px;box-shadow:0 2px 6px #0005}.handle:after{content:\"\";border:2px solid;border-width:0 2px 2px 0;width:7px;height:7px;margin-top:-3px;rotate:45deg}button:focus-visible{outline:none}button:focus-visible .handle{outline:2px solid var(--ink);outline-offset:2px;box-shadow:0 0 0 2px var(--surface)}@media (hover:hover){button:hover .handle{background:var(--muted)}}";
	function prefersReducedMotion() {
		return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	}
	function pullTheme() {
		try {
			const saved = localStorage.getItem(themeStorageKey);
			if (saved === "light" || saved === "dark") return saved;
		} catch {}
		return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	}
	function createNativePull(id, resume) {
		const host = document.createElement("div");
		host.id = id;
		const shadow = host.attachShadow({ mode: "open" });
		const style = document.createElement("style");
		style.textContent = native_pull_default;
		const button = document.createElement("button");
		button.type = "button";
		button.setAttribute("aria-label", "切回 Better EH");
		button.title = "切回 Better EH";
		const cord = document.createElement("span");
		cord.className = "cord";
		const handle = document.createElement("span");
		handle.className = "handle";
		button.append(cord, handle);
		shadow.append(style, button);
		const stowed = "translateY(calc(-100% - 48px - env(safe-area-inset-top)))";
		const resting = "translateY(0)";
		let movement;
		let presentation = 0;
		button.addEventListener("click", async () => {
			const current = presentation;
			button.disabled = true;
			let pull = [];
			if (!prefersReducedMotion()) {
				const timing = {
					duration: 140,
					easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
					fill: "forwards"
				};
				const stretch = 1 + 17 / cord.offsetHeight;
				pull = [cord.animate({ transform: ["scaleY(1)", `scaleY(${stretch})`] }, timing), handle.animate({ transform: ["translateY(0)", "translateY(17px)"] }, timing)];
				await Promise.allSettled(pull.map((animation) => animation.finished));
			}
			try {
				if (current === presentation && host.isConnected) await resume();
			} finally {
				pull.forEach((animation) => animation.cancel());
				if (current === presentation) button.disabled = false;
			}
		});
		async function show(animate) {
			const current = ++presentation;
			button.dataset.theme = pullTheme();
			button.disabled = true;
			document.body.append(host);
			await move(resting, animate, 70);
			if (current === presentation) button.disabled = false;
		}
		async function hide(animate) {
			const current = ++presentation;
			button.disabled = true;
			await move(stowed, animate);
			if (current === presentation) host.remove();
		}
		async function move(to, animate, delay = 0) {
			movement?.cancel();
			const from = to === stowed ? resting : stowed;
			host.style.transform = to;
			if (!animate || prefersReducedMotion()) return;
			const motion = host.animate({ transform: [from, to] }, {
				duration: 260,
				delay,
				easing: "cubic-bezier(0.22, 1, 0.36, 1)",
				fill: "backwards"
			});
			movement = motion;
			await motion.finished.catch(() => void 0);
			if (movement === motion) movement = void 0;
		}
		return {
			show,
			hide,
			focus: () => button.focus({ preventScroll: true })
		};
	}
	var lockStyles = `
  html { overscroll-behavior-y: none !important; }
  html, body {
    overflow: hidden !important;
    margin: 0 !important;
    padding: 0 !important;
    width: auto !important;
    min-width: 0 !important;
    max-width: none !important;
  }
`;
	function createDocumentLock(interfaceIds) {
		const style = document.createElement("style");
		style.textContent = `${lockStyles}\nbody > :not(:is(${Array.from(interfaceIds, (id) => "#" + CSS.escape(id)).join(", ")})) { display: none !important; }`;
		const originalViewport = document.querySelector("meta[name='viewport']");
		const originalContent = originalViewport?.getAttribute("content");
		const viewport = originalViewport ?? document.createElement("meta");
		const disabled = /* @__PURE__ */ new Set();
		let previousScroll;
		function disableOriginal() {
			for (const element of document.body.children) {
				if (interfaceIds.has(element.id) || element.hasAttribute("inert")) continue;
				element.setAttribute("inert", "");
				disabled.add(element);
			}
		}
		function set(locked, framed = false) {
			if (locked || framed) disableOriginal();
			else {
				for (const element of disabled) element.removeAttribute("inert");
				disabled.clear();
			}
			if (locked || framed) {
				if (!style.isConnected) {
					previousScroll = [window.scrollX, window.scrollY];
					document.head.append(style);
				}
				viewport.name = "viewport";
				viewport.content = "width=device-width, initial-scale=1, viewport-fit=cover";
				if (!viewport.isConnected) document.head.append(viewport);
			} else {
				style.remove();
				if (!originalViewport) viewport.remove();
				else if (originalContent === null || originalContent === void 0) viewport.removeAttribute("content");
				else viewport.content = originalContent;
				if (previousScroll) window.scrollTo(...previousScroll);
				previousScroll = void 0;
			}
		}
		return { set };
	}
	function createNativeFrame(id) {
		let frame;
		function current() {
			try {
				const doc = frame?.contentDocument;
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
			if (current()?.url.href === url.href) return true;
			frame?.remove();
			const next = document.createElement("iframe");
			next.id = id;
			next.title = "原站页面";
			next.style.cssText = "position:fixed;inset:0;z-index:2147483645;width:100%;height:100%;border:0;background:white;visibility:hidden";
			next.inert = true;
			frame = next;
			const loaded = await new Promise((resolve) => {
				const timer = window.setTimeout(() => finish(false), 8e3);
				function finish(success) {
					clearTimeout(timer);
					next.removeEventListener("load", onLoad);
					signal.removeEventListener("abort", cancel);
					resolve(success);
				}
				function cancel() {
					finish(false);
				}
				function onLoad() {
					if (frame === next && current()) finish(true);
				}
				signal.addEventListener("abort", cancel, { once: true });
				next.addEventListener("load", onLoad);
				document.body.append(next);
				next.contentWindow?.location.replace(url.href);
			});
			if (!loaded) {
				next.remove();
				if (frame === next) frame = void 0;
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
		searchHistory: true,
		readingHistory: true,
		readingProgress: true,
		readLater: true,
		imageCache: true,
		pageCache: true
	};
	function serverUrl(address) {
		let url;
		try {
			url = new URL(address.trim());
		} catch {
			throw new Error("请输入完整的同步服务地址，例如 https://sync.example.com。");
		}
		const loopback = [
			"localhost",
			"127.0.0.1",
			"[::1]"
		].includes(url.hostname);
		if (url.protocol !== "https:" && !(loopback && url.protocol === "http:") || url.username || url.password || url.search || url.hash) throw new Error("请填写同步服务的 HTTPS 地址。本机测试可以使用回环 HTTP 地址。");
		return url;
	}
	function syncEndpoint(address) {
		const url = serverUrl(address);
		url.pathname = url.pathname.replace(/\/+$/, "") + "/v1/sync";
		return url.href;
	}
	function storedEndpoint(address) {
		if (typeof address === "string" && address) try {
			return syncEndpoint(address);
		} catch {
			return;
		}
	}
	async function initializeSyncSettings(site, cacheRules) {
		if (typeof GM === "undefined" || typeof GM.getValue !== "function" || typeof GM.setValue !== "function") return;
		const settings = await GM.getValue(storageKey, null).catch(() => null);
		const features = {
			...defaults,
			...settings?.features
		};
		const enabled = settings?.enabled ?? Boolean(settings?.server);
		const endpoint = storedEndpoint(settings?.server);
		const connection = settings && enabled && endpoint && typeof settings.pairingCode === "string" ? {
			endpoint,
			pairingCode: settings.pairingCode,
			site,
			features
		} : void 0;
		const storage = createStorage(window, connection, {
			loadOrigin: loadOriginImage,
			rules: cacheRules
		});
		function resolveConnection(address, code) {
			const server = serverUrl(address).href;
			const savedCode = endpoint === syncEndpoint(server) ? settings?.pairingCode : void 0;
			const pairingCode = code.trim() || savedCode;
			if (!pairingCode) throw new Error("请粘贴该服务端导出的配对码。");
			return {
				server,
				pairingCode
			};
		}
		async function verify({ server, pairingCode }) {
			try {
				const endpoint = syncEndpoint(server);
				await createStorage(window, {
					endpoint,
					pairingCode,
					site,
					features
				}).checkConnection();
			} catch (error) {
				if (error instanceof Error && ["TypeError", "AbortError"].includes(error.name)) throw new Error("无法连接同步服务，请检查地址和网络后重试。", { cause: error });
				throw error;
			}
		}
		return {
			storage,
			controls: {
				server: typeof settings?.server === "string" ? settings.server : "",
				enabled,
				features,
				async check(address, code) {
					await verify(resolveConnection(address, code));
				},
				async save(address, code, active, selected) {
					const saved = address.trim() || active ? resolveConnection(address, code) : {
						server: "",
						pairingCode: ""
					};
					if (active && (saved.server !== settings?.server || saved.pairingCode !== settings?.pairingCode)) await verify(saved);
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
						enabled: false,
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
		const url = new URL(href);
		url.searchParams.set(nativePageFlag, "1");
		return url.href;
	}
	function cleanUrl(input) {
		const url = new URL(input);
		url.searchParams.delete(nativePageFlag);
		url.searchParams.delete(revealFlag);
		return url;
	}
	function nativeMode(enabled) {
		try {
			if (enabled === true) sessionStorage.setItem(nativePageFlag, "1");
			else if (enabled === false) sessionStorage.removeItem(nativePageFlag);
			return sessionStorage.getItem(nativePageFlag) === "1";
		} catch {
			return false;
		}
	}
	function homeFromUploads() {
		return document.referrer.startsWith("https://exhentai.org/") ? "https://exhentai.org/" : "https://e-hentai.org/";
	}
	function install() {
		const initial = new URL(location.href);
		const adapter = adapters.get(initial.hostname);
		if (window.top !== window.self || !adapter && initial.hostname !== "upld.e-hentai.org") return;
		if (document.getElementById(rootId) || document.getElementById(pullId)) return;
		let originalUrl = cleanUrl(initial);
		const lock = createDocumentLock(/* @__PURE__ */ new Set([
			rootId,
			pullId,
			frameId
		]));
		const nativeFrame = createNativeFrame(frameId);
		let root;
		let mounted;
		let framed = false;
		let transition;
		let enhancedUrl;
		let openedNativeUrl;
		let frameNotice;
		let enhancedState;
		let enhancedTitle = "";
		let enhancedFocus;
		const originalTitle = document.title;
		const originalScrollRestoration = history.scrollRestoration;
		const pull = createNativePull(pullId, resume);
		const syncSettings = adapter ? initializeSyncSettings(initial.hostname, cacheRules).catch(() => void 0) : void 0;
		function beginTransition() {
			transition?.abort();
			transition = new AbortController();
			return transition;
		}
		function finishTransition(current) {
			if (transition === current) transition = void 0;
		}
		function readInitialPage(doc, url) {
			if (!adapter) return;
			const [navigation] = doc.defaultView?.performance.getEntriesByType("navigation") ?? [];
			const status = navigation?.responseStatus;
			if (status !== 429) {
				const page = adapter.parse(doc, url);
				if (page) return page;
			}
			if (isRateLimited(status, doc.body?.textContent ?? "")) return {
				kind: "rate-limited",
				title: "原站访问限流"
			};
		}
		function rememberMode(original, url) {
			const state = { ...history.state };
			if (original) state[nativePageFlag] = true;
			else delete state[nativePageFlag];
			nativeMode(original);
			history.replaceState(state, "", url?.href);
		}
		function focusEnhanced() {
			if (enhancedFocus?.getClientRects().length) enhancedFocus.focus({ preventScroll: true });
			else root?.shadowRoot?.querySelector(".eh-app")?.focus({ preventScroll: true });
		}
		function showFrameNotice(surface, target) {
			const shadow = surface.shadowRoot;
			if (!shadow) return;
			const previousFocus = shadow.activeElement;
			const notice = document.createElement("div");
			notice.className = "native-frame-notice";
			notice.setAttribute("role", "status");
			const link = document.createElement("a");
			link.href = nativeLink(target.href);
			link.target = "_blank";
			link.rel = "noopener";
			link.textContent = "在新标签页打开原站";
			const message = document.createElement("span");
			message.append("原站页面无法在这里载入。 ", link);
			const close = document.createElement("button");
			close.className = "notice-dismiss";
			close.type = "button";
			close.textContent = "×";
			close.title = "关闭原站提示";
			close.setAttribute("aria-label", close.title);
			close.addEventListener("click", () => {
				notice.remove();
				frameNotice = void 0;
				(previousFocus instanceof HTMLElement && previousFocus.getClientRects().length ? previousFocus : shadow.querySelector(".eh-app"))?.focus({ preventScroll: true });
			});
			notice.append(close, message);
			frameNotice?.remove();
			shadow.append(notice);
			frameNotice = notice;
			close.focus({ preventScroll: true });
		}
		async function showEnhanced(site, page, url, animate, signal) {
			const previousRoot = root;
			if (!root || enhancedUrl?.href !== url.href) {
				const sync = await syncSettings;
				if (signal.aborted) return;
				const storage = sync?.storage ?? createStorage(window, void 0, {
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
				if (previousRoot || cleanUrl(new URL(location.href)).href !== url.href) history.replaceState({}, "", url.href);
				rememberMode(false, url);
				mounted = mount(root, site, page, url, storage, nativeLink, sync?.controls);
				enhancedFocus = void 0;
			} else {
				history.replaceState(enhancedState, "", url.href);
				rememberMode(false);
				root.hidden = false;
				document.title = enhancedTitle;
				history.scrollRestoration = "manual";
			}
			const surface = root;
			mounted?.setActive(true);
			surface.inert = false;
			lock.set(true, framed);
			focusEnhanced();
			await Promise.all([animateCurtain(surface, true, animate, signal), pull.hide(animate)]);
			if (!signal.aborted) {
				nativeFrame.setVisible(false);
				framed = false;
			}
		}
		async function resume() {
			if (transition) return;
			const currentTransition = beginTransition();
			try {
				const current = framed ? nativeFrame.current() : {
					doc: document,
					url: new URL(location.href)
				};
				if (current) {
					const url = cleanUrl(current.url);
					const resumeUrl = url.href === openedNativeUrl ? enhancedUrl ?? url : url;
					const page = readInitialPage(current.doc, url);
					if (adapter && page) {
						if (!framed) originalUrl = url;
						await showEnhanced(adapter, page, resumeUrl, true, currentTransition.signal);
						return;
					}
				}
				const home = new URL(adapter?.home(originalUrl) ?? homeFromUploads());
				home.searchParams.set(revealFlag, "1");
				nativeMode(false);
				await pull.hide(true);
				if (!currentTransition.signal.aborted) location.assign(home.href);
			} finally {
				finishTransition(currentTransition);
			}
		}
		function openOriginal(event) {
			if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			const link = event.composedPath().find((node) => node instanceof HTMLAnchorElement);
			if (!link?.hasAttribute("href") || link.target && link.target !== "_self") return;
			const destination = new URL(link.href);
			if (destination.origin !== location.origin || !destination.searchParams.has("better-eh-native")) return;
			event.preventDefault();
			if (!transition) hideEnhanced(cleanUrl(destination));
		}
		function revealOriginal(target, surface, needsFrame) {
			enhancedUrl = cleanUrl(new URL(location.href));
			enhancedState = history.state;
			enhancedTitle = document.title;
			enhancedFocus = surface.shadowRoot?.activeElement instanceof HTMLElement ? surface.shadowRoot.activeElement : void 0;
			framed = needsFrame;
			const native = framed ? nativeFrame.current() : void 0;
			openedNativeUrl = target.href;
			rememberMode(true, cleanUrl(native?.url ?? target));
			document.title = native?.doc.title ?? originalTitle;
			surface.inert = true;
			mounted?.setActive(false);
			nativeFrame.setVisible(framed);
			lock.set(false, framed);
			history.scrollRestoration = originalScrollRestoration;
		}
		async function hideEnhanced(target) {
			const surface = root;
			const currentApp = mounted;
			if (!surface || !currentApp) return;
			frameNotice?.remove();
			const current = beginTransition();
			const { signal } = current;
			const startingUrl = location.href;
			try {
				const needsFrame = target.href !== originalUrl.href;
				if (needsFrame) {
					currentApp.setOpeningNative(true);
					if (!await nativeFrame.load(target, signal)) {
						if (!signal.aborted && location.href === startingUrl) showFrameNotice(surface, target);
						return;
					}
				}
				if (signal.aborted || location.href !== startingUrl) return;
				revealOriginal(target, surface, needsFrame);
				await Promise.all([animateCurtain(surface, false, true, signal), pull.show(true)]);
				if (!signal.aborted) {
					surface.hidden = true;
					pull.focus();
				}
			} catch {
				if (!signal.aborted && !surface.hidden) showFrameNotice(surface, target);
			} finally {
				if (!signal.aborted) currentApp.setOpeningNative(false);
				finishTransition(current);
			}
		}
		function showInitialView() {
			const reveal = initial.searchParams.has(revealFlag);
			const original = !reveal && (initial.searchParams.has("better-eh-native") || history.state?.["better-eh-native"] === true || !history.state?.entryId && nativeMode());
			const page = original ? void 0 : readInitialPage(document, originalUrl);
			if (adapter && page) {
				const current = beginTransition();
				showEnhanced(adapter, page, originalUrl, reveal, current.signal).finally(() => finishTransition(current));
			} else {
				rememberMode(original, originalUrl);
				pull.show(false);
			}
		}
		async function restoreNative(target, signal) {
			if (target.href !== originalUrl.href && nativeFrame.current()?.url.href !== target.href) {
				const loaded = await nativeFrame.load(target, signal).catch(() => false);
				if (signal.aborted) return;
				if (!loaded) {
					location.replace(nativeLink(target.href));
					return;
				}
			}
			framed = target.href !== originalUrl.href;
			nativeFrame.setVisible(framed);
			lock.set(false, framed);
			document.title = framed && nativeFrame.current()?.doc.title || originalTitle;
			await pull.show(false);
			if (!signal.aborted) pull.focus();
		}
		showInitialView();
		window.addEventListener("popstate", () => {
			const native = history.state?.[nativePageFlag] === true;
			const current = beginTransition();
			const wasNative = framed || root?.inert;
			nativeMode(native);
			enhancedUrl = void 0;
			mounted?.setOpeningNative(false);
			mounted?.setActive(!native);
			if (root) {
				root.hidden = native;
				root.inert = native;
			}
			if (native) {
				history.scrollRestoration = originalScrollRestoration;
				restoreNative(cleanUrl(new URL(location.href)), current.signal).finally(() => finishTransition(current));
			} else {
				lock.set(Boolean(root));
				nativeFrame.setVisible(false);
				framed = false;
				history.scrollRestoration = "manual";
				pull.hide(false);
				if (wasNative) focusEnhanced();
				finishTransition(current);
			}
		}, { capture: true });
		window.addEventListener("pageshow", (event) => {
			if (event.persisted) nativeMode(history.state?.[nativePageFlag] === true);
		});
	}
	async function animateCurtain(surface, reveal, animate, signal) {
		if (!animate || prefersReducedMotion()) return;
		const closed = "inset(0 0 100% 0)";
		const open = "inset(0 0 0 0)";
		const motion = surface.animate({ clipPath: reveal ? [closed, open] : [open, closed] }, {
			duration: reveal ? 360 : 300,
			easing: "cubic-bezier(0.22, 1, 0.36, 1)",
			fill: "forwards"
		});
		const cancel = () => motion.cancel();
		signal.addEventListener("abort", cancel, { once: true });
		await motion.finished.catch(() => void 0);
		signal.removeEventListener("abort", cancel);
		motion.cancel();
	}
	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
	else install();
})(BetterEhVendor);

})();
