var nv=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",a=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!a&&!r;if(a){let{createRequire:s}=await import("module");var c=s(import.meta.url)}var u=[],d="./this.program",p=(s,o)=>{throw o},v=import.meta.url,g="";function _(s){return t.locateFile?t.locateFile(s,g):g+s}var M,R;if(a){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var y=process.versions.node,x=y.split(".").slice(0,3);if(x=x[0]*1e4+x[1]*100+x[2].split("-")[0]*1,x<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+y+")");var L=c("fs");v.startsWith("file:")&&(g=c("path").dirname(c("url").fileURLToPath(v))+"/"),R=o=>{o=H(o)?new URL(o):o;var h=L.readFileSync(o);return w(Buffer.isBuffer(h)),h},M=async(o,h=!0)=>{o=H(o)?new URL(o):o;var f=L.readFileSync(o,h?void 0:"utf8");return w(h?Buffer.isBuffer(f):typeof f=="string"),f},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),p=(o,h)=>{throw process.exitCode=o,h}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{g=new URL(".",v).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(R=s=>{var o=new XMLHttpRequest;return o.open("GET",s,!1),o.responseType="arraybuffer",o.send(null),new Uint8Array(o.response)}),M=async s=>{if(H(s))return new Promise((h,f)=>{var m=new XMLHttpRequest;m.open("GET",s,!0),m.responseType="arraybuffer",m.onload=()=>{if(m.status==200||m.status==0&&m.response){h(m.response);return}f(m.status)},m.onerror=f,m.send(null)});var o=await fetch(s,{credentials:"same-origin"});if(o.ok)return o.arrayBuffer();throw new Error(o.status+" : "+o.url)}}else throw new Error("environment detection error");var D=console.log.bind(console),T=console.error.bind(console);w(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var B;typeof WebAssembly!="object"&&T("no native wasm support detected");var F=!1,b;function w(s,o){s||ce("Assertion failed"+(o?": "+o:""))}var H=s=>s.startsWith("file://");function z(){var s=qc();w((s&3)==0),s==0&&(s+=4),ke[s>>2]=34821223,ke[s+4>>2]=2310721022,ke[0]=1668509029}function W(){if(!F){var s=qc();s==0&&(s+=4);var o=ke[s>>2],h=ke[s+4>>2];(o!=34821223||h!=2310721022)&&ce(`Stack overflow! Stack cookie has been overwritten at ${Oe(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Oe(h)} ${Oe(o)}`),ke[0]!=1668509029&&ce("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class O extends Error{}class ie extends O{}class G extends O{constructor(o){super(o),this.excPtr=o;let h=rd(o);this.name=h[0],this.message=h[1]}}var Q=!0;(()=>{var s=new Int16Array(1),o=new Int8Array(s.buffer);if(s[0]=25459,o[0]!==115||o[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function ne(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,set(){ce(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function K(s){return()=>w(!1,`call to '${s}' via reference taken before Wasm module initialization`)}function Me(s){Object.getOwnPropertyDescriptor(t,s)&&ce(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`)}function ae(s){return s==="FS_createPath"||s==="FS_createDataFile"||s==="FS_createPreloadedFile"||s==="FS_unlink"||s==="addRunDependency"||s==="FS_createLazyFile"||s==="FS_createDevice"||s==="removeRunDependency"}function me(s,o){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,s)&&Object.defineProperty(globalThis,s,{configurable:!0,get(){o()}})}function ye(s,o){me(s,()=>{st(`\`${s}\` is not longer defined by emscripten. ${o}`)})}ye("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),ye("asm","Please use wasmExports instead");function Je(s){me(s,()=>{var o=`\`${s}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,h=s;h.startsWith("_")||(h="$"+s),o+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${h}')`,ae(s)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),st(o)}),lt(s)}function lt(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,get(){var o=`'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;ae(s)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),ce(o)}})}var le,Le,$e,qe,Ce,rt,Et,Se,ke,ft,xe,Re,Ne,Ye=!1;function ze(){var s=$e.buffer;qe=new Int8Array(s),rt=new Int16Array(s),Ce=new Uint8Array(s),Et=new Uint16Array(s),Se=new Int32Array(s),ke=new Uint32Array(s),ft=new Float32Array(s),xe=new Float64Array(s),Re=new BigInt64Array(s),Ne=new BigUint64Array(s)}w(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function gt(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)ge(t.preRun.shift());ne("preRun"),he(V)}function at(){w(!Ye),Ye=!0,W(),!t.noFSInit&&!E.initialized&&E.init(),se.init(),fr.__wasm_call_ctors(),E.ignorePermissions=!1}function yt(){if(W(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)De(t.postRun.shift());ne("postRun"),he(ue)}var re=0,oe=null,N={},Ue=null;function be(s){re++,t.monitorRunDependencies?.(re),s?(w(!N[s]),N[s]=1,Ue===null&&typeof setInterval<"u"&&(Ue=setInterval(()=>{if(F){clearInterval(Ue),Ue=null;return}var o=!1;for(var h in N)o||(o=!0,T("still waiting on run dependencies:")),T(`dependency: ${h}`);o&&T("(end of list)")},1e4))):T("warning: run dependency added without ID")}function Ze(s){if(re--,t.monitorRunDependencies?.(re),s?(w(N[s]),delete N[s]):T("warning: run dependency removed without ID"),re==0&&(Ue!==null&&(clearInterval(Ue),Ue=null),oe)){var o=oe;oe=null,o()}}function ce(s){t.onAbort?.(s),s="Aborted("+s+")",T(s),F=!0;var o=new WebAssembly.RuntimeError(s);throw Le?.(o),o}function et(s,o){return(...h)=>{w(Ye,`native function \`${s}\` called before runtime initialization`);var f=fr[s];return w(f,`exported native function \`${s}\` not found`),w(h.length<=o,`native function \`${s}\` called with ${h.length} args but expects ${o}`),f(...h)}}var He;function tt(){return t.locateFile?_("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function U(s){if(s==He&&B)return new Uint8Array(B);if(R)return R(s);throw"both async and sync fetching of the wasm failed"}async function C(s){if(!B)try{var o=await M(s);return new Uint8Array(o)}catch{}return U(s)}async function j(s,o){try{var h=await C(s),f=await WebAssembly.instantiate(h,o);return f}catch(m){T(`failed to asynchronously prepare wasm: ${m}`),H(He)&&T(`warning: Loading from a file URI (${He}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),ce(m)}}async function Ee(s,o,h){if(!s&&typeof WebAssembly.instantiateStreaming=="function"&&!H(o)&&!a)try{var f=fetch(o,{credentials:"same-origin"}),m=await WebAssembly.instantiateStreaming(f,h);return m}catch(S){T(`wasm streaming compile failed: ${S}`),T("falling back to ArrayBuffer instantiation")}return j(o,h)}function pe(){return{env:gd,wasi_snapshot_preview1:gd}}async function Ie(){function s(A,P){return fr=A.exports,$e=fr.memory,w($e,"memory not found in wasm exports"),ze(),fo=fr.__indirect_function_table,w(fo,"table not found in wasm exports"),c0(fr),Ze("wasm-instantiate"),fr}be("wasm-instantiate");var o=t;function h(A){return w(t===o,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),o=null,s(A.instance)}var f=pe();if(t.instantiateWasm)return new Promise((A,P)=>{try{t.instantiateWasm(f,(k,Y)=>{A(s(k,Y))})}catch(k){T(`Module.instantiateWasm callback failed with error: ${k}`),P(k)}});He??=tt();var m=await Ee(B,He,f),S=h(m);return S}class Fe{name="ExitStatus";constructor(o){this.message=`Program terminated with exit(${o})`,this.status=o}}var he=s=>{for(;s.length>0;)s.shift()(t)},ue=[],De=s=>ue.push(s),V=[],ge=s=>V.push(s),de=!0,Oe=s=>(w(typeof s=="number"),s>>>=0,"0x"+s.toString(16).padStart(8,"0")),Z=s=>hd(s),J=()=>dd(),st=s=>{st.shown||={},st.shown[s]||(st.shown[s]=1,a&&(s="warning: "+s),T(s))},xt=typeof TextDecoder<"u"?new TextDecoder:void 0,Te=(s,o=0,h=NaN)=>{for(var f=o+h,m=o;s[m]&&!(m>=f);)++m;if(m-o>16&&s.buffer&&xt)return xt.decode(s.subarray(o,m));for(var S="";o<m;){var A=s[o++];if(!(A&128)){S+=String.fromCharCode(A);continue}var P=s[o++]&63;if((A&224)==192){S+=String.fromCharCode((A&31)<<6|P);continue}var k=s[o++]&63;if((A&240)==224?A=(A&15)<<12|P<<6|k:((A&248)!=240&&st("Invalid UTF-8 leading byte "+Oe(A)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),A=(A&7)<<18|P<<12|k<<6|s[o++]&63),A<65536)S+=String.fromCharCode(A);else{var Y=A-65536;S+=String.fromCharCode(55296|Y>>10,56320|Y&1023)}}return S},ot=(s,o)=>(w(typeof s=="number",`UTF8ToString expects a number (got ${typeof s})`),s?Te(Ce,s,o):""),St=(s,o,h,f)=>ce(`Assertion failed: ${ot(s)}, at: `+[o?ot(o):"unknown filename",h,f?ot(f):"unknown function"]),Ve=[],Ft=0,nn=s=>{var o=new Nr(s);return o.get_caught()||(o.set_caught(!0),Ft--),o.set_rethrown(!1),Ve.push(o),yo(s),md(s)},di=()=>{if(!Ve.length)return 0;var s=Ve[Ve.length-1];return yo(s.excPtr),s.excPtr},qn=0,Ps=()=>{Ae(0,0),w(Ve.length>0);var s=Ve.pop();Yc(s.excPtr),qn=0};class Nr{constructor(o){this.excPtr=o,this.ptr=o-24}set_type(o){ke[this.ptr+4>>2]=o}get_type(){return ke[this.ptr+4>>2]}set_destructor(o){ke[this.ptr+8>>2]=o}get_destructor(){return ke[this.ptr+8>>2]}set_caught(o){o=o?1:0,qe[this.ptr+12]=o}get_caught(){return qe[this.ptr+12]!=0}set_rethrown(o){o=o?1:0,qe[this.ptr+13]=o}get_rethrown(){return qe[this.ptr+13]!=0}init(o,h){this.set_adjusted_ptr(0),this.set_type(o),this.set_destructor(h)}set_adjusted_ptr(o){ke[this.ptr+16>>2]=o}get_adjusted_ptr(){return ke[this.ptr+16>>2]}}var lr=s=>ld(s),Ur=s=>{var o=qn?.excPtr;if(!o)return lr(0),0;var h=new Nr(o);h.set_adjusted_ptr(o);var f=h.get_type();if(!f)return lr(0),o;for(var m of s){if(m===0||m===f)break;var S=h.ptr+16;if(pd(m,f,S))return lr(m),o}return lr(f),o},Ei=()=>Ur([]),Is=s=>Ur([s]),eo=(s,o)=>Ur([s,o]),Ls=()=>{var s=Ve.pop();s||ce("no exception to throw");var o=s.excPtr;throw s.get_rethrown()||(Ve.push(s),s.set_rethrown(!0),s.set_caught(!1),Ft++),qn=new G(o),qn},Or=s=>{if(s){var o=new Nr(s);Ve.push(o),o.set_rethrown(!0),Ls()}},to=(s,o,h)=>{var f=new Nr(s);throw f.init(o,h),qn=new G(s),Ft++,qn},no=()=>Ft,cr=s=>{throw qn||(qn=new G(s)),qn},kt={isAbs:s=>s.charAt(0)==="/",splitPath:s=>{var o=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return o.exec(s).slice(1)},normalizeArray:(s,o)=>{for(var h=0,f=s.length-1;f>=0;f--){var m=s[f];m==="."?s.splice(f,1):m===".."?(s.splice(f,1),h++):h&&(s.splice(f,1),h--)}if(o)for(;h;h--)s.unshift("..");return s},normalize:s=>{var o=kt.isAbs(s),h=s.slice(-1)==="/";return s=kt.normalizeArray(s.split("/").filter(f=>!!f),!o).join("/"),!s&&!o&&(s="."),s&&h&&(s+="/"),(o?"/":"")+s},dirname:s=>{var o=kt.splitPath(s),h=o[0],f=o[1];return!h&&!f?".":(f&&(f=f.slice(0,-1)),h+f)},basename:s=>s&&s.match(/([^\/]+|\/)\/*$/)[1],join:(...s)=>kt.normalize(s.join("/")),join2:(s,o)=>kt.normalize(s+"/"+o)},io=()=>{if(a){var s=c("crypto");return o=>s.randomFillSync(o)}return o=>crypto.getRandomValues(o)},Ds=s=>{(Ds=io())(s)},Hi={resolve:(...s)=>{for(var o="",h=!1,f=s.length-1;f>=-1&&!h;f--){var m=f>=0?s[f]:E.cwd();if(typeof m!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!m)return"";o=m+"/"+o,h=kt.isAbs(m)}return o=kt.normalizeArray(o.split("/").filter(S=>!!S),!h).join("/"),(h?"/":"")+o||"."},relative:(s,o)=>{s=Hi.resolve(s).slice(1),o=Hi.resolve(o).slice(1);function h(Y){for(var te=0;te<Y.length&&Y[te]==="";te++);for(var fe=Y.length-1;fe>=0&&Y[fe]==="";fe--);return te>fe?[]:Y.slice(te,fe-te+1)}for(var f=h(s.split("/")),m=h(o.split("/")),S=Math.min(f.length,m.length),A=S,P=0;P<S;P++)if(f[P]!==m[P]){A=P;break}for(var k=[],P=A;P<f.length;P++)k.push("..");return k=k.concat(m.slice(A)),k.join("/")}},Fs=[],Wi=s=>{for(var o=0,h=0;h<s.length;++h){var f=s.charCodeAt(h);f<=127?o++:f<=2047?o+=2:f>=55296&&f<=57343?(o+=4,++h):o+=3}return o},Ns=(s,o,h,f)=>{if(w(typeof s=="string",`stringToUTF8Array expects a string (got ${typeof s})`),!(f>0))return 0;for(var m=h,S=h+f-1,A=0;A<s.length;++A){var P=s.codePointAt(A);if(P<=127){if(h>=S)break;o[h++]=P}else if(P<=2047){if(h+1>=S)break;o[h++]=192|P>>6,o[h++]=128|P&63}else if(P<=65535){if(h+2>=S)break;o[h++]=224|P>>12,o[h++]=128|P>>6&63,o[h++]=128|P&63}else{if(h+3>=S)break;P>1114111&&st("Invalid Unicode code point "+Oe(P)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),o[h++]=240|P>>18,o[h++]=128|P>>12&63,o[h++]=128|P>>6&63,o[h++]=128|P&63,A++}}return o[h]=0,h-m},I=(s,o,h)=>{var f=h>0?h:Wi(s)+1,m=new Array(f),S=Ns(s,m,0,m.length);return o&&(m.length=S),m},$=()=>{if(!Fs.length){var s=null;if(a){var o=256,h=Buffer.alloc(o),f=0,m=process.stdin.fd;try{f=L.readSync(m,h,0,o)}catch(S){if(S.toString().includes("EOF"))f=0;else throw S}f>0&&(s=h.slice(0,f).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(s=window.prompt("Input: "),s!==null&&(s+=`
`));if(!s)return null;Fs=I(s,!0)}return Fs.shift()},se={ttys:[],init(){},shutdown(){},register(s,o){se.ttys[s]={input:[],output:[],ops:o},E.registerDevice(s,se.stream_ops)},stream_ops:{open(s){var o=se.ttys[s.node.rdev];if(!o)throw new E.ErrnoError(43);s.tty=o,s.seekable=!1},close(s){s.tty.ops.fsync(s.tty)},fsync(s){s.tty.ops.fsync(s.tty)},read(s,o,h,f,m){if(!s.tty||!s.tty.ops.get_char)throw new E.ErrnoError(60);for(var S=0,A=0;A<f;A++){var P;try{P=s.tty.ops.get_char(s.tty)}catch{throw new E.ErrnoError(29)}if(P===void 0&&S===0)throw new E.ErrnoError(6);if(P==null)break;S++,o[h+A]=P}return S&&(s.node.atime=Date.now()),S},write(s,o,h,f,m){if(!s.tty||!s.tty.ops.put_char)throw new E.ErrnoError(60);try{for(var S=0;S<f;S++)s.tty.ops.put_char(s.tty,o[h+S])}catch{throw new E.ErrnoError(29)}return f&&(s.node.mtime=s.node.ctime=Date.now()),S}},default_tty_ops:{get_char(s){return $()},put_char(s,o){o===null||o===10?(D(Te(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(D(Te(s.output)),s.output=[])},ioctl_tcgets(s){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(s,o,h){return 0},ioctl_tiocgwinsz(s){return[24,80]}},default_tty1_ops:{put_char(s,o){o===null||o===10?(T(Te(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(T(Te(s.output)),s.output=[])}}},ee=s=>{ce("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},q={ops_table:null,mount(s){return q.createNode(null,"/",16895,0)},createNode(s,o,h,f){if(E.isBlkdev(h)||E.isFIFO(h))throw new E.ErrnoError(63);q.ops_table||={dir:{node:{getattr:q.node_ops.getattr,setattr:q.node_ops.setattr,lookup:q.node_ops.lookup,mknod:q.node_ops.mknod,rename:q.node_ops.rename,unlink:q.node_ops.unlink,rmdir:q.node_ops.rmdir,readdir:q.node_ops.readdir,symlink:q.node_ops.symlink},stream:{llseek:q.stream_ops.llseek}},file:{node:{getattr:q.node_ops.getattr,setattr:q.node_ops.setattr},stream:{llseek:q.stream_ops.llseek,read:q.stream_ops.read,write:q.stream_ops.write,mmap:q.stream_ops.mmap,msync:q.stream_ops.msync}},link:{node:{getattr:q.node_ops.getattr,setattr:q.node_ops.setattr,readlink:q.node_ops.readlink},stream:{}},chrdev:{node:{getattr:q.node_ops.getattr,setattr:q.node_ops.setattr},stream:E.chrdev_stream_ops}};var m=E.createNode(s,o,h,f);return E.isDir(m.mode)?(m.node_ops=q.ops_table.dir.node,m.stream_ops=q.ops_table.dir.stream,m.contents={}):E.isFile(m.mode)?(m.node_ops=q.ops_table.file.node,m.stream_ops=q.ops_table.file.stream,m.usedBytes=0,m.contents=null):E.isLink(m.mode)?(m.node_ops=q.ops_table.link.node,m.stream_ops=q.ops_table.link.stream):E.isChrdev(m.mode)&&(m.node_ops=q.ops_table.chrdev.node,m.stream_ops=q.ops_table.chrdev.stream),m.atime=m.mtime=m.ctime=Date.now(),s&&(s.contents[o]=m,s.atime=s.mtime=s.ctime=m.atime),m},getFileDataAsTypedArray(s){return s.contents?s.contents.subarray?s.contents.subarray(0,s.usedBytes):new Uint8Array(s.contents):new Uint8Array(0)},expandFileStorage(s,o){var h=s.contents?s.contents.length:0;if(!(h>=o)){var f=1024*1024;o=Math.max(o,h*(h<f?2:1.125)>>>0),h!=0&&(o=Math.max(o,256));var m=s.contents;s.contents=new Uint8Array(o),s.usedBytes>0&&s.contents.set(m.subarray(0,s.usedBytes),0)}},resizeFileStorage(s,o){if(s.usedBytes!=o)if(o==0)s.contents=null,s.usedBytes=0;else{var h=s.contents;s.contents=new Uint8Array(o),h&&s.contents.set(h.subarray(0,Math.min(o,s.usedBytes))),s.usedBytes=o}},node_ops:{getattr(s){var o={};return o.dev=E.isChrdev(s.mode)?s.id:1,o.ino=s.id,o.mode=s.mode,o.nlink=1,o.uid=0,o.gid=0,o.rdev=s.rdev,E.isDir(s.mode)?o.size=4096:E.isFile(s.mode)?o.size=s.usedBytes:E.isLink(s.mode)?o.size=s.link.length:o.size=0,o.atime=new Date(s.atime),o.mtime=new Date(s.mtime),o.ctime=new Date(s.ctime),o.blksize=4096,o.blocks=Math.ceil(o.size/o.blksize),o},setattr(s,o){for(let h of["mode","atime","mtime","ctime"])o[h]!=null&&(s[h]=o[h]);o.size!==void 0&&q.resizeFileStorage(s,o.size)},lookup(s,o){throw new E.ErrnoError(44)},mknod(s,o,h,f){return q.createNode(s,o,h,f)},rename(s,o,h){var f;try{f=E.lookupNode(o,h)}catch{}if(f){if(E.isDir(s.mode))for(var m in f.contents)throw new E.ErrnoError(55);E.hashRemoveNode(f)}delete s.parent.contents[s.name],o.contents[h]=s,s.name=h,o.ctime=o.mtime=s.parent.ctime=s.parent.mtime=Date.now()},unlink(s,o){delete s.contents[o],s.ctime=s.mtime=Date.now()},rmdir(s,o){var h=E.lookupNode(s,o);for(var f in h.contents)throw new E.ErrnoError(55);delete s.contents[o],s.ctime=s.mtime=Date.now()},readdir(s){return[".","..",...Object.keys(s.contents)]},symlink(s,o,h){var f=q.createNode(s,o,41471,0);return f.link=h,f},readlink(s){if(!E.isLink(s.mode))throw new E.ErrnoError(28);return s.link}},stream_ops:{read(s,o,h,f,m){var S=s.node.contents;if(m>=s.node.usedBytes)return 0;var A=Math.min(s.node.usedBytes-m,f);if(w(A>=0),A>8&&S.subarray)o.set(S.subarray(m,m+A),h);else for(var P=0;P<A;P++)o[h+P]=S[m+P];return A},write(s,o,h,f,m,S){if(w(!(o instanceof ArrayBuffer)),o.buffer===qe.buffer&&(S=!1),!f)return 0;var A=s.node;if(A.mtime=A.ctime=Date.now(),o.subarray&&(!A.contents||A.contents.subarray)){if(S)return w(m===0,"canOwn must imply no weird position inside the file"),A.contents=o.subarray(h,h+f),A.usedBytes=f,f;if(A.usedBytes===0&&m===0)return A.contents=o.slice(h,h+f),A.usedBytes=f,f;if(m+f<=A.usedBytes)return A.contents.set(o.subarray(h,h+f),m),f}if(q.expandFileStorage(A,m+f),A.contents.subarray&&o.subarray)A.contents.set(o.subarray(h,h+f),m);else for(var P=0;P<f;P++)A.contents[m+P]=o[h+P];return A.usedBytes=Math.max(A.usedBytes,m+f),f},llseek(s,o,h){var f=o;if(h===1?f+=s.position:h===2&&E.isFile(s.node.mode)&&(f+=s.node.usedBytes),f<0)throw new E.ErrnoError(28);return f},mmap(s,o,h,f,m){if(!E.isFile(s.node.mode))throw new E.ErrnoError(43);var S,A,P=s.node.contents;if(!(m&2)&&P&&P.buffer===qe.buffer)A=!1,S=P.byteOffset;else{if(A=!0,S=ee(o),!S)throw new E.ErrnoError(48);P&&((h>0||h+o<P.length)&&(P.subarray?P=P.subarray(h,h+o):P=Array.prototype.slice.call(P,h,h+o)),qe.set(P,S))}return{ptr:S,allocated:A}},msync(s,o,h,f,m){return q.stream_ops.write(s,o,0,f,h,!1),0}}},Xe=async s=>{var o=await M(s);return w(o,`Loading data file "${s}" failed (no arrayBuffer).`),new Uint8Array(o)},nt=(...s)=>E.createDataFile(...s),We=s=>{for(var o=s;;){if(!N[s])return s;s=o+Math.random()}},Ke=[],ct=(s,o,h,f)=>{typeof Browser<"u"&&Browser.init();var m=!1;return Ke.forEach(S=>{m||S.canHandle(o)&&(S.handle(s,o,h,f),m=!0)}),m},_t=(s,o,h,f,m,S,A,P,k,Y)=>{var te=o?Hi.resolve(kt.join2(s,o)):s,fe=We(`cp ${te}`);function ve(_e){function we(ht){Y?.(),P||nt(s,o,ht,f,m,k),S?.(),Ze(fe)}ct(_e,te,we,()=>{A?.(),Ze(fe)})||we(_e)}be(fe),typeof h=="string"?Xe(h).then(ve,A):ve(h)},Tt=s=>{var o={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},h=o[s];if(typeof h>"u")throw new Error(`Unknown file open mode: ${s}`);return h},it=(s,o)=>{var h=0;return s&&(h|=365),o&&(h|=146),h},At=s=>ot(od(s)),Jt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},E={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(s){super(Ye?At(s):""),this.errno=s;for(var o in Jt)if(Jt[o]===s){this.code=o;break}}},FSStream:class{shared={};get object(){return this.node}set object(s){this.node=s}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(s){this.shared.flags=s}get position(){return this.shared.position}set position(s){this.shared.position=s}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(s,o,h,f){s||(s=this),this.parent=s,this.mount=s.mount,this.id=E.nextInode++,this.name=o,this.mode=h,this.rdev=f,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(s){s?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(s){s?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return E.isDir(this.mode)}get isDevice(){return E.isChrdev(this.mode)}},lookupPath(s,o={}){if(!s)throw new E.ErrnoError(44);o.follow_mount??=!0,kt.isAbs(s)||(s=E.cwd()+"/"+s);e:for(var h=0;h<40;h++){for(var f=s.split("/").filter(Y=>!!Y),m=E.root,S="/",A=0;A<f.length;A++){var P=A===f.length-1;if(P&&o.parent)break;if(f[A]!=="."){if(f[A]===".."){if(S=kt.dirname(S),E.isRoot(m)){s=S+"/"+f.slice(A+1).join("/");continue e}else m=m.parent;continue}S=kt.join2(S,f[A]);try{m=E.lookupNode(m,f[A])}catch(Y){if(Y?.errno===44&&P&&o.noent_okay)return{path:S};throw Y}if(E.isMountpoint(m)&&(!P||o.follow_mount)&&(m=m.mounted.root),E.isLink(m.mode)&&(!P||o.follow)){if(!m.node_ops.readlink)throw new E.ErrnoError(52);var k=m.node_ops.readlink(m);kt.isAbs(k)||(k=kt.dirname(S)+"/"+k),s=k+"/"+f.slice(A+1).join("/");continue e}}}return{path:S,node:m}}throw new E.ErrnoError(32)},getPath(s){for(var o;;){if(E.isRoot(s)){var h=s.mount.mountpoint;return o?h[h.length-1]!=="/"?`${h}/${o}`:h+o:h}o=o?`${s.name}/${o}`:s.name,s=s.parent}},hashName(s,o){for(var h=0,f=0;f<o.length;f++)h=(h<<5)-h+o.charCodeAt(f)|0;return(s+h>>>0)%E.nameTable.length},hashAddNode(s){var o=E.hashName(s.parent.id,s.name);s.name_next=E.nameTable[o],E.nameTable[o]=s},hashRemoveNode(s){var o=E.hashName(s.parent.id,s.name);if(E.nameTable[o]===s)E.nameTable[o]=s.name_next;else for(var h=E.nameTable[o];h;){if(h.name_next===s){h.name_next=s.name_next;break}h=h.name_next}},lookupNode(s,o){var h=E.mayLookup(s);if(h)throw new E.ErrnoError(h);for(var f=E.hashName(s.id,o),m=E.nameTable[f];m;m=m.name_next){var S=m.name;if(m.parent.id===s.id&&S===o)return m}return E.lookup(s,o)},createNode(s,o,h,f){w(typeof s=="object");var m=new E.FSNode(s,o,h,f);return E.hashAddNode(m),m},destroyNode(s){E.hashRemoveNode(s)},isRoot(s){return s===s.parent},isMountpoint(s){return!!s.mounted},isFile(s){return(s&61440)===32768},isDir(s){return(s&61440)===16384},isLink(s){return(s&61440)===40960},isChrdev(s){return(s&61440)===8192},isBlkdev(s){return(s&61440)===24576},isFIFO(s){return(s&61440)===4096},isSocket(s){return(s&49152)===49152},flagsToPermissionString(s){var o=["r","w","rw"][s&3];return s&512&&(o+="w"),o},nodePermissions(s,o){return E.ignorePermissions?0:o.includes("r")&&!(s.mode&292)||o.includes("w")&&!(s.mode&146)||o.includes("x")&&!(s.mode&73)?2:0},mayLookup(s){if(!E.isDir(s.mode))return 54;var o=E.nodePermissions(s,"x");return o||(s.node_ops.lookup?0:2)},mayCreate(s,o){if(!E.isDir(s.mode))return 54;try{var h=E.lookupNode(s,o);return 20}catch{}return E.nodePermissions(s,"wx")},mayDelete(s,o,h){var f;try{f=E.lookupNode(s,o)}catch(S){return S.errno}var m=E.nodePermissions(s,"wx");if(m)return m;if(h){if(!E.isDir(f.mode))return 54;if(E.isRoot(f)||E.getPath(f)===E.cwd())return 10}else if(E.isDir(f.mode))return 31;return 0},mayOpen(s,o){return s?E.isLink(s.mode)?32:E.isDir(s.mode)&&(E.flagsToPermissionString(o)!=="r"||o&576)?31:E.nodePermissions(s,E.flagsToPermissionString(o)):44},checkOpExists(s,o){if(!s)throw new E.ErrnoError(o);return s},MAX_OPEN_FDS:4096,nextfd(){for(var s=0;s<=E.MAX_OPEN_FDS;s++)if(!E.streams[s])return s;throw new E.ErrnoError(33)},getStreamChecked(s){var o=E.getStream(s);if(!o)throw new E.ErrnoError(8);return o},getStream:s=>E.streams[s],createStream(s,o=-1){return w(o>=-1),s=Object.assign(new E.FSStream,s),o==-1&&(o=E.nextfd()),s.fd=o,E.streams[o]=s,s},closeStream(s){E.streams[s]=null},dupStream(s,o=-1){var h=E.createStream(s,o);return h.stream_ops?.dup?.(h),h},doSetAttr(s,o,h){var f=s?.stream_ops.setattr,m=f?s:o;f??=o.node_ops.setattr,E.checkOpExists(f,63),f(m,h)},chrdev_stream_ops:{open(s){var o=E.getDevice(s.node.rdev);s.stream_ops=o.stream_ops,s.stream_ops.open?.(s)},llseek(){throw new E.ErrnoError(70)}},major:s=>s>>8,minor:s=>s&255,makedev:(s,o)=>s<<8|o,registerDevice(s,o){E.devices[s]={stream_ops:o}},getDevice:s=>E.devices[s],getMounts(s){for(var o=[],h=[s];h.length;){var f=h.pop();o.push(f),h.push(...f.mounts)}return o},syncfs(s,o){typeof s=="function"&&(o=s,s=!1),E.syncFSRequests++,E.syncFSRequests>1&&T(`warning: ${E.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var h=E.getMounts(E.root.mount),f=0;function m(A){return w(E.syncFSRequests>0),E.syncFSRequests--,o(A)}function S(A){if(A)return S.errored?void 0:(S.errored=!0,m(A));++f>=h.length&&m(null)}h.forEach(A=>{if(!A.type.syncfs)return S(null);A.type.syncfs(A,s,S)})},mount(s,o,h){if(typeof s=="string")throw s;var f=h==="/",m=!h,S;if(f&&E.root)throw new E.ErrnoError(10);if(!f&&!m){var A=E.lookupPath(h,{follow_mount:!1});if(h=A.path,S=A.node,E.isMountpoint(S))throw new E.ErrnoError(10);if(!E.isDir(S.mode))throw new E.ErrnoError(54)}var P={type:s,opts:o,mountpoint:h,mounts:[]},k=s.mount(P);return k.mount=P,P.root=k,f?E.root=k:S&&(S.mounted=P,S.mount&&S.mount.mounts.push(P)),k},unmount(s){var o=E.lookupPath(s,{follow_mount:!1});if(!E.isMountpoint(o.node))throw new E.ErrnoError(28);var h=o.node,f=h.mounted,m=E.getMounts(f);Object.keys(E.nameTable).forEach(A=>{for(var P=E.nameTable[A];P;){var k=P.name_next;m.includes(P.mount)&&E.destroyNode(P),P=k}}),h.mounted=null;var S=h.mount.mounts.indexOf(f);w(S!==-1),h.mount.mounts.splice(S,1)},lookup(s,o){return s.node_ops.lookup(s,o)},mknod(s,o,h){var f=E.lookupPath(s,{parent:!0}),m=f.node,S=kt.basename(s);if(!S)throw new E.ErrnoError(28);if(S==="."||S==="..")throw new E.ErrnoError(20);var A=E.mayCreate(m,S);if(A)throw new E.ErrnoError(A);if(!m.node_ops.mknod)throw new E.ErrnoError(63);return m.node_ops.mknod(m,S,o,h)},statfs(s){return E.statfsNode(E.lookupPath(s,{follow:!0}).node)},statfsStream(s){return E.statfsNode(s.node)},statfsNode(s){var o={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:E.nextInode,ffree:E.nextInode-1,fsid:42,flags:2,namelen:255};return s.node_ops.statfs&&Object.assign(o,s.node_ops.statfs(s.mount.opts.root)),o},create(s,o=438){return o&=4095,o|=32768,E.mknod(s,o,0)},mkdir(s,o=511){return o&=1023,o|=16384,E.mknod(s,o,0)},mkdirTree(s,o){var h=s.split("/"),f="";for(var m of h)if(m){(f||kt.isAbs(s))&&(f+="/"),f+=m;try{E.mkdir(f,o)}catch(S){if(S.errno!=20)throw S}}},mkdev(s,o,h){return typeof h>"u"&&(h=o,o=438),o|=8192,E.mknod(s,o,h)},symlink(s,o){if(!Hi.resolve(s))throw new E.ErrnoError(44);var h=E.lookupPath(o,{parent:!0}),f=h.node;if(!f)throw new E.ErrnoError(44);var m=kt.basename(o),S=E.mayCreate(f,m);if(S)throw new E.ErrnoError(S);if(!f.node_ops.symlink)throw new E.ErrnoError(63);return f.node_ops.symlink(f,m,s)},rename(s,o){var h=kt.dirname(s),f=kt.dirname(o),m=kt.basename(s),S=kt.basename(o),A,P,k;if(A=E.lookupPath(s,{parent:!0}),P=A.node,A=E.lookupPath(o,{parent:!0}),k=A.node,!P||!k)throw new E.ErrnoError(44);if(P.mount!==k.mount)throw new E.ErrnoError(75);var Y=E.lookupNode(P,m),te=Hi.relative(s,f);if(te.charAt(0)!==".")throw new E.ErrnoError(28);if(te=Hi.relative(o,h),te.charAt(0)!==".")throw new E.ErrnoError(55);var fe;try{fe=E.lookupNode(k,S)}catch{}if(Y!==fe){var ve=E.isDir(Y.mode),_e=E.mayDelete(P,m,ve);if(_e)throw new E.ErrnoError(_e);if(_e=fe?E.mayDelete(k,S,ve):E.mayCreate(k,S),_e)throw new E.ErrnoError(_e);if(!P.node_ops.rename)throw new E.ErrnoError(63);if(E.isMountpoint(Y)||fe&&E.isMountpoint(fe))throw new E.ErrnoError(10);if(k!==P&&(_e=E.nodePermissions(P,"w"),_e))throw new E.ErrnoError(_e);E.hashRemoveNode(Y);try{P.node_ops.rename(Y,k,S),Y.parent=k}catch(we){throw we}finally{E.hashAddNode(Y)}}},rmdir(s){var o=E.lookupPath(s,{parent:!0}),h=o.node,f=kt.basename(s),m=E.lookupNode(h,f),S=E.mayDelete(h,f,!0);if(S)throw new E.ErrnoError(S);if(!h.node_ops.rmdir)throw new E.ErrnoError(63);if(E.isMountpoint(m))throw new E.ErrnoError(10);h.node_ops.rmdir(h,f),E.destroyNode(m)},readdir(s){var o=E.lookupPath(s,{follow:!0}),h=o.node,f=E.checkOpExists(h.node_ops.readdir,54);return f(h)},unlink(s){var o=E.lookupPath(s,{parent:!0}),h=o.node;if(!h)throw new E.ErrnoError(44);var f=kt.basename(s),m=E.lookupNode(h,f),S=E.mayDelete(h,f,!1);if(S)throw new E.ErrnoError(S);if(!h.node_ops.unlink)throw new E.ErrnoError(63);if(E.isMountpoint(m))throw new E.ErrnoError(10);h.node_ops.unlink(h,f),E.destroyNode(m)},readlink(s){var o=E.lookupPath(s),h=o.node;if(!h)throw new E.ErrnoError(44);if(!h.node_ops.readlink)throw new E.ErrnoError(28);return h.node_ops.readlink(h)},stat(s,o){var h=E.lookupPath(s,{follow:!o}),f=h.node,m=E.checkOpExists(f.node_ops.getattr,63);return m(f)},fstat(s){var o=E.getStreamChecked(s),h=o.node,f=o.stream_ops.getattr,m=f?o:h;return f??=h.node_ops.getattr,E.checkOpExists(f,63),f(m)},lstat(s){return E.stat(s,!0)},doChmod(s,o,h,f){E.doSetAttr(s,o,{mode:h&4095|o.mode&-4096,ctime:Date.now(),dontFollow:f})},chmod(s,o,h){var f;if(typeof s=="string"){var m=E.lookupPath(s,{follow:!h});f=m.node}else f=s;E.doChmod(null,f,o,h)},lchmod(s,o){E.chmod(s,o,!0)},fchmod(s,o){var h=E.getStreamChecked(s);E.doChmod(h,h.node,o,!1)},doChown(s,o,h){E.doSetAttr(s,o,{timestamp:Date.now(),dontFollow:h})},chown(s,o,h,f){var m;if(typeof s=="string"){var S=E.lookupPath(s,{follow:!f});m=S.node}else m=s;E.doChown(null,m,f)},lchown(s,o,h){E.chown(s,o,h,!0)},fchown(s,o,h){var f=E.getStreamChecked(s);E.doChown(f,f.node,!1)},doTruncate(s,o,h){if(E.isDir(o.mode))throw new E.ErrnoError(31);if(!E.isFile(o.mode))throw new E.ErrnoError(28);var f=E.nodePermissions(o,"w");if(f)throw new E.ErrnoError(f);E.doSetAttr(s,o,{size:h,timestamp:Date.now()})},truncate(s,o){if(o<0)throw new E.ErrnoError(28);var h;if(typeof s=="string"){var f=E.lookupPath(s,{follow:!0});h=f.node}else h=s;E.doTruncate(null,h,o)},ftruncate(s,o){var h=E.getStreamChecked(s);if(o<0||(h.flags&2097155)===0)throw new E.ErrnoError(28);E.doTruncate(h,h.node,o)},utime(s,o,h){var f=E.lookupPath(s,{follow:!0}),m=f.node,S=E.checkOpExists(m.node_ops.setattr,63);S(m,{atime:o,mtime:h})},open(s,o,h=438){if(s==="")throw new E.ErrnoError(44);o=typeof o=="string"?Tt(o):o,o&64?h=h&4095|32768:h=0;var f,m;if(typeof s=="object")f=s;else{m=s.endsWith("/");var S=E.lookupPath(s,{follow:!(o&131072),noent_okay:!0});f=S.node,s=S.path}var A=!1;if(o&64)if(f){if(o&128)throw new E.ErrnoError(20)}else{if(m)throw new E.ErrnoError(31);f=E.mknod(s,h|511,0),A=!0}if(!f)throw new E.ErrnoError(44);if(E.isChrdev(f.mode)&&(o&=-513),o&65536&&!E.isDir(f.mode))throw new E.ErrnoError(54);if(!A){var P=E.mayOpen(f,o);if(P)throw new E.ErrnoError(P)}o&512&&!A&&E.truncate(f,0),o&=-131713;var k=E.createStream({node:f,path:E.getPath(f),flags:o,seekable:!0,position:0,stream_ops:f.stream_ops,ungotten:[],error:!1});return k.stream_ops.open&&k.stream_ops.open(k),A&&E.chmod(f,h&511),t.logReadFiles&&!(o&1)&&(s in E.readFiles||(E.readFiles[s]=1)),k},close(s){if(E.isClosed(s))throw new E.ErrnoError(8);s.getdents&&(s.getdents=null);try{s.stream_ops.close&&s.stream_ops.close(s)}catch(o){throw o}finally{E.closeStream(s.fd)}s.fd=null},isClosed(s){return s.fd===null},llseek(s,o,h){if(E.isClosed(s))throw new E.ErrnoError(8);if(!s.seekable||!s.stream_ops.llseek)throw new E.ErrnoError(70);if(h!=0&&h!=1&&h!=2)throw new E.ErrnoError(28);return s.position=s.stream_ops.llseek(s,o,h),s.ungotten=[],s.position},read(s,o,h,f,m){if(w(h>=0),f<0||m<0)throw new E.ErrnoError(28);if(E.isClosed(s))throw new E.ErrnoError(8);if((s.flags&2097155)===1)throw new E.ErrnoError(8);if(E.isDir(s.node.mode))throw new E.ErrnoError(31);if(!s.stream_ops.read)throw new E.ErrnoError(28);var S=typeof m<"u";if(!S)m=s.position;else if(!s.seekable)throw new E.ErrnoError(70);var A=s.stream_ops.read(s,o,h,f,m);return S||(s.position+=A),A},write(s,o,h,f,m,S){if(w(h>=0),f<0||m<0)throw new E.ErrnoError(28);if(E.isClosed(s))throw new E.ErrnoError(8);if((s.flags&2097155)===0)throw new E.ErrnoError(8);if(E.isDir(s.node.mode))throw new E.ErrnoError(31);if(!s.stream_ops.write)throw new E.ErrnoError(28);s.seekable&&s.flags&1024&&E.llseek(s,0,2);var A=typeof m<"u";if(!A)m=s.position;else if(!s.seekable)throw new E.ErrnoError(70);var P=s.stream_ops.write(s,o,h,f,m,S);return A||(s.position+=P),P},mmap(s,o,h,f,m){if((f&2)!==0&&(m&2)===0&&(s.flags&2097155)!==2)throw new E.ErrnoError(2);if((s.flags&2097155)===1)throw new E.ErrnoError(2);if(!s.stream_ops.mmap)throw new E.ErrnoError(43);if(!o)throw new E.ErrnoError(28);return s.stream_ops.mmap(s,o,h,f,m)},msync(s,o,h,f,m){return w(h>=0),s.stream_ops.msync?s.stream_ops.msync(s,o,h,f,m):0},ioctl(s,o,h){if(!s.stream_ops.ioctl)throw new E.ErrnoError(59);return s.stream_ops.ioctl(s,o,h)},readFile(s,o={}){if(o.flags=o.flags||0,o.encoding=o.encoding||"binary",o.encoding!=="utf8"&&o.encoding!=="binary")throw new Error(`Invalid encoding type "${o.encoding}"`);var h=E.open(s,o.flags),f=E.stat(s),m=f.size,S=new Uint8Array(m);return E.read(h,S,0,m,0),o.encoding==="utf8"&&(S=Te(S)),E.close(h),S},writeFile(s,o,h={}){h.flags=h.flags||577;var f=E.open(s,h.flags,h.mode);if(typeof o=="string"&&(o=new Uint8Array(I(o,!0))),ArrayBuffer.isView(o))E.write(f,o,0,o.byteLength,void 0,h.canOwn);else throw new Error("Unsupported data type");E.close(f)},cwd:()=>E.currentPath,chdir(s){var o=E.lookupPath(s,{follow:!0});if(o.node===null)throw new E.ErrnoError(44);if(!E.isDir(o.node.mode))throw new E.ErrnoError(54);var h=E.nodePermissions(o.node,"x");if(h)throw new E.ErrnoError(h);E.currentPath=o.path},createDefaultDirectories(){E.mkdir("/tmp"),E.mkdir("/home"),E.mkdir("/home/web_user")},createDefaultDevices(){E.mkdir("/dev"),E.registerDevice(E.makedev(1,3),{read:()=>0,write:(f,m,S,A,P)=>A,llseek:()=>0}),E.mkdev("/dev/null",E.makedev(1,3)),se.register(E.makedev(5,0),se.default_tty_ops),se.register(E.makedev(6,0),se.default_tty1_ops),E.mkdev("/dev/tty",E.makedev(5,0)),E.mkdev("/dev/tty1",E.makedev(6,0));var s=new Uint8Array(1024),o=0,h=()=>(o===0&&(Ds(s),o=s.byteLength),s[--o]);E.createDevice("/dev","random",h),E.createDevice("/dev","urandom",h),E.mkdir("/dev/shm"),E.mkdir("/dev/shm/tmp")},createSpecialDirectories(){E.mkdir("/proc");var s=E.mkdir("/proc/self");E.mkdir("/proc/self/fd"),E.mount({mount(){var o=E.createNode(s,"fd",16895,73);return o.stream_ops={llseek:q.stream_ops.llseek},o.node_ops={lookup(h,f){var m=+f,S=E.getStreamChecked(m),A={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>S.path},id:m+1};return A.parent=A,A},readdir(){return Array.from(E.streams.entries()).filter(([h,f])=>f).map(([h,f])=>h.toString())}},o}},{},"/proc/self/fd")},createStandardStreams(s,o,h){s?E.createDevice("/dev","stdin",s):E.symlink("/dev/tty","/dev/stdin"),o?E.createDevice("/dev","stdout",null,o):E.symlink("/dev/tty","/dev/stdout"),h?E.createDevice("/dev","stderr",null,h):E.symlink("/dev/tty1","/dev/stderr");var f=E.open("/dev/stdin",0),m=E.open("/dev/stdout",1),S=E.open("/dev/stderr",1);w(f.fd===0,`invalid handle for stdin (${f.fd})`),w(m.fd===1,`invalid handle for stdout (${m.fd})`),w(S.fd===2,`invalid handle for stderr (${S.fd})`)},staticInit(){E.nameTable=new Array(4096),E.mount(q,{},"/"),E.createDefaultDirectories(),E.createDefaultDevices(),E.createSpecialDirectories(),E.filesystems={MEMFS:q}},init(s,o,h){w(!E.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),E.initialized=!0,s??=t.stdin,o??=t.stdout,h??=t.stderr,E.createStandardStreams(s,o,h)},quit(){E.initialized=!1,$c(0);for(var s of E.streams)s&&E.close(s)},findObject(s,o){var h=E.analyzePath(s,o);return h.exists?h.object:null},analyzePath(s,o){try{var h=E.lookupPath(s,{follow:!o});s=h.path}catch{}var f={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var h=E.lookupPath(s,{parent:!0});f.parentExists=!0,f.parentPath=h.path,f.parentObject=h.node,f.name=kt.basename(s),h=E.lookupPath(s,{follow:!o}),f.exists=!0,f.path=h.path,f.object=h.node,f.name=h.node.name,f.isRoot=h.path==="/"}catch(m){f.error=m.errno}return f},createPath(s,o,h,f){s=typeof s=="string"?s:E.getPath(s);for(var m=o.split("/").reverse();m.length;){var S=m.pop();if(S){var A=kt.join2(s,S);try{E.mkdir(A)}catch(P){if(P.errno!=20)throw P}s=A}}return A},createFile(s,o,h,f,m){var S=kt.join2(typeof s=="string"?s:E.getPath(s),o),A=it(f,m);return E.create(S,A)},createDataFile(s,o,h,f,m,S){var A=o;s&&(s=typeof s=="string"?s:E.getPath(s),A=o?kt.join2(s,o):s);var P=it(f,m),k=E.create(A,P);if(h){if(typeof h=="string"){for(var Y=new Array(h.length),te=0,fe=h.length;te<fe;++te)Y[te]=h.charCodeAt(te);h=Y}E.chmod(k,P|146);var ve=E.open(k,577);E.write(ve,h,0,h.length,0,S),E.close(ve),E.chmod(k,P)}},createDevice(s,o,h,f){var m=kt.join2(typeof s=="string"?s:E.getPath(s),o),S=it(!!h,!!f);E.createDevice.major??=64;var A=E.makedev(E.createDevice.major++,0);return E.registerDevice(A,{open(P){P.seekable=!1},close(P){f?.buffer?.length&&f(10)},read(P,k,Y,te,fe){for(var ve=0,_e=0;_e<te;_e++){var we;try{we=h()}catch{throw new E.ErrnoError(29)}if(we===void 0&&ve===0)throw new E.ErrnoError(6);if(we==null)break;ve++,k[Y+_e]=we}return ve&&(P.node.atime=Date.now()),ve},write(P,k,Y,te,fe){for(var ve=0;ve<te;ve++)try{f(k[Y+ve])}catch{throw new E.ErrnoError(29)}return te&&(P.node.mtime=P.node.ctime=Date.now()),ve}}),E.mkdev(m,S,A)},forceLoadFile(s){if(s.isDevice||s.isFolder||s.link||s.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{s.contents=R(s.url),s.usedBytes=s.contents.length}catch{throw new E.ErrnoError(29)}},createLazyFile(s,o,h,f,m){class S{lengthKnown=!1;chunks=[];get(_e){if(!(_e>this.length-1||_e<0)){var we=_e%this.chunkSize,ht=_e/this.chunkSize|0;return this.getter(ht)[we]}}setDataGetter(_e){this.getter=_e}cacheLength(){var _e=new XMLHttpRequest;if(_e.open("HEAD",h,!1),_e.send(null),!(_e.status>=200&&_e.status<300||_e.status===304))throw new Error("Couldn't load "+h+". Status: "+_e.status);var we=Number(_e.getResponseHeader("Content-length")),ht,Rt=(ht=_e.getResponseHeader("Accept-Ranges"))&&ht==="bytes",Ct=(ht=_e.getResponseHeader("Content-Encoding"))&&ht==="gzip",Yt=1024*1024;Rt||(Yt=we);var Bt=(yn,Un)=>{if(yn>Un)throw new Error("invalid range ("+yn+", "+Un+") or no bytes requested!");if(Un>we-1)throw new Error("only "+we+" bytes available! programmer error!");var Xt=new XMLHttpRequest;if(Xt.open("GET",h,!1),we!==Yt&&Xt.setRequestHeader("Range","bytes="+yn+"-"+Un),Xt.responseType="arraybuffer",Xt.overrideMimeType&&Xt.overrideMimeType("text/plain; charset=x-user-defined"),Xt.send(null),!(Xt.status>=200&&Xt.status<300||Xt.status===304))throw new Error("Couldn't load "+h+". Status: "+Xt.status);return Xt.response!==void 0?new Uint8Array(Xt.response||[]):I(Xt.responseText||"",!0)},Dn=this;Dn.setDataGetter(yn=>{var Un=yn*Yt,Xt=(yn+1)*Yt-1;if(Xt=Math.min(Xt,we-1),typeof Dn.chunks[yn]>"u"&&(Dn.chunks[yn]=Bt(Un,Xt)),typeof Dn.chunks[yn]>"u")throw new Error("doXHR failed!");return Dn.chunks[yn]}),(Ct||!we)&&(Yt=we=1,we=this.getter(0).length,Yt=we,D("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=we,this._chunkSize=Yt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var A=new S,P={isDevice:!1,contents:A}}else var P={isDevice:!1,url:h};var k=E.createFile(s,o,P,f,m);P.contents?k.contents=P.contents:P.url&&(k.contents=null,k.url=P.url),Object.defineProperties(k,{usedBytes:{get:function(){return this.contents.length}}});var Y={},te=Object.keys(k.stream_ops);te.forEach(ve=>{var _e=k.stream_ops[ve];Y[ve]=(...we)=>(E.forceLoadFile(k),_e(...we))});function fe(ve,_e,we,ht,Rt){var Ct=ve.node.contents;if(Rt>=Ct.length)return 0;var Yt=Math.min(Ct.length-Rt,ht);if(w(Yt>=0),Ct.slice)for(var Bt=0;Bt<Yt;Bt++)_e[we+Bt]=Ct[Rt+Bt];else for(var Bt=0;Bt<Yt;Bt++)_e[we+Bt]=Ct.get(Rt+Bt);return Yt}return Y.read=(ve,_e,we,ht,Rt)=>(E.forceLoadFile(k),fe(ve,_e,we,ht,Rt)),Y.mmap=(ve,_e,we,ht,Rt)=>{E.forceLoadFile(k);var Ct=ee(_e);if(!Ct)throw new E.ErrnoError(48);return fe(ve,qe,Ct,_e,we),{ptr:Ct,allocated:!0}},k.stream_ops=Y,k},absolutePath(){ce("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){ce("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){ce("FS.createLink has been removed; use FS.symlink instead")},joinPath(){ce("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){ce("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){ce("FS.standardizePath has been removed; use PATH.normalize instead")}},ut={DEFAULT_POLLMASK:5,calculateAt(s,o,h){if(kt.isAbs(o))return o;var f;if(s===-100)f=E.cwd();else{var m=ut.getStreamFromFD(s);f=m.path}if(o.length==0){if(!h)throw new E.ErrnoError(44);return f}return f+"/"+o},writeStat(s,o){Se[s>>2]=o.dev,Se[s+4>>2]=o.mode,ke[s+8>>2]=o.nlink,Se[s+12>>2]=o.uid,Se[s+16>>2]=o.gid,Se[s+20>>2]=o.rdev,Re[s+24>>3]=BigInt(o.size),Se[s+32>>2]=4096,Se[s+36>>2]=o.blocks;var h=o.atime.getTime(),f=o.mtime.getTime(),m=o.ctime.getTime();return Re[s+40>>3]=BigInt(Math.floor(h/1e3)),ke[s+48>>2]=h%1e3*1e3*1e3,Re[s+56>>3]=BigInt(Math.floor(f/1e3)),ke[s+64>>2]=f%1e3*1e3*1e3,Re[s+72>>3]=BigInt(Math.floor(m/1e3)),ke[s+80>>2]=m%1e3*1e3*1e3,Re[s+88>>3]=BigInt(o.ino),0},writeStatFs(s,o){Se[s+4>>2]=o.bsize,Se[s+40>>2]=o.bsize,Se[s+8>>2]=o.blocks,Se[s+12>>2]=o.bfree,Se[s+16>>2]=o.bavail,Se[s+20>>2]=o.files,Se[s+24>>2]=o.ffree,Se[s+28>>2]=o.fsid,Se[s+44>>2]=o.flags,Se[s+36>>2]=o.namelen},doMsync(s,o,h,f,m){if(!E.isFile(o.node.mode))throw new E.ErrnoError(43);if(f&2)return 0;var S=Ce.slice(s,s+h);E.msync(o,S,m,h,f)},getStreamFromFD(s){var o=E.getStreamChecked(s);return o},varargs:void 0,getStr(s){var o=ot(s);return o}};function dn(s,o,h){try{var f=ut.getStreamFromFD(s);if(w(!h),f.fd===o)return-28;if(o<0||o>=E.MAX_OPEN_FDS)return-8;var m=E.getStream(o);return m&&E.close(m),E.dupStream(f,o).fd}catch(S){if(typeof E>"u"||S.name!=="ErrnoError")throw S;return-S.errno}}var Qe=()=>{w(ut.varargs!=null);var s=Se[+ut.varargs>>2];return ut.varargs+=4,s},en=Qe;function Nt(s,o,h){ut.varargs=h;try{var f=ut.getStreamFromFD(s);switch(o){case 0:{var m=Qe();if(m<0)return-28;for(;E.streams[m];)m++;var S;return S=E.dupStream(f,m),S.fd}case 1:case 2:return 0;case 3:return f.flags;case 4:{var m=Qe();return f.flags|=m,0}case 12:{var m=en(),A=0;return rt[m+A>>1]=2,0}case 13:case 14:return 0}return-28}catch(P){if(typeof E>"u"||P.name!=="ErrnoError")throw P;return-P.errno}}function Ti(s,o){try{return ut.writeStat(o,E.fstat(s))}catch(h){if(typeof E>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function fn(s,o,h){ut.varargs=h;try{var f=ut.getStreamFromFD(s);switch(o){case 21509:return f.tty?0:-59;case 21505:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcgets){var m=f.tty.ops.ioctl_tcgets(f),S=en();Se[S>>2]=m.c_iflag||0,Se[S+4>>2]=m.c_oflag||0,Se[S+8>>2]=m.c_cflag||0,Se[S+12>>2]=m.c_lflag||0;for(var A=0;A<32;A++)qe[S+A+17]=m.c_cc[A]||0;return 0}return 0}case 21510:case 21511:case 21512:return f.tty?0:-59;case 21506:case 21507:case 21508:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcsets){for(var S=en(),P=Se[S>>2],k=Se[S+4>>2],Y=Se[S+8>>2],te=Se[S+12>>2],fe=[],A=0;A<32;A++)fe.push(qe[S+A+17]);return f.tty.ops.ioctl_tcsets(f.tty,o,{c_iflag:P,c_oflag:k,c_cflag:Y,c_lflag:te,c_cc:fe})}return 0}case 21519:{if(!f.tty)return-59;var S=en();return Se[S>>2]=0,0}case 21520:return f.tty?-28:-59;case 21531:{var S=en();return E.ioctl(f,o,S)}case 21523:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tiocgwinsz){var ve=f.tty.ops.ioctl_tiocgwinsz(f.tty),S=en();rt[S>>1]=ve[0],rt[S+2>>1]=ve[1]}return 0}case 21524:return f.tty?0:-59;case 21515:return f.tty?0:-59;default:return-28}}catch(_e){if(typeof E>"u"||_e.name!=="ErrnoError")throw _e;return-_e.errno}}function Br(s,o){try{return s=ut.getStr(s),ut.writeStat(o,E.lstat(s))}catch(h){if(typeof E>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function fi(s,o,h,f){try{o=ut.getStr(o);var m=f&256,S=f&4096;return f=f&-6401,w(!f,`unknown flags in __syscall_newfstatat: ${f}`),o=ut.calculateAt(s,o,S),ut.writeStat(h,m?E.lstat(o):E.stat(o))}catch(A){if(typeof E>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function Ai(s,o,h,f){ut.varargs=f;try{o=ut.getStr(o),o=ut.calculateAt(s,o);var m=f?Qe():0;return E.open(o,h,m).fd}catch(S){if(typeof E>"u"||S.name!=="ErrnoError")throw S;return-S.errno}}function Dt(s,o){try{return s=ut.getStr(s),ut.writeStat(o,E.stat(s))}catch(h){if(typeof E>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}var on=()=>ce("native code called abort()"),Ot=s=>{for(var o="";;){var h=Ce[s++];if(!h)return o;o+=String.fromCharCode(h)}},zt={},Wt={},Ln={},Xi=class extends Error{constructor(o){super(o),this.name="BindingError"}},It=s=>{throw new Xi(s)};function tm(s,o,h={}){var f=o.name;if(s||It(`type "${f}" must have a positive integer typeid pointer`),Wt.hasOwnProperty(s)){if(h.ignoreDuplicateRegistrations)return;It(`Cannot register type '${f}' twice`)}if(Wt[s]=o,delete Ln[s],zt.hasOwnProperty(s)){var m=zt[s];delete zt[s],m.forEach(S=>S())}}function Yn(s,o,h={}){if(o.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return tm(s,o,h)}var Lu=(s,o,h)=>{switch(o){case 1:return h?f=>qe[f]:f=>Ce[f];case 2:return h?f=>rt[f>>1]:f=>Et[f>>1];case 4:return h?f=>Se[f>>2]:f=>ke[f>>2];case 8:return h?f=>Re[f>>3]:f=>Ne[f>>3];default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},hr=s=>{if(s===null)return"null";var o=typeof s;return o==="object"||o==="array"||o==="function"?s.toString():""+s},Du=(s,o,h,f)=>{if(o<h||o>f)throw new TypeError(`Passing a number "${hr(o)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${h}, ${f}]!`)},nm=(s,o,h,f,m)=>{o=Ot(o);let S=f===0n,A=P=>P;if(S){let P=h*8;A=k=>BigInt.asUintN(P,k),m=A(m)}Yn(s,{name:o,fromWireType:A,toWireType:(P,k)=>{if(typeof k=="number")k=BigInt(k);else if(typeof k!="bigint")throw new TypeError(`Cannot convert "${hr(k)}" to ${this.name}`);return Du(o,k,f,m),k},argPackAdvance:pi,readValueFromPointer:Lu(o,h,!S),destructorFunction:null})},pi=8,im=(s,o,h,f)=>{o=Ot(o),Yn(s,{name:o,fromWireType:function(m){return!!m},toWireType:function(m,S){return S?h:f},argPackAdvance:pi,readValueFromPointer:function(m){return this.fromWireType(Ce[m])},destructorFunction:null})},rm=s=>({count:s.count,deleteScheduled:s.deleteScheduled,preservePointerOnDelete:s.preservePointerOnDelete,ptr:s.ptr,ptrType:s.ptrType,smartPtr:s.smartPtr,smartPtrType:s.smartPtrType}),Nc=s=>{function o(h){return h.$$.ptrType.registeredClass.name}It(o(s)+" instance already deleted")},Uc=!1,Fu=s=>{},sm=s=>{s.smartPtr?s.smartPtrType.rawDestructor(s.smartPtr):s.ptrType.registeredClass.rawDestructor(s.ptr)},Nu=s=>{s.count.value-=1;var o=s.count.value===0;o&&sm(s)},Uu=(s,o,h)=>{if(o===h)return s;if(h.baseClass===void 0)return null;var f=Uu(s,o,h.baseClass);return f===null?null:h.downcast(f)},Ou={},am={},om=(s,o)=>{for(o===void 0&&It("ptr should not be undefined");s.baseClass;)o=s.upcast(o),s=s.baseClass;return o},lm=(s,o)=>(o=om(s,o),am[o]),cm=class extends Error{constructor(o){super(o),this.name="InternalError"}},ro=s=>{throw new cm(s)},so=(s,o)=>{(!o.ptrType||!o.ptr)&&ro("makeClassHandle requires ptr and ptrType");var h=!!o.smartPtrType,f=!!o.smartPtr;return h!==f&&ro("Both smartPtrType and smartPtr must be specified"),o.count={value:1},Us(Object.create(s,{$$:{value:o,writable:!0}}))};function Bu(s){var o=this.getPointee(s);if(!o)return this.destructor(s),null;var h=lm(this.registeredClass,o);if(h!==void 0){if(h.$$.count.value===0)return h.$$.ptr=o,h.$$.smartPtr=s,h.clone();var f=h.clone();return this.destructor(s),f}function m(){return this.isSmartPointer?so(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:o,smartPtrType:this,smartPtr:s}):so(this.registeredClass.instancePrototype,{ptrType:this,ptr:s})}var S=this.registeredClass.getActualType(o),A=Ou[S];if(!A)return m.call(this);var P;this.isConst?P=A.constPointerType:P=A.pointerType;var k=Uu(o,this.registeredClass,P.registeredClass);return k===null?m.call(this):this.isSmartPointer?so(P.registeredClass.instancePrototype,{ptrType:P,ptr:k,smartPtrType:this,smartPtr:s}):so(P.registeredClass.instancePrototype,{ptrType:P,ptr:k})}var Us=s=>typeof FinalizationRegistry>"u"?(Us=o=>o,s):(Uc=new FinalizationRegistry(o=>{console.warn(o.leakWarning),Nu(o.$$)}),Us=o=>{var h=o.$$,f=!!h.smartPtr;if(f){var m={$$:h},S=h.ptrType.registeredClass,A=new Error(`Embind found a leaked C++ instance ${S.name} <${Oe(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(A,Bu),m.leakWarning=A.stack.replace(/^Error: /,""),Uc.register(o,m,o)}return o},Fu=o=>Uc.unregister(o),Us(s)),ao=[],hm=()=>{for(;ao.length;){var s=ao.pop();s.$$.deleteScheduled=!1,s.delete()}},ku,um=()=>{let s=oo.prototype;Object.assign(s,{isAliasOf(h){if(!(this instanceof oo)||!(h instanceof oo))return!1;var f=this.$$.ptrType.registeredClass,m=this.$$.ptr;h.$$=h.$$;for(var S=h.$$.ptrType.registeredClass,A=h.$$.ptr;f.baseClass;)m=f.upcast(m),f=f.baseClass;for(;S.baseClass;)A=S.upcast(A),S=S.baseClass;return f===S&&m===A},clone(){if(this.$$.ptr||Nc(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var h=Us(Object.create(Object.getPrototypeOf(this),{$$:{value:rm(this.$$)}}));return h.$$.count.value+=1,h.$$.deleteScheduled=!1,h},delete(){this.$$.ptr||Nc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&It("Object already scheduled for deletion"),Fu(this),Nu(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Nc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&It("Object already scheduled for deletion"),ao.push(this),ao.length===1&&ku&&ku(hm),this.$$.deleteScheduled=!0,this}});let o=Symbol.dispose;o&&(s[o]=s.delete)};function oo(){}var lo=(s,o)=>Object.defineProperty(o,"name",{value:s}),Oc=(s,o,h)=>{if(s[o].overloadTable===void 0){var f=s[o];s[o]=function(...m){return s[o].overloadTable.hasOwnProperty(m.length)||It(`Function '${h}' called with an invalid number of arguments (${m.length}) - expects one of (${s[o].overloadTable})!`),s[o].overloadTable[m.length].apply(this,m)},s[o].overloadTable=[],s[o].overloadTable[f.argCount]=f}},Bc=(s,o,h)=>{t.hasOwnProperty(s)?((h===void 0||t[s].overloadTable!==void 0&&t[s].overloadTable[h]!==void 0)&&It(`Cannot register public name '${s}' twice`),Oc(t,s,s),t[s].overloadTable.hasOwnProperty(h)&&It(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`),t[s].overloadTable[h]=o):(t[s]=o,t[s].argCount=h)},dm=48,fm=57,pm=s=>{w(typeof s=="string"),s=s.replace(/[^a-zA-Z0-9_]/g,"$");var o=s.charCodeAt(0);return o>=dm&&o<=fm?`_${s}`:s};function mm(s,o,h,f,m,S,A,P){this.name=s,this.constructor=o,this.instancePrototype=h,this.rawDestructor=f,this.baseClass=m,this.getActualType=S,this.upcast=A,this.downcast=P,this.pureVirtualFunctions=[]}var co=(s,o,h)=>{for(;o!==h;)o.upcast||It(`Expected null or instance of ${h.name}, got an instance of ${o.name}`),s=o.upcast(s),o=o.baseClass;return s};function gm(s,o){if(o===null)return this.isReference&&It(`null is not a valid ${this.name}`),0;o.$$||It(`Cannot pass "${hr(o)}" as a ${this.name}`),o.$$.ptr||It(`Cannot pass deleted object as a pointer of type ${this.name}`);var h=o.$$.ptrType.registeredClass,f=co(o.$$.ptr,h,this.registeredClass);return f}function _m(s,o){var h;if(o===null)return this.isReference&&It(`null is not a valid ${this.name}`),this.isSmartPointer?(h=this.rawConstructor(),s!==null&&s.push(this.rawDestructor,h),h):0;(!o||!o.$$)&&It(`Cannot pass "${hr(o)}" as a ${this.name}`),o.$$.ptr||It(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&o.$$.ptrType.isConst&&It(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);var f=o.$$.ptrType.registeredClass;if(h=co(o.$$.ptr,f,this.registeredClass),this.isSmartPointer)switch(o.$$.smartPtr===void 0&&It("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:o.$$.smartPtrType===this?h=o.$$.smartPtr:It(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:h=o.$$.smartPtr;break;case 2:if(o.$$.smartPtrType===this)h=o.$$.smartPtr;else{var m=o.clone();h=this.rawShare(h,rn.toHandle(()=>m.delete())),s!==null&&s.push(this.rawDestructor,h)}break;default:It("Unsupporting sharing policy")}return h}function vm(s,o){if(o===null)return this.isReference&&It(`null is not a valid ${this.name}`),0;o.$$||It(`Cannot pass "${hr(o)}" as a ${this.name}`),o.$$.ptr||It(`Cannot pass deleted object as a pointer of type ${this.name}`),o.$$.ptrType.isConst&&It(`Cannot convert argument of type ${o.$$.ptrType.name} to parameter type ${this.name}`);var h=o.$$.ptrType.registeredClass,f=co(o.$$.ptr,h,this.registeredClass);return f}function ho(s){return this.fromWireType(ke[s>>2])}var ym=()=>{Object.assign(uo.prototype,{getPointee(s){return this.rawGetPointee&&(s=this.rawGetPointee(s)),s},destructor(s){this.rawDestructor?.(s)},argPackAdvance:pi,readValueFromPointer:ho,fromWireType:Bu})};function uo(s,o,h,f,m,S,A,P,k,Y,te){this.name=s,this.registeredClass=o,this.isReference=h,this.isConst=f,this.isSmartPointer=m,this.pointeeType=S,this.sharingPolicy=A,this.rawGetPointee=P,this.rawConstructor=k,this.rawShare=Y,this.rawDestructor=te,!m&&o.baseClass===void 0?f?(this.toWireType=gm,this.destructorFunction=null):(this.toWireType=vm,this.destructorFunction=null):this.toWireType=_m}var zu=(s,o,h)=>{t.hasOwnProperty(s)||ro("Replacing nonexistent public symbol"),t[s].overloadTable!==void 0&&h!==void 0?t[s].overloadTable[h]=o:(t[s]=o,t[s].argCount=h)},Gu=[],fo,Pe=s=>{var o=Gu[s];return o||(Gu[s]=o=fo.get(s)),w(fo.get(s)==o,"JavaScript-side Wasm function table mirror is out of date!"),o},mi=(s,o,h=!1)=>{w(!h,"Async bindings are only supported with JSPI."),s=Ot(s);function f(){var S=Pe(o);return S}var m=f();return typeof m!="function"&&It(`unknown function pointer with signature ${s}: ${o}`),m};class xm extends Error{}var Vu=s=>{var o=ad(s),h=Ot(o);return ti(o),h},ur=(s,o)=>{var h=[],f={};function m(S){if(!f[S]&&!Wt[S]){if(Ln[S]){Ln[S].forEach(m);return}h.push(S),f[S]=!0}}throw o.forEach(m),new xm(`${s}: `+h.map(Vu).join([", "]))},ei=(s,o,h)=>{s.forEach(P=>Ln[P]=o);function f(P){var k=h(P);k.length!==s.length&&ro("Mismatched type converter count");for(var Y=0;Y<s.length;++Y)Yn(s[Y],k[Y])}var m=new Array(o.length),S=[],A=0;o.forEach((P,k)=>{Wt.hasOwnProperty(P)?m[k]=Wt[P]:(S.push(P),zt.hasOwnProperty(P)||(zt[P]=[]),zt[P].push(()=>{m[k]=Wt[P],++A,A===S.length&&f(m)}))}),S.length===0&&f(m)},Sm=(s,o,h,f,m,S,A,P,k,Y,te,fe,ve)=>{te=Ot(te),S=mi(m,S),P&&=mi(A,P),Y&&=mi(k,Y),ve=mi(fe,ve);var _e=pm(te);Bc(_e,function(){ur(`Cannot construct ${te} due to unbound types`,[f])}),ei([s,o,h],f?[f]:[],we=>{we=we[0];var ht,Rt;f?(ht=we.registeredClass,Rt=ht.instancePrototype):Rt=oo.prototype;var Ct=lo(te,function(...Xt){if(Object.getPrototypeOf(this)!==Yt)throw new Xi(`Use 'new' to construct ${te}`);if(Bt.constructor_body===void 0)throw new Xi(`${te} has no accessible constructor`);var ks=Bt.constructor_body[Xt.length];if(ks===void 0)throw new Xi(`Tried to invoke ctor of ${te} with invalid number of parameters (${Xt.length}) - expected (${Object.keys(Bt.constructor_body).toString()}) parameters instead!`);return ks.apply(this,Xt)}),Yt=Object.create(Rt,{constructor:{value:Ct}});Ct.prototype=Yt;var Bt=new mm(te,Ct,Yt,ve,ht,S,P,Y);Bt.baseClass&&(Bt.baseClass.__derivedClasses??=[],Bt.baseClass.__derivedClasses.push(Bt));var Dn=new uo(te,Bt,!0,!1,!1),yn=new uo(te+"*",Bt,!1,!1,!1),Un=new uo(te+" const*",Bt,!1,!0,!1);return Ou[s]={pointerType:yn,constPointerType:Un},zu(_e,Ct),[Dn,yn,Un]})},kc=s=>{for(;s.length;){var o=s.pop(),h=s.pop();h(o)}};function Hu(s){for(var o=1;o<s.length;++o)if(s[o]!==null&&s[o].destructorFunction===void 0)return!0;return!1}function Mm(s,o,h,f,m){if(s<o||s>h){var S=o==h?o:`${o} to ${h}`;m(`function ${f} called with ${s} arguments, expected ${S}`)}}function bm(s,o,h,f){var m=Hu(s),S=s.length-2,A=[],P=["fn"];o&&P.push("thisWired");for(var k=0;k<S;++k)A.push(`arg${k}`),P.push(`arg${k}Wired`);A=A.join(","),P=P.join(",");var Y=`return function (${A}) {
`;Y+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,m&&(Y+=`var destructors = [];
`);var te=m?"destructors":"null",fe=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];o&&(Y+=`var thisWired = classParam['toWireType'](${te}, this);
`);for(var k=0;k<S;++k)Y+=`var arg${k}Wired = argType${k}['toWireType'](${te}, arg${k});
`,fe.push(`argType${k}`);if(Y+=(h||f?"var rv = ":"")+`invoker(${P});
`,m)Y+=`runDestructors(destructors);
`;else for(var k=o?1:2;k<s.length;++k){var ve=k===1?"thisWired":"arg"+(k-2)+"Wired";s[k].destructorFunction!==null&&(Y+=`${ve}_dtor(${ve});
`,fe.push(`${ve}_dtor`))}return h&&(Y+=`var ret = retType['fromWireType'](rv);
return ret;
`),Y+=`}
`,fe.push("checkArgCount","minArgs","maxArgs"),Y=`if (arguments.length !== ${fe.length}){ throw new Error(humanName + "Expected ${fe.length} closure arguments " + arguments.length + " given."); }
${Y}`,[fe,Y]}function wm(s){for(var o=s.length-2,h=s.length-1;h>=2&&s[h].optional;--h)o--;return o}function po(s,o,h,f,m,S){var A=o.length;A<2&&It("argTypes array size mismatch! Must at least get return value and 'this' types!"),w(!S,"Async bindings are only supported with JSPI.");for(var P=o[1]!==null&&h!==null,k=Hu(o),Y=o[0].name!=="void",te=A-2,fe=wm(o),ve=[s,It,f,m,kc,o[0],o[1]],_e=0;_e<A-2;++_e)ve.push(o[_e+2]);if(!k)for(var _e=P?1:2;_e<o.length;++_e)o[_e].destructorFunction!==null&&ve.push(o[_e].destructorFunction);ve.push(Mm,fe,te);let[we,ht]=bm(o,P,Y,S);var Rt=new Function(...we,ht)(...ve);return lo(s,Rt)}var mo=(s,o)=>{for(var h=[],f=0;f<s;f++)h.push(ke[o+f*4>>2]);return h},zc=s=>{s=s.trim();let o=s.indexOf("(");return o===-1?s:(w(s.endsWith(")"),"Parentheses for argument names should match."),s.slice(0,o))},Em=(s,o,h,f,m,S,A,P,k)=>{var Y=mo(h,f);o=Ot(o),o=zc(o),S=mi(m,S,P),ei([],[s],te=>{te=te[0];var fe=`${te.name}.${o}`;function ve(){ur(`Cannot call ${fe} due to unbound types`,Y)}o.startsWith("@@")&&(o=Symbol[o.substring(2)]);var _e=te.registeredClass.constructor;return _e[o]===void 0?(ve.argCount=h-1,_e[o]=ve):(Oc(_e,o,fe),_e[o].overloadTable[h-1]=ve),ei([],Y,we=>{var ht=[we[0],null].concat(we.slice(1)),Rt=po(fe,ht,null,S,A,P);if(_e[o].overloadTable===void 0?(Rt.argCount=h-1,_e[o]=Rt):_e[o].overloadTable[h-1]=Rt,te.registeredClass.__derivedClasses)for(let Ct of te.registeredClass.__derivedClasses)Ct.constructor.hasOwnProperty(o)||(Ct.constructor[o]=Rt);return[]}),[]})},Tm=(s,o,h,f,m,S)=>{w(o>0);var A=mo(o,h);m=mi(f,m),ei([],[s],P=>{P=P[0];var k=`constructor ${P.name}`;if(P.registeredClass.constructor_body===void 0&&(P.registeredClass.constructor_body=[]),P.registeredClass.constructor_body[o-1]!==void 0)throw new Xi(`Cannot register multiple constructors with identical number of parameters (${o-1}) for class '${P.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return P.registeredClass.constructor_body[o-1]=()=>{ur(`Cannot construct ${P.name} due to unbound types`,A)},ei([],A,Y=>(Y.splice(1,0,null),P.registeredClass.constructor_body[o-1]=po(k,Y,null,m,S),[])),[]})},Am=(s,o,h,f,m,S,A,P,k,Y)=>{var te=mo(h,f);o=Ot(o),o=zc(o),S=mi(m,S,k),ei([],[s],fe=>{fe=fe[0];var ve=`${fe.name}.${o}`;o.startsWith("@@")&&(o=Symbol[o.substring(2)]),P&&fe.registeredClass.pureVirtualFunctions.push(o);function _e(){ur(`Cannot call ${ve} due to unbound types`,te)}var we=fe.registeredClass.instancePrototype,ht=we[o];return ht===void 0||ht.overloadTable===void 0&&ht.className!==fe.name&&ht.argCount===h-2?(_e.argCount=h-2,_e.className=fe.name,we[o]=_e):(Oc(we,o,ve),we[o].overloadTable[h-2]=_e),ei([],te,Rt=>{var Ct=po(ve,Rt,fe,S,A,k);return we[o].overloadTable===void 0?(Ct.argCount=h-2,we[o]=Ct):we[o].overloadTable[h-2]=Ct,[]}),[]})},Wu=(s,o,h)=>(s instanceof Object||It(`${h} with invalid "this": ${s}`),s instanceof o.registeredClass.constructor||It(`${h} incompatible with "this" of type ${s.constructor.name}`),s.$$.ptr||It(`cannot call emscripten binding method ${h} on deleted object`),co(s.$$.ptr,s.$$.ptrType.registeredClass,o.registeredClass)),Cm=(s,o,h,f,m,S,A,P,k,Y)=>{o=Ot(o),m=mi(f,m),ei([],[s],te=>{te=te[0];var fe=`${te.name}.${o}`,ve={get(){ur(`Cannot access ${fe} due to unbound types`,[h,A])},enumerable:!0,configurable:!0};return k?ve.set=()=>ur(`Cannot access ${fe} due to unbound types`,[h,A]):ve.set=_e=>It(fe+" is a read-only property"),Object.defineProperty(te.registeredClass.instancePrototype,o,ve),ei([],k?[h,A]:[h],_e=>{var we=_e[0],ht={get(){var Ct=Wu(this,te,fe+" getter");return we.fromWireType(m(S,Ct))},enumerable:!0};if(k){k=mi(P,k);var Rt=_e[1];ht.set=function(Ct){var Yt=Wu(this,te,fe+" setter"),Bt=[];k(Y,Yt,Rt.toWireType(Bt,Ct)),kc(Bt)}}return Object.defineProperty(te.registeredClass.instancePrototype,o,ht),[]}),[]})},Rm=(s,o,h)=>{s=Ot(s),ei([],[o],f=>(f=f[0],t[s]=f.fromWireType(h),[]))},Xu=[],gi=[0,1,,1,null,1,!0,1,!1,1],Gc=s=>{s>9&&--gi[s+1]===0&&(w(gi[s]!==void 0,"Decref for unallocated handle."),gi[s]=void 0,Xu.push(s))},rn={toValue:s=>(s||It(`Cannot use deleted val. handle = ${s}`),w(s===2||gi[s]!==void 0&&s%2===0,`invalid handle: ${s}`),gi[s]),toHandle:s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let o=Xu.pop()||gi.length;return gi[o]=s,gi[o+1]=1,o}}}},$u={name:"emscripten::val",fromWireType:s=>{var o=rn.toValue(s);return Gc(s),o},toWireType:(s,o)=>rn.toHandle(o),argPackAdvance:pi,readValueFromPointer:ho,destructorFunction:null},qu=s=>Yn(s,$u),Pm=(s,o,h)=>{switch(o){case 1:return h?function(f){return this.fromWireType(qe[f])}:function(f){return this.fromWireType(Ce[f])};case 2:return h?function(f){return this.fromWireType(rt[f>>1])}:function(f){return this.fromWireType(Et[f>>1])};case 4:return h?function(f){return this.fromWireType(Se[f>>2])}:function(f){return this.fromWireType(ke[f>>2])};default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},Im=(s,o,h,f)=>{o=Ot(o);function m(){}m.values={},Yn(s,{name:o,constructor:m,fromWireType:function(S){return this.constructor.values[S]},toWireType:(S,A)=>A.value,argPackAdvance:pi,readValueFromPointer:Pm(o,h,f),destructorFunction:null}),Bc(o,m)},Os=(s,o)=>{var h=Wt[s];return h===void 0&&It(`${o} has unknown type ${Vu(s)}`),h},Lm=(s,o,h)=>{var f=Os(s,"enum");o=Ot(o);var m=f.constructor,S=Object.create(f.constructor.prototype,{value:{value:h},constructor:{value:lo(`${f.name}_${o}`,function(){})}});m.values[h]=S,m[o]=S},Dm=(s,o)=>{switch(o){case 4:return function(h){return this.fromWireType(ft[h>>2])};case 8:return function(h){return this.fromWireType(xe[h>>3])};default:throw new TypeError(`invalid float width (${o}): ${s}`)}},Fm=(s,o,h)=>{o=Ot(o),Yn(s,{name:o,fromWireType:f=>f,toWireType:(f,m)=>{if(typeof m!="number"&&typeof m!="boolean")throw new TypeError(`Cannot convert ${hr(m)} to ${this.name}`);return m},argPackAdvance:pi,readValueFromPointer:Dm(o,h),destructorFunction:null})},Nm=(s,o,h,f,m,S,A,P)=>{var k=mo(o,h);s=Ot(s),s=zc(s),m=mi(f,m,A),Bc(s,function(){ur(`Cannot call ${s} due to unbound types`,k)},o-1),ei([],k,Y=>{var te=[Y[0],null].concat(Y.slice(1));return zu(s,po(s,te,null,m,S,A),o-1),[]})},Um=(s,o,h,f,m)=>{o=Ot(o);let S=f===0,A=k=>k;if(S){var P=32-8*h;A=k=>k<<P>>>P,m=A(m)}Yn(s,{name:o,fromWireType:A,toWireType:(k,Y)=>{if(typeof Y!="number"&&typeof Y!="boolean")throw new TypeError(`Cannot convert "${hr(Y)}" to ${o}`);return Du(o,Y,f,m),Y},argPackAdvance:pi,readValueFromPointer:Lu(o,h,f!==0),destructorFunction:null})},Om=(s,o,h)=>{var f=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],m=f[o];function S(A){var P=ke[A>>2],k=ke[A+4>>2];return new m(qe.buffer,k,P)}h=Ot(h),Yn(s,{name:h,fromWireType:S,argPackAdvance:pi,readValueFromPointer:S},{ignoreDuplicateRegistrations:!0})},Bm=Object.assign({optional:!0},$u),km=(s,o)=>{Yn(s,Bm)},dr=(s,o,h)=>(w(typeof h=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Ns(s,Ce,o,h)),zm=(s,o)=>{o=Ot(o);var h=!0;Yn(s,{name:o,fromWireType(f){var m=ke[f>>2],S=f+4,A;if(h)for(var P=S,k=0;k<=m;++k){var Y=S+k;if(k==m||Ce[Y]==0){var te=Y-P,fe=ot(P,te);A===void 0?A=fe:(A+="\0",A+=fe),P=Y+1}}else{for(var ve=new Array(m),k=0;k<m;++k)ve[k]=String.fromCharCode(Ce[S+k]);A=ve.join("")}return ti(f),A},toWireType(f,m){m instanceof ArrayBuffer&&(m=new Uint8Array(m));var S,A=typeof m=="string";A||ArrayBuffer.isView(m)&&m.BYTES_PER_ELEMENT==1||It("Cannot pass non-string to std::string"),h&&A?S=Wi(m):S=m.length;var P=Xc(4+S+1),k=P+4;if(ke[P>>2]=S,A)if(h)dr(m,k,S+1);else for(var Y=0;Y<S;++Y){var te=m.charCodeAt(Y);te>255&&(ti(P),It("String has UTF-16 code units that do not fit in 8 bits")),Ce[k+Y]=te}else Ce.set(m,k);return f!==null&&f.push(ti,P),P},argPackAdvance:pi,readValueFromPointer:ho,destructorFunction(f){ti(f)}})},Yu=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Gm=(s,o)=>{w(s%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var h=s>>1,f=h+o/2,m=h;!(m>=f)&&Et[m];)++m;if(m-h>16&&Yu)return Yu.decode(Et.subarray(h,m));for(var S="",A=h;!(A>=f);++A){var P=Et[A];if(P==0)break;S+=String.fromCharCode(P)}return S},Vm=(s,o,h)=>{if(w(o%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),w(typeof h=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<2)return 0;h-=2;for(var f=o,m=h<s.length*2?h/2:s.length,S=0;S<m;++S){var A=s.charCodeAt(S);rt[o>>1]=A,o+=2}return rt[o>>1]=0,o-f},Hm=s=>s.length*2,Wm=(s,o)=>{w(s%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var h="",f=0;!(f>=o/4);f++){var m=Se[s+f*4>>2];if(!m)break;h+=String.fromCodePoint(m)}return h},Xm=(s,o,h)=>{if(w(o%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),w(typeof h=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<4)return 0;for(var f=o,m=f+h-4,S=0;S<s.length;++S){var A=s.codePointAt(S);if(A>65535&&S++,Se[o>>2]=A,o+=4,o+4>m)break}return Se[o>>2]=0,o-f},$m=s=>{for(var o=0,h=0;h<s.length;++h){var f=s.codePointAt(h);f>65535&&h++,o+=4}return o},qm=(s,o,h)=>{h=Ot(h);var f,m,S,A;o===2?(f=Gm,m=Vm,A=Hm,S=P=>Et[P>>1]):o===4&&(f=Wm,m=Xm,A=$m,S=P=>ke[P>>2]),Yn(s,{name:h,fromWireType:P=>{for(var k=ke[P>>2],Y,te=P+4,fe=0;fe<=k;++fe){var ve=P+4+fe*o;if(fe==k||S(ve)==0){var _e=ve-te,we=f(te,_e);Y===void 0?Y=we:(Y+="\0",Y+=we),te=ve+o}}return ti(P),Y},toWireType:(P,k)=>{typeof k!="string"&&It(`Cannot pass non-string to C++ string type ${h}`);var Y=A(k),te=Xc(4+Y+o);return ke[te>>2]=Y/o,m(k,te+4,Y+o),P!==null&&P.push(ti,te),te},argPackAdvance:pi,readValueFromPointer:ho,destructorFunction(P){ti(P)}})},Ym=(s,o)=>{qu(s)},Zm=(s,o)=>{o=Ot(o),Yn(s,{isVoid:!0,name:o,argPackAdvance:0,fromWireType:()=>{},toWireType:(h,f)=>{}})},Jm=()=>{throw new ie},Zu=(s,o,h)=>{var f=[],m=s.toWireType(f,h);return f.length&&(ke[o>>2]=rn.toHandle(f)),m},Km=(s,o,h)=>(s=rn.toValue(s),o=Os(o,"emval::as"),Zu(o,h,s)),jm=(s,o)=>(s=rn.toValue(s),o=Os(o,"emval::as"),o.toWireType(null,s)),go=[],Qm=(s,o,h,f)=>(s=go[s],o=rn.toValue(o),s(null,o,h,f)),eg={},Vc=s=>{var o=eg[s];return o===void 0?Ot(s):o},tg=(s,o,h,f,m)=>(s=go[s],o=rn.toValue(o),h=Vc(h),s(o,o[h],f,m)),Ju=()=>globalThis,ng=s=>s===0?rn.toHandle(Ju()):(s=Vc(s),rn.toHandle(Ju()[s])),ig=s=>{var o=go.length;return go.push(s),o},rg=(s,o)=>{for(var h=new Array(s),f=0;f<s;++f)h[f]=Os(ke[o+f*4>>2],`parameter ${f}`);return h},sg=(s,o,h)=>{var f=rg(s,o),m=f.shift();s--;var S=`return function (obj, func, destructorsRef, args) {
`,A=0,P=[];h===0&&P.push("obj");for(var k=["retType"],Y=[m],te=0;te<s;++te)P.push(`arg${te}`),k.push(`argType${te}`),Y.push(f[te]),S+=`  var arg${te} = argType${te}.readValueFromPointer(args${A?"+"+A:""});
`,A+=f[te].argPackAdvance;var fe=h===1?"new func":"func.call";S+=`  var rv = ${fe}(${P.join(", ")});
`,m.isVoid||(k.push("emval_returnValue"),Y.push(Zu),S+=`  return emval_returnValue(retType, destructorsRef, rv);
`),S+=`};
`;var ve=new Function(...k,S)(...Y),_e=`methodCaller<(${f.map(we=>we.name).join(", ")}) => ${m.name}>`;return ig(lo(_e,ve))},ag=(s,o)=>(s=rn.toValue(s),o=rn.toValue(o),rn.toHandle(s[o])),og=s=>{s>9&&(gi[s+1]+=1)},lg=s=>(s=rn.toValue(s),typeof s=="number"),cg=s=>(s=rn.toValue(s),typeof s=="string"),hg=()=>rn.toHandle([]),ug=s=>rn.toHandle(Vc(s)),dg=s=>{var o=rn.toValue(s);kc(o),Gc(s)},fg=(s,o)=>{s=Os(s,"_emval_take_value");var h=s.readValueFromPointer(o);return rn.toHandle(h)},pg=s=>{throw s=rn.toValue(s),s},mg=s=>s%4===0&&(s%100!==0||s%400===0),gg=[0,31,60,91,121,152,182,213,244,274,305,335],_g=[0,31,59,90,120,151,181,212,243,273,304,334],Ku=s=>{var o=mg(s.getFullYear()),h=o?gg:_g,f=h[s.getMonth()]+s.getDate()-1;return f},vg=9007199254740992,yg=-9007199254740992,Hc=s=>s<yg||s>vg?NaN:Number(s);function xg(s,o){s=Hc(s);var h=new Date(s*1e3);Se[o>>2]=h.getSeconds(),Se[o+4>>2]=h.getMinutes(),Se[o+8>>2]=h.getHours(),Se[o+12>>2]=h.getDate(),Se[o+16>>2]=h.getMonth(),Se[o+20>>2]=h.getFullYear()-1900,Se[o+24>>2]=h.getDay();var f=Ku(h)|0;Se[o+28>>2]=f,Se[o+36>>2]=-(h.getTimezoneOffset()*60);var m=new Date(h.getFullYear(),0,1),S=new Date(h.getFullYear(),6,1).getTimezoneOffset(),A=m.getTimezoneOffset(),P=(S!=A&&h.getTimezoneOffset()==Math.min(A,S))|0;Se[o+32>>2]=P}var Sg=function(s){var o=(()=>{var h=new Date(Se[s+20>>2]+1900,Se[s+16>>2],Se[s+12>>2],Se[s+8>>2],Se[s+4>>2],Se[s>>2],0),f=Se[s+32>>2],m=h.getTimezoneOffset(),S=new Date(h.getFullYear(),0,1),A=new Date(h.getFullYear(),6,1).getTimezoneOffset(),P=S.getTimezoneOffset(),k=Math.min(P,A);if(f<0)Se[s+32>>2]=+(A!=P&&k==m);else if(f>0!=(k==m)){var Y=Math.max(P,A),te=f>0?k:Y;h.setTime(h.getTime()+(te-m)*6e4)}Se[s+24>>2]=h.getDay();var fe=Ku(h)|0;Se[s+28>>2]=fe,Se[s>>2]=h.getSeconds(),Se[s+4>>2]=h.getMinutes(),Se[s+8>>2]=h.getHours(),Se[s+12>>2]=h.getDate(),Se[s+16>>2]=h.getMonth(),Se[s+20>>2]=h.getYear();var ve=h.getTime();return isNaN(ve)?-1:ve/1e3})();return BigInt(o)},Mg=(s,o,h,f)=>{var m=new Date().getFullYear(),S=new Date(m,0,1),A=new Date(m,6,1),P=S.getTimezoneOffset(),k=A.getTimezoneOffset(),Y=Math.max(P,k);ke[s>>2]=Y*60,Se[o>>2]=+(P!=k);var te=_e=>{var we=_e>=0?"-":"+",ht=Math.abs(_e),Rt=String(Math.floor(ht/60)).padStart(2,"0"),Ct=String(ht%60).padStart(2,"0");return`UTC${we}${Rt}${Ct}`},fe=te(P),ve=te(k);w(fe),w(ve),w(Wi(fe)<=16,`timezone name truncated to fit in TZNAME_MAX (${fe})`),w(Wi(ve)<=16,`timezone name truncated to fit in TZNAME_MAX (${ve})`),k<P?(dr(fe,h,17),dr(ve,f,17)):(dr(fe,f,17),dr(ve,h,17))},ju=()=>performance.now(),Qu=()=>Date.now(),bg=1,wg=s=>s>=0&&s<=3;function Eg(s,o,h){if(o=Hc(o),!wg(s))return 28;var f;if(s===0)f=Qu();else if(bg)f=ju();else return 52;var m=Math.round(f*1e3*1e3);return Re[h>>3]=BigInt(m),0}var _o=[],Tg=(s,o)=>{w(Array.isArray(_o)),w(o%16==0),_o.length=0;for(var h;h=Ce[s++];){var f=String.fromCharCode(h),m=["d","f","i","p"];m.push("j"),w(m.includes(f),`Invalid character ${h}("${f}") in readEmAsmArgs! Use only [${m}], and do not specify "v" for void return argument.`);var S=h!=105;S&=h!=112,o+=S&&o%8?4:0,_o.push(h==112?ke[o>>2]:h==106?Re[o>>3]:h==105?Se[o>>2]:xe[o>>3]),o+=S?8:4}return _o},Ag=(s,o,h)=>{var f=Tg(o,h);return w(sd.hasOwnProperty(s),`No EM_ASM constant found at address ${s}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),sd[s](...f)},Cg=(s,o,h)=>Ag(s,o,h),ed=()=>2147483648,Rg=()=>ed(),Pg=(s,o)=>(w(o,"alignment argument is required"),Math.ceil(s/o)*o),Ig=s=>{var o=$e.buffer,h=(s-o.byteLength+65535)/65536|0;try{return $e.grow(h),ze(),1}catch(f){T(`growMemory: Attempted to grow heap from ${o.byteLength} bytes to ${s} bytes, but got error: ${f}`)}},Lg=s=>{var o=Ce.length;s>>>=0,w(s>o);var h=ed();if(s>h)return T(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${h} bytes!`),!1;for(var f=1;f<=4;f*=2){var m=o*(1+.2/f);m=Math.min(m,s+100663296);var S=Math.min(h,Pg(Math.max(s,m),65536)),A=Ig(S);if(A)return!0}return T(`Failed to grow the heap from ${o} bytes to ${S} bytes, not enough memory!`),!1},Wc={},Dg=()=>d||"./this.program",Bs=()=>{if(!Bs.strings){var s=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",o={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:s,_:Dg()};for(var h in Wc)Wc[h]===void 0?delete o[h]:o[h]=Wc[h];var f=[];for(var h in o)f.push(`${h}=${o[h]}`);Bs.strings=f}return Bs.strings},Fg=(s,o)=>{var h=0,f=0;for(var m of Bs()){var S=o+h;ke[s+f>>2]=S,h+=dr(m,S,1/0)+1,f+=4}return 0},Ng=(s,o)=>{var h=Bs();ke[s>>2]=h.length;var f=0;for(var m of h)f+=Wi(m)+1;return ke[o>>2]=f,0},td=0,nd=()=>de||td>0,Ug=s=>{b=s,nd()||(t.onExit?.(s),F=!0),p(s,new Fe(s))},Og=(s,o)=>{if(b=s,ev(),nd()&&!o){var h=`program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${td}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Le?.(h),T(h)}Ug(s)},Bg=Og;function kg(s){try{var o=ut.getStreamFromFD(s);return E.close(o),0}catch(h){if(typeof E>"u"||h.name!=="ErrnoError")throw h;return h.errno}}var zg=(s,o,h,f)=>{for(var m=0,S=0;S<h;S++){var A=ke[o>>2],P=ke[o+4>>2];o+=8;var k=E.read(s,qe,A,P,f);if(k<0)return-1;if(m+=k,k<P)break;typeof f<"u"&&(f+=k)}return m};function Gg(s,o,h,f){try{var m=ut.getStreamFromFD(s),S=zg(m,o,h);return ke[f>>2]=S,0}catch(A){if(typeof E>"u"||A.name!=="ErrnoError")throw A;return A.errno}}function Vg(s,o,h,f){o=Hc(o);try{if(isNaN(o))return 61;var m=ut.getStreamFromFD(s);return E.llseek(m,o,h),Re[f>>3]=BigInt(m.position),m.getdents&&o===0&&h===0&&(m.getdents=null),0}catch(S){if(typeof E>"u"||S.name!=="ErrnoError")throw S;return S.errno}}var Hg=(s,o,h,f)=>{for(var m=0,S=0;S<h;S++){var A=ke[o>>2],P=ke[o+4>>2];o+=8;var k=E.write(s,qe,A,P,f);if(k<0)return-1;if(m+=k,k<P)break;typeof f<"u"&&(f+=k)}return m};function Wg(s,o,h,f){try{var m=ut.getStreamFromFD(s),S=Hg(m,o,h);return ke[f>>2]=S,0}catch(A){if(typeof E>"u"||A.name!=="ErrnoError")throw A;return A.errno}}var Xg=s=>s,$g=s=>{var o=t["_"+s];return w(o,"Cannot call unknown function "+s+", make sure it is exported"),o},qg=(s,o)=>{w(s.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),qe.set(s,o)},vo=s=>ud(s),Yg=s=>{var o=Wi(s)+1,h=vo(o);return dr(s,h,o),h},id=(s,o,h,f,m)=>{var S={string:we=>{var ht=0;return we!=null&&we!==0&&(ht=Yg(we)),ht},array:we=>{var ht=vo(we.length);return qg(we,ht),ht}};function A(we){return o==="string"?ot(we):o==="boolean"?!!we:we}var P=$g(s),k=[],Y=0;if(w(o!=="array",'Return type should not be "array".'),f)for(var te=0;te<f.length;te++){var fe=S[h[te]];fe?(Y===0&&(Y=J()),k[te]=fe(f[te])):k[te]=f[te]}var ve=P(...k);function _e(we){return Y!==0&&Z(Y),A(we)}return ve=_e(ve),ve},Zg=(s,o,h,f)=>(...m)=>id(s,o,h,m,f),Jg=(...s)=>E.createPath(...s),Kg=(...s)=>E.unlink(...s),jg=(...s)=>E.createLazyFile(...s),Qg=(...s)=>E.createDevice(...s),e0=s=>yo(s),t0=s=>Yc(s),n0=s=>{var o=J(),h=vo(4),f=vo(4);fd(s,h,f);var m=ke[h>>2],S=ke[f>>2],A=ot(m);ti(m);var P;return S&&(P=ot(S),ti(S)),Z(o),[A,P]},rd=s=>n0(s);E.createPreloadedFile=_t,E.staticInit(),um(),ym(),w(gi.length===10),t.noExitRuntime&&(de=t.noExitRuntime),t.preloadPlugins&&(Ke=t.preloadPlugins),t.print&&(D=t.print),t.printErr&&(T=t.printErr),t.wasmBinary&&(B=t.wasmBinary),s0(),t.arguments&&(u=t.arguments),t.thisProgram&&(d=t.thisProgram),w(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),w(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),w(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),w(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),w(typeof t.read>"u","Module.read option was removed"),w(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),w(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),w(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),w(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),w(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),w(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),w(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),w(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=be,t.removeRunDependency=Ze,t.ccall=id,t.cwrap=Zg,t.FS_createPreloadedFile=_t,t.FS_unlink=Kg,t.FS_createPath=Jg,t.FS_createDevice=Qg,t.FS=E,t.FS_createDataFile=nt,t.FS_createLazyFile=jg,t.MEMFS=q;var i0=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];i0.forEach(Je);var r0=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];r0.forEach(lt),t.incrementExceptionRefcount=e0,t.decrementExceptionRefcount=t0,t.getExceptionMessage=rd;function s0(){Me("fetchSettings")}var sd={707192:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(s){Object.defineProperty(t,s,{get:function(){return t["get_"+s]()},set:function(o){},enumerable:!0,configurable:!0})})}},ad=K("___getTypeName"),Xc=K("_malloc"),a0=K("___cxa_free_exception"),$c=K("_fflush"),ti=K("_free"),qc=K("_emscripten_stack_get_end"),o0=K("_emscripten_stack_get_base"),od=K("_strerror"),Ae=K("_setThrew"),ld=K("__emscripten_tempret_set"),cd=K("_emscripten_stack_init"),l0=K("_emscripten_stack_get_free"),hd=K("__emscripten_stack_restore"),ud=K("__emscripten_stack_alloc"),dd=K("_emscripten_stack_get_current"),Yc=K("___cxa_decrement_exception_refcount"),yo=K("___cxa_increment_exception_refcount"),fd=K("___get_exception_message"),pd=K("___cxa_can_catch"),md=K("___cxa_get_exception_ptr");function c0(s){ad=et("__getTypeName",1),Xc=et("malloc",1),a0=et("__cxa_free_exception",1),$c=et("fflush",1),ti=et("free",1),qc=s.emscripten_stack_get_end,o0=s.emscripten_stack_get_base,od=et("strerror",1),Ae=et("setThrew",2),ld=et("_emscripten_tempret_set",1),cd=s.emscripten_stack_init,l0=s.emscripten_stack_get_free,hd=s._emscripten_stack_restore,ud=s._emscripten_stack_alloc,dd=s.emscripten_stack_get_current,Yc=et("__cxa_decrement_exception_refcount",1),yo=et("__cxa_increment_exception_refcount",1),fd=et("__get_exception_message",3),pd=et("__cxa_can_catch",3),md=et("__cxa_get_exception_ptr",1)}var gd={__assert_fail:St,__cxa_begin_catch:nn,__cxa_current_primary_exception:di,__cxa_end_catch:Ps,__cxa_find_matching_catch_2:Ei,__cxa_find_matching_catch_3:Is,__cxa_find_matching_catch_4:eo,__cxa_rethrow:Ls,__cxa_rethrow_primary_exception:Or,__cxa_throw:to,__cxa_uncaught_exceptions:no,__resumeException:cr,__syscall_dup3:dn,__syscall_fcntl64:Nt,__syscall_fstat64:Ti,__syscall_ioctl:fn,__syscall_lstat64:Br,__syscall_newfstatat:fi,__syscall_openat:Ai,__syscall_stat64:Dt,_abort_js:on,_embind_register_bigint:nm,_embind_register_bool:im,_embind_register_class:Sm,_embind_register_class_class_function:Em,_embind_register_class_constructor:Tm,_embind_register_class_function:Am,_embind_register_class_property:Cm,_embind_register_constant:Rm,_embind_register_emval:qu,_embind_register_enum:Im,_embind_register_enum_value:Lm,_embind_register_float:Fm,_embind_register_function:Nm,_embind_register_integer:Um,_embind_register_memory_view:Om,_embind_register_optional:km,_embind_register_std_string:zm,_embind_register_std_wstring:qm,_embind_register_user_type:Ym,_embind_register_void:Zm,_emscripten_throw_longjmp:Jm,_emval_as:Km,_emval_as_int64:jm,_emval_call:Qm,_emval_call_method:tg,_emval_decref:Gc,_emval_get_global:ng,_emval_get_method_caller:sg,_emval_get_property:ag,_emval_incref:og,_emval_is_number:lg,_emval_is_string:cg,_emval_new_array:hg,_emval_new_cstring:ug,_emval_run_destructors:dg,_emval_take_value:fg,_emval_throw:pg,_localtime_js:xg,_mktime_js:Sg,_tzset_js:Mg,clock_time_get:Eg,emscripten_asm_const_int:Cg,emscripten_date_now:Qu,emscripten_get_heap_max:Rg,emscripten_get_now:ju,emscripten_resize_heap:Lg,environ_get:Fg,environ_sizes_get:Ng,exit:Bg,fd_close:kg,fd_read:Gg,fd_seek:Vg,fd_write:Wg,invoke_ddd:V_,invoke_dddi:e_,invoke_dddidi:t_,invoke_ddidi:Q0,invoke_di:n_,invoke_didd:I_,invoke_dii:W0,invoke_diii:w0,invoke_diiii:j0,invoke_diiiidd:J0,invoke_diiiidi:A0,invoke_diiiii:v0,invoke_diiiiii:D0,invoke_diiiiiii:i_,invoke_diiiiiiiii:I0,invoke_diiiiiiiiiiii:L0,invoke_fiii:J_,invoke_i:y0,invoke_id:g_,invoke_ii:d0,invoke_iid:f_,invoke_iidiii:G0,invoke_iidiiid:k0,invoke_iidiiiiidi:V0,invoke_iii:h0,invoke_iiid:H0,invoke_iiididdddddd:z0,invoke_iiidiiiiiiii:B0,invoke_iiii:m0,invoke_iiiidddiiiii:s_,invoke_iiiii:b0,invoke_iiiiid:C_,invoke_iiiiii:S_,invoke_iiiiiii:m_,invoke_iiiiiiii:d_,invoke_iiiiiiiidd:R_,invoke_iiiiiiiii:Z0,invoke_iiiiiiiiid:G_,invoke_iiiiiiiiii:y_,invoke_iiiiiiiiiidddiiiiiiiii:O0,invoke_iiiiiiiiiii:__,invoke_iiiiiiiiiiii:K_,invoke_iiiiiiiiiiiii:Z_,invoke_iiiiiiiiiiiiii:F_,invoke_iiij:x_,invoke_iiji:v_,invoke_j:q_,invoke_ji:k_,invoke_jiiii:M_,invoke_jij:N_,invoke_v:p0,invoke_vi:f0,invoke_vid:p_,invoke_viddd:b_,invoke_vidddd:w_,invoke_vidi:K0,invoke_vidiii:N0,invoke_vif:X_,invoke_vii:_0,invoke_viid:q0,invoke_viiddidi:A_,invoke_viiddii:r_,invoke_viidi:$0,invoke_viidii:T0,invoke_viidiii:h_,invoke_viidiiid:l_,invoke_viidiiiii:U0,invoke_viidiiiiidi:u_,invoke_viidiiiiiiii:F0,invoke_viii:u0,invoke_viiid:R0,invoke_viiidd:E_,invoke_viiidi:X0,invoke_viiididdddddd:c_,invoke_viiidiiiiiiii:o_,invoke_viiii:S0,invoke_viiiiddd:T_,invoke_viiiidi:H_,invoke_viiiifi:W_,invoke_viiiii:g0,invoke_viiiiid:C0,invoke_viiiiii:x0,invoke_viiiiiii:E0,invoke_viiiiiiii:Y0,invoke_viiiiiiiii:P_,invoke_viiiiiiiiii:L_,invoke_viiiiiiiiiidddiiiiiiiii:a_,invoke_viiiiiiiiiiid:P0,invoke_viiiiiiiiiiii:z_,invoke_viiiiiiiiiiiii:U_,invoke_viiiiiiiiiiiiii:O_,invoke_viiiiiiiiiiiiiii:j_,invoke_viiiiiiiiiiiiiiiiii:B_,invoke_viiij:M0,invoke_viij:$_,invoke_viijii:Y_,invoke_vij:D_,llvm_eh_typeid_for:Xg},fr=await Ie();function h0(s,o,h){var f=J();try{return Pe(s)(o,h)}catch(m){if(Z(f),!(m instanceof O))throw m;Ae(1,0)}}function u0(s,o,h,f){var m=J();try{Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function d0(s,o){var h=J();try{return Pe(s)(o)}catch(f){if(Z(h),!(f instanceof O))throw f;Ae(1,0)}}function f0(s,o){var h=J();try{Pe(s)(o)}catch(f){if(Z(h),!(f instanceof O))throw f;Ae(1,0)}}function p0(s){var o=J();try{Pe(s)()}catch(h){if(Z(o),!(h instanceof O))throw h;Ae(1,0)}}function m0(s,o,h,f){var m=J();try{return Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function g0(s,o,h,f,m,S){var A=J();try{Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function _0(s,o,h){var f=J();try{Pe(s)(o,h)}catch(m){if(Z(f),!(m instanceof O))throw m;Ae(1,0)}}function v0(s,o,h,f,m,S){var A=J();try{return Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function y0(s){var o=J();try{return Pe(s)()}catch(h){if(Z(o),!(h instanceof O))throw h;Ae(1,0)}}function x0(s,o,h,f,m,S,A){var P=J();try{Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function S0(s,o,h,f,m){var S=J();try{Pe(s)(o,h,f,m)}catch(A){if(Z(S),!(A instanceof O))throw A;Ae(1,0)}}function M0(s,o,h,f,m){var S=J();try{Pe(s)(o,h,f,m)}catch(A){if(Z(S),!(A instanceof O))throw A;Ae(1,0)}}function b0(s,o,h,f,m){var S=J();try{return Pe(s)(o,h,f,m)}catch(A){if(Z(S),!(A instanceof O))throw A;Ae(1,0)}}function w0(s,o,h,f){var m=J();try{return Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function E0(s,o,h,f,m,S,A,P){var k=J();try{Pe(s)(o,h,f,m,S,A,P)}catch(Y){if(Z(k),!(Y instanceof O))throw Y;Ae(1,0)}}function T0(s,o,h,f,m,S){var A=J();try{Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function A0(s,o,h,f,m,S,A){var P=J();try{return Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function C0(s,o,h,f,m,S,A){var P=J();try{Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function R0(s,o,h,f,m){var S=J();try{Pe(s)(o,h,f,m)}catch(A){if(Z(S),!(A instanceof O))throw A;Ae(1,0)}}function P0(s,o,h,f,m,S,A,P,k,Y,te,fe,ve){var _e=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve)}catch(we){if(Z(_e),!(we instanceof O))throw we;Ae(1,0)}}function I0(s,o,h,f,m,S,A,P,k,Y){var te=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y)}catch(fe){if(Z(te),!(fe instanceof O))throw fe;Ae(1,0)}}function L0(s,o,h,f,m,S,A,P,k,Y,te,fe,ve){var _e=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve)}catch(we){if(Z(_e),!(we instanceof O))throw we;Ae(1,0)}}function D0(s,o,h,f,m,S,A){var P=J();try{return Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function F0(s,o,h,f,m,S,A,P,k,Y,te,fe){var ve=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe)}catch(_e){if(Z(ve),!(_e instanceof O))throw _e;Ae(1,0)}}function N0(s,o,h,f,m,S){var A=J();try{Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function U0(s,o,h,f,m,S,A,P,k){var Y=J();try{Pe(s)(o,h,f,m,S,A,P,k)}catch(te){if(Z(Y),!(te instanceof O))throw te;Ae(1,0)}}function O0(s,o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we,ht,Rt,Ct,Yt,Bt,Dn,yn){var Un=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we,ht,Rt,Ct,Yt,Bt,Dn,yn)}catch(Xt){if(Z(Un),!(Xt instanceof O))throw Xt;Ae(1,0)}}function B0(s,o,h,f,m,S,A,P,k,Y,te,fe){var ve=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe)}catch(_e){if(Z(ve),!(_e instanceof O))throw _e;Ae(1,0)}}function k0(s,o,h,f,m,S,A){var P=J();try{return Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function z0(s,o,h,f,m,S,A,P,k,Y,te,fe){var ve=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe)}catch(_e){if(Z(ve),!(_e instanceof O))throw _e;Ae(1,0)}}function G0(s,o,h,f,m,S){var A=J();try{return Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function V0(s,o,h,f,m,S,A,P,k,Y){var te=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y)}catch(fe){if(Z(te),!(fe instanceof O))throw fe;Ae(1,0)}}function H0(s,o,h,f){var m=J();try{return Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function W0(s,o,h){var f=J();try{return Pe(s)(o,h)}catch(m){if(Z(f),!(m instanceof O))throw m;Ae(1,0)}}function X0(s,o,h,f,m,S){var A=J();try{Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function $0(s,o,h,f,m){var S=J();try{Pe(s)(o,h,f,m)}catch(A){if(Z(S),!(A instanceof O))throw A;Ae(1,0)}}function q0(s,o,h,f){var m=J();try{Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function Y0(s,o,h,f,m,S,A,P,k){var Y=J();try{Pe(s)(o,h,f,m,S,A,P,k)}catch(te){if(Z(Y),!(te instanceof O))throw te;Ae(1,0)}}function Z0(s,o,h,f,m,S,A,P,k){var Y=J();try{return Pe(s)(o,h,f,m,S,A,P,k)}catch(te){if(Z(Y),!(te instanceof O))throw te;Ae(1,0)}}function J0(s,o,h,f,m,S,A){var P=J();try{return Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function K0(s,o,h,f){var m=J();try{Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function j0(s,o,h,f,m){var S=J();try{return Pe(s)(o,h,f,m)}catch(A){if(Z(S),!(A instanceof O))throw A;Ae(1,0)}}function Q0(s,o,h,f,m){var S=J();try{return Pe(s)(o,h,f,m)}catch(A){if(Z(S),!(A instanceof O))throw A;Ae(1,0)}}function e_(s,o,h,f){var m=J();try{return Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function t_(s,o,h,f,m,S){var A=J();try{return Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function n_(s,o){var h=J();try{return Pe(s)(o)}catch(f){if(Z(h),!(f instanceof O))throw f;Ae(1,0)}}function i_(s,o,h,f,m,S,A,P){var k=J();try{return Pe(s)(o,h,f,m,S,A,P)}catch(Y){if(Z(k),!(Y instanceof O))throw Y;Ae(1,0)}}function r_(s,o,h,f,m,S,A){var P=J();try{Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function s_(s,o,h,f,m,S,A,P,k,Y,te,fe){var ve=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe)}catch(_e){if(Z(ve),!(_e instanceof O))throw _e;Ae(1,0)}}function a_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we,ht,Rt,Ct,Yt,Bt,Dn,yn,Un){var Xt=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we,ht,Rt,Ct,Yt,Bt,Dn,yn,Un)}catch(ks){if(Z(Xt),!(ks instanceof O))throw ks;Ae(1,0)}}function o_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve){var _e=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve)}catch(we){if(Z(_e),!(we instanceof O))throw we;Ae(1,0)}}function l_(s,o,h,f,m,S,A,P){var k=J();try{Pe(s)(o,h,f,m,S,A,P)}catch(Y){if(Z(k),!(Y instanceof O))throw Y;Ae(1,0)}}function c_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve){var _e=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve)}catch(we){if(Z(_e),!(we instanceof O))throw we;Ae(1,0)}}function h_(s,o,h,f,m,S,A){var P=J();try{Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function u_(s,o,h,f,m,S,A,P,k,Y,te){var fe=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te)}catch(ve){if(Z(fe),!(ve instanceof O))throw ve;Ae(1,0)}}function d_(s,o,h,f,m,S,A,P){var k=J();try{return Pe(s)(o,h,f,m,S,A,P)}catch(Y){if(Z(k),!(Y instanceof O))throw Y;Ae(1,0)}}function f_(s,o,h){var f=J();try{return Pe(s)(o,h)}catch(m){if(Z(f),!(m instanceof O))throw m;Ae(1,0)}}function p_(s,o,h){var f=J();try{Pe(s)(o,h)}catch(m){if(Z(f),!(m instanceof O))throw m;Ae(1,0)}}function m_(s,o,h,f,m,S,A){var P=J();try{return Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function g_(s,o){var h=J();try{return Pe(s)(o)}catch(f){if(Z(h),!(f instanceof O))throw f;Ae(1,0)}}function __(s,o,h,f,m,S,A,P,k,Y,te){var fe=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y,te)}catch(ve){if(Z(fe),!(ve instanceof O))throw ve;Ae(1,0)}}function v_(s,o,h,f){var m=J();try{return Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function y_(s,o,h,f,m,S,A,P,k,Y){var te=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y)}catch(fe){if(Z(te),!(fe instanceof O))throw fe;Ae(1,0)}}function x_(s,o,h,f){var m=J();try{return Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function S_(s,o,h,f,m,S){var A=J();try{return Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function M_(s,o,h,f,m){var S=J();try{return Pe(s)(o,h,f,m)}catch(A){if(Z(S),!(A instanceof O))throw A;return Ae(1,0),0n}}function b_(s,o,h,f,m){var S=J();try{Pe(s)(o,h,f,m)}catch(A){if(Z(S),!(A instanceof O))throw A;Ae(1,0)}}function w_(s,o,h,f,m,S){var A=J();try{Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function E_(s,o,h,f,m,S){var A=J();try{Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function T_(s,o,h,f,m,S,A,P){var k=J();try{Pe(s)(o,h,f,m,S,A,P)}catch(Y){if(Z(k),!(Y instanceof O))throw Y;Ae(1,0)}}function A_(s,o,h,f,m,S,A,P){var k=J();try{Pe(s)(o,h,f,m,S,A,P)}catch(Y){if(Z(k),!(Y instanceof O))throw Y;Ae(1,0)}}function C_(s,o,h,f,m,S){var A=J();try{return Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function R_(s,o,h,f,m,S,A,P,k,Y){var te=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y)}catch(fe){if(Z(te),!(fe instanceof O))throw fe;Ae(1,0)}}function P_(s,o,h,f,m,S,A,P,k,Y){var te=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y)}catch(fe){if(Z(te),!(fe instanceof O))throw fe;Ae(1,0)}}function I_(s,o,h,f){var m=J();try{return Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function L_(s,o,h,f,m,S,A,P,k,Y,te){var fe=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te)}catch(ve){if(Z(fe),!(ve instanceof O))throw ve;Ae(1,0)}}function D_(s,o,h){var f=J();try{Pe(s)(o,h)}catch(m){if(Z(f),!(m instanceof O))throw m;Ae(1,0)}}function F_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve,_e){var we=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve,_e)}catch(ht){if(Z(we),!(ht instanceof O))throw ht;Ae(1,0)}}function N_(s,o,h){var f=J();try{return Pe(s)(o,h)}catch(m){if(Z(f),!(m instanceof O))throw m;return Ae(1,0),0n}}function U_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve,_e){var we=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve,_e)}catch(ht){if(Z(we),!(ht instanceof O))throw ht;Ae(1,0)}}function O_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we){var ht=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we)}catch(Rt){if(Z(ht),!(Rt instanceof O))throw Rt;Ae(1,0)}}function B_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we,ht,Rt,Ct,Yt){var Bt=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we,ht,Rt,Ct,Yt)}catch(Dn){if(Z(Bt),!(Dn instanceof O))throw Dn;Ae(1,0)}}function k_(s,o){var h=J();try{return Pe(s)(o)}catch(f){if(Z(h),!(f instanceof O))throw f;return Ae(1,0),0n}}function z_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve){var _e=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve)}catch(we){if(Z(_e),!(we instanceof O))throw we;Ae(1,0)}}function G_(s,o,h,f,m,S,A,P,k,Y){var te=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y)}catch(fe){if(Z(te),!(fe instanceof O))throw fe;Ae(1,0)}}function V_(s,o,h){var f=J();try{return Pe(s)(o,h)}catch(m){if(Z(f),!(m instanceof O))throw m;Ae(1,0)}}function H_(s,o,h,f,m,S,A){var P=J();try{Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function W_(s,o,h,f,m,S,A){var P=J();try{Pe(s)(o,h,f,m,S,A)}catch(k){if(Z(P),!(k instanceof O))throw k;Ae(1,0)}}function X_(s,o,h){var f=J();try{Pe(s)(o,h)}catch(m){if(Z(f),!(m instanceof O))throw m;Ae(1,0)}}function $_(s,o,h,f){var m=J();try{Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function q_(s){var o=J();try{return Pe(s)()}catch(h){if(Z(o),!(h instanceof O))throw h;return Ae(1,0),0n}}function Y_(s,o,h,f,m,S){var A=J();try{Pe(s)(o,h,f,m,S)}catch(P){if(Z(A),!(P instanceof O))throw P;Ae(1,0)}}function Z_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve){var _e=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve)}catch(we){if(Z(_e),!(we instanceof O))throw we;Ae(1,0)}}function J_(s,o,h,f){var m=J();try{return Pe(s)(o,h,f)}catch(S){if(Z(m),!(S instanceof O))throw S;Ae(1,0)}}function K_(s,o,h,f,m,S,A,P,k,Y,te,fe){var ve=J();try{return Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe)}catch(_e){if(Z(ve),!(_e instanceof O))throw _e;Ae(1,0)}}function j_(s,o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we,ht){var Rt=J();try{Pe(s)(o,h,f,m,S,A,P,k,Y,te,fe,ve,_e,we,ht)}catch(Ct){if(Z(Rt),!(Ct instanceof O))throw Ct;Ae(1,0)}}var _d;function Q_(){cd(),z()}function Zc(){if(re>0){oe=Zc;return}if(Q_(),gt(),re>0){oe=Zc;return}function s(){w(!_d),_d=!0,t.calledRun=!0,!F&&(at(),le?.(t),t.onRuntimeInitialized?.(),ne("onRuntimeInitialized"),w(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),yt())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),s()},1)):s(),W()}function ev(){var s=D,o=T,h=!1;D=T=f=>{h=!0};try{$c(0),["stdout","stderr"].forEach(f=>{var m=E.analyzePath("/dev/"+f);if(m){var S=m.object,A=S.rdev,P=se.ttys[A];P?.output?.length&&(h=!0)}})}catch{}D=s,T=o,h&&st("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function tv(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();ne("preInit")}tv(),Zc(),Ye?e=t:e=new Promise((s,o)=>{le=s,Le=o});for(let s of Object.keys(t))s in i||Object.defineProperty(i,s,{configurable:!0,get(){ce(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),vd=nv;var sf=0,Nh=1,af=2;var Tr=1,of=2,gs=3,rr=0,cn=1,Wn=2,Ar=0,_s=1,Uh=2,Oh=3,Bh=4,lf=5;var Cr=100,cf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,kh=204,zh=205,_f=206,vf=207,yf=208,xf=209,Sf=210,Mf=211,bf=212,wf=213,Ef=214,Zo=0,Jo=1,Ko=2,es=3,jo=4,Qo=5,el=6,tl=7,Il=0,Tf=1,Af=2,Mi=0,Gh=1,Vh=2,Hh=3,Pa=4,Wh=5,Xh=6,$h=7;var qh=300,Rr=301,vs=302,Ll=303,Dl=304,ts=1e3,vi=1001,nl=1002,mn=1003,Cf=1004;var Ia=1005;var Pn=1006,Fl=1007;var Oi=1008;var Nn=1009,Yh=1010,Zh=1011,ys=1012,Nl=1013,oi=1014,Qn=1015,li=1016,Ul=1017,Ol=1018,Pr=1020,Jh=35902,Kh=35899,jh=1021,Qh=1022,ci=1023,Fi=1026,Bi=1027,Bl=1028,kl=1029,sr=1030,zl=1031;var Gl=1033,La=33776,Da=33777,Fa=33778,Na=33779,Vl=35840,Hl=35841,Wl=35842,Xl=35843,$l=36196,ql=37492,Yl=37496,Zl=37488,Jl=37489,Ua=37490,Kl=37491,jl=37808,Ql=37809,ec=37810,tc=37811,nc=37812,ic=37813,rc=37814,sc=37815,ac=37816,oc=37817,lc=37818,cc=37819,hc=37820,uc=37821,dc=36492,fc=36494,pc=36495,mc=36283,gc=36284,Oa=36285,_c=36286;var Js=2300,il=2301,qo=2302,Mh=2303,bh=2400,wh=2401,Eh=2402;var Rf=3200;var Ba=0,Pf=1,ki="",xn="srgb",Ks="srgb-linear",js="linear",Gt="srgb";var Yo=7680;var If=519,Lf=512,Df=513,Ff=514,eu=515,Nf=516,Uf=517,tu=518,nu=519,Of=35044;var iu="300 es",Jn=2e3,ns=2001;function iv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=Qs("canvas");return i.style.display="block",i}var yd={},is=null;function ru(...i){let e="THREE."+i.shift();is?is("log",e,...i):console.log(e,...i)}function kf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function dt(...i){i=kf(i);let e="THREE."+i.shift();if(is)is("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=kf(i);let e="THREE."+i.shift();if(is)is("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yr(...i){let e=i.join(" ");e in yd||(yd[e]=!0,dt(...i))}function zf(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var Gf={[Zo]:Zo,[Ko]:el,[jo]:jo,[es]:Qo,[Jo]:Jo,[el]:Ko,[tl]:tl,[Qo]:es},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,rl=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function sv(i,e){return(i%e+e)%e}function Kc(i,e,t){return(1-t)*i+t*e}function Vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function av(i,e){if(e.constructor===Float32Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ov(i,e){if(e.constructor===Float32Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,l=this.y-e.y;return this.x=a*n-l*r+e.x,this.y=a*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,l,c){let u=n[r+0],d=n[r+1],p=n[r+2],v=n[r+3],g=a[l+0],_=a[l+1],M=a[l+2],R=a[l+3];if(v!==R||u!==g||d!==_||p!==M){let y=u*g+d*_+p*M+v*R;y<0&&(g=-g,_=-_,M=-M,R=-R,y=-y);let x=1-c;if(y<.9995){let L=Math.acos(y),D=Math.sin(L);x=Math.sin(x*L)/D,c=Math.sin(c*L)/D,u=u*x+g*c,d=d*x+_*c,p=p*x+M*c,v=v*x+R*c}else{u=u*x+g*c,d=d*x+_*c,p=p*x+M*c,v=v*x+R*c;let L=1/Math.sqrt(u*u+d*d+p*p+v*v);u*=L,d*=L,p*=L,v*=L}}e[t]=u,e[t+1]=d,e[t+2]=p,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,a,l){let c=n[r],u=n[r+1],d=n[r+2],p=n[r+3],v=a[l],g=a[l+1],_=a[l+2],M=a[l+3];return e[t]=c*M+p*v+u*_-d*g,e[t+1]=u*M+p*g+d*v-c*_,e[t+2]=d*M+p*_+c*g-u*v,e[t+3]=p*M-c*v-u*g-d*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,l=e._order,c=Math.cos,u=Math.sin,d=c(n/2),p=c(r/2),v=c(a/2),g=u(n/2),_=u(r/2),M=u(a/2);switch(l){case"XYZ":this._x=g*p*v+d*_*M,this._y=d*_*v-g*p*M,this._z=d*p*M+g*_*v,this._w=d*p*v-g*_*M;break;case"YXZ":this._x=g*p*v+d*_*M,this._y=d*_*v-g*p*M,this._z=d*p*M-g*_*v,this._w=d*p*v+g*_*M;break;case"ZXY":this._x=g*p*v-d*_*M,this._y=d*_*v+g*p*M,this._z=d*p*M+g*_*v,this._w=d*p*v-g*_*M;break;case"ZYX":this._x=g*p*v-d*_*M,this._y=d*_*v+g*p*M,this._z=d*p*M-g*_*v,this._w=d*p*v+g*_*M;break;case"YZX":this._x=g*p*v+d*_*M,this._y=d*_*v+g*p*M,this._z=d*p*M-g*_*v,this._w=d*p*v-g*_*M;break;case"XZY":this._x=g*p*v-d*_*M,this._y=d*_*v-g*p*M,this._z=d*p*M+g*_*v,this._w=d*p*v+g*_*M;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],l=t[1],c=t[5],u=t[9],d=t[2],p=t[6],v=t[10],g=n+c+v;if(g>0){let _=.5/Math.sqrt(g+1);this._w=.25/_,this._x=(p-u)*_,this._y=(a-d)*_,this._z=(l-r)*_}else if(n>c&&n>v){let _=2*Math.sqrt(1+n-c-v);this._w=(p-u)/_,this._x=.25*_,this._y=(r+l)/_,this._z=(a+d)/_}else if(c>v){let _=2*Math.sqrt(1+c-n-v);this._w=(a-d)/_,this._x=(r+l)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+v-n-c);this._w=(l-r)/_,this._x=(a+d)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,l=e._w,c=t._x,u=t._y,d=t._z,p=t._w;return this._x=n*p+l*c+r*d-a*u,this._y=r*p+l*u+a*c-n*d,this._z=a*p+l*d+n*u-r*c,this._w=l*p-n*c-r*u-a*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,l=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,a=-a,l=-l,c=-c);let u=1-t;if(c<.9995){let d=Math.acos(c),p=Math.sin(d);u=Math.sin(u*d)/p,t=Math.sin(t*d)/p,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+l*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,l=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,l=e.y,c=e.z,u=e.w,d=2*(l*r-c*n),p=2*(c*t-a*r),v=2*(a*n-l*t);return this.x=t+u*d+l*v-c*p,this.y=n+u*p+c*d-a*v,this.z=r+u*v+a*p-l*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,l=t.x,c=t.y,u=t.z;return this.x=r*u-a*c,this.y=a*l-n*u,this.z=n*c-r*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new X,xd=new Fn,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,a,l,c,u,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,u,d)}set(e,t,n,r,a,l,c,u,d){let p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=t,p[4]=a,p[5]=u,p[6]=n,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[3],u=n[6],d=n[1],p=n[4],v=n[7],g=n[2],_=n[5],M=n[8],R=r[0],y=r[3],x=r[6],L=r[1],D=r[4],T=r[7],B=r[2],F=r[5],b=r[8];return a[0]=l*R+c*L+u*B,a[3]=l*y+c*D+u*F,a[6]=l*x+c*T+u*b,a[1]=d*R+p*L+v*B,a[4]=d*y+p*D+v*F,a[7]=d*x+p*T+v*b,a[2]=g*R+_*L+M*B,a[5]=g*y+_*D+M*F,a[8]=g*x+_*T+M*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8];return t*l*p-t*c*d-n*a*p+n*c*u+r*a*d-r*l*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8],v=p*l-c*d,g=c*u-p*a,_=d*a-l*u,M=t*v+n*g+r*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=v*R,e[1]=(r*d-p*n)*R,e[2]=(c*n-r*l)*R,e[3]=g*R,e[4]=(p*t-r*u)*R,e[5]=(r*a-c*t)*R,e[6]=_*R,e[7]=(n*u-d*t)*R,e[8]=(l*t-n*a)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,l,c){let u=Math.cos(a),d=Math.sin(a);return this.set(n*u,n*d,-n*(u*l+d*c)+l+e,-r*d,r*u,-r*(-d*l+u*c)+c+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new vt,Sd=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lv(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(r,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===Gt&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Gt&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Sd,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:Sd,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var Lt=lv();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kr,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=Qs("canvas")),kr.width=e.width,kr.height=e.height;let r=kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=Di(a[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cv=0,rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?a.push(eh(r[l].image)):a.push(eh(r[l]))}else a=eh(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var hv=0,th=new X,In=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,r=vi,a=Pn,l=Oi,c=ci,u=Nn,d=i.DEFAULT_ANISOTROPY,p=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=xs(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=u,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ts:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ts:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=qh;In.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*a,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*a,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*a,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,u=e.elements,d=u[0],p=u[4],v=u[8],g=u[1],_=u[5],M=u[9],R=u[2],y=u[6],x=u[10];if(Math.abs(p-g)<.01&&Math.abs(v-R)<.01&&Math.abs(M-y)<.01){if(Math.abs(p+g)<.1&&Math.abs(v+R)<.1&&Math.abs(M+y)<.1&&Math.abs(d+_+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(d+1)/2,T=(_+1)/2,B=(x+1)/2,F=(p+g)/4,b=(v+R)/4,w=(M+y)/4;return D>T&&D>B?D<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(D),r=F/n,a=b/n):T>B?T<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(T),n=F/r,a=w/r):B<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(B),n=b/a,r=w/a),this.set(n,r,a,t),this}let L=Math.sqrt((y-M)*(y-M)+(v-R)*(v-R)+(g-p)*(g-p));return Math.abs(L)<.001&&(L=1),this.x=(y-M)/L,this.y=(v-R)/L,this.z=(g-p)/L,this.w=Math.acos((d+_+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new In({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,a,l,c,u,d,p,v,g,_,M,R,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,u,d,p,v,g,_,M,R,y)}set(e,t,n,r,a,l,c,u,d,p,v,g,_,M,R,y){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=a,x[5]=l,x[9]=c,x[13]=u,x[2]=d,x[6]=p,x[10]=v,x[14]=g,x[3]=_,x[7]=M,x[11]=R,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/zr.setFromMatrixColumn(e,0).length(),a=1/zr.setFromMatrixColumn(e,1).length(),l=1/zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r),p=Math.cos(a),v=Math.sin(a);if(e.order==="XYZ"){let g=l*p,_=l*v,M=c*p,R=c*v;t[0]=u*p,t[4]=-u*v,t[8]=d,t[1]=_+M*d,t[5]=g-R*d,t[9]=-c*u,t[2]=R-g*d,t[6]=M+_*d,t[10]=l*u}else if(e.order==="YXZ"){let g=u*p,_=u*v,M=d*p,R=d*v;t[0]=g+R*c,t[4]=M*c-_,t[8]=l*d,t[1]=l*v,t[5]=l*p,t[9]=-c,t[2]=_*c-M,t[6]=R+g*c,t[10]=l*u}else if(e.order==="ZXY"){let g=u*p,_=u*v,M=d*p,R=d*v;t[0]=g-R*c,t[4]=-l*v,t[8]=M+_*c,t[1]=_+M*c,t[5]=l*p,t[9]=R-g*c,t[2]=-l*d,t[6]=c,t[10]=l*u}else if(e.order==="ZYX"){let g=l*p,_=l*v,M=c*p,R=c*v;t[0]=u*p,t[4]=M*d-_,t[8]=g*d+R,t[1]=u*v,t[5]=R*d+g,t[9]=_*d-M,t[2]=-d,t[6]=c*u,t[10]=l*u}else if(e.order==="YZX"){let g=l*u,_=l*d,M=c*u,R=c*d;t[0]=u*p,t[4]=R-g*v,t[8]=M*v+_,t[1]=v,t[5]=l*p,t[9]=-c*p,t[2]=-d*p,t[6]=_*v+M,t[10]=g-R*v}else if(e.order==="XZY"){let g=l*u,_=l*d,M=c*u,R=c*d;t[0]=u*p,t[4]=-v,t[8]=d*p,t[1]=g*v+R,t[5]=l*p,t[9]=_*v-M,t[2]=M*v-_,t[6]=c*p,t[10]=R*v+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uv,e,dv)}lookAt(e,t,n){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),$i.crossVectors(n,On),$i.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),$i.crossVectors(n,On)),$i.normalize(),xo.crossVectors(On,$i),r[0]=$i.x,r[4]=xo.x,r[8]=On.x,r[1]=$i.y,r[5]=xo.y,r[9]=On.y,r[2]=$i.z,r[6]=xo.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[4],u=n[8],d=n[12],p=n[1],v=n[5],g=n[9],_=n[13],M=n[2],R=n[6],y=n[10],x=n[14],L=n[3],D=n[7],T=n[11],B=n[15],F=r[0],b=r[4],w=r[8],H=r[12],z=r[1],W=r[5],O=r[9],ie=r[13],G=r[2],Q=r[6],ne=r[10],K=r[14],Me=r[3],ae=r[7],me=r[11],ye=r[15];return a[0]=l*F+c*z+u*G+d*Me,a[4]=l*b+c*W+u*Q+d*ae,a[8]=l*w+c*O+u*ne+d*me,a[12]=l*H+c*ie+u*K+d*ye,a[1]=p*F+v*z+g*G+_*Me,a[5]=p*b+v*W+g*Q+_*ae,a[9]=p*w+v*O+g*ne+_*me,a[13]=p*H+v*ie+g*K+_*ye,a[2]=M*F+R*z+y*G+x*Me,a[6]=M*b+R*W+y*Q+x*ae,a[10]=M*w+R*O+y*ne+x*me,a[14]=M*H+R*ie+y*K+x*ye,a[3]=L*F+D*z+T*G+B*Me,a[7]=L*b+D*W+T*Q+B*ae,a[11]=L*w+D*O+T*ne+B*me,a[15]=L*H+D*ie+T*K+B*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],l=e[1],c=e[5],u=e[9],d=e[13],p=e[2],v=e[6],g=e[10],_=e[14],M=e[3],R=e[7],y=e[11],x=e[15],L=u*_-d*g,D=c*_-d*v,T=c*g-u*v,B=l*_-d*p,F=l*g-u*p,b=l*v-c*p;return t*(R*L-y*D+x*T)-n*(M*L-y*B+x*F)+r*(M*D-R*B+x*b)-a*(M*T-R*F+y*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],l=e[5],c=e[9],u=e[2],d=e[6],p=e[10];return t*(l*p-c*d)-n*(a*p-c*u)+r*(a*d-l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8],v=e[9],g=e[10],_=e[11],M=e[12],R=e[13],y=e[14],x=e[15],L=t*c-n*l,D=t*u-r*l,T=t*d-a*l,B=n*u-r*c,F=n*d-a*c,b=r*d-a*u,w=p*R-v*M,H=p*y-g*M,z=p*x-_*M,W=v*y-g*R,O=v*x-_*R,ie=g*x-_*y,G=L*ie-D*O+T*W+B*z-F*H+b*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/G;return e[0]=(c*ie-u*O+d*W)*Q,e[1]=(r*O-n*ie-a*W)*Q,e[2]=(R*b-y*F+x*B)*Q,e[3]=(g*F-v*b-_*B)*Q,e[4]=(u*z-l*ie-d*H)*Q,e[5]=(t*ie-r*z+a*H)*Q,e[6]=(y*T-M*b-x*D)*Q,e[7]=(p*b-g*T+_*D)*Q,e[8]=(l*O-c*z+d*w)*Q,e[9]=(n*z-t*O-a*w)*Q,e[10]=(M*F-R*T+x*L)*Q,e[11]=(v*T-p*F-_*L)*Q,e[12]=(c*H-l*W-u*w)*Q,e[13]=(t*W-n*H+r*w)*Q,e[14]=(R*D-M*B-y*L)*Q,e[15]=(p*B-v*D+g*L)*Q,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,l=e.x,c=e.y,u=e.z,d=a*l,p=a*c;return this.set(d*l+n,d*c-r*u,d*u+r*c,0,d*c+r*u,p*c+n,p*u-r*l,0,d*u-r*c,p*u+r*l,a*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,l){return this.set(1,n,a,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,l=t._y,c=t._z,u=t._w,d=a+a,p=l+l,v=c+c,g=a*d,_=a*p,M=a*v,R=l*p,y=l*v,x=c*v,L=u*d,D=u*p,T=u*v,B=n.x,F=n.y,b=n.z;return r[0]=(1-(R+x))*B,r[1]=(_+T)*B,r[2]=(M-D)*B,r[3]=0,r[4]=(_-T)*F,r[5]=(1-(g+x))*F,r[6]=(y+L)*F,r[7]=0,r[8]=(M+D)*b,r[9]=(y-L)*b,r[10]=(1-(g+R))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let l=zr.set(r[0],r[1],r[2]).length(),c=zr.set(r[4],r[5],r[6]).length(),u=zr.set(r[8],r[9],r[10]).length();a<0&&(l=-l),ni.copy(this);let d=1/l,p=1/c,v=1/u;return ni.elements[0]*=d,ni.elements[1]*=d,ni.elements[2]*=d,ni.elements[4]*=p,ni.elements[5]*=p,ni.elements[6]*=p,ni.elements[8]*=v,ni.elements[9]*=v,ni.elements[10]*=v,t.setFromRotationMatrix(ni),n.x=l,n.y=c,n.z=u,this}makePerspective(e,t,n,r,a,l,c=Jn,u=!1){let d=this.elements,p=2*a/(t-e),v=2*a/(n-r),g=(t+e)/(t-e),_=(n+r)/(n-r),M,R;if(u)M=a/(l-a),R=l*a/(l-a);else if(c===Jn)M=-(l+a)/(l-a),R=-2*l*a/(l-a);else if(c===ns)M=-l/(l-a),R=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=v,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=M,d[14]=R,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,a,l,c=Jn,u=!1){let d=this.elements,p=2/(t-e),v=2/(n-r),g=-(t+e)/(t-e),_=-(n+r)/(n-r),M,R;if(u)M=1/(l-a),R=l/(l-a);else if(c===Jn)M=-2/(l-a),R=-(l+a)/(l-a);else if(c===ns)M=-1/(l-a),R=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=0,d[12]=g,d[1]=0,d[5]=v,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=M,d[14]=R,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zr=new X,ni=new Pt,uv=new X(0,0,0),dv=new X(1,1,1),$i=new X,xo=new X,On=new X,bd=new Pt,wd=new Fn,zn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],l=r[4],c=r[8],u=r[1],d=r[5],p=r[9],v=r[2],g=r[6],_=r[10];switch(t){case"XYZ":this._y=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(g,d),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-v,a),this._z=0);break;case"ZXY":this._x=Math.asin(bt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-bt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-v,a)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,d),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,_),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fv=0,Ed=new X,Gr=new Fn,Ci=new Pt,So=new X,zs=new X,pv=new X,mv=new Fn,Td=new X(1,0,0),Ad=new X(0,1,0),Cd=new X(0,0,1),Rd={type:"added"},gv={type:"removed"},Vr={type:"childadded",child:null},nh={type:"childremoved",child:null},an=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new zn,n=new Fn,r=new X(1,1,1);function a(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new vt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(zs,So,this.up):Ci.lookAt(So,zs,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),Gr.setFromRotationMatrix(Ci),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gv),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){let v=u[d];a(e.shapes,v)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,d=this.material.length;u<d;u++)c.push(a(e.materials,this.material[u]));r.material=c}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(a(e.animations,u))}}if(t){let c=l(e.geometries),u=l(e.materials),d=l(e.textures),p=l(e.images),v=l(e.shapes),g=l(e.skeletons),_=l(e.animations),M=l(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),p.length>0&&(n.images=p),v.length>0&&(n.shapes=v),g.length>0&&(n.skeletons=g),_.length>0&&(n.animations=_),M.length>0&&(n.nodes=M)}return n.object=r,n;function l(c){let u=[];for(let d in c){let p=c[d];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new X(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},_v={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,l=null,c=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){l=!0;for(let R of e.hand.values()){let y=t.getJointPose(R,n),x=this._getHandJoint(d,R);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}let p=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],g=p.position.distanceTo(v.position),_=.02,M=.005;d.inputState.pinching&&g>_+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&g<=_-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=sv(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,l=2*n-a;this.r=ih(l,a,e+1/3),this.g=ih(l,a,e),this.b=ih(l,a,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=xn){function n(a){a!==void 0&&parseFloat(a)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(a,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return Lt.workingToColorSpace(En.copy(this),e),Math.round(bt(En.r*255,0,255))*65536+Math.round(bt(En.g*255,0,255))*256+Math.round(bt(En.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(En.copy(this),t);let n=En.r,r=En.g,a=En.b,l=Math.max(n,r,a),c=Math.min(n,r,a),u,d,p=(c+l)/2;if(c===l)u=0,d=0;else{let v=l-c;switch(d=p<=.5?v/(l+c):v/(2-l-c),l){case n:u=(r-a)/v+(r<a?6:0);break;case r:u=(a-n)/v+2;break;case a:u=(n-r)/v+4;break}u/=6}return e.h=u,e.s=d,e.l=p,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=xn){Lt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,r=En.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Mo);let n=Kc(qi.h,Mo.h,t),r=Kc(qi.s,Mo.s,t),a=Kc(qi.l,Mo.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new pt;pt.NAMES=Hf;var ta=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new X,Ri=new X,rh=new X,Pi=new X,Hr=new X,Wr=new X,Pd=new X,sh=new X,ah=new X,oh=new X,lh=new Zt,ch=new Zt,hh=new Zt,Ki=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ii.subVectors(e,t),r.cross(ii);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){ii.subVectors(r,t),Ri.subVectors(n,t),rh.subVectors(e,t);let l=ii.dot(ii),c=ii.dot(Ri),u=ii.dot(rh),d=Ri.dot(Ri),p=Ri.dot(rh),v=l*d-c*c;if(v===0)return a.set(0,0,0),null;let g=1/v,_=(d*u-c*p)*g,M=(l*p-c*u)*g;return a.set(1-_-M,M,_)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,r,a,l,c,u){return this.getBarycoord(e,t,n,r,Pi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,Pi.x),u.addScaledVector(l,Pi.y),u.addScaledVector(c,Pi.z),u)}static getInterpolatedAttribute(e,t,n,r,a,l){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(lh,a.x),l.addScaledVector(ch,a.y),l.addScaledVector(hh,a.z),l}static isFrontFacing(e,t,n,r){return ii.subVectors(n,t),Ri.subVectors(e,t),ii.cross(Ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ii.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,l,c;Hr.subVectors(r,n),Wr.subVectors(a,n),sh.subVectors(e,n);let u=Hr.dot(sh),d=Wr.dot(sh);if(u<=0&&d<=0)return t.copy(n);ah.subVectors(e,r);let p=Hr.dot(ah),v=Wr.dot(ah);if(p>=0&&v<=p)return t.copy(r);let g=u*v-p*d;if(g<=0&&u>=0&&p<=0&&u-p>0)return l=u/(u-p),t.copy(n).addScaledVector(Hr,l);oh.subVectors(e,a);let _=Hr.dot(oh),M=Wr.dot(oh);if(M>=0&&_<=M)return t.copy(a);let R=_*d-u*M;if(R<=0&&d>=0&&M<=0)return c=d/(d-M),t.copy(n).addScaledVector(Wr,c);let y=p*M-_*v;if(y<=0&&v-p>=0&&_-M>=0)return Pd.subVectors(a,r),c=(v-p)/(v-p+(_-M)),t.copy(r).addScaledVector(Pd,c);let x=1/(y+R+g);return l=R*x,c=g*x,t.copy(n).addScaledVector(Hr,l).addScaledVector(Wr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,c=a.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,ri):ri.fromBufferAttribute(a,l),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let r=e.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),wo.subVectors(this.max,Gs),Xr.subVectors(e.a,Gs),$r.subVectors(e.b,Gs),qr.subVectors(e.c,Gs),Yi.subVectors($r,Xr),Zi.subVectors(qr,$r),pr.subVectors(Xr,qr);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-pr.z,pr.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,pr.z,0,-pr.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-pr.y,pr.x,0];return!uh(t,Xr,$r,qr,wo)||(t=[1,0,0,0,1,0,0,0,1],!uh(t,Xr,$r,qr,wo))?!1:(Eo.crossVectors(Yi,Zi),t=[Eo.x,Eo.y,Eo.z],uh(t,Xr,$r,qr,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new X,new X,new X,new X,new X,new X,new X,new X],ri=new X,bo=new xi,Xr=new X,$r=new X,qr=new X,Yi=new X,Zi=new X,pr=new X,Gs=new X,wo=new X,Eo=new X,mr=new X;function uh(i,e,t,n,r){for(let a=0,l=i.length-3;a<=l;a+=3){mr.fromArray(i,a);let c=r.x*Math.abs(mr.x)+r.y*Math.abs(mr.y)+r.z*Math.abs(mr.z),u=e.dot(mr),d=t.dot(mr),p=n.dot(mr);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>c)return!1}return!0}var sn=new X,To=new Be,vv=0,Rn=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Of,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?su(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):av(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ov(e,this.array)}};var na=class extends Rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends Rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},yv=new xi,Vs=new X,dh=new X,Si=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yv.setFromPoints(e).getCenter(n);let r=0;for(let a=0,l=e.length;a<l;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(dh)),this.expandByPoint(Vs.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xv=0,Zn=new Pt,fh=new an,Yr=new X,Bn=new xi,Hs=new xi,pn=new X,qt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iv(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new vt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return fh.lookAt(e),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Bn.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let a=0,l=t.length;a<l;a++){let c=t[a];Hs.setFromBufferAttribute(c),this.morphTargetsRelative?(pn.addVectors(Bn.min,Hs.min),Bn.expandByPoint(pn),pn.addVectors(Bn.max,Hs.max),Bn.expandByPoint(pn)):(Bn.expandByPoint(Hs.min),Bn.expandByPoint(Hs.max))}Bn.getCenter(n);let r=0;for(let a=0,l=e.count;a<l;a++)pn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(pn));if(t)for(let a=0,l=t.length;a<l;a++){let c=t[a],u=this.morphTargetsRelative;for(let d=0,p=c.count;d<p;d++)pn.fromBufferAttribute(c,d),u&&(Yr.fromBufferAttribute(e,d),pn.add(Yr)),r=Math.max(r,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,a=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let c=[],u=[],d=new Uint8Array(n.count);for(let H=0;H<n.count;H++)c[H]=new X,u[H]=new X;let p=new X,v=new X,g=new X,_=new Be,M=new Be,R=new Be,y=new X,x=new X;function L(H,z,W){d[H]=d[z]=d[W]=1,p.fromBufferAttribute(n,H),v.fromBufferAttribute(n,z),g.fromBufferAttribute(n,W),_.fromBufferAttribute(a,H),M.fromBufferAttribute(a,z),R.fromBufferAttribute(a,W),v.sub(p),g.sub(p),M.sub(_),R.sub(_);let O=1/(M.x*R.y-R.x*M.y);isFinite(O)&&(y.copy(v).multiplyScalar(R.y).addScaledVector(g,-M.y).multiplyScalar(O),x.copy(g).multiplyScalar(M.x).addScaledVector(v,-R.x).multiplyScalar(O),c[H].add(y),c[z].add(y),c[W].add(y),u[H].add(x),u[z].add(x),u[W].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let H=0,z=D.length;H<z;++H){let W=D[H],O=W.start,ie=W.count;for(let G=O,Q=O+ie;G<Q;G+=3)L(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let T=new X,B=new X,F=new X,b=new X;function w(H){F.fromBufferAttribute(r,H),b.copy(F);let z=c[H];T.copy(z),T.sub(F.multiplyScalar(F.dot(z))).normalize(),B.crossVectors(b,z);let O=B.dot(u[H])<0?-1:1;l.setXYZW(H,T.x,T.y,T.z,O)}for(let H=0,z=n.count;H<z;++H)d[H]&&w(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,_=n.count;g<_;g++)n.setXYZ(g,0,0,0);let r=new X,a=new X,l=new X,c=new X,u=new X,d=new X,p=new X,v=new X;if(e)for(let g=0,_=e.count;g<_;g+=3){let M=e.getX(g+0),R=e.getX(g+1),y=e.getX(g+2);r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,R),l.fromBufferAttribute(t,y),p.subVectors(l,a),v.subVectors(r,a),p.cross(v),c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,y),c.add(p),u.add(p),d.add(p),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(R,u.x,u.y,u.z),n.setXYZ(y,d.x,d.y,d.z)}else for(let g=0,_=t.count;g<_;g+=3)r.fromBufferAttribute(t,g+0),a.fromBufferAttribute(t,g+1),l.fromBufferAttribute(t,g+2),p.subVectors(l,a),v.subVectors(r,a),p.cross(v),n.setXYZ(g+0,p.x,p.y,p.z),n.setXYZ(g+1,p.x,p.y,p.z),n.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(c,u){let d=c.array,p=c.itemSize,v=c.normalized,g=new d.constructor(u.length*p),_=0,M=0;for(let R=0,y=u.length;R<y;R++){c.isInterleavedBufferAttribute?_=u[R]*c.data.stride+c.offset:_=u[R]*p;for(let x=0;x<p;x++)g[M++]=d[_++]}return new Rn(g,p,v)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let u=r[c],d=e(u,n);t.setAttribute(c,d)}let a=this.morphAttributes;for(let c in a){let u=[],d=a[c];for(let p=0,v=d.length;p<v;p++){let g=d[p],_=e(g,n);u.push(_)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,u=l.length;c<u;c++){let d=l[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let d=n[u];e.data.attributes[u]=d.toJSON(e.data)}let r={},a=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],p=[];for(let v=0,g=d.length;v<g;v++){let _=d[v];p.push(_.toJSON(e.data))}p.length>0&&(r[u]=p,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let d in r){let p=r[d];this.setAttribute(d,p.clone(t))}let a=e.morphAttributes;for(let d in a){let p=[],v=a[d];for(let g=0,_=v.length;g<_;g++)p.push(v[g].clone(t));this.morphAttributes[d]=p}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let d=0,p=l.length;d<p;d++){let v=l[d];this.addGroup(v.start,v.count,v.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ph=new X,Sv=new X,Mv=new vt,si=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ph.subVectors(n,t).cross(Sv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ph),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mv.getNormalMatrix(e),r=this.coplanarPoint(ph).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bv=0,ai=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=_s,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=zh,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}if(t){let a=r(e.textures),l=r(e.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new X,mh=new X,Ao=new X,Co=new X,Sr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mh.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(mh);let a=e.distanceTo(t)*.5,l=-this.direction.dot(Ao),c=Co.dot(this.direction),u=-Co.dot(Ao),d=Co.lengthSq(),p=Math.abs(1-l*l),v,g,_,M;if(p>0)if(v=l*u-c,g=l*c-u,M=a*p,v>=0)if(g>=-M)if(g<=M){let R=1/p;v*=R,g*=R,_=v*(v+l*g+2*c)+g*(l*v+g+2*u)+d}else g=a,v=Math.max(0,-(l*g+c)),_=-v*v+g*(g+2*u)+d;else g=-a,v=Math.max(0,-(l*g+c)),_=-v*v+g*(g+2*u)+d;else g<=-M?(v=Math.max(0,-(-l*a+c)),g=v>0?-a:Math.min(Math.max(-a,-u),a),_=-v*v+g*(g+2*u)+d):g<=M?(v=0,g=Math.min(Math.max(-a,-u),a),_=g*(g+2*u)+d):(v=Math.max(0,-(l*a+c)),g=v>0?a:Math.min(Math.max(-a,-u),a),_=-v*v+g*(g+2*u)+d);else g=l>0?-a:a,v=Math.max(0,-(l*g+c)),_=-v*v+g*(g+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(mh).addScaledVector(Ao,g),_}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),r=Li.dot(Li)-n*n,a=e.radius*e.radius;if(r>a)return null;let l=Math.sqrt(a-r),c=n-l,u=n+l;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,l,c,u,d=1/this.direction.x,p=1/this.direction.y,v=1/this.direction.z,g=this.origin;return d>=0?(n=(e.min.x-g.x)*d,r=(e.max.x-g.x)*d):(n=(e.max.x-g.x)*d,r=(e.min.x-g.x)*d),p>=0?(a=(e.min.y-g.y)*p,l=(e.max.y-g.y)*p):(a=(e.max.y-g.y)*p,l=(e.min.y-g.y)*p),n>l||a>r||((a>n||isNaN(n))&&(n=a),(l<r||isNaN(r))&&(r=l),v>=0?(c=(e.min.z-g.z)*v,u=(e.max.z-g.z)*v):(c=(e.max.z-g.z)*v,u=(e.min.z-g.z)*v),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,r,a){let l=this.origin,c=this.direction,u=c.x,d=c.y,p=c.z,v=e.x-l.x,g=e.y-l.y,_=e.z-l.z,M=t.x-l.x,R=t.y-l.y,y=t.z-l.z,x=n.x-l.x,L=n.y-l.y,D=n.z-l.z,T=Math.abs(u),B=Math.abs(d),F=Math.abs(p),b,w,H,z,W,O,ie,G,Q,ne,K,Me;if(T>=B&&T>=F?(H=u,O=v,Q=M,Me=x,u>=0?(b=d,w=p,z=g,W=_,ie=R,G=y,ne=L,K=D):(b=p,w=d,z=_,W=g,ie=y,G=R,ne=D,K=L)):B>=F?(H=d,O=g,Q=R,Me=L,d>=0?(b=p,w=u,z=_,W=v,ie=y,G=M,ne=D,K=x):(b=u,w=p,z=v,W=_,ie=M,G=y,ne=x,K=D)):(H=p,O=_,Q=y,Me=D,p>=0?(b=u,w=d,z=v,W=g,ie=M,G=R,ne=x,K=L):(b=d,w=u,z=g,W=v,ie=R,G=M,ne=L,K=x)),H===0)return null;let ae=b/H,me=w/H,ye=1/H,Je=z-ae*O,lt=W-me*O,le=ie-ae*Q,Le=G-me*Q,$e=ne-ae*Me,qe=K-me*Me,Ce=$e*Le-qe*le,rt=Je*qe-lt*$e,Et=le*lt-Le*Je;if(r){if(Ce<0||rt<0||Et<0)return null}else if((Ce<0||rt<0||Et<0)&&(Ce>0||rt>0||Et>0))return null;let Se=Ce+rt+Et;if(Se===0)return null;let ke=ye*(Ce*O+rt*Q+Et*Me);return(Se>0?ke<0:ke>0)?null:this.at(ke/Se,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mr=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Id=new Pt,gr=new Sr,Ro=new Si,Ld=new X,Po=new X,Io=new X,Lo=new X,gh=new X,Do=new X,Dd=new X,Fo=new X,Ut=class extends an{constructor(e=new qt,t=new Mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Do.set(0,0,0);for(let u=0,d=a.length;u<d;u++){let p=c[u],v=a[u];p!==0&&(gh.fromBufferAttribute(v,e),l?Do.addScaledVector(gh,p):Do.addScaledVector(gh.sub(t),p))}t.add(Do)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(a),gr.copy(e.ray).recast(e.near),!(Ro.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Ro,Ld)===null||gr.origin.distanceToSquared(Ld)>(e.far-e.near)**2))&&(Id.copy(a).invert(),gr.copy(e.ray).applyMatrix4(Id),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let r,a=this.geometry,l=this.material,c=a.index,u=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,v=a.attributes.normal,g=a.groups,_=a.drawRange;if(c!==null)if(Array.isArray(l))for(let M=0,R=g.length;M<R;M++){let y=g[M],x=l[y.materialIndex],L=Math.max(y.start,_.start),D=Math.min(c.count,Math.min(y.start+y.count,_.start+_.count));for(let T=L,B=D;T<B;T+=3){let F=c.getX(T),b=c.getX(T+1),w=c.getX(T+2);r=No(this,x,e,n,d,p,v,F,b,w),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let M=Math.max(0,_.start),R=Math.min(c.count,_.start+_.count);for(let y=M,x=R;y<x;y+=3){let L=c.getX(y),D=c.getX(y+1),T=c.getX(y+2);r=No(this,l,e,n,d,p,v,L,D,T),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let M=0,R=g.length;M<R;M++){let y=g[M],x=l[y.materialIndex],L=Math.max(y.start,_.start),D=Math.min(u.count,Math.min(y.start+y.count,_.start+_.count));for(let T=L,B=D;T<B;T+=3){let F=T,b=T+1,w=T+2;r=No(this,x,e,n,d,p,v,F,b,w),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let M=Math.max(0,_.start),R=Math.min(u.count,_.start+_.count);for(let y=M,x=R;y<x;y+=3){let L=y,D=y+1,T=y+2;r=No(this,l,e,n,d,p,v,L,D,T),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function wv(i,e,t,n,r,a,l,c){let u;if(e.side===cn?u=n.intersectTriangle(l,a,r,!0,c):u=n.intersectTriangle(r,a,l,e.side===rr,c),u===null)return null;Fo.copy(c),Fo.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Fo);return d<t.near||d>t.far?null:{distance:d,point:Fo.clone(),object:i}}function No(i,e,t,n,r,a,l,c,u,d){i.getVertexPosition(c,Po),i.getVertexPosition(u,Io),i.getVertexPosition(d,Lo);let p=wv(i,e,t,n,Po,Io,Lo,Dd);if(p){let v=new X;Ki.getBarycoord(Dd,Po,Io,Lo,v),r&&(p.uv=Ki.getInterpolatedAttribute(r,c,u,d,v,new Be)),a&&(p.uv1=Ki.getInterpolatedAttribute(a,c,u,d,v,new Be)),l&&(p.normal=Ki.getInterpolatedAttribute(l,c,u,d,v,new X),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let g={a:c,b:u,c:d,normal:new X,materialIndex:0};Ki.getNormal(Po,Io,Lo,g.normal),p.face=g,p.barycoord=v}return p}var ra=class extends In{constructor(e=null,t=1,n=1,r,a,l,c,u,d=mn,p=mn,v,g){super(null,l,c,u,d,p,r,a,v,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class extends Rn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new Pt,Fd=new Pt,Uo=[],Nd=new xi,Ev=new Pt,Ws=new Ut,Xs=new Si,Kn=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ev)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Nd.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(Nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Xs.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,l=e*a+1;for(let c=0;c<n.length;c++)n[c]=r[l+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),e.ray.intersectsSphere(Xs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Zr),Fd.multiplyMatrices(n,Zr),Ws.matrixWorld=Fd,Ws.raycast(e,Uo);for(let l=0,c=Uo.length;l<c;l++){let u=Uo[l];u.instanceId=a,u.object=this,t.push(u)}Uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(r*this.count),r,this.count,Bl,Qn));let a=this.morphTexture.source.data.data,l=0;for(let d=0;d<n.length;d++)l+=n[d];let c=this.geometry.morphTargetsRelative?1:1-l,u=r*e;return a[u]=c,a.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_r=new Si,Tv=new Be(.5,.5),Oo=new X,ji=class{constructor(e=new si,t=new si,n=new si,r=new si,a=new si,l=new si){this.planes=[e,t,n,r,a,l]}set(e,t,n,r,a,l){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(a),c[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let r=this.planes,a=e.elements,l=a[0],c=a[1],u=a[2],d=a[3],p=a[4],v=a[5],g=a[6],_=a[7],M=a[8],R=a[9],y=a[10],x=a[11],L=a[12],D=a[13],T=a[14],B=a[15];if(r[0].setComponents(d-l,_-p,x-M,B-L).normalize(),r[1].setComponents(d+l,_+p,x+M,B+L).normalize(),r[2].setComponents(d+c,_+v,x+R,B+D).normalize(),r[3].setComponents(d-c,_-v,x-R,B-D).normalize(),n)r[4].setComponents(u,g,y,T).normalize(),r[5].setComponents(d-u,_-g,x-y,B-T).normalize();else if(r[4].setComponents(d-u,_-g,x-y,B-T).normalize(),t===Jn)r[5].setComponents(d+u,_+g,x+y,B+T).normalize();else if(t===ns)r[5].setComponents(u,g,y,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let t=Tv.distanceTo(e.center);return _r.radius=.7071067811865476+t,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Oo.x=r.normal.x>0?e.max.x:e.min.x,Oo.y=r.normal.y>0?e.max.y:e.min.y,Oo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ud=new Pt,ll=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Ud.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new ji),n[r].setFromProjectionMatrix(Ud,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ji),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var os=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new X,hl=new X,Od=new Pt,$s=new Sr,Bo=new Si,_h=new X,Bd=new X,ul=class extends an{constructor(e=new qt,t=new os){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)cl.fromBufferAttribute(t,r-1),hl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=cl.distanceTo(hl);e.setAttribute("lineDistance",new wt(n,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),Bo.radius+=a,e.ray.intersectsSphere(Bo)===!1)return;Od.copy(r).invert(),$s.copy(e.ray).applyMatrix4(Od);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,d=this.isLineSegments?2:1,p=n.index,g=n.attributes.position;if(p!==null){let _=Math.max(0,l.start),M=Math.min(p.count,l.start+l.count);for(let R=_,y=M-1;R<y;R+=d){let x=p.getX(R),L=p.getX(R+1),D=ko(this,e,$s,u,x,L,R);D&&t.push(D)}if(this.isLineLoop){let R=p.getX(M-1),y=p.getX(_),x=ko(this,e,$s,u,R,y,M-1);x&&t.push(x)}}else{let _=Math.max(0,l.start),M=Math.min(g.count,l.start+l.count);for(let R=_,y=M-1;R<y;R+=d){let x=ko(this,e,$s,u,R,R+1,R);x&&t.push(x)}if(this.isLineLoop){let R=ko(this,e,$s,u,M-1,_,M-1);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function ko(i,e,t,n,r,a,l){let c=i.geometry.attributes.position;if(cl.fromBufferAttribute(c,r),hl.fromBufferAttribute(c,a),t.distanceSqToSegment(cl,hl,_h,Bd)>n)return;_h.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(_h);if(!(d<e.near||d>e.far))return{distance:d,point:Bd.clone().applyMatrix4(i.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:i}}var kd=new X,zd=new X,aa=class extends ul{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)kd.fromBufferAttribute(t,r),zd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+kd.distanceTo(zd);e.setAttribute("lineDistance",new wt(n,1))}else dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ls=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new Pt,Th=new Sr,zo=new Si,Go=new X,oa=class extends an{constructor(e=new qt,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),zo.radius+=a,e.ray.intersectsSphere(zo)===!1)return;Gd.copy(r).invert(),Th.copy(e.ray).applyMatrix4(Gd);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,d=n.index,v=n.attributes.position;if(d!==null){let g=Math.max(0,l.start),_=Math.min(d.count,l.start+l.count);for(let M=g,R=_;M<R;M++){let y=d.getX(M);Go.fromBufferAttribute(v,y),Vd(Go,y,u,r,e,t,this)}}else{let g=Math.max(0,l.start),_=Math.min(v.count,l.start+l.count);for(let M=g,R=_;M<R;M++)Go.fromBufferAttribute(v,M),Vd(Go,M,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function Vd(i,e,t,n,r,a,l){let c=Th.distanceSqToPoint(i);if(c<t){let u=new X;Th.closestPointToPoint(i,u),u.applyMatrix4(n);let d=r.ray.origin.distanceTo(u);if(d<r.near||d>r.far)return;a.push({distance:d,distanceToRay:Math.sqrt(c),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}var la=class extends In{constructor(e=[],t=Rr,n,r,a,l,c,u,d,p){super(e,t,n,r,a,l,c,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends In{constructor(e,t,n,r,a,l,c,u,d){super(e,t,n,r,a,l,c,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends In{constructor(e,t,n=oi,r,a,l,c=mn,u=mn,d,p=Fi,v=1){if(p!==Fi&&p!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:v};super(g,r,a,l,c,u,p,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ca=class extends Ui{constructor(e,t=oi,n=Rr,r,a,l=mn,c=mn,u,d=Fi){let p={width:e,height:e,depth:1},v=[p,p,p,p,p,p];super(e,e,t,n,r,a,l,c,u,d),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gn=class i extends qt{constructor(e=1,t=1,n=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:l};let c=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);let u=[],d=[],p=[],v=[],g=0,_=0;M("z","y","x",-1,-1,n,t,e,l,a,0),M("z","y","x",1,-1,n,t,-e,l,a,1),M("x","z","y",1,1,e,n,t,r,l,2),M("x","z","y",1,-1,e,n,-t,r,l,3),M("x","y","z",1,-1,e,t,n,r,a,4),M("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(p,3)),this.setAttribute("uv",new wt(v,2));function M(R,y,x,L,D,T,B,F,b,w,H){let z=T/b,W=B/w,O=T/2,ie=B/2,G=F/2,Q=b+1,ne=w+1,K=0,Me=0,ae=new X;for(let me=0;me<ne;me++){let ye=me*W-ie;for(let Je=0;Je<Q;Je++){let lt=Je*z-O;ae[R]=lt*L,ae[y]=ye*D,ae[x]=G,d.push(ae.x,ae.y,ae.z),ae[R]=0,ae[y]=0,ae[x]=F>0?1:-1,p.push(ae.x,ae.y,ae.z),v.push(Je/b),v.push(1-me/w),K+=1}}for(let me=0;me<w;me++)for(let ye=0;ye<b;ye++){let Je=g+ye+Q*me,lt=g+ye+Q*(me+1),le=g+(ye+1)+Q*(me+1),Le=g+(ye+1)+Q*me;u.push(Je,lt,Le),u.push(lt,le,Le),Me+=6}c.addGroup(_,Me,H),_+=Me,g+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var An=class i extends qt{constructor(e=1,t=1,n=1,r=32,a=1,l=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:u};let d=this;r=Math.floor(r),a=Math.floor(a);let p=[],v=[],g=[],_=[],M=0,R=[],y=n/2,x=0;L(),l===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(p),this.setAttribute("position",new wt(v,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(_,2));function L(){let T=new X,B=new X,F=0,b=(t-e)/n;for(let w=0;w<=a;w++){let H=[],z=w/a,W=z*(t-e)+e;for(let O=0;O<=r;O++){let ie=O/r,G=ie*u+c,Q=Math.sin(G),ne=Math.cos(G);B.x=W*Q,B.y=-z*n+y,B.z=W*ne,v.push(B.x,B.y,B.z),T.set(Q,b,ne).normalize(),g.push(T.x,T.y,T.z),_.push(ie,1-z),H.push(M++)}R.push(H)}for(let w=0;w<r;w++)for(let H=0;H<a;H++){let z=R[H][w],W=R[H+1][w],O=R[H+1][w+1],ie=R[H][w+1];(e>0||H!==0)&&(p.push(z,W,ie),F+=3),(t>0||H!==a-1)&&(p.push(W,O,ie),F+=3)}d.addGroup(x,F,0),x+=F}function D(T){let B=M,F=new Be,b=new X,w=0,H=T===!0?e:t,z=T===!0?1:-1;for(let O=1;O<=r;O++)v.push(0,y*z,0),g.push(0,z,0),_.push(.5,.5),M++;let W=M;for(let O=0;O<=r;O++){let G=O/r*u+c,Q=Math.cos(G),ne=Math.sin(G);b.x=H*ne,b.y=y*z,b.z=H*Q,v.push(b.x,b.y,b.z),g.push(0,z,0),F.x=Q*.5+.5,F.y=ne*.5*z+.5,_.push(F.x,F.y),M++}for(let O=0;O<r;O++){let ie=B+O,G=W+O;T===!0?p.push(G,G+1,ie):p.push(G+1,G,ie),w+=3}d.addGroup(x,w,T===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,l;t?l=t:l=e*n[a-1];let c=0,u=a-1,d;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),d=n[r]-l,d<0)c=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===l)return r/(a-1);let p=n[r],g=n[r+1]-p,_=(l-p)/g;return(r+_)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let l=this.getPoint(r),c=this.getPoint(a),u=t||(l.isVector2?new Be:new X);return u.copy(c).sub(l).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],a=[],l=[],c=new X,u=new Pt;for(let _=0;_<=e;_++){let M=_/e;r[_]=this.getTangentAt(M,new X)}a[0]=new X,l[0]=new X;let d=Number.MAX_VALUE,p=Math.abs(r[0].x),v=Math.abs(r[0].y),g=Math.abs(r[0].z);p<=d&&(d=p,n.set(1,0,0)),v<=d&&(d=v,n.set(0,1,0)),g<=d&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],c),l[0].crossVectors(r[0],a[0]);for(let _=1;_<=e;_++){if(a[_]=a[_-1].clone(),l[_]=l[_-1].clone(),c.crossVectors(r[_-1],r[_]),c.length()>Number.EPSILON){c.normalize();let M=Math.acos(bt(r[_-1].dot(r[_]),-1,1));a[_].applyMatrix4(u.makeRotationAxis(c,M))}l[_].crossVectors(r[_],a[_])}if(t===!0){let _=Math.acos(bt(a[0].dot(a[e]),-1,1));_/=e,r[0].dot(c.crossVectors(a[0],a[e]))>0&&(_=-_);for(let M=1;M<=e;M++)a[M].applyMatrix4(u.makeRotationAxis(r[M],_*M)),l[M].crossVectors(r[M],a[M])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cs=class extends Gn{constructor(e=0,t=0,n=1,r=1,a=0,l=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=u}getPoint(e,t=new Be){let n=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(l?a=0:a=r),this.aClockwise===!0&&!l&&(a===r?a=-r:a=a-r);let c=this.aStartAngle+e*a,u=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let p=Math.cos(this.aRotation),v=Math.sin(this.aRotation),g=u-this.aX,_=d-this.aY;u=g*p-_*v+this.aX,d=g*v+_*p+this.aY}return n.set(u,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dl=class extends cs{constructor(e,t,n,r,a,l){super(e,t,n,n,r,a,l),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,e=0,t=0,n=0;function r(a,l,c,u){i=a,e=c,t=-3*a+3*l-2*c-u,n=2*a-2*l+c+u}return{initCatmullRom:function(a,l,c,u,d){r(l,c,d*(c-a),d*(u-l))},initNonuniformCatmullRom:function(a,l,c,u,d,p,v){let g=(l-a)/d-(c-a)/(d+p)+(c-l)/p,_=(c-l)/p-(u-l)/(p+v)+(u-c)/v;g*=p,_*=p,r(l,c,g,_)},calc:function(a){let l=a*a,c=l*a;return i+e*a+t*l+n*c}}}var Hd=new X,Wd=new X,vh=new au,yh=new au,xh=new au,Qi=class extends Gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,a=r.length,l=(a-(this.closed?0:1))*e,c=Math.floor(l),u=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1);let d,p;this.closed||c>0?d=r[(c-1)%a]:(Wd.subVectors(r[0],r[1]).add(r[0]),d=Wd);let v=r[c%a],g=r[(c+1)%a];if(this.closed||c+2<a?p=r[(c+2)%a]:(Hd.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,M=Math.pow(d.distanceToSquared(v),_),R=Math.pow(v.distanceToSquared(g),_),y=Math.pow(g.distanceToSquared(p),_);R<1e-4&&(R=1),M<1e-4&&(M=R),y<1e-4&&(y=R),vh.initNonuniformCatmullRom(d.x,v.x,g.x,p.x,M,R,y),yh.initNonuniformCatmullRom(d.y,v.y,g.y,p.y,M,R,y),xh.initNonuniformCatmullRom(d.z,v.z,g.z,p.z,M,R,y)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(d.x,v.x,g.x,p.x,this.tension),yh.initCatmullRom(d.y,v.y,g.y,p.y,this.tension),xh.initCatmullRom(d.z,v.z,g.z,p.z,this.tension));return n.set(vh.calc(u),yh.calc(u),xh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(i,e,t,n,r){let a=(n-e)*.5,l=(r-t)*.5,c=i*i,u=i*c;return(2*t-2*n+a+l)*u+(-3*t+3*n-2*a-l)*c+a*i+t}function Av(i,e){let t=1-i;return t*t*e}function Cv(i,e){return 2*(1-i)*i*e}function Rv(i,e){return i*i*e}function Ys(i,e,t,n){return Av(i,e)+Cv(i,t)+Rv(i,n)}function Pv(i,e){let t=1-i;return t*t*t*e}function Iv(i,e){let t=1-i;return 3*t*t*i*e}function Lv(i,e){return 3*(1-i)*i*i*e}function Dv(i,e){return i*i*i*e}function Zs(i,e,t,n,r){return Pv(i,e)+Iv(i,t)+Lv(i,n)+Dv(i,r)}var ua=class extends Gn{constructor(e=new Be,t=new Be,n=new Be,r=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Be){let n=t,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return n.set(Zs(e,r.x,a.x,l.x,c.x),Zs(e,r.y,a.y,l.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Gn{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return n.set(Zs(e,r.x,a.x,l.x,c.x),Zs(e,r.y,a.y,l.y,c.y),Zs(e,r.z,a.z,l.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends Gn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Gn{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Gn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,r=this.v0,a=this.v1,l=this.v2;return n.set(Ys(e,r.x,a.x,l.x),Ys(e,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Gn{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,a=this.v1,l=this.v2;return n.set(Ys(e,r.x,a.x,l.x),Ys(e,r.y,a.y,l.y),Ys(e,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,r=this.points,a=(r.length-1)*e,l=Math.floor(a),c=a-l,u=r[l===0?l:l-1],d=r[l],p=r[l>r.length-2?r.length-1:l+1],v=r[l>r.length-3?r.length-1:l+2];return n.set(Xd(c,u.x,d.x,p.x,v.x),Xd(c,u.y,d.y,p.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Be().fromArray(r))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Qi,CubicBezierCurve:ua,CubicBezierCurve3:fl,EllipseCurve:cs,LineCurve:da,LineCurve3:pl,QuadraticBezierCurve:fa,QuadraticBezierCurve3:pa,SplineCurve:ma}),gl=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let l=r[a]-n,c=this.curves[a],u=c.getLength(),d=u===0?0:1-l/u;return c.getPointAt(d,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let l=a[r],c=l.isEllipseCurve?e*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?e*l.points.length:e,u=l.getPoints(c);for(let d=0;d<u.length;d++){let p=u[d];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ml[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ga=class extends gl{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new da(this.currentPoint.clone(),new Be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new fa(this.currentPoint.clone(),new Be(e,t),new Be(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,l){let c=new ua(this.currentPoint.clone(),new Be(e,t),new Be(n,r),new Be(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+c,t+u,n,r,a,l),this}absarc(e,t,n,r,a,l){return this.absellipse(e,t,n,n,r,a,l),this}ellipse(e,t,n,r,a,l,c,u){let d=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+d,t+p,n,r,a,l,c,u),this}absellipse(e,t,n,r,a,l,c,u){let d=new cs(e,t,n,r,a,l,c,u);if(this.curves.length>0){let v=d.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(d);let p=d.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends ga{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ga().fromJSON(r))}return this}};function Fv(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Wf(i,0,r,t,!0),l=[];if(!a||a.next===a.prev)return l;let c,u,d;if(n&&(a=kv(i,e,a,t)),i.length>80*t){c=i[0],u=i[1];let p=c,v=u;for(let g=t;g<r;g+=t){let _=i[g],M=i[g+1];_<c&&(c=_),M<u&&(u=M),_>p&&(p=_),M>v&&(v=M)}d=Math.max(p-c,v-u),d=d!==0?32767/d:0}return _a(a,l,t,c,u,d,0),l}function Wf(i,e,t,n,r){let a;if(r===Jv(i,e,t,n)>0)for(let l=e;l<t;l+=n)a=$d(l/n|0,i[l],i[l+1],a);else for(let l=t-n;l>=e;l-=n)a=$d(l/n|0,i[l],i[l+1],a);return a&&us(a,a.next)&&(ya(a),a=a.next),a}function br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(us(t,t.next)||Kt(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _a(i,e,t,n,r,a,l){if(!i)return;!l&&a&&Wv(i,n,r,a);let c=i;for(;i.prev!==i.next;){let u=i.prev,d=i.next;if(a?Uv(i,n,r,a):Nv(i)){e.push(u.i,i.i,d.i),ya(i),i=d.next,c=d.next;continue}if(i=d,i===c){l?l===1?(i=Ov(br(i),e),_a(i,e,t,n,r,a,2)):l===2&&Bv(i,e,t,n,r,a):_a(br(i),e,t,n,r,a,1);break}}}function Nv(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let r=e.x,a=t.x,l=n.x,c=e.y,u=t.y,d=n.y,p=Math.min(r,a,l),v=Math.min(c,u,d),g=Math.max(r,a,l),_=Math.max(c,u,d),M=n.next;for(;M!==e;){if(M.x>=p&&M.x<=g&&M.y>=v&&M.y<=_&&qs(r,c,a,u,l,d,M.x,M.y)&&Kt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Uv(i,e,t,n){let r=i.prev,a=i,l=i.next;if(Kt(r,a,l)>=0)return!1;let c=r.x,u=a.x,d=l.x,p=r.y,v=a.y,g=l.y,_=Math.min(c,u,d),M=Math.min(p,v,g),R=Math.max(c,u,d),y=Math.max(p,v,g),x=Ah(_,M,e,t,n),L=Ah(R,y,e,t,n),D=i.prevZ,T=i.nextZ;for(;D&&D.z>=x&&T&&T.z<=L;){if(D.x>=_&&D.x<=R&&D.y>=M&&D.y<=y&&D!==r&&D!==l&&qs(c,p,u,v,d,g,D.x,D.y)&&Kt(D.prev,D,D.next)>=0||(D=D.prevZ,T.x>=_&&T.x<=R&&T.y>=M&&T.y<=y&&T!==r&&T!==l&&qs(c,p,u,v,d,g,T.x,T.y)&&Kt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;D&&D.z>=x;){if(D.x>=_&&D.x<=R&&D.y>=M&&D.y<=y&&D!==r&&D!==l&&qs(c,p,u,v,d,g,D.x,D.y)&&Kt(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;T&&T.z<=L;){if(T.x>=_&&T.x<=R&&T.y>=M&&T.y<=y&&T!==r&&T!==l&&qs(c,p,u,v,d,g,T.x,T.y)&&Kt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Ov(i,e){let t=i;do{let n=t.prev,r=t.next.next;!us(n,r)&&$f(n,t,t.next,r)&&va(n,r)&&va(r,n)&&(e.push(n.i,t.i,r.i),ya(t),ya(t.next),t=i=r),t=t.next}while(t!==i);return br(t)}function Bv(i,e,t,n,r,a){let l=i;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&qv(l,c)){let u=qf(l,c);l=br(l,l.next),u=br(u,u.next),_a(l,e,t,n,r,a,0),_a(u,e,t,n,r,a,0);return}c=c.next}l=l.next}while(l!==i)}function kv(i,e,t,n){let r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a]*n,u=a<l-1?e[a+1]*n:i.length,d=Wf(i,c,u,n,!1);d===d.next&&(d.steiner=!0),r.push($v(d))}r.sort(zv);for(let a=0;a<r.length;a++)t=Gv(r[a],t);return t}function zv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Gv(i,e){let t=Vv(i,e);if(!t)return e;let n=qf(t,i);return br(n,n.next),br(t,t.next)}function Vv(i,e){let t=e,n=i.x,r=i.y,a=-1/0,l;if(us(i,t))return t;do{if(us(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let v=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(v<=n&&v>a&&(a=v,l=t.x<t.next.x?t:t.next,v===n))return l}t=t.next}while(t!==e);if(!l)return null;let c=l,u=l.x,d=l.y,p=1/0;t=l;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Xf(r<d?n:a,r,u,d,r<d?a:n,r,t.x,t.y)){let v=Math.abs(r-t.y)/(n-t.x);va(t,i)&&(v<p||v===p&&(t.x>l.x||t.x===l.x&&Hv(l,t)))&&(l=t,p=v)}t=t.next}while(t!==c);return l}function Hv(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function Wv(i,e,t,n){let r=i;do r.z===0&&(r.z=Ah(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Xv(r)}function Xv(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let l=n,c=0;for(let d=0;d<t&&(c++,l=l.nextZ,!!l);d++);let u=t;for(;c>0||u>0&&l;)c!==0&&(u===0||!l||n.z<=l.z)?(r=n,n=n.nextZ,c--):(r=l,l=l.nextZ,u--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=l}a.nextZ=null,t*=2}while(e>1);return i}function Ah(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $v(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xf(i,e,t,n,r,a,l,c){return(r-l)*(e-c)>=(i-l)*(a-c)&&(i-l)*(n-c)>=(t-l)*(e-c)&&(t-l)*(a-c)>=(r-l)*(n-c)}function qs(i,e,t,n,r,a,l,c){return!(i===l&&e===c)&&Xf(i,e,t,n,r,a,l,c)}function qv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yv(i,e)&&(va(i,e)&&va(e,i)&&Zv(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||us(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function us(i,e){return i.x===e.x&&i.y===e.y}function $f(i,e,t,n){let r=Ho(Kt(i,e,t)),a=Ho(Kt(i,e,n)),l=Ho(Kt(t,n,i)),c=Ho(Kt(t,n,e));return!!(r!==a&&l!==c||r===0&&Vo(i,t,e)||a===0&&Vo(i,n,e)||l===0&&Vo(t,i,n)||c===0&&Vo(t,e,n))}function Vo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ho(i){return i>0?1:i<0?-1:0}function Yv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$f(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function Zv(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qf(i,e){let t=Ch(i.i,i.x,i.y),n=Ch(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function $d(i,e,t,n){let r=Ch(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ch(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jv(i,e,t,n){let r=0;for(let a=e,l=t-n;a<t;a+=n)r+=(i[l]-i[a])*(i[a+1]+i[l+1]),l=a;return r}var Rh=class{static triangulate(e,t,n=2){return Fv(e,t,n)}},vr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];qd(e),Yd(n,e);let l=e.length;t.forEach(qd);for(let u=0;u<t.length;u++)r.push(l),l+=t[u].length,Yd(n,t[u]);let c=Rh.triangulate(n,r);for(let u=0;u<c.length;u+=3)a.push(c.slice(u,u+3));return a}};function qd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var xa=class i extends qt{constructor(e=new hs([new Be(.5,.5),new Be(-.5,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];l(d)}this.setAttribute("position",new wt(r,3)),this.setAttribute("uv",new wt(a,2)),this.computeVertexNormals();function l(c){let u=[],d=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,_=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:_-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:Kv,D,T=!1,B,F,b,w;if(x){D=x.getSpacedPoints(p),T=!0,g=!1;let xe=x.isCatmullRomCurve3?x.closed:!1;B=x.computeFrenetFrames(p,xe),F=new X,b=new X,w=new X}g||(y=0,_=0,M=0,R=0);let H=c.extractPoints(d),z=H.shape,W=H.holes;if(!vr.isClockWise(z)){z=z.reverse();for(let xe=0,Re=W.length;xe<Re;xe++){let Ne=W[xe];vr.isClockWise(Ne)&&(W[xe]=Ne.reverse())}}function ie(xe){let Ne=10000000000000001e-36,Ye=xe[0];for(let ze=1;ze<=xe.length;ze++){let gt=ze%xe.length,at=xe[gt],yt=at.x-Ye.x,re=at.y-Ye.y,oe=yt*yt+re*re,N=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(Ye.x),Math.abs(Ye.y)),Ue=Ne*N*N;if(oe<=Ue){xe.splice(gt,1),ze--;continue}Ye=at}}ie(z),W.forEach(ie);let G=W.length,Q=z;for(let xe=0;xe<G;xe++){let Re=W[xe];z=z.concat(Re)}function ne(xe,Re,Ne){return Re||mt("ExtrudeGeometry: vec does not exist"),xe.clone().addScaledVector(Re,Ne)}let K=z.length;function Me(xe,Re,Ne){let Ye,ze,gt,at=xe.x-Re.x,yt=xe.y-Re.y,re=Ne.x-xe.x,oe=Ne.y-xe.y,N=at*at+yt*yt,Ue=at*oe-yt*re;if(Math.abs(Ue)>Number.EPSILON){let be=Math.sqrt(N),Ze=Math.sqrt(re*re+oe*oe),ce=Re.x-yt/be,et=Re.y+at/be,He=Ne.x-oe/Ze,tt=Ne.y+re/Ze,U=((He-ce)*oe-(tt-et)*re)/(at*oe-yt*re);Ye=ce+at*U-xe.x,ze=et+yt*U-xe.y;let C=Ye*Ye+ze*ze;if(C<=2)return new Be(Ye,ze);gt=Math.sqrt(C/2)}else{let be=!1;at>Number.EPSILON?re>Number.EPSILON&&(be=!0):at<-Number.EPSILON?re<-Number.EPSILON&&(be=!0):Math.sign(yt)===Math.sign(oe)&&(be=!0),be?(Ye=-yt,ze=at,gt=Math.sqrt(N)):(Ye=at,ze=yt,gt=Math.sqrt(N/2))}return new Be(Ye/gt,ze/gt)}let ae=[];for(let xe=0,Re=Q.length,Ne=Re-1,Ye=xe+1;xe<Re;xe++,Ne++,Ye++)Ne===Re&&(Ne=0),Ye===Re&&(Ye=0),ae[xe]=Me(Q[xe],Q[Ne],Q[Ye]);let me=[],ye,Je=ae.concat();for(let xe=0,Re=G;xe<Re;xe++){let Ne=W[xe];ye=[];for(let Ye=0,ze=Ne.length,gt=ze-1,at=Ye+1;Ye<ze;Ye++,gt++,at++)gt===ze&&(gt=0),at===ze&&(at=0),ye[Ye]=Me(Ne[Ye],Ne[gt],Ne[at]);me.push(ye),Je=Je.concat(ye)}let lt;if(y===0)lt=vr.triangulateShape(Q,W);else{let xe=[],Re=[];for(let Ne=0;Ne<y;Ne++){let Ye=Ne/y,ze=_*Math.cos(Ye*Math.PI/2),gt=M*Math.sin(Ye*Math.PI/2)+R;for(let at=0,yt=Q.length;at<yt;at++){let re=ne(Q[at],ae[at],gt);rt(re.x,re.y,-ze),Ye===0&&xe.push(re)}for(let at=0,yt=G;at<yt;at++){let re=W[at];ye=me[at];let oe=[];for(let N=0,Ue=re.length;N<Ue;N++){let be=ne(re[N],ye[N],gt);rt(be.x,be.y,-ze),Ye===0&&oe.push(be)}Ye===0&&Re.push(oe)}}lt=vr.triangulateShape(xe,Re)}let le=lt.length,Le=M+R;for(let xe=0;xe<K;xe++){let Re=g?ne(z[xe],Je[xe],Le):z[xe];T?(b.copy(B.normals[0]).multiplyScalar(Re.x),F.copy(B.binormals[0]).multiplyScalar(Re.y),w.copy(D[0]).add(b).add(F),rt(w.x,w.y,w.z)):rt(Re.x,Re.y,0)}for(let xe=1;xe<=p;xe++)for(let Re=0;Re<K;Re++){let Ne=g?ne(z[Re],Je[Re],Le):z[Re];T?(b.copy(B.normals[xe]).multiplyScalar(Ne.x),F.copy(B.binormals[xe]).multiplyScalar(Ne.y),w.copy(D[xe]).add(b).add(F),rt(w.x,w.y,w.z)):rt(Ne.x,Ne.y,v/p*xe)}for(let xe=y-1;xe>=0;xe--){let Re=xe/y,Ne=_*Math.cos(Re*Math.PI/2),Ye=M*Math.sin(Re*Math.PI/2)+R;for(let ze=0,gt=Q.length;ze<gt;ze++){let at=ne(Q[ze],ae[ze],Ye);rt(at.x,at.y,v+Ne)}for(let ze=0,gt=W.length;ze<gt;ze++){let at=W[ze];ye=me[ze];for(let yt=0,re=at.length;yt<re;yt++){let oe=ne(at[yt],ye[yt],Ye);T?rt(oe.x,oe.y+D[p-1].y,D[p-1].x+Ne):rt(oe.x,oe.y,v+Ne)}}}$e(),qe();function $e(){let xe=r.length/3;if(g){let Re=0,Ne=K*Re;for(let Ye=0;Ye<le;Ye++){let ze=lt[Ye];Et(ze[2]+Ne,ze[1]+Ne,ze[0]+Ne)}Re=p+y*2,Ne=K*Re;for(let Ye=0;Ye<le;Ye++){let ze=lt[Ye];Et(ze[0]+Ne,ze[1]+Ne,ze[2]+Ne)}}else{for(let Re=0;Re<le;Re++){let Ne=lt[Re];Et(Ne[2],Ne[1],Ne[0])}for(let Re=0;Re<le;Re++){let Ne=lt[Re];Et(Ne[0]+K*p,Ne[1]+K*p,Ne[2]+K*p)}}n.addGroup(xe,r.length/3-xe,0)}function qe(){let xe=r.length/3,Re=0;Ce(Q,Re),Re+=Q.length;for(let Ne=0,Ye=W.length;Ne<Ye;Ne++){let ze=W[Ne];Ce(ze,Re),Re+=ze.length}n.addGroup(xe,r.length/3-xe,1)}function Ce(xe,Re){let Ne=xe.length;for(;--Ne>=0;){let Ye=Ne,ze=Ne-1;ze<0&&(ze=xe.length-1);for(let gt=0,at=p+y*2;gt<at;gt++){let yt=K*gt,re=K*(gt+1),oe=Re+Ye+yt,N=Re+ze+yt,Ue=Re+ze+re,be=Re+Ye+re;Se(oe,N,Ue,be)}}}function rt(xe,Re,Ne){u.push(xe),u.push(Re),u.push(Ne)}function Et(xe,Re,Ne){ke(xe),ke(Re),ke(Ne);let Ye=r.length/3,ze=L.generateTopUV(n,r,Ye-3,Ye-2,Ye-1);ft(ze[0]),ft(ze[1]),ft(ze[2])}function Se(xe,Re,Ne,Ye){ke(xe),ke(Re),ke(Ye),ke(Re),ke(Ne),ke(Ye);let ze=r.length/3,gt=L.generateSideWallUV(n,r,ze-6,ze-3,ze-2,ze-1);ft(gt[0]),ft(gt[1]),ft(gt[3]),ft(gt[1]),ft(gt[2]),ft(gt[3])}function ke(xe){r.push(u[xe*3+0]),r.push(u[xe*3+1]),r.push(u[xe*3+2])}function ft(xe){a.push(xe.x),a.push(xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jv(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,l=e.shapes.length;a<l;a++){let c=t[e.shapes[a]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ml[r.type]().fromJSON(r)),new i(n,e.options)}},Kv={generateTopUV:function(i,e,t,n,r){let a=e[t*3],l=e[t*3+1],c=e[n*3],u=e[n*3+1],d=e[r*3],p=e[r*3+1];return[new Be(a,l),new Be(c,u),new Be(d,p)]},generateSideWallUV:function(i,e,t,n,r,a){let l=e[t*3],c=e[t*3+1],u=e[t*3+2],d=e[n*3],p=e[n*3+1],v=e[n*3+2],g=e[r*3],_=e[r*3+1],M=e[r*3+2],R=e[a*3],y=e[a*3+1],x=e[a*3+2];return Math.abs(c-p)<Math.abs(l-d)?[new Be(l,1-u),new Be(d,1-v),new Be(g,1-M),new Be(R,1-x)]:[new Be(c,1-u),new Be(p,1-v),new Be(_,1-M),new Be(y,1-x)]}};function jv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Sa=class i extends qt{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=bt(r,0,Math.PI*2);let a=[],l=[],c=[],u=[],d=[],p=1/t,v=new X,g=new Be,_=new X,M=new X,R=new X,y=0,x=0;for(let L=0;L<=e.length-1;L++)switch(L){case 0:y=e[L+1].x-e[L].x,x=e[L+1].y-e[L].y,_.x=x*1,_.y=-y,_.z=x*0,R.copy(_),_.normalize(),u.push(_.x,_.y,_.z);break;case e.length-1:R.normalize(),u.push(R.x,R.y,R.z);break;default:y=e[L+1].x-e[L].x,x=e[L+1].y-e[L].y,_.x=x*1,_.y=-y,_.z=x*0,M.copy(_),_.x+=R.x,_.y+=R.y,_.z+=R.z,_.normalize(),u.push(_.x,_.y,_.z),R.copy(M)}for(let L=0;L<=t;L++){let D=n+L*p*r,T=Math.sin(D),B=Math.cos(D);for(let F=0;F<=e.length-1;F++){v.x=e[F].x*T,v.y=e[F].y,v.z=e[F].x*B,l.push(v.x,v.y,v.z),g.x=L/t,g.y=F/(e.length-1),c.push(g.x,g.y);let b=u[3*F+0]*T,w=u[3*F+1],H=u[3*F+0]*B;d.push(b,w,H)}}for(let L=0;L<t;L++)for(let D=0;D<e.length-1;D++){let T=D+L*e.length,B=T,F=T+e.length,b=T+e.length+1,w=T+1;a.push(B,F,w),a.push(b,w,F)}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("uv",new wt(c,2)),this.setAttribute("normal",new wt(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var er=class i extends qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,l=t/2,c=Math.floor(n),u=Math.floor(r),d=c+1,p=u+1,v=e/c,g=t/u,_=[],M=[],R=[],y=[];for(let x=0;x<p;x++){let L=x*g-l;for(let D=0;D<d;D++){let T=D*v-a;M.push(T,-L,0),R.push(0,0,1),y.push(D/c),y.push(1-x/u)}}for(let x=0;x<u;x++)for(let L=0;L<c;L++){let D=L+d*x,T=L+d*(x+1),B=L+1+d*(x+1),F=L+1+d*x;_.push(D,T,F),_.push(T,B,F)}this.setIndex(_),this.setAttribute("position",new wt(M,3)),this.setAttribute("normal",new wt(R,3)),this.setAttribute("uv",new wt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vn=class i extends qt{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,l=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:l,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(l+c,Math.PI),d=0,p=[],v=new X,g=new X,_=[],M=[],R=[],y=[];for(let x=0;x<=n;x++){let L=[],D=x/n,T=l+D*c,B=e*Math.cos(T),F=Math.sqrt(e*e-B*B),b=0;x===0&&l===0?b=.5/t:x===n&&u===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let H=w/t,z=r+H*a;v.x=-F*Math.cos(z),v.y=B,v.z=F*Math.sin(z),M.push(v.x,v.y,v.z),g.copy(v).normalize(),R.push(g.x,g.y,g.z),y.push(H+b,1-D),L.push(d++)}p.push(L)}for(let x=0;x<n;x++)for(let L=0;L<t;L++){let D=p[x][L+1],T=p[x][L],B=p[x+1][L],F=p[x+1][L+1];(x!==0||l>0)&&_.push(D,T,F),(x!==n-1||u<Math.PI)&&_.push(T,B,F)}this.setIndex(_),this.setAttribute("position",new wt(M,3)),this.setAttribute("normal",new wt(R,3)),this.setAttribute("uv",new wt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ma=class i extends qt{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,l=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:l,thetaLength:c},n=Math.floor(n),r=Math.floor(r);let u=[],d=[],p=[],v=[],g=new X,_=new X,M=new X;for(let R=0;R<=n;R++){let y=l+R/n*c;for(let x=0;x<=r;x++){let L=x/r*a;_.x=(e+t*Math.cos(y))*Math.cos(L),_.y=(e+t*Math.cos(y))*Math.sin(L),_.z=t*Math.sin(y),d.push(_.x,_.y,_.z),g.x=e*Math.cos(L),g.y=e*Math.sin(L),M.subVectors(_,g).normalize(),p.push(M.x,M.y,M.z),v.push(x/r),v.push(R/n)}}for(let R=1;R<=n;R++)for(let y=1;y<=r;y++){let x=(r+1)*R+y-1,L=(r+1)*(R-1)+y-1,D=(r+1)*(R-1)+y,T=(r+1)*R+y;u.push(x,L,T),u.push(L,D,T)}this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(p,3)),this.setAttribute("uv",new wt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var wr=class i extends qt{constructor(e=new pa(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let l=e.computeFrenetFrames(t,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new X,u=new X,d=new Be,p=new X,v=[],g=[],_=[],M=[];R(),this.setIndex(M),this.setAttribute("position",new wt(v,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(_,2));function R(){for(let D=0;D<t;D++)y(D);y(a===!1?t:0),L(),x()}function y(D){p=e.getPointAt(D/t,p);let T=l.normals[D],B=l.binormals[D];for(let F=0;F<=r;F++){let b=F/r*Math.PI*2,w=Math.sin(b),H=-Math.cos(b);u.x=H*T.x+w*B.x,u.y=H*T.y+w*B.y,u.z=H*T.z+w*B.z,u.normalize(),g.push(u.x,u.y,u.z),c.x=p.x+n*u.x,c.y=p.y+n*u.y,c.z=p.z+n*u.z,v.push(c.x,c.y,c.z)}}function x(){for(let D=1;D<=t;D++)for(let T=1;T<=r;T++){let B=(r+1)*(D-1)+(T-1),F=(r+1)*D+(T-1),b=(r+1)*D+T,w=(r+1)*(D-1)+T;M.push(B,F,w),M.push(F,b,w)}}function L(){for(let D=0;D<=t;D++)for(let T=0;T<=r;T++)d.x=D/t,d.y=T/r,_.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ml[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Zd(r))r.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Zd(r[0])){let a=[];for(let l=0,c=r.length;l<c;l++)a[l]=r[l].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let r in n)e[r]=n[r]}return e}function Zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var Yf={clone:Ir,merge:Cn},ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ey,this.fragmentShader=ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(r.value);break;case"v3":this.uniforms[n].value=new X().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_l=class extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ds=class extends tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ba=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vl=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var tr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];e:{t:{let l;n:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(a=r,r=t[++n],e<r)break t}l=t.length;break n}if(!(e>=a)){let c=t[1];e<c&&(n=2,a=c);for(let u=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=a,a=t[--n-1],e>=a)break t}l=n,n=0;break n}break e}for(;n<l;){let c=n+l>>>1;e<t[c]?l=c:n=c+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let l=0;l!==r;++l)t[l]=n[a+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends tr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,l=e+1,c=r[a],u=r[l];if(c===void 0)switch(this.getSettings_().endingStart){case wh:a=e,c=2*t-n;break;case Eh:a=r.length-2,c=t+r[a]-r[a+1];break;default:a=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case wh:l=e,u=2*n-t;break;case Eh:l=1,u=n+r[1]-r[0];break;default:l=e-1,u=t}let d=(n-t)*.5,p=this.valueSize;this._weightPrev=d/(t-c),this._weightNext=d/(u-n),this._offsetPrev=a*p,this._offsetNext=l*p}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=this._offsetPrev,v=this._offsetNext,g=this._weightPrev,_=this._weightNext,M=(n-t)/(r-t),R=M*M,y=R*M,x=-g*y+2*g*R-g*M,L=(1+g)*y+(-1.5-2*g)*R+(-.5+g)*M+1,D=(-1-_)*y+(1.5+_)*R+.5*M,T=_*y-_*R;for(let B=0;B!==c;++B)a[B]=x*l[p+B]+L*l[d+B]+D*l[u+B]+T*l[v+B];return a}},Sl=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=(n-t)/(r-t),v=1-p;for(let g=0;g!==c;++g)a[g]=l[d+g]*v+l[u+g]*p;return a}},Ml=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bl=class extends tr{interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=this.inTangents,v=this.outTangents;if(!p||!v){let M=(n-t)/(r-t),R=1-M;for(let y=0;y!==c;++y)a[y]=l[d+y]*R+l[u+y]*M;return a}let g=c*2,_=e-1;for(let M=0;M!==c;++M){let R=l[d+M],y=l[u+M],x=_*g+M*2,L=v[x],D=v[x+1],T=e*g+M*2,B=p[T],F=p[T+1],b=iy(n,t,L,B,r);a[M]=Zf(b,R,D,F,y)}return a}};function Zf(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function ny(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function iy(i,e,t,n,r){let a=(i-e)/(r-e);for(let l=0;l<8;l++){let c=Zf(a,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let u=ny(a,e,t,n,r);if(Math.abs(u)<1e-10)break;a=Math.max(0,Math.min(1,a-c/u))}return a}var Hn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Wo(e.settings)&&(n.settings={inTangents:Jr(e.settings.inTangents,Array),outTangents:Jr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case il:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break;case Mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Wo(this.settings)&&(Jd(this.settings.inTangents,e),Jd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Wo(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,l=r-1;for(;a!==r&&n[a]<e;)++a;for(;l!==-1&&n[l]>t;)--l;if(++l,a!==0||l!==r){a>=l&&(l=Math.max(l,1),a=l-1);let c=this.getValueSize();this.times=n.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let c=0;c!==a;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){mt("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(l!==null&&l>u){mt("KeyframeTrack: Out of order keys.",this,c,u,l),e=!1;break}l=u}if(r!==void 0&&rv(r))for(let c=0,u=r.length;c!==u;++c){let d=r[c];if(isNaN(d)){mt("KeyframeTrack: Value is not a valid number.",this,c,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qo,a=e.length-1,l=1;for(let c=1;c<a;++c){let u=!1,d=e[c],p=e[c+1];if(d!==p&&(c!==1||d!==e[0]))if(r)u=!0;else{let v=c*n,g=v-n,_=v+n;for(let M=0;M!==n;++M){let R=t[v+M];if(R!==t[g+M]||R!==t[_+M]){u=!0;break}}}if(u){if(c!==l){e[l]=e[c];let v=c*n,g=l*n;for(let _=0;_!==n;++_)t[g+_]=t[v+_]}++l}}if(a>0){e[l]=e[a];for(let c=a*n,u=l*n,d=0;d!==n;++d)t[u+d]=t[c+d];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Wo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Jd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=il;var nr=class extends Hn{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Js;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName="color";var El=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};El.prototype.ValueTypeName="number";var Tl=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=(n-t)/(r-t),d=e*c;for(let p=d+c;d!==p;d+=4)Fn.slerpFlat(a,0,l,d-c,l,d,u);return a}},wa=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Hn{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Js;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};Al.prototype.ValueTypeName="vector";var Cl=class{constructor(e,t,n){let r=this,a=!1,l=0,c=0,u,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){c++,a===!1&&r.onStart!==void 0&&r.onStart(p,l,c),a=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,c),l===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,v){return d.push(p,v),this},this.removeHandler=function(p){let v=d.indexOf(p);return v!==-1&&d.splice(v,2),this},this.getHandler=function(p){for(let v=0,g=d.length;v<g;v+=2){let _=d[v],M=d[v+1];if(_.global&&(_.lastIndex=0),_.test(p))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new Cl,Rl=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ea=class extends fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new Pt,jd=new X,Qd=new X,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(jd),Qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,l=r?r.z/a.x:1,c=r?r.w/a.y:1,u=r?r.x/a.x:0,d=r?r.y/a.y:0;e.coordinateSystem===ns||e.reversedDepth?t.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xo=new X,$o=new Fn,_i=new X,Aa=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xo,$o,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,$o,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xo,$o,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,$o,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new X,ef=new Be,tf=new Be,Tn=class extends Aa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,n,r,a,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;a+=l.offsetX*r/u,t-=l.offsetY*n/d,r*=l.width/u,n*=l.height/d}let c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ph=class extends Ta{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Er=class extends fs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ca=class extends Aa{constructor(e=-1,t=1,n=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,l=n+e,c=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,c-=p*this.view.offsetY,u=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ih=class extends Ta{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Kr=-90,jr=1,ms=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tn(Kr,jr,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Kr,jr,e,t);a.layers=this.layers,this.add(a);let l=new Tn(Kr,jr,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Kr,jr,e,t);c.layers=this.layers,this.add(c);let u=new Tn(Kr,jr,e,t);u.layers=this.layers,this.add(u);let d=new Tn(Kr,jr,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,l,c,u]=t;for(let d of t)this.remove(d);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,l,c,u,d,p]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=R,e.setRenderTarget(n,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(v,g,_),e.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},Pl=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",ry=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",sy="[^"+lu.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",cu),oy=/(WCOD+)?/.source.replace("WCOD",sy),ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),hy=new RegExp("^"+ay+oy+ly+cy+"$"),uy=["material","materials","bones","map"],Lh=class{constructor(e,t,n){let r=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ry,"")}static parseTrackName(e){let t=hy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);uy.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===t||c.uuid===t)return c;let u=n(c.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===d){d=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let l=e[r];if(l===void 0){let d=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Lh;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ew=new Float32Array(1);var nf=new Pt,Ra=class{constructor(e,t,n=0,r=1/0){this.ray=new Sr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(e,t=!0,n=[]){return Dh(e,this,n,t),n.sort(rf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)Dh(e[r],this,n,t);return n.sort(rf),n}};function rf(i,e){return i.distance-e.distance}function Dh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let l=0,c=a.length;l<c;l++)Dh(a[l],e,t,!0)}}var Fh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};function hu(i,e,t,n){let r=dy(n);switch(t){case jh:return i*e;case Bl:return i*e/r.components*r.byteLength;case kl:return i*e/r.components*r.byteLength;case sr:return i*e*2/r.components*r.byteLength;case zl:return i*e*2/r.components*r.byteLength;case Qh:return i*e*3/r.components*r.byteLength;case ci:return i*e*4/r.components*r.byteLength;case Gl:return i*e*4/r.components*r.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Xl:return Math.max(i,16)*Math.max(e,8)/4;case Vl:case Wl:return Math.max(i,8)*Math.max(e,8)/2;case $l:case ql:case Zl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yl:case Ua:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dc:case fc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oa:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dy(i){switch(i){case Nn:case Yh:return{byteLength:1,components:1};case ys:case Zh:case li:return{byteLength:2,components:1};case Ul:case Ol:return{byteLength:2,components:4};case oi:case Nl:case Qn:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vp(){let i=null,e=!1,t=null,n=null;function r(a,l){n=i.requestAnimationFrame(r),t(a,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function py(i){let e=new WeakMap;function t(c,u){let d=c.array,p=c.usage,v=d.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,d,p),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=i.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:v}}function n(c,u,d){let p=u.array,v=u.updateRanges;if(i.bindBuffer(d,c),v.length===0)i.bufferSubData(d,0,p);else{v.sort((_,M)=>_.start-M.start);let g=0;for(let _=1;_<v.length;_++){let M=v[g],R=v[_];R.start<=M.start+M.count+1?M.count=Math.max(M.count,R.start+R.count-M.start):(++g,v[g]=R)}v.length=g+1;for(let _=0,M=v.length;_<M;_++){let R=v[_];i.bufferSubData(d,R.start*p.BYTES_PER_ELEMENT,p,R.start,R.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=e.get(c);u&&(i.deleteBuffer(u.buffer),e.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,u),d.version=c.version}}return{get:r,remove:a,update:l}}var my=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,My=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ey=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ty=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ay=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ry=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,By=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ky=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$y=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ax=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ux=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,px=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ox=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,eS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_S=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,SS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,MS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ES=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,AS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,CS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,RS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,DS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,NS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,US=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,OS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,kS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,HS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,WS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$S=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mt={alphahash_fragment:my,alphahash_pars_fragment:gy,alphamap_fragment:_y,alphamap_pars_fragment:vy,alphatest_fragment:yy,alphatest_pars_fragment:xy,aomap_fragment:Sy,aomap_pars_fragment:My,batching_pars_vertex:by,batching_vertex:wy,begin_vertex:Ey,beginnormal_vertex:Ty,bsdfs:Ay,iridescence_fragment:Cy,bumpmap_pars_fragment:Ry,clipping_planes_fragment:Py,clipping_planes_pars_fragment:Iy,clipping_planes_pars_vertex:Ly,clipping_planes_vertex:Dy,color_fragment:Fy,color_pars_fragment:Ny,color_pars_vertex:Uy,color_vertex:Oy,common:By,defaultnormal_vertex:ky,displacementmap_pars_vertex:zy,displacementmap_vertex:Gy,emissivemap_fragment:Vy,emissivemap_pars_fragment:Hy,colorspace_fragment:Wy,colorspace_pars_fragment:Xy,envmap_fragment:$y,envmap_common_pars_fragment:qy,envmap_pars_fragment:Yy,envmap_pars_vertex:Zy,envmap_physical_pars_fragment:ax,envmap_vertex:Jy,fog_vertex:Ky,fog_pars_vertex:jy,fog_fragment:Qy,fog_pars_fragment:ex,gradientmap_pars_fragment:tx,lightmap_pars_fragment:nx,lights_lambert_fragment:ix,lights_lambert_pars_fragment:rx,lights_pars_begin:sx,lights_toon_fragment:ox,lights_toon_pars_fragment:lx,lights_phong_fragment:cx,lights_phong_pars_fragment:hx,lights_physical_fragment:ux,lights_physical_pars_fragment:dx,lights_fragment_begin:fx,lights_fragment_maps:px,lights_fragment_end:mx,lightprobes_pars_fragment:gx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:yx,logdepthbuf_vertex:xx,map_fragment:Sx,map_pars_fragment:Mx,map_particle_fragment:bx,map_particle_pars_fragment:wx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:Tx,morphinstance_vertex:Ax,morphcolor_vertex:Cx,morphnormal_vertex:Rx,morphtarget_pars_vertex:Px,morphtarget_vertex:Ix,normal_fragment_begin:Lx,normal_fragment_maps:Dx,normal_pars_fragment:Fx,normal_pars_vertex:Nx,normal_vertex:Ux,normalmap_pars_fragment:Ox,clearcoat_normal_fragment_begin:Bx,clearcoat_normal_fragment_maps:kx,clearcoat_pars_fragment:zx,iridescence_pars_fragment:Gx,opaque_fragment:Vx,packing:Hx,premultiplied_alpha_fragment:Wx,project_vertex:Xx,dithering_fragment:$x,dithering_pars_fragment:qx,roughnessmap_fragment:Yx,roughnessmap_pars_fragment:Zx,shadowmap_pars_fragment:Jx,shadowmap_pars_vertex:Kx,shadowmap_vertex:jx,shadowmask_pars_fragment:Qx,skinbase_vertex:eS,skinning_pars_vertex:tS,skinning_vertex:nS,skinnormal_vertex:iS,specularmap_fragment:rS,specularmap_pars_fragment:sS,tonemapping_fragment:aS,tonemapping_pars_fragment:oS,transmission_fragment:lS,transmission_pars_fragment:cS,uv_pars_fragment:hS,uv_pars_vertex:uS,uv_vertex:dS,worldpos_vertex:fS,background_vert:pS,background_frag:mS,backgroundCube_vert:gS,backgroundCube_frag:_S,cube_vert:vS,cube_frag:yS,depth_vert:xS,depth_frag:SS,distance_vert:MS,distance_frag:bS,equirect_vert:wS,equirect_frag:ES,linedashed_vert:TS,linedashed_frag:AS,meshbasic_vert:CS,meshbasic_frag:RS,meshlambert_vert:PS,meshlambert_frag:IS,meshmatcap_vert:LS,meshmatcap_frag:DS,meshnormal_vert:FS,meshnormal_frag:NS,meshphong_vert:US,meshphong_frag:OS,meshphysical_vert:BS,meshphysical_frag:kS,meshtoon_vert:zS,meshtoon_frag:GS,points_vert:VS,points_frag:HS,shadow_vert:WS,shadow_frag:XS,sprite_vert:$S,sprite_frag:qS},je={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},wi={basic:{uniforms:Cn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Cn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Cn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Cn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Cn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new pt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Cn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Cn([je.points,je.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Cn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Cn([je.common,je.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Cn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Cn([je.sprite,je.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Cn([je.common,je.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Cn([je.lights,je.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};wi.physical={uniforms:Cn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var vc={r:0,b:0,g:0},YS=new Pt,yp=new vt;yp.set(-1,0,0,0,1,0,0,0,1);function ZS(i,e,t,n,r,a){let l=new pt(0),c=r===!0?0:1,u,d,p=null,v=0,g=null;function _(L){let D=L.isScene===!0?L.background:null;if(D&&D.isTexture){let T=L.backgroundBlurriness>0;D=e.get(D,T)}return D}function M(L){let D=!1,T=_(L);T===null?y(l,c):T&&T.isColor&&(y(T,1),D=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?t.buffers.color.setClear(0,0,0,1,a):B==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(L,D){let T=_(D);T&&T.isCubeTexture?(d===void 0&&(d=new Ut(new gn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ir(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(B,F,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=T,d.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(YS.makeRotationFromEuler(D.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(yp),d.material.toneMapped=Lt.getTransfer(T.colorSpace)!==Gt,(p!==T||v!==T.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,p=T,v=T.version,g=i.toneMapping),d.layers.enableAll(),L.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(u===void 0&&(u=new Ut(new er(2,2),new jn({name:"BackgroundMaterial",uniforms:Ir(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=T,u.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,u.material.toneMapped=Lt.getTransfer(T.colorSpace)!==Gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),u.material.uniforms.uvTransform.value.copy(T.matrix),(p!==T||v!==T.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,p=T,v=T.version,g=i.toneMapping),u.layers.enableAll(),L.unshift(u,u.geometry,u.material,0,0,null))}function y(L,D){L.getRGB(vc,ou(i)),t.buffers.color.setClear(vc.r,vc.g,vc.b,D,a)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return l},setClearColor:function(L,D=1){l.set(L),c=D,y(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(L){c=L,y(l,c)},render:M,addToRenderList:R,dispose:x}}function JS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),a=r,l=!1;function c(W,O,ie,G,Q){let ne=!1,K=v(W,G,ie,O);a!==K&&(a=K,d(a.object)),ne=_(W,G,ie,Q),ne&&M(W,G,ie,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(ne||l)&&(l=!1,T(W,O,ie,G),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function u(){return i.createVertexArray()}function d(W){return i.bindVertexArray(W)}function p(W){return i.deleteVertexArray(W)}function v(W,O,ie,G){let Q=G.wireframe===!0,ne=n[O.id];ne===void 0&&(ne={},n[O.id]=ne);let K=W.isInstancedMesh===!0?W.id:0,Me=ne[K];Me===void 0&&(Me={},ne[K]=Me);let ae=Me[ie.id];ae===void 0&&(ae={},Me[ie.id]=ae);let me=ae[Q];return me===void 0&&(me=g(u()),ae[Q]=me),me}function g(W){let O=[],ie=[],G=[];for(let Q=0;Q<t;Q++)O[Q]=0,ie[Q]=0,G[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:ie,attributeDivisors:G,object:W,attributes:{},index:null}}function _(W,O,ie,G){let Q=a.attributes,ne=O.attributes,K=0,Me=ie.getAttributes();for(let ae in Me)if(Me[ae].location>=0){let ye=Q[ae],Je=ne[ae];if(Je===void 0&&(ae==="instanceMatrix"&&W.instanceMatrix&&(Je=W.instanceMatrix),ae==="instanceColor"&&W.instanceColor&&(Je=W.instanceColor)),ye===void 0||ye.attribute!==Je||Je&&ye.data!==Je.data)return!0;K++}return a.attributesNum!==K||a.index!==G}function M(W,O,ie,G){let Q={},ne=O.attributes,K=0,Me=ie.getAttributes();for(let ae in Me)if(Me[ae].location>=0){let ye=ne[ae];ye===void 0&&(ae==="instanceMatrix"&&W.instanceMatrix&&(ye=W.instanceMatrix),ae==="instanceColor"&&W.instanceColor&&(ye=W.instanceColor));let Je={};Je.attribute=ye,ye&&ye.data&&(Je.data=ye.data),Q[ae]=Je,K++}a.attributes=Q,a.attributesNum=K,a.index=G}function R(){let W=a.newAttributes;for(let O=0,ie=W.length;O<ie;O++)W[O]=0}function y(W){x(W,0)}function x(W,O){let ie=a.newAttributes,G=a.enabledAttributes,Q=a.attributeDivisors;ie[W]=1,G[W]===0&&(i.enableVertexAttribArray(W),G[W]=1),Q[W]!==O&&(i.vertexAttribDivisor(W,O),Q[W]=O)}function L(){let W=a.newAttributes,O=a.enabledAttributes;for(let ie=0,G=O.length;ie<G;ie++)O[ie]!==W[ie]&&(i.disableVertexAttribArray(ie),O[ie]=0)}function D(W,O,ie,G,Q,ne,K){K===!0?i.vertexAttribIPointer(W,O,ie,Q,ne):i.vertexAttribPointer(W,O,ie,G,Q,ne)}function T(W,O,ie,G){R();let Q=G.attributes,ne=ie.getAttributes(),K=O.defaultAttributeValues;for(let Me in ne){let ae=ne[Me];if(ae.location>=0){let me=Q[Me];if(me===void 0&&(Me==="instanceMatrix"&&W.instanceMatrix&&(me=W.instanceMatrix),Me==="instanceColor"&&W.instanceColor&&(me=W.instanceColor)),me!==void 0){let ye=me.normalized,Je=me.itemSize,lt=e.get(me);if(lt===void 0)continue;let le=lt.buffer,Le=lt.type,$e=lt.bytesPerElement,qe=Le===i.INT||Le===i.UNSIGNED_INT||me.gpuType===Nl;if(me.isInterleavedBufferAttribute){let Ce=me.data,rt=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Et=me.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let Se=0;Se<ae.locationSize;Se++)x(ae.location+Se,Ce.meshPerAttribute);W.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let Se=0;Se<ae.locationSize;Se++)y(ae.location+Se);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Se=0;Se<ae.locationSize;Se++)D(ae.location+Se,Je/ae.locationSize,Le,ye,rt*$e,(Et+Je/ae.locationSize*Se)*$e,qe)}else{if(me.isInstancedBufferAttribute){for(let Ce=0;Ce<ae.locationSize;Ce++)x(ae.location+Ce,me.meshPerAttribute);W.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ce=0;Ce<ae.locationSize;Ce++)y(ae.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Ce=0;Ce<ae.locationSize;Ce++)D(ae.location+Ce,Je/ae.locationSize,Le,ye,Je*$e,Je/ae.locationSize*Ce*$e,qe)}}else if(K!==void 0){let ye=K[Me];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(ae.location,ye);break;case 3:i.vertexAttrib3fv(ae.location,ye);break;case 4:i.vertexAttrib4fv(ae.location,ye);break;default:i.vertexAttrib1fv(ae.location,ye)}}}}L()}function B(){H();for(let W in n){let O=n[W];for(let ie in O){let G=O[ie];for(let Q in G){let ne=G[Q];for(let K in ne)p(ne[K].object),delete ne[K];delete G[Q]}}delete n[W]}}function F(W){if(n[W.id]===void 0)return;let O=n[W.id];for(let ie in O){let G=O[ie];for(let Q in G){let ne=G[Q];for(let K in ne)p(ne[K].object),delete ne[K];delete G[Q]}}delete n[W.id]}function b(W){for(let O in n){let ie=n[O];for(let G in ie){let Q=ie[G];if(Q[W.id]===void 0)continue;let ne=Q[W.id];for(let K in ne)p(ne[K].object),delete ne[K];delete Q[W.id]}}}function w(W){for(let O in n){let ie=n[O],G=W.isInstancedMesh===!0?W.id:0,Q=ie[G];if(Q!==void 0){for(let ne in Q){let K=Q[ne];for(let Me in K)p(K[Me].object),delete K[Me];delete Q[ne]}delete ie[G],Object.keys(ie).length===0&&delete n[O]}}}function H(){z(),l=!0,a!==r&&(a=r,d(a.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:H,resetDefaultState:z,dispose:B,releaseStatesOfGeometry:F,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:R,enableAttribute:y,disableUnusedAttributes:L}}function KS(i,e,t){let n;function r(u){n=u}function a(u,d){i.drawArrays(n,u,d),t.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawArraysInstanced(n,u,d,p),t.update(d,n,p))}function c(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_];t.update(g,n,1)}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function jS(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(b){return!(b!==ci&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(b){let w=b===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Nn&&b!==Qn&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",p=u(d);p!==d&&(dt("WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),F=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:_,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:L,maxVaryings:D,maxFragmentUniforms:T,maxSamples:B,samples:F}}function QS(i){let e=this,t=null,n=0,r=!1,a=!1,l=new si,c=new vt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){let _=v.length!==0||g||n!==0||r;return r=g,n=v.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,g){t=p(v,g,0)},this.setState=function(v,g,_){let M=v.clippingPlanes,R=v.clipIntersection,y=v.clipShadows,x=i.get(v);if(!r||M===null||M.length===0||a&&!y)a?p(null):d();else{let L=a?0:n,D=L*4,T=x.clippingState||null;u.value=T,T=p(M,g,D,_);for(let B=0;B!==D;++B)T[B]=t[B];x.clippingState=T,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(v,g,_,M){let R=v!==null?v.length:0,y=null;if(R!==0){if(y=u.value,M!==!0||y===null){let x=_+R*4,L=g.matrixWorldInverse;c.getNormalMatrix(L),(y===null||y.length<x)&&(y=new Float32Array(x));for(let D=0,T=_;D!==R;++D,T+=4)l.copy(v[D]).applyMatrix4(L,c),l.normal.toArray(y,T),y[T+3]=l.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,y}}var Ga=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new la(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new gn(5,5,5),a=new jn({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ar});a.uniforms.tEquirect.value=t;let l=new Ut(r,a),c=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Pn),new ms(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(a)}},Kf=256,eM=3,tM=20,xp=256,Sp=16,nM=3,iM=new X,rM=new pt,Ms=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ms(1,10,null),this._boxMesh=new Ut(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:l=256,position:c=iM}=a,u=this._renderer;this._setSize(l);let d=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let v=u.autoClear,g=u.autoClearColor,_=u.autoClearDepth,M=u.autoClearStencil,R=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,R===null&&(e.background=u.getClearColor(rM));let y=new ms(n,r,p);return y.position.copy(c),y.update(u,e),u.autoClear=v,u.autoClearColor=g,u.autoClearDepth=_,u.autoClearStencil=M,e.background=R,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kf,Vf(e))}_fromTexture(e,t){e.mapping===Rr||e.mapping===vs?this._setSize(e.image.length===0?Kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jf(e,!1,!1),n=Math.log2(e)-eM;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rr||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sM(),this._integrationMaterial=aM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Sp);for(let l=0;l<=n;l++){let c=i.lodToRoughness(l,n);if(l>n-nM)a.roughness.value=c,this._renderCube(e,l,this._integrationMaterial);else{let u=c>0?Math.log2(t)+.5*Math.log2(6/(xp*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=u,this._renderCube(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oM());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function jf(i,e,t){return new Ga(i,{minFilter:Oi,generateMipmaps:e,type:li,colorSpace:Ks,depthBuffer:t})}function Va(i,e,t){return new jn({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:cn,blending:Ar,depthTest:!1,depthWrite:!1})}function sM(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function aM(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function oM(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qf(){return Va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ep(){return Va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lM(i){let e=new WeakMap,t=new WeakMap,n=null;function r(g,_=!1){return g==null?null:_?l(g):a(g)}function a(g){if(g&&g.isTexture){let _=g.mapping;if(_===Ll||_===Dl)if(e.has(g)){let M=e.get(g).texture;return c(M,g.mapping)}else{let M=g.image;if(M&&M.height>0){let R=new Ga(M.height);return R.fromEquirectangularTexture(i,g),e.set(g,R),g.addEventListener("dispose",d),c(R.texture,g.mapping)}else return null}}return g}function l(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let _=g.mapping,M=_===Ll||_===Dl,R=_===Rr||_===vs;if(M||R){let y=t.get(g),x=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==x)return n===null&&(n=new Ms(i)),y=M?n.fromEquirectangular(g,y):n.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),y.texture;if(y!==void 0)return y.texture;{let L=g.image;return M&&L&&L.height>0||R&&L&&u(L)?(n===null&&(n=new Ms(i)),y=M?n.fromEquirectangular(g):n.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),g.addEventListener("dispose",p),y.texture):null}}}return g}function c(g,_){return _===Ll?g.mapping=Rr:_===Dl&&(g.mapping=vs),g}function u(g){let _=0,M=6;for(let R=0;R<M;R++)g[R]!==void 0&&_++;return _===M}function d(g){let _=g.target;_.removeEventListener("dispose",d);let M=e.get(_);M!==void 0&&(e.delete(_),M.dispose())}function p(g){let _=g.target;_.removeEventListener("dispose",p);let M=t.get(_);M!==void 0&&(t.delete(_),M.dispose())}function v(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:v}}function cM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&yr("WebGLRenderer: "+n+" extension not supported."),r}}}function hM(i,e,t,n){let r={},a=new WeakMap,l=new FinalizationRegistry(M=>delete r[M]);function c(M){u(M.target)}function u(M){M.index!==null&&e.remove(M.index);for(let y in M.attributes)e.remove(M.attributes[y]);M.removeEventListener("dispose",c),delete r[M.id],l.unregister(M);let R=a.get(M);R&&(e.remove(R),a.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function d(M,R){return r[R.id]!==void 0||(R.addEventListener("dispose",c),r[R.id]=new WeakRef(R),l.register(R,R.id,R),t.memory.geometries++),R}function p(M){let R=M.attributes;for(let y in R)e.update(R[y],i.ARRAY_BUFFER)}function v(M){let R=M.index,y=M.attributes.position,x=0;if(y===void 0)return;let L=R!==null?R.array.length:y.array.length/3-1,D=y.count>=65535?ia:na,T=new D(Math.ceil(L/3)*6,1),B=T.array;if(R!==null){let b=R.array;x=R.version;for(let w=0,H=0;w<L;w+=3){let z=b[w+0],W=b[w+1],O=b[w+2];B[H++]=z,B[H++]=W,B[H++]=W,B[H++]=O,B[H++]=O,B[H++]=z}}else{x=y.version;for(let b=0,w=0;b<L;b+=3){let H=b+0,z=b+1,W=b+2;B[w++]=H,B[w++]=z,B[w++]=z,B[w++]=W,B[w++]=W,B[w++]=H}}T.version=x;let F=a.get(M);F&&e.remove(F),a.set(M,T)}function g(M){let R=a.get(M);if(R){let y=M.index;y!==null&&R.version<y.version&&v(M)}else v(M);return a.get(M)}function _(){for(let M in r){let R=r[M].deref();R!==void 0&&u(R)}}return{get:d,update:p,getWireframeAttribute:g,dispose:_}}function uM(i,e,t){let n;function r(v){n=v}let a,l;function c(v){a=v.type,l=v.bytesPerElement}function u(v,g){i.drawElements(n,g,a,v*l),t.update(g,n,1)}function d(v,g,_){_!==0&&(i.drawElementsInstanced(n,g,a,v*l,_),t.update(g,n,_))}function p(v,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,a,v,0,_);let R=0;for(let y=0;y<_;y++)R+=g[y];t.update(R,n,1)}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function dM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,c){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=c*(a/3);break;case i.LINES:t.lines+=c*(a/2);break;case i.LINE_STRIP:t.lines+=c*(a-1);break;case i.LINE_LOOP:t.lines+=c*a;break;case i.POINTS:t.points+=c*a;break;default:mt("WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function fM(i,e,t){let n=new WeakMap,r=new Zt;function a(l,c,u){let d=l.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,v=p!==void 0?p.length:0,g=n.get(c);if(g===void 0||g.count!==v){let H=function(){b.dispose(),n.delete(c),c.removeEventListener("dispose",H)};g!==void 0&&g.texture.dispose();let _=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,R=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],L=c.morphAttributes.color||[],D=0;_===!0&&(D=1),M===!0&&(D=2),R===!0&&(D=3);let T=c.attributes.position.count*D,B=1;T>e.maxTextureSize&&(B=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let F=new Float32Array(T*B*4*v),b=new ea(F,T,B,v);b.type=Qn,b.needsUpdate=!0;let w=D*4;for(let z=0;z<v;z++){let W=y[z],O=x[z],ie=L[z],G=T*B*4*z;for(let Q=0;Q<W.count;Q++){let ne=Q*w;_===!0&&(r.fromBufferAttribute(W,Q),F[G+ne+0]=r.x,F[G+ne+1]=r.y,F[G+ne+2]=r.z,F[G+ne+3]=0),M===!0&&(r.fromBufferAttribute(O,Q),F[G+ne+4]=r.x,F[G+ne+5]=r.y,F[G+ne+6]=r.z,F[G+ne+7]=0),R===!0&&(r.fromBufferAttribute(ie,Q),F[G+ne+8]=r.x,F[G+ne+9]=r.y,F[G+ne+10]=r.z,F[G+ne+11]=ie.itemSize===4?r.w:1)}}g={count:v,texture:b,size:new Be(T,B)},n.set(c,g),c.addEventListener("dispose",H)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let _=0;for(let R=0;R<d.length;R++)_+=d[R];let M=c.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",M),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:a}}function pM(i,e,t,n,r){let a=new WeakMap;function l(d){let p=r.render.frame,v=d.geometry,g=e.get(d,v);if(a.get(g)!==p&&(e.update(g),a.set(g,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),a.get(d)!==p&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),a.set(d,p))),d.isSkinnedMesh){let _=d.skeleton;a.get(_)!==p&&(_.update(),a.set(_,p))}return g}function c(){a=new WeakMap}function u(d){let p=d.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:c}}var mM={[Gh]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Pa]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[$h]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function gM(i,e,t,n,r,a){let l=new kn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,p=new qt;p.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new wt([0,2,0,0,2,0],2));let v=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new Ut(p,v),_=new Ca(-1,1,1,-1,0,1),M=null,R=null,y=!1,x,L=null,D=[],T=!1;this.setSize=function(B,F){l.setSize(B,F),c!==null&&c.setSize(B,F),u!==null&&u.setSize(B,F);for(let b=0;b<D.length;b++){let w=D[b];w.setSize&&w.setSize(B,F)}},this.setEffects=function(B){D=B,T=D.length>0&&D[0].isRenderPass===!0;let F=l.width,b=l.height;D.length>0&&c===null&&(c=new kn(F,b,{type:li,depthBuffer:!1,stencilBuffer:!1}),u=new kn(F,b,{type:li,depthBuffer:!1,stencilBuffer:!1}));let w=r===!0&&D.some(H=>H.needsDepthTexture===!0);w!==(l.depthTexture!==null)&&(w===!0&&d===null&&(d=new Ui(F,b),a===!0&&(d.format=Bi,d.type=Pr)),l.dispose(),l.depthTexture=w?d:null,l.resolveDepthBuffer=w,l.storeMultisampledDepthBuffer=w);for(let H=0;H<D.length;H++){let z=D[H];z.setSize&&z.setSize(F,b),w&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(d)}},this.begin=function(B,F){if(y||B.toneMapping===Mi&&D.length===0)return!1;if(L=F,F!==null){let b=F.width,w=F.height;(l.width!==b||l.height!==w)&&this.setSize(b,w)}return T===!1&&B.setRenderTarget(l),x=B.toneMapping,B.toneMapping=Mi,!0},this.hasRenderPass=function(){return T},this.end=function(B,F){B.toneMapping=x,y=!0;let b=l,w=c;for(let H=0;H<D.length;H++){let z=D[H];z.enabled!==!1&&(z.render(B,w,b,F),z.needsSwap!==!1&&(b=w,w=w===c?u:c))}if(M!==B.outputColorSpace||R!==B.toneMapping){M=B.outputColorSpace,R=B.toneMapping,v.defines={},Lt.getTransfer(M)===Gt&&(v.defines.SRGB_TRANSFER="");let H=mM[R];H&&(v.defines[H]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=b.texture,B.setRenderTarget(L),B.render(g,_),L=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),p.dispose(),v.dispose()}}var Mp=new In,bp=new Ui(1,1),wp=new ca(1),Ep=new ea,Tp=new ol,Ap=new la,tp=[],np=[],ip=new Float32Array(16),rp=new Float32Array(9),sp=new Float32Array(4);function bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=tp[r];if(a===void 0&&(a=new Float32Array(r),tp[r]=a),e!==0){n.toArray(a,0);for(let l=1,c=0;l!==e;++l)c+=t,i[l].toArray(a,c)}return a}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sc(i,e){let t=np[e];t===void 0&&(t=new Int32Array(e),np[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function SM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;sp.set(n),i.uniformMatrix2fv(this.addr,!1,sp),un(t,n)}}function MM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;rp.set(n),i.uniformMatrix3fv(this.addr,!1,rp),un(t,n)}}function bM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;ip.set(n),i.uniformMatrix4fv(this.addr,!1,ip),un(t,n)}}function wM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function TM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function CM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function Mc(i){return i.version===0&&(i.compareFunction=nu,i.needsUpdate=!0),i}function LM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=Mc(bp):a=Mp,t.setTexture2D(e||a,r)}function DM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Tp,r)}function FM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mc(wp):a=Ap,t.setTextureCube(e||a,r)}function NM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ep,r)}function UM(i){switch(i){case 5126:return _M;case 35664:return vM;case 35665:return yM;case 35666:return xM;case 35674:return SM;case 35675:return MM;case 35676:return bM;case 5124:case 35670:return wM;case 35667:case 35671:return EM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return CM;case 36294:return RM;case 36295:return PM;case 36296:return IM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return NM}}function OM(i,e){i.uniform1fv(this.addr,e)}function BM(i,e){let t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function kM(i,e){let t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function zM(i,e){let t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function GM(i,e){let t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function VM(i,e){let t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function HM(i,e){let t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function WM(i,e){i.uniform1iv(this.addr,e)}function XM(i,e){i.uniform2iv(this.addr,e)}function $M(i,e){i.uniform3iv(this.addr,e)}function qM(i,e){i.uniform4iv(this.addr,e)}function YM(i,e){i.uniform1uiv(this.addr,e)}function ZM(i,e){i.uniform2uiv(this.addr,e)}function JM(i,e){i.uniform3uiv(this.addr,e)}function KM(i,e){i.uniform4uiv(this.addr,e)}function jM(i,e,t){let n=this.cache,r=e.length,a=Sc(t,r);hn(n,a)||(i.uniform1iv(this.addr,a),un(n,a));let l;this.type===i.SAMPLER_2D_SHADOW?l=Mc(bp):l=Mp;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||l,a[c])}function QM(i,e,t){let n=this.cache,r=e.length,a=Sc(t,r);hn(n,a)||(i.uniform1iv(this.addr,a),un(n,a));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||Tp,a[l])}function eb(i,e,t){let n=this.cache,r=e.length,a=Sc(t,r);hn(n,a)||(i.uniform1iv(this.addr,a),un(n,a));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=Mc(wp):l=Ap;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||l,a[c])}function tb(i,e,t){let n=this.cache,r=e.length,a=Sc(t,r);hn(n,a)||(i.uniform1iv(this.addr,a),un(n,a));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||Ep,a[l])}function nb(i){switch(i){case 5126:return OM;case 35664:return BM;case 35665:return kM;case 35666:return zM;case 35674:return GM;case 35675:return VM;case 35676:return HM;case 5124:case 35670:return WM;case 35667:case 35671:return XM;case 35668:case 35672:return $M;case 35669:case 35673:return qM;case 5125:return YM;case 36294:return ZM;case 36295:return JM;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return QM;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return tb}}var fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=UM(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nb(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,l=r.length;a!==l;++a){let c=r[a];c.setValue(e,t[c.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function ap(i,e){i.seq.push(e),i.map[e.id]=e}function ib(i,e,t){let n=i.name,r=n.length;for(uu.lastIndex=0;;){let a=uu.exec(n),l=uu.lastIndex,c=a[1],u=a[2]==="]",d=a[3];if(u&&(c=c|0),d===void 0||d==="["&&l+2===r){ap(t,d===void 0?new fu(c,i,e):new pu(c,i,e));break}else{let v=t.map[c];v===void 0&&(v=new mu(c),ap(t,v)),t=v}}}var Ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let c=e.getActiveUniform(t,l),u=e.getUniformLocation(t,c.name);ib(c,u,this)}let r=[],a=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(l):a.push(l);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,l=t.length;a!==l;++a){let c=t[a],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let l=e[r];l.id in t&&n.push(l)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rb=37297,sb=0;function ab(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let l=r;l<a;l++){let c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}var lp=new vt;function ob(i){Lt._getMatrix(lp,Lt.workingColorSpace,i);let e=`mat3( ${lp.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+ab(i.getShaderSource(e),c)}else return a}function lb(i,e){let t=ob(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cb={[Gh]:"Linear",[Vh]:"Reinhard",[Hh]:"Cineon",[Pa]:"ACESFilmic",[Xh]:"AgX",[$h]:"Neutral",[Wh]:"Custom"};function hb(i,e){let t=cb[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new X;function ub(){Lt.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function fb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),l=a.name,c=1;a.type===i.FLOAT_MAT2&&(c=2),a.type===i.FLOAT_MAT3&&(c=3),a.type===i.FLOAT_MAT4&&(c=4),t[l]={type:a.type,location:i.getAttribLocation(e,l),locationSize:c}}return t}function za(i){return i!==""}function hp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function up(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(mb,gb)}function gb(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}var _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dp(i){return i.replace(_b,vb)}function vb(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function fp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yb={[Tr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function xb(i){return yb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sb={[vs]:"ENVMAP_MODE_REFRACTION"};function Mb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bb={[Il]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function wb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bb[i.combine]||"ENVMAP_BLENDING_NONE"}function Eb(i,e,t,n){let r=i.getContext(),a=t.defines,l=t.vertexShader,c=t.fragmentShader,u=xb(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Mb(t),v=wb(t),g=db(t),_=fb(a),M=r.createProgram(),R,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(za).join(`
`),R.length>0&&(R+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(za).join(`
`),y.length>0&&(y+=`
`)):(R=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),y=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,lb("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),l=gu(l),l=hp(l,t),l=up(l,t),c=gu(c),c=hp(c,t),c=up(c,t),l=dp(l),c=dp(c),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,R=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,y=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let L=x+R+l,D=x+y+c,T=op(r,r.VERTEX_SHADER,L),B=op(r,r.FRAGMENT_SHADER,D);r.attachShader(M,T),r.attachShader(M,B),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function F(z){if(i.debug.checkShaderErrors){let W=r.getProgramInfoLog(M)||"",O=r.getShaderInfoLog(T)||"",ie=r.getShaderInfoLog(B)||"",G=W.trim(),Q=O.trim(),ne=ie.trim(),K=!0,Me=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,T,B);else{let ae=cp(r,T,"vertex"),me=cp(r,B,"fragment");mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+ae+`
`+me)}else G!==""?dt("WebGLProgram: Program Info Log:",G):(Q===""||ne==="")&&(Me=!1);Me&&(z.diagnostics={runnable:K,programLog:G,vertexShader:{log:Q,prefix:R},fragmentShader:{log:ne,prefix:y}})}r.deleteShader(T),r.deleteShader(B),b=new Ss(r,M),w=pb(r,M)}let b;this.getUniforms=function(){return b===void 0&&F(this),b};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(M,rb)),H},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sb++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=T,this.fragmentShader=B,this}var Tb=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=Tb++,this.code=e,this.usedTimes=0}};function Ab(i){return i===sr||i===Ua||i===Oa}function Cb(i,e,t,n,r,a){let l=new ss,c=new _u,u=new Set,d=[],p=new Map,v=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return u.add(b),b===0?"uv":`uv${b}`}function M(b,w,H,z,W,O){let ie=z.fog,G=W.geometry,Q=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,ne=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,K=e.get(b.envMap||Q,ne),Me=g[b.type],ae=n.precision;b.precision!==null&&(ae=n.getMaxPrecision(b.precision),ae!==b.precision&&dt("WebGLProgram.getParameters:",b.precision,"not supported, using",ae,"instead."));let me=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=me!==void 0?me.length:0,Je=0;G.morphAttributes.position!==void 0&&(Je=1),G.morphAttributes.normal!==void 0&&(Je=2),G.morphAttributes.color!==void 0&&(Je=3);let lt,le,Le,$e;if(Me){let Ve=wi[Me];lt=Ve.vertexShader,le=Ve.fragmentShader}else{lt=b.vertexShader,le=b.fragmentShader;let Ve=c.getVertexShaderStage(b),Ft=c.getFragmentShaderStage(b);c.update(b,Ve,Ft),Le=Ve.id,$e=Ft.id}let qe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),rt=W.isInstancedMesh===!0,Et=W.isBatchedMesh===!0,Se=!!b.map,ke=!!b.matcap,ft=!!K,xe=ft&&K.isPMREMTexture===!0,Re=!!b.aoMap,Ne=!!b.lightMap,Ye=!!b.bumpMap&&b.wireframe===!1,ze=!!b.normalMap,gt=!!b.displacementMap,at=!!b.emissiveMap,yt=!!b.metalnessMap,re=!!b.roughnessMap,oe=b.anisotropy>0,N=b.clearcoat>0,Ue=b.diffuseRoughness>0,be=b.dispersion>0,Ze=b.retroreflectivity>0,ce=b.iridescence>0,et=b.sheen>0,He=b.transmission>0,tt=oe&&!!b.anisotropyMap,U=N&&!!b.clearcoatMap,C=N&&!!b.clearcoatNormalMap,j=N&&!!b.clearcoatRoughnessMap,Ee=Ue&&!!b.diffuseRoughnessMap,pe=ce&&!!b.iridescenceMap,Ie=ce&&!!b.iridescenceThicknessMap,Fe=et&&!!b.sheenColorMap,he=et&&!!b.sheenRoughnessMap,ue=!!b.specularMap,De=!!b.specularColorMap,V=!!b.specularIntensityMap,ge=He&&!!b.transmissionMap,de=He&&!!b.thicknessMap,Oe=!!b.gradientMap,Z=!!b.alphaMap,J=b.alphaTest>0,st=!!b.alphaHash,xt=!!b.extensions,Te=Mi;b.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(Te=i.toneMapping);let ot=xe?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,St={shaderID:Me,shaderType:b.type,shaderName:b.name,vertexShader:lt,fragmentShader:le,defines:b.defines,customVertexShaderID:Le,customFragmentShaderID:$e,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:ae,batching:Et,batchingColor:Et&&W._colorsTexture!==null,instancing:rt,instancingColor:rt&&W.instanceColor!==null,instancingMorph:rt&&W.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:ke,envMap:ft,envMapMode:ft&&K.mapping,envMapPMREM:xe,envMapMaxLod:xe?ot.length-1:null,envMapSize:xe?ot[0].width:null,aoMap:Re,lightMap:Ne,bumpMap:Ye,normalMap:ze,displacementMap:gt,emissiveMap:at,normalMapObjectSpace:ze&&b.normalMapType===Pf,normalMapTangentSpace:ze&&b.normalMapType===Ba,packedNormalMap:ze&&b.normalMapType===Ba&&Ab(b.normalMap.format),metalnessMap:yt,roughnessMap:re,anisotropy:oe,anisotropyMap:tt,clearcoat:N,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:Ue,diffuseRoughnessMap:Ee,dispersion:be,retroreflection:Ze,iridescence:ce,iridescenceMap:pe,iridescenceThicknessMap:Ie,sheen:et,sheenColorMap:Fe,sheenRoughnessMap:he,specularMap:ue,specularColorMap:De,specularIntensityMap:V,transmission:He,transmissionMap:ge,thicknessMap:de,gradientMap:Oe,opaque:b.transparent===!1&&b.blending===_s&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:J,alphaHash:st,combine:b.combine,mapUv:Se&&_(b.map.channel),aoMapUv:Re&&_(b.aoMap.channel),lightMapUv:Ne&&_(b.lightMap.channel),bumpMapUv:Ye&&_(b.bumpMap.channel),normalMapUv:ze&&_(b.normalMap.channel),displacementMapUv:gt&&_(b.displacementMap.channel),emissiveMapUv:at&&_(b.emissiveMap.channel),metalnessMapUv:yt&&_(b.metalnessMap.channel),roughnessMapUv:re&&_(b.roughnessMap.channel),anisotropyMapUv:tt&&_(b.anisotropyMap.channel),clearcoatMapUv:U&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:C&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&_(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&_(b.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:he&&_(b.sheenRoughnessMap.channel),specularMapUv:ue&&_(b.specularMap.channel),specularColorMapUv:De&&_(b.specularColorMap.channel),specularIntensityMapUv:V&&_(b.specularIntensityMap.channel),transmissionMapUv:ge&&_(b.transmissionMap.channel),thicknessMapUv:de&&_(b.thicknessMap.channel),alphaMapUv:Z&&_(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ze||oe),vertexNormals:!!G.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!G.attributes.uv&&(Se||Z),fog:!!ie,useFog:b.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||G.attributes.normal===void 0&&ze===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Ce,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Je,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&Lt.getTransfer(b.map.colorSpace)===Gt,decodeVideoTextureEmissive:at&&b.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(b.emissiveMap.colorSpace)===Gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wn,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xt&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&b.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return St.vertexUv1s=u.has(1),St.vertexUv2s=u.has(2),St.vertexUv3s=u.has(3),u.clear(),St}function R(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let H in b.defines)w.push(H),w.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(y(w,b),x(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){l.disableAll(),w.instancing&&l.enable(0),w.instancingColor&&l.enable(1),w.instancingMorph&&l.enable(2),w.matcap&&l.enable(3),w.envMap&&l.enable(4),w.normalMapObjectSpace&&l.enable(5),w.normalMapTangentSpace&&l.enable(6),w.clearcoat&&l.enable(7),w.iridescence&&l.enable(8),w.alphaTest&&l.enable(9),w.vertexColors&&l.enable(10),w.vertexAlphas&&l.enable(11),w.vertexUv1s&&l.enable(12),w.vertexUv2s&&l.enable(13),w.vertexUv3s&&l.enable(14),w.vertexTangents&&l.enable(15),w.anisotropy&&l.enable(16),w.alphaHash&&l.enable(17),w.batching&&l.enable(18),w.dispersion&&l.enable(19),w.retroreflection&&l.enable(24),w.diffuseRoughness&&l.enable(25),w.batchingColor&&l.enable(20),w.gradientMap&&l.enable(21),w.packedNormalMap&&l.enable(22),w.vertexNormals&&l.enable(23),b.push(l.mask),l.disableAll(),w.fog&&l.enable(0),w.useFog&&l.enable(1),w.flatShading&&l.enable(2),w.logarithmicDepthBuffer&&l.enable(3),w.reversedDepthBuffer&&l.enable(4),w.skinning&&l.enable(5),w.morphTargets&&l.enable(6),w.morphNormals&&l.enable(7),w.morphColors&&l.enable(8),w.premultipliedAlpha&&l.enable(9),w.shadowMapEnabled&&l.enable(10),w.doubleSided&&l.enable(11),w.flipSided&&l.enable(12),w.useDepthPacking&&l.enable(13),w.dithering&&l.enable(14),w.transmission&&l.enable(15),w.sheen&&l.enable(16),w.opaque&&l.enable(17),w.pointsUvs&&l.enable(18),w.decodeVideoTexture&&l.enable(19),w.decodeVideoTextureEmissive&&l.enable(20),w.alphaToCoverage&&l.enable(21),w.numLightProbeGrids>0&&l.enable(22),w.hasPositionAttribute&&l.enable(23),b.push(l.mask)}function L(b){let w=g[b.type],H;if(w){let z=wi[w];H=Yf.clone(z.uniforms)}else H=b.uniforms;return H}function D(b,w){let H=p.get(w);return H!==void 0?++H.usedTimes:(H=new Eb(i,w,b,r),d.push(H),p.set(w,H)),H}function T(b){if(--b.usedTimes===0){let w=d.indexOf(b);d[w]=d[d.length-1],d.pop(),p.delete(b.cacheKey),b.destroy()}}function B(b){c.remove(b)}function F(){c.dispose()}return{getParameters:M,getProgramCacheKey:R,getUniforms:L,acquireProgram:D,releaseProgram:T,releaseShaderCache:B,programs:d,dispose:F}}function Rb(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let c=i.get(l);return c===void 0&&(c={},i.set(l,c)),c}function n(l){i.delete(l)}function r(l,c,u){i.get(l)[c]=u}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function Pb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mp(){let i=[],e=0,t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function l(g){let _=0;return g.isInstancedMesh&&(_+=2),g.isSkinnedMesh&&(_+=1),_}function c(g,_,M,R,y,x){let L=i[e];return L===void 0?(L={id:g.id,object:g,geometry:_,material:M,materialVariant:l(g),groupOrder:R,renderOrder:g.renderOrder,z:y,group:x},i[e]=L):(L.id=g.id,L.object=g,L.geometry=_,L.material=M,L.materialVariant=l(g),L.groupOrder=R,L.renderOrder=g.renderOrder,L.z=y,L.group=x),e++,L}function u(g,_,M,R,y,x,L){L.reversedDepth===!0&&(y=-y);let D=c(g,_,M,R,y,x);M.transmission>0?n.push(D):M.transparent===!0?r.push(D):t.push(D)}function d(g,_,M,R,y,x){let L=c(g,_,M,R,y,x);M.transmission>0?n.unshift(L):M.transparent===!0?r.unshift(L):t.unshift(L)}function p(g,_){t.length>1&&t.sort(g||Pb),n.length>1&&n.sort(_||pp),r.length>1&&r.sort(_||pp)}function v(){for(let g=e,_=i.length;g<_;g++){let M=i[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:u,unshift:d,finish:v,sort:p}}function Ib(){let i=new WeakMap;function e(n,r){let a=i.get(n),l;return a===void 0?(l=new mp,i.set(n,[l])):r>=a.length?(l=new mp,a.push(l)):l=a[r],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new pt};break;case"SpotLight":t={position:new X,direction:new X,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function Db(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fb=0;function Nb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ub(i){let e=new Lb,t=Db(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new X);let r=new X,a=new Pt,l=new Pt;function c(d){let p=0,v=0,g=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let _=0,M=0,R=0,y=0,x=0,L=0,D=0,T=0,B=0,F=0,b=0,w=0,H=0,z=0;d.sort(Nb);for(let O=0,ie=d.length;O<ie;O++){let G=d[O],Q=G.color,ne=G.intensity,K=G.distance,Me=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===sr?Me=G.shadow.map.texture:Me=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)p+=Q.r*ne,v+=Q.g*ne,g+=Q.b*ne;else if(G.isLightProbe){for(let ae=0;ae<9;ae++)n.probe[ae].addScaledVector(G.sh.coefficients[ae],ne);z++}else if(G.isSunLight){let ae=e.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let me=G.shadow,ye=t.get(G);ye.shadowIntensity=me.intensity,ye.shadowBias=me.bias,ye.shadowNormalBias=me.normalBias,ye.shadowRadius=me.radius,ye.shadowMapSize.copy(me.mapSize).multiply(me.getFrameExtents()),n.sunShadow[M]=ye,n.sunShadowMap[M]=Me;let Je=me.getViewportCount();for(let lt=0;lt<Je;lt++)n.sunShadowMatrix[R+lt]=me.getMatrix(lt),n.sunShadowCascade[R+lt]=me._cascadeData[lt];R+=Je,M++}n.sun[_]=ae,_++}else if(G.isDirectionalLight){let ae=e.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let me=G.shadow,ye=t.get(G);ye.shadowIntensity=me.intensity,ye.shadowBias=me.bias,ye.shadowNormalBias=me.normalBias,ye.shadowRadius=me.radius,ye.shadowMapSize=me.mapSize,n.directionalShadow[y]=ye,n.directionalShadowMap[y]=Me,n.directionalShadowMatrix[y]=G.shadow.matrix,B++}n.directional[y]=ae,y++}else if(G.isSpotLight){let ae=e.get(G);ae.position.setFromMatrixPosition(G.matrixWorld),ae.color.copy(Q).multiplyScalar(ne),ae.distance=K,ae.coneCos=Math.cos(G.angle),ae.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ae.decay=G.decay,n.spot[L]=ae;let me=G.shadow;if(G.map&&(n.spotLightMap[w]=G.map,w++,me.updateMatrices(G),G.castShadow&&H++),n.spotLightMatrix[L]=me.matrix,G.castShadow){let ye=t.get(G);ye.shadowIntensity=me.intensity,ye.shadowBias=me.bias,ye.shadowNormalBias=me.normalBias,ye.shadowRadius=me.radius,ye.shadowMapSize=me.mapSize,n.spotShadow[L]=ye,n.spotShadowMap[L]=Me,b++}L++}else if(G.isRectAreaLight){let ae=e.get(G);ae.color.copy(Q).multiplyScalar(ne),ae.halfWidth.set(G.width*.5,0,0),ae.halfHeight.set(0,G.height*.5,0),n.rectArea[D]=ae,D++}else if(G.isPointLight){let ae=e.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),ae.distance=G.distance,ae.decay=G.decay,G.castShadow){let me=G.shadow,ye=t.get(G);ye.shadowIntensity=me.intensity,ye.shadowBias=me.bias,ye.shadowNormalBias=me.normalBias,ye.shadowRadius=me.radius,ye.shadowMapSize=me.mapSize,ye.shadowCameraNear=me.camera.near,ye.shadowCameraFar=me.camera.far,n.pointShadow[x]=ye,n.pointShadowMap[x]=Me,n.pointShadowMatrix[x]=G.shadow.matrix,F++}n.point[x]=ae,x++}else if(G.isHemisphereLight){let ae=e.get(G);ae.skyColor.copy(G.color).multiplyScalar(ne),ae.groundColor.copy(G.groundColor).multiplyScalar(ne),n.hemi[T]=ae,T++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=v,n.ambient[2]=g;let W=n.hash;(W.sunLength!==_||W.directionalLength!==y||W.pointLength!==x||W.spotLength!==L||W.rectAreaLength!==D||W.hemiLength!==T||W.numSunShadows!==M||W.numDirectionalShadows!==B||W.numPointShadows!==F||W.numSpotShadows!==b||W.numSpotMaps!==w||W.numLightProbes!==z)&&(n.sun.length=_,n.directional.length=y,n.spot.length=L,n.rectArea.length=D,n.point.length=x,n.hemi.length=T,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=F,n.pointShadowMap.length=F,n.pointShadowMatrix.length=F,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-H,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=z,W.sunLength=_,W.directionalLength=y,W.pointLength=x,W.spotLength=L,W.rectAreaLength=D,W.hemiLength=T,W.numSunShadows=M,W.numDirectionalShadows=B,W.numPointShadows=F,W.numSpotShadows=b,W.numSpotMaps=w,W.numLightProbes=z,n.version=Fb++)}function u(d,p){let v=0,g=0,_=0,M=0,R=0,y=0,x=p.matrixWorldInverse;for(let L=0,D=d.length;L<D;L++){let T=d[L];if(T.isSunLight){let B=n.sun[v];B.direction.setFromMatrixPosition(T.matrixWorld),B.direction.transformDirection(x),v++}else if(T.isDirectionalLight){let B=n.directional[g];B.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),B.direction.sub(r),B.direction.transformDirection(x),g++}else if(T.isSpotLight){let B=n.spot[M];B.position.setFromMatrixPosition(T.matrixWorld),B.position.applyMatrix4(x),B.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),B.direction.sub(r),B.direction.transformDirection(x),M++}else if(T.isRectAreaLight){let B=n.rectArea[R];B.position.setFromMatrixPosition(T.matrixWorld),B.position.applyMatrix4(x),l.identity(),a.copy(T.matrixWorld),a.premultiply(x),l.extractRotation(a),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),B.halfWidth.applyMatrix4(l),B.halfHeight.applyMatrix4(l),R++}else if(T.isPointLight){let B=n.point[_];B.position.setFromMatrixPosition(T.matrixWorld),B.position.applyMatrix4(x),_++}else if(T.isHemisphereLight){let B=n.hemi[y];B.direction.setFromMatrixPosition(T.matrixWorld),B.direction.transformDirection(x),y++}}}return{setup:c,setupView:u,state:n}}function gp(i){let e=new Ub(i),t=[],n=[],r=[];function a(v){p.camera=v,t.length=0,n.length=0,r.length=0}function l(v){v.isLightProbeGrid?r.push(v):t.push(v)}function c(v){n.push(v)}function u(){e.setup(t),r.sort((v,g)=>v.priority-g.priority||v.id-g.id)}function d(v){e.setupView(t,v)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:u,setupLightsView:d,pushLight:l,pushShadow:c}}function Ob(i){let e=new WeakMap;function t(r,a=0){let l=e.get(r),c;return l===void 0?(c=new gp(i),e.set(r,[c])):a>=l.length?(c=new gp(i),l.push(c)):c=l[a],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zb=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Gb=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],_p=new Pt,ka=new X,du=new X;function Vb(i,e,t){let n=new ji,r=new Be,a=new Be,l=new Zt,c=new vl,u=new yl,d={},p=t.maxTextureSize,v={[rr]:cn,[cn]:rr,[Wn]:Wn},g=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Bb,fragmentShader:kb}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let M=new qt;M.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Ut(M,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let x=this.type;this.render=function(F,b,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;this.type===of&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let H=i.getRenderTarget(),z=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ar),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let ie=x!==this.type;ie&&b.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(Q=>Q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,Q=F.length;G<Q;G++){let ne=F[G],K=ne.shadow;if(K===void 0){dt("WebGLShadowMap:",ne,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let Me=K.getFrameExtents();r.multiply(Me),a.copy(K.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/Me.x),r.x=a.x*Me.x,K.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/Me.y),r.y=a.y*Me.y,K.mapSize.y=a.y));let ae=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=ae,K.map===null||ie===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===gs){if(ne.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new kn(r.x,r.y,{format:sr,type:li,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),K.map.texture.name=ne.name+".shadowMap",K.map.depthTexture=new Ui(r.x,r.y,Qn),K.map.depthTexture.name=ne.name+".shadowMapDepth",K.map.depthTexture.format=Fi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=mn,K.map.depthTexture.magFilter=mn}else ne.isPointLight?(K.map=new Ga(r.x),K.map.depthTexture=new ca(r.x,oi)):(K.map=new kn(r.x,r.y),K.map.depthTexture=new Ui(r.x,r.y,oi)),K.map.depthTexture.name=ne.name+".shadowMap",K.map.depthTexture.format=Fi,this.type===Tr?(K.map.depthTexture.compareFunction=ae?tu:eu,K.map.depthTexture.minFilter=Pn,K.map.depthTexture.magFilter=Pn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=mn,K.map.depthTexture.magFilter=mn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let me=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ne.isPointLight!==!0&&K.updateMatrices(ne,w);let ye=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:w.layers;for(let Je=0;Je<me;Je++){let lt=K.getCamera(Je);if(ne.isPointLight){let le=K.camera,Le=K.matrix,$e=ne.distance||le.far;$e!==le.far&&(le.far=$e,le.updateProjectionMatrix()),ka.setFromMatrixPosition(ne.matrixWorld),le.position.copy(ka),du.copy(le.position),du.add(zb[Je]),le.up.copy(Gb[Je]),le.lookAt(du),le.updateMatrixWorld(),Le.makeTranslation(-ka.x,-ka.y,-ka.z),_p.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),K._frustum.setFromProjectionMatrix(_p,le.coordinateSystem,le.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Je),i.clear();else{Je===0&&(i.setRenderTarget(K.map),i.clear());let le=K.getViewport(Je);l.set(a.x*le.x,a.y*le.y,a.x*le.z,a.y*le.w),O.viewport(l)}n=K.getFrustum(Je),T(b,w,lt,ne,ye,this.type)}K.isPointLightShadow!==!0&&this.type===gs&&L(K,w),K.needsUpdate=!1}x=this.type,y.needsUpdate=!1,i.setRenderTarget(H,z,W)};function L(F,b){let w=e.update(R);g.defines.VSM_SAMPLES!==F.blurSamples&&(g.defines.VSM_SAMPLES=F.blurSamples,_.defines.VSM_SAMPLES=F.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),F.mapPass===null?F.mapPass=new kn(r.x,r.y,{format:sr,type:li}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),g.uniforms.shadow_pass.value=F.map.depthTexture,g.uniforms.resolution.value.set(F.map.width,F.map.height),g.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(b,null,w,g,R,null),_.uniforms.shadow_pass.value=F.mapPass.texture,_.uniforms.resolution.value.set(F.map.width,F.map.height),_.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(b,null,w,_,R,null)}function D(F,b,w,H){let z=null,W=w.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(W!==void 0)z=W;else if(z=w.isPointLight===!0?u:c,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let O=z.uuid,ie=b.uuid,G=d[O];G===void 0&&(G={},d[O]=G);let Q=G[ie];Q===void 0&&(Q=z.clone(),G[ie]=Q,b.addEventListener("dispose",B)),z=Q}if(z.visible=b.visible,z.wireframe=b.wireframe,H===gs?z.side=b.shadowSide!==null?b.shadowSide:b.side:z.side=b.shadowSide!==null?b.shadowSide:v[b.side],z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,w.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let O=i.properties.get(z);O.light=w}return z}function T(F,b,w,H,z,W){if(F.visible===!1)return;if(F.layers.test(z)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&W===gs)&&(!F.frustumCulled||F.intersectsFrustum(n))){F.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,F.matrixWorld);let G=e.update(F),Q=F.material;if(Array.isArray(Q)){let ne=G.groups;for(let K=0,Me=ne.length;K<Me;K++){let ae=ne[K],me=Q[ae.materialIndex];if(me&&me.visible){let ye=D(F,me,H,W);F.onBeforeShadow(i,F,b,w,G,ye,ae),i.renderBufferDirect(w,null,G,ye,F,ae),F.onAfterShadow(i,F,b,w,G,ye,ae)}}}else if(Q.visible){let ne=D(F,Q,H,W);F.onBeforeShadow(i,F,b,w,G,ne,null),i.renderBufferDirect(w,null,G,ne,F,null),F.onAfterShadow(i,F,b,w,G,ne,null)}}let ie=F.children;for(let G=0,Q=ie.length;G<Q;G++)T(ie[G],b,w,H,z,W)}function B(F){F.target.removeEventListener("dispose",B);for(let w in d){let H=d[w],z=F.target.uuid;z in H&&(H[z].dispose(),delete H[z])}}}function Hb(i,e){function t(){let V=!1,ge=new Zt,de=null,Oe=new Zt(0,0,0,0);return{setMask:function(Z){de!==Z&&!V&&(i.colorMask(Z,Z,Z,Z),de=Z)},setLocked:function(Z){V=Z},setClear:function(Z,J,st,xt,Te){Te===!0&&(Z*=xt,J*=xt,st*=xt),ge.set(Z,J,st,xt),Oe.equals(ge)===!1&&(i.clearColor(Z,J,st,xt),Oe.copy(ge))},reset:function(){V=!1,de=null,Oe.set(-1,0,0,0)}}}function n(){let V=!1,ge=!1,de=null,Oe=null,Z=null;return{setReversed:function(J){if(ge!==J){let st=e.get("EXT_clip_control");J?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ge=J;let xt=Z;Z=null,this.setClear(xt)}},getReversed:function(){return ge},setTest:function(J){J?Ce(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(J){de!==J&&!V&&(i.depthMask(J),de=J)},setFunc:function(J){if(ge&&(J=Gf[J]),Oe!==J){switch(J){case Zo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=J}},setLocked:function(J){V=J},setClear:function(J){Z!==J&&(Z=J,ge&&(J=1-J),i.clearDepth(J))},reset:function(){V=!1,de=null,Oe=null,Z=null,ge=!1}}}function r(){let V=!1,ge=null,de=null,Oe=null,Z=null,J=null,st=null,xt=null,Te=null;return{setTest:function(ot){V||(ot?Ce(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(ot){ge!==ot&&!V&&(i.stencilMask(ot),ge=ot)},setFunc:function(ot,St,Ve){(de!==ot||Oe!==St||Z!==Ve)&&(i.stencilFunc(ot,St,Ve),de=ot,Oe=St,Z=Ve)},setOp:function(ot,St,Ve){(J!==ot||st!==St||xt!==Ve)&&(i.stencilOp(ot,St,Ve),J=ot,st=St,xt=Ve)},setLocked:function(ot){V=ot},setClear:function(ot){Te!==ot&&(i.clearStencil(ot),Te=ot)},reset:function(){V=!1,ge=null,de=null,Oe=null,Z=null,J=null,st=null,xt=null,Te=null}}}let a=new t,l=new n,c=new r,u={},d=new WeakMap,p={},v={},g={},_=new WeakMap,M=[],R=null,y=!1,x=null,L=null,D=null,T=null,B=null,F=null,b=null,w=new pt(0,0,0),H=0,z=!1,W=null,O=null,ie=null,G=null,Q=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Me=0,ae=i.getParameter(i.VERSION);ae.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(ae)[1]),K=Me>=1):ae.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),K=Me>=2);let me=null,ye={},Je=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),le=new Zt().fromArray(Je),Le=new Zt().fromArray(lt);function $e(V,ge,de,Oe){let Z=new Uint8Array(4),J=i.createTexture();i.bindTexture(V,J),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<de;st++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(ge+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return J}let qe={};qe[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ce(i.DEPTH_TEST),l.setFunc(es),Ye(!1),ze(Nh),Ce(i.CULL_FACE),Re(Ar);function Ce(V){p[V]!==!0&&(i.enable(V),p[V]=!0)}function rt(V){p[V]!==!1&&(i.disable(V),p[V]=!1)}function Et(V,ge){return g[V]!==ge?(i.bindFramebuffer(V,ge),g[V]=ge,V===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=ge),V===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Se(V,ge){let de=M,Oe=!1;if(V){de=_.get(ge),de===void 0&&(de=[],_.set(ge,de));let Z=V.textures;if(de.length!==Z.length||de[0]!==i.COLOR_ATTACHMENT0){for(let J=0,st=Z.length;J<st;J++)de[J]=i.COLOR_ATTACHMENT0+J;de.length=Z.length,Oe=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(de)}function ke(V){return R!==V?(i.useProgram(V),R=V,!0):!1}let ft={[Cr]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};ft[uf]=i.MIN,ft[df]=i.MAX;let xe={[ff]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[kh]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[zh]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[wf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(V,ge,de,Oe,Z,J,st,xt,Te,ot){if(V===Ar){y===!0&&(rt(i.BLEND),y=!1);return}if(y===!1&&(Ce(i.BLEND),y=!0),V!==lf){if(V!==x||ot!==z){if((L!==Cr||B!==Cr)&&(i.blendEquation(i.FUNC_ADD),L=Cr,B=Cr),ot)switch(V){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",V);break}else switch(V){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oh:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",V);break}D=null,T=null,F=null,b=null,w.set(0,0,0),H=0,x=V,z=ot}return}Z=Z||ge,J=J||de,st=st||Oe,(ge!==L||Z!==B)&&(i.blendEquationSeparate(ft[ge],ft[Z]),L=ge,B=Z),(de!==D||Oe!==T||J!==F||st!==b)&&(i.blendFuncSeparate(xe[de],xe[Oe],xe[J],xe[st]),D=de,T=Oe,F=J,b=st),(xt.equals(w)===!1||Te!==H)&&(i.blendColor(xt.r,xt.g,xt.b,Te),w.copy(xt),H=Te),x=V,z=!1}function Ne(V,ge){V.side===Wn?rt(i.CULL_FACE):Ce(i.CULL_FACE);let de=V.side===cn;ge&&(de=!de),Ye(de),V.blending===_s&&V.transparent===!1?Re(Ar):Re(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),a.setMask(V.colorWrite);let Oe=V.stencilWrite;c.setTest(Oe),Oe&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),at(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(V){W!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),W=V)}function ze(V){V!==sf?(Ce(i.CULL_FACE),V!==O&&(V===Nh?i.cullFace(i.BACK):V===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),O=V}function gt(V){V!==ie&&(K&&i.lineWidth(V),ie=V)}function at(V,ge,de){V?(Ce(i.POLYGON_OFFSET_FILL),(G!==ge||Q!==de)&&(G=ge,Q=de,l.getReversed()&&(ge=-ge,de=-de),i.polygonOffset(ge,de))):rt(i.POLYGON_OFFSET_FILL)}function yt(V){V?Ce(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function re(V){V===void 0&&(V=i.TEXTURE0+ne-1),me!==V&&(i.activeTexture(V),me=V)}function oe(V,ge,de){de===void 0&&(me===null?de=i.TEXTURE0+ne-1:de=me);let Oe=ye[de];Oe===void 0&&(Oe={type:void 0,texture:void 0},ye[de]=Oe),(Oe.type!==V||Oe.texture!==ge)&&(me!==de&&(i.activeTexture(de),me=de),i.bindTexture(V,ge||qe[V]),Oe.type=V,Oe.texture=ge)}function N(){let V=ye[me];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ue(){try{i.compressedTexImage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function Ze(){try{i.texSubImage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function ce(){try{i.texSubImage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function tt(){try{i.texStorage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function U(){try{i.texStorage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function C(){try{i.texImage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function j(){try{i.texImage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function Ee(V){return v[V]!==void 0?v[V]:i.getParameter(V)}function pe(V,ge){v[V]!==ge&&(i.pixelStorei(V,ge),v[V]=ge)}function Ie(V){le.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),le.copy(V))}function Fe(V){Le.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Le.copy(V))}function he(V,ge){let de=d.get(ge);de===void 0&&(de=new WeakMap,d.set(ge,de));let Oe=de.get(V);Oe===void 0&&(Oe=i.getUniformBlockIndex(ge,V.name),i.uniformBlockBinding(ge,Oe,Oe),de.set(V,Oe))}function ue(V,ge,de){let Z=d.get(ge).get(V);u[Z]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Z,de),u[Z]=de)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},v={},me=null,ye={},g={},u={},_=new WeakMap,M=[],R=null,y=!1,x=null,L=null,D=null,T=null,B=null,F=null,b=null,w=new pt(0,0,0),H=0,z=!1,W=null,O=null,ie=null,G=null,Q=null,le.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ce,disable:rt,bindFramebuffer:Et,drawBuffers:Se,useProgram:ke,setBlending:Re,setMaterial:Ne,setFlipSided:Ye,setCullFace:ze,setLineWidth:gt,setPolygonOffset:at,setScissorTest:yt,activeTexture:re,bindTexture:oe,unbindTexture:N,compressedTexImage2D:Ue,compressedTexImage3D:be,texImage2D:C,texImage3D:j,pixelStorei:pe,getParameter:Ee,updateUBOMapping:he,uniformBlockBinding:ue,texStorage2D:tt,texStorage3D:U,texSubImage2D:Ze,texSubImage3D:ce,compressedTexSubImage2D:et,compressedTexSubImage3D:He,scissor:Ie,viewport:Fe,reset:De}}function Wb(i,e,t,n,r,a,l){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Be,p=new WeakMap,v=new Set,g,_=new WeakMap,M=new Set,R=new FinalizationRegistry(U=>M.delete(U)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,C){return y?new OffscreenCanvas(U,C):Qs("canvas")}function L(U,C,j){let Ee=1,pe=tt(U);if((pe.width>j||pe.height>j)&&(Ee=j/Math.max(pe.width,pe.height)),Ee<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ie=Math.floor(Ee*pe.width),Fe=Math.floor(Ee*pe.height);g===void 0&&(g=x(Ie,Fe));let he=C?x(Ie,Fe):g;return he.width=Ie,he.height=Fe,he.getContext("2d").drawImage(U,0,0,Ie,Fe),dt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ie+"x"+Fe+")."),he}else return"data"in U&&dt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),U;return U}function D(U){return U.generateMipmaps}function T(U){i.generateMipmap(U)}function B(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(U,C,j,Ee,pe,Ie=!1){if(U!==null){if(i[U]!==void 0)return i[U];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Fe;Ee&&(Fe=e.get("EXT_texture_norm16"),Fe||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=C;if(C===i.RED&&(j===i.FLOAT&&(he=i.R32F),j===i.HALF_FLOAT&&(he=i.R16F),j===i.UNSIGNED_BYTE&&(he=i.R8),j===i.UNSIGNED_SHORT&&Fe&&(he=Fe.R16_EXT),j===i.SHORT&&Fe&&(he=Fe.R16_SNORM_EXT)),C===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(he=i.R8UI),j===i.UNSIGNED_SHORT&&(he=i.R16UI),j===i.UNSIGNED_INT&&(he=i.R32UI),j===i.BYTE&&(he=i.R8I),j===i.SHORT&&(he=i.R16I),j===i.INT&&(he=i.R32I)),C===i.RG&&(j===i.FLOAT&&(he=i.RG32F),j===i.HALF_FLOAT&&(he=i.RG16F),j===i.UNSIGNED_BYTE&&(he=i.RG8),j===i.UNSIGNED_SHORT&&Fe&&(he=Fe.RG16_EXT),j===i.SHORT&&Fe&&(he=Fe.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(he=i.RG8UI),j===i.UNSIGNED_SHORT&&(he=i.RG16UI),j===i.UNSIGNED_INT&&(he=i.RG32UI),j===i.BYTE&&(he=i.RG8I),j===i.SHORT&&(he=i.RG16I),j===i.INT&&(he=i.RG32I)),C===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(he=i.RGB8UI),j===i.UNSIGNED_SHORT&&(he=i.RGB16UI),j===i.UNSIGNED_INT&&(he=i.RGB32UI),j===i.BYTE&&(he=i.RGB8I),j===i.SHORT&&(he=i.RGB16I),j===i.INT&&(he=i.RGB32I)),C===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),j===i.UNSIGNED_INT&&(he=i.RGBA32UI),j===i.BYTE&&(he=i.RGBA8I),j===i.SHORT&&(he=i.RGBA16I),j===i.INT&&(he=i.RGBA32I)),C===i.RGB&&(j===i.UNSIGNED_SHORT&&Fe&&(he=Fe.RGB16_EXT),j===i.SHORT&&Fe&&(he=Fe.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),C===i.RGBA){let ue=Ie?js:Lt.getTransfer(pe);j===i.FLOAT&&(he=i.RGBA32F),j===i.HALF_FLOAT&&(he=i.RGBA16F),j===i.UNSIGNED_BYTE&&(he=ue===Gt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Fe&&(he=Fe.RGBA16_EXT),j===i.SHORT&&Fe&&(he=Fe.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function b(U,C){let j;return U?C===null||C===oi||C===Pr?j=i.DEPTH24_STENCIL8:C===Qn?j=i.DEPTH32F_STENCIL8:C===ys&&(j=i.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===oi||C===Pr?j=i.DEPTH_COMPONENT24:C===Qn?j=i.DEPTH_COMPONENT32F:C===ys&&(j=i.DEPTH_COMPONENT16),j}function w(U,C){return D(U)===!0||U.isFramebufferTexture&&U.minFilter!==mn&&U.minFilter!==Pn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function H(U){let C=new WeakRef(U);n.get(U).__ref=C,M.add(C),R.register(U,C,C)}function z(U){let C=n.get(U).__ref;C!==void 0&&(M.delete(C),R.unregister(C))}function W(U){ie(U.target)}function O(U){G(U.target)}function ie(U){U.removeEventListener("dispose",W),z(U),ne(U),U.isVideoTexture&&p.delete(U),U.isHTMLTexture&&v.delete(U)}function G(U){U.removeEventListener("dispose",O),z(U),Me(U)}function Q(){for(let U of M){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?G(C):ie(C))}M.clear(),v.clear()}function ne(U){let C=n.get(U);if(C.__webglInit===void 0)return;let j=U.source,Ee=_.get(j);if(Ee){let pe=Ee[C.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&K(U),Object.keys(Ee).length===0&&_.delete(j)}n.remove(U)}function K(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let j=U.source,Ee=_.get(j);delete Ee[C.__cacheKey],l.memory.textures--}function Me(U){let C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=U.depthTexture;if(j&&j.renderTarget===U&&ie(j),U.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(C.__webglFramebuffer[pe]))for(let Ie=0;Ie<C.__webglFramebuffer[pe].length;Ie++)i.deleteFramebuffer(C.__webglFramebuffer[pe][Ie]);else i.deleteFramebuffer(C.__webglFramebuffer[pe]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[pe])}else{if(Array.isArray(C.__webglFramebuffer))for(let pe=0;pe<C.__webglFramebuffer.length;pe++)i.deleteFramebuffer(C.__webglFramebuffer[pe]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pe=0;pe<C.__webglColorRenderbuffer.length;pe++)C.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[pe]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Ee=U.textures;for(let pe=0,Ie=Ee.length;pe<Ie;pe++){let Fe=n.get(Ee[pe]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),l.memory.textures--),n.remove(Ee[pe])}n.remove(U)}let ae=0;function me(){ae=0}function ye(){return ae}function Je(U){ae=U}function lt(){let U=ae;return U>=r.maxTextures&&dt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),ae+=1,U}function le(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function Le(U,C){let j=n.get(U);if(U.isVideoTexture&&et(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&j.__version!==U.version){let Ee=U.image;if(Ee===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(j,U,C);return}}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+C)}function $e(U,C){let j=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){Ne(j,U,C);return}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+C)}function qe(U,C){let j=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){Ne(j,U,C);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+C)}function Ce(U,C){let j=n.get(U);if(U.version>0&&j.__version!==U.version){Ye(j,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+C)}let rt={[ts]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},Et={[mn]:i.NEAREST,[Cf]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Fl]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},Se={[Lf]:i.NEVER,[nu]:i.ALWAYS,[Df]:i.LESS,[eu]:i.LEQUAL,[Ff]:i.EQUAL,[tu]:i.GEQUAL,[Nf]:i.GREATER,[Uf]:i.NOTEQUAL};function ke(U,C){if(C.type===Qn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Pn||C.magFilter===Fl||C.magFilter===Ia||C.magFilter===Oi||C.minFilter===Pn||C.minFilter===Fl||C.minFilter===Ia||C.minFilter===Oi)&&dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,rt[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,rt[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,rt[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Et[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Et[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Se[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===mn||C.minFilter!==Ia&&C.minFilter!==Oi||C.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ft(U,C){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",W),H(C));let Ee=C.source,pe=_.get(Ee);pe===void 0&&(pe={},_.set(Ee,pe));let Ie=le(C);if(Ie!==U.__cacheKey){pe[Ie]===void 0&&(pe[Ie]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,j=!0),pe[Ie].usedTimes++;let Fe=pe[U.__cacheKey];Fe!==void 0&&(pe[U.__cacheKey].usedTimes--,Fe.usedTimes===0&&K(C)),U.__cacheKey=Ie,U.__webglTexture=pe[Ie].texture}return j}function xe(U,C,j){return Math.floor(Math.floor(U/j)/C)}function Re(U,C,j,Ee){let Ie=U.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,j,Ee,C.data);else{Ie.sort((V,ge)=>V.start-ge.start);let Fe=0;for(let V=1;V<Ie.length;V++){let ge=Ie[Fe],de=Ie[V],Oe=ge.start+ge.count,Z=xe(de.start,C.width,4),J=xe(ge.start,C.width,4);de.start<=Oe+1&&Z===J&&xe(de.start+de.count-1,C.width,4)===Z?ge.count=Math.max(ge.count,de.start+de.count-ge.start):(++Fe,Ie[Fe]=de)}Ie.length=Fe+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let V=0,ge=Ie.length;V<ge;V++){let de=Ie[V],Oe=Math.floor(de.start/4),Z=Math.ceil(de.count/4),J=Oe%C.width,st=Math.floor(Oe/C.width),xt=Z,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,st),t.texSubImage2D(i.TEXTURE_2D,0,J,st,xt,Te,j,Ee,C.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function Ne(U,C,j){let Ee=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Ee=i.TEXTURE_3D);let pe=ft(U,C),Ie=C.source;t.bindTexture(Ee,U.__webglTexture,i.TEXTURE0+j);let Fe=n.get(Ie);if(Ie.version!==Fe.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Te=Lt.getPrimaries(Lt.workingColorSpace),ot=C.colorSpace===ki?null:Lt.getPrimaries(C.colorSpace),St=C.colorSpace===ki||Te===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let ue=L(C.image,!1,r.maxTextureSize);ue=He(C,ue);let De=a.convert(C.format,C.colorSpace),V=a.convert(C.type),ge=F(C.internalFormat,De,V,C.normalized,C.colorSpace,C.isVideoTexture);ke(Ee,C);let de,Oe=C.mipmaps,Z=C.isVideoTexture!==!0,J=Fe.__version===void 0||pe===!0,st=Ie.dataReady,xt=w(C,ue);if(C.isDepthTexture)ge=b(C.format===Bi,C.type),J&&(Z?t.texStorage2D(i.TEXTURE_2D,1,ge,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,ge,ue.width,ue.height,0,De,V,null));else if(C.isDataTexture)if(Oe.length>0){Z&&J&&t.texStorage2D(i.TEXTURE_2D,xt,ge,Oe[0].width,Oe[0].height);for(let Te=0,ot=Oe.length;Te<ot;Te++)de=Oe[Te],Z?st&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,de.width,de.height,De,V,de.data):t.texImage2D(i.TEXTURE_2D,Te,ge,de.width,de.height,0,De,V,de.data);C.generateMipmaps=!1}else Z?(J&&t.texStorage2D(i.TEXTURE_2D,xt,ge,ue.width,ue.height),st&&Re(C,ue,De,V)):t.texImage2D(i.TEXTURE_2D,0,ge,ue.width,ue.height,0,De,V,ue.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Z&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ge,Oe[0].width,Oe[0].height,ue.depth);for(let Te=0,ot=Oe.length;Te<ot;Te++)if(de=Oe[Te],C.format!==ci)if(De!==null)if(Z){if(st)if(C.layerUpdates.size>0){let St=hu(de.width,de.height,C.format,C.type);for(let Ve of C.layerUpdates){let Ft=de.data.subarray(Ve*St/de.data.BYTES_PER_ELEMENT,(Ve+1)*St/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,Ve,de.width,de.height,1,De,Ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,de.width,de.height,ue.depth,De,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,ge,de.width,de.height,ue.depth,0,de.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?st&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,de.width,de.height,ue.depth,De,V,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,ge,de.width,de.height,ue.depth,0,De,V,de.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Z&&J&&t.texStorage2D(i.TEXTURE_2D,xt,ge,Oe[0].width,Oe[0].height);for(let Te=0,ot=Oe.length;Te<ot;Te++)de=Oe[Te],C.format!==ci?De!==null?Z?st&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,de.width,de.height,De,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,ge,de.width,de.height,0,de.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?st&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,de.width,de.height,De,V,de.data):t.texImage2D(i.TEXTURE_2D,Te,ge,de.width,de.height,0,De,V,de.data)}else if(C.isDataArrayTexture)if(Z){if(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ge,ue.width,ue.height,ue.depth),st)if(C.layerUpdates.size>0){let Te=hu(ue.width,ue.height,C.format,C.type);for(let ot of C.layerUpdates){let St=ue.data.subarray(ot*Te/ue.data.BYTES_PER_ELEMENT,(ot+1)*Te/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ue.width,ue.height,1,De,V,St)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,De,V,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,ue.width,ue.height,ue.depth,0,De,V,ue.data);else if(C.isData3DTexture)Z?(J&&t.texStorage3D(i.TEXTURE_3D,xt,ge,ue.width,ue.height,ue.depth),st&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,De,V,ue.data)):t.texImage3D(i.TEXTURE_3D,0,ge,ue.width,ue.height,ue.depth,0,De,V,ue.data);else if(C.isFramebufferTexture){if(J)if(Z)t.texStorage2D(i.TEXTURE_2D,xt,ge,ue.width,ue.height);else{let Te=ue.width,ot=ue.height;for(let St=0;St<xt;St++)t.texImage2D(i.TEXTURE_2D,St,ge,Te,ot,0,De,V,null),Te>>=1,ot>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),ue.parentNode!==Te){Te.appendChild(ue),v.add(C),Te.onpaint=ot=>{let St=ot.changedElements;for(let Ve of v)St.includes(Ve.image)&&(Ve.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ue);else{let St=i.RGBA,Ve=i.RGBA,Ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,St,Ve,Ft,ue)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Z&&J){let Te=tt(Oe[0]);t.texStorage2D(i.TEXTURE_2D,xt,ge,Te.width,Te.height)}for(let Te=0,ot=Oe.length;Te<ot;Te++)de=Oe[Te],Z?st&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,De,V,de):t.texImage2D(i.TEXTURE_2D,Te,ge,De,V,de);C.generateMipmaps=!1}else if(Z){if(J){let Te=tt(ue);t.texStorage2D(i.TEXTURE_2D,xt,ge,Te.width,Te.height)}st&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,V,ue)}else t.texImage2D(i.TEXTURE_2D,0,ge,De,V,ue);D(C)&&C.mipmapsAutoUpdate===!0&&T(Ee),Fe.__version=Ie.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Ye(U,C,j){if(C.image.length!==6)return;let Ee=ft(U,C),pe=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+j);let Ie=n.get(pe);if(pe.version!==Ie.__version||Ee===!0){t.activeTexture(i.TEXTURE0+j);let Fe=Lt.getPrimaries(Lt.workingColorSpace),he=C.colorSpace===ki?null:Lt.getPrimaries(C.colorSpace),ue=C.colorSpace===ki||Fe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let De=C.isCompressedTexture||C.image[0].isCompressedTexture,V=C.image[0]&&C.image[0].isDataTexture,ge=[];for(let Ve=0;Ve<6;Ve++)!De&&!V?ge[Ve]=L(C.image[Ve],!0,r.maxCubemapSize):ge[Ve]=V?C.image[Ve].image:C.image[Ve],ge[Ve]=He(C,ge[Ve]);let de=ge[0],Oe=a.convert(C.format,C.colorSpace),Z=a.convert(C.type),J=F(C.internalFormat,Oe,Z,C.normalized,C.colorSpace),st=C.isVideoTexture!==!0,xt=Ie.__version===void 0||Ee===!0,Te=pe.dataReady,ot=w(C,de);ke(i.TEXTURE_CUBE_MAP,C);let St;if(C.isDepthTexture){if(J=b(C.format===Bi,C.type),xt)if(st)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,J,de.width,de.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,J,de.width,de.height,0,Oe,Z,null)}else if(De){st&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,J,de.width,de.height);for(let Ve=0;Ve<6;Ve++){St=ge[Ve].mipmaps;for(let Ft=0;Ft<St.length;Ft++){let nn=St[Ft];C.format!==ci?Oe!==null?st?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft,0,0,nn.width,nn.height,Oe,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft,J,nn.width,nn.height,0,nn.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft,0,0,nn.width,nn.height,Oe,Z,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft,J,nn.width,nn.height,0,Oe,Z,nn.data)}}}else{if(St=C.mipmaps,st&&xt){St.length>0&&ot++;let Ve=tt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,J,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(V){st?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ge[Ve].width,ge[Ve].height,Oe,Z,ge[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,J,ge[Ve].width,ge[Ve].height,0,Oe,Z,ge[Ve].data);for(let Ft=0;Ft<St.length;Ft++){let di=St[Ft].image[Ve].image;st?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft+1,0,0,di.width,di.height,Oe,Z,di.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft+1,J,di.width,di.height,0,Oe,Z,di.data)}}else{st?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Oe,Z,ge[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,J,Oe,Z,ge[Ve]);for(let Ft=0;Ft<St.length;Ft++){let nn=St[Ft];st?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft+1,0,0,Oe,Z,nn.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft+1,J,Oe,Z,nn.image[Ve])}}}D(C)&&C.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Ie.__version=pe.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ze(U,C,j,Ee,pe,Ie){let Fe=a.convert(j.format,j.colorSpace),he=a.convert(j.type),ue=F(j.internalFormat,Fe,he,j.normalized,j.colorSpace),De=n.get(C),V=n.get(j);if(V.__renderTarget=C,!De.__hasExternalTextures){let ge=Math.max(1,C.width>>Ie),de=Math.max(1,C.height>>Ie);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ie,ue,ge,de,C.depth,0,Fe,he,null):t.texImage2D(pe,Ie,ue,ge,de,0,Fe,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),ce(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,pe,V.__webglTexture,0,Ze(C)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,pe,V.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(U,C,j){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let Ee=C.depthTexture,pe=Ee&&Ee.isDepthTexture?Ee.type:null,Ie=b(C.stencilBuffer,pe),Fe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(C),Ie,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(C),Ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,U)}else{let Ee=C.textures;for(let pe=0;pe<Ee.length;pe++){let Ie=Ee[pe],Fe=a.convert(Ie.format,Ie.colorSpace),he=a.convert(Ie.type),ue=F(Ie.internalFormat,Fe,he,Ie.normalized,Ie.colorSpace);ce(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(C),ue,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(C),ue,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ue,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(U,C,j){let Ee=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(C.depthTexture);pe.__renderTarget=C;let Ie=Ee?C.depthTexture.image[0]:C.depthTexture.image;(!pe.__webglTexture||Ie.width!==C.width||Ie.height!==C.height)&&(Ie.width=C.width,Ie.height=C.height,C.depthTexture.needsUpdate=!0),Ee?Ce(C.depthTexture,0):Le(C.depthTexture,0);let Fe=pe.__webglTexture,he=Ze(C),ue=Ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,De=C.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Fi)ce(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,ue,Fe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,De,ue,Fe,0);else if(C.depthTexture.format===Bi)ce(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,ue,Fe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,De,ue,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(U){let C=n.get(U),j=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let Ee=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Ee){let pe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Ee.removeEventListener("dispose",pe)};Ee.addEventListener("dispose",pe),C.__depthDisposeCallback=pe}C.__boundDepthTexture=Ee}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let Ee=0;Ee<6;Ee++)at(C.__webglFramebuffer[Ee],U,Ee);else U.texture.mipmaps.length>0?at(C.__webglFramebuffer[0],U,0):at(C.__webglFramebuffer,U,0);else if(j){C.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Ee]),C.__webglDepthbuffer[Ee]===void 0)C.__webglDepthbuffer[Ee]=i.createRenderbuffer(),gt(C.__webglDepthbuffer[Ee],U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer[Ee];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ie)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),gt(C.__webglDepthbuffer,U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(U,C,j){let Ee=n.get(U);C!==void 0&&ze(Ee.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&yt(U)}function oe(U){let C=U.texture,j=n.get(U),Ee=n.get(C);U.addEventListener("dispose",O),H(U);let pe=U.textures,Ie=U.isWebGLCubeRenderTarget===!0,Fe=pe.length>1;if(Fe||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=C.version,l.memory.textures++),Ie){j.__webglFramebuffer=[];for(let he=0;he<6;he++)if(C.mipmaps.length>0){j.__webglFramebuffer[he]=[];for(let ue=0;ue<C.mipmaps.length;ue++)j.__webglFramebuffer[he][ue]=i.createFramebuffer()}else j.__webglFramebuffer[he]=i.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let he=0;he<C.mipmaps.length;he++)j.__webglFramebuffer[he]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let he=0,ue=pe.length;he<ue;he++){let De=n.get(pe[he]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),l.memory.textures++)}if(U.samples>0&&ce(U)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let he=0;he<pe.length;he++){let ue=pe[he];j.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[he]);let De=a.convert(ue.format,ue.colorSpace),V=a.convert(ue.type),ge=F(ue.internalFormat,De,V,ue.normalized,ue.colorSpace,U.isXRRenderTarget===!0),de=Ze(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ge,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,j.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(j.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),ke(i.TEXTURE_CUBE_MAP,C);for(let he=0;he<6;he++)if(C.mipmaps.length>0)for(let ue=0;ue<C.mipmaps.length;ue++)ze(j.__webglFramebuffer[he][ue],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ue);else ze(j.__webglFramebuffer[he],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);D(C)?T(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let he=0,ue=pe.length;he<ue;he++){let De=pe[he],V=n.get(De),ge=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ge=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,V.__webglTexture),ke(ge,De),ze(j.__webglFramebuffer,U,De,i.COLOR_ATTACHMENT0+he,ge,0),D(De)&&T(ge)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(he=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Ee.__webglTexture),ke(he,C),C.mipmaps.length>0)for(let ue=0;ue<C.mipmaps.length;ue++)ze(j.__webglFramebuffer[ue],U,C,i.COLOR_ATTACHMENT0,he,ue);else ze(j.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,he,0);D(C)?T(he):C.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&yt(U)}function N(U){let C=U.textures;for(let j=0,Ee=C.length;j<Ee;j++){let pe=C[j];if(D(pe)&&pe.mipmapsAutoUpdate===!0){let Ie=B(U),Fe=n.get(pe).__webglTexture;t.bindTexture(Ie,Fe),T(Ie),t.unbindTexture()}}}let Ue=[];function be(U){if(U.samples>0){if(ce(U)===!1){let C=U.textures,j=U.width,Ee=U.height,pe=i.COLOR_BUFFER_BIT,Ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(U),he=C.length>1;if(he)for(let De=0;De<C.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let De=0;De<C.length;De++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let V=n.get(C[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,j,Ee,0,0,j,Ee,pe,i.NEAREST),u===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+De),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ue.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<C.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let V=n.get(C[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&u){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ze(U){return Math.min(r.maxSamples,U.samples)}function ce(U){let C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function et(U){let C=l.render.frame;p.get(U)!==C&&(p.set(U,C),U.update())}function He(U,C){let j=U.colorSpace,Ee=U.format,pe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||j!==Ks&&j!==ki&&(Lt.getTransfer(j)===Gt?(Ee!==ci||pe!==Nn)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",j)),C}function tt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(d.width=U.naturalWidth||U.width,d.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(d.width=U.displayWidth,d.height=U.displayHeight):(d.width=U.width,d.height=U.height),d}this.allocateTextureUnit=lt,this.resetTextureUnits=me,this.getTextureUnits=ye,this.setTextureUnits=Je,this.setTexture2D=Le,this.setTexture2DArray=$e,this.setTexture3D=qe,this.setTextureCube=Ce,this.rebindTextures=re,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=ce,this.dispose=Q}function Xb(i,e){function t(n,r=ki){let a,l=Lt.getTransfer(r);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return i.BYTE;if(n===Zh)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===ci)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===La||n===Da||n===Fa||n===Na)if(l===Gt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===La)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===La)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Vl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===ql||n===Yl||n===Zl||n===Jl||n===Ua||n===Kl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===$l||n===ql)return l===Gt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Yl)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zl)return a.COMPRESSED_R11_EAC;if(n===Jl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return a.COMPRESSED_RG11_EAC;if(n===Kl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===rc||n===sc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===jl)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return l===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===fc||n===pc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===dc)return l===Gt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===Oa||n===_c)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===mc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jn({vertexShader:$b,fragmentShader:qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends yi{constructor(e,t){super();let n=this,r=null,a=1,l=null,c="local-floor",u=1,d=null,p=null,v=null,g=null,_=null,M=null,R=typeof XRWebGLBinding<"u",y=new yu,x={},L=t.getContextAttributes(),D=null,T=null,B=[],F=[],b=new Be,w=null,H=null,z=new Tn;z.viewport=new Zt;let W=new Tn;W.viewport=new Zt;let O=[z,W],ie=new Pl,G=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Le=B[le];return Le===void 0&&(Le=new as,B[le]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(le){let Le=B[le];return Le===void 0&&(Le=new as,B[le]=Le),Le.getGripSpace()},this.getHand=function(le){let Le=B[le];return Le===void 0&&(Le=new as,B[le]=Le),Le.getHandSpace()};function ne(le){let Le=F.indexOf(le.inputSource);if(Le===-1)return;let $e=B[Le];$e!==void 0&&($e.update(le.inputSource,le.frame,d||l),$e.dispatchEvent({type:le.type,data:le.inputSource}))}function K(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",Me);for(let le=0;le<B.length;le++){let Le=F[le];Le!==null&&(F[le]=null,B[le].disconnect(Le))}G=null,Q=null,y.reset();for(let le in x)delete x[le];if(e.setRenderTarget(D),_=null,g=null,v=null,r=null,T=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),H!==null){let le=H.camera;le.fov=H.fov,le.zoom=H.zoom,le.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){a=le,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){c=le,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(le){d=le},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return v===null&&R&&(v=new XRWebGLBinding(r,t)),v},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(le){if(r=le,r!==null){if(D=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",K),r.addEventListener("inputsourceschange",Me),L.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let $e=null,qe=null,Ce=null;L.depth&&(Ce=L.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$e=L.stencil?Bi:Fi,qe=L.stencil?Pr:oi);let rt={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:a};v=this.getBinding(),g=v.createProjectionLayer(rt),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new kn(g.textureWidth,g.textureHeight,{format:ci,type:Nn,depthTexture:new Ui(g.textureWidth,g.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,$e),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let $e={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(r,t,$e),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new kn(_.framebufferWidth,_.framebufferHeight,{format:ci,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(c),lt.setContext(r),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Me(le){for(let Le=0;Le<le.removed.length;Le++){let $e=le.removed[Le],qe=F.indexOf($e);qe>=0&&(F[qe]=null,B[qe].disconnect($e))}for(let Le=0;Le<le.added.length;Le++){let $e=le.added[Le],qe=F.indexOf($e);if(qe===-1){for(let rt=0;rt<B.length;rt++)if(rt>=F.length){F.push($e),qe=rt;break}else if(F[rt]===null){F[rt]=$e,qe=rt;break}if(qe===-1)break}let Ce=B[qe];Ce&&Ce.connect($e)}}function ae(le,Le){Le===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Le.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(r===null)return;let Le=le.near,$e=le.far;y.texture!==null&&(y.depthNear>0&&(Le=y.depthNear),y.depthFar>0&&($e=y.depthFar)),ie.near=W.near=z.near=Le,ie.far=W.far=z.far=$e,(G!==ie.near||Q!==ie.far)&&(r.updateRenderState({depthNear:ie.near,depthFar:ie.far}),G=ie.near,Q=ie.far),ie.layers.mask=le.layers.mask|6,z.layers.mask=ie.layers.mask&-5,W.layers.mask=ie.layers.mask&-3;let qe=le.parent,Ce=ie.cameras;ae(ie,qe);for(let rt=0;rt<Ce.length;rt++)ae(Ce[rt],qe);ie.projectionMatrix.copy(z.projectionMatrix),ie.projectionMatrixInverse.copy(z.projectionMatrixInverse),H===null&&le.isPerspectiveCamera&&(H={camera:le,fov:le.fov,zoom:le.zoom}),me(le,ie,qe)};function me(le,Le,$e){$e===null?le.matrix.copy(Le.matrixWorld):(le.matrix.copy($e.matrixWorld),le.matrix.invert(),le.matrix.multiply(Le.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Le.projectionMatrix),le.projectionMatrixInverse.copy(Le.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=rl*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(g===null&&_===null))return u},this.setFoveation=function(le){u=le,g!==null&&(g.fixedFoveation=le),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=le)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ie)},this.getCameraTexture=function(le){return x[le]};let ye=null;function Je(le,Le){if(p=Le.getViewerPose(d||l),M=Le,p!==null){let $e=p.views;_!==null&&(e.setRenderTargetFramebuffer(T,_.framebuffer),e.setRenderTarget(T));let qe=!1;$e.length!==ie.cameras.length&&(ie.cameras.length=0,qe=!0);for(let Se=0;Se<$e.length;Se++){let ke=$e[Se],ft=null;if(_!==null)ft=_.getViewport(ke);else{let Re=v.getViewSubImage(g,ke);ft=Re.viewport,Se===0&&(e.setRenderTargetTextures(T,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(T))}let xe=O[Se];xe===void 0&&(xe=new Tn,xe.layers.enable(Se),xe.viewport=new Zt,O[Se]=xe),xe.matrix.fromArray(ke.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ke.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(ft.x,ft.y,ft.width,ft.height),Se===0&&(ie.matrix.copy(xe.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),qe===!0&&ie.cameras.push(xe)}let Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&R){v=n.getBinding();let Se=v.getDepthInformation($e[0]);Se&&Se.isValid&&Se.texture&&y.init(Se,r.renderState)}if(Ce&&Ce.includes("camera-access")&&R){e.state.unbindTexture(),v=n.getBinding();for(let Se=0;Se<$e.length;Se++){let ke=$e[Se].camera;if(ke){let ft=x[ke];ft||(ft=new ha,x[ke]=ft);let xe=v.getCameraImage(ke);ft.sourceTexture=xe}}}}for(let $e=0;$e<B.length;$e++){let qe=F[$e],Ce=B[$e];qe!==null&&Ce!==void 0&&Ce.update(qe,Le,d||l)}ye&&ye(le,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),M=null}let lt=new vp;lt.setAnimationLoop(Je),this.setAnimationLoop=function(le){ye=le},this.dispose=function(){}}},Yb=new Pt,Cp=new vt;Cp.set(-1,0,0,0,1,0,0,0,1);function Zb(i,e){function t(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function n(y,x){x.color.getRGB(y.fogColor.value,ou(i)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function r(y,x,L,D,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?a(y,x):x.isMeshLambertMaterial?(a(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(a(y,x),v(y,x)):x.isMeshPhongMaterial?(a(y,x),p(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(a(y,x),g(y,x),x.isMeshPhysicalMaterial&&_(y,x,T)):x.isMeshMatcapMaterial?(a(y,x),M(y,x)):x.isMeshDepthMaterial?a(y,x):x.isMeshDistanceMaterial?(a(y,x),R(y,x)):x.isMeshNormalMaterial?a(y,x):x.isLineBasicMaterial?(l(y,x),x.isLineDashedMaterial&&c(y,x)):x.isPointsMaterial?u(y,x,L,D):x.isSpriteMaterial?d(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,t(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===cn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,t(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===cn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,t(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,t(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);let L=e.get(x),D=L.envMap,T=L.envMapRotation;D&&(y.envMap.value=D,y.envMapRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(T)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Cp),y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,y.aoMapTransform))}function l(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform))}function c(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function u(y,x,L,D){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*L,y.scale.value=D*.5,x.map&&(y.map.value=x.map,t(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function d(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function p(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function v(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function g(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function _(y,x,L){y.ior.value=x.ior,x.diffuseRoughness>0&&(y.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===cn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.retroreflectivity>0&&(y.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,x){x.matcap&&(y.matcap.value=x.matcap)}function R(y,x){let L=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Jb(i,e,t,n){let r={},a={};function l(L,D){let T=D.program;n.uniformBlockBinding(L,T,r[L.id])}function c(L,D){let T=r[L.id];T===void 0&&(M(L),T=u(L),r[L.id]=T,L.addEventListener("dispose",y));let B=D.program;n.updateUBOMapping(L,B);let F=e.render.frame;a[L.id]!==F&&(d(L),a[L.id]=F)}function u(L){let D=i.createBuffer(),T=L.__size,B=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,T,B),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function d(L){let D=r[L.id],T=L.uniforms,B=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let F=0,b=T.length;F<b;F++){let w=T[F];if(Array.isArray(w))for(let H=0,z=w.length;H<z;H++)p(w[H],F,H,B);else p(w,F,0,B)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(L,D,T,B){if(g(L,D,T,B)===!0){let F=L.__offset,b=L.value;if(Array.isArray(b)){let w=0;for(let H=0;H<b.length;H++){let z=b[H],W=R(z,!0);v(z,L.__data,w),w+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else v(b,L.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}function v(L,D,T){typeof L=="number"||typeof L=="boolean"?D[T]=L:L.isMatrix3?(D[T]=L.elements[0],D[T+1]=L.elements[1],D[T+2]=L.elements[2],D[T+3]=0,D[T+4]=L.elements[3],D[T+5]=L.elements[4],D[T+6]=L.elements[5],D[T+7]=0,D[T+8]=L.elements[6],D[T+9]=L.elements[7],D[T+10]=L.elements[8],D[T+11]=0):ArrayBuffer.isView(L)?D.set(L.subarray(0,D.length-T),T):L.toArray(D,T)}function g(L,D,T,B){let F=L.value,b=D+"_"+T;if(Array.isArray(F)){B[b]===void 0&&(B[b]=[]);let w=B[b],H=!1;for(let z=0;z<F.length;z++)_(F[z],w,z)===!0&&(H=!0);return H}return _(F,B,b)}function _(L,D,T){if(D[T]===void 0)return typeof L=="number"||typeof L=="boolean"?D[T]=L:ArrayBuffer.isView(L)?D[T]=L.slice():D[T]=L.clone(),!0;{let B=D[T];if(typeof L=="number"||typeof L=="boolean"){if(B!==L)return D[T]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(B.equals(L)===!1)return B.copy(L),!0}}return!1}function M(L){let D=L.uniforms,T=0,B=16;for(let b=0,w=D.length;b<w;b++){let H=Array.isArray(D[b])?D[b]:[D[b]];for(let z=0,W=H.length;z<W;z++){let O=H[z],ie=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(D[b])||Array.isArray(O.value),Q=T;for(let K=0,Me=ie.length;K<Me;K++){let ae=ie[K],me=R(ae,G),ye=T%B,Je=ye%me.boundary,lt=ye+Je;T+=Je,lt!==0&&B-lt<me.storage&&(T+=B-lt),K===0&&(Q=T),T+=me.storage}let ne=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new ne((T-Q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Q}}let F=T%B;return F>0&&(T+=B-F),L.__size=T,L.__cache={},this}function R(L,D){let T={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(T.boundary=4,T.storage=4):L.isVector2?(T.boundary=8,T.storage=8):L.isVector3||L.isColor?(T.boundary=16,T.storage=12):L.isVector4?(T.boundary=16,T.storage=16):L.isMatrix3?(T.boundary=16,T.storage=48):L.isMatrix4?(T.boundary=16,T.storage=64):L.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(L)?(T.boundary=16,T.storage=L.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",L),D===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function y(L){let D=L.target;D.removeEventListener("dispose",y),i.deleteBuffer(r[D.id]),delete r[D.id],delete a[D.id]}function x(){for(let L in r)i.deleteBuffer(r[L]);r={},a={}}return{bind:l,update:c,dispose:x}}var Kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function jb(){return bi===null&&(bi=new ra(Kb,16,16,sr,li),bi.name="DFG_LUT",bi.minFilter=Pn,bi.magFilter=Pn,bi.wrapS=vi,bi.wrapT=vi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var xc=class{constructor(e={}){let{canvas:t=Bf(),context:n=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:g=!1,outputBufferType:_=Nn}=e;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=l;let R=_,y=new Set([Gl,zl,kl]),x=new Set([Nn,oi,ys,Pr,Ul,Ol]),L=new Uint32Array(4),D=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},B=null,F=null,b=[],w=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,W=!1,O=null,ie=null,G=null,Q=null;this._outputColorSpace=xn;let ne=0,K=0,Me=null,ae=-1,me=null,ye=new Zt,Je=new Zt,lt=null,le=new pt(0),Le=0,$e=t.width,qe=t.height,Ce=1,rt=null,Et=null,Se=new Zt(0,0,$e,qe),ke=new Zt(0,0,$e,qe),ft=!1,xe=new ji,Re=new ll,Ne=!1,Ye=!1,ze=new Pt,gt=new X,at=new Zt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function oe(){return Me===null?Ce:1}let N=n;function Ue(I,$){return t.getContext(I,$)}let be,Ze,ce,et,He,tt,U,C,j,Ee,pe,Ie,Fe,he,ue,De,V,ge,de,Oe,Z,J,st;try{let I={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),N===null){let $="webgl2";if(N=Ue($,I),N===null)throw Ue($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(I){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),mt("WebGLRenderer: "+I.message),I}function xt(){be=new cM(N),be.init(),Z=new Xb(N,be),Ze=new jS(N,be,e,Z),ce=new Hb(N,be),Ze.reversedDepthBuffer&&g&&ce.buffers.depth.setReversed(!0),ie=N.createFramebuffer(),G=N.createFramebuffer(),Q=N.createFramebuffer(),et=new dM(N),He=new Rb,tt=new Wb(N,be,ce,He,Ze,Z,et),U=new lM(z),C=new py(N),J=new JS(N,C),j=new hM(N,C,et,J),Ee=new pM(N,j,C,J,et),ge=new fM(N,Ze,tt),ue=new QS(He),pe=new Cb(z,U,be,Ze,J,ue),Ie=new Zb(z,He),Fe=new Ib,he=new Ob(be),V=new ZS(z,U,ce,Ee,M,u),De=new Vb(z,Ee,Ze),st=new Jb(N,et,Ze,ce),de=new KS(N,be,et),Oe=new uM(N,be,et),et.programs=pe.programs,z.capabilities=Ze,z.extensions=be,z.properties=He,z.renderLists=Fe,z.shadowMap=De,z.state=ce,z.info=et}R!==Nn&&(H=new gM(R,t.width,t.height,c,r,a));let Te=new xu(z,N);this.xr=Te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let I=be.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=be.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(I){I!==void 0&&(Ce=I,this.setSize($e,qe,!1))},this.getSize=function(I){return I.set($e,qe)},this.setSize=function(I,$,se=!0){if(Te.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}$e=I,qe=$,t.width=Math.floor(I*Ce),t.height=Math.floor($*Ce),se===!0&&(t.style.width=I+"px",t.style.height=$+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set($e*Ce,qe*Ce).floor()},this.setDrawingBufferSize=function(I,$,se){$e=I,qe=$,Ce=se,t.width=Math.floor(I*se),t.height=Math.floor($*se),this.setViewport(0,0,I,$)},this.setEffects=function(I){if(R===Nn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let $=0;$<I.length;$++)if(I[$].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ye)},this.getViewport=function(I){return I.copy(Se)},this.setViewport=function(I,$,se,ee){I.isVector4?Se.set(I.x,I.y,I.z,I.w):Se.set(I,$,se,ee),ce.viewport(ye.copy(Se).multiplyScalar(oe()).round())},this.getScissor=function(I){return I.copy(ke)},this.setScissor=function(I,$,se,ee){I.isVector4?ke.set(I.x,I.y,I.z,I.w):ke.set(I,$,se,ee),ce.scissor(Je.copy(ke).multiplyScalar(oe()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(I){ce.setScissorTest(ft=I)},this.setOpaqueSort=function(I){rt=I},this.setTransparentSort=function(I){Et=I},this.getClearColor=function(I){return I.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,se=!0){let ee=0;if(I){let q=!1;if(Me!==null){let Xe=Me.texture.format;q=y.has(Xe)}if(q){let Xe=Me.texture.type,nt=x.has(Xe),We=V.getClearColor(),Ke=V.getClearAlpha(),ct=We.r,_t=We.g,Tt=We.b;nt?(L[0]=ct,L[1]=_t,L[2]=Tt,L[3]=Ke,N.clearBufferuiv(N.COLOR,0,L)):(D[0]=ct,D[1]=_t,D[2]=Tt,D[3]=Ke,N.clearBufferiv(N.COLOR,0,D))}else ee|=N.COLOR_BUFFER_BIT}$&&(ee|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&N.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),O=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),V.dispose(),Fe.dispose(),he.dispose(),tt.dispose(),He.dispose(),U.dispose(),Ee.dispose(),j.dispose(),J.dispose(),st.dispose(),pe.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",lr),Te.removeEventListener("sessionend",Ur),Ei.stop()};function ot(I){I.preventDefault(),ru("WebGLRenderer: Context Lost."),W=!0}function St(){ru("WebGLRenderer: Context Restored."),W=!1;let I=et.autoReset,$=De.enabled,se=De.autoUpdate,ee=De.needsUpdate,q=De.type;xt(),et.autoReset=I,De.enabled=$,De.autoUpdate=se,De.needsUpdate=ee,De.type=q}function Ve(I){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ft(I){let $=I.target;$.removeEventListener("dispose",Ft),nn($)}function nn(I){di(I),He.remove(I)}function di(I){let $=He.get(I).programs;$!==void 0&&($.forEach(function(se){pe.releaseProgram(se)}),I.isShaderMaterial&&pe.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,se,ee,q,Xe){$===null&&($=yt);let nt=q.isMesh&&q.matrixWorld.determinantAffine()<0,We=Hi(I,$,se,ee,q);ce.setMaterial(ee,nt);let Ke=se.index,ct=1;if(ee.wireframe===!0){if(Ke=j.getWireframeAttribute(se),Ke===void 0)return;ct=2}let _t=se.drawRange,Tt=se.attributes.position,it=_t.start*ct,At=(_t.start+_t.count)*ct;Xe!==null&&(it=Math.max(it,Xe.start*ct),At=Math.min(At,(Xe.start+Xe.count)*ct)),Ke!==null?(it=Math.max(it,0),At=Math.min(At,Ke.count)):Tt!=null&&(it=Math.max(it,0),At=Math.min(At,Tt.count));let Jt=At-it;if(Jt<0||Jt===1/0)return;J.setup(q,ee,We,se,Ke);let E,ut=de;if(Ke!==null&&(E=C.get(Ke),ut=Oe,ut.setIndex(E)),q.isMesh)ee.wireframe===!0?(ce.setLineWidth(ee.wireframeLinewidth*oe()),ut.setMode(N.LINES)):ut.setMode(N.TRIANGLES);else if(q.isLine){let dn=ee.linewidth;dn===void 0&&(dn=1),ce.setLineWidth(dn*oe()),q.isLineSegments?ut.setMode(N.LINES):q.isLineLoop?ut.setMode(N.LINE_LOOP):ut.setMode(N.LINE_STRIP)}else q.isPoints?ut.setMode(N.POINTS):q.isSprite&&ut.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(be.get("WEBGL_multi_draw"))ut.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let dn=q._multiDrawStarts,Qe=q._multiDrawCounts,en=q._multiDrawCount,Nt=Ke?C.get(Ke).bytesPerElement:1,Ti=He.get(ee).currentProgram.getUniforms();for(let fn=0;fn<en;fn++)Ti.setValue(N,"_gl_DrawID",fn),ut.render(dn[fn]/Nt,Qe[fn])}else if(q.isInstancedMesh)ut.renderInstances(it,Jt,q.count);else if(se.isInstancedBufferGeometry){let dn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Qe=Math.min(se.instanceCount,dn);ut.renderInstances(it,Jt,Qe)}else ut.render(it,Jt)};function qn(I,$,se,ee){O!==null&&I.isNodeMaterial&&O.setObject(ee,I),Ne===!0&&ue.setState(I,se,!1),I.transparent===!0&&I.side===Wn&&I.forceSinglePass===!1?(I.side=cn,I.needsUpdate=!0,cr(I,$,ee),I.side=rr,I.needsUpdate=!0,cr(I,$,ee),I.side=Wn):cr(I,$,ee)}this.compile=function(I,$,se=null){se===null&&(se=I),O!==null&&O.renderStart(I,$,se),F=he.get(se),F.init($),w.push(F),se.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(F.pushLight(q),q.castShadow&&F.pushShadow(q))}),I!==se&&I.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(F.pushLight(q),q.castShadow&&F.pushShadow(q))}),F.setupLights(),O!==null&&O.updateLights(F.state.lightsArray),Ye=this.localClippingEnabled,Ne=ue.init(this.clippingPlanes,Ye),Ne===!0&&ue.setGlobalState(this.clippingPlanes,$),O!==null&&De.render(F.state.shadowsArray,se,$);let ee=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Xe=q.material;if(Xe)if(Array.isArray(Xe))for(let nt=0;nt<Xe.length;nt++){let We=Xe[nt];qn(We,se,$,q),ee.add(We)}else qn(Xe,se,$,q),ee.add(Xe)}),F=w.pop(),O!==null&&O.renderEnd(),ee},this.compileAsync=function(I,$,se=null){let ee=this.compile(I,$,se);return new Promise(q=>{function Xe(){if(ee.forEach(function(nt){let Ke=He.get(nt).currentProgram;(Ke===void 0||Ke.isReady())&&ee.delete(nt)}),ee.size===0){q(I);return}setTimeout(Xe,10)}be.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let Ps=null;function Nr(I){Ps&&Ps(I)}function lr(){Ei.stop()}function Ur(){Ei.start()}let Ei=new vp;Ei.setAnimationLoop(Nr),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(I){Ps=I,Te.setAnimationLoop(I),I===null?Ei.stop():Ei.start()},Te.addEventListener("sessionstart",lr),Te.addEventListener("sessionend",Ur),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;O!==null&&O.renderStart(I,$);let se=Te.enabled===!0&&Te.isPresenting===!0,ee=H!==null&&(Me===null||se)&&H.begin(z,Me);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera($),$=Te.getCamera()),I.isScene===!0&&I.onBeforeRender(z,I,$,Me),F=he.get(I,w.length),F.init($),F.state.textureUnits=tt.getTextureUnits(),w.push(F),ze.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Re.setFromArrayCamera($):xe.setFromProjectionMatrix(ze,Jn,$.reversedDepth),Ye=this.localClippingEnabled,Ne=ue.init(this.clippingPlanes,Ye),B=Fe.get(I,b.length),B.init(),b.push(B),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let nt=z.xr.getDepthSensingMesh();nt!==null&&Is(nt,$,-1/0,z.sortObjects)}Is(I,$,0,z.sortObjects),B.finish(),O!==null&&O.updateLights(F.state.lightsArray),z.sortObjects===!0&&B.sort(rt,Et),re=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,re&&V.addToRenderList(B,I),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&ue.beginShadows();let q=F.state.shadowsArray;if(De.render(q,I,$),Ne===!0&&ue.endShadows(),(ee&&H.hasRenderPass())===!1){let nt=B.opaque,We=B.transmissive;if(F.setupLights(),$.isArrayCamera){let Ke=$.cameras;if(We.length>0)for(let ct=0,_t=Ke.length;ct<_t;ct++){let Tt=Ke[ct];Ls(nt,We,I,Tt)}re&&V.render(I);for(let ct=0,_t=Ke.length;ct<_t;ct++){let Tt=Ke[ct];eo(B,I,Tt,Tt.viewport)}}else We.length>0&&Ls(nt,We,I,$),re&&V.render(I),eo(B,I,$)}Me!==null&&K===0&&(tt.updateMultisampleRenderTarget(Me),tt.updateRenderTargetMipmap(Me)),ee&&H.end(z),I.isScene===!0&&I.onAfterRender(z,I,$),J.resetDefaultState(),ae=-1,me=null,w.pop(),w.length>0?(F=w[w.length-1],tt.setTextureUnits(F.state.textureUnits),Ne===!0&&ue.setGlobalState(z.clippingPlanes,F.state.camera)):F=null,b.pop(),b.length>0?B=b[b.length-1]:B=null,O!==null&&O.renderEnd()};function Is(I,$,se,ee){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)se=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)F.pushLight(I),I.castShadow&&F.pushShadow(I);else if(I.isSprite){let nt=$.isArrayCamera?Re:xe;if(!I.frustumCulled||I.intersectsFrustum(nt)){ee&&at.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ze);let We=Ee.update(I),Ke=I.material;Ke.visible&&B.push(I,We,Ke,se,at.z,null,$)}}else if(I.isMesh||I.isLine||I.isPoints){let nt=$.isArrayCamera?Re:xe;if(!I.frustumCulled||I.intersectsFrustum(nt)){let We=Ee.update(I),Ke=I.material;if(ee&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),at.copy(I.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),at.copy(We.boundingSphere.center)),at.applyMatrix4(I.matrixWorld).applyMatrix4(ze)),Array.isArray(Ke)){let ct=We.groups;for(let _t=0,Tt=ct.length;_t<Tt;_t++){let it=ct[_t],At=Ke[it.materialIndex];At&&At.visible&&B.push(I,We,At,se,at.z,it,$)}}else Ke.visible&&B.push(I,We,Ke,se,at.z,null,$)}}}let Xe=I.children;for(let nt=0,We=Xe.length;nt<We;nt++)Is(Xe[nt],$,se,ee)}function eo(I,$,se,ee){let{opaque:q,transmissive:Xe,transparent:nt}=I;F.setupLightsView(se),Ne===!0&&ue.setGlobalState(z.clippingPlanes,se),ee&&ce.viewport(ye.copy(ee)),q.length>0&&Or(q,$,se),Xe.length>0&&Or(Xe,$,se),nt.length>0&&Or(nt,$,se),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ls(I,$,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[ee.id]===void 0){let it=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[ee.id]=new kn(1,1,{generateMipmaps:!0,type:it?li:Nn,minFilter:Oi,samples:Math.max(4,Ze.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let Xe=F.state.transmissionRenderTarget[ee.id],nt=ee.viewport||ye;Xe.setSize(nt.z*z.transmissionResolutionScale,nt.w*z.transmissionResolutionScale);let We=z.getRenderTarget(),Ke=z.getActiveCubeFace(),ct=z.getActiveMipmapLevel();z.setRenderTarget(Xe),z.getClearColor(le),Le=z.getClearAlpha(),Le<1&&z.setClearColor(16777215,.5),z.clear(),re&&V.render(se);let _t=z.toneMapping;z.toneMapping=Mi;let Tt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),F.setupLightsView(ee),Ne===!0&&ue.setGlobalState(z.clippingPlanes,ee),Or(I,se,ee),tt.updateMultisampleRenderTarget(Xe),tt.updateRenderTargetMipmap(Xe),be.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let At=0,Jt=$.length;At<Jt;At++){let E=$[At],{object:ut,geometry:dn,material:Qe,group:en}=E;if(Qe.side===Wn&&ut.layers.test(ee.layers)){let Nt=Qe.side;Qe.side=cn,Qe.needsUpdate=!0,to(ut,se,ee,dn,Qe,en),Qe.side=Nt,Qe.needsUpdate=!0,it=!0}}it===!0&&(tt.updateMultisampleRenderTarget(Xe),tt.updateRenderTargetMipmap(Xe))}z.setRenderTarget(We,Ke,ct),z.setClearColor(le,Le),Tt!==void 0&&(ee.viewport=Tt),z.toneMapping=_t}function Or(I,$,se){let ee=$.isScene===!0?$.overrideMaterial:null;for(let q=0,Xe=I.length;q<Xe;q++){let nt=I[q],{object:We,geometry:Ke,group:ct}=nt,_t=nt.material;_t.allowOverride===!0&&ee!==null&&(_t=ee),We.layers.test(se.layers)&&to(We,$,se,Ke,_t,ct)}}function to(I,$,se,ee,q,Xe){O!==null&&q.isNodeMaterial&&O.setObject(I,q),I.onBeforeRender(z,$,se,ee,q,Xe),I.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(z,$,se,ee,I,Xe),q.transparent===!0&&q.side===Wn&&q.forceSinglePass===!1?(q.side=cn,q.needsUpdate=!0,z.renderBufferDirect(se,$,ee,q,I,Xe),q.side=rr,q.needsUpdate=!0,z.renderBufferDirect(se,$,ee,q,I,Xe),q.side=Wn):z.renderBufferDirect(se,$,ee,q,I,Xe),I.onAfterRender(z,$,se,ee,q,Xe)}function no(I){let $=0;for(let se of I)se.texture!==null&&$++;return $}function cr(I,$,se){$.isScene!==!0&&($=yt);let ee=He.get(I),q=F.state.lights,Xe=F.state.shadowsArray,nt=q.state.version,We=pe.getParameters(I,q.state,Xe,$,se,F.state.lightProbeGridArray),Ke=pe.getProgramCacheKey(We),ct=ee.programs;ee.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?$.environment:null,ee.fog=$.fog;let _t=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ee.envMap=U.get(I.envMap||ee.environment,_t),ee.envMapRotation=ee.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,ct===void 0&&(I.addEventListener("dispose",Ft),ct=new Map,ee.programs=ct,ee.programVariants=new Map);let Tt=ct.get(Ke);if(Tt!==void 0){if(ee.currentProgram===Tt&&ee.lightsStateVersion===nt)return Ds(I,We),Tt}else We.uniforms=pe.getUniforms(I),O!==null&&I.isNodeMaterial&&O.build(I,se,We),I.onBeforeCompile(We,z),Tt=pe.acquireProgram(We,Ke),ct.set(Ke,Tt),ee.uniforms=We.uniforms;let it=ee.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(it.clippingPlanes=ue.uniform),Ds(I,We),ee.needsLights=Wi(I),ee.lightsStateVersion=nt,ee.needsLights&&(it.ambientLightColor.value=q.state.ambient,it.lightProbe.value=q.state.probe,it.sunLights.value=q.state.sun,it.sunLightShadows.value=q.state.sunShadow,it.directionalLights.value=q.state.directional,it.directionalLightShadows.value=q.state.directionalShadow,it.spotLights.value=q.state.spot,it.spotLightShadows.value=q.state.spotShadow,it.rectAreaLights.value=q.state.rectArea,it.ltc_1.value=q.state.rectAreaLTC1,it.ltc_2.value=q.state.rectAreaLTC2,it.pointLights.value=q.state.point,it.pointLightShadows.value=q.state.pointShadow,it.hemisphereLights.value=q.state.hemi,it.sunShadowMatrix.value=q.state.sunShadowMatrix,it.sunShadowCascade.value=q.state.sunShadowCascade,it.directionalShadowMatrix.value=q.state.directionalShadowMatrix,it.spotLightMatrix.value=q.state.spotLightMatrix,it.spotLightMap.value=q.state.spotLightMap,it.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.numLightProbeGrids=no(F.state.lightProbeGridArray),ee.currentProgram=Tt,ee.uniformsList=null,Tt}function kt(I,$,se,ee,q){let Xe=He.get(I),nt=Xe.currentProgram.id+","+ee+","+q,We=Xe.programVariants.get(nt);return We===void 0?(We=cr(I,$,se),Xe.programVariants.set(nt,We)):(Xe.currentProgram=We,Xe.uniformsList=null,Xe.outputColorSpace=ee,Xe.toneMapping=q),We}function io(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=Ss.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Ds(I,$){let se=He.get(I);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function Hi(I,$,se,ee,q){$.isScene!==!0&&($=yt),tt.resetTextureUnits();let Xe=$.fog,nt=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?$.environment:null,We=Me===null?z.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Lt.workingColorSpace,Ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,ct=U.get(ee.envMap||nt,Ke),_t=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Tt=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),it=!!se.morphAttributes.position,At=!!se.morphAttributes.normal,Jt=!!se.morphAttributes.color,E=Mi;ee.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(E=z.toneMapping);let ut=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,dn=ut!==void 0?ut.length:0,Qe=He.get(ee),en=F.state.lights;if(Ne===!0&&(Ye===!0||I!==me)){let zt=I===me&&ee.id===ae;ue.setState(ee,I,zt)}let Nt=!1,Ti=!1;ee.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==en.state.version||q.isBatchedMesh&&Qe.batching===!1||!q.isBatchedMesh&&Qe.batching===!0||q.isBatchedMesh&&Qe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Qe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Qe.instancing===!1||!q.isInstancedMesh&&Qe.instancing===!0||q.isSkinnedMesh&&Qe.skinning===!1||!q.isSkinnedMesh&&Qe.skinning===!0||q.isInstancedMesh&&Qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Qe.instancingMorph===!1&&q.morphTexture!==null||Qe.envMap!==ct||ee.fog===!0&&Qe.fog!==Xe||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ue.numPlanes||Qe.numIntersection!==ue.numIntersection)||Qe.vertexAlphas!==_t||Qe.vertexTangents!==Tt||Qe.morphTargets!==it||Qe.morphNormals!==At||Qe.morphColors!==Jt||Qe.morphTargetsCount!==dn||Qe.numLightProbeGrids!==no(F.state.lightProbeGridArray)?Nt=!0:(Qe.outputColorSpace!==We||Qe.toneMapping!==E)&&(Ti=!0):(Nt=!0,Qe.__version=ee.version);let fn=Qe.currentProgram;(Nt===!0||Ti===!0)&&(fn=Ti===!0?kt(ee,$,q,We,E):cr(ee,$,q),O&&ee.isNodeMaterial&&O.onUpdateProgram(ee,fn,Qe));let Br=!1,fi=!1,Ai=!1,Dt=fn.getUniforms(),on=Qe.uniforms;if(ce.useProgram(fn.program)&&(Br=!0,fi=!0,Ai=!0),ee.id!==ae&&(ae=ee.id,fi=!0),Br||me!==I){ce.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Dt.setValue(N,"projectionMatrix",I.projectionMatrix),Dt.setValue(N,"viewMatrix",I.matrixWorldInverse);let Wt=Dt.map.cameraPosition;Wt!==void 0&&Wt.setValue(N,gt.setFromMatrixPosition(I.matrixWorld)),Ze.logarithmicDepthBuffer&&Dt.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Dt.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),me!==I&&(me=I,fi=!0,Ai=!0)}if(Qe.needsLights&&(en.state.sunShadowMap.length>0&&Dt.setValue(N,"sunShadowMap",en.state.sunShadowMap,tt),en.state.directionalShadowMap.length>0&&Dt.setValue(N,"directionalShadowMap",en.state.directionalShadowMap,tt),en.state.spotShadowMap.length>0&&Dt.setValue(N,"spotShadowMap",en.state.spotShadowMap,tt),en.state.pointShadowMap.length>0&&Dt.setValue(N,"pointShadowMap",en.state.pointShadowMap,tt)),q.isSkinnedMesh){Dt.setOptional(N,q,"bindMatrix"),Dt.setOptional(N,q,"bindMatrixInverse");let zt=q.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Dt.setValue(N,"boneTexture",zt.boneTexture,tt))}q.isBatchedMesh&&(Dt.setOptional(N,q,"batchingTexture"),Dt.setValue(N,"batchingTexture",q._matricesTexture,tt),Dt.setOptional(N,q,"batchingIdTexture"),Dt.setValue(N,"batchingIdTexture",q._indirectTexture,tt),Dt.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&Dt.setValue(N,"batchingColorTexture",q._colorsTexture,tt));let Ot=se.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&ge.update(q,se,fn),(fi||Qe.receiveShadow!==q.receiveShadow)&&(Qe.receiveShadow=q.receiveShadow,Dt.setValue(N,"receiveShadow",q.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&$.environment!==null&&(on.envMapIntensity.value=$.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=jb()),fi){if(Dt.setValue(N,"toneMappingExposure",z.toneMappingExposure),Qe.needsLights&&Fs(on,Ai),Xe&&ee.fog===!0&&Ie.refreshFogUniforms(on,Xe),Ie.refreshMaterialUniforms(on,ee,Ce,qe,F.state.transmissionRenderTarget[I.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let zt=T,Wt=0;for(let Ln of F.state.lightProbeGridArray)Ln.texture!==null&&(zt.textures[Wt]=Ln.texture,zt.min[Wt]=Ln.boundingBox.min,zt.max[Wt]=Ln.boundingBox.max,zt.resolution[Wt]=Ln.resolution,Wt++);for(let Ln in zt)zt[Ln].length=Wt;on.probesSH.value=zt.textures,on.probesMin.value=zt.min,on.probesMax.value=zt.max,on.probesResolution.value=zt.resolution}Ss.upload(N,io(Qe),on,tt)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ss.upload(N,io(Qe),on,tt),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Dt.setValue(N,"center",q.center),Dt.setValue(N,"modelViewMatrix",q.modelViewMatrix),Dt.setValue(N,"normalMatrix",q.normalMatrix),Dt.setValue(N,"modelMatrix",q.matrixWorld),ee.uniformsGroups!==void 0){let zt=ee.uniformsGroups;for(let Wt=0,Ln=zt.length;Wt<Ln;Wt++){let Xi=zt[Wt];st.update(Xi,fn),st.bind(Xi,fn)}}return fn}function Fs(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.sunLights.needsUpdate=$,I.sunLightShadows.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function Wi(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return Me},this.setRenderTargetTextures=function(I,$,se){let ee=He.get(I);ee.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),He.get(I.texture).__webglTexture=$,He.get(I.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let se=He.get(I);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,se=0){Me=I,ne=$,K=se;let ee=null,q=!1,Xe=!1;if(I){let We=He.get(I);if(We.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(N.FRAMEBUFFER,We.__webglFramebuffer),ye.copy(I.viewport),Je.copy(I.scissor),lt=I.scissorTest,ce.viewport(ye),ce.scissor(Je),ce.setScissorTest(lt),ae=-1;return}else if(We.__webglFramebuffer===void 0)tt.setupRenderTarget(I);else if(We.__hasExternalTextures)tt.rebindTextures(I,He.get(I.texture).__webglTexture,He.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let _t=I.depthTexture;if(We.__boundDepthTexture!==_t){if(_t!==null&&He.has(_t)&&(I.width!==_t.image.width||I.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(I)}}let Ke=I.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Xe=!0);let ct=He.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ct[$])?ee=ct[$][se]:ee=ct[$],q=!0):I.samples>0&&tt.useMultisampledRTT(I)===!1?ee=He.get(I).__webglMultisampledFramebuffer:Array.isArray(ct)?ee=ct[se]:ee=ct,ye.copy(I.viewport),Je.copy(I.scissor),lt=I.scissorTest}else ye.copy(Se).multiplyScalar(Ce).floor(),Je.copy(ke).multiplyScalar(Ce).floor(),lt=ft;if(se!==0&&(ee=ie),ce.bindFramebuffer(N.FRAMEBUFFER,ee)&&ce.drawBuffers(I,ee),ce.viewport(ye),ce.scissor(Je),ce.setScissorTest(lt),q){let We=He.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+$,We.__webglTexture,se)}else if(Xe){let We=$;for(let Ke=0;Ke<I.textures.length;Ke++){let ct=He.get(I.textures[Ke]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ke,ct.__webglTexture,se,We)}}else if(I!==null&&se!==0){let We=He.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,We.__webglTexture,se)}ae=-1};function Ns(I){let $=He.get(I);return($.__readFormat!==I.format||$.__readType!==I.type)&&($.__readFormat=I.format,$.__readType=I.type,$.__formatReadable=Ze.textureFormatReadable(I.format),$.__typeReadable=Ze.textureTypeReadable(I.type)),$}this.readRenderTargetPixels=function(I,$,se,ee,q,Xe,nt,We=0){if(!(I&&I.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=He.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&nt!==void 0&&(Ke=Ke[nt],Array.isArray(Ke)&&(Ke=Ke[0])),Ke){ce.bindFramebuffer(N.FRAMEBUFFER,Ke);try{let ct=I.textures[We],_t=ct.format,Tt=ct.type;I.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+We);let it=Ns(ct);if(it.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-ee&&se>=0&&se<=I.height-q&&N.readPixels($,se,ee,q,Z.convert(_t),Z.convert(Tt),Xe)}finally{let ct=Me!==null?He.get(Me).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(I,$,se,ee,q,Xe,nt,We=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=He.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&nt!==void 0&&(Ke=Ke[nt],Array.isArray(Ke)&&(Ke=Ke[0])),Ke)if($>=0&&$<=I.width-ee&&se>=0&&se<=I.height-q){ce.bindFramebuffer(N.FRAMEBUFFER,Ke);let ct=I.textures[We],_t=ct.format,Tt=ct.type;I.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+We);let it=Ns(ct);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.bufferData(N.PIXEL_PACK_BUFFER,Xe.byteLength,N.STREAM_READ),N.readPixels($,se,ee,q,Z.convert(_t),Z.convert(Tt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Jt=Me!==null?He.get(Me).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,Jt);let E=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await zf(N,E,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Xe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(At),N.deleteSync(E),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,se=0){let ee=Math.pow(2,-se),q=Math.floor(I.image.width*ee),Xe=Math.floor(I.image.height*ee),nt=$!==null?$.x:0,We=$!==null?$.y:0;tt.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,se,0,0,nt,We,q,Xe),ce.unbindTexture()},this.copyTextureToTexture=function(I,$,se=null,ee=null,q=0,Xe=0){let nt,We,Ke,ct,_t,Tt,it,At,Jt,E=I.isCompressedTexture?I.mipmaps[Xe]:I.image;if(se!==null)nt=se.max.x-se.min.x,We=se.max.y-se.min.y,Ke=se.isBox3?se.max.z-se.min.z:1,ct=se.min.x,_t=se.min.y,Tt=se.isBox3?se.min.z:0;else{let Dt=Math.pow(2,-q);nt=Math.floor(E.width*Dt),We=Math.floor(E.height*Dt),I.isDataArrayTexture?Ke=E.depth:I.isData3DTexture?Ke=Math.floor(E.depth*Dt):Ke=1,ct=0,_t=0,Tt=0}ee!==null?(it=ee.x,At=ee.y,Jt=ee.z):(it=0,At=0,Jt=0);let ut=Z.convert($.format),dn=Z.convert($.type),Qe;$.isData3DTexture?(tt.setTexture3D($,0),Qe=N.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(tt.setTexture2DArray($,0),Qe=N.TEXTURE_2D_ARRAY):(tt.setTexture2D($,0),Qe=N.TEXTURE_2D),ce.activeTexture(N.TEXTURE0),ce.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),ce.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),ce.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);let en=ce.getParameter(N.UNPACK_ROW_LENGTH),Nt=ce.getParameter(N.UNPACK_IMAGE_HEIGHT),Ti=ce.getParameter(N.UNPACK_SKIP_PIXELS),fn=ce.getParameter(N.UNPACK_SKIP_ROWS),Br=ce.getParameter(N.UNPACK_SKIP_IMAGES);ce.pixelStorei(N.UNPACK_ROW_LENGTH,E.width),ce.pixelStorei(N.UNPACK_IMAGE_HEIGHT,E.height),ce.pixelStorei(N.UNPACK_SKIP_PIXELS,ct),ce.pixelStorei(N.UNPACK_SKIP_ROWS,_t),ce.pixelStorei(N.UNPACK_SKIP_IMAGES,Tt);let fi=I.isDataArrayTexture||I.isData3DTexture,Ai=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let Dt=He.get(I),on=He.get($),Ot=He.get(Dt.__renderTarget),zt=He.get(on.__renderTarget);ce.bindFramebuffer(N.READ_FRAMEBUFFER,Ot.__webglFramebuffer),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Wt=0;Wt<Ke;Wt++)fi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(I).__webglTexture,q,Tt+Wt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get($).__webglTexture,Xe,Jt+Wt)),N.blitFramebuffer(ct,_t,ct+nt,_t+We,it,At,it+nt,At+We,N.DEPTH_BUFFER_BIT,N.NEAREST);ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||He.has(I)){let Dt=He.get(I),on=He.get($);ce.bindFramebuffer(N.READ_FRAMEBUFFER,G),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,Q);for(let Ot=0;Ot<Ke;Ot++)fi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Dt.__webglTexture,q,Tt+Ot):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Dt.__webglTexture,q),Ai?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,on.__webglTexture,Xe,Jt+Ot):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,on.__webglTexture,Xe),q!==0?N.blitFramebuffer(ct,_t,ct+nt,_t+We,it,At,it+nt,At+We,N.COLOR_BUFFER_BIT,N.NEAREST):Ai?N.copyTexSubImage3D(Qe,Xe,it,At,Jt+Ot,ct,_t,nt,We):N.copyTexSubImage2D(Qe,Xe,it,At,ct,_t,nt,We);ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ai?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(Qe,Xe,it,At,Jt,nt,We,Ke,ut,dn,E.data):$.isCompressedArrayTexture?N.compressedTexSubImage3D(Qe,Xe,it,At,Jt,nt,We,Ke,ut,E.data):N.texSubImage3D(Qe,Xe,it,At,Jt,nt,We,Ke,ut,dn,E):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Xe,it,At,nt,We,ut,dn,E.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Xe,it,At,E.width,E.height,ut,E.data):N.texSubImage2D(N.TEXTURE_2D,Xe,it,At,nt,We,ut,dn,E);ce.pixelStorei(N.UNPACK_ROW_LENGTH,en),ce.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt),ce.pixelStorei(N.UNPACK_SKIP_PIXELS,Ti),ce.pixelStorei(N.UNPACK_SKIP_ROWS,fn),ce.pixelStorei(N.UNPACK_SKIP_IMAGES,Br),Xe===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&N.generateMipmap(Qe),ce.unbindTexture()},this.initRenderTarget=function(I){He.get(I).__webglFramebuffer===void 0&&tt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?tt.setTextureCube(I,0):I.isData3DTexture?tt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?tt.setTexture2DArray(I,0):tt.setTexture2D(I,0),ce.unbindTexture()},this.resetState=function(){ne=0,K=0,Me=null,ce.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};var Vt={body:[.29,.115,.035],mass:2.6,battery:2.8,hipX:[.24,0,-.24],hipY:[.15,.178,.15],legR:.1,legW:.014,legMass:.14,legSegs:6,torque:11,kp:34,kv:1.1},zi=["LF","LM","LB","RF","RM","RB"],Rp=[0,1,0,1,0,1];function Qb(i){let e=i>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Sn=i=>(+i).toFixed(4);function ew(i=Vt.legSegs){let e=[];for(let t=0;t<=i;t++){let n=Math.PI*t/i;e.push([-Vt.legR*Math.sin(n),-Vt.legR+Vt.legR*Math.cos(n)])}return e}function tw({x:i=0,y:e=0,z:t=.24,yaw:n=0,pitch:r=0,load:a=0,tail:l=!0}={}){let c=Math.cos(n/2),u=Math.sin(n/2),d=Math.cos(r/2),p=Math.sin(r/2),v=[c*d,-u*p,c*p,u*d].map(Sn).join(" "),g=ew(),_="";zi.forEach((R,y)=>{let x=y<3?1:-1,L=y%3,D="";for(let T=0;T<g.length-1;T++)D+=`<geom class="leg" fromto="${Sn(g[T][0])} 0 ${Sn(g[T][1])} ${Sn(g[T+1][0])} 0 ${Sn(g[T+1][1])}"/>`;_+=`<body name="leg${R}" pos="${Sn(Vt.hipX[L])} ${Sn(x*Vt.hipY[L])} 0"><joint name="j${R}" class="hip"/>${D}</body>`});let M=`<body name="arm" pos="0.03 0 0.07"><joint name="jArm" axis="0 1 0" damping="1.2" armature="0.02"/>
   <geom class="rod" fromto="0 0.113 0 0.33 0.113 0"/><geom class="rod" fromto="0 -0.113 0 0.33 -0.113 0"/>
   <body name="pan" pos="0.33 0 0"><joint name="jPan" axis="0 1 0" damping="0.35" armature="0.006"/>
    <geom class="pan" type="box" pos="0.055 0 -0.062" size="0.085 0.12 0.004" mass="${Sn(.07+a)}"/>
    <geom class="pan" type="box" pos="-0.034 0 -0.012" size="0.004 0.12 0.054"/>
    <geom class="pan" type="box" pos="0.04 0.12 -0.014" size="0.074 0.004 0.052"/>
    <geom class="pan" type="box" pos="0.04 -0.12 -0.014" size="0.074 0.004 0.052"/>
   </body></body>`;return`<body name="robot" pos="${Sn(i)} ${Sn(e)} ${Sn(t)}" quat="${v}"><freejoint name="root"/>
   <geom name="shell" type="box" size="${Vt.body.join(" ")}" mass="${Vt.mass}" friction="0.35 0.01 0.001"/>
   <geom name="battery" type="box" pos="0.07 0 -0.03" size="0.11 0.07 0.022" mass="${Vt.battery}" contype="0" conaffinity="0"/>
   <body name="tail" pos="-0.28 0 0"><joint name="jTail" axis="0 1 0" stiffness="9" damping="0.5" springref="-0.12" range="-0.9 0.7" limited="true" armature="0.004"/>
    <geom name="tail" type="capsule" fromto="0 0 0 -0.34 0 -0.03" size="0.012" mass="${l?.12:.004}" contype="${l?2:0}" conaffinity="${l?1:0}" friction="0.25 0.01 0.0005"/></body>
   ${_}${M}</body>`}function Pp(i,e,t,n,r=7,a=.1){let l=Qb(r),c="";for(let u=0;u<i;u++){let d=.023+l()*.01;c+=`<body name="clod${u}" pos="${Sn(e+(l()-.5)*2*a)} ${Sn(t+(l()-.5)*2*a)} ${Sn(n+u*.014)}"><freejoint/>
     <geom class="clod" type="ellipsoid" size="${Sn(d*1.15)} ${Sn(d)} ${Sn(d*.85)}"/></body>`}return c}function Ip({world:i,robot:e={},clods:t="",mu:n=.9,dt:r=.004}){let a=zi.map(l=>`<position name="a${l}" joint="j${l}" kp="${Vt.kp}" kv="${Vt.kv}" forcerange="-${Vt.torque} ${Vt.torque}"/>`).join("")+'<position name="aArm" joint="jArm" kp="42" kv="4" forcerange="-16 16"/><position name="aPan" joint="jPan" kp="12" kv="0.8" forcerange="-5 5"/>';return`<mujoco model="mitti"><compiler angle="radian" autolimits="true"/>
  <option timestep="${r}" integrator="implicitfast" cone="pyramidal" iterations="12" ls_iterations="8"/>
  <size memory="24M"/>
  <default>
    <geom friction="${n} 0.01 0.0005" solref="0.012 1" condim="3"/>
    <default class="stone"><geom contype="1" conaffinity="6"/></default>
    <default class="hip"><joint axis="0 1 0" damping="0.12" armature="0.012"/></default>
    <default class="leg"><geom type="capsule" size="${Vt.legW}" mass="${Vt.legMass/Vt.legSegs}" contype="2" conaffinity="1" friction="${n*1.15} 0.01 0.0005"/></default>
    <default class="rod"><geom type="capsule" size="0.007" mass="0.06" contype="0" conaffinity="0"/></default>
    <default class="pan"><geom mass="0.07" contype="4" conaffinity="5" friction="0.5 0.01 0.0005"/></default>
    <default class="clod"><geom density="1100" contype="12" conaffinity="7" friction="0.9 0.02 0.004" solref="0.016 1"/></default>
  </default>
  <worldbody>${i}${tw(e)}${t}</worldbody>
  <actuator>${a}</actuator></mujoco>`}var jt=i=>(+i).toFixed(4),Ge={n:26,rise:.14,run:.3,width:1.7,top:4.2,bottom:3.4,seed:11};Ge.depth=Ge.n*Ge.rise;Ge.xb=(Ge.n-1)*Ge.run;Ge.pile=Ge.xb+2.15;Ge.dump=-2.35;Ge.clods=30;var nw=i=>{let e=Math.sin(i*127.1+Ge.seed*311.7)*43758.5453;return e-Math.floor(e)},Ha=i=>i<0?0:-(i+1)*Ge.rise+(i<Ge.n-1?(nw(i)-.5)*.014:0),Su=i=>i<0?0:Ha(Math.min(Ge.n-1,Math.floor(i/Ge.run)));function Lp(){let i=`<geom class="stone" type="box" pos="${jt(-Ge.top/2)} 0 ${jt(-Ge.depth/2-.3)}" size="${jt(Ge.top/2)} ${jt(Ge.width/2)} ${jt(Ge.depth/2+.3)}"/>`,e=-Ge.depth-.6;for(let a=0;a<Ge.n;a++){let l=Ha(a),c=a===Ge.n-1?Ge.bottom:Ge.run,u=a*Ge.run+c/2;i+=`<geom class="stone" type="box" pos="${jt(u)} 0 ${jt((l+e)/2)}" size="${jt(c/2)} ${jt(Ge.width/2)} ${jt((l-e)/2)}"/>`}let t=Ge.top+Ge.xb+Ge.bottom,n=Ge.depth+1.4;for(let a of[-1,1])i+=`<geom class="stone" type="box" pos="${jt(-Ge.top+t/2)} ${jt(a*(Ge.width/2+.1))} ${jt(.8-n/2)}" size="${jt(t/2)} .1 ${jt(n/2)}"/>`;let r=-Ge.depth;i+=`<geom class="stone" type="box" pos="${jt(Ge.pile+.8)} 0 ${jt(r+.2)}" size=".5 ${jt(Ge.width/2)} .2"/>`;for(let a of[-1,1])i+=`<geom class="stone" type="box" contype="0" conaffinity="8" pos="${jt(Ge.pile+.02)} ${jt(a*.5)} ${jt(r+.06)}" size=".30 .35 .09"/>`;return i+=`<geom class="stone" type="box" pos="${jt(-Ge.top-.05)} 0 .2" size=".05 ${jt(Ge.width/2)} .25"/>`,i}var Dp=(i=Ge.clods)=>Pp(i,Ge.pile+.05,0,-Ge.depth+.05,3,.1);var Fp=[["period",.5,2.2],["duty",.35,.8],["sweep",.5,2.6],["centre",-.9,.9],["mid",-.6,.6],["rear",-.6,.6],["split",-.1,1.1],["rearCentre",-.8,.8],["midCentre",-.8,.8],["tilt",-2,2],["wait",0,3],["steer",0,2.5],["level",-1,1],["carry",-2.75,-.35],["curl",.4,1.3]],FT=Fp.length,Ec=i=>{let e={};return Fp.forEach(([t,n,r],a)=>{e[t]=n+(r-n)/(1+Math.exp(-i[a]))}),e};var Lr={period:.7,duty:.55,sweep:1.1,centre:0,mid:0,rear:0,split:.5,rearCentre:0,midCentre:0,tilt:0,wait:.5,steer:.8,level:0,carry:-1.5,curl:.85},Wa=Math.PI*2,bc=(i,e,t)=>i<e?e:i>t?t:i,wc=class{constructor(){this.t=0,this.out=new Float64Array(6),this.q0=null}reset(e){this.t=0,this.base=Array.from(e,t=>Math.round(t/Wa)*Wa),this.out.set(e)}tick(e,t,n,r){let a=Math.max(...this.out.map((u,d)=>Math.abs(u-t.q[d]))),l=1/(1+n.wait*Math.max(0,a-.25));this.t+=e/n.period*l;let c=bc(n.steer*t.yawErr,-.8,.8);for(let u=0;u<6;u++){let d=u<3,p=u%3,v=r.go+(d?-1:1)*(r.turn+(r.go?c*Math.sign(r.go):0));v=bc(v,-1,1);let g=(Rp[u]?n.split:0)+(p===1?n.mid:p===2?n.rear:0),_=this.t+g,M=Math.floor(_);_-=M;let R=n.centre+(p===1?n.midCentre:p===2?n.rearCentre:0)+n.tilt*t.pitch+(d?1:-1)*n.level*t.roll,y=n.sweep*Math.max(.15,Math.abs(v)),x=_<n.duty?R-y/2+y*(_/n.duty):R+y/2+(Wa-y)*((_-n.duty)/(1-n.duty));v<0&&(x=2*R-x),x+=Math.round((t.q[u]+bc(this.out[u]-t.q[u],-3,3)-x)/Wa)*Wa;let L=bc(x-this.out[u],-22*e,22*e);this.out[u]+=L}return this.out}};var Tc=class{constructor(e,t){this.mj=e,this.model=e.MjModel.from_xml_string(t),this.data=new e.MjData(this.model);let n=this.model,r=(a,l)=>e.mj_name2id(n,a.value??a,l);this.qLeg=zi.map(a=>n.jnt_qposadr[r(e.mjtObj.mjOBJ_JOINT,"j"+a)]),this.qArm=n.jnt_qposadr[r(e.mjtObj.mjOBJ_JOINT,"jArm")],this.qPan=n.jnt_qposadr[r(e.mjtObj.mjOBJ_JOINT,"jPan")],this.qTail=n.jnt_qposadr[r(e.mjtObj.mjOBJ_JOINT,"jTail")],this.brain=new wc,this.arm=-2.2,this.pan=0,this.curl=0,this.energy=0,this.s={q:new Float64Array(6)},this.data.qpos[this.qArm]=this.arm,e.mj_forward(n,this.data),this.sense(0),this.brain.reset(this.s.q)}sense(e){let t=this.data.qpos,n=t[3],r=t[4],a=t[5],l=t[6],c=this.s;c.x=t[0],c.y=t[1],c.z=t[2],c.up=1-2*(r*r+a*a),c.pitch=Math.asin(Math.max(-1,Math.min(1,2*(n*a-l*r)))),c.roll=Math.atan2(2*(n*r+a*l),c.up),c.yaw=Math.atan2(2*(n*l+r*a),1-2*(a*a+l*l));let u=e-c.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),c.yawErr=u;for(let d=0;d<6;d++)c.q[d]=t[this.qLeg[d]];return c}step(e,t,n=0,r=4){let a=this.data,l=this.model,c=l.opt.timestep*r,u=this.sense(n),d=this.brain.tick(c,u,e,t),p=a.ctrl;for(let M=0;M<6;M++)p[M]=d[M];p[6]=this.arm,p[7]=this.stiff?-this.arm:this.pan-this.curl-a.qpos[this.qArm]-u.pitch;for(let M=0;M<r;M++)this.mj.mj_step(l,a);let v=a.qvel,g=a.actuator_force,_=0;for(let M=0;M<6;M++)_+=Math.abs(g[M]*v[6+M]);return this.energy+=_*c,u}free(){this.data.delete(),this.model.delete()}};var iw=i=>Math.atan2(Math.sin(i),Math.cos(i)),Xa=(i,e,t)=>i<e?e:i>t?t:i,Mu=.64;var Es={period:1,sweep:.9,cap:.6,curl:1.05,arm:-1.1},Ac=class{constructor(e,t){this.sim=e,this.genes=t,this.state="down",this.t=0,this.loads=0,this.carried=0,this.trip=0,this.log=[],e.arm=-1.2,e.curl=0}to(e){this.log.push([this.state,+this.t.toFixed(1)]),this.state=e,this.t=0}aboard(){let e=this.sim.data.qpos,t=Ge.clods,n=e.length-7*t,r=this.sim.s,a=0;for(let l=0;l<t;l++){let c=e[n+7*l]-r.x,u=e[n+7*l+1]-r.y;c*c+u*u<.36&&e[n+7*l+2]>r.z+.05&&a++}return a}slump(){let e=this.sim.data,t=e.qpos,n=e.qvel,r=Ge.clods,a=t.length-7*r,l=n.length-6*r,c=this.sim.s,u=0,d=[];for(let p=0;p<r;p++){let v=t[a+7*p];Math.abs(v-c.x)<.7||d.push([v>Ge.xb-.5?0:v>-.3?1:2,p])}d.sort((p,v)=>p[0]-v[0]);for(let[,p]of d.slice(0,22)){let v=Math.sin(p*91.7+this.loads)*.5;t[a+7*p]=Ge.pile+.16+v*.1,t[a+7*p+1]=Math.sin(p*37.1)*.08,t[a+7*p+2]=-Ge.depth+.05+.035*(u/3|0);for(let g=0;g<6;g++)n[l+6*p+g]=0;u++}}tick(e){let t=this.sim,n=t.s,r=this.genes;this.t+=e,this.trip+=e;let a=this.t,l=Lr,c={go:0,turn:0},u=n.yaw,d=(g,_,M)=>g+Xa(_-g,-M*e,M*e),p=g=>g-Math.cos(g)*Xa(n.y*1.1,-.5,.5),v=g=>{let _=iw(g-n.yaw),M=this.state==="turnUp",R=M?Es.cap:.9;return M&&(l={...Lr,period:Es.period,sweep:Es.sweep}),c.turn=Xa(_*1.6,-R,R),Math.abs(c.turn)<.3&&(c.turn=.3*Math.sign(_||1)),Math.abs(_)};if(this.state==="down"){let g=n.x>-.45&&n.x<Ge.xb+.25;l=g?r.down:Lr,u=p(0),c.go=g?1:.8,t.arm=d(t.arm,n.x>Ge.xb+.3?Mu:r.down.carry,1.6),t.curl=d(t.curl,0,2),n.x>Ge.xb+.72&&this.to("aim")}else if(this.state==="aim")t.arm=d(t.arm,-.5,1.6),(v(Math.atan2(-n.y,Ge.pile-.75-n.x))<.06&&a>.3||a>6)&&this.to("line");else if(this.state==="line")u=Math.atan2(-n.y,Math.max(.12,Ge.pile-.75-n.x)),c.go=.6,t.arm=d(t.arm,-.5,1.6),(n.x>Ge.pile-.98||a>5)&&this.to("square");else if(this.state==="square")(v(-Xa(n.y*1.4,-.35,.35))<.05||a>5)&&this.to("lower");else if(this.state==="lower")t.arm=d(t.arm,Mu,1.2),t.curl=d(t.curl,-.03,1.5),a>1.2&&this.to("scoop");else if(this.state==="scoop")u=-Xa(n.y*2.2,-.4,.4),c.go=.6,t.arm=Mu,(a>6.5||n.x>Ge.pile-.19)&&this.to("lift");else if(this.state==="lift")t.curl=d(t.curl,Es.curl,1.6),c.go=a<.5?.25:0,a>.7&&(t.arm=d(t.arm,r.up.carry,.9)),a>2.4&&(this.carried=this.aboard(),this.slumped=!1,this.to("turnUp"));else if(this.state==="back")u=n.yaw,c.go=-.6,(n.x<Ge.xb+1.15||a>5)&&this.to("turnUp");else if(this.state==="turnUp")t.curl=d(t.curl,Es.curl,1),t.arm=d(t.arm,Es.arm,.8),(v(Math.PI)<.1||a>14)&&this.to("up");else if(this.state==="up"){let g=n.x<Ge.xb+.75&&n.x>-.35;l=g?r.up:Lr,u=p(Math.PI),c.go=g?1:.7,t.arm=d(t.arm,r.up.carry,1),t.curl=d(t.curl,r.up.curl,1),!this.slumped&&n.x<Ge.xb-2.5&&(this.slump(),this.slumped=!0),n.x<Ge.dump+.55&&this.to("tip")}else if(this.state==="tip"){if(t.arm=d(t.arm,.1,1.2),a>.6&&(t.curl=d(t.curl,-1.35,2.6)),a===e&&(this.atTop=this.aboard()),a>2.4){let g=this.aboard();this.loads+=Math.max(0,this.atTop-g),this.to("turnDown"),this.lastTrip=this.trip,this.trip=0}}else this.state==="turnDown"&&(t.arm=d(t.arm,-1.2,1.5),t.curl=d(t.curl,0,2),(v(0)<.1||a>14)&&this.to("down"));return t.step(l,c,u),t.s}};var rw=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*n3(p)+.25*n3(p*2.03+7.)+.125*n3(p*4.1+3.)+.0625*n3(p*8.3+1.);}`;function Gi({color:i=13213802,dark:e=9069112,rough:t=.92,metal:n=0,scale:r=1,strata:a=1,bump:l=1,wet:c=0,depthDark:u=1}={}){let d=new tn({color:16777215,roughness:t,metalness:n});return d.onBeforeCompile=p=>{Object.assign(p.uniforms,{uA:{value:new pt(i)},uB:{value:new pt(e)},uS:{value:r},uSt:{value:a},uBp:{value:l},uW:{value:c},uD:{value:u}}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wp_=instanceMatrix*wp_;
      #endif
      vWp=(modelMatrix*wp_).xyz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;uniform vec3 uA,uB;uniform float uS,uSt,uBp,uW,uD;`+rw).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 q=vWp*uS; float n=fbm(q*2.2), fine=n3(q*34.), st=n3(vec3(q.x*.5,q.y*7.+n*1.6,q.z*.5));
        float k=clamp(n*1.15+st*.32*uSt-.28,0.,1.);
        vec3 c=mix(uB,uA,k); c*=.88+.2*fine; 
        float stain=smoothstep(.52,.78,fbm(vec3(q.x*1.7,q.y*.35,q.z*1.7)+11.)); c*=1.-.34*stain*uSt;
        diffuseColor.rgb*=c*mix(1.,mix(.50,1.,smoothstep(-4.2,-.2,vWp.y)),uD);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness; float pud=uW*smoothstep(.50,.60,fbm(vWp*uS*1.3+5.)); roughnessFactor=mix(roughnessFactor,.24,pud);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {float far_=1./(1.+length(vViewPosition)*.35); float hh=(fbm(vWp*uS*7.)+.3*n3(vWp*uS*46.)*far_)*.011*uBp*(1.-.8*uW*smoothstep(.48,.58,fbm(vWp*uS*1.3+5.))); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
         vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 g=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);
         normal=normalize(abs(dt)*normal-g);}`)},d}var $a=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},Np=i=>()=>(i=i*16807%2147483647,i/2147483647);function Up(i=2048){let e=i,t=i/2,[n,r]=$a(e,t),[a,l]=$a(e,t),[c,u]=$a(e,t),d=Np(9);r.fillStyle="#4a1f17",r.fillRect(0,0,e,t),l.fillStyle="#808080",l.fillRect(0,0,e,t),u.fillStyle="rgb(0,120,0)",u.fillRect(0,0,e,t),r.globalAlpha=.16;for(let D=0;D<900;D++){let T=d()*t,B=d()*9;r.strokeStyle=d()<.5?"#2a0d0a":"#7d3a26",r.lineWidth=1+d()*2.5,r.beginPath(),r.moveTo(0,T),r.bezierCurveTo(e*.3,T+B*3,e*.6,T-B*3,e,T+B),r.stroke()}r.globalAlpha=1;let p=D=>e/2+D*e/2,v=D=>t/2-D*t/2,g=[],_=[];for(let D=0;D<5;D++)_.push([-.72+D*.36,0,.9]);for(let D of[-1,1])for(let T=0;T<4;T++)_.push([-.54+T*.36,D*.47,1]);let M=22;for(let D=0;D<M;D++){let T=(D+.5)/M*Math.PI*2;_.push([Math.cos(T)*1,Math.sin(T)*1.02,0])}let R=D=>{let T=[[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]],[B,F]=_[D],b=2;return _.forEach(([w,H],z)=>{if(z===D)return;let W=(w-B)*b*b,O=H-F,ie=W*(B+w)/2+O*(F+H)/2,G=[];for(let Q=0;Q<T.length;Q++){let ne=T[Q],K=T[(Q+1)%T.length],Me=W*ne[0]+O*ne[1]-ie,ae=W*K[0]+O*K[1]-ie;if(Me<=0&&G.push(ne),Me*ae<0){let me=Me/(Me-ae);G.push([ne[0]+(K[0]-ne[0])*me,ne[1]+(K[1]-ne[1])*me])}}T=G}),T},y=(D,T,B,F,b)=>{D.beginPath(),T.forEach(([w,H],z)=>{let W=p(F+(w-F)*B),O=v(b+(H-b)*B);z?D.lineTo(W,O):D.moveTo(W,O)}),D.closePath()};_.forEach(([D,T,B],F)=>{let b=R(F);g.push(b);let w=8+d()*26;y(r,b,1,D,T),r.fillStyle=`rgba(${92+w},${38+w*.5},${26+w*.3},.45)`,r.fill();for(let H=0;H<7;H++){let z=.93-H*.075;y(l,b,z,D,T),l.strokeStyle=H%2?"#8e8e8e":"#5c5c5c",l.lineWidth=e/420,l.stroke(),y(r,b,z,D,T),r.strokeStyle="rgba(24,6,4,.5)",r.lineWidth=e/700,r.stroke()}y(l,b,.42,D,T),l.fillStyle="#a8a8a8",l.fill()});let x=(D,T)=>{for(let[B,F]of[[r,"#d9ab55"],[l,"#e6e6e6"],[u,"rgb(0,62,255)"]])B.strokeStyle=F,B.lineWidth=T,B.lineJoin="round",D(B)};g.forEach((D,T)=>{let[B,F]=_[T];x(b=>{y(b,D,1,B,F),b.stroke()},e/260)}),_.forEach(([D,T,B])=>{if(!B)return;let F=t*.085,b=p(D),w=v(T);x(H=>{for(let z=-3;z<=3;z++){H.save(),H.translate(b,w),H.rotate(Math.PI/2+z*.42);let W=F*(1.15-Math.abs(z)*.1);H.beginPath(),H.moveTo(0,F*.35),H.bezierCurveTo(F*.34,0,F*.26,-W*.6,0,-W),H.bezierCurveTo(-F*.26,-W*.6,-F*.34,0,0,F*.35),H.stroke(),H.restore()}},e/900)});let L=(D,T)=>{let B=new Ni(D);return B.anisotropy=8,T&&(B.colorSpace=xn),B};return{map:L(n,!0),bumpMap:L(a),metalnessMap:L(c),roughnessMap:L(c)}}function Op(i=.34,e=.172,t=.115){let a=[],l=[],c=[];for(let d=0;d<=40;d++)for(let p=0;p<=96;p++){let v=p/96*Math.PI*2,g=d/40,_=Math.sin(g*Math.PI/2),M=Math.pow(1-Math.pow(_,2.5),.62),R=Math.cos(v),y=Math.sin(v),x=1/Math.pow(Math.pow(Math.abs(R),2.5)+Math.pow(Math.abs(y),2.5),1/2.5),L=R*x*_,D=y*x*_;a.push(L*i,D*e,M*t),l.push(.5+L*.5,.5+D*.5)}for(let d=0;d<40;d++)for(let p=0;p<96;p++){let v=d*97+p,g=v+96+1;c.push(v,g,v+1,g,g+1,v+1)}let u=new qt;return u.setAttribute("position",new wt(a,3)),u.setAttribute("uv",new wt(l,2)),u.setIndex(c),u.computeVertexNormals(),u}var qa=(i={})=>new tn({color:13210943,metalness:.95,roughness:.32,...i});function Bp(){let[i,e]=$a(1024,64),t=Np(4),n=e.createLinearGradient(0,0,0,64);n.addColorStop(0,"#8f6a2c"),n.addColorStop(.45,"#dcb866"),n.addColorStop(1,"#7c5a24"),e.fillStyle=n,e.fillRect(0,0,1024,64);for(let a=0;a<260;a++){e.strokeStyle=`rgba(${t()<.5?"80,50,16":"250,220,140"},${t()*.22})`;let l=t()*64;e.beginPath(),e.moveTo(t()*1024,l),e.lineTo(t()*1024,l),e.stroke()}for(let a of[150,470,800])e.fillStyle="rgba(60,36,10,.65)",e.fillRect(a,0,9,64),e.fillStyle="rgba(255,235,170,.5)",e.fillRect(a+9,0,5,64);let r=new Ni(i);return r.colorSpace=xn,r}function Cc(i=4){let[t,n]=$a(512,512),r=512/i;n.fillStyle="#16284f",n.fillRect(0,0,512,512);for(let l=0;l<i;l++)for(let c=0;c<i;c++){let u=(l+.5)*r,d=(c+.5)*r;n.save(),n.translate(u,d),n.fillStyle=(l+c)%2?"#8c231c":"#16284f",n.beginPath(),n.arc(0,0,r*.44,0,7),n.fill(),n.strokeStyle="#eadfc4",n.lineWidth=r*.035,n.stroke();for(let p=0;p<8;p++)n.rotate(Math.PI/4),n.beginPath(),n.ellipse(0,-r*.22,r*.07,r*.15,0,0,7),n.fillStyle=p%2?"#eadfc4":"#c9472f",n.fill();n.fillStyle="#eadfc4",n.beginPath(),n.arc(0,0,r*.07,0,7),n.fill(),n.restore(),n.fillStyle="#eadfc4";for(let[p,v]of[[-.5,-.5],[.5,.5]])n.beginPath(),n.arc(u+p*r,d+v*r,r*.06,0,7),n.fill()}let a=new Ni(t);return a.wrapS=a.wrapT=ts,a.colorSpace=xn,a}var Qt=(i,e,t=0,n=0,r=0)=>{let a=new Ut(i,e);return a.position.set(t,n,r),a.castShadow=a.receiveShadow=!0,a};function kp(){let i={},e=qa(),t=new tn({color:1906450,roughness:.6,metalness:.3}),n=new tn({color:7237486,roughness:.46,metalness:.85}),r=Bp(),a=new tn({map:r,roughness:.5}),l=new tn({color:2761760,roughness:.95}),c=new tn({map:Cc(3),roughness:.95}),u=i.robot=new ln,d=Qt(Op(),new ds({...Up(),bumpScale:3.2,roughness:1,metalness:1,clearcoat:.55,clearcoatRoughness:.28}),0,0,.012);d.name="shell",u.add(d);let p=[];for(let F=0;F<=90;F++){let b=F/90*Math.PI*2,w=Math.cos(b),H=Math.sin(b),z=1/Math.pow(Math.abs(w)**2.5+Math.abs(H)**2.5,1/2.5);p.push(new X(w*z*.342,H*z*.174,.01))}let v=new Qi(p.slice(0,-1),!0);u.add(Qt(new wr(v,140,.0085,8,!0),e));let g=new Kn(new Vn(.0046,8,6),e,44),_=new Pt;for(let F=0;F<44;F++){let b=v.getPointAt(F/44);_.setPosition(b.x*1.02,b.y*1.03,b.z+.001),g.setMatrixAt(F,_)}u.add(g),u.add(Qt(new gn(.52,.2,.045),t,0,0,-.018)),u.add(Qt(new gn(.24,.15,.03),e,.07,0,-.045)),Vt.hipX.forEach((F,b)=>[-1,1].forEach(w=>{let H=Qt(new An(.033,.036,.05,24),e,F,w*(Vt.hipY[b]-.036),0);u.add(H);let z=Qt(new An(.014,.014,.02,12),t,F,w*(Vt.hipY[b]-.006),0);u.add(z)}));let M=i.face=new ln;M.position.set(.325,0,.03),u.add(M),i.eyes=[];for(let F of[-1,1]){let b=new ln;b.position.set(.018,F*.052,.03);let w=Qt(new Ma(.022,.006,10,28),e);w.rotation.y=Math.PI/2,b.add(w);let H=Qt(new Vn(.021,24,16),new ds({color:660512,roughness:.05,clearcoat:1}));b.add(H);let z=Qt(new Vn(.0075,12,8),new Mr({color:16767370}),.0165,0,.003);b.add(z),M.add(b),i.eyes.push(b)}M.add(Qt(new An(.012,.02,.016,18).rotateX(Math.PI/2),e,.02,0,-.006));let R=i.flame=Qt(new Vn(.0085,10,8).scale(1,1,1.7),new Mr({color:16761438}),.02,0,.014);R.castShadow=!1,M.add(R);let y=i.lamp=new Er(16754253,.55,2.6,1.8);y.position.set(.07,0,.05),M.add(y),zi.forEach((F,b)=>{let w=i["leg"+F]=new ln,H=[];for(let O=0;O<=26;O++){let ie=Math.PI*O/26;H.push([-Vt.legR*Math.sin(ie),-Vt.legR+Vt.legR*Math.cos(ie),ie])}let z=(O,ie,G,Q,ne,K)=>{let Me=[],ae=[],me=[];for(let le=ne;le<=K;le++){let Le=Math.PI*le/26,$e=-Math.sin(Le),qe=Math.cos(Le),Ce=Vt.legR;for(let[rt,Et]of[[O,-G],[O,G],[O+ie,G],[O+ie,-G]])Me.push($e*(Ce+rt),Et,-Ce+qe*(Ce+rt)),ae.push(le/26,Et>0?.85:.15)}for(let le=0;le<K-ne;le++)for(let Le=0;Le<4;Le++){let $e=le*4+Le,qe=le*4+(Le+1)%4;me.push($e,$e+4,qe,qe,$e+4,qe+4)}let ye=(K-ne)*4;me.push(0,1,2,0,2,3,ye,ye+2,ye+1,ye,ye+3,ye+2);let Je=new qt;Je.setAttribute("position",new wt(Me,3)),Je.setAttribute("uv",new wt(ae,2)),Je.setIndex(me);let lt=Je.toNonIndexed();return lt.computeVertexNormals(),Qt(lt,Q)};w.add(z(-.011,.009,.015,a,0,26)),w.add(z(-.002,.009,.013,a,0,26)),w.add(z(.007,.006,.015,l,7,26));for(let O of[4,12,20]){let ie=Math.PI*O/26,G=Qt(new gn(.024,.034,.012),c,-Vt.legR*Math.sin(ie),0,-Vt.legR+Vt.legR*Math.cos(ie));G.rotation.y=-(Math.PI/2-ie),w.add(G)}let W=Qt(new An(.019,.019,.034,20),e);w.add(W)});let x=i.tail=new ln,L=Qt(new An(.008,.011,.34,12),a,-.17,0,-.015);L.rotation.z=Math.PI/2,L.rotation.y=-.088,x.add(L),x.add(Qt(new Vn(.0135,14,10),e,-.335,0,-.03));let D=i.arm=new ln;for(let F of[-1,1]){let b=Qt(new An(.0075,.0075,.33,12),a,.165,F*.113,0);b.rotation.z=Math.PI/2,D.add(b);for(let w of[.06,.13,.2]){let H=Qt(new An(.0105,.0105,.034,12),c,w,F*.113,0);H.rotation.z=Math.PI/2,D.add(H)}}{let F=Qt(new An(.011,.011,.25,14),e);D.add(F)}for(let F of[-1,1])u.add(Qt(new gn(.03,.014,.085),e,.03,F*.128,.035));let T=i.pan=new ln,B=(F,b,w,H,z,W,O=n)=>T.add(Qt(new gn(H,z,W),O,F,b,w));B(.055,0,-.062,.17,.24,.006),B(-.034,0,-.012,.006,.246,.108);for(let F of[-1,1]){let b=new hs([[-.036,-.065],[.115,-.065],[.135,-.05],[.06,.04],[-.036,.042]].map(H=>new Be(...H))),w=Qt(new xa(b,{depth:.006,bevelEnabled:!1}).rotateX(Math.PI/2),n,0,F*.12+.003,0);T.add(w)}B(.137,0,-.0635,.016,.24,.004,e);{let F=Qt(new An(.006,.006,.25,10),e,-.034,0,.043);T.add(F)}return i}var bu=16,Rc=class{constructor(e){this.well=e;let t=this.B=kp(),n=t.robot;e.P.add(n),zi.forEach((r,a)=>{let l=t["leg"+r];l.position.set(Vt.hipX[a%3],(a<3?1:-1)*Vt.hipY[a%3],0),n.add(l)}),t.tail.position.set(-.28,0,0),n.add(t.tail),t.arm.position.set(.03,0,.07),n.add(t.arm),t.pan.position.set(.33,0,0),t.arm.add(t.pan),this.M=new Pt,this.q=new Fn,this.p=new X,this.s=new X,this.size=null}show(e,t=0){let n=this.B,r=n.robot;r.position.set(e[0],e[1],e[2]),r.quaternion.set(e[4],e[5],e[6],e[3]),zi.forEach((c,u)=>{n["leg"+c].rotation.y=e[7+u]}),n.tail.rotation.y=e[13],n.arm.rotation.y=e[14],n.pan.rotation.y=e[15];let a=(e.length-bu)/7,l=this.well.clods;for(let c=0;c<a;c++){let u=bu+7*c,d=.028+.006*Math.sin(c*12.9);this.p.set(e[u],e[u+1],e[u+2]),this.q.set(e[u+4],e[u+5],e[u+6],e[u+3]),this.s.set(d*1.18,d*1.04,d*.92),l.setMatrixAt(c,this.M.compose(this.p,this.q,this.s))}l.count=a,l.instanceMatrix.needsUpdate=!0,n.flame.scale.set(1,1,1+.18*Math.sin(t*17)*Math.sin(t*7.3)),n.lamp.intensity=.5+.08*Math.sin(t*13)*Math.sin(t*5.1),n.eyes.forEach(c=>{let u=t%4.3<.13?.12:1;c.scale.z=u})}},zp=i=>{let e=i.data.qpos,t=new Float64Array(bu+e.length-7-9);for(let n=0;n<7;n++)t[n]=e[n];for(let n=0;n<6;n++)t[7+n]=e[i.qLeg[n]];t[13]=e[i.qTail],t[14]=e[i.qArm],t[15]=e[i.qPan];for(let n=16;n<e.length;n++)t[n]=e[n];return t};var Pc=class extends xr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new gn;e.deleteAttribute("uv");let t=new tn({side:cn}),n=new tn,r=new Er(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let a=new Ut(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Kn(e,n,6),c=new an;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),l.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),l.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),l.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),l.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),l.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),l.setMatrixAt(5,c.matrix),this.add(l);let u=new Ut(e,Ts(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new Ut(e,Ts(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let p=new Ut(e,Ts(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let v=new Ut(e,Ts(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new Ut(e,Ts(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let _=new Ut(e,Ts(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ts(i){return new ba({color:0,emissive:16777215,emissiveIntensity:i})}var Gp=i=>()=>(i=i*16807%2147483647,i/2147483647),ar=Ge.depth,Ya=Ge.xb,Mn=Ge.width/2;function Vp({shadows:i=2048}={}){let e=new xr,t=new ln;t.rotation.x=-Math.PI/2,e.add(t),e.fog=new ta(15257510,13,60);{let re=new Ut(new Vn(90,32,20),new jn({side:cn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){float h=normalize(v).y;vec3 a=vec3(.98,.80,.55),b=vec3(.66,.76,.80),c=vec3(.25,.46,.66);vec3 k=mix(a,b,smoothstep(-.02,.22,h));k=mix(k,c,smoothstep(.18,.8,h));float s=max(0.,dot(normalize(v),normalize(vec3(-7.,9.,6.5))));k+=vec3(1.,.75,.4)*(pow(s,18.)*.25+pow(s,600.)*3.);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));e.add(re)}let n=Gi({color:13608305,dark:9264954,bump:.55}),r=Gi({color:14203271,dark:10254409,bump:.45}),a=Gi({color:6176551,dark:2890770,bump:.4}),l=Gi({color:5914662,dark:2891024,rough:.88,strata:0,bump:1.5,wet:1,scale:1.1,depthDark:0}),c=Gi({color:14267002,dark:11831892,strata:0,depthDark:0,bump:1.6}),u=Gi({color:4994594,dark:2365197,rough:.7,strata:0,bump:1.2,scale:2.2,depthDark:0}),d=Gp(5),p=new Pt,v=new Fn,g=new X,_=new X,M=new pt,R=new Map,y=(re,oe,N,Ue,be,Ze,ce=n,et=0,He=.12)=>{R.has(ce)||R.set(ce,[]),R.get(ce).push([re,oe,N,Ue,be,Ze,et,1-He/2+d()*He])};for(let re=0;re<Ge.n-1;re++){let oe=Ha(re),N=-Mn;for(;N<Mn-.01;){let Ue=.28+d()*.22;Mn-N-Ue<.2&&(Ue=Mn-N),y(re*Ge.run+Ge.run/2+.012,N+Ue/2,oe-.085,Ge.run+.02,Ue-.006,.17,n,0,.2),N+=Ue}y(re*Ge.run+.004,0,oe-.03,.018,Ge.width,.022,r,0,.05)}for(let re=-Mn;re<Mn;re+=.425)for(let oe=-Ge.top;oe<0;oe+=.52)y(oe+.26,re+.2125,-.05,.51,.418,.1,r,0,.16);for(let re of[-1,1])for(let oe=-7;oe<Ge.n;oe+=2){let N=oe<0?0:Ha(Math.min(Ge.n-1,oe)),Ue=oe*Ge.run+Ge.run;y(Ue,re*(Mn+.11),N-.28,Ge.run*2+.004,.22,1,n,0,.12),y(Ue,re*(Mn+.11),N+.24,Ge.run*2+.02,.27,.05,r,0,.08)}let x=4,L=ar/x,D=7,T=L/D,B=.2,F=D*B+.16,b=.46,w=(re,oe,N,Ue,be,Ze,ce,et,He=n)=>{let tt=Math.atan2(Ue,N),U=(pe,Ie,Fe,he,ue,De,V,ge)=>y(re+N*pe+be*Ie,oe+Ue*pe+Ze*Ie,Fe,he,ue,De,V,tt,ge);U(ce/2,-.15,et+L/2,ce,.3,L,He,.03),U(ce/2,.01,et+L-.05,ce,.1,.07,r,.03);let C=F*2+.12,j=Math.max(1,Math.floor(ce/C)),Ee=(ce-j*C)/2;for(let pe=0;pe<j;pe++){let Ie=Ee+(pe+.5)*C;for(let Fe of[-1,1])for(let he=0;he<D;he++){let ue=Ie+Fe*(.16+(D-1-he+.5)*B),De=(he+1)*T;U(ue,b/2,et+De/2,B-.004,b,De,n,.16),U(ue,b+.004,et+De-.014,B,.014,.024,r,.04)}U(Ie,b/2,et+L/2,.32,b,L,n,.06),U(Ie,b+.006,et+L*.4,.17,.02,L*.56,a,0),U(Ie,b+.012,et+L*.7,.23,.03,.03,r,0)}},H=Ya/x,z=1,W=2.5,O=Ya+5.2;for(let re=0;re<x;re++){let oe=-ar+re*L,N=Ya-re*H-.3,Ue=W+re*z;for(let be of[-1,1]){let Ze=Mn+.22,ce=Ue-Ze;ce>.6&&w(N,be>0?Ze:-Ue,0,1,1,0,ce,oe),w(N,be*Ue,1,0,0,-be,O-N,oe),y((N-.32-4.3)/2,be*(Ze-.05+(Ue+z+.9-Ze)/2),oe+L/2-.06,N-.32+4.3,Ue+z+.9-Ze,L,n,0,.02),y((O+4+N)/2,be*(Ue+.32+1.2),oe+L/2-.06,O+4-N,2.4,L,n,0,.02),y(N+(O-N)/2,be*(Ue+z/2+.1),oe+L-.05,O-N,z+.2,.1,r,0,.03),y(N-H/2+.1,be*(Ze+(Ue+z-Ze)/2),oe+L-.05,H+.3,Ue+z-Ze+.1,.1,r,0,.03)}}let ie=(re,oe,N,Ue,be=.2)=>{y(re,oe,N+.06,be*1.5,be*1.5,.12,r),y(re,oe,N+Ue*.5,be,be,Ue-.2,n,0,.08);for(let Ze of[.2,.5,.72])y(re,oe,N+Ue*Ze,be*1.16,be*1.16,.045,r,0,.05);y(re,oe,N+Ue-.14,be*1.5,be*1.5,.07,r),y(re,oe,N+Ue-.07,be*2,be*1.5,.07,n)},G=1.62,Q=O+.2;for(let re=0;re<3;re++){let oe=-ar-.75+re*G,N=3+re*.8,Ue=4+re;for(let be=0;be<=Ue;be++){let Ze=-N+be*N*2/Ue;if(ie(Q,Ze,oe,G-.16),ie(Q+1.5,Ze,oe,G-.16,.18),be<Ue){let ce=Ze+N/Ue,et=N/Ue;for(let He=-5;He<=5;He++){let tt=He/5,U=oe+G-.2-.26*Math.abs(tt)**2.2;y(Q,ce+tt*(et-.14),U,.14,et*.2,.09,r,0,.05)}}}y(Q+.75,0,oe+G-.08,2,N*2+.7,.16,n,0,.03),y(Q-.28,0,oe+G-.02,.12,N*2+.8,.07,r,0,.03);for(let be=-N-.2;be<N+.2;be+=.17)y(Q-.27,be,oe+G-.1,.09,.07,.09,r,0,.1);y(Q+2.6,0,oe+G/2,.3,N*2+3,G,a,0,.02)}y(Q+1.6,0,.55,4.6,9.2,.18,r,0,.02);for(let re=-4.4;re<=4.4;re+=.3)y(Q-.6,re,.72,.09,.17,.22,r,0,.1);for(let re of[-1,1])y(-3.9,re*(Mn+.2+3.6),-.16,7.6,7.2,.2,c,0,0);y(-4.4,0,-.14,5.6,2.8,.2,c,0,0);let ne=W+x*z;for(let re of[-1,1]){y(O/2-1.5,re*(ne+.1),.13,O+5,.24,.3,r,0,.03);for(let oe=-3.6;oe<O+.4;oe+=.42)y(oe,re*(ne+.1),.36,.17,.2,.2,n,0,.12)}for(let[re,oe]of R){let N=new Kn(new gn(1,1,1),re,oe.length);oe.forEach(([Ue,be,Ze,ce,et,He,tt,U],C)=>{v.setFromAxisAngle(g.set(0,0,1),tt),p.compose(new X(Ue,be,Ze),v,_.set(ce,et,He)),N.setMatrixAt(C,p),N.setColorAt(C,M.setRGB(U,U*.99,U*.97))}),N.castShadow=N.receiveShadow=!0,N.frustumCulled=!1,t.add(N)}let K=(re,oe,N,Ue,be,Ze)=>{let ce=new er(re,oe,N,Ue),et=ce.attributes.position;for(let tt=0;tt<et.count;tt++)et.setZ(tt,be(et.getX(tt),et.getY(tt)));ce.computeVertexNormals();let He=new Ut(ce,Ze);return He.receiveShadow=!0,He};for(let[re,oe,N,Ue]of[[-19.6,0,31,80],[10,30+ne+.2,60,60],[10,-30-ne-.2,60,60],[Q+34,0,60,80]]){let be=K(N,Ue,60,60,(Ze,ce)=>.03*Math.sin(Ze*1.3+ce)+.04*Math.sin(ce*.9-Ze*.4)-.035,c);be.position.set(re,oe,-.01),t.add(be)}let Me=(re,oe)=>Math.sin(re*3.1+oe*1.7)*Math.cos(oe*2.7-re*1.1)*.5+Math.sin(re*7.3-oe*5.1)*.25,ae=Ya-.02,me=O+4,ye=K(me-ae,(W+1)*2,260,190,(re,oe)=>{let N=re+(ae+me)/2,Ue=oe,be=Math.abs(Ue)<Mn+.05,Ze=.012*Me(N*1.6,Ue*1.6);if(be&&N<Ge.pile+.3)return Math.abs(Ue)>.155&&N>Ge.pile-.28?.145+.02*Me(N*5,Ue*5):-.006+Math.max(-.012,Ze*.4);let ce=Ge.pile+.3,et=Math.min(1,Math.max(0,(N-ce)/.05));return be?et*.4+Ze*2:.06+.34*Math.min(1,Math.max(0,(N-Ya-.9)/1.8))+Ze*2.6},l);ye.position.set((ae+me)/2,0,-ar),ye.castShadow=!0,t.add(ye);for(let re=0;re<5;re++){let oe=new Ut(new gn(.3,1.5+re%2*.5,.2),n);oe.position.set(Ge.pile+.9+re*.34,re%2?.5:-.4,-ar+.37-re*.012),oe.castShadow=oe.receiveShadow=!0,oe.rotation.z=.03*(re-2),t.add(oe)}let Je=[],lt=(re,oe,N,Ue)=>{let be=Gp(Ue),Ze=Gi({color:7033144,dark:3811868,strata:.3,depthDark:0}),ce=(et,He,tt,U,C)=>{let j=et.clone().addScaledVector(He,tt),Ee=new An(U*.66,U,tt,8),pe=new Ut(Ee,Ze);if(pe.position.copy(et).addScaledVector(He,tt/2),pe.quaternion.setFromUnitVectors(new X(0,1,0),He),pe.castShadow=!0,t.add(pe),C<=0){for(let Fe=0;Fe<150;Fe++){let he=be()*6.283,ue=Math.acos(2*be()-1),De=.95*Math.cbrt(be());Je.push([j.x+De*Math.sin(ue)*Math.cos(he),j.y+De*Math.sin(ue)*Math.sin(he),j.z+De*.62*Math.cos(ue),be(),be()])}return}let Ie=C>2?4:3;for(let Fe=0;Fe<Ie;Fe++){let he=He.clone().add(new X((be()-.5)*1.5,(be()-.5)*1.5,.15+be()*.35)).normalize();ce(j,he,tt*(.62+be()*.2),U*.62,C-1)}};ce(new X(re,oe,-.1),new X(.08,-.05,1).normalize(),N,.24,3)};lt(-5.6,3.4,1.7,21),lt(O-1,-8.9,1.9,77),lt(1.5,9.6,1.7,41);{let re=new qt;re.setAttribute("position",new wt([0,0,0,.06,.11,0,0,.26,0,-.06,.11,0],3)),re.setIndex([0,1,2,0,2,3]),re.computeVertexNormals();let oe=new Kn(re,new tn({color:16777215,side:Wn,roughness:.7}),Je.length),N=new zn;Je.forEach(([Ue,be,Ze,ce,et],He)=>{v.setFromEuler(N.set(ce*6,et*6,ce*9)),p.compose(new X(Ue,be,Ze),v,_.setScalar(.8+et*.7)),oe.setMatrixAt(He,p),oe.setColorAt(He,M.setHSL(.24+ce*.05,.46,.22+et*.16))}),oe.castShadow=oe.receiveShadow=!0,oe.frustumCulled=!1,t.add(oe)}let le=(re,oe,N,Ue,be=0,Ze=1)=>{let ce=new Ut(new Sa(re.map(([et,He])=>new Be(et,He)),36),oe);return ce.rotation.x=Math.PI/2,ce.position.set(N,Ue,be),ce.scale.setScalar(Ze),ce.castShadow=ce.receiveShadow=!0,t.add(ce),ce},Le=[[0,0],[.07,.005],[.125,.05],[.15,.11],[.13,.17],[.07,.205],[.055,.225],[.075,.25],[.085,.255],[.06,.24]],$e=Gi({color:12083770,dark:8206880,strata:.2,depthDark:0});le(Le,qa(),-.75,Mn+.52),le(Le,qa({color:12088115}),-.75,Mn+.52,.235,.72),le(Le,$e,-1.2,Mn+.6,0,1.1),le(Le,$e,-.6,-Mn-.6,0,1.2),le(Le,$e,-1.05,-Mn-.7,0,.8);let qe=new Kn(new er(.4,.5,5,5),new tn({map:Cc(2),side:Wn,roughness:.95}),22);for(let re=0;re<22;re++){let oe=(re+.5)/22,N=-ne+oe*ne*2;v.setFromEuler(new zn(Math.PI/2,-Math.PI/2+(d()-.5)*.5,0,"XYZ")),p.compose(new X(O+0,N,2.46-6*oe*(1-oe)*.62),v,_.setScalar(1)),qe.setMatrixAt(re,p)}qe.castShadow=!0,t.add(qe);{let re=[];for(let oe=0;oe<=60;oe++){let N=oe/60;re.push(new X(O,-ne+N*ne*2,2.72-6*N*(1-N)*.62))}t.add(new Ut(new wr(new Qi(re),80,.008,5),new tn({color:3811868})));for(let oe of[-1,1]){let N=new Ut(new An(.04,.06,2.9,10),new tn({color:5914920,roughness:.9}));N.rotation.x=Math.PI/2,N.position.set(O,oe*ne,1.4),N.castShadow=!0,t.add(N)}}let Ce=[],rt=new ln;for(let re of[-1,1])for(let oe=0;oe<4;oe++){let N=new Ut(new gn(.52,.9,.12),l);N.position.set(-1.75-oe*.62,re*(Mn+1.35),.02),N.receiveShadow=!0,t.add(N),Ce.push(N)}let Et=new Vn(1,8,6).scale(.028,.012,.05),Se=new tn({color:6262586,roughness:.6}),ke=[];for(let re of Ce)for(let oe=0;oe<8;oe++){let N=new ln;for(let Ue=0;Ue<5;Ue++){let be=new Ut(Et,Se),Ze=Ue*2.4;be.position.set(Math.cos(Ze)*.025,Math.sin(Ze)*.025,.03+Ue*.022),be.rotation.set(Math.sin(Ze)*.9,Math.cos(Ze)*.9,0),be.castShadow=!0,N.add(be)}N.position.set(re.position.x-.13+oe%2*.26,re.position.y-.33+Math.floor(oe/2)*.22,.08),N.scale.setScalar(.001),t.add(N),ke.push(N)}let ft=new ps(16765082,3.7);ft.position.set(-9,13,8),ft.target.position.set(5,-2,0),ft.castShadow=!0,ft.shadow.mapSize.set(i,i),Object.assign(ft.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:40}),ft.shadow.bias=-6e-4,ft.shadow.normalBias=.02,e.add(ft,ft.target),e.add(new Ea(11127014,8014374,.72));let xe=new ps(9417948,.42);xe.position.set(8,6,-8),e.add(xe);let Re=420,Ne=new Float32Array(Re*3);for(let re=0;re<Re;re++)Ne[3*re]=-3+d()*15,Ne[3*re+1]=(d()-.5)*6,Ne[3*re+2]=-ar+d()*(ar+1.6);let Ye=new qt;Ye.setAttribute("position",new Rn(Ne,3));let ze=document.createElement("canvas");ze.width=ze.height=32;{let re=ze.getContext("2d"),oe=re.createRadialGradient(16,16,0,16,16,16);oe.addColorStop(0,"rgba(255,255,255,1)"),oe.addColorStop(1,"rgba(255,255,255,0)"),re.fillStyle=oe,re.fillRect(0,0,32,32)}let gt=new oa(Ye,new ls({size:.022,map:new Ni(ze),color:16771520,transparent:!0,opacity:.5,depthWrite:!1}));t.add(gt);let at=new Vn(1,20,14);{let re=at.attributes.position;for(let oe=0;oe<re.count;oe++){let N=re.getX(oe),Ue=re.getY(oe),be=re.getZ(oe),Ze=1+.1*Math.sin(N*4.1+1)*Math.cos(Ue*3.7)+.07*Math.sin(be*7+N*5);re.setXYZ(oe,N*Ze,Ue*Ze,be*Ze)}at.computeVertexNormals()}let yt=new Kn(at,u,Ge.clods);return yt.castShadow=yt.receiveShadow=!0,yt.frustumCulled=!1,t.add(yt),{scene:e,P:t,sun:ft,clods:yt,plants:ke,dust:gt,mud:l,stone:n,count:[...R.values()].reduce((re,oe)=>re+oe.length,0),grow(re){ke.forEach((oe,N)=>{let Ue=Math.min(1,Math.max(0,re-N));oe.scale.setScalar(Math.max(.001,Ue*(1.3+.5*Math.sin(N*7.1))))})},air(re){let oe=Ye.attributes.position;for(let N=0;N<Re;N++)oe.array[3*N+2]+=9e-4*Math.sin(N+re*.3)+4e-4,oe.array[3*N]+=7e-4*Math.cos(N*2.1+re*.2),oe.array[3*N+2]>1.6&&(oe.array[3*N+2]=-ar);oe.needsUpdate=!0}}}function Hp(i,e,{shadows:t=2048,keep:n=!1,ratio:r=1}={}){let a=new xc({antialias:!0,preserveDrawingBuffer:n,powerPreference:"high-performance"});a.setPixelRatio(r),a.setSize(i,e),a.shadowMap.enabled=!0,a.shadowMap.type=Tr,a.toneMapping=Pa,a.toneMappingExposure=1;let l=Vp({shadows:t}),c=new Rc(l),u=new Ms(a);l.scene.environment=u.fromScene(new Pc,.04).texture,l.scene.environmentIntensity=.32;let d=new Tn(42,i/e,.03,160);return{rd:a,well:l,view:c,cam:d,look(p,v){d.position.set(p[0],p[2],-p[1]),d.lookAt(v[0],v[2],-v[1])},draw(){a.render(l.scene,d)}}}var Ht=i=>document.querySelector(i),Rs=(i,e,t)=>Math.min(t,Math.max(e,i)),Wp=(i,e,t)=>i+(e-i)*t,sw={down:"Going down. 26 steps.",aim:"Finding the cut in the mud",line:"Walking to the cut",square:"Squaring up",lower:"Lowering the pan",scoop:"Pushing into the mud",lift:"Tipping the pan back so nothing falls out",back:"Backing off",turnUp:"Turning round",up:"Climbing with a full pan",tip:"Tipping it out on the garden",turnDown:"Turning round"},bn=Hp(innerWidth,innerHeight,{ratio:Math.min(devicePixelRatio,1.5)});Ht("#view").append(bn.rd.domElement);addEventListener("resize",()=>{bn.rd.setSize(innerWidth,innerHeight),bn.cam.aspect=innerWidth/innerHeight,bn.cam.updateProjectionMatrix()});var[aw,Eu]=await Promise.all([vd({locateFile:i=>i.endsWith(".wasm")?"mujoco.wasm":i}),fetch("data/brains.json").then(i=>i.json())]),or=Eu.gens,ow={up:Ec(Eu.up),down:Ec(Eu.down)},Zp=.85,vn,_n,Dc="work",Fr=or.length-1,Za=1,As="follow",Tu=0,lw=0,Ja=0,Cu=null,Vi=0,Jp=i=>{let e=vn;vn=new Tc(aw,Ip({world:Lp(),robot:i,clods:Dp(),mu:Zp})),e&&e.free()};function Ka(){Dc="work",Jp({x:-1.2,z:.23}),_n=new Ac(vn,ow),_n.slump(),document.body.dataset.mode="work"}function Qa(i){Dc="learn",Fr=i;let e=cw(i);Jp({x:Ge.xb+1,z:.23-Ge.depth,yaw:Math.PI,load:.75}),vn.arm=e.carry,vn.curl=e.curl,Cu={G:e,t:0,best:0},Vi=0,_n=null,document.body.dataset.mode="learn",hw()}var cw=i=>{let e=or[i].x.slice();return Ec(e.length<15?e.concat(0):e)};function hw(){let i=or[Fr];Ht("#gnum").textContent=i.name,Ht("#gnote").textContent=i.note||"",Ht("#gen").value=Fr,Ht("#chart").querySelectorAll("i").forEach((e,t)=>e.classList.toggle("on",t===Fr))}Ht("#gen").max=or.length-1;Ht("#chart").innerHTML=or.map((i,e)=>`<i style="height:${6+94*i.steps/26}%" title="${i.name}: ${i.steps} steps" data-i="${e}"></i>`).join("");Ht("#chart").onclick=i=>i.target.dataset.i&&Qa(+i.target.dataset.i);Ht("#gen").oninput=i=>Qa(+i.target.value);Ht("#bWork").onclick=Ka;Ht("#bLearn").onclick=()=>Qa(0);Ht("#speed").onclick=()=>{Za=Za===1?2:Za===2?4:1,Ht("#speed").textContent=Za+"\xD7 speed"};for(let i of document.querySelectorAll("[data-cam]"))i.onclick=()=>{As=i.dataset.cam,document.querySelectorAll("[data-cam]").forEach(e=>e.setAttribute("aria-pressed",e===i)),$n=null};var Dr=!1;Ht("#rain").onclick=()=>{Dr=!Dr,Ht("#rain").setAttribute("aria-pressed",Dr);let i=vn.model.geom_friction,e=Dr?.5:2;for(let t=0;t<i.length;t+=3)i[t]*=e;Zp=Dr?.425:.85,Fc.visible=Dr};Ht("#push").onclick=()=>Ru((Math.random()<.5?-1:1)*1.5,.5);Ht("#about").onclick=()=>Ht("#info").showModal();Ht("#info").onclick=i=>{(i.target.id==="info"||i.target.dataset.x!==void 0)&&Ht("#info").close()};function Ru(i,e=.4){let t=vn.data.qvel;t[1]+=i,t[2]+=e,t[3]+=-i*1.6,jp(.3,180)}var Pu=700,Kp=new Float32Array(Pu*6),Iu=new qt;Iu.setAttribute("position",new Rn(Kp,3));var Fc=new aa(Iu,new os({color:13623530,transparent:!0,opacity:.35}));Fc.visible=!1;Fc.frustumCulled=!1;bn.well.P.add(Fc);var uw=Array.from({length:Pu},()=>[Math.random()*16-4,Math.random()*9-4.5,Math.random()*7-4]),Xn=null,dw=()=>{Xn||(Xn=new AudioContext),Xn.resume()};addEventListener("pointerdown",dw,{once:!0});function jp(i,e=900){if(!Xn||Cs)return;let t=Xn.currentTime,n=Xn.createOscillator(),r=Xn.createGain();n.type="triangle",n.frequency.setValueAtTime(e*(.85+Math.random()*.3),t),n.frequency.exponentialRampToValueAtTime(e*.35,t+.05),r.gain.setValueAtTime(i*.12,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.07),n.connect(r).connect(Xn.destination),n.start(t),n.stop(t+.08)}function fw(){if(!Xn||Cs)return;let i=Xn.currentTime;[1180,1770,2960].forEach((e,t)=>{let n=Xn.createOscillator(),r=Xn.createGain();n.frequency.value=e,r.gain.setValueAtTime(.05/(t+1),i),r.gain.exponentialRampToValueAtTime(1e-4,i+1.6),n.connect(r).connect(Xn.destination),n.start(i),n.stop(i+1.7)})}var Cs=!1;Ht("#mute").onclick=()=>{Cs=!Cs,Ht("#mute").setAttribute("aria-pressed",Cs),Ht("#mute").textContent=Cs?"Sound off":"Sound on"};var $n=null,hi=null,Au=1,ja=bn.rd.domElement,ui=[3,-2,1],wu=[0,0,0],Xp=new Ra;ja.onpointerdown=i=>{hi=[i.clientX,i.clientY,0],ja.setPointerCapture(i.pointerId)};ja.onpointermove=i=>{if(!hi)return;let e=i.clientX-hi[0],t=i.clientY-hi[1];if(hi[2]+=Math.abs(e)+Math.abs(t),hi[2]>6){if(!$n){let n=vn.s;$n=[Math.atan2(ui[1]-n.y,ui[0]-n.x),.45,Math.hypot(ui[0]-n.x,ui[1]-n.y,ui[2]-n.z)]}$n[0]-=e*.006,$n[1]=Rs($n[1]+t*.005,-.1,1.4)}hi[0]=i.clientX,hi[1]=i.clientY};ja.onpointerup=i=>{hi&&hi[2]<6&&(Xp.setFromCamera(new Be(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),bn.cam),Xp.intersectObject(bn.view.B.robot,!0).length&&Ru((Math.random()<.5?-1:1)*1.7,.6)),hi=null};ja.addEventListener("wheel",i=>{i.preventDefault(),Au=Rs(Au*(1+i.deltaY*.001),.45,2.6),$n&&($n[2]=Rs($n[2]*(1+i.deltaY*.001),.6,12))},{passive:!1});function pw(i){let e=vn.s,t=Math.cos(e.yaw),n=Math.sin(e.yaw),r,a,l=2.4;if($n){let[u,d,p]=$n;a=[e.x,e.y,e.z+.05],r=[e.x+Math.cos(u)*Math.cos(d)*p,e.y+Math.sin(u)*Math.cos(d)*p,e.z+Math.sin(d)*p],l=9}else if(As==="eye"){r=[e.x+t*.4,e.y+n*.4,e.z+.17];let u=Math.sin(e.pitch);a=[e.x+t*2,e.y+n*2,e.z+.06-u*1.6],l=14}else if(As==="wide")r=[12.2,-2.1,-1.5],a=[e.x*.55+1.6,e.y*.3,e.z*.7-.4],l=2;else{let u=Math.cos(e.yaw)<0,d=1.75*Au*(innerWidth<innerHeight?1.5:1);r=[e.x+(u?-.55:.95)*d,e.y-.82*d,e.z+(u?.55:.42)*d],r[1]=Rs(r[1],-1.5,1.5),a=[e.x+(u?-.1:.12),e.y*.6,e.z+.02]}let c=1-Math.exp(-l*i);for(let u=0;u<3;u++)ui[u]=Wp(ui[u],r[u],c),wu[u]=Wp(wu[u],a[u],Math.min(1,c*2));As!=="wide"&&(ui[2]=Math.max(ui[2],Su(ui[0])+.12)),bn.cam.fov=As==="eye"&&!$n?74:As==="wide"&&!$n?46:40,bn.cam.updateProjectionMatrix(),bn.look(ui,wu)}var mw=i=>Rs(Math.round((Ge.xb+.3-i)/Ge.run),0,26),$p=0,qp="";function Qp(){if(Tu+=.016,Dc==="work")if(_n.tick(.016),_n.state!==qp&&(_n.state==="turnDown"&&(lw+=_n.atTop||0,fw()),qp=_n.state),vn.s.up<.1){if(Ja+=.016,Ja>2.2){Ja=0;let t=_n.loads;Ka(),_n.loads=t}}else Ja=0;else{let t=Cu;if(t.t+=.016,Vi)vn.step(Lr,{go:0,turn:0},vn.s.yaw),t.after=(t.after||0)+.016,t.after>2.4&&(Fr<or.length-1&&Vi!==2||Fr<or.length-1&&gw?Qa(Math.min(or.length-1,Fr+1)):t.after>4&&Ka());else{let n=vn.step(t.G,{go:t.t>.5?1:0,turn:0},Math.PI-Math.cos(Math.PI)*0+Rs(vn.s.y*1.1,-.5,.5));t.best=Math.max(t.best,mw(n.x)),n.up<.1?Vi=1:n.x<-.9?Vi=2:t.t>45&&(Vi=3)}}let e=Math.floor(vn.s.x/Ge.run);e!==$p&&($p=e,jp(.8))}var gw=!0;function _w(){let i=vn.s;if(Dc==="work")Ht("#state").textContent=Ja?"On its back. Setting it upright\u2026":sw[_n.state],Ht("#count").textContent=Math.max(0,_n.aboard())&&_n.state!=="scoop"?`${_n.aboard()} lumps in the pan`:"",Ht("#mudkg").textContent=(_n.loads*.1).toFixed(1);else{let e=Cu;Ht("#state").textContent=Vi===1?`Toppled after ${e.best} step${e.best===1?"":"s"}`:Vi===2?"Reached the top":Vi===3?`Stuck on step ${e.best}`:`Step ${e.best} of 26`,Ht("#count").textContent=""}}Ka();document.body.classList.add("ready");var Yp=performance.now(),Ic=0,Lc=0,vw=0;function em(i){requestAnimationFrame(em);let e=Math.min(.1,(i-Yp)/1e3);Yp=i,Ic+=e*Za;let t=0;for(;Ic>.016&&t<10;)Qp(),Ic-=.016,t++;if(t===10&&(Ic=0),bn.view.show(zp(vn),Tu),bn.well.grow(6+(_n?_n.loads*.9:0)),bn.well.air(Tu),Dr){for(let n=0;n<Pu;n++){let r=uw[n];r[2]-=e*7,r[2]<Su(r[0])-.1&&(r[2]=3),Kp.set([r[0],r[1],r[2],r[0]+.01,r[1],r[2]+.14],n*6)}Iu.attributes.position.needsUpdate=!0}pw(e),bn.draw(),++vw%6===0&&_w(),e>.04?++Lc===60&&(bn.rd.setPixelRatio(Math.max(.75,bn.rd.getPixelRatio()*.75)),Lc=0):Lc=Math.max(0,Lc-1)}requestAnimationFrame(em);window.__m={get sim(){return vn},get job(){return _n},work:Ka,learn:Qa,push:Ru,phys:Qp};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
