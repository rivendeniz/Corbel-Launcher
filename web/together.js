var CorbelSocial=(()=>{var gl=Object.defineProperty;var zy=Object.getOwnPropertyDescriptor;var Wy=Object.getOwnPropertyNames;var Qy=Object.prototype.hasOwnProperty;var $y=(r,e)=>{for(var t in e)gl(r,t,{get:e[t],enumerable:!0})},Yy=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Wy(e))!Qy.call(r,s)&&s!==t&&gl(r,s,{get:()=>e[s],enumerable:!(n=zy(e,s))||n.enumerable});return r};var Xy=r=>Yy(gl({},"__esModule",{value:!0}),r);var qA={};$y(qA,{start:()=>HA});/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gg=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eg=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Zy=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],c=r[t++],u=((s&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},_g={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,c=a?r[s+1]:0,u=s+2<r.length,l=u?r[s+2]:0,B=i>>2,f=(i&3)<<4|c>>4,m=(c&15)<<2|l>>6,I=l&63;u||(I=64,a||(m=64)),n.push(t[B],t[f],t[m],t[I])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(Eg(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):Zy(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],c=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let f=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||c==null||l==null||f==null)throw new El;let m=i<<2|c>>4;if(n.push(m),l!==64){let I=c<<4&240|l>>2;if(n.push(I),f!==64){let g=l<<6&192|f;n.push(g)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},El=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},ew=function(r){let e=Eg(r);return _g.encodeByteArray(e,!0)},Yi=function(r){return ew(r).replace(/\./g,"")},Ko=function(r){try{return _g.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tw=()=>yg().__FIREBASE_DEFAULTS__,nw=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},rw=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,sw=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,mg=new Set;function ml(r){mg.has(r)||(mg.add(r),console.warn(`[@firebase/util] ${r}`))}function iw(r){if(typeof r!="string")return!1;let e=sw.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function aw(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(ml("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!rw.test(t))ml(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];iw(s)||(ml(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var ow=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Ko(r[1]);return e?aw(JSON.parse(e)):void 0},Jo=()=>{try{return gg()||tw()||nw()||ow()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},wg=r=>Jo()?.emulatorHosts?.[r],Dg=r=>{let e=wg(r);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let n=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),n]:[e.substring(0,t),n]},yl=()=>Jo()?.config,Ig=r=>Jo()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ts=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tg(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,i=r.sub||r.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...r};return[Yi(JSON.stringify(t)),Yi(JSON.stringify(a)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ag(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(dt())}function cw(){let r=Jo()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function bg(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function vg(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function Sg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Rg(){let r=dt();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function Pg(){return!cw()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function wl(){try{return typeof indexedDB=="object"}catch{return!1}}function Ng(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uw="FirebaseError",At=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=uw,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,In.prototype.create)}},In=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?lw(i,n):"Error",c=`${this.serviceName}: ${a} (${s}).`;return new At(s,c,n)}};function lw(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),c=e[a];n+=r.substring(t,s)+(c!=null?String(c):`<${a}?>`),t=i+1}return n}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(Cg(i)&&Cg(a)){if(!Tn(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function Cg(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zo(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function As(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function bs(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Og(r,e){let t=new _l(r,e);return t.subscribe.bind(t)}var _l=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");hw(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=Cl),s.error===void 0&&(s.error=Cl),s.complete===void 0&&(s.complete=Cl);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function hw(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function Cl(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zA=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xe(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vs(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Dl(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gt=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Il=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new Ts;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(fw(e))try{this.getOrInitializeService({instanceIdentifier:Rr})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=Rr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Rr){return this.instances.has(e)}getOptions(e=Rr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);n===c&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:Bw(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Rr){return this.component?this.component.multipleInstances?e:Rr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Bw(r){return r===Rr?void 0:r}function fw(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wo=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Il(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xg;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(xg||(xg={}));var kg;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(kg||(kg={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dw=[],de;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(de||(de={}));var pw={debug:de.DEBUG,verbose:de.VERBOSE,info:de.INFO,warn:de.WARN,error:de.ERROR,silent:de.SILENT},gw=de.INFO,mw={[de.DEBUG]:"log",[de.VERBOSE]:"log",[de.INFO]:"info",[de.WARN]:"warn",[de.ERROR]:"error"},Cw=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=mw[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Yn=class{constructor(e){this.name=e,this._logLevel=gw,this._logHandler=Cw,this._userLogHandler=null,dw.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in de))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?pw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,de.DEBUG,...e),this._logHandler(this,de.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,de.VERBOSE,...e),this._logHandler(this,de.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,de.INFO,...e),this._logHandler(this,de.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,de.WARN,...e),this._logHandler(this,de.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,de.ERROR,...e),this._logHandler(this,de.ERROR,...e)}};var Ew=(r,e)=>e.some(t=>r instanceof t),Fg,Lg;function _w(){return Fg||(Fg=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function yw(){return Lg||(Lg=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Vg=new WeakMap,Al=new WeakMap,Mg=new WeakMap,Tl=new WeakMap,vl=new WeakMap;function ww(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(un(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Vg.set(t,r)}).catch(()=>{}),vl.set(e,r),e}function Dw(r){if(Al.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});Al.set(r,e)}var bl={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return Al.get(r);if(e==="objectStoreNames")return r.objectStoreNames||Mg.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return un(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function Gg(r){bl=r(bl)}function Iw(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(Qo(this),e,...t);return Mg.set(n,e.sort?e.sort():[e]),un(n)}:yw().includes(r)?function(...e){return r.apply(Qo(this),e),un(Vg.get(this))}:function(...e){return un(r.apply(Qo(this),e))}}function Tw(r){return typeof r=="function"?Iw(r):(r instanceof IDBTransaction&&Dw(r),Ew(r,_w())?new Proxy(r,bl):r)}function un(r){if(r instanceof IDBRequest)return ww(r);if(Tl.has(r))return Tl.get(r);let e=Tw(r);return e!==r&&(Tl.set(r,e),vl.set(e,r)),e}var Qo=r=>vl.get(r);function Hg(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),c=un(a);return n&&a.addEventListener("upgradeneeded",u=>{n(un(a.result),u.oldVersion,u.newVersion,un(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var Aw=["get","getKey","getAll","getAllKeys","count"],bw=["put","add","delete","clear"],Sl=new Map;function Ug(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(Sl.get(e))return Sl.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=bw.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||Aw.includes(t)))return;let i=async function(a,...c){let u=this.transaction(a,s?"readwrite":"readonly"),l=u.store;return n&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),s&&u.done]))[0]};return Sl.set(e,i),i}Gg(r=>({...r,get:(e,t,n)=>Ug(e,t)||r.get(e,t,n),has:(e,t)=>!!Ug(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pl=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(vw(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function vw(r){return r.getComponent()?.type==="VERSION"}var Nl="@firebase/app",qg="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ln=new Yn("@firebase/app"),Sw="@firebase/app-compat",Rw="@firebase/analytics-compat",Pw="@firebase/analytics",Nw="@firebase/app-check-compat",Ow="@firebase/app-check",xw="@firebase/auth",kw="@firebase/auth-compat",Fw="@firebase/crashlytics",Lw="@firebase/database",Vw="@firebase/data-connect",Mw="@firebase/database-compat",Gw="@firebase/functions",Uw="@firebase/functions-compat",Hw="@firebase/installations",qw="@firebase/installations-compat",jw="@firebase/messaging",Kw="@firebase/messaging-compat",Jw="@firebase/performance",zw="@firebase/performance-compat",Ww="@firebase/remote-config",Qw="@firebase/remote-config-compat",$w="@firebase/storage",Yw="@firebase/storage-compat",Xw="@firebase/firestore",Zw="@firebase/ai",eD="@firebase/firestore-compat",tD="firebase",nD="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ol="[DEFAULT]",rD={[Nl]:"fire-core",[Sw]:"fire-core-compat",[Pw]:"fire-analytics",[Rw]:"fire-analytics-compat",[Ow]:"fire-app-check",[Nw]:"fire-app-check-compat",[xw]:"fire-auth",[kw]:"fire-auth-compat",[Fw]:"fire-cls",[Lw]:"fire-rtdb",[Vw]:"fire-data-connect",[Mw]:"fire-rtdb-compat",[Gw]:"fire-fn",[Uw]:"fire-fn-compat",[Hw]:"fire-iid",[qw]:"fire-iid-compat",[jw]:"fire-fcm",[Kw]:"fire-fcm-compat",[Jw]:"fire-perf",[zw]:"fire-perf-compat",[Ww]:"fire-rc",[Qw]:"fire-rc-compat",[$w]:"fire-gcs",[Yw]:"fire-gcs-compat",[Xw]:"fire-fst",[eD]:"fire-fst-compat",[Zw]:"fire-vertex","fire-js":"fire-js",[tD]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yo=new Map,sD=new Map,xl=new Map;function jg(r,e){try{r.container.addComponent(e)}catch(t){ln.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Xn(r){let e=r.name;if(xl.has(e))return ln.debug(`There were multiple attempts to register component ${e}.`),!1;xl.set(e,r);for(let t of Yo.values())jg(t,r);for(let t of sD.values())jg(t,r);return!0}function Xo(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function xt(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iD={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},An=new In("app","Firebase",iD);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kl=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Gt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw An.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ss=nD;function Ml(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:Ol,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw An.create("bad-app-name",{appName:String(s)});if(t||(t=yl()),!t)throw An.create("no-options");let i=Yo.get(s);if(i)if(Tn(t,i.options)){if(Tn(n,i.config))return i;throw An.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw An.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new Wo(s);for(let u of xl.values())a.addComponent(u);let c=new kl(t,n,a);return Yo.set(s,c),c}function Gl(r=Ol){let e=Yo.get(r);if(!e&&r===Ol&&yl())return Ml();if(!e)throw An.create("no-app",{appName:r});return e}function Xt(r,e,t){let n=rD[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ln.warn(a.join(" "));return}Xn(new Gt(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aD="firebase-heartbeat-database",oD=1,Xi="firebase-heartbeat-store",Rl=null;function Wg(){return Rl||(Rl=Hg(aD,oD,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(Xi)}catch(t){console.warn(t)}}}}).catch(r=>{throw An.create("idb-open",{originalErrorMessage:r.message})})),Rl}async function cD(r){try{let t=(await Wg()).transaction(Xi),n=await t.objectStore(Xi).get(Qg(r));return await t.done,n}catch(e){if(e instanceof At)ln.warn(e.message);else{let t=An.create("idb-get",{originalErrorMessage:e?.message});ln.warn(t.message)}}}async function Kg(r,e){try{let n=(await Wg()).transaction(Xi,"readwrite");await n.objectStore(Xi).put(e,Qg(r)),await n.done}catch(t){if(t instanceof At)ln.warn(t.message);else{let n=An.create("idb-set",{originalErrorMessage:t?.message});ln.warn(n.message)}}}function Qg(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uD=1024,lD=30,Fl=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Ll(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=Jg();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>lD){let s=BD(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){ln.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Jg(),{heartbeatsToSend:t,unsentEntries:n}=hD(this._heartbeatsCache.heartbeats),s=Yi(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return ln.warn(e),""}}};function Jg(){return new Date().toISOString().substring(0,10)}function hD(r,e=uD){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),zg(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),zg(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var Ll=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return wl()?Ng().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await cD(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return Kg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return Kg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function zg(r){return Yi(JSON.stringify({version:2,heartbeats:r})).length}function BD(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fD(r){Xn(new Gt("platform-logger",e=>new Pl(e),"PRIVATE")),Xn(new Gt("heartbeat",e=>new Fl(e),"PRIVATE")),Xt(Nl,qg,r),Xt(Nl,qg,"esm2020"),Xt("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vl="firebase-js-sdk-policy",dD=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],$o,$g=!1;function Yg(r){if(!dD.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function pD(){if($o===void 0){$o=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{$o=r.createPolicy(Vl,{createScriptURL:Yg})}catch{$g=!0}}return $o}function Xg(r,e){Yg(e);let t=pD();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw $g&&ln.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Vl}" Trusted Types policy. To fix this, add "${Vl}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */fD("");var Zg=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},em={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var bn,Ul;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(w,_){function D(){}D.prototype=_.prototype,w.F=_.prototype,w.prototype=new D,w.prototype.constructor=w,w.D=function(b,T,R){for(var y=Array(arguments.length-2),we=2;we<arguments.length;we++)y[we-2]=arguments[we];return _.prototype[T].apply(b,y)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(w,_,D){D||(D=0);let b=Array(16);if(typeof _=="string")for(var T=0;T<16;++T)b[T]=_.charCodeAt(D++)|_.charCodeAt(D++)<<8|_.charCodeAt(D++)<<16|_.charCodeAt(D++)<<24;else for(T=0;T<16;++T)b[T]=_[D++]|_[D++]<<8|_[D++]<<16|_[D++]<<24;_=w.g[0],D=w.g[1],T=w.g[2];let R=w.g[3],y;y=_+(R^D&(T^R))+b[0]+3614090360&4294967295,_=D+(y<<7&4294967295|y>>>25),y=R+(T^_&(D^T))+b[1]+3905402710&4294967295,R=_+(y<<12&4294967295|y>>>20),y=T+(D^R&(_^D))+b[2]+606105819&4294967295,T=R+(y<<17&4294967295|y>>>15),y=D+(_^T&(R^_))+b[3]+3250441966&4294967295,D=T+(y<<22&4294967295|y>>>10),y=_+(R^D&(T^R))+b[4]+4118548399&4294967295,_=D+(y<<7&4294967295|y>>>25),y=R+(T^_&(D^T))+b[5]+1200080426&4294967295,R=_+(y<<12&4294967295|y>>>20),y=T+(D^R&(_^D))+b[6]+2821735955&4294967295,T=R+(y<<17&4294967295|y>>>15),y=D+(_^T&(R^_))+b[7]+4249261313&4294967295,D=T+(y<<22&4294967295|y>>>10),y=_+(R^D&(T^R))+b[8]+1770035416&4294967295,_=D+(y<<7&4294967295|y>>>25),y=R+(T^_&(D^T))+b[9]+2336552879&4294967295,R=_+(y<<12&4294967295|y>>>20),y=T+(D^R&(_^D))+b[10]+4294925233&4294967295,T=R+(y<<17&4294967295|y>>>15),y=D+(_^T&(R^_))+b[11]+2304563134&4294967295,D=T+(y<<22&4294967295|y>>>10),y=_+(R^D&(T^R))+b[12]+1804603682&4294967295,_=D+(y<<7&4294967295|y>>>25),y=R+(T^_&(D^T))+b[13]+4254626195&4294967295,R=_+(y<<12&4294967295|y>>>20),y=T+(D^R&(_^D))+b[14]+2792965006&4294967295,T=R+(y<<17&4294967295|y>>>15),y=D+(_^T&(R^_))+b[15]+1236535329&4294967295,D=T+(y<<22&4294967295|y>>>10),y=_+(T^R&(D^T))+b[1]+4129170786&4294967295,_=D+(y<<5&4294967295|y>>>27),y=R+(D^T&(_^D))+b[6]+3225465664&4294967295,R=_+(y<<9&4294967295|y>>>23),y=T+(_^D&(R^_))+b[11]+643717713&4294967295,T=R+(y<<14&4294967295|y>>>18),y=D+(R^_&(T^R))+b[0]+3921069994&4294967295,D=T+(y<<20&4294967295|y>>>12),y=_+(T^R&(D^T))+b[5]+3593408605&4294967295,_=D+(y<<5&4294967295|y>>>27),y=R+(D^T&(_^D))+b[10]+38016083&4294967295,R=_+(y<<9&4294967295|y>>>23),y=T+(_^D&(R^_))+b[15]+3634488961&4294967295,T=R+(y<<14&4294967295|y>>>18),y=D+(R^_&(T^R))+b[4]+3889429448&4294967295,D=T+(y<<20&4294967295|y>>>12),y=_+(T^R&(D^T))+b[9]+568446438&4294967295,_=D+(y<<5&4294967295|y>>>27),y=R+(D^T&(_^D))+b[14]+3275163606&4294967295,R=_+(y<<9&4294967295|y>>>23),y=T+(_^D&(R^_))+b[3]+4107603335&4294967295,T=R+(y<<14&4294967295|y>>>18),y=D+(R^_&(T^R))+b[8]+1163531501&4294967295,D=T+(y<<20&4294967295|y>>>12),y=_+(T^R&(D^T))+b[13]+2850285829&4294967295,_=D+(y<<5&4294967295|y>>>27),y=R+(D^T&(_^D))+b[2]+4243563512&4294967295,R=_+(y<<9&4294967295|y>>>23),y=T+(_^D&(R^_))+b[7]+1735328473&4294967295,T=R+(y<<14&4294967295|y>>>18),y=D+(R^_&(T^R))+b[12]+2368359562&4294967295,D=T+(y<<20&4294967295|y>>>12),y=_+(D^T^R)+b[5]+4294588738&4294967295,_=D+(y<<4&4294967295|y>>>28),y=R+(_^D^T)+b[8]+2272392833&4294967295,R=_+(y<<11&4294967295|y>>>21),y=T+(R^_^D)+b[11]+1839030562&4294967295,T=R+(y<<16&4294967295|y>>>16),y=D+(T^R^_)+b[14]+4259657740&4294967295,D=T+(y<<23&4294967295|y>>>9),y=_+(D^T^R)+b[1]+2763975236&4294967295,_=D+(y<<4&4294967295|y>>>28),y=R+(_^D^T)+b[4]+1272893353&4294967295,R=_+(y<<11&4294967295|y>>>21),y=T+(R^_^D)+b[7]+4139469664&4294967295,T=R+(y<<16&4294967295|y>>>16),y=D+(T^R^_)+b[10]+3200236656&4294967295,D=T+(y<<23&4294967295|y>>>9),y=_+(D^T^R)+b[13]+681279174&4294967295,_=D+(y<<4&4294967295|y>>>28),y=R+(_^D^T)+b[0]+3936430074&4294967295,R=_+(y<<11&4294967295|y>>>21),y=T+(R^_^D)+b[3]+3572445317&4294967295,T=R+(y<<16&4294967295|y>>>16),y=D+(T^R^_)+b[6]+76029189&4294967295,D=T+(y<<23&4294967295|y>>>9),y=_+(D^T^R)+b[9]+3654602809&4294967295,_=D+(y<<4&4294967295|y>>>28),y=R+(_^D^T)+b[12]+3873151461&4294967295,R=_+(y<<11&4294967295|y>>>21),y=T+(R^_^D)+b[15]+530742520&4294967295,T=R+(y<<16&4294967295|y>>>16),y=D+(T^R^_)+b[2]+3299628645&4294967295,D=T+(y<<23&4294967295|y>>>9),y=_+(T^(D|~R))+b[0]+4096336452&4294967295,_=D+(y<<6&4294967295|y>>>26),y=R+(D^(_|~T))+b[7]+1126891415&4294967295,R=_+(y<<10&4294967295|y>>>22),y=T+(_^(R|~D))+b[14]+2878612391&4294967295,T=R+(y<<15&4294967295|y>>>17),y=D+(R^(T|~_))+b[5]+4237533241&4294967295,D=T+(y<<21&4294967295|y>>>11),y=_+(T^(D|~R))+b[12]+1700485571&4294967295,_=D+(y<<6&4294967295|y>>>26),y=R+(D^(_|~T))+b[3]+2399980690&4294967295,R=_+(y<<10&4294967295|y>>>22),y=T+(_^(R|~D))+b[10]+4293915773&4294967295,T=R+(y<<15&4294967295|y>>>17),y=D+(R^(T|~_))+b[1]+2240044497&4294967295,D=T+(y<<21&4294967295|y>>>11),y=_+(T^(D|~R))+b[8]+1873313359&4294967295,_=D+(y<<6&4294967295|y>>>26),y=R+(D^(_|~T))+b[15]+4264355552&4294967295,R=_+(y<<10&4294967295|y>>>22),y=T+(_^(R|~D))+b[6]+2734768916&4294967295,T=R+(y<<15&4294967295|y>>>17),y=D+(R^(T|~_))+b[13]+1309151649&4294967295,D=T+(y<<21&4294967295|y>>>11),y=_+(T^(D|~R))+b[4]+4149444226&4294967295,_=D+(y<<6&4294967295|y>>>26),y=R+(D^(_|~T))+b[11]+3174756917&4294967295,R=_+(y<<10&4294967295|y>>>22),y=T+(_^(R|~D))+b[2]+718787259&4294967295,T=R+(y<<15&4294967295|y>>>17),y=D+(R^(T|~_))+b[9]+3951481745&4294967295,w.g[0]=w.g[0]+_&4294967295,w.g[1]=w.g[1]+(T+(y<<21&4294967295|y>>>11))&4294967295,w.g[2]=w.g[2]+T&4294967295,w.g[3]=w.g[3]+R&4294967295}n.prototype.v=function(w,_){_===void 0&&(_=w.length);let D=_-this.blockSize,b=this.C,T=this.h,R=0;for(;R<_;){if(T==0)for(;R<=D;)s(this,w,R),R+=this.blockSize;if(typeof w=="string"){for(;R<_;)if(b[T++]=w.charCodeAt(R++),T==this.blockSize){s(this,b),T=0;break}}else for(;R<_;)if(b[T++]=w[R++],T==this.blockSize){s(this,b),T=0;break}}this.h=T,this.o+=_},n.prototype.A=function(){var w=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);w[0]=128;for(var _=1;_<w.length-8;++_)w[_]=0;_=this.o*8;for(var D=w.length-8;D<w.length;++D)w[D]=_&255,_/=256;for(this.v(w),w=Array(16),_=0,D=0;D<4;++D)for(let b=0;b<32;b+=8)w[_++]=this.g[D]>>>b&255;return w};function i(w,_){var D=c;return Object.prototype.hasOwnProperty.call(D,w)?D[w]:D[w]=_(w)}function a(w,_){this.h=_;let D=[],b=!0;for(let T=w.length-1;T>=0;T--){let R=w[T]|0;b&&R==_||(D[T]=R,b=!1)}this.g=D}var c={};function u(w){return-128<=w&&w<128?i(w,function(_){return new a([_|0],_<0?-1:0)}):new a([w|0],w<0?-1:0)}function l(w){if(isNaN(w)||!isFinite(w))return f;if(w<0)return x(l(-w));let _=[],D=1;for(let b=0;w>=D;b++)_[b]=w/D|0,D*=4294967296;return new a(_,0)}function B(w,_){if(w.length==0)throw Error("number format error: empty string");if(_=_||10,_<2||36<_)throw Error("radix out of range: "+_);if(w.charAt(0)=="-")return x(B(w.substring(1),_));if(w.indexOf("-")>=0)throw Error('number format error: interior "-" character');let D=l(Math.pow(_,8)),b=f;for(let R=0;R<w.length;R+=8){var T=Math.min(8,w.length-R);let y=parseInt(w.substring(R,R+T),_);T<8?(T=l(Math.pow(_,T)),b=b.j(T).add(l(y))):(b=b.j(D),b=b.add(l(y)))}return b}var f=u(0),m=u(1),I=u(16777216);r=a.prototype,r.m=function(){if(O(this))return-x(this).m();let w=0,_=1;for(let D=0;D<this.g.length;D++){let b=this.i(D);w+=(b>=0?b:4294967296+b)*_,_*=4294967296}return w},r.toString=function(w){if(w=w||10,w<2||36<w)throw Error("radix out of range: "+w);if(g(this))return"0";if(O(this))return"-"+x(this).toString(w);let _=l(Math.pow(w,6));var D=this;let b="";for(;;){let T=ae(D,_).g;D=U(D,T.j(_));let R=((D.g.length>0?D.g[0]:D.h)>>>0).toString(w);if(D=T,g(D))return R+b;for(;R.length<6;)R="0"+R;b=R+b}},r.i=function(w){return w<0?0:w<this.g.length?this.g[w]:this.h};function g(w){if(w.h!=0)return!1;for(let _=0;_<w.g.length;_++)if(w.g[_]!=0)return!1;return!0}function O(w){return w.h==-1}r.l=function(w){return w=U(this,w),O(w)?-1:g(w)?0:1};function x(w){let _=w.g.length,D=[];for(let b=0;b<_;b++)D[b]=~w.g[b];return new a(D,~w.h).add(m)}r.abs=function(){return O(this)?x(this):this},r.add=function(w){let _=Math.max(this.g.length,w.g.length),D=[],b=0;for(let T=0;T<=_;T++){let R=b+(this.i(T)&65535)+(w.i(T)&65535),y=(R>>>16)+(this.i(T)>>>16)+(w.i(T)>>>16);b=y>>>16,R&=65535,y&=65535,D[T]=y<<16|R}return new a(D,D[D.length-1]&-2147483648?-1:0)};function U(w,_){return w.add(x(_))}r.j=function(w){if(g(this)||g(w))return f;if(O(this))return O(w)?x(this).j(x(w)):x(x(this).j(w));if(O(w))return x(this.j(x(w)));if(this.l(I)<0&&w.l(I)<0)return l(this.m()*w.m());let _=this.g.length+w.g.length,D=[];for(var b=0;b<2*_;b++)D[b]=0;for(b=0;b<this.g.length;b++)for(let T=0;T<w.g.length;T++){let R=this.i(b)>>>16,y=this.i(b)&65535,we=w.i(T)>>>16,Bt=w.i(T)&65535;D[2*b+2*T]+=y*Bt,J(D,2*b+2*T),D[2*b+2*T+1]+=R*Bt,J(D,2*b+2*T+1),D[2*b+2*T+1]+=y*we,J(D,2*b+2*T+1),D[2*b+2*T+2]+=R*we,J(D,2*b+2*T+2)}for(w=0;w<_;w++)D[w]=D[2*w+1]<<16|D[2*w];for(w=_;w<2*_;w++)D[w]=0;return new a(D,0)};function J(w,_){for(;(w[_]&65535)!=w[_];)w[_+1]+=w[_]>>>16,w[_]&=65535,_++}function X(w,_){this.g=w,this.h=_}function ae(w,_){if(g(_))throw Error("division by zero");if(g(w))return new X(f,f);if(O(w))return _=ae(x(w),_),new X(x(_.g),x(_.h));if(O(_))return _=ae(w,x(_)),new X(x(_.g),_.h);if(w.g.length>30){if(O(w)||O(_))throw Error("slowDivide_ only works with positive integers.");for(var D=m,b=_;b.l(w)<=0;)D=Te(D),b=Te(b);var T=Y(D,1),R=Y(b,1);for(b=Y(b,2),D=Y(D,2);!g(b);){var y=R.add(b);y.l(w)<=0&&(T=T.add(D),R=y),b=Y(b,1),D=Y(D,1)}return _=U(w,T.j(_)),new X(T,_)}for(T=f;w.l(_)>=0;){for(D=Math.max(1,Math.floor(w.m()/_.m())),b=Math.ceil(Math.log(D)/Math.LN2),b=b<=48?1:Math.pow(2,b-48),R=l(D),y=R.j(_);O(y)||y.l(w)>0;)D-=b,R=l(D),y=R.j(_);g(R)&&(R=m),T=T.add(R),w=U(w,y)}return new X(T,w)}r.B=function(w){return ae(this,w).h},r.and=function(w){let _=Math.max(this.g.length,w.g.length),D=[];for(let b=0;b<_;b++)D[b]=this.i(b)&w.i(b);return new a(D,this.h&w.h)},r.or=function(w){let _=Math.max(this.g.length,w.g.length),D=[];for(let b=0;b<_;b++)D[b]=this.i(b)|w.i(b);return new a(D,this.h|w.h)},r.xor=function(w){let _=Math.max(this.g.length,w.g.length),D=[];for(let b=0;b<_;b++)D[b]=this.i(b)^w.i(b);return new a(D,this.h^w.h)};function Te(w){let _=w.g.length+1,D=[];for(let b=0;b<_;b++)D[b]=w.i(b)<<1|w.i(b-1)>>>31;return new a(D,w.h)}function Y(w,_){let D=_>>5;_%=32;let b=w.g.length-D,T=[];for(let R=0;R<b;R++)T[R]=_>0?w.i(R+D)>>>_|w.i(R+D+1)<<32-_:w.i(R+D);return new a(T,w.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,Ul=em.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=B,bn=em.Integer=a}).apply(typeof Zg<"u"?Zg:typeof self<"u"?self:typeof window<"u"?window:{});function Xe(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var Zo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},vn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Hl,gD,Rs,ql,Zi,ec,jl,Kl,Jl;(function(){var r,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Zo=="object"&&Zo];for(var h=0;h<o.length;++h){var d=o[h];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var n=t(this);function s(o,h){if(h)e:{var d=n;o=o.split(".");for(var p=0;p<o.length-1;p++){var P=o[p];if(!(P in d))break e;d=d[P]}o=o[o.length-1],p=d[o],h=h(p),h!=p&&h!=null&&e(d,o,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(o){return o||function(h){var d=[],p;for(p in h)Object.prototype.hasOwnProperty.call(h,p)&&d.push([p,h[p]]);return d}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function c(o){var h=typeof o;return h=="object"&&o!=null||h=="function"}function u(o,h,d){return o.call.apply(o.bind,arguments)}function l(o,h,d){return l=u,l.apply(null,arguments)}function B(o,h){var d=Array.prototype.slice.call(arguments,1);return function(){var p=d.slice();return p.push.apply(p,arguments),o.apply(this,p)}}function f(o,h){function d(){}d.prototype=h.prototype,o.Z=h.prototype,o.prototype=new d,o.prototype.constructor=o,o.Ob=function(p,P,k){for(var W=Array(arguments.length-2),Be=2;Be<arguments.length;Be++)W[Be-2]=arguments[Be];return h.prototype[P].apply(p,W)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function I(o){let h=o.length;if(h>0){let d=Array(h);for(let p=0;p<h;p++)d[p]=o[p];return d}return[]}function g(o,h){for(let p=1;p<arguments.length;p++){let P=arguments[p];var d=typeof P;if(d=d!="object"?d:P?Array.isArray(P)?"array":d:"null",d=="array"||d=="object"&&typeof P.length=="number"){d=o.length||0;let k=P.length||0;o.length=d+k;for(let W=0;W<k;W++)o[d+W]=P[W]}else o.push(P)}}class O{constructor(h,d){this.i=h,this.j=d,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function x(o){a.setTimeout(()=>{throw o},0)}function U(){var o=w;let h=null;return o.g&&(h=o.g,o.g=o.g.next,o.g||(o.h=null),h.next=null),h}class J{constructor(){this.h=this.g=null}add(h,d){let p=X.get();p.set(h,d),this.h?this.h.next=p:this.g=p,this.h=p}}var X=new O(()=>new ae,o=>o.reset());class ae{constructor(){this.next=this.g=this.h=null}set(h,d){this.h=h,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let Te,Y=!1,w=new J,_=()=>{let o=Promise.resolve(void 0);Te=()=>{o.then(D)}};function D(){for(var o;o=U();){try{o.h.call(o.g)}catch(d){x(d)}var h=X;h.j(o),h.h<100&&(h.h++,o.next=h.g,h.g=o)}Y=!1}function b(){this.u=this.u,this.C=this.C}b.prototype.u=!1,b.prototype.dispose=function(){this.u||(this.u=!0,this.N())},b.prototype[Symbol.dispose]=function(){this.dispose()},b.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function T(o,h){this.type=o,this.g=this.target=h,this.defaultPrevented=!1}T.prototype.h=function(){this.defaultPrevented=!0};var R=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,h=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let d=()=>{};a.addEventListener("test",d,h),a.removeEventListener("test",d,h)}catch{}return o})();function y(o){return/^[\s\xa0]*$/.test(o)}function we(o,h){T.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,h)}f(we,T),we.prototype.init=function(o,h){let d=this.type=o.type,p=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=h,h=o.relatedTarget,h||(d=="mouseover"?h=o.fromElement:d=="mouseout"&&(h=o.toElement)),this.relatedTarget=h,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&we.Z.h.call(this)},we.prototype.h=function(){we.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Bt="closure_listenable_"+(Math.random()*1e6|0),Cs=0;function Dn(o,h,d,p,P){this.listener=o,this.proxy=null,this.src=h,this.type=d,this.capture=!!p,this.ha=P,this.key=++Cs,this.da=this.fa=!1}function ot(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function sn(o,h,d){for(let p in o)h.call(d,o[p],p,o)}function Es(o,h){for(let d in o)h.call(void 0,o[d],d,o)}function me(o){let h={};for(let d in o)h[d]=o[d];return h}let Ne="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function ct(o,h){let d,p;for(let P=1;P<arguments.length;P++){p=arguments[P];for(d in p)o[d]=p[d];for(let k=0;k<Ne.length;k++)d=Ne[k],Object.prototype.hasOwnProperty.call(p,d)&&(o[d]=p[d])}}function qe(o){this.src=o,this.g={},this.h=0}qe.prototype.add=function(o,h,d,p,P){let k=o.toString();o=this.g[k],o||(o=this.g[k]=[],this.h++);let W=$t(o,h,p,P);return W>-1?(h=o[W],d||(h.fa=!1)):(h=new Dn(h,this.src,k,!!p,P),h.fa=d,o.push(h)),h};function ft(o,h){let d=h.type;if(d in o.g){var p=o.g[d],P=Array.prototype.indexOf.call(p,h,void 0),k;(k=P>=0)&&Array.prototype.splice.call(p,P,1),k&&(ot(h),o.g[d].length==0&&(delete o.g[d],o.h--))}}function $t(o,h,d,p){for(let P=0;P<o.length;++P){let k=o[P];if(!k.da&&k.listener==h&&k.capture==!!d&&k.ha==p)return P}return-1}var Yt="closure_lm_"+(Math.random()*1e6|0),an={};function Ri(o,h,d,p,P){if(Array.isArray(h)){for(let k=0;k<h.length;k++)Ri(o,h[k],d,p,P);return null}return d=ys(d),o&&o[Bt]?o.J(h,d,c(p)?!!p.capture:!1,P):Ro(o,h,d,!1,p,P)}function Ro(o,h,d,p,P,k){if(!h)throw Error("Invalid event type");let W=c(P)?!!P.capture:!!P,Be=Oi(o);if(Be||(o[Yt]=Be=new qe(o)),d=Be.add(h,d,p,W,k),d.proxy)return d;if(p=Pi(),d.proxy=p,p.src=o,p.listener=d,o.addEventListener)R||(P=W),P===void 0&&(P=!1),o.addEventListener(h.toString(),p,P);else if(o.attachEvent)o.attachEvent(Po(h.toString()),p);else if(o.addListener&&o.removeListener)o.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Pi(){function o(d){return h.call(o.src,o.listener,d)}let h=No;return o}function Ni(o,h,d,p,P){if(Array.isArray(h))for(var k=0;k<h.length;k++)Ni(o,h[k],d,p,P);else p=c(p)?!!p.capture:!!p,d=ys(d),o&&o[Bt]?(o=o.i,k=String(h).toString(),k in o.g&&(h=o.g[k],d=$t(h,d,p,P),d>-1&&(ot(h[d]),Array.prototype.splice.call(h,d,1),h.length==0&&(delete o.g[k],o.h--)))):o&&(o=Oi(o))&&(h=o.g[h.toString()],o=-1,h&&(o=$t(h,d,p,P)),(d=o>-1?h[o]:null)&&_s(d))}function _s(o){if(typeof o!="number"&&o&&!o.da){var h=o.src;if(h&&h[Bt])ft(h.i,o);else{var d=o.type,p=o.proxy;h.removeEventListener?h.removeEventListener(d,p,o.capture):h.detachEvent?h.detachEvent(Po(d),p):h.addListener&&h.removeListener&&h.removeListener(p),(d=Oi(h))?(ft(d,o),d.h==0&&(d.src=null,h[Yt]=null)):ot(o)}}}function Po(o){return o in an?an[o]:an[o]="on"+o}function No(o,h){if(o.da)o=!0;else{h=new we(h,this);let d=o.listener,p=o.ha||o.src;o.fa&&_s(o),o=d.call(p,h)}return o}function Oi(o){return o=o[Yt],o instanceof qe?o:null}var xi="__closure_events_fn_"+(Math.random()*1e9>>>0);function ys(o){return typeof o=="function"?o:(o[xi]||(o[xi]=function(h){return o.handleEvent(h)}),o[xi])}function S(){b.call(this),this.i=new qe(this),this.M=this,this.G=null}f(S,b),S.prototype[Bt]=!0,S.prototype.removeEventListener=function(o,h,d,p){Ni(this,o,h,d,p)};function z(o,h){var d,p=o.G;if(p)for(d=[];p;p=p.G)d.push(p);if(o=o.M,p=h.type||h,typeof h=="string")h=new T(h,o);else if(h instanceof T)h.target=h.target||o;else{var P=h;h=new T(p,o),ct(h,P)}P=!0;let k,W;if(d)for(W=d.length-1;W>=0;W--)k=h.g=d[W],P=j(k,p,!0,h)&&P;if(k=h.g=o,P=j(k,p,!0,h)&&P,P=j(k,p,!1,h)&&P,d)for(W=0;W<d.length;W++)k=h.g=d[W],P=j(k,p,!1,h)&&P}S.prototype.N=function(){if(S.Z.N.call(this),this.i){var o=this.i;for(let h in o.g){let d=o.g[h];for(let p=0;p<d.length;p++)ot(d[p]);delete o.g[h],o.h--}}this.G=null},S.prototype.J=function(o,h,d,p){return this.i.add(String(o),h,!1,d,p)},S.prototype.K=function(o,h,d,p){return this.i.add(String(o),h,!0,d,p)};function j(o,h,d,p){if(h=o.i.g[String(h)],!h)return!0;h=h.concat();let P=!0;for(let k=0;k<h.length;++k){let W=h[k];if(W&&!W.da&&W.capture==d){let Be=W.listener,We=W.ha||W.src;W.fa&&ft(o.i,W),P=Be.call(We,p)!==!1&&P}}return P&&!p.defaultPrevented}function te(o,h){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=l(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:a.setTimeout(o,h||0)}function De(o){o.g=te(()=>{o.g=null,o.i&&(o.i=!1,De(o))},o.l);let h=o.h;o.h=null,o.m.apply(null,h)}class Oe extends b{constructor(h,d){super(),this.m=h,this.l=d,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:De(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function le(o){b.call(this),this.h=o,this.g={}}f(le,b);var Ve=[];function yt(o){sn(o.g,function(h,d){this.g.hasOwnProperty(d)&&_s(h)},o),o.g={}}le.prototype.N=function(){le.Z.N.call(this),yt(this)},le.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Nt=a.JSON.stringify,ki=a.JSON.parse,Iy=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function Tp(){}function Ap(){}var Fi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function tl(){T.call(this,"d")}f(tl,T);function nl(){T.call(this,"c")}f(nl,T);var Tr={},bp=null;function Oo(){return bp=bp||new S}Tr.Ia="serverreachability";function vp(o){T.call(this,Tr.Ia,o)}f(vp,T);function Li(o){let h=Oo();z(h,new vp(h))}Tr.STAT_EVENT="statevent";function Sp(o,h){T.call(this,Tr.STAT_EVENT,o),this.stat=h}f(Sp,T);function wt(o){let h=Oo();z(h,new Sp(h,o))}Tr.Ja="timingevent";function Rp(o,h){T.call(this,Tr.Ja,o),this.size=h}f(Rp,T);function Vi(o,h){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},h)}function Mi(){this.g=!0}Mi.prototype.ua=function(){this.g=!1};function Ty(o,h,d,p,P,k){o.info(function(){if(o.g)if(k){var W="",Be=k.split("&");for(let ve=0;ve<Be.length;ve++){var We=Be[ve].split("=");if(We.length>1){let Ye=We[0];We=We[1];let cn=Ye.split("_");W=cn.length>=2&&cn[1]=="type"?W+(Ye+"="+We+"&"):W+(Ye+"=redacted&")}}}else W=null;else W=k;return"XMLHTTP REQ ("+p+") [attempt "+P+"]: "+h+`
`+d+`
`+W})}function Ay(o,h,d,p,P,k,W){o.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+P+"]: "+h+`
`+d+`
`+k+" "+W})}function ws(o,h,d,p){o.info(function(){return"XMLHTTP TEXT ("+h+"): "+vy(o,d)+(p?" "+p:"")})}function by(o,h){o.info(function(){return"TIMEOUT: "+h})}Mi.prototype.info=function(){};function vy(o,h){if(!o.g)return h;if(!h)return null;try{let k=JSON.parse(h);if(k){for(o=0;o<k.length;o++)if(Array.isArray(k[o])){var d=k[o];if(!(d.length<2)){var p=d[1];if(Array.isArray(p)&&!(p.length<1)){var P=p[0];if(P!="noop"&&P!="stop"&&P!="close")for(let W=1;W<p.length;W++)p[W]=""}}}}return Nt(k)}catch{return h}}var xo={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Pp={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Np;function rl(){}f(rl,Tp),rl.prototype.g=function(){return new XMLHttpRequest},Np=new rl;function Gi(o){return encodeURIComponent(String(o))}function Sy(o){var h=1;o=o.split(":");let d=[];for(;h>0&&o.length;)d.push(o.shift()),h--;return o.length&&d.push(o.join(":")),d}function Kn(o,h,d,p){this.j=o,this.i=h,this.l=d,this.S=p||1,this.V=new le(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Op}function Op(){this.i=null,this.g="",this.h=!1}var xp={},sl={};function il(o,h,d){o.M=1,o.A=Fo(on(h)),o.u=d,o.R=!0,kp(o,null)}function kp(o,h){o.F=Date.now(),ko(o),o.B=on(o.A);var d=o.B,p=o.S;Array.isArray(p)||(p=[String(p)]),Wp(d.i,"t",p),o.C=0,d=o.j.L,o.h=new Op,o.g=Bg(o.j,d?h:null,!o.u),o.P>0&&(o.O=new Oe(l(o.Y,o,o.g),o.P)),h=o.V,d=o.g,p=o.ba;var P="readystatechange";Array.isArray(P)||(P&&(Ve[0]=P.toString()),P=Ve);for(let k=0;k<P.length;k++){let W=Ri(d,P[k],p||h.handleEvent,!1,h.h||h);if(!W)break;h.g[W.key]=W}h=o.J?me(o.J):{},o.u?(o.v||(o.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,h)):(o.v="GET",o.g.ea(o.B,o.v,null,h)),Li(),Ty(o.i,o.v,o.B,o.l,o.S,o.u)}Kn.prototype.ba=function(o){o=o.target;let h=this.O;h&&Wn(o)==3?h.j():this.Y(o)},Kn.prototype.Y=function(o){try{if(o==this.g)e:{let Be=Wn(this.g),We=this.g.ya(),ve=this.g.ca();if(!(Be<3)&&(Be!=3||this.g&&(this.h.h||this.g.la()||tg(this.g)))){this.K||Be!=4||We==7||(We==8||ve<=0?Li(3):Li(2)),al(this);var h=this.g.ca();this.X=h;var d=Ry(this);if(this.o=h==200,Ay(this.i,this.v,this.B,this.l,this.S,Be,h),this.o){if(this.U&&!this.L){t:{if(this.g){var p,P=this.g;if((p=P.g?P.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!y(p)){var k=p;break t}}k=null}if(o=k)ws(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,ol(this,o);else{this.o=!1,this.m=3,wt(12),Ar(this),Ui(this);break e}}if(this.R){o=!0;let Ye;for(;!this.K&&this.C<d.length;)if(Ye=Py(this,d),Ye==sl){Be==4&&(this.m=4,wt(14),o=!1),ws(this.i,this.l,null,"[Incomplete Response]");break}else if(Ye==xp){this.m=4,wt(15),ws(this.i,this.l,d,"[Invalid Chunk]"),o=!1;break}else ws(this.i,this.l,Ye,null),ol(this,Ye);if(Fp(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Be!=4||d.length!=0||this.h.h||(this.m=1,wt(16),o=!1),this.o=this.o&&o,!o)ws(this.i,this.l,d,"[Invalid Chunked Response]"),Ar(this),Ui(this);else if(d.length>0&&!this.W){this.W=!0;var W=this.j;W.g==this&&W.aa&&!W.P&&(W.j.info("Great, no buffering proxy detected. Bytes received: "+d.length),dl(W),W.P=!0,wt(11))}}else ws(this.i,this.l,d,null),ol(this,d);Be==4&&Ar(this),this.o&&!this.K&&(Be==4?cg(this.j,this):(this.o=!1,ko(this)))}else Ky(this.g),h==400&&d.indexOf("Unknown SID")>0?(this.m=3,wt(12)):(this.m=0,wt(13)),Ar(this),Ui(this)}}}catch{}};function Ry(o){if(!Fp(o))return o.g.la();let h=tg(o.g);if(h==="")return"";let d="",p=h.length,P=Wn(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Ar(o),Ui(o),"";o.h.i=new a.TextDecoder}for(let k=0;k<p;k++)o.h.h=!0,d+=o.h.i.decode(h[k],{stream:!(P&&k==p-1)});return h.length=0,o.h.g+=d,o.C=0,o.h.g}function Fp(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function Py(o,h){var d=o.C,p=h.indexOf(`
`,d);return p==-1?sl:(d=Number(h.substring(d,p)),isNaN(d)?xp:(p+=1,p+d>h.length?sl:(h=h.slice(p,p+d),o.C=p+d,h)))}Kn.prototype.cancel=function(){this.K=!0,Ar(this)};function ko(o){o.T=Date.now()+o.H,Lp(o,o.H)}function Lp(o,h){if(o.D!=null)throw Error("WatchDog timer not null");o.D=Vi(l(o.aa,o),h)}function al(o){o.D&&(a.clearTimeout(o.D),o.D=null)}Kn.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(by(this.i,this.B),this.M!=2&&(Li(),wt(17)),Ar(this),this.m=2,Ui(this)):Lp(this,this.T-o)};function Ui(o){o.j.I==0||o.K||cg(o.j,o)}function Ar(o){al(o);var h=o.O;h&&typeof h.dispose=="function"&&h.dispose(),o.O=null,yt(o.V),o.g&&(h=o.g,o.g=null,h.abort(),h.dispose())}function ol(o,h){try{var d=o.j;if(d.I!=0&&(d.g==o||cl(d.h,o))){if(!o.L&&cl(d.h,o)&&d.I==3){try{var p=d.Ba.g.parse(h)}catch{p=null}if(Array.isArray(p)&&p.length==3){var P=p;if(P[0]==0){e:if(!d.v){if(d.g)if(d.g.F+3e3<o.F)Ho(d),Go(d);else break e;fl(d),wt(18)}}else d.xa=P[1],0<d.xa-d.K&&P[2]<37500&&d.F&&d.A==0&&!d.C&&(d.C=Vi(l(d.Va,d),6e3));Gp(d.h)<=1&&d.ta&&(d.ta=void 0)}else vr(d,11)}else if((o.L||d.g==o)&&Ho(d),!y(h))for(P=d.Ba.g.parse(h),h=0;h<P.length;h++){let ve=P[h],Ye=ve[0];if(!(Ye<=d.K))if(d.K=Ye,ve=ve[1],d.I==2)if(ve[0]=="c"){d.M=ve[1],d.ba=ve[2];let cn=ve[3];cn!=null&&(d.ka=cn,d.j.info("VER="+d.ka));let Sr=ve[4];Sr!=null&&(d.za=Sr,d.j.info("SVER="+d.za));let Qn=ve[5];Qn!=null&&typeof Qn=="number"&&Qn>0&&(p=1.5*Qn,d.O=p,d.j.info("backChannelRequestTimeoutMs_="+p)),p=d;let $n=o.g;if($n){let jo=$n.g?$n.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(jo){var k=p.h;k.g||jo.indexOf("spdy")==-1&&jo.indexOf("quic")==-1&&jo.indexOf("h2")==-1||(k.j=k.l,k.g=new Set,k.h&&(ul(k,k.h),k.h=null))}if(p.G){let pl=$n.g?$n.g.getResponseHeader("X-HTTP-Session-Id"):null;pl&&(p.wa=pl,Re(p.J,p.G,pl))}}d.I=3,d.l&&d.l.ra(),d.aa&&(d.T=Date.now()-o.F,d.j.info("Handshake RTT: "+d.T+"ms")),p=d;var W=o;if(p.na=hg(p,p.L?p.ba:null,p.W),W.L){Up(p.h,W);var Be=W,We=p.O;We&&(Be.H=We),Be.D&&(al(Be),ko(Be)),p.g=W}else ag(p);d.i.length>0&&Uo(d)}else ve[0]!="stop"&&ve[0]!="close"||vr(d,7);else d.I==3&&(ve[0]=="stop"||ve[0]=="close"?ve[0]=="stop"?vr(d,7):Bl(d):ve[0]!="noop"&&d.l&&d.l.qa(ve),d.A=0)}}Li(4)}catch{}}var Ny=class{constructor(o,h){this.g=o,this.map=h}};function Vp(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Mp(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Gp(o){return o.h?1:o.g?o.g.size:0}function cl(o,h){return o.h?o.h==h:o.g?o.g.has(h):!1}function ul(o,h){o.g?o.g.add(h):o.h=h}function Up(o,h){o.h&&o.h==h?o.h=null:o.g&&o.g.has(h)&&o.g.delete(h)}Vp.prototype.cancel=function(){if(this.i=Hp(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Hp(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let h=o.i;for(let d of o.g.values())h=h.concat(d.G);return h}return I(o.i)}var qp=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Oy(o,h){if(o){o=o.split("&");for(let d=0;d<o.length;d++){let p=o[d].indexOf("="),P,k=null;p>=0?(P=o[d].substring(0,p),k=o[d].substring(p+1)):P=o[d],h(P,k?decodeURIComponent(k.replace(/\+/g," ")):"")}}}function Jn(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;o instanceof Jn?(this.l=o.l,Hi(this,o.j),this.o=o.o,this.g=o.g,qi(this,o.u),this.h=o.h,ll(this,Qp(o.i)),this.m=o.m):o&&(h=String(o).match(qp))?(this.l=!1,Hi(this,h[1]||"",!0),this.o=ji(h[2]||""),this.g=ji(h[3]||"",!0),qi(this,h[4]),this.h=ji(h[5]||"",!0),ll(this,h[6]||"",!0),this.m=ji(h[7]||"")):(this.l=!1,this.i=new Ji(null,this.l))}Jn.prototype.toString=function(){let o=[];var h=this.j;h&&o.push(Ki(h,jp,!0),":");var d=this.g;return(d||h=="file")&&(o.push("//"),(h=this.o)&&o.push(Ki(h,jp,!0),"@"),o.push(Gi(d).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.u,d!=null&&o.push(":",String(d))),(d=this.h)&&(this.g&&d.charAt(0)!="/"&&o.push("/"),o.push(Ki(d,d.charAt(0)=="/"?Fy:ky,!0))),(d=this.i.toString())&&o.push("?",d),(d=this.m)&&o.push("#",Ki(d,Vy)),o.join("")},Jn.prototype.resolve=function(o){let h=on(this),d=!!o.j;d?Hi(h,o.j):d=!!o.o,d?h.o=o.o:d=!!o.g,d?h.g=o.g:d=o.u!=null;var p=o.h;if(d)qi(h,o.u);else if(d=!!o.h){if(p.charAt(0)!="/")if(this.g&&!this.h)p="/"+p;else{var P=h.h.lastIndexOf("/");P!=-1&&(p=h.h.slice(0,P+1)+p)}if(P=p,P==".."||P==".")p="";else if(P.indexOf("./")!=-1||P.indexOf("/.")!=-1){p=P.lastIndexOf("/",0)==0,P=P.split("/");let k=[];for(let W=0;W<P.length;){let Be=P[W++];Be=="."?p&&W==P.length&&k.push(""):Be==".."?((k.length>1||k.length==1&&k[0]!="")&&k.pop(),p&&W==P.length&&k.push("")):(k.push(Be),p=!0)}p=k.join("/")}else p=P}return d?h.h=p:d=o.i.toString()!=="",d?ll(h,Qp(o.i)):d=!!o.m,d&&(h.m=o.m),h};function on(o){return new Jn(o)}function Hi(o,h,d){o.j=d?ji(h,!0):h,o.j&&(o.j=o.j.replace(/:$/,""))}function qi(o,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);o.u=h}else o.u=null}function ll(o,h,d){h instanceof Ji?(o.i=h,My(o.i,o.l)):(d||(h=Ki(h,Ly)),o.i=new Ji(h,o.l))}function Re(o,h,d){o.i.set(h,d)}function Fo(o){return Re(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function ji(o,h){return o?h?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ki(o,h,d){return typeof o=="string"?(o=encodeURI(o).replace(h,xy),d&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function xy(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var jp=/[#\/\?@]/g,ky=/[#\?:]/g,Fy=/[#\?]/g,Ly=/[#\?@]/g,Vy=/#/g;function Ji(o,h){this.h=this.g=null,this.i=o||null,this.j=!!h}function br(o){o.g||(o.g=new Map,o.h=0,o.i&&Oy(o.i,function(h,d){o.add(decodeURIComponent(h.replace(/\+/g," ")),d)}))}r=Ji.prototype,r.add=function(o,h){br(this),this.i=null,o=Ds(this,o);let d=this.g.get(o);return d||this.g.set(o,d=[]),d.push(h),this.h+=1,this};function Kp(o,h){br(o),h=Ds(o,h),o.g.has(h)&&(o.i=null,o.h-=o.g.get(h).length,o.g.delete(h))}function Jp(o,h){return br(o),h=Ds(o,h),o.g.has(h)}r.forEach=function(o,h){br(this),this.g.forEach(function(d,p){d.forEach(function(P){o.call(h,P,p,this)},this)},this)};function zp(o,h){br(o);let d=[];if(typeof h=="string")Jp(o,h)&&(d=d.concat(o.g.get(Ds(o,h))));else for(o=Array.from(o.g.values()),h=0;h<o.length;h++)d=d.concat(o[h]);return d}r.set=function(o,h){return br(this),this.i=null,o=Ds(this,o),Jp(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[h]),this.h+=1,this},r.get=function(o,h){return o?(o=zp(this,o),o.length>0?String(o[0]):h):h};function Wp(o,h,d){Kp(o,h),d.length>0&&(o.i=null,o.g.set(Ds(o,h),I(d)),o.h+=d.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],h=Array.from(this.g.keys());for(let p=0;p<h.length;p++){var d=h[p];let P=Gi(d);d=zp(this,d);for(let k=0;k<d.length;k++){let W=P;d[k]!==""&&(W+="="+Gi(d[k])),o.push(W)}}return this.i=o.join("&")};function Qp(o){let h=new Ji;return h.i=o.i,o.g&&(h.g=new Map(o.g),h.h=o.h),h}function Ds(o,h){return h=String(h),o.j&&(h=h.toLowerCase()),h}function My(o,h){h&&!o.j&&(br(o),o.i=null,o.g.forEach(function(d,p){let P=p.toLowerCase();p!=P&&(Kp(this,p),Wp(this,P,d))},o)),o.j=h}function Gy(o,h){let d=new Mi;if(a.Image){let p=new Image;p.onload=B(zn,d,"TestLoadImage: loaded",!0,h,p),p.onerror=B(zn,d,"TestLoadImage: error",!1,h,p),p.onabort=B(zn,d,"TestLoadImage: abort",!1,h,p),p.ontimeout=B(zn,d,"TestLoadImage: timeout",!1,h,p),a.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=o}else h(!1)}function Uy(o,h){let d=new Mi,p=new AbortController,P=setTimeout(()=>{p.abort(),zn(d,"TestPingServer: timeout",!1,h)},1e4);fetch(o,{signal:p.signal}).then(k=>{clearTimeout(P),k.ok?zn(d,"TestPingServer: ok",!0,h):zn(d,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(P),zn(d,"TestPingServer: error",!1,h)})}function zn(o,h,d,p,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),p(d)}catch{}}function Hy(){this.g=new Iy}function Lo(o){this.i=o.Sb||null,this.h=o.ab||!1}f(Lo,Tp),Lo.prototype.g=function(){return new Vo(this.i,this.h)};function Vo(o,h){S.call(this),this.H=o,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(Vo,S),r=Vo.prototype,r.open=function(o,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=h,this.readyState=1,Wi(this)},r.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(h.body=o),(this.H||a).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,zi(this)),this.readyState=0},r.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Wi(this)),this.g&&(this.readyState=3,Wi(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;$p(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function $p(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}r.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var h=o.value?o.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!o.done}))&&(this.response=this.responseText+=h)}o.done?zi(this):Wi(this),this.readyState==3&&$p(this)}},r.Oa=function(o){this.g&&(this.response=this.responseText=o,zi(this))},r.Na=function(o){this.g&&(this.response=o,zi(this))},r.ga=function(){this.g&&zi(this)};function zi(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Wi(o)}r.setRequestHeader=function(o,h){this.A.append(o,h)},r.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],h=this.h.entries();for(var d=h.next();!d.done;)d=d.value,o.push(d[0]+": "+d[1]),d=h.next();return o.join(`\r
`)};function Wi(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Vo.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Yp(o){let h="";return sn(o,function(d,p){h+=p,h+=":",h+=d,h+=`\r
`}),h}function hl(o,h,d){e:{for(p in d){var p=!1;break e}p=!0}p||(d=Yp(d),typeof o=="string"?d!=null&&Gi(d):Re(o,h,d))}function Le(o){S.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(Le,S);var qy=/^https?$/i,jy=["POST","PUT"];r=Le.prototype,r.Fa=function(o){this.H=o},r.ea=function(o,h,d,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);h=h?h.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Np.g(),this.g.onreadystatechange=m(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(o),!0),this.B=!1}catch(k){Xp(this,k);return}if(o=d||"",d=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var P in p)d.set(P,p[P]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(let k of p.keys())d.set(k,p.get(k));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(d.keys()).find(k=>k.toLowerCase()=="content-type"),P=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(jy,h,void 0)>=0)||p||P||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[k,W]of d)this.g.setRequestHeader(k,W);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(k){Xp(this,k)}};function Xp(o,h){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=h,o.o=5,Zp(o),Mo(o)}function Zp(o){o.A||(o.A=!0,z(o,"complete"),z(o,"error"))}r.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,z(this,"complete"),z(this,"abort"),Mo(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Mo(this,!0)),Le.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?eg(this):this.Xa())},r.Xa=function(){eg(this)};function eg(o){if(o.h&&typeof i<"u"){if(o.v&&Wn(o)==4)setTimeout(o.Ca.bind(o),0);else if(z(o,"readystatechange"),Wn(o)==4){o.h=!1;try{let k=o.ca();e:switch(k){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var d;if(!(d=h)){var p;if(p=k===0){let W=String(o.D).match(qp)[1]||null;!W&&a.self&&a.self.location&&(W=a.self.location.protocol.slice(0,-1)),p=!qy.test(W?W.toLowerCase():"")}d=p}if(d)z(o,"complete"),z(o,"success");else{o.o=6;try{var P=Wn(o)>2?o.g.statusText:""}catch{P=""}o.l=P+" ["+o.ca()+"]",Zp(o)}}finally{Mo(o)}}}}function Mo(o,h){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let d=o.g;o.g=null,h||z(o,"ready");try{d.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function Wn(o){return o.g?o.g.readyState:0}r.ca=function(){try{return Wn(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(o){if(this.g){var h=this.g.responseText;return o&&h.indexOf(o)==0&&(h=h.substring(o.length)),ki(h)}};function tg(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Ky(o){let h={};o=(o.g&&Wn(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<o.length;p++){if(y(o[p]))continue;var d=Sy(o[p]);let P=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let k=h[P]||[];h[P]=k,k.push(d)}Es(h,function(p){return p.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Qi(o,h,d){return d&&d.internalChannelParams&&d.internalChannelParams[o]||h}function ng(o){this.za=0,this.i=[],this.j=new Mi,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Qi("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Qi("baseRetryDelayMs",5e3,o),this.Za=Qi("retryDelaySeedMs",1e4,o),this.Ta=Qi("forwardChannelMaxRetries",2,o),this.va=Qi("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Vp(o&&o.concurrentRequestLimit),this.Ba=new Hy,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=ng.prototype,r.ka=8,r.I=1,r.connect=function(o,h,d,p){wt(0),this.W=o,this.H=h||{},d&&p!==void 0&&(this.H.OSID=d,this.H.OAID=p),this.F=this.X,this.J=hg(this,null,this.W),Uo(this)};function Bl(o){if(rg(o),o.I==3){var h=o.V++,d=on(o.J);if(Re(d,"SID",o.M),Re(d,"RID",h),Re(d,"TYPE","terminate"),$i(o,d),h=new Kn(o,o.j,h),h.M=2,h.A=Fo(on(d)),d=!1,a.navigator&&a.navigator.sendBeacon)try{d=a.navigator.sendBeacon(h.A.toString(),"")}catch{}!d&&a.Image&&(new Image().src=h.A,d=!0),d||(h.g=Bg(h.j,null),h.g.ea(h.A)),h.F=Date.now(),ko(h)}lg(o)}function Go(o){o.g&&(dl(o),o.g.cancel(),o.g=null)}function rg(o){Go(o),o.v&&(a.clearTimeout(o.v),o.v=null),Ho(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function Uo(o){if(!Mp(o.h)&&!o.m){o.m=!0;var h=o.Ea;Te||_(),Y||(Te(),Y=!0),w.add(h,o),o.D=0}}function Jy(o,h){return Gp(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=h.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=Vi(l(o.Ea,o,h),ug(o,o.D)),o.D++,!0)}r.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let P=new Kn(this,this.j,o),k=this.o;if(this.U&&(k?(k=me(k),ct(k,this.U)):k=this.U),this.u!==null||this.R||(P.J=k,k=null),this.S)e:{for(var h=0,d=0;d<this.i.length;d++){t:{var p=this.i[d];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(h+=p,h>4096){h=d;break e}if(h===4096||d===this.i.length-1){h=d+1;break e}}h=1e3}else h=1e3;h=ig(this,P,h),d=on(this.J),Re(d,"RID",o),Re(d,"CVER",22),this.G&&Re(d,"X-HTTP-Session-Id",this.G),$i(this,d),k&&(this.R?h="headers="+Gi(Yp(k))+"&"+h:this.u&&hl(d,this.u,k)),ul(this.h,P),this.Ra&&Re(d,"TYPE","init"),this.S?(Re(d,"$req",h),Re(d,"SID","null"),P.U=!0,il(P,d,null)):il(P,d,h),this.I=2}}else this.I==3&&(o?sg(this,o):this.i.length==0||Mp(this.h)||sg(this))};function sg(o,h){var d;h?d=h.l:d=o.V++;let p=on(o.J);Re(p,"SID",o.M),Re(p,"RID",d),Re(p,"AID",o.K),$i(o,p),o.u&&o.o&&hl(p,o.u,o.o),d=new Kn(o,o.j,d,o.D+1),o.u===null&&(d.J=o.o),h&&(o.i=h.G.concat(o.i)),h=ig(o,d,1e3),d.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),ul(o.h,d),il(d,p,h)}function $i(o,h){o.H&&sn(o.H,function(d,p){Re(h,p,d)}),o.l&&sn({},function(d,p){Re(h,p,d)})}function ig(o,h,d){d=Math.min(o.i.length,d);let p=o.l?l(o.l.Ka,o.l,o):null;e:{var P=o.i;let Be=-1;for(;;){let We=["count="+d];Be==-1?d>0?(Be=P[0].g,We.push("ofs="+Be)):Be=0:We.push("ofs="+Be);let ve=!0;for(let Ye=0;Ye<d;Ye++){var k=P[Ye].g;let cn=P[Ye].map;if(k-=Be,k<0)Be=Math.max(0,P[Ye].g-100),ve=!1;else try{k="req"+k+"_"||"";try{var W=cn instanceof Map?cn:Object.entries(cn);for(let[Sr,Qn]of W){let $n=Qn;c(Qn)&&($n=Nt(Qn)),We.push(k+Sr+"="+encodeURIComponent($n))}}catch(Sr){throw We.push(k+"type="+encodeURIComponent("_badmap")),Sr}}catch{p&&p(cn)}}if(ve){W=We.join("&");break e}}W=void 0}return o=o.i.splice(0,d),h.G=o,W}function ag(o){if(!o.g&&!o.v){o.Y=1;var h=o.Da;Te||_(),Y||(Te(),Y=!0),w.add(h,o),o.A=0}}function fl(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=Vi(l(o.Da,o),ug(o,o.A)),o.A++,!0)}r.Da=function(){if(this.v=null,og(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=Vi(l(this.Wa,this),o)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,wt(10),Go(this),og(this))};function dl(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function og(o){o.g=new Kn(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var h=on(o.na);Re(h,"RID","rpc"),Re(h,"SID",o.M),Re(h,"AID",o.K),Re(h,"CI",o.F?"0":"1"),!o.F&&o.ia&&Re(h,"TO",o.ia),Re(h,"TYPE","xmlhttp"),$i(o,h),o.u&&o.o&&hl(h,o.u,o.o),o.O&&(o.g.H=o.O);var d=o.g;o=o.ba,d.M=1,d.A=Fo(on(h)),d.u=null,d.R=!0,kp(d,o)}r.Va=function(){this.C!=null&&(this.C=null,Go(this),fl(this),wt(19))};function Ho(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function cg(o,h){var d=null;if(o.g==h){Ho(o),dl(o),o.g=null;var p=2}else if(cl(o.h,h))d=h.G,Up(o.h,h),p=1;else return;if(o.I!=0){if(h.o)if(p==1){d=h.u?h.u.length:0,h=Date.now()-h.F;var P=o.D;p=Oo(),z(p,new Rp(p,d)),Uo(o)}else ag(o);else if(P=h.m,P==3||P==0&&h.X>0||!(p==1&&Jy(o,h)||p==2&&fl(o)))switch(d&&d.length>0&&(h=o.h,h.i=h.i.concat(d)),P){case 1:vr(o,5);break;case 4:vr(o,10);break;case 3:vr(o,6);break;default:vr(o,2)}}}function ug(o,h){let d=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(d*=2),d*h}function vr(o,h){if(o.j.info("Error code "+h),h==2){var d=l(o.bb,o),p=o.Ua;let P=!p;p=new Jn(p||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Hi(p,"https"),Fo(p),P?Gy(p.toString(),d):Uy(p.toString(),d)}else wt(2);o.I=0,o.l&&o.l.pa(h),lg(o),rg(o)}r.bb=function(o){o?(this.j.info("Successfully pinged google.com"),wt(2)):(this.j.info("Failed to ping google.com"),wt(1))};function lg(o){if(o.I=0,o.ja=[],o.l){let h=Hp(o.h);(h.length!=0||o.i.length!=0)&&(g(o.ja,h),g(o.ja,o.i),o.h.i.length=0,I(o.i),o.i.length=0),o.l.oa()}}function hg(o,h,d){var p=d instanceof Jn?on(d):new Jn(d);if(p.g!="")h&&(p.g=h+"."+p.g),qi(p,p.u);else{var P=a.location;p=P.protocol,h=h?h+"."+P.hostname:P.hostname,P=+P.port;let k=new Jn(null);p&&Hi(k,p),h&&(k.g=h),P&&qi(k,P),d&&(k.h=d),p=k}return d=o.G,h=o.wa,d&&h&&Re(p,d,h),Re(p,"VER",o.ka),$i(o,p),p}function Bg(o,h,d){if(h&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=o.Aa&&!o.ma?new Le(new Lo({ab:d})):new Le(o.ma),h.Fa(o.L),h}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function fg(){}r=fg.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function qo(){}qo.prototype.g=function(o,h){return new Ot(o,h)};function Ot(o,h){S.call(this),this.g=new ng(h),this.l=o,this.h=h&&h.messageUrlParams||null,o=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(o?o["X-WebChannel-Content-Type"]=h.messageContentType:o={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(o?o["X-WebChannel-Client-Profile"]=h.sa:o={"X-WebChannel-Client-Profile":h.sa}),this.g.U=o,(o=h&&h.Qb)&&!y(o)&&(this.g.u=o),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!y(h)&&(this.g.G=h,o=this.h,o!==null&&h in o&&(o=this.h,h in o&&delete o[h])),this.j=new Is(this)}f(Ot,S),Ot.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Ot.prototype.close=function(){Bl(this.g)},Ot.prototype.o=function(o){var h=this.g;if(typeof o=="string"){var d={};d.__data__=o,o=d}else this.v&&(d={},d.__data__=Nt(o),o=d);h.i.push(new Ny(h.Ya++,o)),h.I==3&&Uo(h)},Ot.prototype.N=function(){this.g.l=null,delete this.j,Bl(this.g),delete this.g,Ot.Z.N.call(this)};function dg(o){tl.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var h=o.__sm__;if(h){e:{for(let d in h){o=d;break e}o=void 0}(this.i=o)&&(o=this.i,h=h!==null&&o in h?h[o]:void 0),this.data=h}else this.data=o}f(dg,tl);function pg(){nl.call(this),this.status=1}f(pg,nl);function Is(o){this.g=o}f(Is,fg),Is.prototype.ra=function(){z(this.g,"a")},Is.prototype.qa=function(o){z(this.g,new dg(o))},Is.prototype.pa=function(o){z(this.g,new pg)},Is.prototype.oa=function(){z(this.g,"b")},qo.prototype.createWebChannel=qo.prototype.g,Ot.prototype.send=Ot.prototype.o,Ot.prototype.open=Ot.prototype.m,Ot.prototype.close=Ot.prototype.close,Jl=vn.createWebChannelTransport=function(){return new qo},Kl=vn.getStatEventTarget=function(){return Oo()},jl=vn.Event=Tr,ec=vn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},xo.NO_ERROR=0,xo.TIMEOUT=8,xo.HTTP_ERROR=6,Zi=vn.ErrorCode=xo,Pp.COMPLETE="complete",ql=vn.EventType=Pp,Ap.EventType=Fi,Fi.OPEN="a",Fi.CLOSE="b",Fi.ERROR="c",Fi.MESSAGE="d",S.prototype.listen=S.prototype.J,Rs=vn.WebChannel=Ap,gD=vn.FetchXmlHttpFactory=Lo,Le.prototype.listenOnce=Le.prototype.K,Le.prototype.getLastError=Le.prototype.Ha,Le.prototype.getLastErrorCode=Le.prototype.ya,Le.prototype.getStatus=Le.prototype.ca,Le.prototype.getResponseJson=Le.prototype.La,Le.prototype.getResponseText=Le.prototype.la,Le.prototype.send=Le.prototype.ea,Le.prototype.setWithCredentials=Le.prototype.Fa,Hl=vn.XhrIo=Le}).apply(typeof Zo<"u"?Zo:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var V=class Pr{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Pr.CLASS_NL|Pr.DOT_NL;static PERL=Pr.CLASS_NL|Pr.ONE_LINE|Pr.PERL_X|Pr.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3},ut={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},ra=128,Xl=new Int32Array(ra),Zl=new Int32Array(ra),tc=65535;for(let r=0;r<ra;r++)r>=97&&r<=122?Xl[r]=r-32:Xl[r]=r,r>=65&&r<=90?Zl[r]=r+32:Zl[r]=r;var M=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<ra)return Xl[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>tc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>tc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<ra)return Zl[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>tc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>tc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},C=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},mD="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",Nm=new Uint8Array(256);for(let r=0;r<64;r++)Nm[mD.charCodeAt(r)]=r;var Om=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=Nm[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},E=(r,e)=>{let t=Om(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let c=0;c<n;c++)i+=t[a++],s[c*3]=i,i+=t[a++],s[c*3+1]=i,s[c*3+2]=e?1:t[a++];return s},CD=r=>{let e=Om(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},nc=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Dt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=CD("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new C(E("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new nc({C:()=>new C(E("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new C(E("AfgDgB",!0)),Cf:()=>new C(E("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new C(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new C(E("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new C(E("gg2B--B",!0)),L:()=>new C(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new C(E("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new C(E("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new C(E("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new C(E("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new C(E("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new C(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new C(E("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new C(E("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new C(E("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new C(E("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new C(E("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new C(E("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new C(E("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new C(E("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new C(E("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new C(E("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new C(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new C(E("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new C(E("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new C(E("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new C(E("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new C(E("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new C(E("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new C(E("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new C(E("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new C(E("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new C(E("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new C(E("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new C(E("ohIA",!0)),Zp:()=>new C(E("phIA",!0)),Zs:()=>new C(E("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new C(E("wBJIFbF",!0)),Alphabetic:()=>new C(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new C(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new C(E("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new C(E("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new C(E("7-8DE",!0)),Emoji_Modifier_Base:()=>new C(E("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new C(E("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new C(E("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new C(E("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new C(E("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new C(E("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new C(E("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new C(E("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new C(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new C(E("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new nc({Adlam:()=>new C(E("go6DrCFJFB",!0)),Ahom:()=>new C(E("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new C(E("ggxCmS",!0)),Arabic:()=>new C(E("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new C(E("xpBlBDxBDCks9BE",!0)),Avestan:()=>new C(E("g4iC1BEG",!0)),Balinese:()=>new C(E("g4GsCCxB",!0)),Bamum:()=>new C(E("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new C(E("w26CdDF",!0)),Batak:()=>new C(E("g+GzBJD",!0)),Bengali:()=>new C(E("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new C(E("g17CYDY",!0)),Bhaiksuki:()=>new C(E("ggnCICsBCNLc",!0)),Bopomofo:()=>new C(E("qXB6wLqBxDf",!0)),Brahmi:()=>new C(E("ggkCtCFjBKA",!0)),Braille:()=>new C(E("ggK-H",!0)),Buginese:()=>new C(E("gwGbDB",!0)),Buhid:()=>new C(E("g6FT",!0)),Canadian_Aboriginal:()=>new C(E("ggF-TxRlC7tgCP",!0)),Carian:()=>new C(E("g1gCwB",!0)),Caucasian_Albanian:()=>new C(E("wphCzBMA",!0)),Chakma:()=>new C(E("gokC0BCR",!0)),Cham:()=>new C(E("gwqB2BKNDJDD",!0)),Cherokee:()=>new C(E("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new C(E("w9jCb",!0)),Common:()=>new C(E("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new C(E("ifNxkKzDGG",!0)),Cuneiform:()=>new C(E("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new C(E("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new C(E("w8rCiD",!0)),Cyrillic:()=>new C(E("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new C(E("gghCvC",!0)),Devanagari:()=>new C(E("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new C(E("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new C(E("ggmC7B",!0)),Duployan:()=>new C(E("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new C(E("ggsC1iBL68D",!0)),Elbasan:()=>new C(E("gohCnB",!0)),Elymaic:()=>new C(E("g-jCW",!0)),Ethiopic:()=>new C(E("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new C(E("gqjClBEcJB",!0)),Georgian:()=>new C(E("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new C(E("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new C(E("w5gCa",!0)),Grantha:()=>new C(E("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new C(E("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new C(E("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new C(E("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new C(E("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new C(E("go4C5B",!0)),Han:()=>new C(E("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new C(E("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new C(E("gojCnBJJ",!0)),Hanunoo:()=>new C(E("g5FU",!0)),Hatran:()=>new C(E("gniCSCBGE",!0)),Hebrew:()=>new C(E("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new C(E("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new C(E("giiCVCI",!0)),Inherited:()=>new C(E("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new C(E("g7iCSGH",!0)),Inscriptional_Parthian:()=>new C(E("g6iCVDH",!0)),Javanese:()=>new C(E("gsqBtCDJFB",!0)),Kaithi:()=>new C(E("gkkCiCLA",!0)),Kannada:()=>new C(E("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new C(E("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new C(E("g4nCQCoBEc",!0)),Kayah_Li:()=>new C(E("goqBtBCA",!0)),Kharoshthi:()=>new C(E("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new C(E("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new C(E("g8F9CDJHJnPf",!0)),Khojki:()=>new C(E("gwkCRCuB",!0)),Khudawadi:()=>new C(E("w1kC6BGJ",!0)),Kirat_Rai:()=>new C(E("gq7C5B",!0)),Lao:()=>new C(E("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new C(E("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new C(E("ggH3BEOEC",!0)),Limbu:()=>new C(E("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new C(E("gwhC2JKVLH",!0)),Linear_B:()=>new C(E("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new C(E("wmpBvBx1eA",!0)),Lycian:()=>new C(E("g0gCc",!0)),Lydian:()=>new C(E("gpiCZGA",!0)),Mahajani:()=>new C(E("wqkCmB",!0)),Makasar:()=>new C(E("g3nCY",!0)),Malayalam:()=>new C(E("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new C(E("giCbDA",!0)),Manichaean:()=>new C(E("g2iCmBFL",!0)),Marchen:()=>new C(E("wjnCfDVCN",!0)),Masaram_Gondi:()=>new C(E("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new C(E("gy7C6C",!0)),Meetei_Mayek:()=>new C(E("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new C(E("gg6DkGDP",!0)),Meroitic_Cursive:()=>new C(E("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new C(E("gsiCf",!0)),Miao:()=>new C(E("g47CqCF4BIQ",!0)),Modi:()=>new C(E("gwlCkCMJ",!0)),Mongolian:()=>new C(E("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new C(E("gy6CeCJFB",!0)),Multani:()=>new C(E("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new C(E("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new C(E("gkiCeJI",!0)),Nag_Mundari:()=>new C(E("wm5DpB",!0)),Nandinagari:()=>new C(E("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new C(E("gsGrBFZHKEB",!0)),Newa:()=>new C(E("gglC7CCE",!0)),Nko:()=>new C(E("g+B6BDC",!0)),Nushu:()=>new C(E("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new C(E("go4DsBENDJFB",!0)),Ogham:()=>new C(E("g0Fc",!0)),Ol_Chiki:()=>new C(E("wiHvB",!0)),Ol_Onal:()=>new C(E("wu5DqBFA",!0)),Old_Hungarian:()=>new C(E("gkjCyBOyBIF",!0)),Old_Italic:()=>new C(E("g4gCjBKC",!0)),Old_North_Arabian:()=>new C(E("g0iCf",!0)),Old_Permic:()=>new C(E("w6gCqB",!0)),Old_Persian:()=>new C(E("g9gCjBFN",!0)),Old_Sogdian:()=>new C(E("g4jCnB",!0)),Old_South_Arabian:()=>new C(E("gziCf",!0)),Old_Turkic:()=>new C(E("ggjCoC",!0)),Old_Uyghur:()=>new C(E("w7jCZ",!0)),Oriya:()=>new C(E("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new C(E("wlhCjBFjB",!0)),Osmanya:()=>new C(E("gkhCdDJ",!0)),Pahawh_Hmong:()=>new C(E("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new C(E("gjiCf",!0)),Pau_Cin_Hau:()=>new C(E("g2mC4B",!0)),Phags_Pa:()=>new C(E("giqB3B",!0)),Phoenician:()=>new C(E("goiCbEA",!0)),Psalter_Pahlavi:()=>new C(E("g8iCRIDNG",!0)),Rejang:()=>new C(E("wpqBjBMA",!0)),Runic:()=>new C(E("g1FqCEK",!0)),Samaritan:()=>new C(E("ggCtBDO",!0)),Saurashtra:()=>new C(E("gkqBlCJL",!0)),Sharada:()=>new C(E("gskC-ChsCH",!0)),Shavian:()=>new C(E("wihCvB",!0)),Siddham:()=>new C(E("gslC1BDlB",!0)),Sidetic:()=>new C(E("gqiCZ",!0)),SignWriting:()=>new C(E("gg2DrUQECO",!0)),Sinhala:()=>new C(E("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new C(E("w5jCpB",!0)),Sora_Sompeng:()=>new C(E("wmkCYIJ",!0)),Soyombo:()=>new C(E("wymCyC",!0)),Sundanese:()=>new C(E("g8G-BhIH",!0)),Sunuwar:()=>new C(E("g+mChBPJ",!0)),Syloti_Nagri:()=>new C(E("ggqBsB",!0)),Syriac:()=>new C(E("g4BNC7BDCxIK",!0)),Tagalog:()=>new C(E("g4FVKA",!0)),Tagbanwa:()=>new C(E("g7FMCCCB",!0)),Tai_Le:()=>new C(E("wqGdDE",!0)),Tai_Tham:()=>new C(E("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new C(E("g0qBiCZE",!0)),Tai_Yo:()=>new C(E("g25DeCVJB",!0)),Takri:()=>new C(E("g0lC5BHJ",!0)),Tamil:()=>new C(E("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new C(E("wz6CuCCJ",!0)),Tangut:()=>new C(E("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new C(E("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new C(E("g8BxB",!0)),Thai:()=>new C(E("hwD5BGb",!0)),Tibetan:()=>new C(E("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new C(E("wpL3BIBPA",!0)),Tirhuta:()=>new C(E("gklCnCJJ",!0)),Todhri:()=>new C(E("guhCzB",!0)),Tolong_Siki:()=>new C(E("wtnCrBFJ",!0)),Toto:()=>new C(E("w04De",!0)),Tulu_Tigalari:()=>new C(E("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new C(E("g8gCdCA",!0)),Unknown:()=>new C(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new C(E("gopBrJ",!0)),Vithkuqi:()=>new C(E("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new C(E("g24D5BGA",!0)),Warang_Citi:()=>new C(E("glmCyCNA",!0)),Yezidi:()=>new C(E("g0jCpBCCDB",!0)),Yi:()=>new C(E("ggoBskBE2B",!0)),Zanabazar_Square:()=>new C(E("gwmCnC",!0))});static FOLD_CATEGORIES=new nc({L:()=>new C(E("laA",!0)),LC:()=>new C(E("laA",!0)),Ll:()=>new C(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new C(E("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new C(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new C(E("5cgBgBlgHAB",!1)),Mn:()=>new C(E("5cgBgBlgHAB",!1)),Emoji:()=>new C(E("8mJA",!0)),Extended_Pictographic:()=>new C(E("8mJA",!0)),Lowercase:()=>new C(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new C(E("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new C(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new nc({Common:()=>new C(E("8cgBgB",!1)),Greek:()=>new C(E("1FwUwU",!1)),Inherited:()=>new C(E("5cgBgBlgHAB",!1))})},zl=null,Q=class Ze{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===Ze.RUNE_ERROR||e>=Ze.MIN_HIGH_SURROGATE&&e<=Ze.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),c=e.getHi(i);if(a<=t&&t<=c){let u=e.getStride(i);return(t-a)%u===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=Ze.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Ze.is32(e,t)}static isPrint(e){return e<=Ze.MAX_LATIN1?e>=32&&e<Ze.MAX_ASCII||e>=161&&e!==173:Ze.is(Dt.Print,e)}static simpleFold(e){if(Dt.CASE_ORBIT.has(e))return Dt.CASE_ORBIT.get(e);if(e<=Ze.MAX_ASCII){let t=M.toLowerCase(e);return t!==e?t:M.toUpperCase(e)}return e}static foldOrbits(){if(zl===null){let e=Array.from(Dt.CASE_ORBIT.keys());for(let i=0;i<=Ze.MAX_ASCII;i++)Dt.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>Ze.simpleFold(i)!==i).sort((i,a)=>i-a),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let a=Ze.simpleFold(t[i]);a!==t[i];a=Ze.simpleFold(a))s.push(a)}n[t.length]=s.length,zl={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return zl}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Ze.MAX_ASCII&&t<=Ze.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=Ze.simpleFold(e);n!==e;n=Ze.simpleFold(n))if(n===t)return!0;return!1}},sa=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},Ie=class extends sa{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},ta=class extends sa{constructor(r){super(r),this.name="RE2JSCompileException"}},bt=class extends sa{constructor(r){super(r),this.name="RE2JSGroupException"}},xm=class extends sa{constructor(r){super(r),this.name="RE2JSFlagsException"}},cc=class extends sa{constructor(r){super(r),this.name="RE2JSInternalException"}},sh=256,km=new Uint8Array(sh);for(let r=0;r<sh;r++)km[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var Wl=null,Ql=null,G=class _e{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:_e.typeName(e)}static checkPattern(e){if(!_e.isString(e))throw new TypeError(`The pattern must be a string, not ${_e.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(_e.checkInput(e),!_e.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!_e.isString(e)&&!_e.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${_e.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;_e.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:_e.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${_e.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>_e.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${_e.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!_e.isString(e))throw new TypeError(`${t} must be a string, not ${_e.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!_e.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${_e.typeName(e)}`)}static checkFlags(e){let t=ut.MULTILINE|ut.DOTALL|ut.CASE_INSENSITIVE|ut.DISABLE_UNICODE_GROUPS|ut.LONGEST_MATCH|ut.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new xm("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return M.CODES[0]<=e&&e<=M.CODES[9]||M.CODES.a<=e&&e<=M.CODES.z||M.CODES.A<=e&&e<=M.CODES.Z}static unhex(e){return M.CODES[0]<=e&&e<=M.CODES[9]?e-M.CODES[0]:M.CODES.a<=e&&e<=M.CODES.f?e-M.CODES.a+10:M.CODES.A<=e&&e<=M.CODES.F?e-M.CODES.A+10:-1}static escapeRune(e){let t="";if(Q.isPrint(e))_e.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case M.CODES['"']:t+='\\"';break;case M.CODES["\\"]:t+="\\\\";break;case M.CODES["	"]:t+="\\t";break;case M.CODES[`
`]:t+="\\n";break;case M.CODES["\r"]:t+="\\r";break;case M.CODES["\b"]:t+="\\b";break;case M.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>Q.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<sh?km[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=_e.EMPTY_BEGIN_TEXT|_e.EMPTY_BEGIN_LINE),e===10&&(n|=_e.EMPTY_BEGIN_LINE),t<0&&(n|=_e.EMPTY_END_TEXT|_e.EMPTY_END_LINE),t===10&&(n|=_e.EMPTY_END_LINE),_e.isWordRune(e)!==_e.isWordRune(t)?n|=_e.EMPTY_WORD_BOUNDARY:n|=_e.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return _e.checkString(e,"The text to quote"),_e.toText(e).split("").map(t=>_e.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>Q.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return Wl||(Wl=new TextEncoder),Wl.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===Q.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===Q.MIN_LOW_SURROGATE?(i=Q.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){Ql||(Ql=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return Ql.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],c=e[n++],u=e[n++],l=((i&7)<<18|(a&63)<<12|(c&63)<<6|u&63)-Q.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(Q.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(Q.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],c=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|c&63)}}return t.join("")}}},Fm=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},Fr=class eh{static Encoding=Fm(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===eh.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===eh.Encoding.UTF_16}},tm=class extends Fr{constructor(r=null){super(),this.given=r,this.bytes=G.toBytes(r),this.bytes!==null&&G.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return Fr.Encoding.UTF_8}asCharSequence(){return G.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},ED=class extends Fr{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return Fr.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return G.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},kr=class{static utf16(r){return G.checkStringInput(r),new ED(G.toText(r))}static utf8(r){return G.checkInput(r),G.isByteArray(r)?new tm(r):new tm(G.stringToUtf8ByteArray(G.toText(r)))}},It=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},_D=class Ps extends It{static RUNE_ERROR_STEP=Q.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),G.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return It.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return Ps.RUNE_ERROR_STEP;if(e+n>this.end)return Ps.RUNE_ERROR_STEP;let c=this.bytes[e+1]&255;if(c<i||c>a)return Ps.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>2){let u=this.bytes[e+2]&255;if((u&192)!==128)return Ps.RUNE_ERROR_STEP;if(s=s<<6|u&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return Ps.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:Q.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:Q.RUNE_ERROR}return G.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,c=typeof e.indexOf=="function",u=n;for(;u<=a;){if(c){if(u=e.indexOf(i,u),u===-1||u>a)return-1}else{for(;u<=a&&e[u]!==i;)u++;if(u>a)return-1}let l=!0;for(let B=1;B<s;B++)if(e[u+B]!==t[B]){l=!1;break}if(l)return u;u++}return-1}prefixLength(e){return e.prefixUTF8.length}},yD=class extends It{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return It.EOF();let e=this.charSequence.charCodeAt(r);if(e<Q.MIN_HIGH_SURROGATE||e>Q.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=Q.MIN_LOW_SURROGATE&&t<=Q.MAX_LOW_SURROGATE?(e-Q.MIN_HIGH_SURROGATE)*1024+(t-Q.MIN_LOW_SURROGATE)+Q.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return G.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},Ae=class{static fromUTF8(r,e=0,t=r.length,n=t){return new _D(G.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return G.checkStringInput(r),r=G.toText(r),t=t??r.length,new yD(r,e,t,n??t)}},nm=class Lm{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return G.checkString(e,"The text to quote"),e=G.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===M.CODES["\\"]||s===M.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===M.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof Fr?this.resetMatcherInput(t):G.isByteArray(t)?this.resetMatcherInput(kr.utf8(t)):this.resetMatcherInput(kr.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=V.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof Fr||(G.isByteArray(e)?e=kr.utf8(e):e=kr.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(G.isString(e)){e=G.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new bt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(G.isString(e)){e=G.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new bt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(G.isString(e)){e=G.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new bt(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new bt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new bt(`Group index out of bounds: ${G.describe(e)}`);if(!this.hasMatch)throw new bt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new bt("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,V.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,V.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new bt(`start index out of bounds: ${G.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?Ae.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Ae.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,V.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?G.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(G.checkString(e,"The replacement"),e=G.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===M.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new bt("character to be escaped is missing");n=i,i++;continue}if(a===M.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new bt("Illegal group reference: group index is missing");let c=e.codePointAt(i+1);if(M.CODES[0]<=c&&c<=M.CODES[9]){let u=c-M.CODES[0],l=i+2;for(;l<s;l++){let f=e.codePointAt(l);if(f<M.CODES[0]||f>M.CODES[9]||u*10+f-M.CODES[0]>this.patternGroupCount)break;u=u*10+f-M.CODES[0]}if(u>this.patternGroupCount)throw new bt(`n > number of groups: ${u}`);let B=this.group(u);B!==null&&(t+=B),i=l,n=i}else if(c===M.CODES["{"]){let u=i+2;for(;u<s&&e.codePointAt(u)!==M.CODES["}"];)u++;if(u>=s)throw new bt("named capture group is missing trailing '}'");let l=e.substring(i+2,u),B=this.group(l);B!==null&&(t+=B),i=u+1,n=i}else throw new bt("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=c=>c>=48&&c<=57,n=this.patternGroupCount,s="",i=0,a=!1;for(;i<e.length;){let c=e.indexOf("$",i);if(c<0)break;s+=e.substring(i,c),i=c;let u=e.charCodeAt(i+1);if(u===M.CODES.$)s+="$",i+=2;else if(u===M.CODES["&"])s+=this.group(0),i+=2;else if(u===M.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(u===M.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(u)){let l=1,B=u-48,f=e.charCodeAt(i+2);if(t(f)&&B*10+f-48<=n&&(l=2,B=B*10+f-48),B>=1&&B<=n){let m=this.group(B);m!==null&&(s+=m)}else s+=e.substring(i,i+1+l);i+=1+l}else if(u===M.CODES["<"]&&this.hasNamedGroups){let l=a?-1:e.indexOf(">",i+2);if(l<0)a=!0,s+="$<",i+=2;else{let B=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,B)){let f=this.group(B);f!==null&&(s+=f)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){G.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",a=i?"":G.toText(e),c=null;if(i){if(this.groupCount()>=Lm.MAX_REPLACER_ARGS)throw new bt("Too many capture groups to safely invoke replacer function");c=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,c):this.appendReplacement(a,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},N=class et{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return et.RUNE<=e&&e<=et.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=G.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?Q.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?Q.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case et.ALT:return`alt -> ${this.out}, ${this.arg}`;case et.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case et.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case et.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case et.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case et.FAIL:return"fail";case et.NOP:return`nop -> ${this.out}`;case et.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case et.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case et.RUNE:return this.runes===null?"rune <null>":["rune ",et.escapeRunes(this.runes),(this.arg&V.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case et.RUNE1:return`rune1 ${et.escapeRunes(this.runes)} -> ${this.out}`;case et.RUNE_ANY:return`any -> ${this.out}`;case et.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},rm=class Vm{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,Vm.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},wD=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},Mm=class th{static MAX_LOOP_COPY=32;static fromRE2(e){let t=new th;return t.prog=e.prog,t.re2=e,t.q0=new rm(t.prog.numInst()),t.q1=new rm(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?G.emptyInts():G.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===G.EMPTY_ALL||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,c=t,u=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(u=s.pos,l=!0):u=0);let B=a&&s!==null,f=this.q0,m=this.q1,I=e.step(u),g=I>>3,O=I&7,x=-1,U=0;I!==It.EOF()&&(I=e.step(u+O),x=I>>3,U=I&7);let J=e.context(u);for(a&&(l?this.restoreLookbehinds(s,f,J):this.spawnLookbehinds(f,u,J));;){if(f.mainThreads===0){if((i&G.EMPTY_BEGIN_TEXT)!==0&&u!==0||n!==V.UNANCHORED&&u>c||this.matched)break;if(this.prog.numLb===0&&f.isEmpty()&&this.re2.prefix.length!==0&&x!==this.re2.prefixRune&&e.canCheckPrefix()){let Te=e.index(this.re2,u);if(Te<0)break;u+=Te,I=e.step(u),g=I>>3,O=I&7,I=e.step(u+O),x=I>>3,U=I&7,J=e.context(u)}}u>=c&&(B&&(this.saveLookbehinds(s,f,u),B=!1),!this.matched&&(u===c||n===V.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=u),this.add(f,this.prog.start,u,this.matchcap,0,J)));let X=u+O;if(J=e.context(X),this.step(f,m,u,X,g,J,n,u===e.endPos()),O===0||this.ncap===0&&this.matched)break;u+=O,g=x,O=U,g!==-1&&(I=e.step(u+O),x=I>>3,U=I&7);let ae=f;f=m,m=ae}return f.clear(),m.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===G.EMPTY_ALL)return[];if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,c=this.q0,u=this.q1,l=e.step(i),B=l>>3,f=l&7,m=-1,I=0;l!==It.EOF()&&(l=e.step(i+f),m=l>>3,I=l&7);let g=i===0?G.emptyOpContext(-1,B):e.context(i),O=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(c,i,g);!(c.mainThreads===0&&((s&G.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&i!==0));){(i===0||n===V.UNANCHORED)&&i>=a&&this.add(c,this.prog.start,i,this.matchcap,0,g);let x=i+f;g=e.context(x);for(let J=0;J<c.size;J++){let X=c.densePcs[J],ae=this.prog.inst[X];if(ae.op!==N.MATCH&&!N.isRuneOp(ae.op))continue;let Te=c.threadOf[J]*this.ncap,Y=!1;switch(ae.op){case N.MATCH:if(n===V.ANCHOR_BOTH&&i!==e.endPos())break;O.add(ae.arg);break;case N.RUNE:Y=ae.matchRune(B);break;case N.RUNE1:Y=B===ae.runes[0];break;case N.RUNE_ANY:Y=!0;break;case N.RUNE_ANY_NOT_NL:Y=B!==10;break;default:continue}Y&&this.add(u,ae.out,x,c.denseCaps,Te,g)}if(c.clear(),f===0)break;i+=f,B=m,f=I,B!==-1&&(l=e.step(i+f),m=l>>3,I=l&7);let U=c;c=u,u=U}return u.clear(),Array.from(O).sort((x,U)=>x-U)}step(e,t,n,s,i,a,c,u){let l=this.re2.longest;for(let B=0;B<e.size;B++){let f=e.densePcs[B],m=this.prog.inst[f];if(m.op!==N.MATCH&&!N.isRuneOp(m.op))continue;let I=e.threadOf[B]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[I])continue;let g=!1;switch(m.op){case N.MATCH:if(c===V.ANCHOR_BOTH&&!u)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[I+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,I)),l||(e.size=0),this.matched=!0;break;case N.RUNE:g=m.matchRune(i);break;case N.RUNE1:g=i===m.runes[0];break;case N.RUNE_ANY:g=!0;break;case N.RUNE_ANY_NOT_NL:g=i!==10;break;default:continue}g&&this.add(t,m.out,s,e.denseCaps,I,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&N.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>th.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let a=0;a<i;a++)e[t+a]=n[s+a]}add(e,t,n,s,i,a){let c=this.addStack,u=0;for(;;){for(;t!==0&&!e.contains(t);){let B=e.add(t),f=this.prog.inst[t];switch(f.op){case N.FAIL:t=0;break;case N.ALT:case N.ALT_MATCH:c[u++]=f.arg,c[u++]=0,t=f.out;break;case N.EMPTY_WIDTH:t=(f.arg&~a)===0?f.out:0;break;case N.NOP:t=f.out;break;case N.CAPTURE:f.arg<this.ncap&&(c[u++]=-f.arg-1,c[u++]=s[i+f.arg],s[i+f.arg]=n),t=f.out;break;case N.LB_WRITE:this.lbTable[Math.abs(f.arg)]=n,t=f.out;break;case N.LB_CHECK:f.arg>0?t=this.lbTable[f.arg]===n?f.out:0:t=this.lbTable[-f.arg]!==n?f.out:0;break;case N.MATCH:case N.RUNE:case N.RUNE1:case N.RUNE_ANY:case N.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let m=e.threads*this.ncap;e.threadOf[B]=e.threads++,m+this.ncap>e.denseCaps.length&&e.growCaps(m+this.ncap),this.copyCaps(e.denseCaps,m,s,i)}t=0;break;default:throw new cc("unhandled")}}if(u===0)return;u-=2;let l=c[u];l<0?(s[i-l-1]=c[u+1],t=0):t=l}}},DD=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},sm=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},im=(r,e,t,n)=>r.flag===t&&sm(r.nfaStates,e)&&sm(r.matchIDs,n),$l=[],ea=-1,rc=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&ih.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},ih=class tt{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===N.LB_WRITE||s===N.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case N.RUNE:case N.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&V.FOLD_CASE)!==0)for(let a=Q.simpleFold(i.runes[0]);a!==i.runes[0];a=Q.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case N.RUNE_ANY_NOT_NL:t(10,10);break;case N.EMPTY_WIDTH:(i.arg&(G.EMPTY_BEGIN_LINE|G.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(G.EMPTY_WORD_BOUNDARY|G.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(Q.MAX_LATIN1+1);for(let s=0;s<=Q.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=Q.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let c=this.prog.getInst(a);switch(c.op){case N.ALT:case N.ALT_MATCH:s.push(c.out),s.push(c.arg);break;case N.NOP:case N.CAPTURE:s.push(c.out);break;case N.EMPTY_WIDTH:i|=c.arg,(c.arg&~t)===0&&s.push(c.out)}}return{pcs:Array.from(n).sort((a,c)=>a-c),needflags:i}}getState(e,t,n){let s=DD(e,t,n),i=this.stateCache.get(s);if(i instanceof rc){if(im(i,e,t,n))return i}else if(i!==void 0){for(let u=0;u<i.length;u++)if(im(i[u],e,t,n))return i[u]}let a=tt.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let c=new rc(e,t,n);return i===void 0?this.stateCache.set(s,c):i instanceof rc?this.stateCache.set(s,[i,c]):i.push(c),this.stateCount++,c}static stateCost(e,t){let n=t.length===0?0:tt.ARRAY_OVERHEAD+tt.ELEMENT_SIZE*t.length;return tt.STATE_OVERHEAD+tt.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof rc?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&tt.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=tt.FLAG_MATCH),i|=s.needflags<<tt.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=tt.TABLE_OVERHEAD+tt.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===V.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===V.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let J=i[t];if(J!==null)return J}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>tt.FLAG_NEED_SHIFT,c=e.flag&tt.FLAG_EMPTY_MASK,u=c,l=0;n===10&&(u|=G.EMPTY_END_LINE,l|=G.EMPTY_BEGIN_LINE),n===ea&&(u|=G.EMPTY_END_LINE|G.EMPTY_END_TEXT);let B=(e.flag&tt.FLAG_LAST_WORD)!==0,f=n!==ea&&G.isWordRune(n);u|=f===B?G.EMPTY_NO_WORD_BOUNDARY:G.EMPTY_WORD_BOUNDARY;let m=e.nfaStates;(u&~c&a)!==0&&(m=this.closure(m,u).pcs);let I=[],g=!1,O=$l;for(let J=0;J<m.length;J++){let X=this.prog.getInst(m[J]);X.op===N.MATCH?(g||(g=!0,O=[]),O.push(X.arg)):n!==ea&&N.isRuneOp(X.op)&&X.matchRune(n)&&I.push(X.out)}O.length>1&&O.sort((J,X)=>J-X),s===V.UNANCHORED&&n!==ea&&I.push(this.prog.start);let x=l;g&&(x|=tt.FLAG_MATCH),f&&(x|=tt.FLAG_LAST_WORD);let U=this.makeState(I,x,O);return U===null?null:(i[t]=U,U)}start(e,t){let n=e.context(t),s;if((n&G.EMPTY_BEGIN_TEXT)!==0)s=G.EMPTY_BEGIN_TEXT|G.EMPTY_BEGIN_LINE;else if((n&G.EMPTY_BEGIN_LINE)!==0)s=G.EMPTY_BEGIN_LINE;else{let a=e.step(t),c=a>=0&&G.isWordRune(a>>3);s=(n&G.EMPTY_WORD_BOUNDARY)!==0!==c?tt.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,$l),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,$l),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let c=this.step(e,t,n,s);if(c!==null)return c;if(a.resetPos>=0&&i-a.resetPos<tt.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let u=this.resetCache(e);return u===null?null:(c=this.step(u,t,n,s),c)}run(e,t,n,s,i){let a=e.endPos(),c=this.latin1Class,u=n===V.UNANCHORED,l={resetPos:-1},B=t;for(;B<a;){let f=e.step(B),m=f>>3,I=f&7;if(I===0)break;let g=m<=Q.MAX_LATIN1?c[m]:this.runeClass(m),O=u&&s.next!==null?s.next[g]:null;if(O===null&&(O=this.stepOrReset(s,g,m,n,B,l),O===null))return null;if(s=O,s.isMatch&&i(s,!1))return!0;if(!u&&s.nfaStates.length===0)return!1;B+=I}return s=this.stepOrReset(s,this.numClasses,ea,n,B,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==V.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(c,u)=>{if(n!==V.ANCHOR_BOTH||u)for(let l=0;l<c.matchIDs.length;l++)i.add(c.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((c,u)=>c-u)}},ID=32,TD=500,Yl=256,AD=262144,bD=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(Yl),this.jobArg=new Uint8Array(Yl),this.jobPos=new Int32Array(Yl),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+ID-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==N.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let c=new Int32Array(s);c.set(this.jobPos),this.jobPos=c}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],c=this.jobArg[this.jobLen]===1,u=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,u));){l=!1;let B=r.prog.getInst(a);switch(B.op){case N.FAIL:break;case N.ALT:if(c){c=!1,a=B.arg;continue}else{this.push(r,a,u,!0),a=B.out;continue}case N.ALT_MATCH:{let f=r.prog.getInst(B.out);if(N.isRuneOp(f.op)){this.push(r,B.arg,u,!1),a=B.arg,u=this.end;continue}this.push(r,B.out,this.end,!1),a=B.out;continue}case N.RUNE:{let f=e.step(u);if(f===It.EOF()||!B.matchRune(f>>3))break;u+=f&7,a=B.out;continue}case N.RUNE1:{let f=e.step(u);if(f===It.EOF()||f>>3!==B.runes[0])break;u+=f&7,a=B.out;continue}case N.RUNE_ANY_NOT_NL:{let f=e.step(u);if(f===It.EOF()||f>>3===10)break;u+=f&7,a=B.out;continue}case N.RUNE_ANY:{let f=e.step(u);if(f===It.EOF())break;u+=f&7,a=B.out;continue}case N.CAPTURE:if(c){this.cap[B.arg]=u;break}else{B.arg<this.ncap&&(this.push(r,a,this.cap[B.arg],!0),this.cap[B.arg]=u),a=B.out;continue}case N.EMPTY_WIDTH:{let f=e.context(u);if((B.arg&~f)!==0)break;a=B.out;continue}case N.NOP:a=B.out;continue;case N.MATCH:{if(s===V.ANCHOR_BOTH&&u!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=u);let f=this.matchcap[1];if((f===-1||i&&u>0&&u>f)&&this.matchcap.set(this.cap),!i||u===this.end)return!0;break}case N.LB_WRITE:case N.LB_CHECK:throw new cc("Backtracker cannot evaluate Lookbehind instructions");default:throw new cc("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},sc=[],ic=class Gm{static shouldBacktrack(e){return e.numInst()<=TD}static maxBitStateLen(e){return Gm.shouldBacktrack(e)?Math.floor(AD/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===G.EMPTY_ALL||(s===V.ANCHOR_START||s===V.ANCHOR_BOTH)&&n!==0||(a&G.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let c=sc.length>0?sc.pop():new bD,u=t.endPos();c.reset(e.prog,u,i);let l=!1;if((a&G.EMPTY_BEGIN_TEXT)!==0||s!==V.UNANCHORED)c.ncap>0&&(c.cap[0]=n),c.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let f=-1;for(;n<=u&&f!==0;n+=f){if(e.prefix.length>0){let I=t.index(e,n);if(I<0)break;n+=I}if(c.ncap>0&&(c.cap[0]=n),c.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let m=t.step(n);f=m===It.EOF()?0:m&7}}if(!l)return sc.push(c),null;let B=i===0?[]:G.toArray(c.matchcap.subarray(0,i));return sc.push(c),B}},am=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},vD=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,c=0,u=[],l=[],B=!0,f=-1,m=I=>{let g=I?r:e,O=I?a:c,x=I?t:n;return f>0&&g[O]<=u[f]?!1:(u.push(g[O],g[O+1]),I?a+=2:c+=2,f+=2,l.push(x),!0)};for(;a<s||c<i;)if(c>=i?B=m(!0):a>=s||e[c]<r[a]?B=m(!1):B=m(!0),!B)return null;return{merged:u,next:l}},SD=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new N(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},RD=r=>{let e=new SD(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==N.ALT&&n.op!==N.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==N.ALT&&a.op!==N.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==N.ALT&&a.op!==N.ALT_MATCH))continue;let c=e.inst[n[s]];if(c.op===N.ALT||c.op===N.ALT_MATCH)continue;let u="out",l="arg",B=!1;a.out===t?B=!0:a.arg===t&&(B=!0,u="arg",l="out"),B&&(a[u]=n[s]),n[s]===a[u]&&(n[i]=a[l])}return e},PD=r=>{let e=new am(r.inst.length),t=new am(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=nh.MAX_TABLE_BYTES),c=l=>{let B=r.inst[l];switch(B.op){case N.ALT:case N.ALT_MATCH:{let f=s[B.out],m=s[B.arg];if(f&&m)return!1;if(m){let x=B.out;B.out=B.arg,B.arg=x;let U=f;f=m,m=U}f&&(s[l]=!0,B.op=N.ALT_MATCH);let I=n[B.out]||[],g=n[B.arg]||[];if(!a(I.length+g.length))return!1;let O=vD(I,g,B.out,B.arg);if(!O)return!1;n[l]=new Int32Array(O.merged),B.next=new Uint32Array(O.next);break}case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:if(s[l]=s[B.out],!a(n[B.out]?n[B.out].length:0))return!1;n[l]=n[B.out]?new Int32Array(n[B.out]):new Int32Array(0),B.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(B.out);break;case N.MATCH:case N.FAIL:s[l]=B.op===N.MATCH;break;case N.RUNE:{if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!B.runes||B.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),B.next=new Uint32Array([B.out]);break}let f=[];if(B.runes.length===1&&(B.arg&V.FOLD_CASE)!==0){let m=B.runes[0];f.push(m,m);for(let I=Q.simpleFold(m);I!==m;I=Q.simpleFold(I))f.push(I,I);if(f.sort((I,g)=>I-g),!a(f.length))return!1}else{if(!a(B.runes.length))return!1;for(let m=0;m<B.runes.length;m++)f.push(B.runes[m])}n[l]=new Int32Array(f),B.next=new Uint32Array(Math.floor(f.length/2)+1).fill(B.out),B.op=N.RUNE;break}case N.RUNE1:{if(s[l]=!1,B.next&&B.next.length>0)break;e.insert(B.out);let f=[];if((B.arg&V.FOLD_CASE)!==0){let m=B.runes[0];f.push(m,m);for(let I=Q.simpleFold(m);I!==m;I=Q.simpleFold(I))f.push(I,I);f.sort((I,g)=>I-g)}else f.push(B.runes[0],B.runes[0]);if(!a(f.length))return!1;n[l]=new Int32Array(f),B.next=new Uint32Array(Math.floor(f.length/2)+1).fill(B.out),B.op=N.RUNE;break}case N.RUNE_ANY:if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!a(2))return!1;n[l]=new Int32Array([0,Q.MAX_RUNE]),B.next=new Uint32Array([B.out]);break;case N.RUNE_ANY_NOT_NL:if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,Q.MAX_RUNE]),B.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(B.out)}return!0},u=l=>{let B=[l],f=[0];for(;B.length>0;){let m=B.length-1,I=B[m],g=r.inst[I];if(f[m]===0){if(t.contains(I)){B.pop(),f.pop();continue}t.insert(I)}let O=0;switch(g.op){case N.ALT:case N.ALT_MATCH:O=2;break;case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:O=1}if(f[m]<O){B.push(f[m]===0?g.out:g.arg),f[m]++,f.push(0);continue}if(B.pop(),f.pop(),!c(I))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!u(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},ND=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case N.ALT:case N.ALT_MATCH:case N.RUNE:break;case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:case N.MATCH:case N.FAIL:r.inst[t].next=null;break;case N.RUNE1:case N.RUNE_ANY:case N.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},nh=class rh{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=rh.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==N.EMPTY_WIDTH||(t.arg&G.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===N.ALT||e.inst[i].op===N.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],c=e.inst[a.out].op;switch(a.op){case N.ALT:case N.ALT_MATCH:if(c===N.MATCH||e.inst[a.arg].op===N.MATCH)return null;break;case N.EMPTY_WIDTH:if(c===N.MATCH){if((a.arg&G.EMPTY_END_TEXT)===G.EMPTY_END_TEXT)continue;return null}break;default:if(c===N.MATCH&&n)return null}}let s=RD(e);return s=PD(s),s!==null&&ND(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===N.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let c=new Int32Array(i).fill(-1),u=!1,l=t.step(n),B=l>>3,f=l&7,m=It.EOF(),I=-1,g=0;l!==It.EOF()&&(m=t.step(n+f),m!==It.EOF()&&(I=m>>3,g=m&7));let O=t.context(n),x=a.start,U;for(;;){switch(U=a.inst[x],x=U.out,U.op){case N.MATCH:return s===V.ANCHOR_BOTH&&n!==t.endPos()?null:(u=!0,c.length>0&&(c[0]=0,c[1]=n),i===0?[]:G.toArray(c));case N.RUNE:if(!U.matchRune(B))return null;break;case N.RUNE1:if(B!==U.runes[0])return null;break;case N.RUNE_ANY:break;case N.RUNE_ANY_NOT_NL:if(B===10)return null;break;case N.ALT:case N.ALT_MATCH:x=rh.next(U,B);continue;case N.FAIL:return null;case N.NOP:continue;case N.EMPTY_WIDTH:if((U.arg&~O)!==0)return null;continue;case N.CAPTURE:U.arg<c.length&&(c[U.arg]=n);continue;default:throw new cc("bad inst")}if(f===0)break;n+=f,O=I===-1?t.context(n):G.emptyOpContext(B,I),B=I,f=g,B!==-1&&(m=t.step(n+f),m!==It.EOF()?(I=m>>3,g=m&7):(I=-1,g=0))}return u?i===0?[]:G.toArray(c):null}},A=class ne{static Op=Fm(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=ne.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===M.CODES["-"]?"\\":""}static fromRegexp(e){let t=new ne(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=ne.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=ne.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case ne.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case ne.Op.EMPTY_MATCH:e+="(?:)";break;case ne.Op.STAR:case ne.Op.PLUS:case ne.Op.QUEST:case ne.Op.REPEAT:{let t=this.subs[0];switch(t.op>ne.Op.CAPTURE||t.op===ne.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case ne.Op.STAR:e+="*";break;case ne.Op.PLUS:e+="+";break;case ne.Op.QUEST:e+="?";break;case ne.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&V.NON_GREEDY)!==0&&(e+="?");break}case ne.Op.CONCAT:for(let t of this.subs)t.op===ne.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case ne.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case ne.Op.LITERAL:(this.flags&V.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=G.escapeRune(t);(this.flags&V.FOLD_CASE)!==0&&(e+=")");break;case ne.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case ne.Op.ANY_CHAR:e+="(?s:.)";break;case ne.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case ne.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case ne.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==ne.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case ne.Op.BEGIN_TEXT:e+="\\A";break;case ne.Op.END_TEXT:(this.flags&V.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case ne.Op.BEGIN_LINE:e+="^";break;case ne.Op.END_LINE:e+="$";break;case ne.Op.WORD_BOUNDARY:e+="\\b";break;case ne.Op.NO_WORD_BOUNDARY:e+="\\B";break;case ne.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===Q.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=ne.quoteIfHyphen(n),e+=G.escapeRune(n),n!==s&&(e+="-",e+=ne.quoteIfHyphen(s),e+=G.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=ne.quoteIfHyphen(n),e+=G.escapeRune(n),n!==s&&(e+="-",e+=ne.quoteIfHyphen(s),e+=G.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===ne.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],c=n[i];if(s[i]<0){if(!ne.sameNode(a,c))return!1;s[i]=0}let u=s[i];if(u<ne.comparedSubs(a)){s[i]=u+1,t.push(a.subs[u]),n.push(c.subs[u]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case ne.Op.ALTERNATE:case ne.Op.CONCAT:return e.subs.length;case ne.Op.STAR:case ne.Op.PLUS:case ne.Op.QUEST:case ne.Op.REPEAT:case ne.Op.CAPTURE:case ne.Op.PLB:case ne.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof ne)||e.op!==t.op)return!1;switch(e.op){case ne.Op.END_TEXT:if((e.flags&V.WAS_DOLLAR)!==(t.flags&V.WAS_DOLLAR))return!1;break;case ne.Op.LITERAL:case ne.Op.CHAR_CLASS:if((e.flags&V.FOLD_CASE)!==(t.flags&V.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case ne.Op.ALTERNATE:case ne.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case ne.Op.STAR:case ne.Op.PLUS:case ne.Op.QUEST:if((e.flags&V.NON_GREEDY)!==(t.flags&V.NON_GREEDY))return!1;break;case ne.Op.REPEAT:if((e.flags&V.NON_GREEDY)!==(t.flags&V.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case ne.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case ne.Op.PLB:case ne.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},ah=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},om=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let g of r){let O=0;for(let x=0;x<g.length;x++){let U=O*e+g[x],J=t.get(U);J===void 0&&(J=n.length,t.set(U,J),n.push(O),s.push(g[x]),i.push(i[O]+1),a.push(0)),O=J}a[O]=1}let c=n.length,u=new Int32Array(c-1);for(let g=1;g<c;g++)u[g-1]=g;u.sort((g,O)=>n[g]-n[O]||s[g]-s[O]);let l=new Int32Array(c+1);for(let g=1;g<c;g++)l[n[g]+1]++;for(let g=0;g<c;g++)l[g+1]+=l[g];let B=new Int32Array(c-1);for(let g=0;g<u.length;g++)B[g]=s[u[g]];this.childStart=l,this.childUnit=B,this.childNode=u;let f=new Int32Array(c);for(let g=0;g<c;g++)f[g]=g;f.sort((g,O)=>i[g]-i[O]);let m=new Int32Array(c),I=Uint8Array.from(a);for(let g=1;g<c;g++){let O=f[g],x=n[O];if(x!==0){let U=m[x],J=this.next(U,s[O]);for(;J<0&&U!==0;)U=m[U],J=this.next(U,s[O]);m[O]=J>=0?J:0}I[O]|=I[m[O]]}this.fail=m,this.match=I,this.maxLength=i.reduce((g,O)=>Math.max(g,O),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},OD=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},he=class Ns{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Ns.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new om(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new om(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case Ns.Type.NONE:return!0;case Ns.Type.EXACT:return this.occursFrom(e,t,n);case Ns.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case Ns.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let a=n.at[this.slot];if(a<0||t<=a)return a>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},xD=class Os{static build(e){if(!e)return new he(he.Type.NONE);let t=ah.walk(e,Os.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===he.Type.EXACT||i.allExact)i.slot=n++;else for(let a of i.subs)s.push(a)}return t.slots=n,t}static WALKER={leaf:e=>Os.leaf(e),enter:e=>Os.enter(e),child:(e,t,n)=>Os.child(e,t,n),leave:(e,t)=>Os.leave(e,t)};static leaf(e){if(e.op!==A.Op.LITERAL)return new he(he.Type.NONE);if(e.runes.length===0||(e.flags&V.FOLD_CASE)!==0)return new he(he.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(Q.isUnsearchable(e.runes[s]))return new he(he.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new he(he.Type.EXACT);return n.str=t,n.bytes=G.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case A.Op.CAPTURE:case A.Op.PLUS:return{result:void 0,subs:null,sub:null};case A.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new he(he.Type.NONE)};case A.Op.CONCAT:return{result:void 0,pf:new he(he.Type.AND),subs:[]};case A.Op.ALTERNATE:return{result:void 0,pf:new he(he.Type.OR),subs:[]};default:return{result:new he(he.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===he.Type.AND){if(n.type===he.Type.NONE)return;if(n.type===he.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===he.Type.NONE){t.result=new he(he.Type.NONE);return}if(n.type===he.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===he.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===he.Type.AND){let l=[],B=0;for(let f of i)B+f.cost>he.MAX_SCANS||(l.push(f),B+=f.cost);return l.length===0?new he(he.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=B,n)}if(i.length===0)return new he(he.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,c=0,u=0;for(let l of i)l.type!==he.Type.EXACT?a=!1:u+=l.bytes.length,c+=l.cost;return a?u>he.MAX_AC_UNITS?new he(he.Type.NONE):(n.allExact=!0,n.cost=1,n):c>he.MAX_SCANS?new he(he.Type.NONE):(n.cost=c,n)}},Ut=class{constructor(r=0,e=0){this.head=r,this.tail=e}},kD=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new N(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case N.ALT:case N.ALT_MATCH:e.push(n.out,n.arg);break;case N.MATCH:case N.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===N.NOP||e.op===N.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!N.isRuneOp(e.op)||e.runes.length!==1)return[e.op===N.MATCH,r];for(;N.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&V.FOLD_CASE)===0&&!Q.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===N.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case N.EMPTY_WIDTH:r|=t.arg;break;case N.FAIL:return-1;case N.CAPTURE:case N.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new Ut(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},Ce=class{constructor(r,e){this.sign=r,this.cls=e}},cm=[48,57],um=[9,10,12,13,32,32],lm=[48,57,65,90,95,95,97,122],hm=new Map([["\\d",new Ce(1,cm)],["\\D",new Ce(-1,cm)],["\\s",new Ce(1,um)],["\\S",new Ce(-1,um)],["\\w",new Ce(1,lm)],["\\W",new Ce(-1,lm)]]),Bm=[48,57,65,90,97,122],fm=[65,90,97,122],dm=[0,127],pm=[9,9,32,32],gm=[0,31,127,127],mm=[48,57],Cm=[33,126],Em=[97,122],_m=[32,126],ym=[33,47,58,64,91,96,123,126],wm=[9,13,32,32],Dm=[65,90],Im=[48,57,65,90,95,95,97,122],Tm=[48,57,65,70,97,102],Am=new Map([["[:alnum:]",new Ce(1,Bm)],["[:^alnum:]",new Ce(-1,Bm)],["[:alpha:]",new Ce(1,fm)],["[:^alpha:]",new Ce(-1,fm)],["[:ascii:]",new Ce(1,dm)],["[:^ascii:]",new Ce(-1,dm)],["[:blank:]",new Ce(1,pm)],["[:^blank:]",new Ce(-1,pm)],["[:cntrl:]",new Ce(1,gm)],["[:^cntrl:]",new Ce(-1,gm)],["[:digit:]",new Ce(1,mm)],["[:^digit:]",new Ce(-1,mm)],["[:graph:]",new Ce(1,Cm)],["[:^graph:]",new Ce(-1,Cm)],["[:lower:]",new Ce(1,Em)],["[:^lower:]",new Ce(-1,Em)],["[:print:]",new Ce(1,_m)],["[:^print:]",new Ce(-1,_m)],["[:punct:]",new Ce(1,ym)],["[:^punct:]",new Ce(-1,ym)],["[:space:]",new Ce(1,wm)],["[:^space:]",new Ce(-1,wm)],["[:upper:]",new Ce(1,Dm)],["[:^upper:]",new Ce(-1,Dm)],["[:word:]",new Ce(1,Im)],["[:^word:]",new Ce(-1,Im)],["[:xdigit:]",new Ce(1,Tm)],["[:^xdigit:]",new Ce(-1,Tm)]]),bm=new WeakMap,Zn=class Nr{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,c)=>e[2*a]-e[2*c]||e[2*c+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=G.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=bm.get(e)??Math.max(Nr.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),bm.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||Nr.isClean(this.r,this.len))return this;Nr.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&V.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(Nr.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=Q.MIN_FOLD&&t>=Q.MAX_FOLD)return this.appendRange(e,t);if(t<Q.MIN_FOLD||e>Q.MAX_FOLD)return this.appendRange(e,t);e<Q.MIN_FOLD&&(this.appendRange(e,Q.MIN_FOLD-1),e=Q.MIN_FOLD),t>Q.MAX_FOLD&&(this.appendRange(Q.MAX_FOLD+1,t),t=Q.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=Q.foldOrbits(),a=0,c=n.length;for(;a<c;){let u=a+c>>>1;n[u]<e?a=u+1:c=u}for(;a<n.length&&n[a]<=t;a++)for(let u=s[a];u<s[a+1];u++){let l=i[u];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=Q.MAX_RUNE&&this.appendRange(t,Q.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let c=s;c<=i;c+=a)t<=c-1&&this.appendRange(t,c-1),t=c+1}return t<=Q.MAX_RUNE&&this.appendRange(t,Q.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=Q.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=Q.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Nr().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Nr.charClassToString(this.r,this.len)}},FD=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=G.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},uc=class Z{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new C(new Uint32Array([0,Q.MAX_RUNE,1]));static ASCII_TABLE=new C(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new C(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:Z.ANY_TABLE,fold:Z.ANY_TABLE,sign:1}:e==="Ascii"?{tab:Z.ASCII_TABLE,fold:Z.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Dt.CATEGORIES.get("Cn"),fold:Dt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Dt.CATEGORIES.get("LC"),fold:Dt.FOLD_CATEGORIES.get("LC"),sign:1}:Dt.CATEGORIES.has(e)?{tab:Dt.CATEGORIES.get(e),fold:Dt.FOLD_CATEGORIES.get(e),sign:1}:Dt.SCRIPTS.has(e)?{tab:Dt.SCRIPTS.get(e),fold:Dt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<Q.MIN_FOLD||e>Q.MAX_FOLD)return e;let t=e,n=e;for(e=Q.simpleFold(e);e!==n;e=Q.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===A.Op.EMPTY_MATCH)return null;if(e.op===A.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===A.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new A(A.Op.LITERAL);return n.flags=t,n.runes=G.stringToRunes(e),n}static parse(e,t){return new Z(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=Z.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=Z.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new Ie(Z.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&Q.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==M.CODES._&&!G.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=M.CODES[0]&&e.peek()<=M.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===M.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===A.Op.LITERAL&&e.runes.length===1||e.op===A.Op.CHAR_CLASS||e.op===A.Op.ANY_CHAR_NOT_NL||e.op===A.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case A.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case A.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case A.Op.ANY_CHAR_NOT_NL:return t!==M.CODES[`
`];case A.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case A.Op.ANY_CHAR:break;case A.Op.ANY_CHAR_NOT_NL:Z.matchRune(t,M.CODES[`
`])&&(e.op=A.Op.ANY_CHAR);break;case A.Op.CHAR_CLASS:{let n=new Zn(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===A.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case A.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=A.Op.CHAR_CLASS,e.runes=new Zn().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new Ie(Z.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case M.CODES[1]:case M.CODES[2]:case M.CODES[3]:case M.CODES[4]:case M.CODES[5]:case M.CODES[6]:case M.CODES[7]:if(!e.more()||e.peek()<M.CODES[0]||e.peek()>M.CODES[7])break;case M.CODES[0]:{let s=n-M.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<M.CODES[0]||e.peek()>M.CODES[7]);i++)s=s*8+e.peek()-M.CODES[0],e.skip(1);return s}case M.CODES.x:{if(!e.more())break;if(n=e.pop(),n===M.CODES["{"]){let a=0,c=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===M.CODES["}"])break;let u=G.unhex(n);if(u<0||(c=c*16+u,c>Q.MAX_RUNE))break e;a++}if(a===0)break e;return c}let s=G.unhex(n);if(!e.more())break;n=e.pop();let i=G.unhex(n);if(s<0||i<0)break;return s*16+i}case M.CODES.a:return M.CODES["\x07"];case M.CODES.f:return M.CODES["\f"];case M.CODES.n:return M.CODES[`
`];case M.CODES.r:return M.CODES["\r"];case M.CODES.t:return M.CODES["	"];case M.CODES.v:return M.CODES["\v"];default:if(n<=Q.MAX_ASCII&&!G.isalnum(n))return n}throw new Ie(Z.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new Ie(Z.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?Z.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===A.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new A(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>Z.MAX_RUNES)throw new Ie(Z.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>Z.MAX_SIZE)throw new Ie(Z.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===A.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(Z.MAX_SIZE/this.repeats)?this.repeats=Z.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(Z.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let c=0;c<i.length;c++)t.has(i[c])||(n.push(i[c]),a=!0);a||(n.pop(),t.set(s,Z.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case A.Op.LITERAL:n=e.runes.length;break;case A.Op.PLB:case A.Op.NLB:n=4+t.get(e.subs[0]);break;case A.Op.CAPTURE:case A.Op.STAR:n=2+t.get(e.subs[0]);break;case A.Op.PLUS:case A.Op.QUEST:n=1+t.get(e.subs[0]);break;case A.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case A.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case A.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>Z.MAX_HEIGHT)throw new Ie(Z.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<Z.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,c=!1;for(let u=0;u<i.length;u++){let l=t.get(i[u]);l===void 0?(n.push(i[u]),c=!0):a<1+l&&(a=1+l)}c||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!A.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===A.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~V.FOLD_CASE))return null;e.op=A.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~V.FOLD_CASE}else if(e.op===A.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&Q.simpleFold(e.runes[0])===e.runes[2]&&Q.simpleFold(e.runes[2])===e.runes[0]||e.op===A.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&Q.simpleFold(e.runes[0])===e.runes[1]&&Q.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|V.FOLD_CASE))return null;e.op=A.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|V.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==A.Op.LITERAL||i.op!==A.Op.LITERAL||(s.flags&V.FOLD_CASE)!==(i.flags&V.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(A.Op.LITERAL);return n.flags=t,(t&V.FOLD_CASE)!==0&&(e=Z.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=Z.MAX_GROUP_DEPTH)throw new Ie(Z.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(A.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let c=this.flags;if((c&V.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),c^=V.NON_GREEDY),a!==-1))throw new Ie(Z.ERR_INVALID_REPEAT_OP,i.from(a));let u=this.stack.length;if(u===0)throw new Ie(Z.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[u-1];if(A.isPseudoOp(l.op))throw new Ie(Z.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let B=this.newRegexp(e);if(B.min=t,B.max=n,B.flags=c,B.subs=[l],this.stack[u-1]=B,this.checkLimits(B),e===A.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(B,1e3))throw new Ie(Z.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===A.Op.REPEAT){let c=i.max;if(c===0)continue;if(c<0&&(c=i.min),c>a)return!1;c>0&&(a=Math.trunc(a/c))}for(let c=0;c<i.subs.length;c++)n.push(i.subs[c]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(A.Op.EMPTY_MATCH)):this.repush(this.collapse(e,A.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(A.Op.NO_MATCH)):this.repush(this.collapse(e,A.Op.ALTERNATE))}cleanAlt(e){e.op===A.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!Zn.isClean(e.runes,e.runes.length))&&(e.runes=new Zn(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===Q.MAX_RUNE?(e.runes=new Int32Array(0),e.op=A.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===M.CODES[`
`]-1&&e.runes[2]===M.CODES[`
`]+1&&e.runes[3]===Q.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=A.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===A.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===A.Op.CONCAT&&this.size!==null,s=t===A.Op.CONCAT&&this.height!==null,i=0,a=0,c=0;for(let f of e)c+=f.op===t?f.subs.length:1;let u=new Array(c).fill(null),l=0;for(let f of e)if(f.op===t){f.subs.length>0&&(n&&(i+=this.calcSize(f)),s&&(a=Math.max(a,this.calcHeight(f)-1)));for(let m=0;m<f.subs.length;m++)u[l++]=f.subs[m];this.reuse(f)}else n&&(i+=this.calcSize(f)),s&&(a=Math.max(a,this.calcHeight(f))),u[l++]=f;let B=this.newRegexp(t);return B.subs=u,n&&this.size.set(B,Math.max(1,i)),s&&this.height.set(B,1+a),B}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=Z.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=Z.MAX_HEIGHT)throw new Ie(Z.ERR_NESTING_DEPTH);let l=this.hoist(s,A.Op.ALTERNATE);n=Z.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=Z.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let c=this.alternation(n.alt,a);n=t.pop();let u=this.newRegexp(A.Op.CONCAT);u.subs=[n.prefix,c],n.prefix=null,n.array[n.lenout++]=u}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let u=t[n];if(u.op===A.Op.CONCAT&&u.subs.length>0&&(u=u.subs[0]),u.op===A.Op.LITERAL&&(s=u.runes,i=u.runes.length,a=u.flags&V.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let c=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let u=this.newRegexp(A.Op.LITERAL);u.flags=e.strflags,u.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=u,c=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,c!==null)return e.i++,c}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=Z.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(Z.isCharClass(e.first)||e.first.op===A.Op.REPEAT&&e.first.min===e.first.max&&Z.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let c=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],c),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&Z.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let u=n+1;u<i;u++){let l=e[a],B=e[u];(l.op<B.op||l.op===B.op&&(l.runes!==null?l.runes.length:0)<(B.runes!==null?B.runes.length:0))&&(a=u)}let c=e[n];e[n]=e[a],e[a]=c;for(let u=n+1;u<i;u++)Z.mergeCharClass(e[n],e[u]),this.reuse(e[u]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===A.Op.EMPTY_MATCH&&e[s+1].op===A.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===A.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===A.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=A.Op.EMPTY_MATCH,e.subs=A.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===A.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=A.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===A.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=A.Op.EMPTY_MATCH,e.subs=A.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(A.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&V.LITERAL)!==0)return Z.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new FD(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case M.CODES["("]:if((this.flags&V.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&V.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case M.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case M.CODES[")"]:this.parseRightParen(),s.skip(1);break;case M.CODES["^"]:(this.flags&V.ONE_LINE)!==0?this.op(A.Op.BEGIN_TEXT):this.op(A.Op.BEGIN_LINE),s.skip(1);break;case M.CODES.$:(this.flags&V.ONE_LINE)!==0?this.op(A.Op.END_TEXT).flags|=V.WAS_DOLLAR:this.op(A.Op.END_LINE),s.skip(1);break;case M.CODES["."]:(this.flags&V.DOT_NL)!==0?this.op(A.Op.ANY_CHAR):this.op(A.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case M.CODES["["]:this.parseClass(s);break;case M.CODES["*"]:case M.CODES["+"]:case M.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case M.CODES["*"]:a=A.Op.STAR;break;case M.CODES["+"]:a=A.Op.PLUS;break;case M.CODES["?"]:a=A.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case M.CODES["{"]:{let a=s.pos(),c=Z.parseRepeat(s);if(c<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=c>>16,n=(c&Q.MAX_BMP)<<16>>16,this.repeat(A.Op.REPEAT,t,n,i,s,e);break}case M.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&V.PERL_X)!==0&&s.more())switch(s.pop()){case M.CODES.A:this.op(A.Op.BEGIN_TEXT);break e;case M.CODES.b:this.op(A.Op.WORD_BOUNDARY);break e;case M.CODES.B:this.op(A.Op.NO_WORD_BOUNDARY);break e;case M.CODES.C:throw new Ie(Z.ERR_INVALID_ESCAPE,"\\C");case M.CODES.Q:{let l=s.rest(),B=l.indexOf("\\E");B>=0?(l=l.substring(0,B),s.skipString(l),s.skipString("\\E")):s.skipString(l);let f=0;for(;f<l.length;){let m=l.codePointAt(f);this.literal(m),f+=G.charCount(m)}break e}case M.CODES.z:this.op(A.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let c=this.newRegexp(A.Op.CHAR_CLASS);if(c.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Zn;if(this.parseUnicodeClass(s,l)){c.runes=l.toArray(),this.push(c);break e}}let u=new Zn;if(this.parsePerlClassEscape(s,u)){c.runes=u.toArray(),this.push(c);break e}s.rewindTo(a),this.reuse(c),this.literal(Z.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Ie(Z.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let c=n.charAt(2)==="P"?4:3,u=n.indexOf(">");if(u<0)throw new Ie(Z.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(c,u);if(e.skipString(l),e.skip(c+1),!Z.isValidCaptureName(l))throw new Ie(Z.ERR_INVALID_NAMED_CAPTURE,n.substring(0,u+1));let B=this.leftParen();if(B.cap=++this.numCap,this.namedGroups[l])throw new Ie(Z.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,B.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let c=e.pop();switch(c){case M.CODES.i:s|=V.FOLD_CASE,a=!0;break;case M.CODES.m:s&=~V.ONE_LINE,a=!0;break;case M.CODES.s:s|=V.DOT_NL,a=!0;break;case M.CODES.U:s|=V.NON_GREEDY,a=!0;break;case M.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case M.CODES[":"]:case M.CODES[")"]:if(i<0){if(!a)break e;s=~s}c===M.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new Ie(Z.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(A.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===A.Op.VERTICAL_BAR&&Z.isCharClass(this.stack[e-1])&&Z.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return Z.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===A.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Ie(Z.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==A.Op.LEFT_PAREN)throw new Ie(Z.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(Z.hasCapture(e))throw new Ie(Z.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=A.Op.PLB:t.op=A.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=A.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&V.PERL_X)===0||!e.more()||e.pop()!==M.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=hm.has(s)?hm.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&V.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let a=Am.has(i)?Am.get(i):null;if(a===null)throw new Ie(Z.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&V.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&V.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===M.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new Ie(Z.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==M.CODES["{"])a=G.runeToString(i);else{let B=e.rest(),f=B.indexOf("}");if(f<0)throw e.rewindTo(n),new Ie(Z.ERR_INVALID_CHAR_RANGE,e.rest());a=B.substring(0,f),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===M.CODES["^"]&&(s=0-s,a=a.substring(1));let c=Z.unicodeTable(a);if(c===null)throw new Ie(Z.ERR_INVALID_CHAR_RANGE,e.from(n));c.sign<0&&(s=0-s);let u=c.tab,l=c.fold;if((this.flags&V.FOLD_CASE)===0||l===null)t.appendTableWithSign(u,s);else{let B=new Zn().appendTable(u).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(B),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(A.Op.CHAR_CLASS);n.flags=this.flags;let s=new Zn,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&V.CLASS_NL)===0&&s.appendRange(M.CODES[`
`],M.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==M.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&V.PERL_X)===0&&!a){let B=e.rest();if(B==="-"||!B.startsWith("-]"))throw e.rewindTo(t),new Ie(Z.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let c=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(c)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(c);let u=Z.parseClassChar(e,t),l=u;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=Z.parseClassChar(e,t),l<u)throw new Ie(Z.ERR_INVALID_CHAR_RANGE,e.from(c))}(this.flags&V.FOLD_CASE)===0?s.appendRange(u,l):s.appendFoldedRange(u,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},LD=new Int32Array([0,M.CODES[`
`]-1,M.CODES[`
`]+1,Q.MAX_RUNE]),vm=new Int32Array([0,Q.MAX_RUNE]),ac=class{constructor(r=0,e=new Ut,t=!1){this.i=r,this.out=e,this.nullable=t}},Um=class na{static FIXED_INSTS=2;static compileRegexp(e){let t=new na,n=t.compile(e);return t.prog.patch(n.out,t.newInst(N.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new na;if(e.length===0)return t.prog.start=t.newInst(N.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),c=t.newInst(N.MATCH);t.prog.getInst(c.i).arg=i,t.prog.patch(a.out,c.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(N.ALT),c=t.prog.getInst(a.i);c.out=s,c.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new kD,this.maxInst=uc.MAX_SIZE+na.FIXED_INSTS,this.newInst(N.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new ta(`${uc.ERR_LARGE}: the program needs more than ${this.maxInst-na.FIXED_INSTS} instructions`);return this.prog.addInst(e),new ac(this.prog.numInst()-1,new Ut,!0)}nop(){let e=this.newInst(N.NOP);return e.out=new Ut(e.i<<1,e.i<<1),e}fail(){return new ac}cap(e){let t=this.newInst(N.CAPTURE);return t.out=new Ut(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new ac(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(N.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(N.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new Ut(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new Ut(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(N.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new Ut(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new Ut(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new ac(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(N.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new Ut(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(N.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=V.FOLD_CASE,(e.length!==1||Q.simpleFold(e[0])===e[0])&&(t&=~V.FOLD_CASE),s.arg=t,n.out=new Ut(n.i<<1,n.i<<1),(t&V.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=N.RUNE1:e.length===2&&e[0]===0&&e[1]===Q.MAX_RUNE?s.op=N.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===M.CODES[`
`]-1&&e[2]===M.CODES[`
`]+1&&e[3]===Q.MAX_RUNE&&(s.op=N.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(N.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(vm,0),a=this.star(i,!0),c=this.cat(a,e);this.prog.patch(c.out,s.i);let u=this.newInst(N.LB_CHECK);return this.prog.getInst(u.i).arg=n,this.prog.lbStarts.push(c.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),u.out=new Ut(u.i<<1,u.i<<1),u}compile(e){return ah.walk(e,this.walker)}leaf(e){switch(e.op){case A.Op.NO_MATCH:return this.fail();case A.Op.EMPTY_MATCH:return this.nop();case A.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case A.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case A.Op.ANY_CHAR_NOT_NL:return this.rune(LD,0);case A.Op.ANY_CHAR:return this.rune(vm,0);case A.Op.BEGIN_LINE:return this.empty(G.EMPTY_BEGIN_LINE);case A.Op.END_LINE:return this.empty(G.EMPTY_END_LINE);case A.Op.BEGIN_TEXT:return this.empty(G.EMPTY_BEGIN_TEXT);case A.Op.END_TEXT:return this.empty(G.EMPTY_END_TEXT);case A.Op.WORD_BOUNDARY:return this.empty(G.EMPTY_WORD_BOUNDARY);case A.Op.NO_WORD_BOUNDARY:return this.empty(G.EMPTY_NO_WORD_BOUNDARY);case A.Op.CONCAT:case A.Op.ALTERNATE:return this.nop();default:throw new ta("regexp: unhandled case in compile")}}enter(e){switch(e.op){case A.Op.PLB:case A.Op.NLB:case A.Op.STAR:case A.Op.PLUS:case A.Op.QUEST:return{result:void 0,sub:null};case A.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case A.Op.CONCAT:case A.Op.ALTERNATE:return{result:void 0,f:null};default:throw new ta("regexp: unhandled case in compile")}}child(e,t,n){e.op===A.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===A.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case A.Op.PLB:case A.Op.NLB:return this.lookBehind(t.sub,e.lb);case A.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case A.Op.STAR:return this.star(t.sub,(e.flags&V.NON_GREEDY)!==0);case A.Op.PLUS:return this.plus(t.sub,(e.flags&V.NON_GREEDY)!==0);case A.Op.QUEST:return this.quest(t.sub,(e.flags&V.NON_GREEDY)!==0);case A.Op.CONCAT:case A.Op.ALTERNATE:return t.f;default:throw new ta("regexp: unhandled case in compile")}}},Hm=class pt{static simplify(e){return e===null?null:ah.walk(e,pt.WALKER)}static WALKER={leaf:e=>pt.leaf(e),enter:e=>pt.enter(e),child:(e,t,n,s)=>pt.child(e,t,n,s),leave:(e,t)=>pt.leave(e,t)};static leaf(e){if(e.op===A.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new A(A.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===Q.MAX_RUNE)return new A(A.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===M.CODES[`
`]-1&&e.runes[2]===M.CODES[`
`]+1&&e.runes[3]===Q.MAX_RUNE)return new A(A.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case A.Op.PLB:case A.Op.NLB:case A.Op.CAPTURE:case A.Op.STAR:case A.Op.PLUS:case A.Op.QUEST:return{result:void 0,subs:null,sub:null};case A.Op.CONCAT:case A.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case A.Op.REPEAT:return e.min===0&&e.max===0?{result:new A(A.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===A.Op.CONCAT){if(n.op===A.Op.NO_MATCH){t.result=new A(A.Op.NO_MATCH);return}if(n.op===A.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===A.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===A.Op.NO_MATCH){t.changed=!0;return}if(n.op===A.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case A.Op.PLB:case A.Op.NLB:case A.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=A.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case A.Op.CONCAT:case A.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new A(e.op===A.Op.CONCAT?A.Op.EMPTY_MATCH:A.Op.NO_MATCH);if(n.length===1)return n[0];let s=A.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case A.Op.STAR:case A.Op.PLUS:case A.Op.QUEST:return pt.simplify1(e.op,e.flags,t.sub,e);case A.Op.REPEAT:return pt.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return pt.simplify1(A.Op.STAR,e.flags,t,null);if(e.min===1)return pt.simplify1(A.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(pt.simplify1(A.Op.PLUS,e.flags,t,null)),pt.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=pt.simplify1(A.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=pt.simplify1(A.Op.QUEST,e.flags,pt.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?pt.concat(n):new A(A.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===A.Op.NO_MATCH)return new A(A.Op.NO_MATCH);if(i.op!==A.Op.EMPTY_MATCH){if(i.op===A.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new A(A.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new A(A.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===A.Op.EMPTY_MATCH)return n;if(n.op===A.Op.NO_MATCH)return e===A.Op.PLUS?n:new A(A.Op.EMPTY_MATCH);if(e===n.op&&(t&V.NON_GREEDY)===(n.flags&V.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&V.NON_GREEDY)===(t&V.NON_GREEDY)&&n===s.subs[0])return s;let i=new A(e);return i.flags=t,i.subs=[n],i}},VD=class Or{static initTest(e){let t=Or.compile(e),n=new Or(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return Or.compileImpl(e,V.PERL,!1)}static compilePOSIX(e){return Or.compileImpl(e,V.POSIX,!0)}static compileImpl(e,t,n){let s=uc.parse(e,t),i=s.maxCap(),a=s.namedGroups,c=xD.build(s);s=Hm.simplify(s);let u=Um.compileRegexp(s),l=new Or(e,u,i,n);l.prefilter=c.type===he.Type.NONE?null:c;let[B,f]=u.prefix();return l.prefixComplete=B,l.prefix=f,l.prefixUTF8=G.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return Or.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=nh.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new ih(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,c=e.prefixLength(this);if(n===V.UNANCHORED){let u=e.index(this,t);if(u<0)return null;i=t+u,a=i+c}else if(n===V.ANCHOR_BOTH){if(e.endPos()!==c||e.index(this,0)!==0)return null;i=0,a=c}else if(n===V.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=c}else if(n===V.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,a=t+c}if(i<0)return null;if(s>0){let u=new Int32Array(s).fill(-1);return u[0]=i,u[1]=a,Array.from(u)}return[]}createLookbehindState(){return this.prog.numLb>0?new wD(this.prog):null}createPrefilterState(){return this.prefilter!==null?new OD(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,a=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===V.UNANCHORED&&(t===0||a!==null)&&!this.prefilter.eval(e,t,a))return null;if(this.onepass!==null)return nh.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=ic.maxBitStateLen(this.prog)?ic.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let c=this.dfa.match(e,t,n);if(c!==null)return c?[]:null;if(e.endPos()<=ic.maxBitStateLen(this.prog))return ic.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=Mm.fromRE2(this)),a.init(s);let c=a.match(e,t,n,i)?a.submatches():null;return this.put(a),c}match(e){return this.executeEngine(Ae.fromUTF16(e),0,V.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof Fr||(G.isByteArray(e)?e=kr.utf8(e):e=kr.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}submatches(e,t,n,s,i,a,c=null){let u=e.isUTF16Encoding()?Ae.fromUTF16(e.asCharSequence(),0,n,s):Ae.fromUTF8(e.asBytes(),0,n,s),l=i===V.ANCHOR_BOTH?i:V.ANCHOR_POS;return this.executeEngine(u,t,l,2*a,c)}matchMachineInput(e,t,n,s,i,a=null,c=null){if(t>n)return[!1,null];let u=e.isUTF16Encoding()?Ae.fromUTF16(e.asCharSequence(),0,n):Ae.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(u,t,s,2*i,a,c);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(Ae.fromUTF8(e),0,V.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",c=Ae.fromUTF16(e),u=this.createLookbehindState(),l=this.createPrefilterState(),B=0;for(;i<=e.length;){let f=this.executeEngine(c,i,V.UNANCHORED,2,u,l);if(f===null||f.length===0)break;a+=e.substring(s,f[0]),(f[1]>s||f[0]===0)&&(a+=t(e.substring(f[0],f[1])),B++),s=f[1];let m=c.step(i)&7;if(i+m>f[1]?i+=m:i+1>f[1]?i++:i=f[1],B>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,c=0,u=-1,l=this.createLookbehindState(),B=this.createPrefilterState();for(;c<t&&a<=i;){let f=this.executeEngine(e,a,V.UNANCHORED,this.prog.numCap,l,B);if(f===null||f.length===0)break;let m=!0;if(f[1]===a){f[0]===u&&(m=!1);let I=e.step(a);I<0?a=i+1:a+=I&7}else a=f[1];u=f[1],m&&(s.push(n(this.pad(f))),c++)}return s}findUTF8(e){let t=this.executeEngine(Ae.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(Ae.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(Ae.fromUTF16(e),0,V.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Ae.fromUTF16(e),0,V.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(Ae.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Ae.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(Ae.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(Ae.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(Ae.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(Ae.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(Ae.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(Ae.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(Ae.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(Ae.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(Ae.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(Ae.fromUTF16(e),t);return n.length===0?null:n}},mb=class xr{static UNANCHORED=V.UNANCHORED;static ANCHOR_START=V.ANCHOR_START;static ANCHOR_BOTH=V.ANCHOR_BOTH;constructor(e=xr.UNANCHORED,t=0,n=8388608){if(![xr.UNANCHORED,xr.ANCHOR_START,xr.ANCHOR_BOTH].includes(e))throw new xm("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(G.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:G.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=V.PERL;(t&ut.DISABLE_UNICODE_GROUPS)!==0&&(s&=~V.UNICODE_GROUPS),(t&ut.LOOKBEHINDS)!==0&&(s|=V.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new ta("Cannot add patterns after compile");G.checkPattern(e),e=G.toText(e);let t=e;(this.jsFlags&ut.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&ut.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&ut.MULTILINE)!==0&&(t=`(?m)${t}`);let n=uc.parse(t,this.re2Flags);return this.regexps.push(Hm.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=Um.compileSet(this.regexps),this.dfa=new ih(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=G.isByteArray(e)?Ae.fromUTF8(e):Ae.fromUTF16(e),n=V.UNANCHORED;this.anchor===xr.ANCHOR_START?n=V.ANCHOR_START:this.anchor===xr.ANCHOR_BOTH&&(n=V.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=Mm.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},qm=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],MD=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=Q.MAX_RUNE&&e.push([t,Q.MAX_RUNE]),e},oc=r=>`\\x{${r.toString(16).toUpperCase()}}`,jm=r=>r.map(([e,t])=>e===t?oc(e):`${oc(e)}-${oc(t)}`).join(""),Sm=jm(qm),GD=jm(MD(qm)),UD="[^\\n\\r\\x{2028}\\x{2029}]",HD="unsupported named backreference",Rm="unsupported class set syntax of the v flag",qD=class Sn{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!Sn.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let c=e[a];if(c===":")return s;if(c==="-"&&i)i=!1;else if(c==="s")s=i;else if(c!=="i"&&c!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!G.isString(e))return e;e=G.toText(e);let a="",c=!1,u=e.length;u===0&&(a="(?:)",c=!0);let l=!1,B=0,f=[],m=!1,I=null,g=0;for(;g<u;){let x=e[g];if(x==="\\"){if(g+1<u)switch(x=e[g+1],x){case"\\":a+="\\\\",g+=2;continue;case"c":if(g+2<u){let X=e[g+2].charCodeAt(0);if(X>=65&&X<=90||X>=97&&X<=122){let ae=X%32;a+="\\x",a+=(ae>>4).toString(16).toUpperCase(),a+=(ae&15).toString(16).toUpperCase(),g+=3,c=!0;continue}}a+="c",g+=2,c=!0;continue;case"u":if(g+2<u)if(e[g+2]==="{"){let X=g+3,ae=!1,Te=!1;for(;X<u;){let Y=e[X];if(Y==="}"){Te=!0;break}if(!Sn.isHexadecimal(Y))break;ae=!0,X++}if(Te&&ae){a+="\\x",g+=2,c=!0;continue}}else{let X=Sn.unicodeEscapeAt(e,g);if(X>=0){let ae=X>=55296&&X<=56319?Sn.unicodeEscapeAt(e,g+6):-1;ae>=56320&&ae<=57343?(a+=oc((X-55296<<10)+(ae-56320)+65536),g+=12):(a+="\\x{"+e.substring(g+2,g+6)+"}",g+=6),c=!0;continue}}a+="u",g+=2,c=!0;continue;case"x":{let X=!1;if(g+2<u&&e[g+2]==="{"){let ae=g+3,Te=!1,Y=!1;for(;ae<u;){let w=e[ae];if(w==="}"){Y=!0;break}if(!Sn.isHexadecimal(w))break;Te=!0,ae++}Y&&Te&&(X=!0)}else g+3<u&&Sn.isHexadecimal(e[g+2])&&Sn.isHexadecimal(e[g+3])&&(X=!0);X?(a+="\\x",g+=2):(a+="x",g+=2,c=!0);continue}case"s":case"S":{l?(a+=x==="s"?Sm:GD,g+=2,e[g]==="-"&&!i&&(a+="\\-",g+=1)):(a+=(x==="s"?"[":"[^")+Sm+"]",g+=2),c=!0;continue}case"k":if(!l&&I===null){let X=e[g+2]==="<"?e.indexOf(">",g+3):-1;I=X<0?"\\k":e.substring(g,X+1)}a+="k",g+=2,c=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+x,g+=2;continue;default:{if(x==="q"&&l&&i)throw new Ie(Rm,e.substring(B));let X=e.codePointAt(g+1);if(X>=48&&X<=57||X>=65&&X<=90||X>=97&&X<=122){let ae=G.charCount(X);a+=e.substring(g+1,g+1+ae),g+=ae+1,c=!0}else{a+="\\";let ae=G.charCount(X);a+=e.substring(g+1,g+1+ae),g+=ae+1}continue}}}else if(x==="/"){a+="\\/",g+=1,c=!0;continue}else if(x==="."&&!l&&n&&!s){a+=UD,g+=1,c=!0;continue}else{if(l&&i&&(x==="["||(x==="-"||x==="&")&&e[g+1]===x))throw new Ie(Rm,e.substring(B));if(l&&x==="-"&&e[g+1]==="\\"&&(e[g+2]==="s"||e[g+2]==="S")){a+="\\-",g+=1,c=!0;continue}else if(x==="["){if(!l&&e[g+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",g+=2,c=!0;continue}if(!l&&e[g+1]==="^"&&e[g+2]==="]"){a+="[\\x00-\\x{10FFFF}]",g+=3,c=!0;continue}l||(B=g),l=!0}else if(x==="]")l=!1;else if(!l&&x==="("){if(f.push(s),e[g+1]==="?"){if(e[g+2]==="<"&&g+3<u&&!"=!>)".includes(e[g+3])){m=!0,a+="(?P<",g+=3,c=!0;continue}s=Sn.dotAllInGroup(e,g+2,s)}}else!l&&x===")"&&f.length>0&&(s=f.pop())}let U=e.codePointAt(g),J=G.charCount(U);a+=e.substring(g,g+J),g+=J}if(m&&I!==null)throw new Ie(HD,I);let O=c?a:e;return t.length>0?`(?${t})${O}`:O}},Pm=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},lc=class hn{static CASE_INSENSITIVE=ut.CASE_INSENSITIVE;static DOTALL=ut.DOTALL;static MULTILINE=ut.MULTILINE;static DISABLE_UNICODE_GROUPS=ut.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=ut.LONGEST_MATCH;static LOOKBEHINDS=ut.LOOKBEHINDS;static quote(e){return G.quoteMeta(e)}static quoteReplacement(e,t=!1){return nm.quoteReplacement(e,t)}static translateRegExp(e){return qD.translate(e)}static compile(e,t=0){G.checkPattern(e),G.checkFlags(t),e=G.toText(e);let n=e;(t&hn.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&hn.DOTALL)!==0&&(n=`(?s)${n}`),(t&hn.MULTILINE)!==0&&(n=`(?m)${n}`);let s=V.PERL;(t&hn.DISABLE_UNICODE_GROUPS)!==0&&(s&=~V.UNICODE_GROUPS),(t&hn.LOOKBEHINDS)!==0&&(s|=V.LOOKBEHIND);let i=new hn(e,t);return i.re2Input=VD.compileImpl(n,s,(t&hn.LONGEST_MATCH)!==0),i}static matches(e,t){return hn.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new hn(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return G.isByteArray(e)&&(e=kr.utf8(e)),new nm(this,e)}test(e){return G.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=G.isByteArray(e)?Ae.fromUTF8(e):Ae.fromUTF16(e);return this.re2Input.executeEngine(t,0,V.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?Pm(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:G.typeName(t)}`);let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield Pm(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ei="13.5.0";function RC(r){Ei=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qr=new Yn("@firebase/firestore");function xs(){return qr.logLevel}function $(r,...e){if(qr.logLevel<=de.DEBUG){let t=e.map(cd);qr.debug(`Firestore (${Ei}): ${r}`,...t)}}function Fn(r,...e){if(qr.logLevel<=de.ERROR){let t=e.map(cd);qr.error(`Firestore (${Ei}): ${r}`,...t)}}function Kt(r,...e){if(qr.logLevel<=de.WARN){let t=e.map(cd);qr.warn(`Firestore (${Ei}): ${r}`,...t)}}function cd(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function re(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,PC(r,n,t)}function PC(r,e,t){let n=`FIRESTORE (${Ei}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Fn(n),new Error(n)}function ee(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||PC(e,s,n)}function ue(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jD(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var js=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=jD(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function fe(r,e){return r<e?-1:r>e?1:0}function pa(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return oh(s)===oh(i)?fe(s,i):oh(s)?1:-1}return fe(r.length,e.length)}var KD=55296,JD=57343;function oh(r){let e=r.charCodeAt(0);return e>=KD&&e<=JD}function Ks(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fe=class r{constructor(e,t){this.comparator=e,this.root=t||pn.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,pn.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,pn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ms(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ms(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ms(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ms(this.root,e,this.comparator,!0)}},Ms=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},pn=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw re(43730,{key:this.key,value:this.value});if(this.right.isRed())throw re(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw re(27949);return e+(this.isRed()?0:1)}};pn.EMPTY=null,pn.RED=!0,pn.BLACK=!1;pn.EMPTY=new class{constructor(){this.size=0}get key(){throw re(57766)}get value(){throw re(16141)}get color(){throw re(16727)}get left(){throw re(29726)}get right(){throw re(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new pn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e=class r{constructor(e){this.comparator=e,this.data=new Fe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Ec(this.data.getIterator())}getIteratorFrom(e){return new Ec(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},Ec=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var F={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},q=class extends At{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Js="__name__",_c=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&re(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&re(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return fe(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):pa(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return bn.fromString(e.substring(4,e.length-2))}},ye=class r extends _c{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new q(F.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},zD=/^[_a-zA-Z][_a-zA-Z0-9]*$/,St=class ks extends _c{construct(e,t,n){return new ks(e,t,n)}static isValidIdentifier(e){return zD.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ks.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Js}static keyField(){return new ks([Js])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new q(F.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let c=e[s];if(c==="\\"){if(s+1===e.length)throw new q(F.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new q(F.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,s+=2}else c==="`"?(a=!a,s++):c!=="."||a?(n+=c,s++):(i(),s++)}if(i(),a)throw new q(F.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ks(t)}static emptyPath(){return new ks([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jt=class r{constructor(e){this.fields=e,e.sort(St.comparator)}static empty(){return new r([])}unionWith(e){let t=new $e(St.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ks(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jr(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function pr(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function NC(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function OC(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var se=class r{constructor(e){this.path=e}static fromPath(e){return new r(ye.fromString(e))}static fromName(e){return new r(ye.fromString(e).popFirst(5))}static empty(){return new r(ye.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ye.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ye.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new ye(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xC(r,e,t){if(!t)throw new q(F.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function kC(r,e,t,n){if(e===!0&&n===!0)throw new q(F.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Km(r){if(!se.isDocumentKey(r))throw new q(F.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Jm(r){if(se.isDocumentKey(r))throw new q(F.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Ka(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function Ja(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":re(12329,{type:typeof r})}function Qt(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new q(F.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Ja(r);throw new q(F.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function FC(r,e){if(e<=0)throw new q(F.INVALID_ARGUMENT,`Function ${r}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ue(r,e){let t={typeString:r};return e&&(t.value=e),t}function za(r,e){if(!Ka(r))throw new q(F.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let c=r[n];if(s&&typeof c!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&c!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new q(F.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zm=-62135596800,Wm=1e6,ke=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Wm);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new q(F.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new q(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new q(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<zm)throw new q(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new q(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Wm}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new q(F.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?fe(this.nanoseconds,e.nanoseconds):fe(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(za(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-zm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};ke._jsonSchemaVersion="firestore/timestamp/1.0",ke._jsonSchema={type:Ue("string",ke._jsonSchemaVersion),seconds:Ue("number"),nanoseconds:Ue("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yc=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pe=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new yc("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return fe(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Pe.EMPTY_BYTE_STRING=new Pe("");var WD=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ln(r){if(ee(!!r,39018),typeof r=="string"){let e=0,t=WD.exec(r);if(ee(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Se(r.seconds),nanos:Se(r.nanos)}}function Se(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Zt(r){return typeof r=="string"?Pe.fromBase64String(r):Pe.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var LC="server_timestamp",VC="__type__",MC="__previous_value__",GC="__local_write_time__";function Bu(r){return(r?.mapValue?.fields||{})[VC]?.stringValue===LC}function Wa(r){let e=r.mapValue.fields[MC];return Bu(e)?Wa(e):e}function zs(r){let e=Ln(r.mapValue.fields[GC].timestampValue);return new ke(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dh=class{constructor(e,t,n,s,i,a,c,u,l,B,f,m,I){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=B,this.apiKey=f,this._customHeaders=m,this.grpcFlowControlWindow=I}},wc="(default)",ga=class r{constructor(e,t){this.projectId=e,this.database=t||wc}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===wc}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function UC(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new q(F.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ga(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Me=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,a=new Array(r.C).fill(0);for(let c=0;c<r.C;c++)a[c]=e[c+n];i&&(s+=this.F(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.W(n[i],t),a=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(a&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let c=i-1;c>=0;c--){let u=e[a]*s[c];n[c+a+1]=n[c+a+1]+(u&r.te)&0xffffffffffffffffn,n[c+a]=n[c+a]+(u>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&r.te|e[a+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nt,Gs,ph,pc,gc,oa;Me.C=59,Me.p=646456993,Me.m=-646457032,Me.M=0xccccccccccccd00,Me.oe=0x8000000000000000n,Me.H=2147483648,Me.te=0x00000000ffffffffn,Me._e=0xffffffff00000000n,Me.N=Math.log(10)/Math.log(2),Me.B=1/Math.log(2),Me.q=2147483647,Me.S=0xffffffffn,Me.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Me.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var be=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-Me.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===Xe(r,nt,"f",Gs)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===Xe(r,nt,"f",Gs)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+Xe(r,nt,"m",ph).call(r,this.u)+Xe(r,nt,"m",ph).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=Me.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,Xe(r,nt,"m",oa).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;Xe(r,nt,"m",pc).call(r,e,n);)t[s++]=Xe(r,nt,"m",gc).call(r,e,n++);if(e[n]==="."){let u=++n;for(;Xe(r,nt,"m",pc).call(r,e,n);)t[s++]=Xe(r,nt,"m",gc).call(r,e,n++);i=u-n}if(e[n]==="e"||e[n]==="E"){let u=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let B=n;for(;Xe(r,nt,"m",pc).call(r,e,n);)if(u=10*u+Xe(r,nt,"m",gc).call(r,e,n++),n-B>9)throw new Error("Exponent too large "+e);if(n===B)throw new Error("Invalid number "+e);i+=u*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let c=Me.A(t.slice(0,s),i);return new r(a,c.exponent,c.u,c.l)}};nt=be,ph=function(e){return e.toString(16).padStart(16,"0")},pc=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},gc=function(e,t){return e.codePointAt(t)-48},oa=function(e){return e+Me.q},Gs={value:Number(Me.S)},be.he=new be(!1,0,0n,0n),be.Te=new be(!0,0,0n,0n),be.NaN=new be(!1,Xe(be,nt,"f",Gs),1n<<63n,0n),be.le=new be(!0,Xe(be,nt,"f",Gs),0n,0n),be.Ee=new be(!1,Xe(be,nt,"f",Gs),0n,0n),new be(!0,Xe(be,nt,"m",oa).call(be,63),0n,0n),new be(!1,Xe(be,nt,"m",oa).call(be,0),0n,0n),new be(!0,Xe(be,nt,"m",oa).call(be,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ud=-1;function Qa(r){return r==null}function Ws(r){return r===0&&1/r==-1/0}function QD(r){return typeof r=="number"&&Number.isInteger(r)&&!Ws(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function HC(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fu="__type__",du="__vector__",Kr="value",$D="server_timestamp",ld="__min__",$a="__max__",Bn="__regex__",Qs="pattern",$s="options",Jr="__oid__",gr="__int__",Vn="__decimal128__",Rn="__request_timestamp__",ma="seconds",Ca="increment",Ys="__binary__",Xs={nullValue:"NULL_VALUE"},hc={mapValue:{fields:{__type__:{stringValue:$a}}}},sv={mapValue:{fields:{[fu]:{stringValue:du},[Kr]:{arrayValue:{}}}}},iv={mapValue:{fields:{[ld]:{nullValue:"NULL_VALUE"}}}},av={mapValue:{fields:{[$a]:{nullValue:"NULL_VALUE"}}}},ov={mapValue:{fields:{[Jr]:{stringValue:""}}}},cv={mapValue:{fields:{[Rn]:{mapValue:{fields:{[ma]:{integerValue:0},[Ca]:{integerValue:0}}}}}}},uv={mapValue:{fields:{[Bn]:{mapValue:{fields:{[Qs]:{stringValue:""},[$s]:{stringValue:""}}}}}}},ge,Ht;(Ht=ge||(ge={})).Pe="regexValue",Ht.Ie="bsonObjectIdValue",Ht.Re="int32Value",Ht.Ae="decimal128Value",Ht.Ve="bsonTimestampValue",Ht.de="bsonBinaryValue",Ht.fe="minKeyValue",Ht.me="maxKeyValue",Ht.pe="maxValue",Ht.ge="vectorValue",Ht.ye="serverTimestampValue",Ht.we="regularMapValue";var Qm={[du]:ge.ge,[$a]:ge.pe,[$D]:ge.ye},qC={[Bn]:ge.Pe,[Jr]:ge.Ie,[gr]:ge.Re,[Vn]:ge.Ae,[Rn]:ge.Ve,[Ys]:ge.de,[ld]:ge.fe,[$a]:ge.me},YD=new Set(Object.values(qC)),Rt={booleanValue:!0},st={booleanValue:!1};function Je(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return re(28295,{value:r});switch(Bd(r)){case ge.ye:return 6;case ge.pe:return 9007199254740991;case ge.ge:return 14;case ge.Pe:return 12;case ge.Ie:return 10;case ge.Re:case ge.Ae:return 3;case ge.Ve:return 5;case ge.de:return 8;case ge.fe:return 1;case ge.me:return 16;default:return 15}}function Jt(r,e,t){if(r===e)return!0;let n=Je(r);if(n!==Je(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return zs(r).isEqual(zs(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let c=Ln(i.timestampValue),u=Ln(a.timestampValue);return c.seconds===u.seconds&&c.nanos===u.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return zC(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return Se(i.geoPointValue.latitude)===Se(a.geoPointValue.latitude)&&Se(i.geoPointValue.longitude)===Se(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,c){if(zt(i)&&zt(a))return KC(i,a)===0;if("integerValue"in i&&"integerValue"in a||rr(i)&&rr(a))return _a(i)===_a(a);let u,l;if("doubleValue"in i&&"doubleValue"in a)u=Se(i.doubleValue),l=Se(a.doubleValue);else{if(!c?.be)return!1;u=Se(i.integerValue??i.doubleValue),l=Se(a.integerValue??a.doubleValue)}return u===l?!!c?.Se||Ws(u)===Ws(l):!!(c===void 0||c.xe)&&isNaN(u)&&isNaN(l)})(r,e,t);case 13:return Ks(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>Jt(s,i,t));case 14:case 15:return(function(i,a,c){let u=i.mapValue.fields||{},l=a.mapValue.fields||{};if(jr(u)!==jr(l))return!1;for(let B in u)if(u.hasOwnProperty(B)&&(l[B]===void 0||!Jt(u[B],l[B],c)))return!1;return!0})(r,e,t);case 5:return JC(r,e)===0;case 12:return WC(r,e)===0;case 10:return QC(r,e)===0;default:return re(52216,{left:r})}}function Ea(r,e){return(r.values||[]).find(t=>Jt(t,e))!==void 0}function Pt(r,e){if(r===e)return 0;let t=Je(r),n=Je(e);if(t!==n)return fe(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return fe(r.booleanValue,e.booleanValue);case 3:return ya(r,e);case 4:return Ym(r.timestampValue,e.timestampValue);case 6:return Ym(zs(r),zs(e));case 7:return pa(r.stringValue,e.stringValue);case 8:return zC(r,e);case 9:return(function(i,a){let c=i.split("/"),u=a.split("/");for(let l=0;l<c.length&&l<u.length;l++){let B=fe(c[l],u[l]);if(B!==0)return B}return fe(c.length,u.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let c=fe(Se(i.latitude),Se(a.latitude));return c!==0?c:fe(Se(i.longitude),Se(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return Xm(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let c=i.fields||{},u=a.fields||{},l=c[Kr]?.arrayValue,B=u[Kr]?.arrayValue,f=fe(l?.values?.length||0,B?.values?.length||0);return f!==0?f:Xm(l,B)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===hc.mapValue&&a===hc.mapValue)return 0;if(i===hc.mapValue)return 1;if(a===hc.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),l=a.fields||{},B=Object.keys(l);u.sort(),B.sort();for(let f=0;f<u.length&&f<B.length;++f){let m=pa(u[f],B[f]);if(m!==0)return m;let I=Pt(c[u[f]],l[B[f]]);if(I!==0)return I}return fe(u.length,B.length)})(r.mapValue,e.mapValue);case 5:return JC(r,e);case 12:return WC(r,e);case 10:return QC(r,e);default:throw re(23264,{ve:t})}}function _a(r){let e;return e=rr(r)?r.mapValue.fields[gr].integerValue:r.integerValue||r.doubleValue,Se(e)}function jC(r){return r.mapValue.fields[Vn].stringValue}function ya(r,e){if(zt(r)||zt(e))return KC(r,e);let t=_a(r),n=_a(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:fe(t,n)}function KC(r,e){let t=$m(r),n=$m(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function $m(r){return zt(r)?be.fromString(jC(r)):be.fromNumber(_a(r))}function Ym(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return fe(r,e);let t=Ln(r),n=Ln(e),s=fe(t.seconds,n.seconds);return s!==0?s:fe(t.nanos,n.nanos)}function Xm(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=Pt(t[s],n[s]);if(i!==void 0&&i!==0)return i}return fe(t.length,n.length)}function JC(r,e){let t=r.mapValue.fields?.[Rn].mapValue?.fields?.[ma],n=e.mapValue.fields?.[Rn].mapValue?.fields?.[ma],s=r.mapValue.fields?.[Rn].mapValue?.fields?.[Ca],i=e.mapValue.fields?.[Rn].mapValue?.fields?.[Ca],a=ya(t,n);return a!==0?a:ya(s,i)}function Zm(r){if("bytesValue"in r)return{subtype:0,bytes:Zt(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[Ys],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=Zt(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:Pe.fromUint8Array(a)}}function zC(r,e){let t=Zm(r),n=Zm(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function WC(r,e){let t=r.mapValue.fields,n=t?.[Bn]?.mapValue?.fields?.[Qs]?.stringValue??"",s=t?.[Bn]?.mapValue?.fields?.[$s]?.stringValue??"",i=e.mapValue.fields,a=i?.[Bn]?.mapValue?.fields?.[Qs]?.stringValue??"",c=i?.[Bn]?.mapValue?.fields?.[$s]?.stringValue??"",u=pa(n,a);return u!==0?u:fe(s,c)}function QC(r,e){return pa(r.mapValue.fields?.[Jr]?.stringValue??"",e.mapValue.fields?.[Jr]?.stringValue??"")}function Zs(r){return gh(r)}function gh(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=Ln(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return Zt(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return se.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=gh(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${gh(t.fields[a])}`;return s+"}"})(r.mapValue):re(61005,{value:r})}function Dc(r){switch(Je(r)){case 0:case 2:return 4;case 3:return zt(r)?16:8;case 4:case 11:return 16;case 6:let e=Wa(r);return e?16+Dc(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?Zt(r.bytesValue).approximateByteSize():eC(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+Dc(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return eC(r.mapValue);default:throw re(13486,{value:r})}}function eC(r){let e=0;return pr(r.fields,(t,n)=>{e+=t.length+Dc(n)}),e}function hd(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function fn(r){return!!r&&"integerValue"in r}function dn(r){return!!r&&"doubleValue"in r}function zt(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return jr(e)===1&&e[Vn]&&!!e[Vn].stringValue}function rr(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return jr(e)===1&&e[gr]?.integerValue!==void 0}function Mn(r){return fn(r)||dn(r)||!!r&&rr(r)||!!r&&zt(r)}function ei(r){return!!r&&"arrayValue"in r}function Ft(r){return!!r&&"nullValue"in r}function it(r){return!(!dn(r)||!isNaN(Number(r.doubleValue)))||!(!zt(r)||jC(r)!=="NaN")}function Gr(r){return!!r&&"mapValue"in r}function Bd(r){if(!r.mapValue?.fields)return ge.we;let e=r.mapValue.fields,t=e[fu]?.stringValue;if(t&&Qm[t])return Qm[t];if(jr(e)===1){let n=Object.keys(e);return qC[n[0]]??ge.we}return ge.we}function mh(r){return(r?.mapValue?.fields||{})[fu]?.stringValue===du}function Ch(r){return(r?.mapValue?.fields||{})[Kr]?.arrayValue}function ca(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return pr(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=ca(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ca(r.arrayValue.values[t]);return e}return{...r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ct=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Gr(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ca(t)}setAll(e){let t=St.emptyPath(),n={},s=[];e.forEach((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,n,s),n={},s=[],t=c.popLast()}a?n[c.lastSegment()]=ca(a):s.push(c.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());Gr(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Jt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];Gr(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){pr(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(ca(this.value))}};function $C(r){let e=[];return pr(r.fields,(t,n)=>{let s=new St([t]);if(Gr(n)&&!(function(a){return YD.has(Bd(a))})(n)){let i=$C(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new jt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fd(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ws(e)?"-0":e}}function Us(r){return{integerValue:""+r}}function pu(r,e,t){return QD(e)?Us(e):fd(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ti=class{constructor(){this._=void 0}};function XD(r,e,t){return r instanceof zr?(function(s,i){let a={fields:{[VC]:{stringValue:LC},[GC]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Bu(i)&&(i=Wa(i)),i&&(a.fields[MC]=i),{mapValue:a}})(t,e):r instanceof Wr?XC(r,e):r instanceof Qr?ZC(r,e):r instanceof $r?(function(s,i){let a=YC(s,i),c=tC(a)+tC(s.De);return zt(a)||zt(s.De)?{mapValue:{fields:{[Vn]:{stringValue:c.toString()}}}}:rr(a)?dn(s.De)?{doubleValue:c}:fn(s.De)?{integerValue:c.toString()}:{mapValue:{fields:{[gr]:Us(c)}}}:fn(a)&&(fn(s.De)||rr(s.De))?Us(c):fd(s.serializer,c)})(r,e):r instanceof ni?(function(s,i){return!Mn(i)||it(s.De)?s.De:it(i)?i:ya(s.De,i)<0?s.De:i})(r,e):r instanceof ri?(function(s,i){return!Mn(i)||it(s.De)?s.De:it(i)?i:ya(s.De,i)>0?s.De:i})(r,e):void 0}function ZD(r,e,t){return r instanceof Wr?XC(r,e):r instanceof Qr?ZC(r,e):t}function YC(r,e){return r instanceof $r?Mn(e)?e:{integerValue:0}:null}var zr=class extends ti{},Wr=class extends ti{constructor(e){super(),this.elements=e}};function XC(r,e){let t=eE(e);for(let n of r.elements)t.some(s=>Jt(s,n))||t.push(n);return{arrayValue:{values:t}}}var Qr=class extends ti{constructor(e){super(),this.elements=e}};function ZC(r,e){let t=eE(e);for(let n of r.elements)t=t.filter(s=>!Jt(s,n));return{arrayValue:{values:t}}}var wa=class extends ti{constructor(e,t){super(),this.serializer=e,this.De=t}},$r=class extends wa{},ni=class extends wa{},ri=class extends wa{};function tC(r){return fn(r)?Se(r.integerValue):dn(r)?Se(r.doubleValue):rr(r)?Se(r.mapValue.fields[gr].integerValue):zt(r)?parseFloat(r.mapValue.fields[Vn].stringValue):0}function eE(r){return ei(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eh=class{constructor(e,t){this.field=e,this.transform=t}};function eI(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof Wr&&s instanceof Wr||n instanceof Qr&&s instanceof Qr?Ks(n.elements,s.elements,Jt):n instanceof $r&&s instanceof $r||n instanceof ni&&s instanceof ni||n instanceof ri&&s instanceof ri?Jt(n.De,s.De):n instanceof zr&&s instanceof zr})(r.transform,e.transform)}var _h=class{constructor(e,t){this.version=e,this.transformResults=t}},lt=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function mc(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var si=class{};function tE(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new sr(r.key,lt.none()):new Yr(r.key,r.data,lt.none());{let t=r.data,n=Ct.empty(),s=new $e(St.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new mn(r.key,n,new jt(s.toArray()),lt.none())}}function tI(r,e,t){r instanceof Yr?(function(s,i,a){let c=s.value.clone(),u=rC(s.fieldTransforms,i,a.transformResults);c.setAll(u),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):r instanceof mn?(function(s,i,a){if(!mc(s.precondition,i))return void i.convertToUnknownDocument(a.version);let c=rC(s.fieldTransforms,i,a.transformResults),u=i.data;u.setAll(nE(s)),u.setAll(c),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ua(r,e,t,n){return r instanceof Yr?(function(i,a,c,u){if(!mc(i.precondition,a))return c;let l=i.value.clone(),B=sC(i.fieldTransforms,u,a);return l.setAll(B),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof mn?(function(i,a,c,u){if(!mc(i.precondition,a))return c;let l=sC(i.fieldTransforms,u,a),B=a.data;return B.setAll(nE(i)),B.setAll(l),a.convertToFoundDocument(a.version,B).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))})(r,e,t,n):(function(i,a,c){return mc(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(r,e,t)}function nI(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=YC(n.transform,s||null);i!=null&&(t===null&&(t=Ct.empty()),t.set(n.field,i))}return t||null}function nC(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Ks(n,s,(i,a)=>eI(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var Yr=class extends si{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},mn=class extends si{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function nE(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function rC(r,e,t){let n=new Map;ee(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,c=e.data.field(i.field);n.set(i.field,ZD(a,c,t[s]))}return n}function sC(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,XD(i,a,e))}return n}var sr=class extends si{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Ic=class extends si{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xr=class{constructor(e,t){this.position=e,this.inclusive=t}};function iC(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=se.comparator(se.fromName(a.referenceValue),t.key):n=Pt(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function aC(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Jt(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tc=class{},Ge=class r extends Tc{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new wh(e,t,n):t==="array-contains"?new Th(e,n):t==="in"?new Ah(e,n):t==="not-in"?new bh(e,n):t==="array-contains-any"?new vh(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new Dh(e,n):new Ih(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Pt(t,this.value)):t!==null&&Je(this.value)===Je(t)&&this.matchesComparison(Pt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return re(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Wt=class r extends Tc{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return rE(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function rE(r){return r.op==="and"}function sE(r){return rI(r)&&rE(r)}function rI(r){for(let e of r.filters)if(e instanceof Wt)return!1;return!0}function yh(r){if(r instanceof Ge)return r.field.canonicalString()+r.op.toString()+Zs(r.value);if(sE(r))return r.filters.map(e=>yh(e)).join(",");{let e=r.filters.map(t=>yh(t)).join(",");return`${r.op}(${e})`}}function iE(r,e){return r instanceof Ge?(function(n,s){return s instanceof Ge&&n.op===s.op&&n.field.isEqual(s.field)&&Jt(n.value,s.value)})(r,e):r instanceof Wt?(function(n,s){return s instanceof Wt&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,c)=>i&&iE(a,s.filters[c]),!0):!1})(r,e):void re(19439)}function aE(r){return r instanceof Ge?(function(t){return`${t.field.canonicalString()} ${t.op} ${Zs(t.value)}`})(r):r instanceof Wt?(function(t){return t.op.toString()+" {"+t.getFilters().map(aE).join(" ,")+"}"})(r):"Filter"}var wh=class extends Ge{constructor(e,t,n){super(e,t,n),this.key=se.fromName(n.referenceValue)}matches(e){let t=se.comparator(e.key,this.key);return this.matchesComparison(t)}},Dh=class extends Ge{constructor(e,t){super(e,"in",t),this.keys=oE("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Ih=class extends Ge{constructor(e,t){super(e,"not-in",t),this.keys=oE("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function oE(r,e){return(e.arrayValue?.values||[]).map(t=>se.fromName(t.referenceValue))}var Th=class extends Ge{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return ei(t)&&Ea(t.arrayValue,this.value)}},Ah=class extends Ge{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Ea(this.value.arrayValue,t)}},bh=class extends Ge{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ea(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ea(this.value.arrayValue,t)}},vh=class extends Ge{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!ei(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>Ea(this.value.arrayValue,n))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ir=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function sI(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ce=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new ke(0,0))}static max(){return new r(new ke(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mt=class r{constructor(e,t,n,s,i,a,c){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new r(e,0,ce.min(),ce.min(),ce.min(),Ct.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,ce.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,ce.min(),ce.min(),Ct.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,ce.min(),ce.min(),Ct.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ce.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ct.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ct.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ce.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Da=-1,Ac=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};Ac.UNKNOWN_ID=-1;function iI(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=ce.fromTimestamp(n===1e9?new ke(t+1,0):new ke(t,n));return new Zr(s,se.empty(),e)}function aI(r){return new Zr(r.readTime,r.key,Da)}var Zr=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(ce.min(),se.empty(),Da)}static max(){return new r(ce.max(),se.empty(),Da)}};function oI(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=se.comparator(r.documentKey,e.documentKey),t!==0?t:fe(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sh=class{constructor(e,t=null,n=[],s=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=c,this.Me=null}};function oC(r,e=null,t=[],n=[],s=null,i=null,a=null){return new Sh(r,e,t,n,s,i,a)}function cE(r){let e=ue(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>yh(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),Qa(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Zs(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Zs(n)).join(",")),e.Me=t}return e.Me}function uE(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!sI(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!iE(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!aC(r.startAt,e.startAt)&&aC(r.endAt,e.endAt)}function Lr(r){return!!r.isCorePipeline}function lE(r){return!!r.path&&se.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ar=class{constructor(e,t=null,n=[],s=[],i=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=u,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function cI(r,e,t,n,s,i,a,c){return new ar(r,e,t,n,s,i,a,c)}function Ya(r){return new ar(r)}function cC(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function uI(r){return se.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function dd(r){return r.collectionGroup!==null}function Hs(r){let e=ue(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new $e(St.comparator);return a.filters.forEach(u=>{u.getFlattenedFilters().forEach(l=>{l.isInequality()&&(c=c.add(l.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new ir(i,n))}),t.has(St.keyField().canonicalString())||e.Ne.push(new ir(St.keyField(),n))}return e.Ne}function gn(r){let e=ue(r);return e.Be||(e.Be=lI(e,Hs(r))),e.Be}function lI(r,e){if(r.limitType==="F")return oC(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new ir(s.field,i)});let t=r.endAt?new Xr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Xr(r.startAt.position,r.startAt.inclusive):null;return oC(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function gu(r,e){let t=r.filters.concat([e]);return new ar(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function hE(r,e){let t=r.explicitOrderBy.concat([e]);return new ar(r.path,r.collectionGroup,t,r.filters.slice(),r.limit,r.limitType,r.startAt,r.endAt)}function Ia(r,e,t){return new ar(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function hI(r,e){return uE(gn(r),gn(e))&&r.limitType===e.limitType}function la(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>aE(s)).join(", ")}]`),Qa(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Zs(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Zs(s)).join(",")),`Target(${n})`})(gn(r))}; limitType=${r.limitType})`}function mu(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):se.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of Hs(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,c,u){let l=iC(a,c,u);return a.inclusive?l<=0:l<0})(n.startAt,Hs(n),s)||n.endAt&&!(function(a,c,u){let l=iC(a,c,u);return a.inclusive?l>=0:l>0})(n.endAt,Hs(n),s))})(r,e)}function pd(r){return(e,t)=>{let n=!1;for(let s of Hs(r)){let i=BI(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function BI(r,e,t){let n=r.field.isKeyField()?se.comparator(e.key,t.key):(function(i,a,c){let u=a.data.field(i),l=c.data.field(i);return u!==null&&l!==null?Pt(u,l):re(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return re(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rh=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var je,Ee;function BE(r){switch(r){case F.OK:return re(64938);case F.CANCELLED:case F.UNKNOWN:case F.DEADLINE_EXCEEDED:case F.RESOURCE_EXHAUSTED:case F.INTERNAL:case F.UNAVAILABLE:case F.UNAUTHENTICATED:return!1;case F.INVALID_ARGUMENT:case F.NOT_FOUND:case F.ALREADY_EXISTS:case F.PERMISSION_DENIED:case F.FAILED_PRECONDITION:case F.ABORTED:case F.OUT_OF_RANGE:case F.UNIMPLEMENTED:case F.DATA_LOSS:return!0;default:return re(15467,{code:r})}}function fE(r){if(r===void 0)return Fn("GRPC error has no .code"),F.UNKNOWN;switch(r){case je.OK:return F.OK;case je.CANCELLED:return F.CANCELLED;case je.UNKNOWN:return F.UNKNOWN;case je.DEADLINE_EXCEEDED:return F.DEADLINE_EXCEEDED;case je.RESOURCE_EXHAUSTED:return F.RESOURCE_EXHAUSTED;case je.INTERNAL:return F.INTERNAL;case je.UNAVAILABLE:return F.UNAVAILABLE;case je.UNAUTHENTICATED:return F.UNAUTHENTICATED;case je.INVALID_ARGUMENT:return F.INVALID_ARGUMENT;case je.NOT_FOUND:return F.NOT_FOUND;case je.ALREADY_EXISTS:return F.ALREADY_EXISTS;case je.PERMISSION_DENIED:return F.PERMISSION_DENIED;case je.FAILED_PRECONDITION:return F.FAILED_PRECONDITION;case je.ABORTED:return F.ABORTED;case je.OUT_OF_RANGE:return F.OUT_OF_RANGE;case je.UNIMPLEMENTED:return F.UNIMPLEMENTED;case je.DATA_LOSS:return F.DATA_LOSS;default:return re(39323,{code:r})}}(Ee=je||(je={}))[Ee.OK=0]="OK",Ee[Ee.CANCELLED=1]="CANCELLED",Ee[Ee.UNKNOWN=2]="UNKNOWN",Ee[Ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ee[Ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ee[Ee.NOT_FOUND=5]="NOT_FOUND",Ee[Ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ee[Ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ee[Ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ee[Ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ee[Ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ee[Ee.ABORTED=10]="ABORTED",Ee[Ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ee[Ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ee[Ee.INTERNAL=13]="INTERNAL",Ee[Ee.UNAVAILABLE=14]="UNAVAILABLE",Ee[Ee.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){pr(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return OC(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fI=new Fe(se.comparator);function vt(){return fI}var dE=new Fe(se.comparator);function Fs(...r){let e=dE;for(let t of r)e=e.insert(t.key,t);return e}function pE(r){let e=dE;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function er(){return ha()}function gE(){return ha()}function ha(){return new Gn(r=>r.toString(),(r,e)=>r.isEqual(e))}var dI=new Fe(se.comparator),pI=new $e(se.comparator);function pe(...r){let e=pI;for(let t of r)e=e.add(t);return e}var gI=new $e(fe);function mI(){return gI}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var CI=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EI(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _I=new bn([4294967295,4294967295],0);function uC(r){let e=EI().encode(r),t=new Ul;return t.update(e),new Uint8Array(t.digest())}function lC(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new bn([t,n],0),new bn([s,i],0)]}var Ph=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Vr(`Invalid padding: ${t}`);if(n<0)throw new Vr(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Vr(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Vr(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=bn.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(bn.fromNumber(n)));return s.compare(_I)===1&&(s=new bn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=uC(e),[n,s]=lC(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(c=>a.insert(c)),a}insert(e){if(this.$e===0)return;let t=uC(e),[n,s]=lC(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},Vr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ta=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,Aa.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(ce.min(),s,new Fe(fe),vt(),vt(),pe())}},Aa=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,pe(),pe(),pe())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qs=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},bc=class{constructor(e,t){this.targetId=e,this.Ge=t}},vc=class{constructor(e,t,n=Pe.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},Sc=class{constructor(e){this.targetId=e,this.je=0,this.ze=hC(),this.He=Pe.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=pe(),t=pe(),n=pe();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:re(38017,{changeType:i})}}),new Aa(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=hC()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,ee(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},ia="WatchChangeAggregator",Nh=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=vt(),this.Et=Bc(),this.ht=vt(),this.Tt=Bc(),this.Pt=new Fe(fe)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:re(56790,{state:e.state})}else $(ia,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return Lr(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:lE(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new se(Lr(i)?ye.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,Mt.newNoDocument(a,ce.min()))}else ee(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let c=this.St(e),u=c?this.xt(c,e,a):1;if(u!==0){this.ft(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}CI?.o((function(B,f,m,I,g){let O={localCacheCount:B,existenceFilterCount:f.count,databaseId:m.database,projectId:m.projectId},x=f.unchangedNames;return x&&(O.bloomFilter={applied:g===0,hashCount:x?.hashCount??0,bitmapLength:x?.bits?.bitmap?.length??0,padding:x?.bits?.padding??0,mightContain:U=>I?.mightContain(U)??!1}),O})(a,e.Ge,this.ut.vt(),c,u))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,c;try{a=Zt(n).toUint8Array()}catch(u){if(u instanceof yc)return Kt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Ph(a,s,i)}catch(u){return Kt(u instanceof Vr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.$e===0?null:c}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let c=this.wt(a);if(c){if(i.current&&this.gt(c.target)){let u=Lr(c.target)?ye.fromString(c.target.getPipelineDocuments()[0]):c.target.path,l=new se(u);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,Mt.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=pe();this.Tt.forEach((i,a)=>{let c=!0;a.forEachWhile(u=>{let l=this.wt(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new Ta(e,t,this.Pt,this.lt,this.ht,n);return this.lt=vt(),this.Et=Bc(),this.ht=vt(),this.Tt=Bc(),this.Pt=new Fe(fe),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void $(ia,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),Lr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(Lr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):$(ia,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||($(ia,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new Sc(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new $e(fe),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new $e(fe),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||$(ia,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new Sc(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function Bc(){return new Fe(se.comparator)}function hC(){return new Fe(se.comparator)}var yI={asc:"ASCENDING",desc:"DESCENDING"},wI={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},DI={and:"AND",or:"OR"},Oh=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function xh(r,e){return r.useProto3Json||Qa(e)?e:{value:e}}function Ba(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function gd(r){let e=Ln(r);return new ke(e.seconds,e.nanos)}function kh(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Cc(r,e){return Ba(r,e.toTimestamp())}function Lt(r){return ee(!!r,49232),ce.fromTimestamp(gd(r))}function md(r,e){return Fh(r,e).canonicalString()}function Fh(r,e){let t=(function(s){return new ye(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function mE(r){let e=ye.fromString(r);return ee(DE(e),10190,{key:e.toString()}),e}function ba(r,e){return md(r.databaseId,e.path)}function fa(r,e){let t=mE(e);if(t.get(1)!==r.databaseId.projectId)throw new q(F.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new q(F.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new se(EE(t))}function CE(r,e){return md(r.databaseId,e)}function II(r){let e=mE(r);return e.length===4?ye.emptyPath():EE(e)}function Lh(r){return new ye(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function EE(r){return ee(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function BC(r,e,t){return{name:ba(r,e),fields:t.value.mapValue.fields}}function TI(r,e){return"found"in e?(function(n,s){ee(!!s.found,43571),s.found.name,s.found.updateTime;let i=fa(n,s.found.name),a=Lt(s.found.updateTime),c=s.found.createTime?Lt(s.found.createTime):ce.min(),u=new Ct({mapValue:{fields:s.found.fields}});return Mt.newFoundDocument(i,a,c,u)})(r,e):"missing"in e?(function(n,s){ee(!!s.missing,3894),ee(!!s.readTime,22933);let i=fa(n,s.missing),a=Lt(s.readTime);return Mt.newNoDocument(i,a)})(r,e):re(7234,{result:e})}function AI(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:re(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,B){return l.useProto3Json?(ee(B===void 0||typeof B=="string",58123),Pe.fromBase64String(B||"")):(ee(B===void 0||B instanceof Buffer||B instanceof Uint8Array,16193),Pe.fromUint8Array(B||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(l){let B=l.code===void 0?F.UNKNOWN:fE(l.code);return new q(B,l.message||"")})(a);t=new vc(n,s,i,c||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=fa(r,n.document.name),i=Lt(n.document.updateTime),a=n.document.createTime?Lt(n.document.createTime):ce.min(),c=new Ct({mapValue:{fields:n.document.fields}}),u=Mt.newFoundDocument(s,i,a,c),l=n.targetIds||[],B=n.removedTargetIds||[];t=new qs(l,B,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=fa(r,n.document),i=n.readTime?Lt(n.readTime):ce.min(),a=Mt.newNoDocument(s,i),c=n.removedTargetIds||[];t=new qs([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=fa(r,n.document),i=n.removedTargetIds||[];t=new qs([],i,s,null)}else{if(!("filter"in e))return re(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new Rh(s,i),c=n.targetId;t=new bc(c,a)}}return t}function _E(r,e){let t;if(e instanceof Yr)t={update:BC(r,e.key,e.value)};else if(e instanceof sr)t={delete:ba(r,e.key)};else if(e instanceof mn)t={update:BC(r,e.key,e.data),updateMask:FI(e.fieldMask)};else{if(!(e instanceof Ic))return re(16599,{Lt:e.type});t={verify:ba(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,a){let c=a.transform;if(c instanceof zr)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Wr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Qr)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof $r)return{fieldPath:a.field.canonicalString(),increment:c.De};if(c instanceof ni)return{fieldPath:a.field.canonicalString(),minimum:c.De};if(c instanceof ri)return{fieldPath:a.field.canonicalString(),maximum:c.De};throw re(20930,{transform:a.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Cc(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:re(27497)})(r,e.precondition)),t}function bI(r,e){return r&&r.length>0?(ee(e!==void 0,14353),r.map(t=>(function(s,i){let a=s.updateTime?Lt(s.updateTime):Lt(i);return a.isEqual(ce.min())&&(a=Lt(i)),new _h(a,s.transformResults||[])})(t,e))):[]}function vI(r,e){return{documents:[CE(r,e.path)]}}function SI(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=CE(r,s);let i=(function(l){if(l.length!==0)return wE(Wt.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(B=>(function(m){return{field:Ls(m.field),direction:OI(m.dir)}})(B))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=xh(r,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function RI(r){let e=II(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){ee(n===1,65062);let B=t.from[0];B.allDescendants?s=B.collectionId:e=e.child(B.collectionId)}let i=[];t.where&&(i=(function(f){let m=yE(f);return m instanceof Wt&&sE(m)?m.getFilters():[m]})(t.where));let a=[];t.orderBy&&(a=(function(f){return f.map(m=>(function(g){return new ir(Vs(g.field),(function(x){switch(x){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(g.direction))})(m))})(t.orderBy));let c=null;t.limit&&(c=(function(f){let m;return m=typeof f=="object"?f.value:f,Qa(m)?null:m})(t.limit));let u=null;t.startAt&&(u=(function(f){let m=!!f.before,I=f.values||[];return new Xr(I,m)})(t.startAt));let l=null;return t.endAt&&(l=(function(f){let m=!f.before,I=f.values||[];return new Xr(I,m)})(t.endAt)),cI(e,s,a,i,c,"F",u,l)}function PI(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return re(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function NI(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function yE(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=Vs(t.unaryFilter.field);return Ge.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=Vs(t.unaryFilter.field);return Ge.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Vs(t.unaryFilter.field);return Ge.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Vs(t.unaryFilter.field);return Ge.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return re(61313);default:return re(60726)}})(r):r.fieldFilter!==void 0?(function(t){return Ge.create(Vs(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return re(58110);default:return re(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return Wt.create(t.compositeFilter.filters.map(n=>yE(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return re(1026)}})(t.compositeFilter.op))})(r):re(30097,{filter:r})}function OI(r){return yI[r]}function xI(r){return wI[r]}function kI(r){return DI[r]}function Ls(r){return{fieldPath:r.canonicalString()}}function Vs(r){return St.fromServerFormat(r.fieldPath)}function wE(r){return r instanceof Ge?(function(t){if(t.op==="=="){if(it(t.value))return{unaryFilter:{field:Ls(t.field),op:"IS_NAN"}};if(Ft(t.value))return{unaryFilter:{field:Ls(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(it(t.value))return{unaryFilter:{field:Ls(t.field),op:"IS_NOT_NAN"}};if(Ft(t.value))return{unaryFilter:{field:Ls(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ls(t.field),op:xI(t.op),value:t.value}}})(r):r instanceof Wt?(function(t){let n=t.getFilters().map(s=>wE(s));return n.length===1?n[0]:{compositeFilter:{op:kI(t.op),filters:n}}})(r):re(54877,{filter:r})}function FI(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function DE(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function IE(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function va(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function Rc(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cu(r){return new Oh(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ii=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ai=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var en=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new q(F.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(Pe.fromBase64String(e),t)}catch(n){throw new q(F.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(Pe.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(za(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};en._jsonSchemaVersion="firestore/bytes/1.0",en._jsonSchema={type:Ue("string",en._jsonSchemaVersion),bytes:Ue("string"),subtype:{...Ue("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oi=class{constructor(e){this.stringValue=e,this.value=be.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var or=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new q(F.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new St(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function TE(){return new or(Js)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var es=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nn=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new q(F.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new q(F.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return fe(this._lat,e._lat)||fe(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(za(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};Nn._jsonSchemaVersion="firestore/geoPoint/1.0",Nn._jsonSchema={type:Ue("string",Nn._jsonSchemaVersion),latitude:Ue("number"),longitude:Ue("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ci=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ts=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};ts.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ns=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};ns.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};rt.UNAUTHENTICATED=new rt(null),rt.GOOGLE_CREDENTIALS=new rt("google-credentials-uid"),rt.FIRST_PARTY=new rt("first-party-uid"),rt.MOCK_USER=new rt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tn=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pc=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Nc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(rt.UNAUTHENTICATED))}shutdown(){}},Vh=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Oc=class{constructor(e){this.Qt=e,this.currentUser=rt.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){ee(this.Kt===void 0,42304);let n=this.qt,s=u=>this.qt!==n?(n=this.qt,t(u)):Promise.resolve(),i=new tn;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new tn,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{$("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.Qt.getImmediate({optional:!0});u?c(u):($("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new tn)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?($("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(ee(typeof n.accessToken=="string",31837,{Gt:n}),new Pc(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return ee(e===null||typeof e=="string",2055,{jt:e}),new rt(e)}},Mh=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=rt.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},Gh=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new Mh(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(rt.FIRST_PARTY))}shutdown(){}invalidateToken(){}},xc=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},kc=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,xt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){ee(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return $("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,$("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{$("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):$("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new xc(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(ee(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new xc(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function AE(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uh=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fC="ConnectivityMonitor",Fc=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){$(fC,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){$(fC,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fc=null;function Hh(){return fc===null?fc=(function(){return 268435456+Math.round(2147483648*Math.random())})():fc++,"0x"+fc.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ch="RestConnection",LI={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},qh=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===wc?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=Hh(),c=this.An(e,t.toUriEncodedString());$(ch,`Sending RPC '${e}' ${a}:`,c,n);let u={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(u,s,i);let{host:l}=new URL(c),B=vs(l);return this.dn(e,c,u,n,B).then(f=>($(ch,`Received RPC '${e}' ${a}: `,f),f),f=>{throw Kt(ch,`RPC '${e}' ${a} failed with error: `,f,"url: ",c,"request:",n),f})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ei})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=LI[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jh=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gt="WebChannelConnection",aa=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},Lc=class r extends qh{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=Kl();aa(e,jl.STAT_EVENT,t=>{t.stat===ec.PROXY?$(gt,"STAT_EVENT: detected buffering proxy"):t.stat===ec.NOPROXY&&$(gt,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=Hh();return new Promise((c,u)=>{let l=new Hl;l.setWithCredentials(!0),l.listenOnce(ql.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Zi.NO_ERROR:let f=l.getResponseJson();$(gt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(f)),c(f);break;case Zi.TIMEOUT:$(gt,`RPC '${e}' ${a} timed out`),u(new q(F.DEADLINE_EXCEEDED,"Request time out"));break;case Zi.HTTP_ERROR:let m=l.getStatus();if($(gt,`RPC '${e}' ${a} failed with status:`,m,"response text:",l.getResponseText()),m>0){let I=l.getResponseJson();Array.isArray(I)&&(I=I[0]);let g=I?.error;if(g&&g.status&&g.message){let O=(function(U){let J=U.toLowerCase().replace(/_/g,"-");return Object.values(F).indexOf(J)>=0?J:F.UNKNOWN})(g.status);u(new q(O,g.message))}else u(new q(F.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new q(F.UNAVAILABLE,"Connection failed."));break;default:re(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{$(gt,`RPC '${e}' ${a} completed.`)}});let B=JSON.stringify(s);$(gt,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",B,n,15)})}kn(e,t,n){let s=Hh(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Vn(c.initMessageHeaders,t,n),c.encodeInitMessageHeaders=!0;let l=i.join("");$(gt,`Creating RPC '${e}' stream ${s}: ${l}`,c);let B=a.createWebChannel(l,c);this.Qn(B);let f=!1,m=!1,I=new jh({mn:g=>{m?$(gt,`Not sending because RPC '${e}' stream ${s} is closed:`,g):(f||($(gt,`Opening RPC '${e}' stream ${s} transport.`),B.open(),f=!0),$(gt,`RPC '${e}' stream ${s} sending:`,g),B.send(g))},pn:()=>B.close()});return aa(B,Rs.EventType.OPEN,()=>{m||($(gt,`RPC '${e}' stream ${s} transport opened.`),I.Dn())}),aa(B,Rs.EventType.CLOSE,()=>{m||(m=!0,$(gt,`RPC '${e}' stream ${s} transport closed`),I.Fn(),this.qn(B))}),aa(B,Rs.EventType.ERROR,g=>{m||(m=!0,Kt(gt,`RPC '${e}' stream ${s} transport errored. Name:`,g.name,"Message:",g.message),I.Fn(new q(F.UNAVAILABLE,"The operation could not be completed")))}),aa(B,Rs.EventType.MESSAGE,g=>{if(!m){let O=g.data[0];ee(!!O,16349);let x=O,U=x?.error||x[0]?.error;if(U){$(gt,`RPC '${e}' stream ${s} received error:`,U);let J=U.status,X=(function(Y){let w=je[Y];if(w!==void 0)return fE(w)})(J),ae=U.message;J==="NOT_FOUND"&&ae.includes("database")&&ae.includes("does not exist")&&ae.includes(this.databaseId.database)&&Kt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),X===void 0&&(X=F.INTERNAL,ae="Unknown error status: "+J+" with message "+U.message),m=!0,I.Fn(new q(X,ae)),B.close()}else $(gt,`RPC '${e}' stream ${s} received:`,O),I.On(O)}}),r.Nn(),setTimeout(()=>{I.Cn()},0),I}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Jl()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VI(r){return new Lc(r)}Lc.Bn=!1;var Sa=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&$("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dC="PersistentStream",Vc=class{constructor(e,t,n,s,i,a,c,u){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new Sa(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===F.RESOURCE_EXHAUSTED?(Fn(t.toString()),Fn("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===F.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new q(F.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return $(dC,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():($(dC,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Kh=class extends Vc{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=AI(this.serializer,e),n=(function(i){if(!("targetChange"in i))return ce.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?ce.min():a.readTime?Lt(a.readTime):ce.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=Lh(this.serializer),t.addTarget=(function(i,a){let c,u=a.target;if(c=Lr(u)?{pipelineQuery:NI(i,u)}:lE(u)?{documents:vI(i,u)}:{query:SI(i,u).$t},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=kh(i,a.resumeToken);let l=xh(i,a.expectedCount);l!==null&&(c.expectedCount=l)}else if(a.snapshotVersion.compareTo(ce.min())>0){c.readTime=Ba(i,a.snapshotVersion.toTimestamp());let l=xh(i,a.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let n=PI(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=Lh(this.serializer),t.removeTarget=e,this.Pr(t)}},Jh=class extends Vc{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return ee(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ee(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){ee(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=bI(e.writeResults,e.commitTime),n=Lt(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=Lh(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>_E(this.serializer,n))};this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zh=class{},Wh=class extends zh{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new q(F.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,Fh(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new q(F.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,c])=>this.connection.fn(e,Fh(t,n),s,a,c,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new q(F.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function MI(r,e,t,n){return new Wh(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GI="ComponentProvider",pC=new Map;function UI(r,e,t,n,s){return new dh(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,AE(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gC={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},bE=41943040,qt=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};qt.DEFAULT_COLLECTION_PERCENTILE=10,qt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,qt.DEFAULT=new qt(bE,qt.DEFAULT_COLLECTION_PERCENTILE,qt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),qt.DISABLED=new qt(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ui=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};ui.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var HI="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Qh=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _i(r){if(r.code!==F.FAILED_PRECONDITION||r.message!==HI)throw r;$("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var H=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&re(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(c=>{++s,c.next(()=>{++i,a&&i===s&&t()},u=>n(u))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),c=0;for(let u=0;u<i;u++){let l=u;t(e[l]).next(B=>{a[l]=B,++c,c===i&&n(a)},B=>s(B))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qI(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function yi(r){return r.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mC="LruGarbageCollector",jI=1048576;function CC([r,e],[t,n]){let s=fe(r,t);return s===0?fe(e,n):s}var $h=class{constructor(e){this.ui=e,this.buffer=new $e(CC),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();CC(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},Yh=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){$(mC,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){yi(t)?$(mC,"Ignoring IndexedDB error during garbage collection: ",t):await _i(t)}await this.Ti(3e5)})}},Xh=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return H.resolve(ui.Lr);let n=new $h(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?($("LruGarbageCollector","Garbage collection skipped; disabled"),H.resolve(gC)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?($("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),gC):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,c,u,l,B=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?($("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,a=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(n=f,c=Date.now(),this.removeTargets(e,n,t))).next(f=>(i=f,u=Date.now(),this.removeOrphanedDocuments(e,n))).next(f=>(l=Date.now(),xs()<=de.DEBUG&&$("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-B}ms
	Determined least recently used ${s} in `+(c-a)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${f} documents in `+(l-u)+`ms
Total Duration: ${l-B}ms`),H.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}};function KI(r,e){return new Xh(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vE="firestore.googleapis.com",EC=!0,Mc=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new q(F.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=vE,this.ssl=EC}else this.host=e.host,this.ssl=e.ssl??EC;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=bE;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<jI)throw new q(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(kC("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=AE(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new q(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new q(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new q(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new q(F.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let c of i)if(n[c]!==s[c])return!1;return!0})(this._customHeaders,e._customHeaders)}},Eu=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Mc({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new q(F.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new q(F.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Mc(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Nc;switch(n.type){case"firstParty":return new Gh(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new q(F.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=pC.get(t);n&&($(GI,"Removing Datastore"),pC.delete(t),n.terminate())})(this),Promise.resolve()}};function SE(r,e,t,n={}){r=Qt(r,Eu);let s=vs(e),i=r._getSettings(),a={...i,emulatorOptions:r._getEmulatorOptions()},c=`${e}:${t}`;s&&Dl(`https://${c}`),i.host!==vE&&i.host!==c&&Kt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...i,host:c,ssl:s,emulatorOptions:n};if(!Tn(u,a)&&(r._setSettings(u),n.mockUserToken)){let l,B;if(typeof n.mockUserToken=="string")l=n.mockUserToken,B=rt.MOCK_USER;else{l=Tg(n.mockUserToken,r._app?.options.projectId);let f=n.mockUserToken.sub||n.mockUserToken.user_id;if(!f)throw new q(F.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");B=new rt(f)}r._authCredentials=new Vh(new Pc(l,B))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Un=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},He=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new On(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(za(t,r._jsonSchema))return new r(e,n||null,new se(ye.fromString(t.referencePath)))}};He._jsonSchemaVersion="firestore/documentReference/1.0",He._jsonSchema={type:Ue("string",He._jsonSchemaVersion),referencePath:Ue("string")};var On=class r extends Un{constructor(e,t,n){super(e,t,Ya(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new He(this.firestore,null,new se(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function mr(r,e,...t){if(r=xe(r),xC("collection","path",e),r instanceof Eu){let n=ye.fromString(e,...t);return Jm(n),new On(r,null,n)}{if(!(r instanceof He||r instanceof On))throw new q(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ye.fromString(e,...t));return Jm(n),new On(r.firestore,null,n)}}function at(r,e,...t){if(r=xe(r),arguments.length===1&&(e=js.newId()),xC("doc","path",e),r instanceof Eu){let n=ye.fromString(e,...t);return Km(n),new He(r,null,new se(n))}{if(!(r instanceof He||r instanceof On))throw new q(F.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ye.fromString(e,...t));return Km(n),new He(r.firestore,r instanceof On?r.converter:null,new se(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var li=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vt=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(za(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new q(F.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Vt._jsonSchemaVersion="firestore/vectorValue/1.0",Vt._jsonSchema={type:Ue("string",Vt._jsonSchemaVersion),vectorValues:Ue("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JI=/^__.*__$/,Zh=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new mn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Yr(e,this.data,t,this.fieldTransforms)}},Gc=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new mn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function RE(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw re(40011,{dataSource:r})}}var eB=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Hc(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(RE(this.dataSource)&&JI.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},tB=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Cu(e)}createContext(e,t,n,s=!1){return new eB({dataSource:e,methodName:t,targetDoc:n,path:St.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Xa(r){let e=r._freezeSettings(),t=Cu(r._databaseId);return new tB(r._databaseId,!!e.ignoreUndefinedProperties,t)}function _u(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);_d("Data must be an object, but it was:",a,n);let c=NE(n,a),u,l;if(i.merge)u=new jt(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let B=[];for(let f of i.mergeFields){let m=Hn(e,f,t);if(!a.contains(m))throw new q(F.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);kE(B,m)||B.push(m)}u=new jt(B),l=a.fieldTransforms.filter(f=>u.covers(f.field))}else u=null,l=a.fieldTransforms;return new Zh(new Ct(c),u,l)}var Uc=class r extends es{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};var nB=class r extends es{_toFieldTransform(e){return new Eh(e.path,new zr)}isEqual(e){return e instanceof r}};function Cd(r,e,t,n){let s=r.createContext(1,e,t);_d("Data must be an object, but it was:",s,n);let i=[],a=Ct.empty();pr(n,(u,l)=>{let B=yd(e,u,t);l=xe(l);let f=s.childContextForFieldPath(B);if(l instanceof Uc)i.push(B);else{let m=cr(l,f);m!=null&&(i.push(B),a.set(B,m))}});let c=new jt(i);return new Gc(a,c,s.fieldTransforms)}function Ed(r,e,t,n,s,i){let a=r.createContext(1,e,t),c=[Hn(e,n,t)],u=[s];if(i.length%2!=0)throw new q(F.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(Hn(e,i[m])),u.push(i[m+1]);let l=[],B=Ct.empty();for(let m=c.length-1;m>=0;--m)if(!kE(l,c[m])){let I=c[m],g=u[m];g=xe(g);let O=a.childContextForFieldPath(I);if(g instanceof Uc)l.push(I);else{let x=cr(g,O);x!=null&&(l.push(I),B.set(I,x))}}let f=new jt(l);return new Gc(B,f,a.fieldTransforms)}function PE(r,e,t,n=!1){return cr(t,r.createContext(n?4:3,e))}function cr(r,e,t){if(xE(r=xe(r)))return _d("Unsupported field value:",e,r),NE(r,e);if(r instanceof es)return(function(s,i){if(!RE(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],c=0;for(let u of s){let l=cr(u,i.childContextForArray(c));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),c++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=xe(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return pu(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let c=ke.fromDate(s);return{timestampValue:Ba(i.serializer,c)}}if(s instanceof ke){let c=new ke(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Ba(i.serializer,c)}}if(OE(s)){let c=ke.fromInstant(s),u=new ke(c.seconds,1e3*Math.floor(c.nanoseconds/1e3));return{timestampValue:Ba(i.serializer,u)}}if(s instanceof Nn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof en)return s.subtype===0?{bytesValue:kh(i.serializer,s._byteString)}:(function(u,l){let B=l.toUint8Array(),f=new Uint8Array(B.length+1);return f[0]=l.subtype,f.set(B,1),{mapValue:{fields:{[Ys]:{bytesValue:kh(u,Pe.fromUint8Array(f))}}}}})(i.serializer,s);if(s instanceof He){let c=i.databaseId,u=s.firestore._databaseId;if(!u.isEqual(c))throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${c.projectId}/${c.database}`);return{referenceValue:md(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Vt)return(function(u,l){let B=u instanceof Vt?u.toArray():u;return{mapValue:{fields:{[fu]:{stringValue:du},[Kr]:{arrayValue:{values:B.map(m=>{if(typeof m!="number")throw l.createError("VectorValues must only contain numeric values.");return fd(l.serializer,m)})}}}}}})(s,i);if(s instanceof li)return(function(u){return{mapValue:{fields:{[Bn]:{mapValue:{fields:{[Qs]:{stringValue:u.pattern},[$s]:{stringValue:u.options}}}}}}}})(s);if(s instanceof ii)return(function(u){return{mapValue:{fields:{[Jr]:{stringValue:u.value}}}}})(s);if(s instanceof ci)return(function(u){return{mapValue:{fields:{[gr]:Us(u.value)}}}})(s);if(s instanceof oi)return(function(u){return{mapValue:{fields:{[Vn]:{stringValue:u.stringValue}}}}})(s);if(s instanceof ai)return(function(u){return{mapValue:{fields:{[Rn]:{mapValue:{fields:{[ma]:Us(u.seconds),[Ca]:Us(u.increment)}}}}}}})(s);if(s instanceof ns)return(function(){return{mapValue:{fields:{[ld]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof ts)return(function(){return{mapValue:{fields:{[$a]:{nullValue:"NULL_VALUE"}}}}})();if(IE(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${Ja(s)}`)})(r,e)}function NE(r,e){let t={};return OC(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):pr(r,(n,s)=>{let i=cr(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function OE(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function xE(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof ke||r instanceof Nn||r instanceof en||r instanceof He||r instanceof es||r instanceof Vt||r instanceof ns||r instanceof ts||r instanceof ci||r instanceof oi||r instanceof li||r instanceof ii||r instanceof ai||OE(r)||IE(r))}function _d(r,e,t){if(!xE(t)||!Ka(t)){let n=Ja(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function Hn(r,e,t){if((e=xe(e))instanceof or)return e._internalPath;if(typeof e=="string")return yd(r,e);throw Hc("Field path arguments must be of type string or ",r,!1,void 0,t)}var zI=new RegExp("[~\\*/\\[\\]]");function yd(r,e,t){if(e.search(zI)>=0)throw Hc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new or(...e.split("."))._internalPath}catch{throw Hc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Hc(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${n}`),a&&(u+=` in document ${s}`),u+=")"),new q(F.INVALID_ARGUMENT,c+r+u)}function kE(r,e){return r.some(t=>t.isEqual(e))}function WI(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Et=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=Ct.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],c;i.nestedOptions&&Ka(a)?c={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(c=cr(a,t)??void 0),c&&n.set(St.fromServerFormat(i.serverName),c)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(NC(n,(a,c)=>[St.fromServerFormat(c),a!==void 0?cr(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QI(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Ka(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function rn(){return new nB("serverTimestamp")}function FE(r){return new Vt(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K(r){let e;return r instanceof Cn?r:(e=Ka(r)?XI(r):r instanceof Array?ZI(r):LE(r,void 0),e)}function uh(r){if(r instanceof Cn)return r;if(r instanceof Vt)return Ra(r);if(Array.isArray(r))return Ra(FE(r));throw new Error("Unsupported value: "+typeof r)}function yu(r){return HC(r)?$I(r):K(r)}var Cn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new L("add",[this,K(e)],"add")}asBoolean(){if(this instanceof ur)return this;if(this instanceof hi)return new jc(this);if(this instanceof rs)return new iB(this);if(this instanceof L)return new qc(this);throw new q("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new L("subtract",[this,K(e)],"subtract")}multiply(e){return new L("multiply",[this,K(e)],"multiply")}divide(e){return new L("divide",[this,K(e)],"divide")}mod(e){return new L("mod",[this,K(e)],"mod")}equal(e){return new L("equal",[this,K(e)],"equal").asBoolean()}notEqual(e){return new L("not_equal",[this,K(e)],"notEqual").asBoolean()}lessThan(e){return new L("less_than",[this,K(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new L("less_than_or_equal",[this,K(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new L("greater_than",[this,K(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new L("greater_than_or_equal",[this,K(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>K(s));return new L("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new L("array_contains",[this,K(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new Mr(e.map(K),"arrayContainsAll"):e;return new L("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new Mr(e.map(K),"arrayContainsAny"):e;return new L("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new L("array_reverse",[this])}arrayLength(){return new L("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new Mr(e.map(K),"equalAny"):e;return new L("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new Mr(e.map(K),"notEqualAny"):e;return new L("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new L("exists",[this],"exists").asBoolean()}charLength(){return new L("char_length",[this],"charLength")}like(e){return new L("like",[this,K(e)],"like").asBoolean()}regexContains(e){return new L("regex_contains",[this,K(e)],"regexContains").asBoolean()}regexFind(e){return new L("regex_find",[this,K(e)],"regexFind")}regexFindAll(e){return new L("regex_find_all",[this,K(e)],"regexFindAll")}regexMatch(e){return new L("regex_match",[this,K(e)],"regexMatch").asBoolean()}stringContains(e){return new L("string_contains",[this,K(e)],"stringContains").asBoolean()}startsWith(e){return new L("starts_with",[this,K(e)],"startsWith").asBoolean()}endsWith(e){return new L("ends_with",[this,K(e)],"endsWith").asBoolean()}toLower(){return new L("to_lower",[this],"toLower")}toUpper(){return new L("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(K(e)),new L("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(K(e)),new L("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(K(e)),new L("rtrim",t,"rtrim")}type(){return new L("type",[this])}isType(e){return new L("is_type",[this,Ra(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(K);return new L("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new L("string_index_of",[this,K(e)],"stringIndexOf")}stringRepeat(e){return new L("string_repeat",[this,K(e)],"stringRepeat")}stringReplaceAll(e,t){return new L("string_replace_all",[this,K(e),K(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new L("string_replace_one",[this,K(e),K(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(K);return new L("concat",[this,...n],"concat")}reverse(){return new L("reverse",[this],"reverse")}arrayFilter(e,t){return new L("array_filter",[this,K(e),t],"arrayFilter")}arrayTransform(e,t){return new L("array_transform",[this,K(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new L("array_transform",[this,K(e),K(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,K(e)];return t!==void 0&&n.push(K(t)),new L("array_slice",n,"arraySlice")}arrayFirst(){return new L("array_first",[this],"arrayFirst")}arrayFirstN(e){return new L("array_first_n",[this,K(e)],"arrayFirstN")}arrayLast(){return new L("array_last",[this],"arrayLast")}arrayLastN(e){return new L("array_last_n",[this,K(e)],"arrayLastN")}arrayMaximum(){return new L("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new L("maximum_n",[this,K(e)],"arrayMaximumN")}arrayMinimum(){return new L("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new L("minimum_n",[this,K(e)],"arrayMinimumN")}arrayIndexOf(e){return new L("array_index_of",[this,K(e),K("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new L("array_index_of",[this,K(e),K("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new L("array_index_of_all",[this,K(e)],"arrayIndexOfAll")}byteLength(){return new L("byte_length",[this],"byteLength")}ceil(){return new L("ceil",[this])}floor(){return new L("floor",[this])}abs(){return new L("abs",[this])}exp(){return new L("exp",[this])}mapGet(e){return new L("map_get",[this,Ra(e)],"mapGet")}mapSet(e,t,...n){let s=[this,K(e),K(t),...n.map(K)];return new L("map_set",s,"mapSet")}mapKeys(){return new L("map_keys",[this],"mapKeys")}mapValues(){return new L("map_values",[this],"mapValues")}mapEntries(){return new L("map_entries",[this],"mapEntries")}getField(e){return new L("get_field",[this,K(e)],"get_field")}count(){return kt._create("count",[this],"count")}sum(){return kt._create("sum",[this],"sum")}average(){return kt._create("average",[this],"average")}minimum(){return kt._create("minimum",[this],"minimum")}maximum(){return kt._create("maximum",[this],"maximum")}first(){return kt._create("first",[this],"first")}last(){return kt._create("last",[this],"last")}arrayAgg(){return kt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return kt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return kt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new L("maximum",[this,...n.map(K)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new L("minimum",[this,...n.map(K)],"minimum")}vectorLength(){return new L("vector_length",[this],"vectorLength")}cosineDistance(e){return new L("cosine_distance",[this,uh(e)],"cosineDistance")}dotProduct(e){return new L("dot_product",[this,uh(e)],"dotProduct")}euclideanDistance(e){return new L("euclidean_distance",[this,uh(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new L("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new L("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new L("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new L("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new L("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new L("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new L("timestamp_add",[this,K(e),K(t)],"timestampAdd")}timestampSubtract(e,t){return new L("timestamp_subtract",[this,K(e),K(t)],"timestampSubtract")}timestampDiff(e,t){return new L("timestamp_diff",[this,yu(e),K(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,K(e)];return t&&n.push(K(t)),new L("timestamp_extract",n,"timestampExtract")}documentId(){return new L("document_id",[this],"documentId")}parent(){return new L("parent",[this],"parent")}substring(e,t){let n=K(e);return new L("substring",t===void 0?[this,n]:[this,n,K(t)],"substring")}arrayGet(e){return new L("array_get",[this,K(e)],"arrayGet")}isError(){return new L("is_error",[this],"isError").asBoolean()}ifError(e){let t=new L("if_error",[this,K(e)],"ifError");return e instanceof ur?t.asBoolean():t}isAbsent(){return new L("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new L("map_remove",[this,K(e)],"mapRemove")}mapMerge(e,...t){let n=K(e),s=t.map(K);return new L("map_merge",[this,n,...s],"mapMerge")}pow(e){return new L("pow",[this,K(e)])}trunc(e){return e===void 0?new L("trunc",[this]):new L("trunc",[this,K(e)],"trunc")}round(e){return e===void 0?new L("round",[this]):new L("round",[this,K(e)],"round")}collectionId(){return new L("collection_id",[this])}length(){return new L("length",[this])}ln(){return new L("ln",[this])}sqrt(){return new L("sqrt",[this])}stringReverse(){return new L("string_reverse",[this])}ifAbsent(e){return new L("if_absent",[this,K(e)],"ifAbsent")}ifNull(e){return new L("if_null",[this,K(e)],"ifNull")}coalesce(e,...t){return new L("coalesce",[this,K(e),...t.map(K)],"coalesce")}join(e){return new L("join",[this,K(e)],"join")}log10(){return new L("log10",[this])}arraySum(){return new L("sum",[this])}split(e){return new L("split",[this,K(e)])}timestampTruncate(e,t){let n=[this,K(e)];return t&&n.push(K(t)),new L("timestamp_trunc",n)}ascending(){return eT(this)}descending(){return tT(this)}as(e){return new sB(this,e,"as")}},kt=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new rB(this,e,"as")}over(e){return new oB(this.name,this.params,new aB(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},rB=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},sB=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},Mr=class extends Cn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},rs=class extends Cn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new L("geo_distance",[this,K(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function $I(r){return YI(r,"field")}function YI(r,e){return new rs(typeof r=="string"?Js===r?TE()._internalPath:Hn("field",r):r._internalPath,e)}var hi=class r extends Cn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return ee(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,QI(this._protoValue)||(this._protoValue=cr(this.value,e))}};function Ra(r,e){return LE(r,"constant")}function LE(r,e){let t=new hi(r,e);return typeof r=="boolean"?new jc(t):t}var L=class extends Cn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new Et({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},ur=class r extends Cn{get _methodName(){return this._expr._methodName}countIf(){return kt._create("count_if",[this],"countIf")}not(){return new L("not",[this],"not").asBoolean()}conditional(e,t){return new L("conditional",[this,e,t],"conditional")}ifError(e){let t=K(e),n=new L("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},qc=class extends ur{constructor(e){super(),this._expr=e,this.expressionType="Function"}},jc=class extends ur{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},iB=class extends ur{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function XI(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(Ra(n)),t.push(K(s))}return new L("map",t,"map")}function ZI(r){return(function(t,n){return new L("array",t.map(s=>K(s)),n)})(r,"array")}function eT(r){return new Kc(yu(r),"ascending","ascending")}function tT(r){return new Kc(yu(r),"descending","descending")}var Kc=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Rc(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function lh(r){return r instanceof Cn}var aB=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(yu),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(lh(t.preceding)&&t.preceding._readUserData(e),lh(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=Rc(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return pu(e,t);if(HC(t))return Rc(t);if(lh(t))return t._toProto(e);throw new q("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},oB=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new cB(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},cB=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},Jc=class extends Tt{get _name(){return"add_fields"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[va(e,this.fields)]}}_readUserData(e){super._readUserData(e),lr(this.fields,e)}};var zc=class extends Tt{get _name(){return"aggregate"}get _optionsUtil(){return new Et({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[va(e,this.accumulators),va(e,this.groups)]}}_readUserData(e){super._readUserData(e),lr(this.groups,e),lr(this.accumulators,e)}},Wc=class extends Tt{get _name(){return"distinct"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[va(e,this.groups)]}}_readUserData(e){super._readUserData(e),lr(this.groups,e)}},Bi=class extends Tt{get _name(){return"collection"}get _optionsUtil(){return new Et({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=nT(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},fi=class extends Tt{get _name(){return"collection_group"}get _optionsUtil(){return new Et({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Pa=class extends Tt{get _name(){return"database"}get _optionsUtil(){return new Et({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Na=class extends Tt{get _name(){return"documents"}get _optionsUtil(){return new Et({})}constructor(e,t){if(super(t),!e||e.length===0)throw new q(F.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new q(F.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Oa=class extends Tt{get _name(){return"where"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),lr(this.condition,e)}};var ss=class extends Tt{get _name(){return"limit"}get _optionsUtil(){return new Et({})}constructor(e,t){ee(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[pu(e,this.limit)]}}},Qc=class extends Tt{get _name(){return"offset"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[pu(e,this.offset)]}}},uB=class extends Tt{get _name(){return"select"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[va(e,this.selections)]}}_readUserData(e){super._readUserData(e),lr(this.selections,e)}},xa=class extends Tt{get _name(){return"sort"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),lr(this.orderings,e)}};var lB=class r extends Tt{get _name(){return"replace_with"}get _optionsUtil(){return new Et({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Rc(r.Si)]}}_readUserData(e){super._readUserData(e),lr(this.map,e)}};lB.Si="full_replace";function nT(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function lr(r,e){return WI(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
var mt=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return wu(this)}getPipelineCollectionGroup(){return wd(this)}getPipelineCollectionId(){return rT(this)}getPipelineDocuments(){return hB(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==Wc.name&&s._name!==zc.name||(n="keyless"),s._name===uB.name&&n==="exact"&&(n="augmented"),s._name===Jc.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return tr(this)}};function tr(r){let e=r.stages[0];return e instanceof Bi||e instanceof fi||e instanceof Pa||e instanceof Na?e._name:"unknown"}function wu(r){if(tr(r)==="collection")return r.stages[0].gi}function wd(r){if(tr(r)==="collection_group")return r.stages[0].collectionId}function rT(r){switch(tr(r)){case"collection":return ye.fromString(wu(r)).lastSegment();case"collection_group":return wd(r);default:return}}function hB(r){if(tr(r)==="documents")return r.stages[0].yi}var v=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",Xs)}static newValue(e){return Ft(e)?new r("NULL",Xs):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):fn(e)?new r("INT",e):dn(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):ei(e)?new r("ARRAY",e):mh(e)?new r("VECTOR",e):Gr(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function da(r){if(!r.Li())return r.value}function VE(r){return r instanceof ur?r._expr:r}function oe(r){if((r=VE(r))instanceof rs)return new BB(r);if(r instanceof hi)return new fB(r);if(r instanceof Mr)return new dB(r);if(r instanceof L){if(r.name==="add")return new pB(r);if(r.name==="subtract")return new gB(r);if(r.name==="multiply")return new mB(r);if(r.name==="divide")return new CB(r);if(r.name==="mod")return new EB(r);if(r.name==="and")return new _B(r);if(r.name==="equal")return new OB(r);if(r.name==="not_equal")return new xB(r);if(r.name==="less_than")return new kB(r);if(r.name==="less_than_or_equal")return new FB(r);if(r.name==="greater_than")return new LB(r);if(r.name==="greater_than_or_equal")return new VB(r);if(r.name==="array_concat")return new MB(r);if(r.name==="array_reverse")return new GB(r);if(r.name==="array_contains")return new UB(r);if(r.name==="array_contains_all")return new HB(r);if(r.name==="array_contains_any")return new qB(r);if(r.name==="array_length")return new jB(r);if(r.name==="array_element")return new KB(r);if(r.name==="equal_any")return new $c(r);if(r.name==="not_equal_any")return new DB(r);if(r.name==="is_nan")return new IB(r);if(r.name==="is_not_nan")return new TB(r);if(r.name==="is_null")return new AB(r);if(r.name==="is_not_null")return new bB(r);if(r.name==="is_error")return new vB(r);if(r.name==="exists")return new SB(r);if(r.name==="not")return new di(r);if(r.name==="or")return new yB(r);if(r.name==="xor")return new wB(r);if(r.name==="conditional")return new RB(r);if(r.name==="maximum")return new PB(r);if(r.name==="minimum")return new NB(r);if(r.name==="reverse")return new JB(r);if(r.name==="replace_first")return new zB(r);if(r.name==="replace_all")return new WB(r);if(r.name==="char_length")return new QB(r);if(r.name==="byte_length")return new $B(r);if(r.name==="like")return new YB(r);if(r.name==="regex_contains")return new XB(r);if(r.name==="regex_match")return new ZB(r);if(r.name==="string_contains")return new ef(r);if(r.name==="starts_with")return new tf(r);if(r.name==="ends_with")return new nf(r);if(r.name==="to_lower")return new rf(r);if(r.name==="to_upper")return new sf(r);if(r.name==="trim")return new af(r);if(r.name==="string_concat")return new of(r);if(r.name==="map_get")return new cf(r);if(r.name==="cosine_distance")return new uf(r);if(r.name==="dot_product")return new lf(r);if(r.name==="euclidean_distance")return new hf(r);if(r.name==="vector_length")return new Bf(r);if(r.name==="unix_micros_to_timestamp")return new ff(r);if(r.name==="timestamp_to_unix_micros")return new gf(r);if(r.name==="unix_millis_to_timestamp")return new df(r);if(r.name==="timestamp_to_unix_millis")return new mf(r);if(r.name==="unix_seconds_to_timestamp")return new pf(r);if(r.name==="timestamp_to_unix_seconds")return new Cf(r);if(r.name==="timestamp_add")return new Ef(r);if(r.name==="timestamp_subtract")return new _f(r)}throw new Error(`Unknown Expr : ${r}`)}var BB=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Js)return v.newValue({referenceValue:ba(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return v.newValue({timestampValue:Cc(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return v.newValue({timestampValue:Cc(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?Bu(n)?v.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Cc(i.serializer,ce.fromTimestamp(zs(a)))};if(i.serverTimestampBehavior==="previous"){let c=Wa(a);if(c)return c}return{nullValue:"NULL_VALUE"}})(e,n)):v.newValue(n):v.Ni()}},fB=class{constructor(e){this.expr=e}evaluate(e,t){return v.newValue(this.expr._getValue())}},dB=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>oe(s).evaluate(e,t));return n.some(s=>s.Li())?v.Mi():v.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function ht(r){return dn(r)?Number(r.doubleValue):Number(r.integerValue)}function En(r){return BigInt(r.integerValue)}var sT=BigInt("0x7fffffffffffffff"),iT=-BigInt("0x8000000000000000"),is=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length>=2,24778);let n=oe(this.expr.params[0]).evaluate(e,t),s=oe(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let c=oe(a).evaluate(e,t);i=this.Ui(i,c)}return i}Ui(e,t){if(e.Li()||t.Li())return v.Mi();if(e.$i()||t.$i())return v.Bi();let n=e.value,s=t.value;if(!dn(n)&&!fn(n)||!dn(s)&&!fn(s))return v.Mi();if(dn(n)||dn(s)){let i=this.ki(n,s);return i?v.newValue(i):v.Mi()}if(fn(n)&&fn(s)){let i=this.Qi(n,s);return i===void 0?v.Mi():typeof i=="number"?v.newValue({doubleValue:i}):i<iT||i>sT?v.Mi():v.newValue({integerValue:`${i}`})}return v.Mi()}};function qn(r,e){return Je(r)!==Je(e)?"TYPE_MISMATCH":it(r)||it(e)?"NOT_EQ":Ft(r)&&Ft(e)?"EQ":Ft(r)||Ft(e)?"NULL":ei(r)&&ei(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let c=n.values[a],u=s.values[a];switch(qn(c,u)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:re(44609,{qi:c,Ki:u})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):mh(r)&&mh(e)||Gr(r)&&Gr(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(jr(i)!==jr(a))return"NOT_EQ";let c=!1;for(let u in i)if(i.hasOwnProperty(u)){if(a[u]===void 0)return"NOT_EQ";switch(qn(i[u],a[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":c=!0}}return c?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return Jt(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var pB=class extends is{Qi(e,t){return En(e)+En(t)}ki(e,t){return{doubleValue:ht(e)+ht(t)}}},gB=class extends is{constructor(e){super(e),this.expr=e}Qi(e,t){return En(e)-En(t)}ki(e,t){return{doubleValue:ht(e)-ht(t)}}},mB=class extends is{constructor(e){super(e),this.expr=e}Qi(e,t){return En(e)*En(t)}ki(e,t){return{doubleValue:ht(e)*ht(t)}}},CB=class extends is{constructor(e){super(e),this.expr=e}Qi(e,t){let n=En(t);if(n!==BigInt(0))return En(e)/n}ki(e,t){let n=ht(t);return n===0?{doubleValue:Ws(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:ht(e)/n}}},EB=class extends is{constructor(e){super(e),this.expr=e}Qi(e,t){let n=En(t);if(n!==BigInt(0))return En(e)%n}ki(e,t){let n=ht(t);if(n!==0)return{doubleValue:ht(e)%n}}},_B=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=oe(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return v.newValue(st);break;case"NULL":s=!0;break;default:n=!0}}return n?v.Mi():s?v.Bi():v.newValue(Rt)}},di=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,9634);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return v.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return v.Bi();default:return v.Mi()}}},yB=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=oe(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return v.newValue(Rt);break;case"NULL":s=!0;break;default:n=!0}}return n?v.Mi():s?v.Bi():v.newValue(st)}},wB=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=oe(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return v.Mi()}}return s?v.Bi():v.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},$c=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,55094);let n=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return v.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();for(let a of i.value?.arrayValue?.values??[])switch(Ft(s.value)&&Ft(a)?"EQ":qn(s.value,a)){case"EQ":return v.newValue(Rt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:re(44608,{value:s.value,candidate:a})}return n?v.Bi():v.newValue(st)}},DB=class{constructor(e){this.expr=e}evaluate(e,t){return new di(new L("not",[new L("equal_any",this.expr.params)])).evaluate(e,t)}},IB=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,23322);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return v.newValue(st);case"DOUBLE":return v.newValue({booleanValue:isNaN(ht(n.value))});case"NULL":return v.Bi();default:return v.Mi()}}},TB=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,50406),new di(new L("not",[new L("is_nan",this.expr.params)])).evaluate(e,t)}},AB=class{constructor(e){this.expr=e}evaluate(e,t){switch(ee(this.expr.params.length===1,23123),oe(this.expr.params[0]).evaluate(e,t).type){case"NULL":return v.newValue(Rt);case"UNSET":case"ERROR":return v.Mi();default:return v.newValue(st)}}},bB=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,23167),new di(new L("not",[new L("is_null",this.expr.params)])).evaluate(e,t)}},vB=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,5228),oe(this.expr.params[0]).evaluate(e,t).type==="ERROR"?v.newValue(Rt):v.newValue(st)}},SB=class{constructor(e){this.expr=e}evaluate(e,t){switch(ee(this.expr.params.length===1,6877),oe(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return v.Mi();case"UNSET":return v.newValue(st);default:return v.newValue(Rt)}}},RB=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===3,11706);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?oe(this.expr.params[1]).evaluate(e,t):oe(this.expr.params[2]).evaluate(e,t);case"NULL":return oe(this.expr.params[2]).evaluate(e,t);default:return v.Mi()}}},PB=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>oe(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Pt(i.value,s.value)>0?i:s}return s===void 0?v.Bi():s}},NB=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>oe(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Pt(i.value,s.value)<0?i:s}return s===void 0?v.Bi():s}},hr=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return v.Mi()}let s=oe(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return v.Mi()}return this.Wi(n,s)}},OB=class extends hr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return v.newValue(Rt);if(e.$i()||t.$i()||it(e.value)||it(t.value)||Je(e.value)!==Je(t.value))return v.newValue(st);switch(qn(e.value,t.value)){case"EQ":return v.newValue(Rt);case"NOT_EQ":return v.newValue(st);case"NULL":return v.Bi();default:re(44615,{left:e,right:t})}}},xB=class extends hr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(qn(e.value,t.value)){case"EQ":return v.newValue(st);case"NOT_EQ":case"TYPE_MISMATCH":return v.newValue(Rt);case"NULL":return v.Bi();default:re(44614,{left:e,right:t})}}},kB=class extends hr{constructor(e){super(e),this.expr=e}Wi(e,t){return Je(e.value)!==Je(t.value)||it(e.value)||it(t.value)?v.newValue(st):v.newValue({booleanValue:Pt(e.value,t.value)<0})}},FB=class extends hr{constructor(e){super(e),this.expr=e}Wi(e,t){return Je(e.value)!==Je(t.value)||it(e.value)||it(t.value)?v.newValue(st):qn(e.value,t.value)==="EQ"?v.newValue(Rt):v.newValue({booleanValue:Pt(e.value,t.value)<0})}},LB=class extends hr{constructor(e){super(e),this.expr=e}Wi(e,t){return Je(e.value)!==Je(t.value)||it(e.value)||it(t.value)?v.newValue(st):v.newValue({booleanValue:Pt(e.value,t.value)>0})}},VB=class extends hr{constructor(e){super(e),this.expr=e}Wi(e,t){return Je(e.value)!==Je(t.value)||it(e.value)||it(t.value)?v.newValue(st):qn(e.value,t.value)==="EQ"?v.newValue(Rt):v.newValue({booleanValue:Pt(e.value,t.value)>0})}},MB=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},GB=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,216);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return v.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return v.newValue({arrayValue:{values:[...s].reverse()}})}default:return v.Mi()}}},UB=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===2,52884),new $c(new L("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},HB=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,1392);let n=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();let a=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of a){let l=!1;n=!1;for(let B of c){switch(Ft(u)&&Ft(B)?"EQ":qn(u,B)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:re(44613,{value:B,search:u})}if(l)break}if(!l)return v.newValue(st)}return v.newValue(Rt)}},qB=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,2680);let n=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();let a=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of c)for(let l of a)switch(Ft(u)&&Ft(l)?"EQ":qn(u,l)){case"EQ":return v.newValue(Rt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:re(60403,{value:u,search:l})}return n?v.Bi():v.newValue(st)}},jB=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,38605);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return v.Bi();case"ARRAY":return v.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return v.Mi()}}},KB=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},JB=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,1508);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return v.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=Pe.fromBase64String(s).toUint8Array();return i.reverse(),v.newValue({bytesValue:Pe.fromUint8Array(i).toBase64()})}return v.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,c=>c.segment).reverse();return v.newValue({stringValue:a.join("")})}default:return v.Mi()}}},zB=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},WB=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},QB=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,19400);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return v.Bi();case"STRING":{let s=(function(a){let c=0;for(let u=0;u<a.length;u++){let l=a.codePointAt(u);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let B=a.codePointAt(u+1);B!==void 0&&B>=56320&&B<=57343?(c+=1,u++):c+=1}else c+=1;else c+=1;else{if(!(l<=1114111))return;c+=1,u++}}return c})(n.value.stringValue);return s===void 0?v.Mi():v.newValue({integerValue:s})}default:return v.Mi()}}},$B=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,8486);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?v.newValue({integerValue:Pe.fromBase64String(s).toUint8Array().length}):v.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let c=0;for(let u=0;u<a.length;u++){let l=a.codePointAt(u);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let B=a.codePointAt(u+1);if(B===void 0||!(B>=56320&&B<=57343))return;c+=4,u++}}else if(l<=127)c+=1;else if(l<=2047)c+=2;else if(l<=65535)c+=3;else{if(!(l<=1114111))return;c+=4,u++}}return c})(n.value?.stringValue);return s===void 0?v.Mi():v.newValue({integerValue:s})}case"NULL":return v.Bi();default:return v.Mi()}}},Br=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return v.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return v.Mi()}return n?v.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},YB=class extends Br{Gi(e,t){try{let n=(function(a){let c="";for(let u=0;u<a.length;u++){let l=a.charAt(u);switch(l){case"_":c+=".";break;case"%":c+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":c+="\\"+l;break;default:c+=l}}return"^"+c+"$"})(t),s=lc.compile(n);return v.newValue({booleanValue:s.matches(e)})}catch(n){return Kt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),v.Mi()}}},XB=class extends Br{Gi(e,t){try{let n=lc.compile(t);return v.newValue({booleanValue:n.test(e)})}catch{return Kt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),v.Mi()}}},ZB=class extends Br{Gi(e,t){try{return v.newValue({booleanValue:lc.compile(t).matches(e)})}catch{return Kt(`Invalid regex pattern found in regex_match: ${t}, returning error`),v.Mi()}}},ef=class extends Br{Gi(e,t){return v.newValue({booleanValue:e.includes(t)})}},tf=class extends Br{Gi(e,t){return v.newValue({booleanValue:e.startsWith(t)})}},nf=class extends Br{Gi(e,t){return v.newValue({booleanValue:e.endsWith(t)})}},rf=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,29079);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return v.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return v.Bi();default:return v.Mi()}}},sf=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,60487);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return v.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return v.Bi();default:return v.Mi()}}},af=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,28544);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return v.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return v.Bi();default:return v.Mi()}}},of=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>oe(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return v.Mi()}return i?v.Bi():v.newValue({stringValue:s})}},cf=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,4483);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return v.Ni();case"MAP":break;default:return v.Mi()}let s=oe(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return v.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?v.Ni():v.newValue(i)}},ka=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return v.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();let a=Ch(s.value),c=Ch(i.value);if(a===void 0||c===void 0||a.values?.length!==c.values?.length)return v.Mi();let u=this.ji(a,c);return u===void 0||isNaN(u)?v.Mi():v.newValue({doubleValue:u})}},uf=class extends ka{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,c=0;for(let l=0;l<n.length;l++){if(!Mn(n[l])||!Mn(s[l]))return;let B=ht(n[l]),f=ht(s[l]);i+=B*f,a+=B*B,c+=f*f}let u=Math.sqrt(a)*Math.sqrt(c);if(u!==0)return 1-Math.max(-1,Math.min(1,i/u))}},lf=class extends ka{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!Mn(n[a])||!Mn(s[a]))return;i+=ht(n[a])*ht(s[a])}return i}},hf=class extends ka{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!Mn(n[a])||!Mn(s[a]))return;let c=ht(n[a]),u=ht(s[a]);i+=Math.pow(c-u,2)}return Math.sqrt(i)}},Bf=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,39044);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=Ch(n.value);return v.newValue({integerValue:s?.values?.length??0})}case"NULL":return v.Bi();default:return v.Mi()}}},Fa=BigInt(-62135596800),La=BigInt(253402300799),Yc=BigInt(1e3),nr=BigInt(1e6),aT=Fa*Yc,oT=La*Yc+BigInt(999),cT=Fa*nr,uT=La*nr+BigInt(999999);function Dd(r){return r>=cT&&r<=uT}function ME(r){return r>=Fa&&r<=La}function Va(r,e){let t=BigInt(r);return!(t<Fa||t>La)&&!(e<0||e>=1e9)&&(t!==Fa||e===0)&&!(t===La&&e>999999999)}function GE(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function Id(r){return BigInt(r.seconds)*nr+BigInt(Math.trunc(r.nanoseconds/1e3))}var Ma=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return v.Bi();default:return v.Mi()}}},ff=class extends Ma{toTimestamp(e){if(!Dd(e))return v.Mi();let t=Number(e/nr),n=Number(e%nr*BigInt(1e3)),s=GE(t,n);return t=s.seconds,n=s.nanos,Va(t,n)?v.newValue({timestampValue:{seconds:t,nanos:n}}):v.Mi()}},df=class extends Ma{toTimestamp(e){if(!(function(a){return a>=aT&&a<=oT})(e))return v.Mi();let t=Number(e/Yc),n=Number(e%Yc*BigInt(1e6)),s=GE(t,n);return t=s.seconds,n=s.nanos,Va(t,n)?v.newValue({timestampValue:{seconds:t,nanos:n}}):v.Mi()}},pf=class extends Ma{toTimestamp(e){if(!ME(e))return v.Mi();let t=Number(e);return v.newValue({timestampValue:{seconds:t,nanos:0}})}},Ga=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=oe(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return v.Bi();default:return v.Mi()}let s=gd(n.value.timestampValue);return Va(s.seconds,s.nanoseconds)?this.zi(s):v.Mi()}},gf=class extends Ga{zi(e){let t=Id(e);return Dd(t)?v.newValue({integerValue:`${t.toString()}`}):v.Mi()}},mf=class extends Ga{zi(e){let t=Id(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?v.newValue({integerValue:n.toString()}):v.newValue({integerValue:(n-BigInt(1)).toString()})}},Cf=class extends Ga{zi(e){let t=BigInt(e.seconds);return ME(t)?v.newValue({integerValue:t.toString()}):v.Mi()}},Xc=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=oe(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return v.Mi()}let i=oe(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(J){switch(J){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return v.Mi();break;case"NULL":n=!0;break;default:return v.Mi()}let c=oe(this.expr.params[2]).evaluate(e,t);switch(c.type){case"INT":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();let u=BigInt(c.value.integerValue),l;try{switch(a){case"microsecond":l=u;break;case"millisecond":l=u*BigInt(1e3);break;case"second":l=u*BigInt(1e6);break;case"minute":l=u*BigInt(6e7);break;case"hour":l=u*BigInt(36e8);break;case"day":l=u*BigInt(864e8);break;default:return v.Mi()}if(a!=="microsecond"&&u!==BigInt(0)&&l/u!==BigInt(this.Hi(a)))return v.Mi()}catch(U){return Kt(`Error during timestamp arithmetic: ${U}`),v.Mi()}let B=gd(s.value.timestampValue);if(!Va(B.seconds,B.nanoseconds))return v.Mi();let f=Id(B),m=this.Ji(f,l);if(!Dd(m))return v.Mi();let I=Number(m/nr),g=m%nr,O=Number((g<0?g+nr:g)*BigInt(1e3)),x=g<0?I-1:I;return Va(x,O)?v.newValue({timestampValue:{seconds:x,nanos:O}}):v.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Ef=class extends Xc{Ji(e,t){return e+t}},_f=class extends Xc{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ua(r){if((r=VE(r))instanceof rs)return`fld(${r.fieldName})`;if(r instanceof hi)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof He?`ref(${t.path})`:t instanceof Vt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof L)return`fn(${r.name},[${r.params.map(Ua).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Ua).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function lT(r){if(r instanceof Jc)return`${r._name}(${dc(r.fields)})`;if(r instanceof zc){let e=`${r._name}(${dc(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${dc(r.groups)})`),e}if(r instanceof Wc)return`${r._name}(${dc(r.groups)})`;if(r instanceof Bi)return`${r._name}(${r.gi})`;if(r instanceof fi)return`${r._name}(${r.collectionId})`;if(r instanceof Pa)return`${r._name}()`;if(r instanceof Na)return`${r._name}(${r.yi.sort()})`;if(r instanceof Oa)return`${r._name}(${Ua(r.condition)})`;if(r instanceof ss)return`${r._name}(${r.limit})`;if(r instanceof xa)return`${r._name}(${(function(t){return t.map(n=>`${Ua(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function dc(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Ua(t)}`).join(",")}`}function xn(r){return r.stages.map(e=>lT(e)).join("|")}function UE(r,e){return xn(r)===xn(e)}function Qe(r){return r instanceof mt}function _C(r){return Qe(r)?xn(r):la(r)}function HE(r){return Qe(r)?xn(r):(function(t){return`${cE(gn(t))}|lt:${t.limitType}`})(r)}function Du(r,e){return r instanceof mt&&e instanceof mt?UE(r,e):!(r instanceof mt&&!(e instanceof mt)||!(r instanceof mt)&&e instanceof mt)&&hI(r,e)}function qE(r){return Lr(r)?xn(r):cE(r)}function jE(r,e){return r instanceof mt&&e instanceof mt?UE(r,e):!(r instanceof mt&&!(e instanceof mt)||!(r instanceof mt)&&e instanceof mt)&&uE(r,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yf=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&tI(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=ua(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=ua(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=gE();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,c=this.applyToLocalView(a,i.mutatedFields);c=t.has(s.key)?null:c;let u=tE(a,c);u!==null&&n.set(s.key,u),a.isValidDocument()||a.convertToNoDocument(ce.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),pe())}isEqual(e){return this.batchId===e.batchId&&Ks(this.mutations,e.mutations,(t,n)=>nC(t,n))&&Ks(this.baseMutations,e.baseMutations,(t,n)=>nC(t,n))}},wf=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){ee(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return dI})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var KE="";function hT(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=yC(e)),e=BT(r.get(t),e);return yC(e)}function BT(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case KE:t+="";break;default:t+=i}}return t}function yC(r){return r+KE+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fT="remoteDocuments",JE="owner";var zE="mutationQueues";var WE="mutations";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var QE="documentMutations",dT="remoteDocumentsV14";var $E="remoteDocumentGlobal";var YE="targets";var XE="targetDocuments";var ZE="targetGlobal",e_="collectionParents";var t_="clientMetadata";var n_="bundles";var r_="namedQueries";var pT="indexConfiguration";var gT="indexState";var mT="indexEntries";var s_="documentOverlays";var CT="globals";var ET=[zE,WE,QE,fT,YE,JE,ZE,XE,t_,$E,e_,n_,r_],hv=[...ET,s_],_T=[zE,WE,QE,dT,YE,JE,ZE,XE,t_,$E,e_,n_,r_,s_],yT=_T,wT=[...yT,pT,gT,mT];var Bv=[...wT,CT];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Df=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pi=class r{constructor(e,t,n,s,i=ce.min(),a=ce.min(),c=Pe.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var If=class{constructor(e){this.es=e}};function DT(r){let e=RI({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Ia(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zc=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Se(e.integerValue));else if("doubleValue"in e){let n=Se(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(Zt(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=Bd(e);if(n===ge.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===ge.ge)this.Ss(e.mapValue,t);else if(n===ge.me)this.As(t,999);else if(n===ge.fe)this.As(t,7);else if(n===ge.de){let s=e.mapValue?.fields,i=s?.[Ys],a=i?.bytesValue,c=Zt(a).toUint8Array();if(c[0]===0){let u=c.slice(1);this.As(t,30),t.ys(Pe.fromUint8Array(u)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===ge.Pe)this.vs(e.mapValue,t);else if(n===ge.Ve)this.Ds(e.mapValue,t);else if(n===ge.Ie)this.Cs(e.mapValue,t);else if(n===ge.Re)this.Fs(e.mapValue,t);else if(n===ge.Ae){let s=parseFloat(e.mapValue.fields[Vn].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):re(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),Ws(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Se(e.fields[gr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=Ln(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=Kr,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Se(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);se.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[Rn].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[Jr]?.stringValue||"";t.ys(Zt(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[Ys]?.bytesValue||"";t.ys(Zt(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[Bn]?.mapValue?.fields||{};s&&(t.Ls(s[Qs]?.stringValue||""),t.Ls(s[$s]?.stringValue||"")),this.gs(t)}};Zc.$s=new Zc;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tf=class{constructor(){this.f_=new Af}addToCollectionParentIndex(e,t){return this.f_.add(t),H.resolve()}getCollectionParents(e,t){return H.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return H.resolve()}deleteFieldIndex(e,t){return H.resolve()}deleteAllFieldIndexes(e){return H.resolve()}createTargetIndexes(e,t){return H.resolve()}getDocumentsMatchingTarget(e,t){return H.resolve(null)}getIndexType(e,t){return H.resolve(0)}getFieldIndexes(e,t){return H.resolve([])}getNextCollectionGroupToUpdate(e){return H.resolve(null)}getMinOffset(e,t){return H.resolve(Zr.min())}getMinOffsetFromCollectionGroup(e,t){return H.resolve(Zr.min())}updateCollectionGroup(e,t,n){return H.resolve()}updateIndexEntries(e,t){return H.resolve()}},Af=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new $e(ye.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new $e(ye.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fv=new Uint8Array(0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var as=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
function i_(r,e){let t=e;for(let n of r.stages)t=TT({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function Iu(r,e){return i_(r,[e]).length>0}function IT(r,e){return Qe(r)?Iu(r,e):mu(r,e)}function TT(r,e,t){if(e instanceof Bi)return(function(s,i,a){return a.filter(c=>c.isFoundDocument()&&`/${c.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Oa)return(function(s,i,a){return a.filter(c=>{let u=da(oe(i.condition).evaluate(s,c));return u!==void 0&&Jt(u,Rt)})})(r,e,t);if(e instanceof fi)return(function(s,i,a){return a.filter(c=>c.isFoundDocument()&&c.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Pa)return(function(s,i,a){return a.filter(c=>c.isFoundDocument())})(0,0,t);if(e instanceof Na)return(function(s,i,a){return a.filter(c=>c.isFoundDocument()&&i.wi.has(c.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof ss)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof xa)return(function(s,i,a){let c=i.orderings.map(u=>({no:oe(u.expr),direction:u.direction}));return[...a].sort((u,l)=>{for(let{no:B,direction:f}of c){let m=da(B.evaluate(s,u)),I=da(B.evaluate(s,l)),g=Pt(m??Xs,I??Xs);if(g!==0)return f==="ascending"?g:-g}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function bf(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof xa)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=da(oe(s.expr).evaluate({serializer:r.serializer},t)),a=da(oe(s.expr).evaluate({serializer:r.serializer},n)),c=Pt(i||Xs,a||Xs);if(c!==0)return s.direction==="ascending"?c:-c}return 0}}function hh(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof ss)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vf=class{constructor(){this.changes=new Gn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Mt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?H.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sf=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rf=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&ua(n.mutation,s,jt.empty(),ke.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,pe()).next(()=>n))}getLocalViewOfDocuments(e,t,n=pe()){let s=er();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=Fs();return i.forEach((c,u)=>{a=a.insert(c,u.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=er();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,pe()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,c)=>{t.set(a,c)})})}computeViews(e,t,n,s){let i=vt(),a=ha(),c=(function(){return ha()})();return t.forEach((u,l)=>{let B=n.get(l.key);s.has(l.key)&&(B===void 0||B.mutation instanceof mn)?i=i.insert(l.key,l):B!==void 0?(a.set(l.key,B.mutation.getFieldMask()),ua(B.mutation,l,B.mutation.getFieldMask(),ke.now())):a.set(l.key,jt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((l,B)=>a.set(l,B)),t.forEach((l,B)=>c.set(l,new Sf(B,a.get(l)??null))),c))}recalculateAndSaveOverlays(e,t){let n=ha(),s=new Fe((a,c)=>a-c),i=pe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let c of a)c.keys().forEach(u=>{let l=t.get(u);if(l===null)return;let B=n.get(u)||jt.empty();B=c.applyToLocalView(l,B),n.set(u,B);let f=(s.get(c.batchId)||pe()).add(u);s=s.insert(c.batchId,f)})}).next(()=>{let a=[],c=s.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,B=u.value,f=gE();B.forEach(m=>{if(!i.has(m)){let I=tE(t.get(m),n.get(m));I!==null&&f.set(m,I),i=i.add(m)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,f))}return H.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return Qe(t)?this.getDocumentsMatchingPipeline(e,t,n,s):uI(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):dd(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):H.resolve(er()),c=Da,u=i;return a.next(l=>H.forEach(l,(B,f)=>(c<f.largestBatchId&&(c=f.largestBatchId),i.get(B)?H.resolve():this.remoteDocumentCache.getEntry(e,B).next(m=>{u=u.insert(B,m)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,u,l,pe())).next(B=>({batchId:c,changes:pE(B)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new se(t)).next(n=>{let s=Fs();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=Fs();return this.indexManager.getCollectionParents(e,i).next(c=>H.forEach(c,u=>{let l=(function(f,m){return new ar(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(B=>{B.forEach((f,m)=>{a=a.insert(f,m)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,c=>mu(t,c)))}getDocumentsMatchingPipeline(e,t,n,s){if(tr(t)==="collection_group"){let i=wd(t),a=Fs();return this.indexManager.getCollectionParents(e,i).next(c=>H.forEach(c,u=>{let l=(function(f,m){let I=f.stages.map(g=>g instanceof fi?new Bi(m.canonicalString(),{}):g);return new mt(f.serializer,I)})(t,u.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(B=>{B.forEach((f,m)=>{a=a.insert(f,m)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,tr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let c=pe();for(let u of hB(t))c=c.add(se.fromPath(u));return this.remoteDocumentCache.getEntries(e,c);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new q("invalid-argument",`Invalid pipeline source to execute offline: ${xn(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,c=>Iu(t,c)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let c=a.getKey();t.get(c)===null&&(t=t.insert(c,Mt.newInvalidDocument(c)))});let s=Fs();return t.forEach((i,a)=>{let c=e.get(i);c!==void 0&&ua(c.mutation,a,jt.empty(),ke.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(tr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,ye.fromString(wu(t)),n);case"collection_group":throw new q("invalid-argument",`Unexpected collection group pipeline: ${xn(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,hB(t).map(s=>se.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new q("invalid-argument",`Failed to get overlays for pipeline: ${xn(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pf=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return H.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Lt(s.createTime)}})(t)),H.resolve()}getNamedQuery(e,t){return H.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:DT(s.bundledQuery),readTime:Lt(s.readTime)}})(t)),H.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nf=class{constructor(){this.overlays=new Fe(se.comparator),this.ho=new Map}getOverlay(e,t){return H.resolve(this.overlays.get(t))}getOverlays(e,t){let n=er();return H.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=er();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),H.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),H.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),H.resolve()}getOverlaysForCollection(e,t,n){let s=er(),i=t.length+1,a=new se(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&u.largestBatchId>n&&s.set(u.getKey(),u)}return H.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new Fe((l,B)=>l-B),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let B=i.get(l.largestBatchId);B===null&&(B=er(),i=i.insert(l.largestBatchId,B)),B.set(l.getKey(),l)}}let c=er(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((l,B)=>c.set(l,B)),!(c.size()>=s)););return H.resolve(c)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Df(t,n));let i=this.ho.get(t);i===void 0&&(i=pe(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Of=class{constructor(){this.sessionToken=Pe.EMPTY_BYTE_STRING}getSessionToken(e){return H.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,H.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ha=class{constructor(){this.To=new $e(Ke.Po),this.Io=new $e(Ke.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new Ke(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new Ke(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new se(new ye([])),n=new Ke(t,e),s=new Ke(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new se(new ye([])),n=new Ke(t,e),s=new Ke(t,e+1),i=pe();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new Ke(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},Ke=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return se.comparator(e.key,t.key)||fe(e.wo,t.wo)}static Ro(e,t){return fe(e.wo,t.wo)||se.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xf=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new $e(Ke.Po)}checkEmpty(e){return H.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new yf(i,t,n,s);this.mutationQueue.push(a);for(let c of s)this.bo=this.bo.add(new Ke(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return H.resolve(a)}lookupMutationBatch(e,t){return H.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return H.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return H.resolve(this.mutationQueue.length===0?ud:this.ss-1)}getAllMutationBatches(e){return H.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new Ke(t,0),s=new Ke(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let c=this.So(a.wo);i.push(c)}),H.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new $e(fe);return t.forEach(s=>{let i=new Ke(s,0),a=new Ke(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],c=>{n=n.add(c.wo)})}),H.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;se.isDocumentKey(i)||(i=i.child(""));let a=new Ke(new se(i),0),c=new $e(fe);return this.bo.forEachWhile(u=>{let l=u.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(c=c.add(u.wo)),!0)},a),H.resolve(this.vo(c))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){ee(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return H.forEach(t.mutations,s=>{let i=new Ke(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new Ke(t,0),s=this.bo.firstAfterOrEqual(n);return H.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,H.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kf=class{constructor(e){this.Co=e,this.docs=(function(){return new Fe(se.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return H.resolve(n?n.document.mutableCopy():Mt.newInvalidDocument(t))}getEntries(e,t){let n=vt();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():Mt.newInvalidDocument(s))}),H.resolve(n)}getAllEntries(e){let t=vt();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),H.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;Qe(t)?(i=ye.fromString(wu(t)),a=B=>Iu(t,B)):(i=t.path,a=B=>mu(t,B));let c=vt(),u=new se(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(u);for(;l.hasNext();){let{key:B,value:{document:f}}=l.getNext();if(!i.isPrefixOf(B.path))break;B.path.length>i.length+1||oI(aI(f),n)<=0||(s.has(f.key)||a(f))&&(c=c.insert(f.key,f.mutableCopy()))}return H.resolve(c)}getAllFromCollectionGroup(e,t,n,s){re(9500)}Fo(e,t){return H.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new Ff(this)}getSize(e){return H.resolve(this.size)}},Ff=class extends vf{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),H.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lf=class{constructor(e){this.persistence=e,this.Oo=new Gn(t=>qE(t),jE),this.lastRemoteSnapshotVersion=ce.min(),this.highestTargetId=0,this.Mo=0,this.No=new Ha,this.targetCount=0,this.Bo=as.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),H.resolve()}getLastRemoteSnapshotVersion(e){return H.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return H.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),H.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),H.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new as(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,H.resolve()}updateTargetData(e,t){return this.J_(t),H.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,H.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,c)=>{c.sequenceNumber<=t&&n.get(c.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),H.waitFor(i).next(()=>s)}getTargetCount(e){return H.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return H.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),H.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),H.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),H.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return H.resolve(n)}containsKey(e,t){return H.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eu=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new ui(0),this.Uo=!1,this.Uo=!0,this.ko=new Of,this.referenceDelegate=e(this),this.Qo=new Lf(this),this.indexManager=new Tf,this.remoteDocumentCache=(function(s){return new kf(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new If(t),this.Ko=new Pf(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Nf,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new xf(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){$("MemoryPersistence","Starting transaction:",e);let s=new Vf(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return H.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},Vf=class extends Qh{constructor(e){super(),this.currentSequenceNumber=e}},Mf=class r{constructor(e){this.persistence=e,this.zo=new Ha,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw re(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),H.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),H.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),H.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return H.forEach(this.Yo,n=>{let s=se.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,ce.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return H.or([()=>H.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},tu=class r{constructor(e,t){this.persistence=e,this.Xo=new Gn(n=>hT(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=KI(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return H.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return H.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?H.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(c=>{c||(n++,i.removeEntry(a,ce.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),H.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),H.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),H.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),H.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Dc(e.data.value)),t}eo(e,t,n){return H.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return H.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gf=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=pe(),s=pe();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AT(r,e){return se.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uf=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hf=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return Pg()?8:qI(dt())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new Uf;return this.Ja(e,t,a).next(c=>{if(i.result=c,this.Ka)return this.Ya(e,t,a,c.size)})}).next(()=>i.result)}Ya(e,t,n,s){return Qe(t)?H.resolve():n.documentReadCount<this.Wa?(xs()<=de.DEBUG&&$("QueryEngine","SDK will not create cache indexes for query:",la(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),H.resolve()):(xs()<=de.DEBUG&&$("QueryEngine","Query:",la(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(xs()<=de.DEBUG&&$("QueryEngine","The SDK decides to create cache indexes for query:",la(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,gn(t))):H.resolve())}za(e,t){if(Qe(t))return H.resolve(null);let n=t;if(cC(n))return H.resolve(null);let s=gn(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Ia(n,null,"F"),s=gn(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let c=pe(...a);return this.ja.getDocuments(e,c).next(u=>this.indexManager.getMinOffset(e,s).next(l=>{let B=this.Za(n,u);return this.Xa(n,B,c,l.readTime)?this.za(e,Ia(n,null,"F")):this.eu(e,B,n,l)}))})))}Ha(e,t,n,s){return(Qe(t)?(function(a){for(let c of a.stages){if(c instanceof ss||c instanceof Qc)return!1;if(c instanceof Oa){if(c.condition instanceof qc&&c.condition._expr.name==="exists"&&c.condition._expr.params[0]instanceof rs&&c.condition._expr.params[0].fieldName===Js)continue;return!1}}return!0})(t):cC(t))||s.isEqual(ce.min())?H.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?H.resolve(null):(xs()<=de.DEBUG&&$("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),_C(t)),this.eu(e,a,t,iI(s,Da)).next(c=>c))})}Za(e,t){let n,s;return Qe(e)?(n=new $e(AT),s=i=>Iu(e,i)):(n=new $e(pd(e)),s=i=>mu(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(Qe(e))return(function(c){return c.stages.some(u=>u instanceof ss||u instanceof Qc)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return xs()<=de.DEBUG&&$("QueryEngine","Using full collection scan to execute query:",_C(t)),this.ja.getDocumentsMatchingQuery(e,t,Zr.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Td="LocalStore",bT=3e8,qf=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new Fe(fe),this.ru=new Gn(i=>qE(i),jE),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Rf(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function vT(r,e,t,n){return new qf(r,e,t,n)}async function a_(r,e){let t=ue(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],c=[],u=pe();for(let l of s){a.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}for(let l of i){c.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}return t.localDocuments.getDocuments(n,u).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:c}))})})}function ST(r,e){let t=ue(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(c,u,l,B){let f=l.batch,m=f.keys(),I=H.resolve();return m.forEach(g=>{I=I.next(()=>B.getEntry(u,g)).next(O=>{let x=l.docVersions.get(g);ee(x!==null,48541),O.version.compareTo(x)<0&&(f.applyToRemoteDocument(O,l),O.isValidDocument()&&(O.setReadTime(l.commitVersion),B.addEntry(O)))})}),I.next(()=>c.mutationQueue.removeMutationBatch(u,f))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(c){let u=pe();for(let l=0;l<c.mutationResults.length;++l)c.mutationResults[l].transformResults.length>0&&(u=u.add(c.batch.mutations[l].key));return u})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function o_(r){let e=ue(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function RT(r,e){let t=ue(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let c=[];e.targetChanges.forEach((B,f)=>{let m=s.get(f);if(!m)return;c.push(t.Qo.removeMatchingKeys(i,B.removedDocuments,f).next(()=>t.Qo.addMatchingKeys(i,B.addedDocuments,f)));let I=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?I=I.withResumeToken(Pe.EMPTY_BYTE_STRING,ce.min()).withLastLimboFreeSnapshotVersion(ce.min()):B.resumeToken.approximateByteSize()>0&&(I=I.withResumeToken(B.resumeToken,n)),s=s.insert(f,I),(function(O,x,U){return O.resumeToken.approximateByteSize()===0||x.snapshotVersion.toMicroseconds()-O.snapshotVersion.toMicroseconds()>=bT?!0:U.addedDocuments.size+U.modifiedDocuments.size+U.removedDocuments.size>0})(m,I,B)&&c.push(t.Qo.updateTargetData(i,I))});let u=vt(),l=pe();if(e.documentUpdates.forEach(B=>{e.resolvedLimboDocuments.has(B)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,B))}),c.push(PT(i,a,e.documentUpdates).next(B=>{u=B.au,l=B.uu})),!n.isEqual(ce.min())){let B=t.Qo.getLastRemoteSnapshotVersion(i).next(f=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));c.push(B)}return H.waitFor(c).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,u,l)).next(()=>u)}).then(i=>(t.nu=s,i))}function PT(r,e,t){let n=pe(),s=pe();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=vt();return t.forEach((c,u)=>{let l=i.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(ce.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):$(Td,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)}),{au:a,uu:s}})}function NT(r,e){let t=ue(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=ud),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function OT(r,e){let t=ue(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,H.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new pi(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function jf(r,e,t){let n=ue(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!yi(a))throw a;$(Td,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function wC(r,e,t){let n=ue(r),s=ce.min(),i=pe();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(u,l,B){let f=ue(u),m=f.ru.get(B);return m!==void 0?H.resolve(f.nu.get(m)):f.Qo.getTargetData(l,B)})(n,a,Qe(e)?e:gn(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,c.targetId).next(u=>{i=u})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:ce.min(),t?i:pe())).next(c=>(xT(n,c),{documents:c,cu:i})))}function xT(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||ce.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kf=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(Fn(t),this.Au=!1):$("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _n="RemoteStore",Jf=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new as(1e3),this.xu=new as(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{cs(this)&&($(_n,"Restarting streams for network reachability change."),await(async function(u){let l=ue(u);l.vu.add(4),await Za(l),l.Fu.set("Unknown"),l.vu.delete(4),await Tu(l)})(this))})}),this.Fu=new Kf(n,s)}};async function Tu(r){if(cs(r))for(let e of r.Du)await e(!0)}async function Za(r){for(let e of r.Du)await e(!1)}function zf(r,e){return r.wu.get(e)||void 0}function c_(r,e){let t=ue(r),n=zf(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(c,u){let l=zf(c,u);l!==void 0&&c.bu.delete(l);let B=(function(m,I){return I%2!=0?m.xu.next():m.Su.next()})(c,u);return c.wu.set(u,B),c.bu.set(B,u),B})(t,e.targetId);$(_n,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new pi(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),Sd(t)?vd(t):wi(t).cr()&&bd(t,i)}function Ad(r,e){let t=ue(r),n=wi(t),s=zf(t,e);$(_n,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&u_(t,s),t.yu.size===0&&(n.cr()?n.hr():cs(t)&&t.Fu.set("Unknown"))}function bd(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ce.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void $(_n,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}wi(r).wr(e)}function u_(r,e){r.Ou.st(e),wi(r).br(e)}function vd(r){r.Ou=new Nh({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):pe()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),wi(r).start(),r.Fu.Vu()}function Sd(r){return cs(r)&&!wi(r).ur()&&r.yu.size>0}function cs(r){return ue(r).vu.size===0}function l_(r){r.Ou=void 0}async function kT(r){r.Fu.set("Online")}async function FT(r){r.yu.forEach((e,t)=>{bd(r,e)})}async function LT(r,e){l_(r),Sd(r)?(r.Fu.mu(e),vd(r)):r.Fu.set("Unknown")}async function VT(r,e,t){if(r.Fu.set("Online"),e instanceof vc&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let c of i.targetIds){if(s.yu.has(c)){let u=s.bu.get(c);u!==void 0&&(await s.remoteSyncer.rejectListen(u,a),s.wu.delete(u),s.bu.delete(c)),s.yu.delete(c)}s.Ou.removeTarget(c)}})(r,e)}catch(n){$(_n,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await nu(r,n)}else if(e instanceof qs?r.Ou.It(e):e instanceof bc?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(ce.min()))try{let n=await o_(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let c=i.Ou.Ct(a);c.targetChanges.forEach((l,B)=>{if(l.resumeToken.approximateByteSize()>0){let f=i.yu.get(B);f&&i.yu.set(B,f.withResumeToken(l.resumeToken,a))}}),c.targetMismatches.forEach((l,B)=>{let f=i.yu.get(l);if(!f)return;i.yu.set(l,f.withResumeToken(Pe.EMPTY_BYTE_STRING,f.snapshotVersion)),u_(i,l);let m=new pi(f.target,l,B,f.sequenceNumber);bd(i,m)});let u=(function(B,f){let m=new Map;f.targetChanges.forEach((g,O)=>{let x=B.bu.get(O);x!==void 0&&m.set(x,g)});let I=new Fe(fe);return f.targetMismatches.forEach((g,O)=>{let x=B.bu.get(g);x!==void 0&&(I=I.insert(x,O))}),new Ta(f.snapshotVersion,m,I,f.documentUpdates,f.augmentedDocumentUpdates,f.resolvedLimboDocuments)})(i,c);return i.remoteSyncer.applyRemoteEvent(u)})(r,t)}catch(n){$(_n,"Failed to raise snapshot:",n),await nu(r,n)}}async function nu(r,e,t){if(!yi(e))throw e;r.vu.add(1),await Za(r),r.Fu.set("Offline"),t||(t=()=>o_(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{$(_n,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await Tu(r)})}function h_(r,e){return e().catch(t=>nu(r,t,e))}async function Au(r){let e=ue(r),t=fr(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:ud;for(;MT(e);)try{let s=await NT(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,GT(e,s)}catch(s){await nu(e,s)}B_(e)&&f_(e)}function MT(r){return cs(r)&&r.gu.length<10}function GT(r,e){r.gu.push(e);let t=fr(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function B_(r){return cs(r)&&!fr(r).ur()&&r.gu.length>0}function f_(r){fr(r).start()}async function UT(r){fr(r).Fr()}async function HT(r){let e=fr(r);for(let t of r.gu)e.vr(t.mutations)}async function qT(r,e,t){let n=r.gu.shift(),s=wf.from(n,e,t);await h_(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await Au(r)}async function jT(r,e){e&&fr(r).Sr&&await(async function(n,s){if((function(a){return BE(a)&&a!==F.ABORTED})(s.code)){let i=n.gu.shift();fr(n).Er(),await h_(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Au(n)}})(r,e),B_(r)&&f_(r)}async function DC(r,e){let t=ue(r);t.asyncQueue.verifyOperationInProgress(),$(_n,"RemoteStore received new credentials");let n=cs(t);t.vu.add(3),await Za(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await Tu(t)}async function KT(r,e){let t=ue(r);e?(t.vu.delete(2),await Tu(t)):e||(t.vu.add(2),await Za(t),t.Fu.set("Unknown"))}function wi(r){return r.Mu||(r.Mu=(function(t,n,s){let i=ue(t);return i.Mr(),new Kh(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:kT.bind(null,r),wn:FT.bind(null,r),Sn:LT.bind(null,r),yr:VT.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),Sd(r)?vd(r):r.Fu.set("Unknown")):(await r.Mu.stop(),l_(r))})),r.Mu}function fr(r){return r.Nu||(r.Nu=(function(t,n,s){let i=ue(t);return i.Mr(),new Jh(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:UT.bind(null,r),Sn:jT.bind(null,r),Dr:HT.bind(null,r),Cr:qT.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await Au(r)):(await r.Nu.stop(),r.gu.length>0&&($(_n,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ru=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):Fn("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wf=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new tn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,c=new r(e,t,a,s,i);return c.start(n),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new q(F.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Rd(r,e){if(Fn("AsyncQueue",`${e}: ${r}`),yi(r))return new q(F.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var su=class{constructor(){this.activeTargetIds=mI()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Qf=class{constructor(){this.Qc=new su,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new su,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qa=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||se.comparator(t.key,n.key):(t,n)=>se.comparator(t.key,n.key),this.keyedMap=Fs(),this.sortedSet=new Fe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iu=class{constructor(){this.Kc=new Fe(se.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):re(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},gi=class r{constructor(e,t,n,s,i,a,c,u,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(c=>{a.push({type:0,doc:c})}),new r(e,t,qa.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Du(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $f=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},Yf=class{constructor(){this.queries=IC(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=ue(t),i=s.queries;s.queries=IC(),i.forEach((a,c)=>{for(let u of c.zc)u.onError(n)})})(this,new q(F.ABORTED,"Firestore shutting down"))}};function IC(){return new Gn(r=>HE(r),Du)}async function d_(r,e){let t=ue(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new $f,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let c=Rd(a,`Initialization of query '${Qe(e.query)?xn(e.query):la(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&Pd(t)}async function p_(r,e){let t=ue(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function JT(r,e){let t=ue(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let c of a.zc)c.Xc(s)&&(n=!0);a.jc=s}}n&&Pd(t)}function zT(r,e,t){let n=ue(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function Pd(r){r.Yc.forEach(e=>{e.next()})}var Xf;(function(r){r.Default="default",r.Cache="cache"})(Xf||(Xf={}));var au=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new gi(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=gi.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Xf.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ou=class{constructor(e){this.key=e}},cu=class{constructor(e){this.key=e}},Zf=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=pe(),this.mutatedKeys=pe(),this.Rl=Qe(e)?bf(e):pd(e),this.Al=new qa(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new iu,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,c=!1,[u,l]=this.ml(this.query,s);e.inorderTraversal((f,m)=>{let I=s.get(f),g=IT(this.query,m)?m:null,O=!!I&&this.mutatedKeys.has(I.key),x=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),U=!1;I&&g?I.data.isEqual(g.data)?O!==x&&(n.track({type:3,doc:g}),U=!0):this.pl(I,g)||(n.track({type:2,doc:g}),U=!0,(u&&this.Rl(g,u)>0||l&&this.Rl(g,l)<0)&&(c=!0)):!I&&g?(n.track({type:0,doc:g}),U=!0):I&&!g&&(n.track({type:1,doc:I}),U=!0,(u||l)&&(c=!0)),U&&(g?(a=a.add(g),i=x?i.add(f):i.delete(f)):(a=a.delete(f),i=i.delete(f)))});let B=this.gl(this.query);if(B)if(Qe(this.query)){let f=[];a.forEach(g=>f.push(g));let m=i_(this.query,f),I=new qa(bf(this.query));for(let g of m)I=I.add(g);a.forEach(g=>{I.has(g.key)||(i=i.delete(g.key),n.track({type:1,doc:g}))}),a=I}else{let f=this.yl(this.query);for(;a.size>B;){let m=f==="F"?a.last():a.first();a=a.delete(m.key),i=i.delete(m.key),n.track({type:1,doc:m})}}return{Al:a,fl:n,Xa:c,mutatedKeys:i}}gl(e){return Qe(e)?hh(e)?.limit:e.limit||void 0}yl(e){if(Qe(e)){let t=hh(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Qe(e)){let n=hh(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((B,f)=>(function(I,g){let O=x=>{switch(x){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return re(20277,{Bt:x})}};return O(I)-O(g)})(B.type,f.type)||this.Rl(B.doc,f.doc)),this.wl(n),s=s??!1;let c=t&&!s?this.bl():[],u=this.Il.size===0&&this.current&&!s?1:0,l=u!==this.Pl;return this.Pl=u,a.length!==0||l?{snapshot:new gi(this.query,e.Al,i,a,e.mutatedKeys,u===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:c}:{Sl:c}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new iu,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=pe(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new cu(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new ou(n))}),t}vl(e){this.Tl=e.cu,this.Il=pe();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return gi.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},Nd="SyncEngine",ed=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},td=class{constructor(e){this.key=e,this.Cl=!1}},nd=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new Gn(c=>HE(c),Du),this.Ml=new Map,this.Nl=new Set,this.Bl=new Fe(se.comparator),this.Ll=new Map,this.$l=new Ha,this.Ul={},this.kl=new Map,this.Ql=as.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function WT(r,e,t=!0){let n=y_(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await g_(n,e,t,!0),s}async function QT(r,e){let t=y_(r);await g_(t,e,!0,!1)}async function g_(r,e,t,n){let s=await OT(r.localStore,Qe(e)?e:gn(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),c;return n&&(c=await $T(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&c_(r.remoteStore,s),c}async function $T(r,e,t,n,s){r.Kl=(f,m,I)=>(async function(O,x,U,J){let X=x.view.dl(U);X.Xa&&(X=await wC(O.localStore,x.query,!1).then(({documents:w})=>x.view.dl(w,X)));let ae=J&&J.targetChanges.get(x.targetId),Te=J&&J.targetMismatches.get(x.targetId)!=null,Y=x.view.applyChanges(X,O.isPrimaryClient,ae,Te);return AC(O,x.targetId,Y.Sl),Y.snapshot})(r,f,m,I);let i=await wC(r.localStore,e,!0),a=new Zf(e,i.cu),c=a.dl(i.documents),u=Aa.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(c,r.isPrimaryClient,u);AC(r,t,l.Sl);let B=new ed(e,t,a);return r.Ol.set(e,B),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function YT(r,e,t){let n=ue(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!Du(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await jf(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Ad(n.remoteStore,s.targetId),rd(n,s.targetId)}).catch(_i)):(rd(n,s.targetId),await jf(n.localStore,s.targetId,!0))}async function XT(r,e){let t=ue(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Ad(t.remoteStore,n.targetId))}async function ZT(r,e,t){let n=a0(r);try{let s=await(function(a,c){let u=ue(a),l=ke.now(),B=c.reduce((I,g)=>I.add(g.key),pe()),f,m;return u.persistence.runTransaction("Locally write mutations","readwrite",I=>{let g=vt(),O=pe();return u.su.getEntries(I,B).next(x=>{g=x,g.forEach((U,J)=>{J.isValidDocument()||(O=O.add(U))})}).next(()=>u.localDocuments.getOverlayedDocuments(I,g)).next(x=>{f=x;let U=[];for(let J of c){let X=nI(J,f.get(J.key).overlayedDocument);X!=null&&U.push(new mn(J.key,X,$C(X.value.mapValue),lt.exists(!0)))}return u.mutationQueue.addMutationBatch(I,l,U,c)}).next(x=>{m=x;let U=x.applyToLocalDocumentSet(f,O);return u.documentOverlayCache.saveOverlays(I,x.batchId,U)})}).then(()=>({batchId:m.batchId,changes:pE(f)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,c,u){let l=a.Ul[a.currentUser.toKey()];l||(l=new Fe(fe)),l=l.insert(c,u),a.Ul[a.currentUser.toKey()]=l})(n,s.batchId,t),await eo(n,s.changes),await Au(n.remoteStore)}catch(s){let i=Rd(s,"Failed to persist write");t.reject(i)}}async function m_(r,e){let t=ue(r);try{let n=await RT(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(ee(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?ee(a.Cl,14607):s.removedDocuments.size>0&&(ee(a.Cl,42227),a.Cl=!1))}),await eo(t,n,e)}catch(n){await _i(n)}}function TC(r,e,t){let n=ue(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let c=a.view.Zc(e);c.snapshot&&s.push(c.snapshot)}),(function(a,c){let u=ue(a);u.onlineState=c;let l=!1;u.queries.forEach((B,f)=>{for(let m of f.zc)m.Zc(c)&&(l=!0)}),l&&Pd(u)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function e0(r,e,t){let n=ue(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new Fe(se.comparator);a=a.insert(i,Mt.newNoDocument(i,ce.min()));let c=pe().add(i),u=new Ta(ce.min(),new Map,new Fe(fe),a,vt(),c);await m_(n,u),n.Bl=n.Bl.remove(i),n.Ll.delete(e),Od(n)}else await jf(n.localStore,e,!1).then(()=>rd(n,e,t)).catch(_i)}async function t0(r,e){let t=ue(r),n=e.batch.batchId;try{let s=await ST(t.localStore,e);E_(t,n,null),C_(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await eo(t,s)}catch(s){await _i(s)}}async function n0(r,e,t){let n=ue(r);try{let s=await(function(a,c){let u=ue(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let B;return u.mutationQueue.lookupMutationBatch(l,c).next(f=>(ee(f!==null,37113),B=f.keys(),u.mutationQueue.removeMutationBatch(l,f))).next(()=>u.mutationQueue.performConsistencyCheck(l)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(l,B,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,B)).next(()=>u.localDocuments.getDocuments(l,B))})})(n.localStore,e);E_(n,e,t),C_(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await eo(n,s)}catch(s){await _i(s)}}function C_(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function E_(r,e,t){let n=ue(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function rd(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||__(r,n)})}function __(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(Ad(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),Od(r))}function AC(r,e,t){for(let n of t)n instanceof ou?(r.$l.addReference(n.key,e),r0(r,n)):n instanceof cu?($(Nd,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||__(r,n.key)):re(19791,{Gl:n})}function r0(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||($(Nd,"New document in limbo: "+t),r.Nl.add(n),Od(r))}function Od(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new se(ye.fromString(e)),n=r.Ql.next();r.Ll.set(n,new td(t)),r.Bl=r.Bl.insert(t,n),c_(r.remoteStore,new pi(gn(Ya(t.path)),n,"TargetPurposeLimboResolution",ui.Lr))}}async function eo(r,e,t){let n=ue(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((c,u)=>{a.push(n.Kl(u,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let B=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;n.sharedClientState.updateQueryState(u.targetId,B?"current":"not-current")}if(l){s.push(l);let B=Gf.Qa(u.targetId,l);i.push(B)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(u,l){let B=ue(u);try{await B.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>H.forEach(l,m=>H.forEach(m.Ua,I=>B.persistence.referenceDelegate.addReference(f,m.targetId,I)).next(()=>H.forEach(m.ka,I=>B.persistence.referenceDelegate.removeReference(f,m.targetId,I)))))}catch(f){if(!yi(f))throw f;$(Td,"Failed to update sequence numbers: "+f)}for(let f of l){let m=f.targetId;if(!f.fromCache){let I=B.nu.get(m),g=I.snapshotVersion,O=I.withLastLimboFreeSnapshotVersion(g);B.nu=B.nu.insert(m,O)}}})(n.localStore,i))}async function s0(r,e){let t=ue(r);if(!t.currentUser.isEqual(e)){$(Nd,"User change. New user:",e.toKey());let n=await a_(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(c=>{c.forEach(u=>{u.reject(new q(F.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await eo(t,n.ou)}}function i0(r,e){let t=ue(r),n=t.Ll.get(e);if(n&&n.Cl)return pe().add(n.key);{let s=pe(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let c=t.Ol.get(a);s=s.unionWith(c.view.Vl)}return s}}function y_(r){let e=ue(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=m_.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=i0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=e0.bind(null,e),e.Fl.yr=JT.bind(null,e.eventManager),e.Fl.Wl=zT.bind(null,e.eventManager),e}function a0(r){let e=ue(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=t0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=n0.bind(null,e),e}var os=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Cu(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return vT(this.persistence,new Hf,e.initialUser,this.serializer)}Hl(e){return new eu(Mf.Jo,this.serializer)}zl(e){return new Qf}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};os.provider={build:()=>new os};var uu=class extends os{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){ee(this.persistence.referenceDelegate instanceof tu,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new Yh(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?qt.withCacheSize(this.cacheSizeBytes):qt.DEFAULT;return new eu(n=>tu.Jo(n,t),this.serializer)}};var mi=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>TC(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=s0.bind(null,this.syncEngine),await KT(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Yf})()}createDatastore(e){let t=Cu(e.databaseInfo.databaseId),n=VI(e.databaseInfo);return MI(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,c){return new Jf(n,s,i,a,c)})(this.localStore,this.datastore,e.asyncQueue,t=>TC(this.syncEngine,t,0),(function(){return Fc.En()?new Fc:new Uh})())}createSyncEngine(e,t){return(function(s,i,a,c,u,l,B){let f=new nd(s,i,a,c,u,l);return B&&(f.ql=!0),f})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=ue(t);$(_n,"RemoteStore shutting down."),n.vu.add(5),await Za(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};mi.provider={build:()=>new mi};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sd=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new q(F.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(s,i){let a=ue(s),c={documents:i.map(f=>ba(a.serializer,f))},u=await a.fn("BatchGetDocuments",a.serializer.databaseId,ye.emptyPath(),c,i.length),l=new Map;u.forEach(f=>{let m=TI(a.serializer,f);l.set(m.key.toString(),m)});let B=[];return i.forEach(f=>{let m=l.get(f.toString());ee(!!m,55234,{key:f}),B.push(m)}),B})(this.datastore,e);return t.forEach(n=>this.recordVersion(n)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new sr(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,n)=>{let s=se.fromPath(n);this.mutations.push(new Ic(s,this.precondition(s)))}),await(async function(n,s){let i=ue(n),a={writes:s.map(c=>_E(i.serializer,c))};await i.Rn("Commit",i.serializer.databaseId,ye.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw re(50498,{eE:e.constructor.name});t=ce.min()}let n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new q(F.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ce.min())?lt.exists(!1):lt.updateTime(t):lt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ce.min()))throw new q(F.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return lt.updateTime(t)}return lt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var id=class{constructor(e,t,n,s,i){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=s,this.deferred=i,this.tE=n.maxAttempts,this.ar=new Sa(this.asyncQueue,"transaction_retry")}nE(){this.tE-=1,this.rE()}rE(){this.ar.Zn(async()=>{let e=new sd(this.datastore),t=this.iE(e);t&&t.then(n=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(n)}).catch(s=>{this.sE(s)}))}).catch(n=>{this.sE(n)})})}iE(e){try{let t=this.updateFunction(e);return!Qa(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}sE(e){this.tE>0&&this._E(e)?(this.tE-=1,this.asyncQueue.enqueueAndForget(()=>(this.rE(),Promise.resolve()))):this.deferred.reject(e)}_E(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!BE(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dr="FirestoreClient",ad=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=rt.UNAUTHENTICATED,this.clientId=js.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{$(dr,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>($(dr,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new tn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=Rd(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function fh(r,e){r.asyncQueue.verifyOperationInProgress(),$(dr,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await a_(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function bC(r,e){r.asyncQueue.verifyOperationInProgress();let t=await o0(r);$(dr,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>DC(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>DC(e.remoteStore,s)),r._onlineComponents=e}async function o0(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){$(dr,"Using user provided OfflineComponentProvider");try{await fh(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===F.FAILED_PRECONDITION||s.code===F.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;Kt("Error using user provided cache. Falling back to memory cache: "+t),await fh(r,new os)}}else $(dr,"Using default OfflineComponentProvider"),await fh(r,new uu(void 0));return r._offlineComponents}async function xd(r){return r._onlineComponents||(r._uninitializedComponentsProvider?($(dr,"Using user provided OnlineComponentProvider"),await bC(r,r._uninitializedComponentsProvider._online)):($(dr,"Using default OnlineComponentProvider"),await bC(r,new mi))),r._onlineComponents}function c0(r){return xd(r).then(e=>e.syncEngine)}function u0(r){return xd(r).then(e=>e.datastore)}async function od(r){let e=await xd(r),t=e.eventManager;return t.onListen=WT.bind(null,e.syncEngine),t.onUnlisten=YT.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=QT.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=XT.bind(null,e.syncEngine),t}function w_(r,e,t,n){let s=new ru(n),i=new au(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>d_(await od(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>p_(await od(r),i))}}function D_(r,e,t={}){let n=new tn;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,c,u,l){let B=new ru({next:m=>{B.Lu(),a.enqueueAndForget(()=>p_(i,f));let I=m.docs.has(c);!I&&m.fromCache?l.reject(new q(F.UNAVAILABLE,"Failed to get document because the client is offline.")):I&&m.fromCache&&u&&u.source==="server"?l.reject(new q(F.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(m)},error:m=>l.reject(m)}),f=new au(Ya(c.path),B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return d_(i,f)})(await od(r),r.asyncQueue,e,t,n)),n.promise}function I_(r,e){let t=new tn;return r.asyncQueue.enqueueAndForget(async()=>ZT(await c0(r),e,t)),t.promise}function T_(r,e,t){let n=new tn;return r.asyncQueue.enqueueAndForget(async()=>{let s=await u0(r);new id(r.asyncQueue,s,t,e,n).nE()}),n.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var to=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new He(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new l0(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Hn("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},l0=class extends to{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ja=class{convertValue(e,t="none"){switch(Je(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(rr(e))return this.convertToInt32Value(e.mapValue);if(zt(e))return this.convertToDecimal128Value(e.mapValue)}return Se(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(Zt(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return ts.instance();case 1:return ns.instance();default:throw re(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return pr(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[Kr].arrayValue?.values?.map(n=>Se(n.doubleValue));return new Vt(t)}convertToBsonObjectId(e){let t=e.fields?.[Jr]?.stringValue??"";return new ii(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Ys],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=Zt(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new en(Pe.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[Rn],n=Number(t?.mapValue?.fields?.[ma]?.integerValue),s=Number(t?.mapValue?.fields?.[Ca]?.integerValue);return new ai(n,s)}convertToRegexValue(e){let t=e.fields?.[Bn]?.mapValue?.fields?.[Qs]?.stringValue??"",n=e.fields?.[Bn]?.mapValue?.fields?.[$s]?.stringValue??"";return new li(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[gr]?.integerValue);return new ci(t)}convertToDecimal128Value(e){let t=e.fields?.[Vn]?.stringValue??"";return new oi(t)}convertGeoPoint(e){return new Nn(Se(e.latitude),Se(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=Wa(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(zs(e));default:return null}}convertTimestamp(e){let t=Ln(e);return new ke(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=ye.fromString(e);ee(DE(n),9688,{name:e});let s=new ga(n.get(1),n.get(3)),i=new se(n.popFirst(5));return s.isEqual(t)||Fn(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bu(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}var lu=class extends ja{constructor(e){super(),this.firestore=e}convertBytes(e){return new en(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new He(this.firestore,null,t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vC="AsyncQueue",hu=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new Sa(this,"async_queue_retry"),this.TE=()=>{let n=Bh();n&&$(vC,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=Bh();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=Bh();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new tn;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!yi(e))throw e;$(vC,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,Fn("INTERNAL UNHANDLED ERROR: ",SC(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=Wf.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&re(47125,{dE:SC(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function SC(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nn=class extends Eu{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new hu,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new hu(e),this._firestoreClient=void 0,await e}}};function kd(r,e){let t=typeof r=="object"?r:Gl(),n=typeof r=="string"?r:e||wc,s=Xo(t,"firestore").getImmediate({identifier:n});if(!s._initialized){let i=Dg("firestore");i&&SE(s,...i)}return s}function Di(r){if(r._terminated)throw new q(F.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||h0(r),r._firestoreClient}function h0(r){let e=r._freezeSettings(),t=UI(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new ad(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ci=class extends ja{constructor(e){super(),this.firestore=e}convertBytes(e){return new en(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new He(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},kn=class r extends to{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Ur(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Hn("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new q(F.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};kn._jsonSchemaVersion="firestore/documentSnapshot/1.0",kn._jsonSchema={type:Ue("string",kn._jsonSchemaVersion),bundleSource:Ue("string","DocumentSnapshot"),bundleName:Ue("string"),bundle:Ue("string")};var Ur=class extends kn{data(e={}){return super.data(e)}},Hr=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Pn(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new Ur(this._firestore,this._userDataWriter,n.key,n,new Pn(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new q(F.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(c=>{Qe(s._snapshot.query)?bf(s._snapshot.query):pd(s.query._query);let u=new Ur(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Pn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{let u=new Ur(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Pn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,B=-1;return c.type!==0&&(l=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),B=a.indexOf(c.doc.key)),{type:B0(c.type),doc:u,oldIndex:l,newIndex:B}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new q(F.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=js.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function B0(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return re(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Hr._jsonSchemaVersion="firestore/querySnapshot/1.0",Hr._jsonSchema={type:Ue("string",Hr._jsonSchemaVersion),bundleSource:Ue("string","QuerySnapshot"),bundleName:Ue("string"),bundle:Ue("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function f0(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new q(F.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var no=class{},ro=class extends no{};function ao(r,e,...t){let n=[];e instanceof no&&n.push(e),n=n.concat(t),(function(i){let a=i.filter(u=>u instanceof io).length,c=i.filter(u=>u instanceof so).length;if(a>1||a>0&&c>0)throw new q(F.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}var so=class r extends ro{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return N_(e._query,t),new Un(e.firestore,e.converter,gu(e._query,t))}_parse(e){let t=Xa(e.firestore);return(function(i,a,c,u,l,B,f){let m;if((function(O,x){if(typeof O=="number"&&isNaN(O)&&x!=="=="&&x!=="!="&&x!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(O===null&&x!=="=="&&x!=="!="&&x!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(f,B),l.isKeyField()){if(B==="array-contains"||B==="array-contains-any")throw new q(F.INVALID_ARGUMENT,`Invalid Query. You can't perform '${B}' queries on documentId().`);if(B==="in"||B==="not-in"){b_(f,B);let g=[];for(let O of f)g.push(A_(u,i,O));m={arrayValue:{values:g}}}else m=A_(u,i,f)}else B!=="in"&&B!=="not-in"&&B!=="array-contains-any"||b_(f,B),m=PE(c,a,f,B==="in"||B==="not-in");return Ge.create(l,B,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Gd(r,e,t){let n=e,s=Hn("where",r);return so._create(s,n,t)}var io=class r extends no{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:Wt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,c=i.getFlattenedFilters();for(let u of c)N_(a,u),a=gu(a,u)})(e._query,t),new Un(e.firestore,e.converter,gu(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function P_(...r){return r.forEach(e=>d0("or",e)),io._create("or",r)}var Fd=class r extends ro{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new r(e,t)}_apply(e){let t=(function(s,i,a){if(s.startAt!==null)throw new q(F.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new q(F.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new ir(i,a)})(e._query,this._field,this._direction);return new Un(e.firestore,e.converter,hE(e._query,t))}};function Ud(r,e="asc"){let t=e,n=Hn("orderBy",r);return Fd._create(n,t)}var Ld=class r extends ro{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){return new Un(e.firestore,e.converter,Ia(e._query,this._limit,this._limitType))}};function Hd(r){return FC("limit",r),Ld._create("limit",r,"F")}function A_(r,e,t){if(typeof(t=xe(t))=="string"){if(t==="")throw new q(F.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!dd(e)&&t.indexOf("/")!==-1)throw new q(F.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(ye.fromString(t));if(!se.isDocumentKey(n))throw new q(F.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return hd(r,new se(n))}if(t instanceof He)return hd(r,t._key);throw new q(F.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ja(t)}.`)}function b_(r,e){if(!Array.isArray(r)||r.length===0)throw new q(F.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function N_(r,e){let t=(function(s,i){for(let a of s)for(let c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new q(F.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new q(F.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}function d0(r,e){if(!(e instanceof so||e instanceof io))throw new q(F.INVALID_ARGUMENT,`Function ${r}() requires AppliableConstraints created with a call to 'where(...)', 'or(...)', or 'and(...)'.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function v_(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var p0={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vd=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Xa(e)}set(e,t,n){this._verifyNotCommitted();let s=Cr(e,this._firestore),i=bu(s.converter,t,n),a=_u(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,lt.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=Cr(e,this._firestore),a;return a=typeof(t=xe(t))=="string"||t instanceof or?Ed(this._dataReader,"WriteBatch.update",i._key,t,n,s):Cd(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,lt.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=Cr(e,this._firestore);return this._mutations=this._mutations.concat(new sr(t._key,lt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new q(F.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function Cr(r,e){if((r=xe(r)).firestore!==e)throw new q(F.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var g0=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Xa(e)}get(e){let t=Cr(e,this._firestore),n=new lu(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return re(24041);let i=s[0];if(i.isFoundDocument())return new to(this._firestore,n,i.key,i,t.converter);if(i.isNoDocument())return new to(this._firestore,n,t._key,null,t.converter);throw re(18433,{doc:i})})}set(e,t,n){let s=Cr(e,this._firestore),i=bu(s.converter,t,n),a=_u(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,n);return this._transaction.set(s._key,a),this}update(e,t,n,...s){let i=Cr(e,this._firestore),a;return a=typeof(t=xe(t))=="string"||t instanceof or?Ed(this._dataReader,"Transaction.update",i._key,t,n,s):Cd(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,a),this}delete(e){let t=Cr(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Md=class extends g0{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Cr(e,this._firestore),n=new Ci(this._firestore);return super.get(e).then(s=>new kn(this._firestore,n,t._key,s._document,new Pn(!1,!1),t.converter))}};function vu(r,e,t){r=Qt(r,nn);let n={...p0,...t};(function(a){if(a.maxAttempts<1)throw new q(F.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n);let s=Di(r);return T_(s,i=>e(new Md(r,i)),n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function us(r){r=Qt(r,He);let e=Qt(r.firestore,nn),t=Di(e);return D_(t,r._key,{source:"server"}).then(n=>O_(e,r,n))}function Er(r,e,t){r=Qt(r,He);let n=Qt(r.firestore,nn),s=bu(r.converter,e,t),i=Xa(n);return qd(n,[_u(i,"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,lt.none())])}function Ii(r){return qd(Qt(r.firestore,nn),[new sr(r._key,lt.none())])}function yn(r,...e){r=xe(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||v_(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(v_(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,c;if(r instanceof He)a=Qt(r.firestore,nn),c=Ya(r._key.path),i={next:l=>{e[n]&&e[n](O_(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=Qt(r,Un);a=Qt(l.firestore,nn),c=l._query;let B=new Ci(a);i={next:f=>{e[n]&&e[n](new Hr(a,B,l,f))},error:e[n+1],complete:e[n+2]},f0(r._query)}let u=Di(a);return w_(u,c,s,i)}function qd(r,e){let t=Di(r);return I_(t,e)}function O_(r,e,t){let n=t.docs.get(e._key),s=new Ci(r);return new kn(r,s,e._key,n,new Pn(t.hasPendingWrites,t.fromCache),e.converter)}function oo(r){return r=Qt(r,nn),Di(r),new Vd(r,e=>qd(r,e))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var S_="@firebase/firestore",R_="4.21.0";(function(e,t=!0){RC(Ss),Xn(new Gt("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),c=new nn(new Oc(n.getProvider("auth-internal")),new kc(a,n.getProvider("app-check-internal")),UC(a,s),a);return i={useFetchStreams:t,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),Xt(S_,R_,e),Xt(S_,R_,"esm2020")})();async function m0(r,e,t,n){if(n=n.trim(),!n||n.length>1500)throw Error("length");let s=at(mr(e,"messages")),i=oo(r);i.set(at(e,"clocks",t),{at:rn(),mid:s.id}),i.set(s,{v:1,sender:t,body:n,at:rn()}),await i.commit()}function Su(r,e,t,n,s={}){return vu(r,async i=>{if((await i.get(e)).data()?.sid!==t)throw Error("changed");i.update(e,{phase:n,...s})})}async function Ru(r,e={}){let t=document.querySelector('meta[name="riven-token"]')?.content;if(!t)throw Error("native");let n=await fetch("/api/together/"+r,{method:"POST",headers:{"Content-Type":"application/json","X-Riven-Token":t},body:JSON.stringify(e)});if(!n.ok)throw Error("native");return n.json()}async function C0(r,e){if(await r.setLocalDescription(e),r.iceGatheringState!=="complete"&&await new Promise(t=>{let n=()=>{clearTimeout(i),r.removeEventListener("icegatheringstatechange",s),t()},s=()=>{r.iceGatheringState==="complete"&&n()},i=setTimeout(n,6e3);r.addEventListener("icegatheringstatechange",s),s()}),!r.localDescription?.sdp.includes("a=candidate:"))throw Error("ice");return r.localDescription.sdp}function x_({db:r,user:e,body:t,panel:n,node:s,row:i,button:a,field:c,fail:u,iceServers:l}){let B=e.uid,f=new Map,m=s("section"),I=s("section"),g=s("section"),O=s("output"),x=s("div"),U=s("select");U.setAttribute("aria-label","Mikrofon"),U.add(new Option("Varsay\u0131lan mikrofon",""));async function J(){if(!navigator.mediaDevices)return;let S=U.value,z=await navigator.mediaDevices.enumerateDevices();U.length=1;for(let j of z)j.kind==="audioinput"&&j.deviceId&&j.deviceId!=="default"&&U.add(new Option(j.label||"Mikrofon "+U.length,j.deviceId));[...U.options].some(j=>j.value===S)&&(U.value=S)}J().catch(()=>{});let X=document.querySelector("#together-open"),ae=!1,Te=()=>{X.textContent=Y?.kind==="voice"?"Together \xB7 Ses":Y?.kind==="game"?"Together \xB7 D\xFCnya":ae||[...f.values()].some(S=>S.ring||S.unread)?"Together \xB7 Yeni":"Corbel Together"},Y,w,_=!1,D=!1,b=!1,T=0;t.append(m,O,I,g,i(U,a("Cihazlar\u0131 yenile",J)),x);let R=S=>{O.textContent=S},y=yn(mr(r,"blocks",B,"users"),S=>{x.replaceChildren(...S.docs.map(z=>a("Engeli kald\u0131r \xB7 "+z.id.slice(0,8),()=>Ii(z.ref))))},u);function we(S,z=!0){let j=Y;j&&(Y=null,clearTimeout(j.timer),clearTimeout(j.lost),j.stream?.getTracks().forEach(te=>te.stop()),j.audio&&(j.audio.pause(),j.audio.srcObject=null),j.pc?.close(),j.socket?.close(),j.kind==="game"&&Ru("close").catch(()=>{}),z&&Su(r,j.p.ref,j.sid,"closed").catch(()=>{}),m.replaceChildren(),U.disabled=!1,R(S),Te())}function Bt(S){Y===S&&(we("Ba\u011Flant\u0131 kesildi. Yeni davet gerekebilir. K\u0131s\u0131tl\u0131 a\u011Flarda yetkili TURN gerekebilir."),S.kind==="game"&&S.caller&&b&&O.append(a("Yeniden davet et",()=>{if(f.get(S.p.uid)!==S.p||T!==S.generation)throw Error("changed");return ot(S.p,"game")})))}async function Cs(S){let z=await S.pc.getStats();if(Y===S)for(let j of z.values()){if(j.type!=="transport"||!j.selectedCandidatePairId)continue;let te=z.get(j.selectedCandidatePairId),De=[z.get(te?.localCandidateId)?.candidateType,z.get(te?.remoteCandidateId)?.candidateType];De.every(Boolean)&&(S.route.textContent=De.includes("relay")?"TURN aktarmas\u0131":"Do\u011Frudan P2P")}}function Dn(S,z){if(Y)throw Error("busy");let j={p:S,generation:T,sid:z.sid,kind:z.kind,caller:z.caller===B,status:s("strong","Yan\u0131t bekleniyor\u2026")};return Y=j,j.route=s("small"),j.timer=setTimeout(()=>{j===Y&&we("Davet zaman a\u015F\u0131m\u0131na u\u011Frad\u0131.")},12e4),m.replaceChildren(s("strong",S.name+" \xB7 "+(z.kind==="game"?"D\xFCnya":"Ses")),j.status,j.route,a("Sonland\u0131r",()=>we("Oturum kapand\u0131."))),R(""),Te(),j}async function ot(S,z){if(z==="game"&&!b){R("\xD6nce Fabric 26.1.2 i\xE7inde ESC \u2192 D\xFCnyay\u0131 Payla\u015F se\xE7.");return}let j={kind:z,sid:crypto.randomUUID(),v:1,at:rn(),caller:B,phase:"ring"},te=Dn(S,j);try{await Er(S.ref,j)}catch(De){throw Y===te&&we("Davet g\xF6nderilemedi. Tekrar denemeden \xF6nce 10 saniye bekle.",!1),De}}function sn(S,z){z.binaryType="arraybuffer";let j=()=>{Bt(S)};z.onclose=z.onerror=j;let te=[],De=!1,Oe=0;z.onmessage=le=>{if(!(le.data instanceof ArrayBuffer)||le.data.byteLength>16389||(S.socket?.bufferedAmount||0)+Oe>8388608)return j();De?S.socket.send(le.data):(te.push(le.data),Oe+=le.data.byteLength)},z.onopen=async()=>{try{if(Y!==S)return z.close();let le=await Ru("connect",{host:S.caller,generation:S.generation});if(Y!==S)return;let Ve=S.socket=new WebSocket("ws://127.0.0.1:"+le.ws);Ve.binaryType="arraybuffer",Ve.onopen=()=>Ve.send(le.token),Ve.onclose=Ve.onerror=j,Ve.onmessage=yt=>{if(!De&&yt.data==="ready"){De=!0;for(let Nt of te)Ve.send(Nt);if(te.length=0,Oe=0,S.status.textContent=S.caller?"D\xFCnya ba\u011Flant\u0131s\u0131 haz\u0131r":"\xC7ok Oyunculu \u2192 Do\u011Frudan Ba\u011Flan",!S.caller){let Nt="127.0.0.1:"+le.port;m.append(i(s("code",Nt),a("Adresi kopyala",()=>navigator.clipboard.writeText(Nt))))}}else De&&yt.data instanceof ArrayBuffer&&z.bufferedAmount<8388608?z.send(yt.data):j()}}catch{j()}}}async function Es(S,z){if(Y!==S)return;let j=S.kind==="voice",te=S.pc=new RTCPeerConnection({iceServers:l});if(S.status.textContent="Ba\u011Flan\u0131yor\u2026",te.onconnectionstatechange=()=>{if(Y!==S)return;let le=te.connectionState;le==="connected"?(Cs(S).catch(()=>{}),clearTimeout(S.timer),clearTimeout(S.lost),!j&&S.socket?.readyState===1&&(S.status.textContent="D\xFCnya ba\u011Fl\u0131"),j&&(S.status.textContent="Ses ba\u011Fl\u0131")):le==="failed"?Bt(S):le==="disconnected"&&(S.status.textContent="Ba\u011Flant\u0131 kesildi, yeniden deneniyor\u2026",clearTimeout(S.lost),S.lost=setTimeout(()=>{Bt(S)},12e3))},j){U.disabled=!0;let le=await navigator.mediaDevices.getUserMedia({video:!1,audio:{...U.value?{deviceId:{exact:U.value}}:{},echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});if(Y!==S){le.getTracks().forEach(Nt=>Nt.stop());return}S.stream=le;let Ve=le.getAudioTracks()[0];te.addTrack(Ve,le),Ve.onended=()=>{Y===S&&we("Mikrofon ba\u011Flant\u0131s\u0131 kesildi.")};let yt=a("Sessize al",()=>{Ve.enabled=!Ve.enabled,yt.textContent=Ve.enabled?"Sessize al":"Mikrofonu a\xE7"});m.append(yt),te.ontrack=Nt=>{if(Y!==S||Nt.track.kind!=="audio")return;let ki=S.audio=new Audio;ki.srcObject=new MediaStream([Nt.track]),ki.play().catch(()=>{Y===S&&m.append(a("Sesi ba\u015Flat",()=>ki.play()))})}}else S.caller?sn(S,te.createDataChannel("corbel-v1",{ordered:!0})):te.ondatachannel=le=>{if(le.channel.label!=="corbel-v1"||S.channel)return le.channel.close();S.channel=le.channel,sn(S,le.channel)};S.caller||await te.setRemoteDescription({type:"offer",sdp:z.offer});let De=S.caller?"offer":"answer",Oe=await C0(te,S.caller?await te.createOffer():await te.createAnswer());Y===S&&await Su(r,S.p.ref,S.sid,De,{[De]:Oe})}function me(){I.replaceChildren();for(let S of f.values()){S.unread&&I.append(a(S.name+" \xB7 Yeni mesaj",()=>$t(S)));let z=S.ring;z&&I.append(s("article",s("strong",S.name+(z.kind==="voice"?" ar\u0131yor":" d\xFCnyas\u0131na davet ediyor")),s("small","Kabul edersen do\u011Frudan ba\u011Flant\u0131 i\xE7in IP adresin payla\u015F\u0131labilir."),i(a("Kabul et",async()=>{let j=Dn(S,z);try{await Su(r,S.ref,z.sid,"accepted")}catch(te){throw Y===j&&we("Davet ge\xE7ersiz.",!1),te}}),a("Reddet",()=>Su(r,S.ref,z.sid,"closed")))))}Te()}async function Ne(S,z){if(_||z.metadata.fromCache||z.metadata.hasPendingWrites)return;let j=z.data(),te=Y;if(clearTimeout(S.timer),S.ring=null,j?.phase==="ring"&&j.caller!==B){let De=j.at.toMillis()+12e4-Date.now();De>0&&(S.ring=j,S.timer=setTimeout(()=>{S.ring=null,me()},De))}if(me(),!(!te||te.p!==S)&&!(!j||te.caller&&!te.confirmed&&j.sid!==te.sid)){if(j.sid===te.sid&&(te.confirmed=!0),j.sid!==te.sid||j.phase==="closed")return we("Kar\u015F\u0131 taraf oturumu kapatt\u0131.",!1);try{!te.pc&&(j.phase==="accepted"&&te.caller||j.phase==="offer"&&!te.caller)?await Es(te,j):j.phase==="answer"&&te.caller&&te.pc&&!te.answered&&(te.answered=!0,await te.pc.setRemoteDescription({type:"answer",sdp:j.answer}))}catch(De){Y===te&&we(De.name==="NotAllowedError"?"Mikrofon izni verilmedi.":"Ba\u011Flant\u0131 kurulamad\u0131. Cihaz\u0131 ve a\u011F\u0131 kontrol et.")}}}function ct(){w?.stop(),w=null,g.replaceChildren()}function qe(S){n.open&&!document.hidden&&w?.p===S&&S.last&&S.last.sender!==B&&S.unread&&(S.readAt=S.last.at.toMillis(),S.unread=!1,me(),Er(at(S.link,"reads",B),{at:rn()}).catch(u))}let ft=()=>{w&&qe(w.p)};document.addEventListener("visibilitychange",ft),n.addEventListener("corbel-open",ft);function $t(S){ct();let z=s("div"),j=c("Mesaj yaz"),te=s("small");z.className="corbel-feed",j.maxLength=1500;let De=a("G\xF6nder",async()=>{await m0(r,S.link,B,j.value),j.value=""});j.onkeydown=le=>{le.key==="Enter"&&De.click()},g.append(i(s("strong",S.name+" \xB7 Son 50 mesaj"),a("Sohbeti kapat",ct)),z,te,i(j,De));let Oe=[yn(ao(mr(S.link,"messages"),Ud("at","desc"),Hd(50)),le=>{z.replaceChildren(...le.docs.reverse().map(Ve=>{let yt=Ve.data();return s("p",s("strong",yt.sender===B?"Sen \xB7 ":S.name+" \xB7 "),yt.body)})),z.scrollTop=z.scrollHeight},u),yn(at(S.link,"reads",S.uid),le=>{te.textContent=le.data()?.at?"Son okuma \xB7 "+le.data().at.toDate().toLocaleString("tr-TR"):""},u)];w={p:S,stop:()=>Oe.forEach(le=>le())},qe(S),j.focus()}let Yt=at(r,"presence",B),an=!1,Ri="",Ro=0,Pi=a("Durumu payla\u015F",async()=>{if(an){an=!1;try{await Ii(Yt)}catch(S){throw an=!0,S}Pi.textContent="Durumu payla\u015F"}else await Ni(),an=!0,Pi.textContent="Durumu gizle"});t.append(i(Pi,s("small","Bu oturumda arkada\u015Flar\u0131na \xE7evrimi\xE7i durumunu ve d\xFCnya payla\u015F\u0131m\u0131n\u0131 g\xF6ster.")),s("small","Ses ve d\xFCnya ba\u011Flant\u0131lar\u0131nda kar\u015F\u0131 taraf IP adresini g\xF6rebilir."));async function Ni(){let S=b?"world":"online";Ro=Date.now(),Ri=S,await Er(Yt,{status:S,at:rn()})}function _s(S,z,j){return a("Engelle",async()=>{if(!confirm(z+" engellensin ve ba\u011Flant\u0131 silinsin mi?"))return;let te=oo(r);te.set(at(r,"blocks",B,"users",S),{at:rn()}),te.delete(j),await te.commit()})}function Po(S){S.ref=at(S.link,"sessions","current");let z=()=>{Y?.p===S&&we("Arkada\u015F eri\u015Fimi sona erdi.",!1)},j=ao(mr(S.link,"messages"),Ud("at","desc"),Hd(1));function te(){S.unread=S.last?.sender===S.uid&&S.last.at?.toMillis()>(S.readAt||0),me(),qe(S)}let De=[yn(S.ref,{includeMetadataChanges:!0},Oe=>Ne(S,Oe),z),yn(j,Oe=>{S.last=Oe.docs[0]?.data(),te()},z),yn(at(S.link,"reads",B),Oe=>{Oe.metadata.hasPendingWrites||(S.readAt=Math.max(S.readAt||0,Oe.data()?.at?.toMillis()||0),te())},z)];S.badge=s("small","Durum gizli veya \xE7evrimd\u0131\u015F\u0131"),De.push(yn(at(r,"presence",S.uid),Oe=>{clearTimeout(S.expiry);let le=Oe.data(),Ve=(le?.at?.toMillis()||0)+18e4-Date.now(),yt=()=>S.badge.textContent="Durum gizli veya \xE7evrimd\u0131\u015F\u0131";if(Ve<=0)return yt();S.badge.textContent=le.status==="world"?"D\xFCnya payla\u015F\u0131yor":"\xC7evrimi\xE7i",S.expiry=setTimeout(yt,Ve)},()=>S.badge.textContent="Durum al\u0131namad\u0131")),S.stop=()=>{clearTimeout(S.expiry),clearTimeout(S.timer),De.forEach(Oe=>Oe()),w?.p===S&&ct(),z()}}async function No(){if(!(_||D||!document.querySelector('meta[name="riven-token"]'))){D=!0;try{let S=await Ru("sync",{friends:[...f.values()].map(({uid:z,name:j})=>({uid:z,name:j}))});if(_)return;b=S.sharing,T=S.generation,Y?.caller&&(!b||Y.generation!==T)&&Y.kind==="game"&&we("Payla\u015F\u0131m durdu."),S.invite&&f.has(S.invite)&&await ot(f.get(S.invite),"game")}catch(S){S.message!=="native"&&u(S)}finally{D=!1}}}let Oi=setInterval(No,2500),xi=setInterval(()=>{an&&(Date.now()-Ro>=12e4||Ri!==(b?"world":"online"))&&Ni().catch(u)},15e3);function ys(){if(clearInterval(xi),an&&Ii(Yt).catch(()=>{}),!_){_=!0,clearInterval(Oi),y(),we(""),ct();for(let S of f.values())S.stop();f.clear(),Te(),document.removeEventListener("visibilitychange",ft),n.removeEventListener("corbel-open",ft),window.removeEventListener("pagehide",ys),Ru("logout").catch(()=>{})}}return window.addEventListener("pagehide",ys),{dispose:ys,block:_s,update(S){ae=S.some(j=>j.data().receiver===B&&j.data().state==="pending");let z=new Set;for(let j of S){let te=j.data();if(te.state!=="friends")continue;let De=te.sender===B?te.receiver:te.sender;if(z.add(De),!f.has(De)){let Oe={uid:De,name:te.sender===B?te.toName:te.fromName,link:j.ref};f.set(De,Oe),Po(Oe)}}for(let[j,te]of f)z.has(j)||(te.stop(),f.delete(j));me(),No()},actions(S){let z=f.get(S);return i(z.badge,a("Mesaj",()=>$t(z)),a("Sesli ara",()=>ot(z,"voice")),a("Davet et",()=>ot(z,"game")),_s(S,z.name,z.link))}}}var E0="firebase",_0="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xt(E0,_0,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Y_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var X_=Y_,Z_=new In("auth","Firebase",Y_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xu=new Yn("@firebase/auth");function lo(r,...e){xu.logLevel<=de.WARN&&xu.warn(`Auth (${Ss}): ${r}`,...e)}function Nu(r,...e){xu.logLevel<=de.ERROR&&xu.error(`Auth (${Ss}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wr(r,...e){throw dp(r,...e)}function hs(r,...e){return dp(r,...e)}function ku(r,e,t){let n={...X_(),[e]:t};return new In("auth","Firebase",n).create(e,{appName:r.name})}function yr(r){return ku(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function dp(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return Z_.create(r,...e)}function ie(r,e,...t){if(!r)throw dp(e,...t)}function wn(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Nu(e),new Error(e)}function go(r,e){r||wn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function y0(){return k_()==="http:"||k_()==="https:"}function k_(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function w0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(y0()||vg()||"connection"in navigator)?navigator.onLine:!0}function D0(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fs=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,go(t>e,"Short delay should be less than long delay!"),this.isMobile=Ag()||Sg()}get(){return w0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I0(r,e){go(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fu=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;wn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;wn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;wn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var T0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var A0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],b0=new fs(3e4,6e4),ey=new WeakMap;function v0(r){return r instanceof At?ey.get(r):void 0}function ze(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function _t(r,e,t,n,s={}){return ty(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let c=zo({...a,key:r.config.apiKey}).slice(1),u=await r._getAdditionalHeaders();u["Content-Type"]="application/json",r.languageCode&&(u["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:u,...i};return bg()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&vs(r.emulatorConfig.host)&&(l.credentials="include"),Fu.fetch()(await ny(r,r.config.apiHost,t,c),l)})}async function ty(r,e,t){r._canInitEmulator=!1;let n={...T0,...e};try{let s=new $d(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw uo(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let c=i.ok?a.errorMessage:a.error.message,[u,l]=c.split(" : "),B;if(u==="FEDERATED_USER_ID_ALREADY_LINKED")B=uo(r,"credential-already-in-use",a);else if(u==="EMAIL_EXISTS")B=uo(r,"email-already-in-use",a);else if(u==="USER_DISABLED")B=uo(r,"user-disabled",a);else{let f=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");B=l?ku(r,f,l):hs(r,f)}throw i.ok||ey.set(B,i.status),B}}catch(s){if(s instanceof At)throw s;wr(r,"network-request-failed",{message:String(s)})}}async function Dr(r,e,t,n,s={}){let i=await _t(r,e,t,n,s);return"mfaPendingCredential"in i&&wr(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function ny(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?I0(r.config,s):`${r.config.apiScheme}://${s}`;return A0.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function S0(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var $d=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(hs(this.auth,"network-request-failed")),b0.get())})}};function uo(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=hs(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F_(r){return r!==void 0&&r.enterprise!==void 0}var Lu=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return S0(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ry(r,e){return _t(r,"GET","/v2/recaptchaConfig",ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function R0(r,e){return _t(r,"POST","/v1/accounts:delete",e)}async function Vu(r,e){return _t(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ho(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sy(r,e=!1){let t=xe(r),n=await t.getIdToken(e),s=pp(n);ie(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:ho(jd(s.auth_time)),issuedAtTime:ho(jd(s.iat)),expirationTime:ho(jd(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function jd(r){return Number(r)*1e3}function pp(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Nu("JWT malformed, contained fewer than 3 sections"),null;try{let s=Ko(t);return s?JSON.parse(s):(Nu("Failed to decode base64 JWT payload"),null)}catch(s){return Nu("Caught error parsing JWT payload as JSON",s?.toString()),null}}function L_(r){let e=pp(r);return ie(e,"internal-error"),ie(typeof e.exp<"u","internal-error"),ie(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function mo(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw gp(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function gp(r){return r instanceof At?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yd=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(gp(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=v0(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Co=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ho(this.lastLoginAt),this.creationTime=ho(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mu(r){let e=r.auth,t=await r.getIdToken(),n=await mo(r,Vu(e,{idToken:t}));ie(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?iy(s.providerUserInfo):[],a=P0(r.providerData,i),c=r.isAnonymous,u=!(r.email&&s.passwordHash)&&!a?.length,l=c?u:!1,B={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Co(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,B)}async function Xu(r){let e=xe(r);await Mu(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function P0(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function iy(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function N0(r,e){let t=await ty(r,{},async()=>{let n=zo({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await ny(r,s,"/v1/token",`key=${i}`),c=await r._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:n};return r.emulatorConfig&&vs(r.emulatorConfig.host)&&(u.credentials="include"),Fu.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function O0(r,e){return _t(r,"POST","/v2/accounts:revokeToken",ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bo=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){ie(e.idToken,"internal-error"),ie(typeof e.idToken<"u","internal-error"),ie(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):L_(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ie(e.length!==0,"internal-error");let t=L_(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ie(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await N0(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(ie(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(ie(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(ie(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return wn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _r(r,e){ie(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var jn=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new Yd(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Co(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await mo(this,this.stsTokenManager.getToken(this.auth,e));if(ie(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){lo(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return sy(this,e)}reload(){return Xu(this)}_assign(e){this!==e&&(ie(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ie(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Mu(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(xt(this.auth.app))return Promise.reject(yr(this.auth));let e=await this.getIdToken();return await mo(this,R0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,B=t.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:I,providerData:g,stsTokenManager:O}=t;ie(f&&O,e,"internal-error");let x=Bo.fromJSON(this.name,O);ie(typeof f=="string",e,"internal-error"),_r(n,e.name),_r(s,e.name),ie(typeof m=="boolean",e,"internal-error"),ie(typeof I=="boolean",e,"internal-error"),_r(i,e.name),_r(a,e.name),_r(c,e.name),_r(u,e.name),_r(l,e.name),_r(B,e.name);let U=new r({uid:f,auth:e,email:s,emailVerified:m,displayName:n,isAnonymous:I,photoURL:a,phoneNumber:i,tenantId:c,stsTokenManager:x,createdAt:l,lastLoginAt:B});return g&&Array.isArray(g)&&(U.providerData=g.map(J=>({...J}))),u&&(U._redirectEventId=u),U}static async _fromIdTokenResponse(e,t,n=!1){let s=new Bo;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await Mu(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];ie(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?iy(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,c=new Bo;c.updateFromIdToken(n);let u=new r({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Co(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(u,l),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var V_=new Map;function ls(r){go(r instanceof Function,"Expected a class definition");let e=V_.get(r);return e?(go(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,V_.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gu=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Gu.type="NONE";var Eo=Gu;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kd(r,e,t){return`firebase:${r}:${e}:${t}`}var fo=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=Kd(this.userKey,i.apiKey,a),this.fullPersistenceKey=Kd("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:jn._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Vu(this.auth,{idToken:e}).catch(()=>{});return t?jn._fromGetAccountInfoResponse(this.auth,t,e):null}return jn._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(ls(Eo),e,n);let s=Kd(n,e.config.apiKey,e.name),i=null,a=null,c=new Set;for(let g of t){let O=null;try{O=await g._get(s)}catch{c.add(g);continue}if(O)try{let x;if(typeof O=="string"){let U=await Vu(e,{idToken:O}).catch(()=>{});if(!U)break;x=await jn._fromGetAccountInfoResponse(e,U,O)}else x=jn._fromJSON(e,O);i=x,a=g;break}catch{}}let u=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:O,timedOut:x}=await g._probeAvailability();if(O)return g;x&&(c.add(g),u.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),B=l[0]||ls(Eo),f=null;a&&i&&(a!==B&&(f=i),B=a);let m=u.has(B)?i:null,I=l.filter(g=>g._shouldAllowMigration);return!B._shouldAllowMigration||!I.length&&!u.has(B)?new r(B,e,n,m):(u.has(B)||(B=I[0],f&&await B._set(s,f.toJSON())),await Promise.all(t.map(async g=>{if(g!==B&&!c.has(g))try{await g._remove(s)}catch{}})),new r(B,e,n,m))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M_(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ay(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(x0(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(cy(e))return"Blackberry";if(uy(e))return"Webos";if(k0(e))return"Safari";if((e.includes("chrome/")||F0(e))&&!e.includes("edge/"))return"Chrome";if(oy(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function x0(r=dt()){return/firefox\//i.test(r)}function k0(r=dt()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function F0(r=dt()){return/crios\//i.test(r)}function ay(r=dt()){return/iemobile/i.test(r)}function oy(r=dt()){return/android/i.test(r)}function cy(r=dt()){return/blackberry/i.test(r)}function uy(r=dt()){return/webos/i.test(r)}function L0(r=dt()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function V0(){return Rg()&&document.documentMode===10}function M0(r=dt()){return L0(r)||oy(r)||uy(r)||cy(r)||/windows phone/i.test(r)||ay(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ly(r,e=[]){let t;switch(r){case"Browser":t=M_(dt());break;case"Worker":t=`${M_(dt())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ss}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xd=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,c)=>{try{let u=e(i);a(u)}catch(u){c(u)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function G0(r,e={}){return _t(r,"GET","/v2/passwordPolicy",ze(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U0=6,Zd=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??U0,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ep=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Uu(this),this.idTokenSubscription=new Uu(this),this.beforeStateQueue=new Xd(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Z_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ls(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await fo.create(this,e)}catch(n){lo(`Failed to initialize persistence: ${n}`),this.persistenceManager=await fo.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){lo(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&ie(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Vu(this,{idToken:e}),n=await jn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(xt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,c=s?._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===c)&&u?.user&&(s=u.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return ie(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Mu(e)}catch(i){if(gp(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=D0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(xt(this.app))return Promise.reject(yr(this));let t=e?xe(e):null;return t&&ie(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ie(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return xt(this.app)?Promise.reject(yr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return xt(this.app)?Promise.reject(yr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ls(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await G0(this),t=new Zd(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new In("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await O0(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&ls(e)||this._popupRedirectResolver;ie(t,this,"argument-error"),this.redirectPersistenceManager=await fo.create(this,[ls(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=ku(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&ie(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ie(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}).catch(u=>{if(!a)if(typeof t!="function"&&t.error)t.error(u);else if(n)n(u);else throw u}),typeof t=="function"){let u=e.addObserver(t,n,s);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),c=ku(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw c.customData={originalError:i},c}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ie(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=ly(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(xt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&lo(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Ir(r){return xe(r)}var Uu=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Og(t=>this.observer=t)}get next(){return ie(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mp={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function H0(r){mp=r}function q0(r){return mp.loadJS(r)}function j0(){return mp.recaptchaEnterpriseScript}function K0(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tp=class{constructor(){this.enterprise=new np}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},np=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var J0="recaptcha-enterprise",po="NO_RECAPTCHA",G_="onFirebaseAuthREInstanceReady",_o=class r{constructor(e){this.type=J0,this.auth=Ir(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{ry(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new Lu(u);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(u=>{c(u)})})}function s(i,a,c){let u=window.grecaptcha;F_(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(po)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new tp().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async c=>{if(!t&&F_(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=j0();u.length!==0&&(u+=c+`&onload=${G_}`),r.scriptInjectionDeferred=new Ts,window[G_]=()=>{r.scriptInjectionDeferred?.resolve()},q0(u).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(c,i,a)}).catch(l=>{a(l)})}}).catch(c=>{a(c)})})}};_o.scriptInjectionDeferred=null;async function co(r,e,t,n=!1,s=!1){let i=new _o(r),a;if(s)a=po;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return n?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Bs(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await co(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await co(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await co(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await co(r,e,t,!1,!0);return n(r,c)}return Promise.reject(a)})}else{let i=await co(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function z0(r){let e=Ir(r),t=await ry(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Lu(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new _o(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cp(r,e){let t=Xo(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(Tn(i,e??{}))return s;wr(s,"already-initialized")}return t.initialize({options:e})}function W0(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(ls);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ds=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return wn("not implemented")}_getIdTokenResponse(e){return wn("not implemented")}_linkToIdToken(e,t){return wn("not implemented")}_getReauthenticationResolver(e){return wn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Q0(r,e){return _t(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $0(r,e){return Dr(r,"POST","/v1/accounts:signInWithPassword",ze(r,e))}async function hy(r,e){return _t(r,"POST","/v1/accounts:sendOobCode",ze(r,e))}async function Y0(r,e){return hy(r,e)}async function X0(r,e){return hy(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Z0(r,e){return Dr(r,"POST","/v1/accounts:signInWithEmailLink",ze(r,e))}async function eA(r,e){return Dr(r,"POST","/v1/accounts:signInWithEmailLink",ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yo=class r extends ds{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bs(e,t,"signInWithPassword",$0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Z0(e,{email:this._email,oobCode:this._password});default:wr(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bs(e,n,"signUpPassword",Q0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return eA(e,{idToken:t,email:this._email,oobCode:this._password});default:wr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ti(r,e){return Dr(r,"POST","/v1/accounts:signInWithIdp",ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tA="http://localhost",ps=class r extends ds{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):wr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Ti(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,Ti(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Ti(e,t)}buildRequest(){let e={requestUri:tA,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=zo(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function U_(r,e){return _t(r,"POST","/v1/accounts:sendVerificationCode",ze(r,e))}async function nA(r,e){return Dr(r,"POST","/v1/accounts:signInWithPhoneNumber",ze(r,e))}async function rA(r,e){let t=await Dr(r,"POST","/v1/accounts:signInWithPhoneNumber",ze(r,e));if(t.temporaryProof)throw uo(r,"account-exists-with-different-credential",t);return t}var sA={USER_NOT_FOUND:"user-not-found"};async function iA(r,e){let t={...e,operation:"REAUTH"};return Dr(r,"POST","/v1/accounts:signInWithPhoneNumber",ze(r,t),sA)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wo=class r extends ds{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return nA(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return rA(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return iA(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aA(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function oA(r){let e=As(bs(r)).link,t=e?As(bs(e)).deep_link_id:null,n=As(bs(r)).deep_link_id;return(n?As(bs(n)).link:null)||n||t||e||r}var Hu=class r{constructor(e){let t=As(bs(e)),n=t.apiKey??null,s=t.oobCode??null,i=aA(t.mode??null);ie(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=oA(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gs=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return yo._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=Hu.parseLink(t);return ie(n,"argument-error"),yo._fromEmailAndCode(e,n.code,n.tenantId)}};gs.PROVIDER_ID="password";gs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";gs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rp=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bi=class extends rp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Do=class r extends bi{constructor(){super("facebook.com")}static credential(e){return ps._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Do.FACEBOOK_SIGN_IN_METHOD="facebook.com";Do.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Io=class r extends bi{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ps._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};Io.GOOGLE_SIGN_IN_METHOD="google.com";Io.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var To=class r extends bi{constructor(){super("github.com")}static credential(e){return ps._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};To.GITHUB_SIGN_IN_METHOD="github.com";To.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ao=class r extends bi{constructor(){super("twitter.com")}static credential(e,t){return ps._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};Ao.TWITTER_SIGN_IN_METHOD="twitter.com";Ao.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cA(r,e){return Dr(r,"POST","/v1/accounts:signUp",ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vi=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await jn._fromIdTokenResponse(e,n,s),a=H_(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=H_(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function H_(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sp=class r extends At{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function By(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?sp._fromErrorAndOperation(r,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uA(r,e,t=!1){let n=await mo(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return vi._forOperation(r,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lA(r,e,t=!1){let{auth:n}=r;if(xt(n.app))return Promise.reject(yr(n));let s="reauthenticate";try{let i=await mo(r,By(n,s,e,r),t);ie(i.idToken,n,"internal-error");let a=pp(i.idToken);ie(a,n,"internal-error");let{sub:c}=a;return ie(r.uid===c,n,"user-mismatch"),vi._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&wr(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fy(r,e,t=!1){if(xt(r.app))return Promise.reject(yr(r));let n="signIn",s=await By(r,n,e),i=await vi._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}async function dy(r,e){return fy(Ir(r),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function py(r,e,t){ie(t.url?.length>0,r,"invalid-continue-uri"),ie(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,r,"invalid-dynamic-link-domain"),ie(typeof t.linkDomain>"u"||t.linkDomain.length>0,r,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(ie(t.iOS.bundleId.length>0,r,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(ie(t.android.packageName.length>0,r,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gy(r){let e=Ir(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Ep(r,e,t){let n=Ir(r),s={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&py(n,s,t),await Bs(n,s,"getOobCode",X0,"EMAIL_PASSWORD_PROVIDER")}async function _p(r,e,t){if(xt(r.app))return Promise.reject(yr(r));let n=Ir(r),a=await Bs(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",cA,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&gy(r),u}),c=await vi._fromIdTokenResponse(n,"signIn",a);return await n._updateCurrentUser(c.user),c}function yp(r,e,t){return xt(r.app)?Promise.reject(yr(r)):dy(xe(r),gs.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&gy(r),n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wp(r,e){let t=xe(r),s={requestType:"VERIFY_EMAIL",idToken:await r.getIdToken()};e&&py(t.auth,s,e);let{email:i}=await Y0(t.auth,s);i!==r.email&&await r.reload()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dp(r){return xe(r).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function q_(r,e){return _t(r,"POST","/v2/accounts/mfaEnrollment:start",ze(r,e))}function hA(r,e){return _t(r,"POST","/v2/accounts/mfaEnrollment:finalize",ze(r,e))}function BA(r,e){return _t(r,"POST","/v2/accounts/mfaEnrollment:start",ze(r,e))}function fA(r,e){return _t(r,"POST","/v2/accounts/mfaEnrollment:finalize",ze(r,e))}var qu="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ju=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(qu,"1"),this.storage.removeItem(qu),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dA=1e3,pA=10,ip=class extends ju{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=M0(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);V0()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,pA):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},dA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};ip.type="LOCAL";/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gA=1e3;function Jd(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function zd(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var ap=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=zd(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Jd(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=zd(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=zd(e);if(window.cookieStore){let c=(l=>{let B=l.changed.find(m=>m.name===n);B&&t(B.value),l.deleted.find(m=>m.name===n)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let s=Jd(n),i=setInterval(()=>{let c=Jd(n);c!==s&&(t(c),s=c)},gA),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};ap.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var op=class extends ju{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};op.type="SESSION";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mA(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ku=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let c=Array.from(a).map(async l=>l(t.origin,i)),u=await mA(c);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Ku.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function my(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cp=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((c,u)=>{let l=my("",20);s.port1.start();let B=setTimeout(()=>{u(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(f){let m=f;if(m.data.eventId===l)switch(m.data.status){case"ack":clearTimeout(B),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(B),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j_(){return window}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cy(){return typeof j_().WorkerGlobalScope<"u"&&typeof j_().importScripts=="function"}async function CA(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function EA(){return navigator?.serviceWorker?.controller||null}function _A(){return Cy()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ey="firebaseLocalStorageDb",yA=1,Si="firebaseLocalStorage",Ju="fbase_key",K_="firebase:auth:idb",wA=800,DA=3,J_=800,So=2500,Ai="DB_TIMEOUT",ms=class{constructor(e){this.request=e}toPromise(e=So){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(Ai))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function Zu(r,e){return r.transaction([Si],e?"readwrite":"readonly").objectStore(Si)}function IA(){let r=indexedDB.deleteDatabase(Ey);return new ms(r).toPromise()}function _y(){let r=indexedDB.open(Ey,yA);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(Ai)))},So);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(Si,{keyPath:Ju})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(Si))n=!0,e(i);else{i.close();try{await IA();let a=await _y();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function TA(r,e,t,n=So){let s=Zu(r,!0).put({[Ju]:e,value:t});return new ms(s).toPromise(n)}async function AA(r,e){let t=Zu(r,!1).get(e),n=await new ms(t).toPromise();return n===void 0?null:n.value}function bA(r,e,t=So){let n=Zu(r,!0).delete(e);return new ms(n).toPromise(t)}function vA(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function z_(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function Wd(r,e,t,n=So){let s=r.transaction([Si],"readwrite"),i=s.objectStore(Si);return new Promise((a,c)=>{let u=!1,l=!1,B={changed:!0,skipped:!1,existingValue:null},f=setTimeout(()=>{if(!u){u=!0;try{s.abort()}catch{}c(new Error(Ai))}},n),m=g=>{u||(u=!0,clearTimeout(f),a(g))},I=g=>{u||(u=!0,clearTimeout(f),c(g))};try{s.addEventListener("complete",()=>{l&&m(B)}),s.addEventListener("error",()=>I(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>I(vA(s)));let g=i.get(e);g.addEventListener("error",()=>I(g.error)),g.addEventListener("success",()=>{if(!u)try{let O=g.result,x=O?.value??null,{request:U,changed:J}=t(i,O);if(!U){B={changed:!1,skipped:!0,existingValue:x},l=!0;return}B={changed:J,skipped:!1,existingValue:x},U.addEventListener("error",()=>I(U.error)),U.addEventListener("success",()=>{l=!0})}catch(O){try{s.abort()}catch{}I(O)}})}catch(g){I(g)}})}var up=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=_y();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let u=this.dbPromise;this.dbPromise=null;try{(await u).close()}catch{}}if(a instanceof Error&&a.message===Ai||!t()||n++>DA)throw a}}}async initializeServiceWorkerMessaging(){return Cy()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ku._getInstance(_A()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await CA(),!this.activeServiceWorker)return;this.sender=new cp(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||EA()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await TA(e,qu,"1",J_),await bA(e,qu,J_)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Ai}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>Wd(i,e,(a,c)=>({changed:z_(c,t),request:a.put({[Ju]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>Wd(a,e,(c,u)=>{let l=u?.value??null;return n(l)?{changed:z_(u,t),request:c.put({[Ju]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>AA(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Ai&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>Wd(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=Zu(i,!1).getAll();return new ms(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&lo(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(K_);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(K_);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},wA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};up.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function W_(r,e){return _t(r,"POST","/v2/accounts/mfaSignIn:start",ze(r,e))}function SA(r,e){return _t(r,"POST","/v2/accounts/mfaSignIn:finalize",ze(r,e))}function RA(r,e){return _t(r,"POST","/v2/accounts/mfaSignIn:finalize",ze(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PS=K0("rcb"),NS=new fs(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ou="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function PA(r,e,t){if(!r._getRecaptchaConfig())try{await z0(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){ie(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Bs(r,i,"mfaSmsEnrollment",async(l,B)=>{if(B.phoneEnrollmentInfo.captchaResponse===po){ie(t?.type===Ou,l,"argument-error");let f=await Qd(l,B,t);return q_(l,f)}return q_(l,B)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{ie(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;ie(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Bs(r,a,"mfaSmsSignIn",async(B,f)=>{if(f.phoneSignInInfo.captchaResponse===po){ie(t?.type===Ou,B,"argument-error");let m=await Qd(B,f,t);return W_(B,m)}return W_(B,f)},"PHONE_PROVIDER").catch(B=>Promise.reject(B))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Bs(r,s,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===po){ie(t?.type===Ou,u,"argument-error");let B=await Qd(u,l,t);return U_(u,B)}return U_(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Qd(r,e,t){ie(t.type===Ou,r,"argument-error");let n=await t.verify();ie(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,c=s.phoneEnrollmentInfo.clientType,u=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:c,recaptchaVersion:u}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,c=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:c}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bo=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=Ir(e)}verifyPhoneNumber(e,t){return PA(this.auth,e,xe(t))}static credential(e,t){return wo._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?wo._fromTokenResponse(t,n):null}};bo.PROVIDER_ID="phone";bo.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vo=class extends ds{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ti(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Ti(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Ti(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function NA(r){return fy(r.auth,new vo(r),r.bypassAuthState)}function OA(r){let{auth:e,user:t}=r;return ie(t,e,"internal-error"),lA(t,new vo(r),r.bypassAuthState)}async function xA(r){let{auth:e,user:t}=r;return ie(t,e,"internal-error"),uA(t,new vo(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lp=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(c)(u)}catch(B){this.reject(B);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return NA;case"linkViaPopup":case"linkViaRedirect":return xA;case"reauthViaPopup":case"reauthViaRedirect":return OA;default:wr(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kA=new fs(2e3,1e4);var hp=class r extends lp{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ie(e,this.auth,"internal-error"),e}async onExecution(){go(this.filter.length===1,"Popup operations only handle one event");let e=my();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(hs(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(hs(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(hs(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,kA.get())}};e()}};hp.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var OS=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xS=new fs(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kS=new fs(5e3,15e3);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FS=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zu=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return wn("unexpected MultiFactorSessionType")}}},Bp=class r extends zu{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return hA(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return SA(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Wu=class{constructor(){}static assertion(e){return Bp._fromCredential(e)}};Wu.FACTOR_ID="phone";var Qu=class{static assertionForEnrollment(e,t){return $u._fromSecret(e,t)}static assertionForSignIn(e,t){return $u._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ie(typeof t.user?.auth<"u","internal-error");let n=await BA(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Yu._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};Qu.FACTOR_ID="totp";var $u=class r extends zu{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return ie(typeof this.secret<"u",e,"argument-error"),fA(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ie(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return RA(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},Yu=class r{constructor(e,t,n,s,i,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Pu(e)||Pu(t))&&(n=!0),n&&(Pu(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Pu(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Pu(r){return typeof r>"u"||r?.length===0}var Q_="@firebase/auth",$_="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fp=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ie(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function FA(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function LA(r){Xn(new Gt("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=n.options;ie(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:a,authDomain:c,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ly(r)},l=new ep(n,s,i,u);return W0(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Xn(new Gt("auth-internal",e=>{let t=Ir(e.getProvider("auth").getImmediate());return(n=>new fp(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Xt(Q_,$_,FA(r)),Xt(Q_,$_,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VA(){return document.getElementsByTagName("head")?.[0]??document}function MA(r){return new Promise((e,t)=>{let n=document.createElement("script");try{Xg(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=hs("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",VA().appendChild(n)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GA=300,LS=Ig("authIdTokenMaxAge")||GA;H0({loadJS:MA,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});LA("Browser");var el=(r,e)=>at(r,"profiles",e),UA=/^[A-Za-z0-9]{20,40}$/;async function yy(r,e,t){if(!/^[a-zA-Z0-9_]{3,20}$/.test(t))throw Error("name");await Er(el(r,e),{name:t})}async function wy(r,e,t){if(!UA.test(t)||e.id===t)throw Error("code");let n=await us(el(r,t));if(!n.exists())throw Error("code");let s=oo(r);s.set(at(r,"limits",e.id),{at:rn(),target:t}),s.set(at(r,"links",e.id+"_"+t),{sender:e.id,receiver:t,fromName:e.data().name,toName:n.data().name,state:"pending",created:rn()}),await s.commit()}function Ip(r,e,t){return vu(r,async n=>{let s=await n.get(e.ref);if(!s.exists()||!s.data().created.isEqual(e.data().created)||s.data().state!==e.data().state)throw Error("changed");t?n.update(e.ref,{state:"friends"}):n.delete(e.ref)})}function Dy(r,e,t,n){let s=ao(mr(r,"links"),P_(Gd("sender","==",e),Gd("receiver","==",e)));return yn(s,{includeMetadataChanges:!0},i=>{i.metadata.hasPendingWrites||t(i.docs,i.metadata.fromCache)},n)}function HA(r,e,t,n){let s=Ml(r,"together"),i=Cp(s,{persistence:Eo});i.languageCode="tr";let a=kd(s),c,u,l=0,B=!1,f=(Y,...w)=>{let _=document.createElement(Y);return _.append(...w),_},m=(...Y)=>f("div",...Y),I=(Y,w="text")=>{let _=f("input");return _.type=w,_.placeholder=Y,_.setAttribute("aria-label",Y),_},g=f("output");g.setAttribute("role","status");let O={busy:"\xD6nce etkin oturumu sonland\u0131r.",length:"Mesaj 1\u20131500 karakter olmal\u0131.",name:"Takma ad 3\u201320 harf, rakam veya alt \xE7izgi i\xE7ermeli (A-Z).",code:"Kendi kodun d\u0131\u015F\u0131nda ge\xE7erli bir arkada\u015F kodu gir.",changed:"\u0130stek de\u011Fi\u015Fti. Listeyi kontrol et.","auth/too-many-requests":"\xC7ok fazla deneme yap\u0131ld\u0131. Daha sonra tekrar dene.","auth/weak-password":"Daha g\xFC\xE7l\xFC bir parola se\xE7.","auth/invalid-credential":"E-posta veya parola hatal\u0131.","auth/invalid-email":"Ge\xE7erli bir e-posta gir.","auth/email-already-in-use":"Kay\u0131t tamamlanamad\u0131. Giri\u015F yapmay\u0131 veya parola s\u0131f\u0131rlamay\u0131 dene.","permission-denied":"\u0130\u015Flem reddedildi. Bekleyen istekleri kontrol et ve 30 saniye bekle."};function x(Y){g.textContent=O[Y.code||Y.message]||"\u0130\u015Flem tamamlanamad\u0131. Ba\u011Flant\u0131y\u0131 ve Firebase ayarlar\u0131n\u0131 kontrol et."}async function U(Y){if(!B){B=!0,g.textContent="\u0130\u015Fleniyor\u2026";try{await Y(),g.textContent==="\u0130\u015Fleniyor\u2026"&&(g.textContent="")}catch(w){x(w)}finally{B=!1}}}let J=(Y,w)=>{let _=f("button",Y);return _.type="button",_.onclick=()=>U(w),_};function X(){l++,c?.(),c=null,e.replaceChildren(),g.textContent=""}t.addEventListener("close",()=>{u||X()});async function ae(){if(X(),!t.open)return;let Y=l,w=i.currentUser,_=J("\xC7\u0131k\u0131\u015F yap",async()=>{u?.dispose(),u=null,await Dp(i),await ae()});if(!w){let me=I("E-posta","email"),Ne=I("Together parolas\u0131","password");Ne.autocomplete="current-password";let ct=async qe=>{let ft=Ne.value;if(Ne.value="",qe&&ft.length<10)throw{code:"auth/weak-password"};await(qe?_p:yp)(i,me.value.trim(),ft),await ae(),qe&&await Te()};Ne.onkeydown=qe=>{qe.key==="Enter"&&U(()=>ct(!1))},e.append(f("small","Ayr\u0131 sosyal hesap \u2022 Minecraft parolan\u0131 kullanma. Yeni parola en az 10 karakter olmal\u0131. Oturum launcher kapan\u0131nca biter."),me,Ne,m(J("Giri\u015F yap",()=>ct(!1)),J("Kay\u0131t ol",()=>ct(!0))),J("Parolam\u0131 unuttum",async()=>{await Ep(i,me.value.trim()),g.textContent="Kay\u0131tl\u0131 adres i\xE7in s\u0131f\u0131rlama ba\u011Flant\u0131s\u0131n\u0131 kontrol et."}),g);return}if(e.append(m(f("small",w.email),_),g),!w.emailVerified){e.append(f("small","E-posta adresini do\u011Frulad\u0131ktan sonra buraya d\xF6n."),m(J("Do\u011Frulad\u0131m",async()=>{await Xu(w),await w.getIdToken(!0),await ae()}),J("Tekrar g\xF6nder",Te)));return}let D=await us(el(a,w.uid));if(Y!==l)return;if(!D.exists()){let me=I("Kal\u0131c\u0131 takma ad");e.append(f("small","Kodunu bilenler takma ad\u0131n\u0131 g\xF6rebilir. Bu ad Minecraft kimli\u011Fi de\u011Fildir."),m(me,J("Profili olu\u015Ftur",async()=>{await yy(a,w.uid,me.value.trim()),await ae()})));return}let b=I("Arkada\u015F kodun");b.value=w.uid,b.readOnly=!0;let T=I("Arkada\u015F\u0131n\u0131n kodu"),R=I("\u0130sim veya kodla filtrele","search"),y=f("section"),we=f("small","Liste y\xFCkleniyor\u2026");e.append(f("strong",D.data().name+" \xB7 Arkada\u015F kodun"),m(b,J("Kopyala",async()=>{b.select(),await navigator.clipboard.writeText(w.uid),g.textContent="Kod kopyaland\u0131."})),m(T,J("\u0130stek g\xF6nder",async()=>{await wy(a,D,T.value.trim()),T.value="",g.textContent="\u0130stek g\xF6nderildi."})),R,we,y);let Bt=at(a,"names",D.data().name.toLowerCase()),Cs=I("Tam kullan\u0131c\u0131 ad\u0131"),Dn=f("small"),ot=J("Adla bulunmay\u0131 a\xE7",async()=>{let me=(await us(Bt)).data()?.uid===w.uid;me?await Ii(Bt):await Er(Bt,{uid:w.uid}),ot.textContent=me?"Adla bulunmay\u0131 a\xE7":"Adla bulunmay\u0131 kapat"});ot.disabled=!0,us(Bt).then(me=>{if(me.exists()&&me.data().uid!==w.uid){ot.textContent="Ad al\u0131nm\u0131\u015F \xB7 kod kullan";return}me.exists()&&(ot.textContent="Adla bulunmay\u0131 kapat"),ot.disabled=!1}).catch(()=>ot.textContent="Ad dizini kullan\u0131lam\u0131yor"),e.append(m(Cs,J("Ad\u0131 ara",async()=>{let me=Cs.value.trim().toLowerCase();if(T.value="",Dn.textContent="",!/^[a-z0-9_]{3,20}$/.test(me))throw Error("name");let Ne=(await us(at(a,"names",me))).data();if(!Ne||Ne.uid===w.uid){Dn.textContent="E\u015Fle\u015Fme yok.";return}T.value=Ne.uid,Dn.textContent="\u0130stek g\xF6ndermeden \xF6nce yukar\u0131daki kodu arkada\u015F\u0131nla do\u011Frula."})),Dn,f("small","Adla bulunmay\u0131 a\xE7arsan do\u011Frulanm\u0131\u015F \xFCyeler tam ad\u0131nla kodunu bulabilir."),ot),u=x_({db:a,user:w,body:e,panel:t,node:f,row:m,button:J,field:I,fail:x,iceServers:n}),e.append(R,we,y);let sn=[];function Es(){y.replaceChildren();for(let me of sn){let Ne=me.data(),ct=Ne.receiver===w.uid,qe=Ne.state==="friends",ft=ct?Ne.fromName:Ne.toName,$t=ct?Ne.sender:Ne.receiver;if(!(ft+" "+$t).toLowerCase().includes(R.value.trim().toLowerCase()))continue;let Yt=m();ct&&!qe&&Yt.append(J("Kabul et",()=>Ip(a,me,!0)),u.block($t,ft,me.ref)),Yt.append(J(qe?"Arkada\u015Fl\u0131ktan \xE7\u0131kar":ct?"Reddet":"Geri \xE7ek",async()=>{(!qe||confirm(ft+" arkada\u015Fl\u0131ktan \xE7\u0131kar\u0131ls\u0131n m\u0131?"))&&await Ip(a,me,!1)})),y.append(f("article",f("strong",ft+" \xB7 "+(qe?"Arkada\u015F":ct?"Gelen istek":"G\xF6nderildi")),f("small",$t),...qe?[u.actions($t)]:[],Yt))}y.childElementCount||y.append(f("small",R.value?"E\u015Fle\u015Fme yok.":"Hen\xFCz arkada\u015F veya istek yok."))}R.oninput=Es,c=Dy(a,w.uid,(me,Ne)=>{l===Y&&(u.update(me),sn=me,we.textContent=Ne?"Ba\u011Flant\u0131 bekleniyor\u2026":"G\xFCncel \xB7 "+me.length+" kay\u0131t",Es())},me=>{l===Y&&(we.textContent="Liste al\u0131namad\u0131",x(me))})}async function Te(){await wp(i.currentUser),g.textContent="Do\u011Frulama e-postas\u0131 g\xF6nderildi."}return()=>{u?t.dispatchEvent(new Event("corbel-open")):B?e.append(g):U(ae)}}return Xy(qA);})();
