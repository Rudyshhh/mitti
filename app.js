var ky=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",s=typeof process=="object"&&process.versions?.node&&process.type!="renderer",a=!n&&!s&&!r;if(s){let{createRequire:o}=await import("module");var l=o(import.meta.url)}var u=[],h="./this.program",f=(o,c)=>{throw c},m=import.meta.url,g="";function _(o){return t.locateFile?t.locateFile(o,g):g+o}var S,A;if(s){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var y=process.versions.node,x=y.split(".").slice(0,3);if(x=x[0]*1e4+x[1]*100+x[2].split("-")[0]*1,x<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+y+")");var P=l("fs");m.startsWith("file:")&&(g=l("path").dirname(l("url").fileURLToPath(m))+"/"),A=c=>{c=V(c)?new URL(c):c;var d=P.readFileSync(c);return w(Buffer.isBuffer(d)),d},S=async(c,d=!0)=>{c=V(c)?new URL(c):c;var p=P.readFileSync(c,d?void 0:"utf8");return w(d?Buffer.isBuffer(p):typeof p=="string"),p},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),f=(c,d)=>{throw process.exitCode=c,d}}else if(a){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{g=new URL(".",m).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(A=o=>{var c=new XMLHttpRequest;return c.open("GET",o,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),S=async o=>{if(V(o))return new Promise((d,p)=>{var v=new XMLHttpRequest;v.open("GET",o,!0),v.responseType="arraybuffer",v.onload=()=>{if(v.status==200||v.status==0&&v.response){d(v.response);return}p(v.status)},v.onerror=p,v.send(null)});var c=await fetch(o,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw new Error(c.status+" : "+c.url)}}else throw new Error("environment detection error");var I=console.log.bind(console),T=console.error.bind(console);w(!a,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var F;typeof WebAssembly!="object"&&T("no native wasm support detected");var D=!1,M;function w(o,c){o||le("Assertion failed"+(c?": "+c:""))}var V=o=>o.startsWith("file://");function z(){var o=Iu();w((o&3)==0),o==0&&(o+=4),ke[o>>2]=34821223,ke[o+4>>2]=2310721022,ke[0]=1668509029}function X(){if(!D){var o=Iu();o==0&&(o+=4);var c=ke[o>>2],d=ke[o+4>>2];(c!=34821223||d!=2310721022)&&le(`Stack overflow! Stack cookie has been overwritten at ${Be(o)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Be(d)} ${Be(c)}`),ke[0]!=1668509029&&le("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class B extends Error{}class ie extends B{}class G extends B{constructor(c){super(c),this.excPtr=c;let d=Af(c);this.name=d[0],this.message=d[1]}}var Q=!0;(()=>{var o=new Int16Array(1),c=new Int8Array(o.buffer);if(o[0]=25459,c[0]!==115||c[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function ne(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,set(){le(`Attempt to set \`Module.${o}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function J(o){return()=>w(!1,`call to '${o}' via reference taken before Wasm module initialization`)}function Me(o){Object.getOwnPropertyDescriptor(t,o)&&le(`\`Module.${o}\` was supplied but \`${o}\` not included in INCOMING_MODULE_JS_API`)}function oe(o){return o==="FS_createPath"||o==="FS_createDataFile"||o==="FS_createPreloadedFile"||o==="FS_unlink"||o==="addRunDependency"||o==="FS_createLazyFile"||o==="FS_createDevice"||o==="removeRunDependency"}function me(o,c){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,o)&&Object.defineProperty(globalThis,o,{configurable:!0,get(){c()}})}function ye(o,c){me(o,()=>{st(`\`${o}\` is not longer defined by emscripten. ${c}`)})}ye("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),ye("asm","Please use wasmExports instead");function Ze(o){me(o,()=>{var c=`\`${o}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,d=o;d.startsWith("_")||(d="$"+o),c+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${d}')`,oe(o)&&(c+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),st(c)}),ct(o)}function ct(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,get(){var c=`'${o}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;oe(o)&&(c+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),le(c)}})}var ce,Le,$e,qe,Re,rt,Rt,Se,ke,pt,xe,Ce,Ue,Ye=!1;function ze(){var o=$e.buffer;qe=new Int8Array(o),rt=new Int16Array(o),Re=new Uint8Array(o),Rt=new Uint16Array(o),Se=new Int32Array(o),ke=new Uint32Array(o),pt=new Float32Array(o),xe=new Float64Array(o),Ce=new BigInt64Array(o),Ue=new BigUint64Array(o)}w(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function _t(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)ge(t.preRun.shift());ne("preRun"),ue(H)}function ot(){w(!Ye),Ye=!0,X(),!t.noFSInit&&!E.initialized&&E.init(),se.init(),Br.__wasm_call_ctors(),E.ignorePermissions=!1}function xt(){if(X(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Ne(t.postRun.shift());ne("postRun"),ue(he)}var re=0,ae=null,U={},Oe=null;function be(o){re++,t.monitorRunDependencies?.(re),o?(w(!U[o]),U[o]=1,Oe===null&&typeof setInterval<"u"&&(Oe=setInterval(()=>{if(D){clearInterval(Oe),Oe=null;return}var c=!1;for(var d in U)c||(c=!0,T("still waiting on run dependencies:")),T(`dependency: ${d}`);c&&T("(end of list)")},1e4))):T("warning: run dependency added without ID")}function Ke(o){if(re--,t.monitorRunDependencies?.(re),o?(w(U[o]),delete U[o]):T("warning: run dependency removed without ID"),re==0&&(Oe!==null&&(clearInterval(Oe),Oe=null),ae)){var c=ae;ae=null,c()}}function le(o){t.onAbort?.(o),o="Aborted("+o+")",T(o),D=!0;var c=new WebAssembly.RuntimeError(o);throw Le?.(c),c}function et(o,c){return(...d)=>{w(Ye,`native function \`${o}\` called before runtime initialization`);var p=Br[o];return w(p,`exported native function \`${o}\` not found`),w(d.length<=c,`native function \`${o}\` called with ${d.length} args but expects ${c}`),p(...d)}}var He;function tt(){return t.locateFile?_("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function O(o){if(o==He&&F)return new Uint8Array(F);if(A)return A(o);throw"both async and sync fetching of the wasm failed"}async function C(o){if(!F)try{var c=await S(o);return new Uint8Array(c)}catch{}return O(o)}async function j(o,c){try{var d=await C(o),p=await WebAssembly.instantiate(d,c);return p}catch(v){T(`failed to asynchronously prepare wasm: ${v}`),V(He)&&T(`warning: Loading from a file URI (${He}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),le(v)}}async function Te(o,c,d){if(!o&&typeof WebAssembly.instantiateStreaming=="function"&&!V(c)&&!s)try{var p=fetch(c,{credentials:"same-origin"}),v=await WebAssembly.instantiateStreaming(p,d);return v}catch(b){T(`wasm streaming compile failed: ${b}`),T("falling back to ArrayBuffer instantiation")}return j(c,d)}function pe(){return{env:kf,wasi_snapshot_preview1:kf}}async function Ie(){function o(R,L){return Br=R.exports,$e=Br.memory,w($e,"memory not found in wasm exports"),ze(),Qa=Br.__indirect_function_table,w(Qa,"table not found in wasm exports"),$_(Br),Ke("wasm-instantiate"),Br}be("wasm-instantiate");var c=t;function d(R){return w(t===c,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),c=null,o(R.instance)}var p=pe();if(t.instantiateWasm)return new Promise((R,L)=>{try{t.instantiateWasm(p,(k,Y)=>{R(o(k,Y))})}catch(k){T(`Module.instantiateWasm callback failed with error: ${k}`),L(k)}});He??=tt();var v=await Te(F,He,p),b=d(v);return b}class Fe{name="ExitStatus";constructor(c){this.message=`Program terminated with exit(${c})`,this.status=c}}var ue=o=>{for(;o.length>0;)o.shift()(t)},he=[],Ne=o=>he.push(o),H=[],ge=o=>H.push(o),de=!0,Be=o=>(w(typeof o=="number"),o>>>=0,"0x"+o.toString(16).padStart(8,"0")),K=o=>Nf(o),Z=()=>Ff(),st=o=>{st.shown||={},st.shown[o]||(st.shown[o]=1,s&&(o="warning: "+o),T(o))},St=typeof TextDecoder<"u"?new TextDecoder:void 0,Ee=(o,c=0,d=NaN)=>{for(var p=c+d,v=c;o[v]&&!(v>=p);)++v;if(v-c>16&&o.buffer&&St)return St.decode(o.subarray(c,v));for(var b="";c<v;){var R=o[c++];if(!(R&128)){b+=String.fromCharCode(R);continue}var L=o[c++]&63;if((R&224)==192){b+=String.fromCharCode((R&31)<<6|L);continue}var k=o[c++]&63;if((R&240)==224?R=(R&15)<<12|L<<6|k:((R&248)!=240&&st("Invalid UTF-8 leading byte "+Be(R)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),R=(R&7)<<18|L<<12|k<<6|o[c++]&63),R<65536)b+=String.fromCharCode(R);else{var Y=R-65536;b+=String.fromCharCode(55296|Y>>10,56320|Y&1023)}}return b},at=(o,c)=>(w(typeof o=="number",`UTF8ToString expects a number (got ${typeof o})`),o?Ee(Re,o,c):""),Mt=(o,c,d,p)=>le(`Assertion failed: ${at(o)}, at: `+[c?at(c):"unknown filename",d,p?at(p):"unknown function"]),Ve=[],Ut=0,un=o=>{var c=new fs(o);return c.get_caught()||(c.set_caught(!0),Ut--),c.set_rethrown(!1),Ve.push(c),sc(o),Bf(o)},wi=()=>{if(!Ve.length)return 0;var o=Ve[Ve.length-1];return sc(o.excPtr),o.excPtr},ri=0,fo=()=>{Ae(0,0),w(Ve.length>0);var o=Ve.pop();Lu(o.excPtr),ri=0};class fs{constructor(c){this.excPtr=c,this.ptr=c-24}set_type(c){ke[this.ptr+4>>2]=c}get_type(){return ke[this.ptr+4>>2]}set_destructor(c){ke[this.ptr+8>>2]=c}get_destructor(){return ke[this.ptr+8>>2]}set_caught(c){c=c?1:0,qe[this.ptr+12]=c}get_caught(){return qe[this.ptr+12]!=0}set_rethrown(c){c=c?1:0,qe[this.ptr+13]=c}get_rethrown(){return qe[this.ptr+13]!=0}init(c,d){this.set_adjusted_ptr(0),this.set_type(c),this.set_destructor(d)}set_adjusted_ptr(c){ke[this.ptr+16>>2]=c}get_adjusted_ptr(){return ke[this.ptr+16>>2]}}var Nr=o=>If(o),ps=o=>{var c=ri?.excPtr;if(!c)return Nr(0),0;var d=new fs(c);d.set_adjusted_ptr(c);var p=d.get_type();if(!p)return Nr(0),c;for(var v of o){if(v===0||v===p)break;var b=d.ptr+16;if(Of(v,p,b))return Nr(v),c}return Nr(p),c},zi=()=>ps([]),po=o=>ps([o]),Ga=(o,c)=>ps([o,c]),mo=()=>{var o=Ve.pop();o||le("no exception to throw");var c=o.excPtr;throw o.get_rethrown()||(Ve.push(o),o.set_rethrown(!0),o.set_caught(!1),Ut++),ri=new G(c),ri},ms=o=>{if(o){var c=new fs(o);Ve.push(c),c.set_rethrown(!0),mo()}},Va=(o,c,d)=>{var p=new fs(o);throw p.init(c,d),ri=new G(o),Ut++,ri},Ha=()=>Ut,Dr=o=>{throw ri||(ri=new G(o)),ri},zt={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var c=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return c.exec(o).slice(1)},normalizeArray:(o,c)=>{for(var d=0,p=o.length-1;p>=0;p--){var v=o[p];v==="."?o.splice(p,1):v===".."?(o.splice(p,1),d++):d&&(o.splice(p,1),d--)}if(c)for(;d;d--)o.unshift("..");return o},normalize:o=>{var c=zt.isAbs(o),d=o.slice(-1)==="/";return o=zt.normalizeArray(o.split("/").filter(p=>!!p),!c).join("/"),!o&&!c&&(o="."),o&&d&&(o+="/"),(c?"/":"")+o},dirname:o=>{var c=zt.splitPath(o),d=c[0],p=c[1];return!d&&!p?".":(p&&(p=p.slice(0,-1)),d+p)},basename:o=>o&&o.match(/([^\/]+|\/)\/*$/)[1],join:(...o)=>zt.normalize(o.join("/")),join2:(o,c)=>zt.normalize(o+"/"+c)},Wa=()=>{if(s){var o=l("crypto");return c=>o.randomFillSync(c)}return c=>crypto.getRandomValues(c)},go=o=>{(go=Wa())(o)},hr={resolve:(...o)=>{for(var c="",d=!1,p=o.length-1;p>=-1&&!d;p--){var v=p>=0?o[p]:E.cwd();if(typeof v!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!v)return"";c=v+"/"+c,d=zt.isAbs(v)}return c=zt.normalizeArray(c.split("/").filter(b=>!!b),!d).join("/"),(d?"/":"")+c||"."},relative:(o,c)=>{o=hr.resolve(o).slice(1),c=hr.resolve(c).slice(1);function d(Y){for(var te=0;te<Y.length&&Y[te]==="";te++);for(var fe=Y.length-1;fe>=0&&Y[fe]==="";fe--);return te>fe?[]:Y.slice(te,fe-te+1)}for(var p=d(o.split("/")),v=d(c.split("/")),b=Math.min(p.length,v.length),R=b,L=0;L<b;L++)if(p[L]!==v[L]){R=L;break}for(var k=[],L=R;L<p.length;L++)k.push("..");return k=k.concat(v.slice(R)),k.join("/")}},_o=[],dr=o=>{for(var c=0,d=0;d<o.length;++d){var p=o.charCodeAt(d);p<=127?c++:p<=2047?c+=2:p>=55296&&p<=57343?(c+=4,++d):c+=3}return c},vo=(o,c,d,p)=>{if(w(typeof o=="string",`stringToUTF8Array expects a string (got ${typeof o})`),!(p>0))return 0;for(var v=d,b=d+p-1,R=0;R<o.length;++R){var L=o.codePointAt(R);if(L<=127){if(d>=b)break;c[d++]=L}else if(L<=2047){if(d+1>=b)break;c[d++]=192|L>>6,c[d++]=128|L&63}else if(L<=65535){if(d+2>=b)break;c[d++]=224|L>>12,c[d++]=128|L>>6&63,c[d++]=128|L&63}else{if(d+3>=b)break;L>1114111&&st("Invalid Unicode code point "+Be(L)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),c[d++]=240|L>>18,c[d++]=128|L>>12&63,c[d++]=128|L>>6&63,c[d++]=128|L&63,R++}}return c[d]=0,d-v},N=(o,c,d)=>{var p=d>0?d:dr(o)+1,v=new Array(p),b=vo(o,v,0,v.length);return c&&(v.length=b),v},$=()=>{if(!_o.length){var o=null;if(s){var c=256,d=Buffer.alloc(c),p=0,v=process.stdin.fd;try{p=P.readSync(v,d,0,c)}catch(b){if(b.toString().includes("EOF"))p=0;else throw b}p>0&&(o=d.slice(0,p).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;_o=N(o,!0)}return _o.shift()},se={ttys:[],init(){},shutdown(){},register(o,c){se.ttys[o]={input:[],output:[],ops:c},E.registerDevice(o,se.stream_ops)},stream_ops:{open(o){var c=se.ttys[o.node.rdev];if(!c)throw new E.ErrnoError(43);o.tty=c,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,c,d,p,v){if(!o.tty||!o.tty.ops.get_char)throw new E.ErrnoError(60);for(var b=0,R=0;R<p;R++){var L;try{L=o.tty.ops.get_char(o.tty)}catch{throw new E.ErrnoError(29)}if(L===void 0&&b===0)throw new E.ErrnoError(6);if(L==null)break;b++,c[d+R]=L}return b&&(o.node.atime=Date.now()),b},write(o,c,d,p,v){if(!o.tty||!o.tty.ops.put_char)throw new E.ErrnoError(60);try{for(var b=0;b<p;b++)o.tty.ops.put_char(o.tty,c[d+b])}catch{throw new E.ErrnoError(29)}return p&&(o.node.mtime=o.node.ctime=Date.now()),b}},default_tty_ops:{get_char(o){return $()},put_char(o,c){c===null||c===10?(I(Ee(o.output)),o.output=[]):c!=0&&o.output.push(c)},fsync(o){o.output?.length>0&&(I(Ee(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,c,d){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,c){c===null||c===10?(T(Ee(o.output)),o.output=[]):c!=0&&o.output.push(c)},fsync(o){o.output?.length>0&&(T(Ee(o.output)),o.output=[])}}},ee=o=>{le("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},q={ops_table:null,mount(o){return q.createNode(null,"/",16895,0)},createNode(o,c,d,p){if(E.isBlkdev(d)||E.isFIFO(d))throw new E.ErrnoError(63);q.ops_table||={dir:{node:{getattr:q.node_ops.getattr,setattr:q.node_ops.setattr,lookup:q.node_ops.lookup,mknod:q.node_ops.mknod,rename:q.node_ops.rename,unlink:q.node_ops.unlink,rmdir:q.node_ops.rmdir,readdir:q.node_ops.readdir,symlink:q.node_ops.symlink},stream:{llseek:q.stream_ops.llseek}},file:{node:{getattr:q.node_ops.getattr,setattr:q.node_ops.setattr},stream:{llseek:q.stream_ops.llseek,read:q.stream_ops.read,write:q.stream_ops.write,mmap:q.stream_ops.mmap,msync:q.stream_ops.msync}},link:{node:{getattr:q.node_ops.getattr,setattr:q.node_ops.setattr,readlink:q.node_ops.readlink},stream:{}},chrdev:{node:{getattr:q.node_ops.getattr,setattr:q.node_ops.setattr},stream:E.chrdev_stream_ops}};var v=E.createNode(o,c,d,p);return E.isDir(v.mode)?(v.node_ops=q.ops_table.dir.node,v.stream_ops=q.ops_table.dir.stream,v.contents={}):E.isFile(v.mode)?(v.node_ops=q.ops_table.file.node,v.stream_ops=q.ops_table.file.stream,v.usedBytes=0,v.contents=null):E.isLink(v.mode)?(v.node_ops=q.ops_table.link.node,v.stream_ops=q.ops_table.link.stream):E.isChrdev(v.mode)&&(v.node_ops=q.ops_table.chrdev.node,v.stream_ops=q.ops_table.chrdev.stream),v.atime=v.mtime=v.ctime=Date.now(),o&&(o.contents[c]=v,o.atime=o.mtime=o.ctime=v.atime),v},getFileDataAsTypedArray(o){return o.contents?o.contents.subarray?o.contents.subarray(0,o.usedBytes):new Uint8Array(o.contents):new Uint8Array(0)},expandFileStorage(o,c){var d=o.contents?o.contents.length:0;if(!(d>=c)){var p=1024*1024;c=Math.max(c,d*(d<p?2:1.125)>>>0),d!=0&&(c=Math.max(c,256));var v=o.contents;o.contents=new Uint8Array(c),o.usedBytes>0&&o.contents.set(v.subarray(0,o.usedBytes),0)}},resizeFileStorage(o,c){if(o.usedBytes!=c)if(c==0)o.contents=null,o.usedBytes=0;else{var d=o.contents;o.contents=new Uint8Array(c),d&&o.contents.set(d.subarray(0,Math.min(c,o.usedBytes))),o.usedBytes=c}},node_ops:{getattr(o){var c={};return c.dev=E.isChrdev(o.mode)?o.id:1,c.ino=o.id,c.mode=o.mode,c.nlink=1,c.uid=0,c.gid=0,c.rdev=o.rdev,E.isDir(o.mode)?c.size=4096:E.isFile(o.mode)?c.size=o.usedBytes:E.isLink(o.mode)?c.size=o.link.length:c.size=0,c.atime=new Date(o.atime),c.mtime=new Date(o.mtime),c.ctime=new Date(o.ctime),c.blksize=4096,c.blocks=Math.ceil(c.size/c.blksize),c},setattr(o,c){for(let d of["mode","atime","mtime","ctime"])c[d]!=null&&(o[d]=c[d]);c.size!==void 0&&q.resizeFileStorage(o,c.size)},lookup(o,c){throw new E.ErrnoError(44)},mknod(o,c,d,p){return q.createNode(o,c,d,p)},rename(o,c,d){var p;try{p=E.lookupNode(c,d)}catch{}if(p){if(E.isDir(o.mode))for(var v in p.contents)throw new E.ErrnoError(55);E.hashRemoveNode(p)}delete o.parent.contents[o.name],c.contents[d]=o,o.name=d,c.ctime=c.mtime=o.parent.ctime=o.parent.mtime=Date.now()},unlink(o,c){delete o.contents[c],o.ctime=o.mtime=Date.now()},rmdir(o,c){var d=E.lookupNode(o,c);for(var p in d.contents)throw new E.ErrnoError(55);delete o.contents[c],o.ctime=o.mtime=Date.now()},readdir(o){return[".","..",...Object.keys(o.contents)]},symlink(o,c,d){var p=q.createNode(o,c,41471,0);return p.link=d,p},readlink(o){if(!E.isLink(o.mode))throw new E.ErrnoError(28);return o.link}},stream_ops:{read(o,c,d,p,v){var b=o.node.contents;if(v>=o.node.usedBytes)return 0;var R=Math.min(o.node.usedBytes-v,p);if(w(R>=0),R>8&&b.subarray)c.set(b.subarray(v,v+R),d);else for(var L=0;L<R;L++)c[d+L]=b[v+L];return R},write(o,c,d,p,v,b){if(w(!(c instanceof ArrayBuffer)),c.buffer===qe.buffer&&(b=!1),!p)return 0;var R=o.node;if(R.mtime=R.ctime=Date.now(),c.subarray&&(!R.contents||R.contents.subarray)){if(b)return w(v===0,"canOwn must imply no weird position inside the file"),R.contents=c.subarray(d,d+p),R.usedBytes=p,p;if(R.usedBytes===0&&v===0)return R.contents=c.slice(d,d+p),R.usedBytes=p,p;if(v+p<=R.usedBytes)return R.contents.set(c.subarray(d,d+p),v),p}if(q.expandFileStorage(R,v+p),R.contents.subarray&&c.subarray)R.contents.set(c.subarray(d,d+p),v);else for(var L=0;L<p;L++)R.contents[v+L]=c[d+L];return R.usedBytes=Math.max(R.usedBytes,v+p),p},llseek(o,c,d){var p=c;if(d===1?p+=o.position:d===2&&E.isFile(o.node.mode)&&(p+=o.node.usedBytes),p<0)throw new E.ErrnoError(28);return p},mmap(o,c,d,p,v){if(!E.isFile(o.node.mode))throw new E.ErrnoError(43);var b,R,L=o.node.contents;if(!(v&2)&&L&&L.buffer===qe.buffer)R=!1,b=L.byteOffset;else{if(R=!0,b=ee(c),!b)throw new E.ErrnoError(48);L&&((d>0||d+c<L.length)&&(L.subarray?L=L.subarray(d,d+c):L=Array.prototype.slice.call(L,d,d+c)),qe.set(L,b))}return{ptr:b,allocated:R}},msync(o,c,d,p,v){return q.stream_ops.write(o,c,0,p,d,!1),0}}},Xe=async o=>{var c=await S(o);return w(c,`Loading data file "${o}" failed (no arrayBuffer).`),new Uint8Array(c)},nt=(...o)=>E.createDataFile(...o),We=o=>{for(var c=o;;){if(!U[o])return o;o=c+Math.random()}},Je=[],lt=(o,c,d,p)=>{typeof Browser<"u"&&Browser.init();var v=!1;return Je.forEach(b=>{v||b.canHandle(c)&&(b.handle(o,c,d,p),v=!0)}),v},vt=(o,c,d,p,v,b,R,L,k,Y)=>{var te=c?hr.resolve(zt.join2(o,c)):o,fe=We(`cp ${te}`);function ve(_e){function we(dt){Y?.(),L||nt(o,c,dt,p,v,k),b?.(),Ke(fe)}lt(_e,te,we,()=>{R?.(),Ke(fe)})||we(_e)}be(fe),typeof d=="string"?Xe(d).then(ve,R):ve(d)},Ct=o=>{var c={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},d=c[o];if(typeof d>"u")throw new Error(`Unknown file open mode: ${o}`);return d},it=(o,c)=>{var d=0;return o&&(d|=365),c&&(d|=146),d},Pt=o=>at(Pf(o)),Qt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},E={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(o){super(Ye?Pt(o):""),this.errno=o;for(var c in Qt)if(Qt[c]===o){this.code=c;break}}},FSStream:class{shared={};get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(o,c,d,p){o||(o=this),this.parent=o,this.mount=o.mount,this.id=E.nextInode++,this.name=c,this.mode=d,this.rdev=p,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return E.isDir(this.mode)}get isDevice(){return E.isChrdev(this.mode)}},lookupPath(o,c={}){if(!o)throw new E.ErrnoError(44);c.follow_mount??=!0,zt.isAbs(o)||(o=E.cwd()+"/"+o);e:for(var d=0;d<40;d++){for(var p=o.split("/").filter(Y=>!!Y),v=E.root,b="/",R=0;R<p.length;R++){var L=R===p.length-1;if(L&&c.parent)break;if(p[R]!=="."){if(p[R]===".."){if(b=zt.dirname(b),E.isRoot(v)){o=b+"/"+p.slice(R+1).join("/");continue e}else v=v.parent;continue}b=zt.join2(b,p[R]);try{v=E.lookupNode(v,p[R])}catch(Y){if(Y?.errno===44&&L&&c.noent_okay)return{path:b};throw Y}if(E.isMountpoint(v)&&(!L||c.follow_mount)&&(v=v.mounted.root),E.isLink(v.mode)&&(!L||c.follow)){if(!v.node_ops.readlink)throw new E.ErrnoError(52);var k=v.node_ops.readlink(v);zt.isAbs(k)||(k=zt.dirname(b)+"/"+k),o=k+"/"+p.slice(R+1).join("/");continue e}}}return{path:b,node:v}}throw new E.ErrnoError(32)},getPath(o){for(var c;;){if(E.isRoot(o)){var d=o.mount.mountpoint;return c?d[d.length-1]!=="/"?`${d}/${c}`:d+c:d}c=c?`${o.name}/${c}`:o.name,o=o.parent}},hashName(o,c){for(var d=0,p=0;p<c.length;p++)d=(d<<5)-d+c.charCodeAt(p)|0;return(o+d>>>0)%E.nameTable.length},hashAddNode(o){var c=E.hashName(o.parent.id,o.name);o.name_next=E.nameTable[c],E.nameTable[c]=o},hashRemoveNode(o){var c=E.hashName(o.parent.id,o.name);if(E.nameTable[c]===o)E.nameTable[c]=o.name_next;else for(var d=E.nameTable[c];d;){if(d.name_next===o){d.name_next=o.name_next;break}d=d.name_next}},lookupNode(o,c){var d=E.mayLookup(o);if(d)throw new E.ErrnoError(d);for(var p=E.hashName(o.id,c),v=E.nameTable[p];v;v=v.name_next){var b=v.name;if(v.parent.id===o.id&&b===c)return v}return E.lookup(o,c)},createNode(o,c,d,p){w(typeof o=="object");var v=new E.FSNode(o,c,d,p);return E.hashAddNode(v),v},destroyNode(o){E.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var c=["r","w","rw"][o&3];return o&512&&(c+="w"),c},nodePermissions(o,c){return E.ignorePermissions?0:c.includes("r")&&!(o.mode&292)||c.includes("w")&&!(o.mode&146)||c.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!E.isDir(o.mode))return 54;var c=E.nodePermissions(o,"x");return c||(o.node_ops.lookup?0:2)},mayCreate(o,c){if(!E.isDir(o.mode))return 54;try{var d=E.lookupNode(o,c);return 20}catch{}return E.nodePermissions(o,"wx")},mayDelete(o,c,d){var p;try{p=E.lookupNode(o,c)}catch(b){return b.errno}var v=E.nodePermissions(o,"wx");if(v)return v;if(d){if(!E.isDir(p.mode))return 54;if(E.isRoot(p)||E.getPath(p)===E.cwd())return 10}else if(E.isDir(p.mode))return 31;return 0},mayOpen(o,c){return o?E.isLink(o.mode)?32:E.isDir(o.mode)&&(E.flagsToPermissionString(c)!=="r"||c&576)?31:E.nodePermissions(o,E.flagsToPermissionString(c)):44},checkOpExists(o,c){if(!o)throw new E.ErrnoError(c);return o},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=E.MAX_OPEN_FDS;o++)if(!E.streams[o])return o;throw new E.ErrnoError(33)},getStreamChecked(o){var c=E.getStream(o);if(!c)throw new E.ErrnoError(8);return c},getStream:o=>E.streams[o],createStream(o,c=-1){return w(c>=-1),o=Object.assign(new E.FSStream,o),c==-1&&(c=E.nextfd()),o.fd=c,E.streams[c]=o,o},closeStream(o){E.streams[o]=null},dupStream(o,c=-1){var d=E.createStream(o,c);return d.stream_ops?.dup?.(d),d},doSetAttr(o,c,d){var p=o?.stream_ops.setattr,v=p?o:c;p??=c.node_ops.setattr,E.checkOpExists(p,63),p(v,d)},chrdev_stream_ops:{open(o){var c=E.getDevice(o.node.rdev);o.stream_ops=c.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new E.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,c)=>o<<8|c,registerDevice(o,c){E.devices[o]={stream_ops:c}},getDevice:o=>E.devices[o],getMounts(o){for(var c=[],d=[o];d.length;){var p=d.pop();c.push(p),d.push(...p.mounts)}return c},syncfs(o,c){typeof o=="function"&&(c=o,o=!1),E.syncFSRequests++,E.syncFSRequests>1&&T(`warning: ${E.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var d=E.getMounts(E.root.mount),p=0;function v(R){return w(E.syncFSRequests>0),E.syncFSRequests--,c(R)}function b(R){if(R)return b.errored?void 0:(b.errored=!0,v(R));++p>=d.length&&v(null)}d.forEach(R=>{if(!R.type.syncfs)return b(null);R.type.syncfs(R,o,b)})},mount(o,c,d){if(typeof o=="string")throw o;var p=d==="/",v=!d,b;if(p&&E.root)throw new E.ErrnoError(10);if(!p&&!v){var R=E.lookupPath(d,{follow_mount:!1});if(d=R.path,b=R.node,E.isMountpoint(b))throw new E.ErrnoError(10);if(!E.isDir(b.mode))throw new E.ErrnoError(54)}var L={type:o,opts:c,mountpoint:d,mounts:[]},k=o.mount(L);return k.mount=L,L.root=k,p?E.root=k:b&&(b.mounted=L,b.mount&&b.mount.mounts.push(L)),k},unmount(o){var c=E.lookupPath(o,{follow_mount:!1});if(!E.isMountpoint(c.node))throw new E.ErrnoError(28);var d=c.node,p=d.mounted,v=E.getMounts(p);Object.keys(E.nameTable).forEach(R=>{for(var L=E.nameTable[R];L;){var k=L.name_next;v.includes(L.mount)&&E.destroyNode(L),L=k}}),d.mounted=null;var b=d.mount.mounts.indexOf(p);w(b!==-1),d.mount.mounts.splice(b,1)},lookup(o,c){return o.node_ops.lookup(o,c)},mknod(o,c,d){var p=E.lookupPath(o,{parent:!0}),v=p.node,b=zt.basename(o);if(!b)throw new E.ErrnoError(28);if(b==="."||b==="..")throw new E.ErrnoError(20);var R=E.mayCreate(v,b);if(R)throw new E.ErrnoError(R);if(!v.node_ops.mknod)throw new E.ErrnoError(63);return v.node_ops.mknod(v,b,c,d)},statfs(o){return E.statfsNode(E.lookupPath(o,{follow:!0}).node)},statfsStream(o){return E.statfsNode(o.node)},statfsNode(o){var c={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:E.nextInode,ffree:E.nextInode-1,fsid:42,flags:2,namelen:255};return o.node_ops.statfs&&Object.assign(c,o.node_ops.statfs(o.mount.opts.root)),c},create(o,c=438){return c&=4095,c|=32768,E.mknod(o,c,0)},mkdir(o,c=511){return c&=1023,c|=16384,E.mknod(o,c,0)},mkdirTree(o,c){var d=o.split("/"),p="";for(var v of d)if(v){(p||zt.isAbs(o))&&(p+="/"),p+=v;try{E.mkdir(p,c)}catch(b){if(b.errno!=20)throw b}}},mkdev(o,c,d){return typeof d>"u"&&(d=c,c=438),c|=8192,E.mknod(o,c,d)},symlink(o,c){if(!hr.resolve(o))throw new E.ErrnoError(44);var d=E.lookupPath(c,{parent:!0}),p=d.node;if(!p)throw new E.ErrnoError(44);var v=zt.basename(c),b=E.mayCreate(p,v);if(b)throw new E.ErrnoError(b);if(!p.node_ops.symlink)throw new E.ErrnoError(63);return p.node_ops.symlink(p,v,o)},rename(o,c){var d=zt.dirname(o),p=zt.dirname(c),v=zt.basename(o),b=zt.basename(c),R,L,k;if(R=E.lookupPath(o,{parent:!0}),L=R.node,R=E.lookupPath(c,{parent:!0}),k=R.node,!L||!k)throw new E.ErrnoError(44);if(L.mount!==k.mount)throw new E.ErrnoError(75);var Y=E.lookupNode(L,v),te=hr.relative(o,p);if(te.charAt(0)!==".")throw new E.ErrnoError(28);if(te=hr.relative(c,d),te.charAt(0)!==".")throw new E.ErrnoError(55);var fe;try{fe=E.lookupNode(k,b)}catch{}if(Y!==fe){var ve=E.isDir(Y.mode),_e=E.mayDelete(L,v,ve);if(_e)throw new E.ErrnoError(_e);if(_e=fe?E.mayDelete(k,b,ve):E.mayCreate(k,b),_e)throw new E.ErrnoError(_e);if(!L.node_ops.rename)throw new E.ErrnoError(63);if(E.isMountpoint(Y)||fe&&E.isMountpoint(fe))throw new E.ErrnoError(10);if(k!==L&&(_e=E.nodePermissions(L,"w"),_e))throw new E.ErrnoError(_e);E.hashRemoveNode(Y);try{L.node_ops.rename(Y,k,b),Y.parent=k}catch(we){throw we}finally{E.hashAddNode(Y)}}},rmdir(o){var c=E.lookupPath(o,{parent:!0}),d=c.node,p=zt.basename(o),v=E.lookupNode(d,p),b=E.mayDelete(d,p,!0);if(b)throw new E.ErrnoError(b);if(!d.node_ops.rmdir)throw new E.ErrnoError(63);if(E.isMountpoint(v))throw new E.ErrnoError(10);d.node_ops.rmdir(d,p),E.destroyNode(v)},readdir(o){var c=E.lookupPath(o,{follow:!0}),d=c.node,p=E.checkOpExists(d.node_ops.readdir,54);return p(d)},unlink(o){var c=E.lookupPath(o,{parent:!0}),d=c.node;if(!d)throw new E.ErrnoError(44);var p=zt.basename(o),v=E.lookupNode(d,p),b=E.mayDelete(d,p,!1);if(b)throw new E.ErrnoError(b);if(!d.node_ops.unlink)throw new E.ErrnoError(63);if(E.isMountpoint(v))throw new E.ErrnoError(10);d.node_ops.unlink(d,p),E.destroyNode(v)},readlink(o){var c=E.lookupPath(o),d=c.node;if(!d)throw new E.ErrnoError(44);if(!d.node_ops.readlink)throw new E.ErrnoError(28);return d.node_ops.readlink(d)},stat(o,c){var d=E.lookupPath(o,{follow:!c}),p=d.node,v=E.checkOpExists(p.node_ops.getattr,63);return v(p)},fstat(o){var c=E.getStreamChecked(o),d=c.node,p=c.stream_ops.getattr,v=p?c:d;return p??=d.node_ops.getattr,E.checkOpExists(p,63),p(v)},lstat(o){return E.stat(o,!0)},doChmod(o,c,d,p){E.doSetAttr(o,c,{mode:d&4095|c.mode&-4096,ctime:Date.now(),dontFollow:p})},chmod(o,c,d){var p;if(typeof o=="string"){var v=E.lookupPath(o,{follow:!d});p=v.node}else p=o;E.doChmod(null,p,c,d)},lchmod(o,c){E.chmod(o,c,!0)},fchmod(o,c){var d=E.getStreamChecked(o);E.doChmod(d,d.node,c,!1)},doChown(o,c,d){E.doSetAttr(o,c,{timestamp:Date.now(),dontFollow:d})},chown(o,c,d,p){var v;if(typeof o=="string"){var b=E.lookupPath(o,{follow:!p});v=b.node}else v=o;E.doChown(null,v,p)},lchown(o,c,d){E.chown(o,c,d,!0)},fchown(o,c,d){var p=E.getStreamChecked(o);E.doChown(p,p.node,!1)},doTruncate(o,c,d){if(E.isDir(c.mode))throw new E.ErrnoError(31);if(!E.isFile(c.mode))throw new E.ErrnoError(28);var p=E.nodePermissions(c,"w");if(p)throw new E.ErrnoError(p);E.doSetAttr(o,c,{size:d,timestamp:Date.now()})},truncate(o,c){if(c<0)throw new E.ErrnoError(28);var d;if(typeof o=="string"){var p=E.lookupPath(o,{follow:!0});d=p.node}else d=o;E.doTruncate(null,d,c)},ftruncate(o,c){var d=E.getStreamChecked(o);if(c<0||(d.flags&2097155)===0)throw new E.ErrnoError(28);E.doTruncate(d,d.node,c)},utime(o,c,d){var p=E.lookupPath(o,{follow:!0}),v=p.node,b=E.checkOpExists(v.node_ops.setattr,63);b(v,{atime:c,mtime:d})},open(o,c,d=438){if(o==="")throw new E.ErrnoError(44);c=typeof c=="string"?Ct(c):c,c&64?d=d&4095|32768:d=0;var p,v;if(typeof o=="object")p=o;else{v=o.endsWith("/");var b=E.lookupPath(o,{follow:!(c&131072),noent_okay:!0});p=b.node,o=b.path}var R=!1;if(c&64)if(p){if(c&128)throw new E.ErrnoError(20)}else{if(v)throw new E.ErrnoError(31);p=E.mknod(o,d|511,0),R=!0}if(!p)throw new E.ErrnoError(44);if(E.isChrdev(p.mode)&&(c&=-513),c&65536&&!E.isDir(p.mode))throw new E.ErrnoError(54);if(!R){var L=E.mayOpen(p,c);if(L)throw new E.ErrnoError(L)}c&512&&!R&&E.truncate(p,0),c&=-131713;var k=E.createStream({node:p,path:E.getPath(p),flags:c,seekable:!0,position:0,stream_ops:p.stream_ops,ungotten:[],error:!1});return k.stream_ops.open&&k.stream_ops.open(k),R&&E.chmod(p,d&511),t.logReadFiles&&!(c&1)&&(o in E.readFiles||(E.readFiles[o]=1)),k},close(o){if(E.isClosed(o))throw new E.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(c){throw c}finally{E.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,c,d){if(E.isClosed(o))throw new E.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new E.ErrnoError(70);if(d!=0&&d!=1&&d!=2)throw new E.ErrnoError(28);return o.position=o.stream_ops.llseek(o,c,d),o.ungotten=[],o.position},read(o,c,d,p,v){if(w(d>=0),p<0||v<0)throw new E.ErrnoError(28);if(E.isClosed(o))throw new E.ErrnoError(8);if((o.flags&2097155)===1)throw new E.ErrnoError(8);if(E.isDir(o.node.mode))throw new E.ErrnoError(31);if(!o.stream_ops.read)throw new E.ErrnoError(28);var b=typeof v<"u";if(!b)v=o.position;else if(!o.seekable)throw new E.ErrnoError(70);var R=o.stream_ops.read(o,c,d,p,v);return b||(o.position+=R),R},write(o,c,d,p,v,b){if(w(d>=0),p<0||v<0)throw new E.ErrnoError(28);if(E.isClosed(o))throw new E.ErrnoError(8);if((o.flags&2097155)===0)throw new E.ErrnoError(8);if(E.isDir(o.node.mode))throw new E.ErrnoError(31);if(!o.stream_ops.write)throw new E.ErrnoError(28);o.seekable&&o.flags&1024&&E.llseek(o,0,2);var R=typeof v<"u";if(!R)v=o.position;else if(!o.seekable)throw new E.ErrnoError(70);var L=o.stream_ops.write(o,c,d,p,v,b);return R||(o.position+=L),L},mmap(o,c,d,p,v){if((p&2)!==0&&(v&2)===0&&(o.flags&2097155)!==2)throw new E.ErrnoError(2);if((o.flags&2097155)===1)throw new E.ErrnoError(2);if(!o.stream_ops.mmap)throw new E.ErrnoError(43);if(!c)throw new E.ErrnoError(28);return o.stream_ops.mmap(o,c,d,p,v)},msync(o,c,d,p,v){return w(d>=0),o.stream_ops.msync?o.stream_ops.msync(o,c,d,p,v):0},ioctl(o,c,d){if(!o.stream_ops.ioctl)throw new E.ErrnoError(59);return o.stream_ops.ioctl(o,c,d)},readFile(o,c={}){if(c.flags=c.flags||0,c.encoding=c.encoding||"binary",c.encoding!=="utf8"&&c.encoding!=="binary")throw new Error(`Invalid encoding type "${c.encoding}"`);var d=E.open(o,c.flags),p=E.stat(o),v=p.size,b=new Uint8Array(v);return E.read(d,b,0,v,0),c.encoding==="utf8"&&(b=Ee(b)),E.close(d),b},writeFile(o,c,d={}){d.flags=d.flags||577;var p=E.open(o,d.flags,d.mode);if(typeof c=="string"&&(c=new Uint8Array(N(c,!0))),ArrayBuffer.isView(c))E.write(p,c,0,c.byteLength,void 0,d.canOwn);else throw new Error("Unsupported data type");E.close(p)},cwd:()=>E.currentPath,chdir(o){var c=E.lookupPath(o,{follow:!0});if(c.node===null)throw new E.ErrnoError(44);if(!E.isDir(c.node.mode))throw new E.ErrnoError(54);var d=E.nodePermissions(c.node,"x");if(d)throw new E.ErrnoError(d);E.currentPath=c.path},createDefaultDirectories(){E.mkdir("/tmp"),E.mkdir("/home"),E.mkdir("/home/web_user")},createDefaultDevices(){E.mkdir("/dev"),E.registerDevice(E.makedev(1,3),{read:()=>0,write:(p,v,b,R,L)=>R,llseek:()=>0}),E.mkdev("/dev/null",E.makedev(1,3)),se.register(E.makedev(5,0),se.default_tty_ops),se.register(E.makedev(6,0),se.default_tty1_ops),E.mkdev("/dev/tty",E.makedev(5,0)),E.mkdev("/dev/tty1",E.makedev(6,0));var o=new Uint8Array(1024),c=0,d=()=>(c===0&&(go(o),c=o.byteLength),o[--c]);E.createDevice("/dev","random",d),E.createDevice("/dev","urandom",d),E.mkdir("/dev/shm"),E.mkdir("/dev/shm/tmp")},createSpecialDirectories(){E.mkdir("/proc");var o=E.mkdir("/proc/self");E.mkdir("/proc/self/fd"),E.mount({mount(){var c=E.createNode(o,"fd",16895,73);return c.stream_ops={llseek:q.stream_ops.llseek},c.node_ops={lookup(d,p){var v=+p,b=E.getStreamChecked(v),R={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>b.path},id:v+1};return R.parent=R,R},readdir(){return Array.from(E.streams.entries()).filter(([d,p])=>p).map(([d,p])=>d.toString())}},c}},{},"/proc/self/fd")},createStandardStreams(o,c,d){o?E.createDevice("/dev","stdin",o):E.symlink("/dev/tty","/dev/stdin"),c?E.createDevice("/dev","stdout",null,c):E.symlink("/dev/tty","/dev/stdout"),d?E.createDevice("/dev","stderr",null,d):E.symlink("/dev/tty1","/dev/stderr");var p=E.open("/dev/stdin",0),v=E.open("/dev/stdout",1),b=E.open("/dev/stderr",1);w(p.fd===0,`invalid handle for stdin (${p.fd})`),w(v.fd===1,`invalid handle for stdout (${v.fd})`),w(b.fd===2,`invalid handle for stderr (${b.fd})`)},staticInit(){E.nameTable=new Array(4096),E.mount(q,{},"/"),E.createDefaultDirectories(),E.createDefaultDevices(),E.createSpecialDirectories(),E.filesystems={MEMFS:q}},init(o,c,d){w(!E.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),E.initialized=!0,o??=t.stdin,c??=t.stdout,d??=t.stderr,E.createStandardStreams(o,c,d)},quit(){E.initialized=!1,Pu(0);for(var o of E.streams)o&&E.close(o)},findObject(o,c){var d=E.analyzePath(o,c);return d.exists?d.object:null},analyzePath(o,c){try{var d=E.lookupPath(o,{follow:!c});o=d.path}catch{}var p={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var d=E.lookupPath(o,{parent:!0});p.parentExists=!0,p.parentPath=d.path,p.parentObject=d.node,p.name=zt.basename(o),d=E.lookupPath(o,{follow:!c}),p.exists=!0,p.path=d.path,p.object=d.node,p.name=d.node.name,p.isRoot=d.path==="/"}catch(v){p.error=v.errno}return p},createPath(o,c,d,p){o=typeof o=="string"?o:E.getPath(o);for(var v=c.split("/").reverse();v.length;){var b=v.pop();if(b){var R=zt.join2(o,b);try{E.mkdir(R)}catch(L){if(L.errno!=20)throw L}o=R}}return R},createFile(o,c,d,p,v){var b=zt.join2(typeof o=="string"?o:E.getPath(o),c),R=it(p,v);return E.create(b,R)},createDataFile(o,c,d,p,v,b){var R=c;o&&(o=typeof o=="string"?o:E.getPath(o),R=c?zt.join2(o,c):o);var L=it(p,v),k=E.create(R,L);if(d){if(typeof d=="string"){for(var Y=new Array(d.length),te=0,fe=d.length;te<fe;++te)Y[te]=d.charCodeAt(te);d=Y}E.chmod(k,L|146);var ve=E.open(k,577);E.write(ve,d,0,d.length,0,b),E.close(ve),E.chmod(k,L)}},createDevice(o,c,d,p){var v=zt.join2(typeof o=="string"?o:E.getPath(o),c),b=it(!!d,!!p);E.createDevice.major??=64;var R=E.makedev(E.createDevice.major++,0);return E.registerDevice(R,{open(L){L.seekable=!1},close(L){p?.buffer?.length&&p(10)},read(L,k,Y,te,fe){for(var ve=0,_e=0;_e<te;_e++){var we;try{we=d()}catch{throw new E.ErrnoError(29)}if(we===void 0&&ve===0)throw new E.ErrnoError(6);if(we==null)break;ve++,k[Y+_e]=we}return ve&&(L.node.atime=Date.now()),ve},write(L,k,Y,te,fe){for(var ve=0;ve<te;ve++)try{p(k[Y+ve])}catch{throw new E.ErrnoError(29)}return te&&(L.node.mtime=L.node.ctime=Date.now()),ve}}),E.mkdev(v,b,R)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{o.contents=A(o.url),o.usedBytes=o.contents.length}catch{throw new E.ErrnoError(29)}},createLazyFile(o,c,d,p,v){class b{lengthKnown=!1;chunks=[];get(_e){if(!(_e>this.length-1||_e<0)){var we=_e%this.chunkSize,dt=_e/this.chunkSize|0;return this.getter(dt)[we]}}setDataGetter(_e){this.getter=_e}cacheLength(){var _e=new XMLHttpRequest;if(_e.open("HEAD",d,!1),_e.send(null),!(_e.status>=200&&_e.status<300||_e.status===304))throw new Error("Couldn't load "+d+". Status: "+_e.status);var we=Number(_e.getResponseHeader("Content-length")),dt,Lt=(dt=_e.getResponseHeader("Accept-Ranges"))&&dt==="bytes",It=(dt=_e.getResponseHeader("Content-Encoding"))&&dt==="gzip",jt=1024*1024;Lt||(jt=we);var kt=(An,$n)=>{if(An>$n)throw new Error("invalid range ("+An+", "+$n+") or no bytes requested!");if($n>we-1)throw new Error("only "+we+" bytes available! programmer error!");var Kt=new XMLHttpRequest;if(Kt.open("GET",d,!1),we!==jt&&Kt.setRequestHeader("Range","bytes="+An+"-"+$n),Kt.responseType="arraybuffer",Kt.overrideMimeType&&Kt.overrideMimeType("text/plain; charset=x-user-defined"),Kt.send(null),!(Kt.status>=200&&Kt.status<300||Kt.status===304))throw new Error("Couldn't load "+d+". Status: "+Kt.status);return Kt.response!==void 0?new Uint8Array(Kt.response||[]):N(Kt.responseText||"",!0)},Gn=this;Gn.setDataGetter(An=>{var $n=An*jt,Kt=(An+1)*jt-1;if(Kt=Math.min(Kt,we-1),typeof Gn.chunks[An]>"u"&&(Gn.chunks[An]=kt($n,Kt)),typeof Gn.chunks[An]>"u")throw new Error("doXHR failed!");return Gn.chunks[An]}),(It||!we)&&(jt=we=1,we=this.getter(0).length,jt=we,I("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=we,this._chunkSize=jt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var R=new b,L={isDevice:!1,contents:R}}else var L={isDevice:!1,url:d};var k=E.createFile(o,c,L,p,v);L.contents?k.contents=L.contents:L.url&&(k.contents=null,k.url=L.url),Object.defineProperties(k,{usedBytes:{get:function(){return this.contents.length}}});var Y={},te=Object.keys(k.stream_ops);te.forEach(ve=>{var _e=k.stream_ops[ve];Y[ve]=(...we)=>(E.forceLoadFile(k),_e(...we))});function fe(ve,_e,we,dt,Lt){var It=ve.node.contents;if(Lt>=It.length)return 0;var jt=Math.min(It.length-Lt,dt);if(w(jt>=0),It.slice)for(var kt=0;kt<jt;kt++)_e[we+kt]=It[Lt+kt];else for(var kt=0;kt<jt;kt++)_e[we+kt]=It.get(Lt+kt);return jt}return Y.read=(ve,_e,we,dt,Lt)=>(E.forceLoadFile(k),fe(ve,_e,we,dt,Lt)),Y.mmap=(ve,_e,we,dt,Lt)=>{E.forceLoadFile(k);var It=ee(_e);if(!It)throw new E.ErrnoError(48);return fe(ve,qe,It,_e,we),{ptr:It,allocated:!0}},k.stream_ops=Y,k},absolutePath(){le("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){le("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){le("FS.createLink has been removed; use FS.symlink instead")},joinPath(){le("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){le("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){le("FS.standardizePath has been removed; use PATH.normalize instead")}},ft={DEFAULT_POLLMASK:5,calculateAt(o,c,d){if(zt.isAbs(c))return c;var p;if(o===-100)p=E.cwd();else{var v=ft.getStreamFromFD(o);p=v.path}if(c.length==0){if(!d)throw new E.ErrnoError(44);return p}return p+"/"+c},writeStat(o,c){Se[o>>2]=c.dev,Se[o+4>>2]=c.mode,ke[o+8>>2]=c.nlink,Se[o+12>>2]=c.uid,Se[o+16>>2]=c.gid,Se[o+20>>2]=c.rdev,Ce[o+24>>3]=BigInt(c.size),Se[o+32>>2]=4096,Se[o+36>>2]=c.blocks;var d=c.atime.getTime(),p=c.mtime.getTime(),v=c.ctime.getTime();return Ce[o+40>>3]=BigInt(Math.floor(d/1e3)),ke[o+48>>2]=d%1e3*1e3*1e3,Ce[o+56>>3]=BigInt(Math.floor(p/1e3)),ke[o+64>>2]=p%1e3*1e3*1e3,Ce[o+72>>3]=BigInt(Math.floor(v/1e3)),ke[o+80>>2]=v%1e3*1e3*1e3,Ce[o+88>>3]=BigInt(c.ino),0},writeStatFs(o,c){Se[o+4>>2]=c.bsize,Se[o+40>>2]=c.bsize,Se[o+8>>2]=c.blocks,Se[o+12>>2]=c.bfree,Se[o+16>>2]=c.bavail,Se[o+20>>2]=c.files,Se[o+24>>2]=c.ffree,Se[o+28>>2]=c.fsid,Se[o+44>>2]=c.flags,Se[o+36>>2]=c.namelen},doMsync(o,c,d,p,v){if(!E.isFile(c.node.mode))throw new E.ErrnoError(43);if(p&2)return 0;var b=Re.slice(o,o+d);E.msync(c,b,v,d,p)},getStreamFromFD(o){var c=E.getStreamChecked(o);return c},varargs:void 0,getStr(o){var c=at(o);return c}};function Sn(o,c,d){try{var p=ft.getStreamFromFD(o);if(w(!d),p.fd===c)return-28;if(c<0||c>=E.MAX_OPEN_FDS)return-8;var v=E.getStream(c);return v&&E.close(v),E.dupStream(p,c).fd}catch(b){if(typeof E>"u"||b.name!=="ErrnoError")throw b;return-b.errno}}var Qe=()=>{w(ft.varargs!=null);var o=Se[+ft.varargs>>2];return ft.varargs+=4,o},an=Qe;function Ot(o,c,d){ft.varargs=d;try{var p=ft.getStreamFromFD(o);switch(c){case 0:{var v=Qe();if(v<0)return-28;for(;E.streams[v];)v++;var b;return b=E.dupStream(p,v),b.fd}case 1:case 2:return 0;case 3:return p.flags;case 4:{var v=Qe();return p.flags|=v,0}case 12:{var v=an(),R=0;return rt[v+R>>1]=2,0}case 13:case 14:return 0}return-28}catch(L){if(typeof E>"u"||L.name!=="ErrnoError")throw L;return-L.errno}}function Gi(o,c){try{return ft.writeStat(c,E.fstat(o))}catch(d){if(typeof E>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}function Mn(o,c,d){ft.varargs=d;try{var p=ft.getStreamFromFD(o);switch(c){case 21509:return p.tty?0:-59;case 21505:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcgets){var v=p.tty.ops.ioctl_tcgets(p),b=an();Se[b>>2]=v.c_iflag||0,Se[b+4>>2]=v.c_oflag||0,Se[b+8>>2]=v.c_cflag||0,Se[b+12>>2]=v.c_lflag||0;for(var R=0;R<32;R++)qe[b+R+17]=v.c_cc[R]||0;return 0}return 0}case 21510:case 21511:case 21512:return p.tty?0:-59;case 21506:case 21507:case 21508:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcsets){for(var b=an(),L=Se[b>>2],k=Se[b+4>>2],Y=Se[b+8>>2],te=Se[b+12>>2],fe=[],R=0;R<32;R++)fe.push(qe[b+R+17]);return p.tty.ops.ioctl_tcsets(p.tty,c,{c_iflag:L,c_oflag:k,c_cflag:Y,c_lflag:te,c_cc:fe})}return 0}case 21519:{if(!p.tty)return-59;var b=an();return Se[b>>2]=0,0}case 21520:return p.tty?-28:-59;case 21531:{var b=an();return E.ioctl(p,c,b)}case 21523:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tiocgwinsz){var ve=p.tty.ops.ioctl_tiocgwinsz(p.tty),b=an();rt[b>>1]=ve[0],rt[b+2>>1]=ve[1]}return 0}case 21524:return p.tty?0:-59;case 21515:return p.tty?0:-59;default:return-28}}catch(_e){if(typeof E>"u"||_e.name!=="ErrnoError")throw _e;return-_e.errno}}function gs(o,c){try{return o=ft.getStr(o),ft.writeStat(c,E.lstat(o))}catch(d){if(typeof E>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}function Ti(o,c,d,p){try{c=ft.getStr(c);var v=p&256,b=p&4096;return p=p&-6401,w(!p,`unknown flags in __syscall_newfstatat: ${p}`),c=ft.calculateAt(o,c,b),ft.writeStat(d,v?E.lstat(c):E.stat(c))}catch(R){if(typeof E>"u"||R.name!=="ErrnoError")throw R;return-R.errno}}function Vi(o,c,d,p){ft.varargs=p;try{c=ft.getStr(c),c=ft.calculateAt(o,c);var v=p?Qe():0;return E.open(c,d,v).fd}catch(b){if(typeof E>"u"||b.name!=="ErrnoError")throw b;return-b.errno}}function Dt(o,c){try{return o=ft.getStr(o),ft.writeStat(c,E.stat(o))}catch(d){if(typeof E>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}var fn=()=>le("native code called abort()"),Bt=o=>{for(var c="";;){var d=Re[o++];if(!d)return c;c+=String.fromCharCode(d)}},Gt={},Yt={},zn={},fr=class extends Error{constructor(c){super(c),this.name="BindingError"}},Nt=o=>{throw new fr(o)};function Bg(o,c,d={}){var p=c.name;if(o||Nt(`type "${p}" must have a positive integer typeid pointer`),Yt.hasOwnProperty(o)){if(d.ignoreDuplicateRegistrations)return;Nt(`Cannot register type '${p}' twice`)}if(Yt[o]=c,delete zn[o],Gt.hasOwnProperty(o)){var v=Gt[o];delete Gt[o],v.forEach(b=>b())}}function si(o,c,d={}){if(c.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return Bg(o,c,d)}var ef=(o,c,d)=>{switch(c){case 1:return d?p=>qe[p]:p=>Re[p];case 2:return d?p=>rt[p>>1]:p=>Rt[p>>1];case 4:return d?p=>Se[p>>2]:p=>ke[p>>2];case 8:return d?p=>Ce[p>>3]:p=>Ue[p>>3];default:throw new TypeError(`invalid integer width (${c}): ${o}`)}},Fr=o=>{if(o===null)return"null";var c=typeof o;return c==="object"||c==="array"||c==="function"?o.toString():""+o},tf=(o,c,d,p)=>{if(c<d||c>p)throw new TypeError(`Passing a number "${Fr(c)}" from JS side to C/C++ side to an argument of type "${o}", which is outside the valid range [${d}, ${p}]!`)},kg=(o,c,d,p,v)=>{c=Bt(c);let b=p===0n,R=L=>L;if(b){let L=d*8;R=k=>BigInt.asUintN(L,k),v=R(v)}si(o,{name:c,fromWireType:R,toWireType:(L,k)=>{if(typeof k=="number")k=BigInt(k);else if(typeof k!="bigint")throw new TypeError(`Cannot convert "${Fr(k)}" to ${this.name}`);return tf(c,k,p,v),k},argPackAdvance:Ei,readValueFromPointer:ef(c,d,!b),destructorFunction:null})},Ei=8,zg=(o,c,d,p)=>{c=Bt(c),si(o,{name:c,fromWireType:function(v){return!!v},toWireType:function(v,b){return b?d:p},argPackAdvance:Ei,readValueFromPointer:function(v){return this.fromWireType(Re[v])},destructorFunction:null})},Gg=o=>({count:o.count,deleteScheduled:o.deleteScheduled,preservePointerOnDelete:o.preservePointerOnDelete,ptr:o.ptr,ptrType:o.ptrType,smartPtr:o.smartPtr,smartPtrType:o.smartPtrType}),yu=o=>{function c(d){return d.$$.ptrType.registeredClass.name}Nt(c(o)+" instance already deleted")},xu=!1,nf=o=>{},Vg=o=>{o.smartPtr?o.smartPtrType.rawDestructor(o.smartPtr):o.ptrType.registeredClass.rawDestructor(o.ptr)},rf=o=>{o.count.value-=1;var c=o.count.value===0;c&&Vg(o)},sf=(o,c,d)=>{if(c===d)return o;if(d.baseClass===void 0)return null;var p=sf(o,c,d.baseClass);return p===null?null:d.downcast(p)},of={},Hg={},Wg=(o,c)=>{for(c===void 0&&Nt("ptr should not be undefined");o.baseClass;)c=o.upcast(c),o=o.baseClass;return c},Xg=(o,c)=>(c=Wg(o,c),Hg[c]),$g=class extends Error{constructor(c){super(c),this.name="InternalError"}},Xa=o=>{throw new $g(o)},$a=(o,c)=>{(!c.ptrType||!c.ptr)&&Xa("makeClassHandle requires ptr and ptrType");var d=!!c.smartPtrType,p=!!c.smartPtr;return d!==p&&Xa("Both smartPtrType and smartPtr must be specified"),c.count={value:1},yo(Object.create(o,{$$:{value:c,writable:!0}}))};function af(o){var c=this.getPointee(o);if(!c)return this.destructor(o),null;var d=Xg(this.registeredClass,c);if(d!==void 0){if(d.$$.count.value===0)return d.$$.ptr=c,d.$$.smartPtr=o,d.clone();var p=d.clone();return this.destructor(o),p}function v(){return this.isSmartPointer?$a(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:c,smartPtrType:this,smartPtr:o}):$a(this.registeredClass.instancePrototype,{ptrType:this,ptr:o})}var b=this.registeredClass.getActualType(c),R=of[b];if(!R)return v.call(this);var L;this.isConst?L=R.constPointerType:L=R.pointerType;var k=sf(c,this.registeredClass,L.registeredClass);return k===null?v.call(this):this.isSmartPointer?$a(L.registeredClass.instancePrototype,{ptrType:L,ptr:k,smartPtrType:this,smartPtr:o}):$a(L.registeredClass.instancePrototype,{ptrType:L,ptr:k})}var yo=o=>typeof FinalizationRegistry>"u"?(yo=c=>c,o):(xu=new FinalizationRegistry(c=>{console.warn(c.leakWarning),rf(c.$$)}),yo=c=>{var d=c.$$,p=!!d.smartPtr;if(p){var v={$$:d},b=d.ptrType.registeredClass,R=new Error(`Embind found a leaked C++ instance ${b.name} <${Be(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(R,af),v.leakWarning=R.stack.replace(/^Error: /,""),xu.register(c,v,c)}return c},nf=c=>xu.unregister(c),yo(o)),qa=[],qg=()=>{for(;qa.length;){var o=qa.pop();o.$$.deleteScheduled=!1,o.delete()}},cf,Yg=()=>{let o=Ya.prototype;Object.assign(o,{isAliasOf(d){if(!(this instanceof Ya)||!(d instanceof Ya))return!1;var p=this.$$.ptrType.registeredClass,v=this.$$.ptr;d.$$=d.$$;for(var b=d.$$.ptrType.registeredClass,R=d.$$.ptr;p.baseClass;)v=p.upcast(v),p=p.baseClass;for(;b.baseClass;)R=b.upcast(R),b=b.baseClass;return p===b&&v===R},clone(){if(this.$$.ptr||yu(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var d=yo(Object.create(Object.getPrototypeOf(this),{$$:{value:Gg(this.$$)}}));return d.$$.count.value+=1,d.$$.deleteScheduled=!1,d},delete(){this.$$.ptr||yu(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Nt("Object already scheduled for deletion"),nf(this),rf(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||yu(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Nt("Object already scheduled for deletion"),qa.push(this),qa.length===1&&cf&&cf(qg),this.$$.deleteScheduled=!0,this}});let c=Symbol.dispose;c&&(o[c]=o.delete)};function Ya(){}var Ka=(o,c)=>Object.defineProperty(c,"name",{value:o}),Su=(o,c,d)=>{if(o[c].overloadTable===void 0){var p=o[c];o[c]=function(...v){return o[c].overloadTable.hasOwnProperty(v.length)||Nt(`Function '${d}' called with an invalid number of arguments (${v.length}) - expects one of (${o[c].overloadTable})!`),o[c].overloadTable[v.length].apply(this,v)},o[c].overloadTable=[],o[c].overloadTable[p.argCount]=p}},Mu=(o,c,d)=>{t.hasOwnProperty(o)?((d===void 0||t[o].overloadTable!==void 0&&t[o].overloadTable[d]!==void 0)&&Nt(`Cannot register public name '${o}' twice`),Su(t,o,o),t[o].overloadTable.hasOwnProperty(d)&&Nt(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`),t[o].overloadTable[d]=c):(t[o]=c,t[o].argCount=d)},Kg=48,Zg=57,Jg=o=>{w(typeof o=="string"),o=o.replace(/[^a-zA-Z0-9_]/g,"$");var c=o.charCodeAt(0);return c>=Kg&&c<=Zg?`_${o}`:o};function jg(o,c,d,p,v,b,R,L){this.name=o,this.constructor=c,this.instancePrototype=d,this.rawDestructor=p,this.baseClass=v,this.getActualType=b,this.upcast=R,this.downcast=L,this.pureVirtualFunctions=[]}var Za=(o,c,d)=>{for(;c!==d;)c.upcast||Nt(`Expected null or instance of ${d.name}, got an instance of ${c.name}`),o=c.upcast(o),c=c.baseClass;return o};function Qg(o,c){if(c===null)return this.isReference&&Nt(`null is not a valid ${this.name}`),0;c.$$||Nt(`Cannot pass "${Fr(c)}" as a ${this.name}`),c.$$.ptr||Nt(`Cannot pass deleted object as a pointer of type ${this.name}`);var d=c.$$.ptrType.registeredClass,p=Za(c.$$.ptr,d,this.registeredClass);return p}function e0(o,c){var d;if(c===null)return this.isReference&&Nt(`null is not a valid ${this.name}`),this.isSmartPointer?(d=this.rawConstructor(),o!==null&&o.push(this.rawDestructor,d),d):0;(!c||!c.$$)&&Nt(`Cannot pass "${Fr(c)}" as a ${this.name}`),c.$$.ptr||Nt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&c.$$.ptrType.isConst&&Nt(`Cannot convert argument of type ${c.$$.smartPtrType?c.$$.smartPtrType.name:c.$$.ptrType.name} to parameter type ${this.name}`);var p=c.$$.ptrType.registeredClass;if(d=Za(c.$$.ptr,p,this.registeredClass),this.isSmartPointer)switch(c.$$.smartPtr===void 0&&Nt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:c.$$.smartPtrType===this?d=c.$$.smartPtr:Nt(`Cannot convert argument of type ${c.$$.smartPtrType?c.$$.smartPtrType.name:c.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:d=c.$$.smartPtr;break;case 2:if(c.$$.smartPtrType===this)d=c.$$.smartPtr;else{var v=c.clone();d=this.rawShare(d,hn.toHandle(()=>v.delete())),o!==null&&o.push(this.rawDestructor,d)}break;default:Nt("Unsupporting sharing policy")}return d}function t0(o,c){if(c===null)return this.isReference&&Nt(`null is not a valid ${this.name}`),0;c.$$||Nt(`Cannot pass "${Fr(c)}" as a ${this.name}`),c.$$.ptr||Nt(`Cannot pass deleted object as a pointer of type ${this.name}`),c.$$.ptrType.isConst&&Nt(`Cannot convert argument of type ${c.$$.ptrType.name} to parameter type ${this.name}`);var d=c.$$.ptrType.registeredClass,p=Za(c.$$.ptr,d,this.registeredClass);return p}function Ja(o){return this.fromWireType(ke[o>>2])}var n0=()=>{Object.assign(ja.prototype,{getPointee(o){return this.rawGetPointee&&(o=this.rawGetPointee(o)),o},destructor(o){this.rawDestructor?.(o)},argPackAdvance:Ei,readValueFromPointer:Ja,fromWireType:af})};function ja(o,c,d,p,v,b,R,L,k,Y,te){this.name=o,this.registeredClass=c,this.isReference=d,this.isConst=p,this.isSmartPointer=v,this.pointeeType=b,this.sharingPolicy=R,this.rawGetPointee=L,this.rawConstructor=k,this.rawShare=Y,this.rawDestructor=te,!v&&c.baseClass===void 0?p?(this.toWireType=Qg,this.destructorFunction=null):(this.toWireType=t0,this.destructorFunction=null):this.toWireType=e0}var lf=(o,c,d)=>{t.hasOwnProperty(o)||Xa("Replacing nonexistent public symbol"),t[o].overloadTable!==void 0&&d!==void 0?t[o].overloadTable[d]=c:(t[o]=c,t[o].argCount=d)},uf=[],Qa,Pe=o=>{var c=uf[o];return c||(uf[o]=c=Qa.get(o)),w(Qa.get(o)==c,"JavaScript-side Wasm function table mirror is out of date!"),c},Ai=(o,c,d=!1)=>{w(!d,"Async bindings are only supported with JSPI."),o=Bt(o);function p(){var b=Pe(c);return b}var v=p();return typeof v!="function"&&Nt(`unknown function pointer with signature ${o}: ${c}`),v};class i0 extends Error{}var hf=o=>{var c=Cf(o),d=Bt(c);return pi(c),d},Ur=(o,c)=>{var d=[],p={};function v(b){if(!p[b]&&!Yt[b]){if(zn[b]){zn[b].forEach(v);return}d.push(b),p[b]=!0}}throw c.forEach(v),new i0(`${o}: `+d.map(hf).join([", "]))},fi=(o,c,d)=>{o.forEach(L=>zn[L]=c);function p(L){var k=d(L);k.length!==o.length&&Xa("Mismatched type converter count");for(var Y=0;Y<o.length;++Y)si(o[Y],k[Y])}var v=new Array(c.length),b=[],R=0;c.forEach((L,k)=>{Yt.hasOwnProperty(L)?v[k]=Yt[L]:(b.push(L),Gt.hasOwnProperty(L)||(Gt[L]=[]),Gt[L].push(()=>{v[k]=Yt[L],++R,R===b.length&&p(v)}))}),b.length===0&&p(v)},r0=(o,c,d,p,v,b,R,L,k,Y,te,fe,ve)=>{te=Bt(te),b=Ai(v,b),L&&=Ai(R,L),Y&&=Ai(k,Y),ve=Ai(fe,ve);var _e=Jg(te);Mu(_e,function(){Ur(`Cannot construct ${te} due to unbound types`,[p])}),fi([o,c,d],p?[p]:[],we=>{we=we[0];var dt,Lt;p?(dt=we.registeredClass,Lt=dt.instancePrototype):Lt=Ya.prototype;var It=Ka(te,function(...Kt){if(Object.getPrototypeOf(this)!==jt)throw new fr(`Use 'new' to construct ${te}`);if(kt.constructor_body===void 0)throw new fr(`${te} has no accessible constructor`);var Mo=kt.constructor_body[Kt.length];if(Mo===void 0)throw new fr(`Tried to invoke ctor of ${te} with invalid number of parameters (${Kt.length}) - expected (${Object.keys(kt.constructor_body).toString()}) parameters instead!`);return Mo.apply(this,Kt)}),jt=Object.create(Lt,{constructor:{value:It}});It.prototype=jt;var kt=new jg(te,It,jt,ve,dt,b,L,Y);kt.baseClass&&(kt.baseClass.__derivedClasses??=[],kt.baseClass.__derivedClasses.push(kt));var Gn=new ja(te,kt,!0,!1,!1),An=new ja(te+"*",kt,!1,!1,!1),$n=new ja(te+" const*",kt,!1,!0,!1);return of[o]={pointerType:An,constPointerType:$n},lf(_e,It),[Gn,An,$n]})},bu=o=>{for(;o.length;){var c=o.pop(),d=o.pop();d(c)}};function df(o){for(var c=1;c<o.length;++c)if(o[c]!==null&&o[c].destructorFunction===void 0)return!0;return!1}function s0(o,c,d,p,v){if(o<c||o>d){var b=c==d?c:`${c} to ${d}`;v(`function ${p} called with ${o} arguments, expected ${b}`)}}function o0(o,c,d,p){var v=df(o),b=o.length-2,R=[],L=["fn"];c&&L.push("thisWired");for(var k=0;k<b;++k)R.push(`arg${k}`),L.push(`arg${k}Wired`);R=R.join(","),L=L.join(",");var Y=`return function (${R}) {
`;Y+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,v&&(Y+=`var destructors = [];
`);var te=v?"destructors":"null",fe=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];c&&(Y+=`var thisWired = classParam['toWireType'](${te}, this);
`);for(var k=0;k<b;++k)Y+=`var arg${k}Wired = argType${k}['toWireType'](${te}, arg${k});
`,fe.push(`argType${k}`);if(Y+=(d||p?"var rv = ":"")+`invoker(${L});
`,v)Y+=`runDestructors(destructors);
`;else for(var k=c?1:2;k<o.length;++k){var ve=k===1?"thisWired":"arg"+(k-2)+"Wired";o[k].destructorFunction!==null&&(Y+=`${ve}_dtor(${ve});
`,fe.push(`${ve}_dtor`))}return d&&(Y+=`var ret = retType['fromWireType'](rv);
return ret;
`),Y+=`}
`,fe.push("checkArgCount","minArgs","maxArgs"),Y=`if (arguments.length !== ${fe.length}){ throw new Error(humanName + "Expected ${fe.length} closure arguments " + arguments.length + " given."); }
${Y}`,[fe,Y]}function a0(o){for(var c=o.length-2,d=o.length-1;d>=2&&o[d].optional;--d)c--;return c}function ec(o,c,d,p,v,b){var R=c.length;R<2&&Nt("argTypes array size mismatch! Must at least get return value and 'this' types!"),w(!b,"Async bindings are only supported with JSPI.");for(var L=c[1]!==null&&d!==null,k=df(c),Y=c[0].name!=="void",te=R-2,fe=a0(c),ve=[o,Nt,p,v,bu,c[0],c[1]],_e=0;_e<R-2;++_e)ve.push(c[_e+2]);if(!k)for(var _e=L?1:2;_e<c.length;++_e)c[_e].destructorFunction!==null&&ve.push(c[_e].destructorFunction);ve.push(s0,fe,te);let[we,dt]=o0(c,L,Y,b);var Lt=new Function(...we,dt)(...ve);return Ka(o,Lt)}var tc=(o,c)=>{for(var d=[],p=0;p<o;p++)d.push(ke[c+p*4>>2]);return d},wu=o=>{o=o.trim();let c=o.indexOf("(");return c===-1?o:(w(o.endsWith(")"),"Parentheses for argument names should match."),o.slice(0,c))},c0=(o,c,d,p,v,b,R,L,k)=>{var Y=tc(d,p);c=Bt(c),c=wu(c),b=Ai(v,b,L),fi([],[o],te=>{te=te[0];var fe=`${te.name}.${c}`;function ve(){Ur(`Cannot call ${fe} due to unbound types`,Y)}c.startsWith("@@")&&(c=Symbol[c.substring(2)]);var _e=te.registeredClass.constructor;return _e[c]===void 0?(ve.argCount=d-1,_e[c]=ve):(Su(_e,c,fe),_e[c].overloadTable[d-1]=ve),fi([],Y,we=>{var dt=[we[0],null].concat(we.slice(1)),Lt=ec(fe,dt,null,b,R,L);if(_e[c].overloadTable===void 0?(Lt.argCount=d-1,_e[c]=Lt):_e[c].overloadTable[d-1]=Lt,te.registeredClass.__derivedClasses)for(let It of te.registeredClass.__derivedClasses)It.constructor.hasOwnProperty(c)||(It.constructor[c]=Lt);return[]}),[]})},l0=(o,c,d,p,v,b)=>{w(c>0);var R=tc(c,d);v=Ai(p,v),fi([],[o],L=>{L=L[0];var k=`constructor ${L.name}`;if(L.registeredClass.constructor_body===void 0&&(L.registeredClass.constructor_body=[]),L.registeredClass.constructor_body[c-1]!==void 0)throw new fr(`Cannot register multiple constructors with identical number of parameters (${c-1}) for class '${L.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return L.registeredClass.constructor_body[c-1]=()=>{Ur(`Cannot construct ${L.name} due to unbound types`,R)},fi([],R,Y=>(Y.splice(1,0,null),L.registeredClass.constructor_body[c-1]=ec(k,Y,null,v,b),[])),[]})},u0=(o,c,d,p,v,b,R,L,k,Y)=>{var te=tc(d,p);c=Bt(c),c=wu(c),b=Ai(v,b,k),fi([],[o],fe=>{fe=fe[0];var ve=`${fe.name}.${c}`;c.startsWith("@@")&&(c=Symbol[c.substring(2)]),L&&fe.registeredClass.pureVirtualFunctions.push(c);function _e(){Ur(`Cannot call ${ve} due to unbound types`,te)}var we=fe.registeredClass.instancePrototype,dt=we[c];return dt===void 0||dt.overloadTable===void 0&&dt.className!==fe.name&&dt.argCount===d-2?(_e.argCount=d-2,_e.className=fe.name,we[c]=_e):(Su(we,c,ve),we[c].overloadTable[d-2]=_e),fi([],te,Lt=>{var It=ec(ve,Lt,fe,b,R,k);return we[c].overloadTable===void 0?(It.argCount=d-2,we[c]=It):we[c].overloadTable[d-2]=It,[]}),[]})},ff=(o,c,d)=>(o instanceof Object||Nt(`${d} with invalid "this": ${o}`),o instanceof c.registeredClass.constructor||Nt(`${d} incompatible with "this" of type ${o.constructor.name}`),o.$$.ptr||Nt(`cannot call emscripten binding method ${d} on deleted object`),Za(o.$$.ptr,o.$$.ptrType.registeredClass,c.registeredClass)),h0=(o,c,d,p,v,b,R,L,k,Y)=>{c=Bt(c),v=Ai(p,v),fi([],[o],te=>{te=te[0];var fe=`${te.name}.${c}`,ve={get(){Ur(`Cannot access ${fe} due to unbound types`,[d,R])},enumerable:!0,configurable:!0};return k?ve.set=()=>Ur(`Cannot access ${fe} due to unbound types`,[d,R]):ve.set=_e=>Nt(fe+" is a read-only property"),Object.defineProperty(te.registeredClass.instancePrototype,c,ve),fi([],k?[d,R]:[d],_e=>{var we=_e[0],dt={get(){var It=ff(this,te,fe+" getter");return we.fromWireType(v(b,It))},enumerable:!0};if(k){k=Ai(L,k);var Lt=_e[1];dt.set=function(It){var jt=ff(this,te,fe+" setter"),kt=[];k(Y,jt,Lt.toWireType(kt,It)),bu(kt)}}return Object.defineProperty(te.registeredClass.instancePrototype,c,dt),[]}),[]})},d0=(o,c,d)=>{o=Bt(o),fi([],[c],p=>(p=p[0],t[o]=p.fromWireType(d),[]))},pf=[],Ri=[0,1,,1,null,1,!0,1,!1,1],Tu=o=>{o>9&&--Ri[o+1]===0&&(w(Ri[o]!==void 0,"Decref for unallocated handle."),Ri[o]=void 0,pf.push(o))},hn={toValue:o=>(o||Nt(`Cannot use deleted val. handle = ${o}`),w(o===2||Ri[o]!==void 0&&o%2===0,`invalid handle: ${o}`),Ri[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let c=pf.pop()||Ri.length;return Ri[c]=o,Ri[c+1]=1,c}}}},mf={name:"emscripten::val",fromWireType:o=>{var c=hn.toValue(o);return Tu(o),c},toWireType:(o,c)=>hn.toHandle(c),argPackAdvance:Ei,readValueFromPointer:Ja,destructorFunction:null},gf=o=>si(o,mf),f0=(o,c,d)=>{switch(c){case 1:return d?function(p){return this.fromWireType(qe[p])}:function(p){return this.fromWireType(Re[p])};case 2:return d?function(p){return this.fromWireType(rt[p>>1])}:function(p){return this.fromWireType(Rt[p>>1])};case 4:return d?function(p){return this.fromWireType(Se[p>>2])}:function(p){return this.fromWireType(ke[p>>2])};default:throw new TypeError(`invalid integer width (${c}): ${o}`)}},p0=(o,c,d,p)=>{c=Bt(c);function v(){}v.values={},si(o,{name:c,constructor:v,fromWireType:function(b){return this.constructor.values[b]},toWireType:(b,R)=>R.value,argPackAdvance:Ei,readValueFromPointer:f0(c,d,p),destructorFunction:null}),Mu(c,v)},xo=(o,c)=>{var d=Yt[o];return d===void 0&&Nt(`${c} has unknown type ${hf(o)}`),d},m0=(o,c,d)=>{var p=xo(o,"enum");c=Bt(c);var v=p.constructor,b=Object.create(p.constructor.prototype,{value:{value:d},constructor:{value:Ka(`${p.name}_${c}`,function(){})}});v.values[d]=b,v[c]=b},g0=(o,c)=>{switch(c){case 4:return function(d){return this.fromWireType(pt[d>>2])};case 8:return function(d){return this.fromWireType(xe[d>>3])};default:throw new TypeError(`invalid float width (${c}): ${o}`)}},_0=(o,c,d)=>{c=Bt(c),si(o,{name:c,fromWireType:p=>p,toWireType:(p,v)=>{if(typeof v!="number"&&typeof v!="boolean")throw new TypeError(`Cannot convert ${Fr(v)} to ${this.name}`);return v},argPackAdvance:Ei,readValueFromPointer:g0(c,d),destructorFunction:null})},v0=(o,c,d,p,v,b,R,L)=>{var k=tc(c,d);o=Bt(o),o=wu(o),v=Ai(p,v,R),Mu(o,function(){Ur(`Cannot call ${o} due to unbound types`,k)},c-1),fi([],k,Y=>{var te=[Y[0],null].concat(Y.slice(1));return lf(o,ec(o,te,null,v,b,R),c-1),[]})},y0=(o,c,d,p,v)=>{c=Bt(c);let b=p===0,R=k=>k;if(b){var L=32-8*d;R=k=>k<<L>>>L,v=R(v)}si(o,{name:c,fromWireType:R,toWireType:(k,Y)=>{if(typeof Y!="number"&&typeof Y!="boolean")throw new TypeError(`Cannot convert "${Fr(Y)}" to ${c}`);return tf(c,Y,p,v),Y},argPackAdvance:Ei,readValueFromPointer:ef(c,d,p!==0),destructorFunction:null})},x0=(o,c,d)=>{var p=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],v=p[c];function b(R){var L=ke[R>>2],k=ke[R+4>>2];return new v(qe.buffer,k,L)}d=Bt(d),si(o,{name:d,fromWireType:b,argPackAdvance:Ei,readValueFromPointer:b},{ignoreDuplicateRegistrations:!0})},S0=Object.assign({optional:!0},mf),M0=(o,c)=>{si(o,S0)},Or=(o,c,d)=>(w(typeof d=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),vo(o,Re,c,d)),b0=(o,c)=>{c=Bt(c);var d=!0;si(o,{name:c,fromWireType(p){var v=ke[p>>2],b=p+4,R;if(d)for(var L=b,k=0;k<=v;++k){var Y=b+k;if(k==v||Re[Y]==0){var te=Y-L,fe=at(L,te);R===void 0?R=fe:(R+="\0",R+=fe),L=Y+1}}else{for(var ve=new Array(v),k=0;k<v;++k)ve[k]=String.fromCharCode(Re[b+k]);R=ve.join("")}return pi(p),R},toWireType(p,v){v instanceof ArrayBuffer&&(v=new Uint8Array(v));var b,R=typeof v=="string";R||ArrayBuffer.isView(v)&&v.BYTES_PER_ELEMENT==1||Nt("Cannot pass non-string to std::string"),d&&R?b=dr(v):b=v.length;var L=Cu(4+b+1),k=L+4;if(ke[L>>2]=b,R)if(d)Or(v,k,b+1);else for(var Y=0;Y<b;++Y){var te=v.charCodeAt(Y);te>255&&(pi(L),Nt("String has UTF-16 code units that do not fit in 8 bits")),Re[k+Y]=te}else Re.set(v,k);return p!==null&&p.push(pi,L),L},argPackAdvance:Ei,readValueFromPointer:Ja,destructorFunction(p){pi(p)}})},_f=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,w0=(o,c)=>{w(o%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var d=o>>1,p=d+c/2,v=d;!(v>=p)&&Rt[v];)++v;if(v-d>16&&_f)return _f.decode(Rt.subarray(d,v));for(var b="",R=d;!(R>=p);++R){var L=Rt[R];if(L==0)break;b+=String.fromCharCode(L)}return b},T0=(o,c,d)=>{if(w(c%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),w(typeof d=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),d??=2147483647,d<2)return 0;d-=2;for(var p=c,v=d<o.length*2?d/2:o.length,b=0;b<v;++b){var R=o.charCodeAt(b);rt[c>>1]=R,c+=2}return rt[c>>1]=0,c-p},E0=o=>o.length*2,A0=(o,c)=>{w(o%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var d="",p=0;!(p>=c/4);p++){var v=Se[o+p*4>>2];if(!v)break;d+=String.fromCodePoint(v)}return d},R0=(o,c,d)=>{if(w(c%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),w(typeof d=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),d??=2147483647,d<4)return 0;for(var p=c,v=p+d-4,b=0;b<o.length;++b){var R=o.codePointAt(b);if(R>65535&&b++,Se[c>>2]=R,c+=4,c+4>v)break}return Se[c>>2]=0,c-p},C0=o=>{for(var c=0,d=0;d<o.length;++d){var p=o.codePointAt(d);p>65535&&d++,c+=4}return c},P0=(o,c,d)=>{d=Bt(d);var p,v,b,R;c===2?(p=w0,v=T0,R=E0,b=L=>Rt[L>>1]):c===4&&(p=A0,v=R0,R=C0,b=L=>ke[L>>2]),si(o,{name:d,fromWireType:L=>{for(var k=ke[L>>2],Y,te=L+4,fe=0;fe<=k;++fe){var ve=L+4+fe*c;if(fe==k||b(ve)==0){var _e=ve-te,we=p(te,_e);Y===void 0?Y=we:(Y+="\0",Y+=we),te=ve+c}}return pi(L),Y},toWireType:(L,k)=>{typeof k!="string"&&Nt(`Cannot pass non-string to C++ string type ${d}`);var Y=R(k),te=Cu(4+Y+c);return ke[te>>2]=Y/c,v(k,te+4,Y+c),L!==null&&L.push(pi,te),te},argPackAdvance:Ei,readValueFromPointer:Ja,destructorFunction(L){pi(L)}})},I0=(o,c)=>{gf(o)},L0=(o,c)=>{c=Bt(c),si(o,{isVoid:!0,name:c,argPackAdvance:0,fromWireType:()=>{},toWireType:(d,p)=>{}})},N0=()=>{throw new ie},vf=(o,c,d)=>{var p=[],v=o.toWireType(p,d);return p.length&&(ke[c>>2]=hn.toHandle(p)),v},D0=(o,c,d)=>(o=hn.toValue(o),c=xo(c,"emval::as"),vf(c,d,o)),F0=(o,c)=>(o=hn.toValue(o),c=xo(c,"emval::as"),c.toWireType(null,o)),nc=[],U0=(o,c,d,p)=>(o=nc[o],c=hn.toValue(c),o(null,c,d,p)),O0={},Eu=o=>{var c=O0[o];return c===void 0?Bt(o):c},B0=(o,c,d,p,v)=>(o=nc[o],c=hn.toValue(c),d=Eu(d),o(c,c[d],p,v)),yf=()=>globalThis,k0=o=>o===0?hn.toHandle(yf()):(o=Eu(o),hn.toHandle(yf()[o])),z0=o=>{var c=nc.length;return nc.push(o),c},G0=(o,c)=>{for(var d=new Array(o),p=0;p<o;++p)d[p]=xo(ke[c+p*4>>2],`parameter ${p}`);return d},V0=(o,c,d)=>{var p=G0(o,c),v=p.shift();o--;var b=`return function (obj, func, destructorsRef, args) {
`,R=0,L=[];d===0&&L.push("obj");for(var k=["retType"],Y=[v],te=0;te<o;++te)L.push(`arg${te}`),k.push(`argType${te}`),Y.push(p[te]),b+=`  var arg${te} = argType${te}.readValueFromPointer(args${R?"+"+R:""});
`,R+=p[te].argPackAdvance;var fe=d===1?"new func":"func.call";b+=`  var rv = ${fe}(${L.join(", ")});
`,v.isVoid||(k.push("emval_returnValue"),Y.push(vf),b+=`  return emval_returnValue(retType, destructorsRef, rv);
`),b+=`};
`;var ve=new Function(...k,b)(...Y),_e=`methodCaller<(${p.map(we=>we.name).join(", ")}) => ${v.name}>`;return z0(Ka(_e,ve))},H0=(o,c)=>(o=hn.toValue(o),c=hn.toValue(c),hn.toHandle(o[c])),W0=o=>{o>9&&(Ri[o+1]+=1)},X0=o=>(o=hn.toValue(o),typeof o=="number"),$0=o=>(o=hn.toValue(o),typeof o=="string"),q0=()=>hn.toHandle([]),Y0=o=>hn.toHandle(Eu(o)),K0=o=>{var c=hn.toValue(o);bu(c),Tu(o)},Z0=(o,c)=>{o=xo(o,"_emval_take_value");var d=o.readValueFromPointer(c);return hn.toHandle(d)},J0=o=>{throw o=hn.toValue(o),o},j0=o=>o%4===0&&(o%100!==0||o%400===0),Q0=[0,31,60,91,121,152,182,213,244,274,305,335],e_=[0,31,59,90,120,151,181,212,243,273,304,334],xf=o=>{var c=j0(o.getFullYear()),d=c?Q0:e_,p=d[o.getMonth()]+o.getDate()-1;return p},t_=9007199254740992,n_=-9007199254740992,Au=o=>o<n_||o>t_?NaN:Number(o);function i_(o,c){o=Au(o);var d=new Date(o*1e3);Se[c>>2]=d.getSeconds(),Se[c+4>>2]=d.getMinutes(),Se[c+8>>2]=d.getHours(),Se[c+12>>2]=d.getDate(),Se[c+16>>2]=d.getMonth(),Se[c+20>>2]=d.getFullYear()-1900,Se[c+24>>2]=d.getDay();var p=xf(d)|0;Se[c+28>>2]=p,Se[c+36>>2]=-(d.getTimezoneOffset()*60);var v=new Date(d.getFullYear(),0,1),b=new Date(d.getFullYear(),6,1).getTimezoneOffset(),R=v.getTimezoneOffset(),L=(b!=R&&d.getTimezoneOffset()==Math.min(R,b))|0;Se[c+32>>2]=L}var r_=function(o){var c=(()=>{var d=new Date(Se[o+20>>2]+1900,Se[o+16>>2],Se[o+12>>2],Se[o+8>>2],Se[o+4>>2],Se[o>>2],0),p=Se[o+32>>2],v=d.getTimezoneOffset(),b=new Date(d.getFullYear(),0,1),R=new Date(d.getFullYear(),6,1).getTimezoneOffset(),L=b.getTimezoneOffset(),k=Math.min(L,R);if(p<0)Se[o+32>>2]=+(R!=L&&k==v);else if(p>0!=(k==v)){var Y=Math.max(L,R),te=p>0?k:Y;d.setTime(d.getTime()+(te-v)*6e4)}Se[o+24>>2]=d.getDay();var fe=xf(d)|0;Se[o+28>>2]=fe,Se[o>>2]=d.getSeconds(),Se[o+4>>2]=d.getMinutes(),Se[o+8>>2]=d.getHours(),Se[o+12>>2]=d.getDate(),Se[o+16>>2]=d.getMonth(),Se[o+20>>2]=d.getYear();var ve=d.getTime();return isNaN(ve)?-1:ve/1e3})();return BigInt(c)},s_=(o,c,d,p)=>{var v=new Date().getFullYear(),b=new Date(v,0,1),R=new Date(v,6,1),L=b.getTimezoneOffset(),k=R.getTimezoneOffset(),Y=Math.max(L,k);ke[o>>2]=Y*60,Se[c>>2]=+(L!=k);var te=_e=>{var we=_e>=0?"-":"+",dt=Math.abs(_e),Lt=String(Math.floor(dt/60)).padStart(2,"0"),It=String(dt%60).padStart(2,"0");return`UTC${we}${Lt}${It}`},fe=te(L),ve=te(k);w(fe),w(ve),w(dr(fe)<=16,`timezone name truncated to fit in TZNAME_MAX (${fe})`),w(dr(ve)<=16,`timezone name truncated to fit in TZNAME_MAX (${ve})`),k<L?(Or(fe,d,17),Or(ve,p,17)):(Or(fe,p,17),Or(ve,d,17))},Sf=()=>performance.now(),Mf=()=>Date.now(),o_=1,a_=o=>o>=0&&o<=3;function c_(o,c,d){if(c=Au(c),!a_(o))return 28;var p;if(o===0)p=Mf();else if(o_)p=Sf();else return 52;var v=Math.round(p*1e3*1e3);return Ce[d>>3]=BigInt(v),0}var ic=[],l_=(o,c)=>{w(Array.isArray(ic)),w(c%16==0),ic.length=0;for(var d;d=Re[o++];){var p=String.fromCharCode(d),v=["d","f","i","p"];v.push("j"),w(v.includes(p),`Invalid character ${d}("${p}") in readEmAsmArgs! Use only [${v}], and do not specify "v" for void return argument.`);var b=d!=105;b&=d!=112,c+=b&&c%8?4:0,ic.push(d==112?ke[c>>2]:d==106?Ce[c>>3]:d==105?Se[c>>2]:xe[c>>3]),c+=b?8:4}return ic},u_=(o,c,d)=>{var p=l_(c,d);return w(Rf.hasOwnProperty(o),`No EM_ASM constant found at address ${o}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Rf[o](...p)},h_=(o,c,d)=>u_(o,c,d),bf=()=>2147483648,d_=()=>bf(),f_=(o,c)=>(w(c,"alignment argument is required"),Math.ceil(o/c)*c),p_=o=>{var c=$e.buffer,d=(o-c.byteLength+65535)/65536|0;try{return $e.grow(d),ze(),1}catch(p){T(`growMemory: Attempted to grow heap from ${c.byteLength} bytes to ${o} bytes, but got error: ${p}`)}},m_=o=>{var c=Re.length;o>>>=0,w(o>c);var d=bf();if(o>d)return T(`Cannot enlarge memory, requested ${o} bytes, but the limit is ${d} bytes!`),!1;for(var p=1;p<=4;p*=2){var v=c*(1+.2/p);v=Math.min(v,o+100663296);var b=Math.min(d,f_(Math.max(o,v),65536)),R=p_(b);if(R)return!0}return T(`Failed to grow the heap from ${c} bytes to ${b} bytes, not enough memory!`),!1},Ru={},g_=()=>h||"./this.program",So=()=>{if(!So.strings){var o=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:g_()};for(var d in Ru)Ru[d]===void 0?delete c[d]:c[d]=Ru[d];var p=[];for(var d in c)p.push(`${d}=${c[d]}`);So.strings=p}return So.strings},__=(o,c)=>{var d=0,p=0;for(var v of So()){var b=c+d;ke[o+p>>2]=b,d+=Or(v,b,1/0)+1,p+=4}return 0},v_=(o,c)=>{var d=So();ke[o>>2]=d.length;var p=0;for(var v of d)p+=dr(v)+1;return ke[c>>2]=p,0},wf=0,Tf=()=>de||wf>0,y_=o=>{M=o,Tf()||(t.onExit?.(o),D=!0),f(o,new Fe(o))},x_=(o,c)=>{if(M=o,Oy(),Tf()&&!c){var d=`program exited (with status: ${o}), but keepRuntimeAlive() is set (counter=${wf}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Le?.(d),T(d)}y_(o)},S_=x_;function M_(o){try{var c=ft.getStreamFromFD(o);return E.close(c),0}catch(d){if(typeof E>"u"||d.name!=="ErrnoError")throw d;return d.errno}}var b_=(o,c,d,p)=>{for(var v=0,b=0;b<d;b++){var R=ke[c>>2],L=ke[c+4>>2];c+=8;var k=E.read(o,qe,R,L,p);if(k<0)return-1;if(v+=k,k<L)break;typeof p<"u"&&(p+=k)}return v};function w_(o,c,d,p){try{var v=ft.getStreamFromFD(o),b=b_(v,c,d);return ke[p>>2]=b,0}catch(R){if(typeof E>"u"||R.name!=="ErrnoError")throw R;return R.errno}}function T_(o,c,d,p){c=Au(c);try{if(isNaN(c))return 61;var v=ft.getStreamFromFD(o);return E.llseek(v,c,d),Ce[p>>3]=BigInt(v.position),v.getdents&&c===0&&d===0&&(v.getdents=null),0}catch(b){if(typeof E>"u"||b.name!=="ErrnoError")throw b;return b.errno}}var E_=(o,c,d,p)=>{for(var v=0,b=0;b<d;b++){var R=ke[c>>2],L=ke[c+4>>2];c+=8;var k=E.write(o,qe,R,L,p);if(k<0)return-1;if(v+=k,k<L)break;typeof p<"u"&&(p+=k)}return v};function A_(o,c,d,p){try{var v=ft.getStreamFromFD(o),b=E_(v,c,d);return ke[p>>2]=b,0}catch(R){if(typeof E>"u"||R.name!=="ErrnoError")throw R;return R.errno}}var R_=o=>o,C_=o=>{var c=t["_"+o];return w(c,"Cannot call unknown function "+o+", make sure it is exported"),c},P_=(o,c)=>{w(o.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),qe.set(o,c)},rc=o=>Df(o),I_=o=>{var c=dr(o)+1,d=rc(c);return Or(o,d,c),d},Ef=(o,c,d,p,v)=>{var b={string:we=>{var dt=0;return we!=null&&we!==0&&(dt=I_(we)),dt},array:we=>{var dt=rc(we.length);return P_(we,dt),dt}};function R(we){return c==="string"?at(we):c==="boolean"?!!we:we}var L=C_(o),k=[],Y=0;if(w(c!=="array",'Return type should not be "array".'),p)for(var te=0;te<p.length;te++){var fe=b[d[te]];fe?(Y===0&&(Y=Z()),k[te]=fe(p[te])):k[te]=p[te]}var ve=L(...k);function _e(we){return Y!==0&&K(Y),R(we)}return ve=_e(ve),ve},L_=(o,c,d,p)=>(...v)=>Ef(o,c,d,v,p),N_=(...o)=>E.createPath(...o),D_=(...o)=>E.unlink(...o),F_=(...o)=>E.createLazyFile(...o),U_=(...o)=>E.createDevice(...o),O_=o=>sc(o),B_=o=>Lu(o),k_=o=>{var c=Z(),d=rc(4),p=rc(4);Uf(o,d,p);var v=ke[d>>2],b=ke[p>>2],R=at(v);pi(v);var L;return b&&(L=at(b),pi(b)),K(c),[R,L]},Af=o=>k_(o);E.createPreloadedFile=vt,E.staticInit(),Yg(),n0(),w(Ri.length===10),t.noExitRuntime&&(de=t.noExitRuntime),t.preloadPlugins&&(Je=t.preloadPlugins),t.print&&(I=t.print),t.printErr&&(T=t.printErr),t.wasmBinary&&(F=t.wasmBinary),V_(),t.arguments&&(u=t.arguments),t.thisProgram&&(h=t.thisProgram),w(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),w(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),w(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),w(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),w(typeof t.read>"u","Module.read option was removed"),w(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),w(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),w(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),w(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),w(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),w(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),w(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),w(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=be,t.removeRunDependency=Ke,t.ccall=Ef,t.cwrap=L_,t.FS_createPreloadedFile=vt,t.FS_unlink=D_,t.FS_createPath=N_,t.FS_createDevice=U_,t.FS=E,t.FS_createDataFile=nt,t.FS_createLazyFile=F_,t.MEMFS=q;var z_=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];z_.forEach(Ze);var G_=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];G_.forEach(ct),t.incrementExceptionRefcount=O_,t.decrementExceptionRefcount=B_,t.getExceptionMessage=Af;function V_(){Me("fetchSettings")}var Rf={707192:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(o){Object.defineProperty(t,o,{get:function(){return t["get_"+o]()},set:function(c){},enumerable:!0,configurable:!0})})}},Cf=J("___getTypeName"),Cu=J("_malloc"),H_=J("___cxa_free_exception"),Pu=J("_fflush"),pi=J("_free"),Iu=J("_emscripten_stack_get_end"),W_=J("_emscripten_stack_get_base"),Pf=J("_strerror"),Ae=J("_setThrew"),If=J("__emscripten_tempret_set"),Lf=J("_emscripten_stack_init"),X_=J("_emscripten_stack_get_free"),Nf=J("__emscripten_stack_restore"),Df=J("__emscripten_stack_alloc"),Ff=J("_emscripten_stack_get_current"),Lu=J("___cxa_decrement_exception_refcount"),sc=J("___cxa_increment_exception_refcount"),Uf=J("___get_exception_message"),Of=J("___cxa_can_catch"),Bf=J("___cxa_get_exception_ptr");function $_(o){Cf=et("__getTypeName",1),Cu=et("malloc",1),H_=et("__cxa_free_exception",1),Pu=et("fflush",1),pi=et("free",1),Iu=o.emscripten_stack_get_end,W_=o.emscripten_stack_get_base,Pf=et("strerror",1),Ae=et("setThrew",2),If=et("_emscripten_tempret_set",1),Lf=o.emscripten_stack_init,X_=o.emscripten_stack_get_free,Nf=o._emscripten_stack_restore,Df=o._emscripten_stack_alloc,Ff=o.emscripten_stack_get_current,Lu=et("__cxa_decrement_exception_refcount",1),sc=et("__cxa_increment_exception_refcount",1),Uf=et("__get_exception_message",3),Of=et("__cxa_can_catch",3),Bf=et("__cxa_get_exception_ptr",1)}var kf={__assert_fail:Mt,__cxa_begin_catch:un,__cxa_current_primary_exception:wi,__cxa_end_catch:fo,__cxa_find_matching_catch_2:zi,__cxa_find_matching_catch_3:po,__cxa_find_matching_catch_4:Ga,__cxa_rethrow:mo,__cxa_rethrow_primary_exception:ms,__cxa_throw:Va,__cxa_uncaught_exceptions:Ha,__resumeException:Dr,__syscall_dup3:Sn,__syscall_fcntl64:Ot,__syscall_fstat64:Gi,__syscall_ioctl:Mn,__syscall_lstat64:gs,__syscall_newfstatat:Ti,__syscall_openat:Vi,__syscall_stat64:Dt,_abort_js:fn,_embind_register_bigint:kg,_embind_register_bool:zg,_embind_register_class:r0,_embind_register_class_class_function:c0,_embind_register_class_constructor:l0,_embind_register_class_function:u0,_embind_register_class_property:h0,_embind_register_constant:d0,_embind_register_emval:gf,_embind_register_enum:p0,_embind_register_enum_value:m0,_embind_register_float:_0,_embind_register_function:v0,_embind_register_integer:y0,_embind_register_memory_view:x0,_embind_register_optional:M0,_embind_register_std_string:b0,_embind_register_std_wstring:P0,_embind_register_user_type:I0,_embind_register_void:L0,_emscripten_throw_longjmp:N0,_emval_as:D0,_emval_as_int64:F0,_emval_call:U0,_emval_call_method:B0,_emval_decref:Tu,_emval_get_global:k0,_emval_get_method_caller:V0,_emval_get_property:H0,_emval_incref:W0,_emval_is_number:X0,_emval_is_string:$0,_emval_new_array:q0,_emval_new_cstring:Y0,_emval_run_destructors:K0,_emval_take_value:Z0,_emval_throw:J0,_localtime_js:i_,_mktime_js:r_,_tzset_js:s_,clock_time_get:c_,emscripten_asm_const_int:h_,emscripten_date_now:Mf,emscripten_get_heap_max:d_,emscripten_get_now:Sf,emscripten_resize_heap:m_,environ_get:__,environ_sizes_get:v_,exit:S_,fd_close:M_,fd_read:w_,fd_seek:T_,fd_write:A_,invoke_ddd:Ty,invoke_dddi:Ov,invoke_dddidi:Bv,invoke_ddidi:Uv,invoke_di:kv,invoke_didd:py,invoke_dii:Av,invoke_diii:av,invoke_diiii:Fv,invoke_diiiidd:Nv,invoke_diiiidi:uv,invoke_diiiii:tv,invoke_diiiiii:gv,invoke_diiiiiii:zv,invoke_diiiiiiiii:pv,invoke_diiiiiiiiiiii:mv,invoke_fiii:Ny,invoke_i:nv,invoke_id:Qv,invoke_ii:K_,invoke_iid:Zv,invoke_iidiii:wv,invoke_iidiiid:Mv,invoke_iidiiiiidi:Tv,invoke_iii:q_,invoke_iiid:Ev,invoke_iiididdddddd:bv,invoke_iiidiiiiiiii:Sv,invoke_iiii:j_,invoke_iiiidddiiiii:Vv,invoke_iiiii:ov,invoke_iiiiid:hy,invoke_iiiiii:ry,invoke_iiiiiii:jv,invoke_iiiiiiii:Kv,invoke_iiiiiiiidd:dy,invoke_iiiiiiiii:Lv,invoke_iiiiiiiiid:wy,invoke_iiiiiiiiii:ny,invoke_iiiiiiiiiidddiiiiiiiii:xv,invoke_iiiiiiiiiii:ey,invoke_iiiiiiiiiiii:Dy,invoke_iiiiiiiiiiiii:Ly,invoke_iiiiiiiiiiiiii:_y,invoke_iiij:iy,invoke_iiji:ty,invoke_j:Py,invoke_ji:My,invoke_jiiii:sy,invoke_jij:vy,invoke_v:J_,invoke_vi:Z_,invoke_vid:Jv,invoke_viddd:oy,invoke_vidddd:ay,invoke_vidi:Dv,invoke_vidiii:vv,invoke_vif:Ry,invoke_vii:ev,invoke_viid:Pv,invoke_viiddidi:uy,invoke_viiddii:Gv,invoke_viidi:Cv,invoke_viidii:lv,invoke_viidiii:qv,invoke_viidiiid:Xv,invoke_viidiiiii:yv,invoke_viidiiiiidi:Yv,invoke_viidiiiiiiii:_v,invoke_viii:Y_,invoke_viiid:dv,invoke_viiidd:cy,invoke_viiidi:Rv,invoke_viiididdddddd:$v,invoke_viiidiiiiiiii:Wv,invoke_viiii:rv,invoke_viiiiddd:ly,invoke_viiiidi:Ey,invoke_viiiifi:Ay,invoke_viiiii:Q_,invoke_viiiiid:hv,invoke_viiiiii:iv,invoke_viiiiiii:cv,invoke_viiiiiiii:Iv,invoke_viiiiiiiii:fy,invoke_viiiiiiiiii:my,invoke_viiiiiiiiiidddiiiiiiiii:Hv,invoke_viiiiiiiiiiid:fv,invoke_viiiiiiiiiiii:by,invoke_viiiiiiiiiiiii:yy,invoke_viiiiiiiiiiiiii:xy,invoke_viiiiiiiiiiiiiii:Fy,invoke_viiiiiiiiiiiiiiiiii:Sy,invoke_viiij:sv,invoke_viij:Cy,invoke_viijii:Iy,invoke_vij:gy,llvm_eh_typeid_for:R_},Br=await Ie();function q_(o,c,d){var p=Z();try{return Pe(o)(c,d)}catch(v){if(K(p),!(v instanceof B))throw v;Ae(1,0)}}function Y_(o,c,d,p){var v=Z();try{Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function K_(o,c){var d=Z();try{return Pe(o)(c)}catch(p){if(K(d),!(p instanceof B))throw p;Ae(1,0)}}function Z_(o,c){var d=Z();try{Pe(o)(c)}catch(p){if(K(d),!(p instanceof B))throw p;Ae(1,0)}}function J_(o){var c=Z();try{Pe(o)()}catch(d){if(K(c),!(d instanceof B))throw d;Ae(1,0)}}function j_(o,c,d,p){var v=Z();try{return Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function Q_(o,c,d,p,v,b){var R=Z();try{Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function ev(o,c,d){var p=Z();try{Pe(o)(c,d)}catch(v){if(K(p),!(v instanceof B))throw v;Ae(1,0)}}function tv(o,c,d,p,v,b){var R=Z();try{return Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function nv(o){var c=Z();try{return Pe(o)()}catch(d){if(K(c),!(d instanceof B))throw d;Ae(1,0)}}function iv(o,c,d,p,v,b,R){var L=Z();try{Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function rv(o,c,d,p,v){var b=Z();try{Pe(o)(c,d,p,v)}catch(R){if(K(b),!(R instanceof B))throw R;Ae(1,0)}}function sv(o,c,d,p,v){var b=Z();try{Pe(o)(c,d,p,v)}catch(R){if(K(b),!(R instanceof B))throw R;Ae(1,0)}}function ov(o,c,d,p,v){var b=Z();try{return Pe(o)(c,d,p,v)}catch(R){if(K(b),!(R instanceof B))throw R;Ae(1,0)}}function av(o,c,d,p){var v=Z();try{return Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function cv(o,c,d,p,v,b,R,L){var k=Z();try{Pe(o)(c,d,p,v,b,R,L)}catch(Y){if(K(k),!(Y instanceof B))throw Y;Ae(1,0)}}function lv(o,c,d,p,v,b){var R=Z();try{Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function uv(o,c,d,p,v,b,R){var L=Z();try{return Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function hv(o,c,d,p,v,b,R){var L=Z();try{Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function dv(o,c,d,p,v){var b=Z();try{Pe(o)(c,d,p,v)}catch(R){if(K(b),!(R instanceof B))throw R;Ae(1,0)}}function fv(o,c,d,p,v,b,R,L,k,Y,te,fe,ve){var _e=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve)}catch(we){if(K(_e),!(we instanceof B))throw we;Ae(1,0)}}function pv(o,c,d,p,v,b,R,L,k,Y){var te=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y)}catch(fe){if(K(te),!(fe instanceof B))throw fe;Ae(1,0)}}function mv(o,c,d,p,v,b,R,L,k,Y,te,fe,ve){var _e=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve)}catch(we){if(K(_e),!(we instanceof B))throw we;Ae(1,0)}}function gv(o,c,d,p,v,b,R){var L=Z();try{return Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function _v(o,c,d,p,v,b,R,L,k,Y,te,fe){var ve=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe)}catch(_e){if(K(ve),!(_e instanceof B))throw _e;Ae(1,0)}}function vv(o,c,d,p,v,b){var R=Z();try{Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function yv(o,c,d,p,v,b,R,L,k){var Y=Z();try{Pe(o)(c,d,p,v,b,R,L,k)}catch(te){if(K(Y),!(te instanceof B))throw te;Ae(1,0)}}function xv(o,c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we,dt,Lt,It,jt,kt,Gn,An){var $n=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we,dt,Lt,It,jt,kt,Gn,An)}catch(Kt){if(K($n),!(Kt instanceof B))throw Kt;Ae(1,0)}}function Sv(o,c,d,p,v,b,R,L,k,Y,te,fe){var ve=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe)}catch(_e){if(K(ve),!(_e instanceof B))throw _e;Ae(1,0)}}function Mv(o,c,d,p,v,b,R){var L=Z();try{return Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function bv(o,c,d,p,v,b,R,L,k,Y,te,fe){var ve=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe)}catch(_e){if(K(ve),!(_e instanceof B))throw _e;Ae(1,0)}}function wv(o,c,d,p,v,b){var R=Z();try{return Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function Tv(o,c,d,p,v,b,R,L,k,Y){var te=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y)}catch(fe){if(K(te),!(fe instanceof B))throw fe;Ae(1,0)}}function Ev(o,c,d,p){var v=Z();try{return Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function Av(o,c,d){var p=Z();try{return Pe(o)(c,d)}catch(v){if(K(p),!(v instanceof B))throw v;Ae(1,0)}}function Rv(o,c,d,p,v,b){var R=Z();try{Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function Cv(o,c,d,p,v){var b=Z();try{Pe(o)(c,d,p,v)}catch(R){if(K(b),!(R instanceof B))throw R;Ae(1,0)}}function Pv(o,c,d,p){var v=Z();try{Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function Iv(o,c,d,p,v,b,R,L,k){var Y=Z();try{Pe(o)(c,d,p,v,b,R,L,k)}catch(te){if(K(Y),!(te instanceof B))throw te;Ae(1,0)}}function Lv(o,c,d,p,v,b,R,L,k){var Y=Z();try{return Pe(o)(c,d,p,v,b,R,L,k)}catch(te){if(K(Y),!(te instanceof B))throw te;Ae(1,0)}}function Nv(o,c,d,p,v,b,R){var L=Z();try{return Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function Dv(o,c,d,p){var v=Z();try{Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function Fv(o,c,d,p,v){var b=Z();try{return Pe(o)(c,d,p,v)}catch(R){if(K(b),!(R instanceof B))throw R;Ae(1,0)}}function Uv(o,c,d,p,v){var b=Z();try{return Pe(o)(c,d,p,v)}catch(R){if(K(b),!(R instanceof B))throw R;Ae(1,0)}}function Ov(o,c,d,p){var v=Z();try{return Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function Bv(o,c,d,p,v,b){var R=Z();try{return Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function kv(o,c){var d=Z();try{return Pe(o)(c)}catch(p){if(K(d),!(p instanceof B))throw p;Ae(1,0)}}function zv(o,c,d,p,v,b,R,L){var k=Z();try{return Pe(o)(c,d,p,v,b,R,L)}catch(Y){if(K(k),!(Y instanceof B))throw Y;Ae(1,0)}}function Gv(o,c,d,p,v,b,R){var L=Z();try{Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function Vv(o,c,d,p,v,b,R,L,k,Y,te,fe){var ve=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe)}catch(_e){if(K(ve),!(_e instanceof B))throw _e;Ae(1,0)}}function Hv(o,c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we,dt,Lt,It,jt,kt,Gn,An,$n){var Kt=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we,dt,Lt,It,jt,kt,Gn,An,$n)}catch(Mo){if(K(Kt),!(Mo instanceof B))throw Mo;Ae(1,0)}}function Wv(o,c,d,p,v,b,R,L,k,Y,te,fe,ve){var _e=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve)}catch(we){if(K(_e),!(we instanceof B))throw we;Ae(1,0)}}function Xv(o,c,d,p,v,b,R,L){var k=Z();try{Pe(o)(c,d,p,v,b,R,L)}catch(Y){if(K(k),!(Y instanceof B))throw Y;Ae(1,0)}}function $v(o,c,d,p,v,b,R,L,k,Y,te,fe,ve){var _e=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve)}catch(we){if(K(_e),!(we instanceof B))throw we;Ae(1,0)}}function qv(o,c,d,p,v,b,R){var L=Z();try{Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function Yv(o,c,d,p,v,b,R,L,k,Y,te){var fe=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te)}catch(ve){if(K(fe),!(ve instanceof B))throw ve;Ae(1,0)}}function Kv(o,c,d,p,v,b,R,L){var k=Z();try{return Pe(o)(c,d,p,v,b,R,L)}catch(Y){if(K(k),!(Y instanceof B))throw Y;Ae(1,0)}}function Zv(o,c,d){var p=Z();try{return Pe(o)(c,d)}catch(v){if(K(p),!(v instanceof B))throw v;Ae(1,0)}}function Jv(o,c,d){var p=Z();try{Pe(o)(c,d)}catch(v){if(K(p),!(v instanceof B))throw v;Ae(1,0)}}function jv(o,c,d,p,v,b,R){var L=Z();try{return Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function Qv(o,c){var d=Z();try{return Pe(o)(c)}catch(p){if(K(d),!(p instanceof B))throw p;Ae(1,0)}}function ey(o,c,d,p,v,b,R,L,k,Y,te){var fe=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y,te)}catch(ve){if(K(fe),!(ve instanceof B))throw ve;Ae(1,0)}}function ty(o,c,d,p){var v=Z();try{return Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function ny(o,c,d,p,v,b,R,L,k,Y){var te=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y)}catch(fe){if(K(te),!(fe instanceof B))throw fe;Ae(1,0)}}function iy(o,c,d,p){var v=Z();try{return Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function ry(o,c,d,p,v,b){var R=Z();try{return Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function sy(o,c,d,p,v){var b=Z();try{return Pe(o)(c,d,p,v)}catch(R){if(K(b),!(R instanceof B))throw R;return Ae(1,0),0n}}function oy(o,c,d,p,v){var b=Z();try{Pe(o)(c,d,p,v)}catch(R){if(K(b),!(R instanceof B))throw R;Ae(1,0)}}function ay(o,c,d,p,v,b){var R=Z();try{Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function cy(o,c,d,p,v,b){var R=Z();try{Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function ly(o,c,d,p,v,b,R,L){var k=Z();try{Pe(o)(c,d,p,v,b,R,L)}catch(Y){if(K(k),!(Y instanceof B))throw Y;Ae(1,0)}}function uy(o,c,d,p,v,b,R,L){var k=Z();try{Pe(o)(c,d,p,v,b,R,L)}catch(Y){if(K(k),!(Y instanceof B))throw Y;Ae(1,0)}}function hy(o,c,d,p,v,b){var R=Z();try{return Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function dy(o,c,d,p,v,b,R,L,k,Y){var te=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y)}catch(fe){if(K(te),!(fe instanceof B))throw fe;Ae(1,0)}}function fy(o,c,d,p,v,b,R,L,k,Y){var te=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y)}catch(fe){if(K(te),!(fe instanceof B))throw fe;Ae(1,0)}}function py(o,c,d,p){var v=Z();try{return Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function my(o,c,d,p,v,b,R,L,k,Y,te){var fe=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te)}catch(ve){if(K(fe),!(ve instanceof B))throw ve;Ae(1,0)}}function gy(o,c,d){var p=Z();try{Pe(o)(c,d)}catch(v){if(K(p),!(v instanceof B))throw v;Ae(1,0)}}function _y(o,c,d,p,v,b,R,L,k,Y,te,fe,ve,_e){var we=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve,_e)}catch(dt){if(K(we),!(dt instanceof B))throw dt;Ae(1,0)}}function vy(o,c,d){var p=Z();try{return Pe(o)(c,d)}catch(v){if(K(p),!(v instanceof B))throw v;return Ae(1,0),0n}}function yy(o,c,d,p,v,b,R,L,k,Y,te,fe,ve,_e){var we=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve,_e)}catch(dt){if(K(we),!(dt instanceof B))throw dt;Ae(1,0)}}function xy(o,c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we){var dt=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we)}catch(Lt){if(K(dt),!(Lt instanceof B))throw Lt;Ae(1,0)}}function Sy(o,c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we,dt,Lt,It,jt){var kt=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we,dt,Lt,It,jt)}catch(Gn){if(K(kt),!(Gn instanceof B))throw Gn;Ae(1,0)}}function My(o,c){var d=Z();try{return Pe(o)(c)}catch(p){if(K(d),!(p instanceof B))throw p;return Ae(1,0),0n}}function by(o,c,d,p,v,b,R,L,k,Y,te,fe,ve){var _e=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve)}catch(we){if(K(_e),!(we instanceof B))throw we;Ae(1,0)}}function wy(o,c,d,p,v,b,R,L,k,Y){var te=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y)}catch(fe){if(K(te),!(fe instanceof B))throw fe;Ae(1,0)}}function Ty(o,c,d){var p=Z();try{return Pe(o)(c,d)}catch(v){if(K(p),!(v instanceof B))throw v;Ae(1,0)}}function Ey(o,c,d,p,v,b,R){var L=Z();try{Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function Ay(o,c,d,p,v,b,R){var L=Z();try{Pe(o)(c,d,p,v,b,R)}catch(k){if(K(L),!(k instanceof B))throw k;Ae(1,0)}}function Ry(o,c,d){var p=Z();try{Pe(o)(c,d)}catch(v){if(K(p),!(v instanceof B))throw v;Ae(1,0)}}function Cy(o,c,d,p){var v=Z();try{Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function Py(o){var c=Z();try{return Pe(o)()}catch(d){if(K(c),!(d instanceof B))throw d;return Ae(1,0),0n}}function Iy(o,c,d,p,v,b){var R=Z();try{Pe(o)(c,d,p,v,b)}catch(L){if(K(R),!(L instanceof B))throw L;Ae(1,0)}}function Ly(o,c,d,p,v,b,R,L,k,Y,te,fe,ve){var _e=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve)}catch(we){if(K(_e),!(we instanceof B))throw we;Ae(1,0)}}function Ny(o,c,d,p){var v=Z();try{return Pe(o)(c,d,p)}catch(b){if(K(v),!(b instanceof B))throw b;Ae(1,0)}}function Dy(o,c,d,p,v,b,R,L,k,Y,te,fe){var ve=Z();try{return Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe)}catch(_e){if(K(ve),!(_e instanceof B))throw _e;Ae(1,0)}}function Fy(o,c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we,dt){var Lt=Z();try{Pe(o)(c,d,p,v,b,R,L,k,Y,te,fe,ve,_e,we,dt)}catch(It){if(K(Lt),!(It instanceof B))throw It;Ae(1,0)}}var zf;function Uy(){Lf(),z()}function Nu(){if(re>0){ae=Nu;return}if(Uy(),_t(),re>0){ae=Nu;return}function o(){w(!zf),zf=!0,t.calledRun=!0,!D&&(ot(),ce?.(t),t.onRuntimeInitialized?.(),ne("onRuntimeInitialized"),w(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),xt())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),o()},1)):o(),X()}function Oy(){var o=I,c=T,d=!1;I=T=p=>{d=!0};try{Pu(0),["stdout","stderr"].forEach(p=>{var v=E.analyzePath("/dev/"+p);if(v){var b=v.object,R=b.rdev,L=se.ttys[R];L?.output?.length&&(d=!0)}})}catch{}I=o,T=c,d&&st("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function By(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();ne("preInit")}By(),Nu(),Ye?e=t:e=new Promise((o,c)=>{ce=o,Le=c});for(let o of Object.keys(t))o in i||Object.defineProperty(i,o,{configurable:!0,get(){le(`Access to module property ('${o}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),Gf=ky;var Up=0,bh=1,Op=2;var ns=1,Bp=2,Zs=3,Fi=0,vn=1,kn=2,is=0,Js=1,wh=2,Th=3,Eh=4,kp=5;var rs=100,zp=101,Gp=102,Vp=103,Hp=104,Wp=200,Xp=201,$p=202,qp=203,Ah=204,Rh=205,Yp=206,Kp=207,Zp=208,Jp=209,jp=210,Qp=211,em=212,tm=213,nm=214,Fc=0,Uc=1,Oc=2,Ls=3,Bc=4,kc=5,zc=6,Gc=7,ul=0,im=1,rm=2,Ui=0,Ch=1,Ph=2,Ih=3,ga=4,Lh=5,Nh=6,Dh=7,ah="attached",sm="detached",Fh=300,ss=301,js=302,hl=303,dl=304,Ii=1e3,ai=1001,Ns=1002,ln=1003,fl=1004;var os=1005;var mn=1006,Qs=1007;var ui=1008;var Xn=1009,Uh=1010,Oh=1011,eo=1012,pl=1013,yi=1014,ti=1015,xi=1016,ml=1017,gl=1018,as=1020,Bh=35902,kh=35899,zh=1021,Gh=1022,hi=1023,Zi=1026,or=1027,_l=1028,vl=1029,Cr=1030,yl=1031;var xl=1033,_a=33776,va=33777,ya=33778,xa=33779,Sl=35840,Ml=35841,bl=35842,wl=35843,Tl=36196,El=37492,Al=37496,Rl=37488,Cl=37489,Sa=37490,Pl=37491,Il=37808,Ll=37809,Nl=37810,Dl=37811,Fl=37812,Ul=37813,Ol=37814,Bl=37815,kl=37816,zl=37817,Gl=37818,Vl=37819,Hl=37820,Wl=37821,Xl=36492,$l=36494,ql=36495,Yl=36283,Kl=36284,Ma=36285,Zl=36286;var Xr=2300,$r=2301,Nc=2302,ch=2303,lh=2400,uh=2401,hh=2402,om=2500;var Vh=0,ba=1,to=2,am=3200;var wa=0,cm=1,ar="",en="srgb",On="srgb-linear",Oo="linear",Vt="srgb";var Dc=7680;var lm=519,um=512,hm=513,dm=514,Hh=515,fm=516,pm=517,Wh=518,Xh=519,$h=35044;var qh="300 es",ci=2e3,Ds=2001;function zy(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mm(){let i=Fs("canvas");return i.style.display="block",i}var Vf={},Us=null;function Bo(...i){let e="THREE."+i.shift();Us?Us("log",e,...i):console.log(e,...i)}function gm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=gm(i);let e="THREE."+i.shift();if(Us)Us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function gt(...i){i=gm(i);let e="THREE."+i.shift();if(Us)Us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wr(...i){let e=i.join(" ");e in Vf||(Vf[e]=!0,ut(...i))}function _m(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var vm={[Fc]:Fc,[Oc]:zc,[Bc]:Bc,[Ls]:kc,[Uc]:Uc,[zc]:Oc,[Gc]:Gc,[kc]:Ls},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hf=1234567,No=Math.PI/180,qr=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function Yh(i,e){return(i%e+e)%e}function Vy(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Hy(i,e,t){return i!==e?(t-i)/(e-i):0}function Do(i,e,t){return(1-t)*i+t*e}function Wy(i,e,t,n){return Do(i,e,1-Math.exp(-t*n))}function Xy(i,e=1){return e-Math.abs(Yh(i,e*2)-e)}function $y(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yy(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ky(i,e){return i+Math.random()*(e-i)}function Zy(i){return i*(.5-Math.random())}function Jy(i){i!==void 0&&(Hf=i);let e=Hf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jy(i){return i*No}function Qy(i){return i*qr}function ex(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function tx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nx(i,e,t,n,r){let s=Math.cos,a=Math.sin,l=s(t/2),u=a(t/2),h=s((e+n)/2),f=a((e+n)/2),m=s((e-n)/2),g=a((e-n)/2),_=s((n-e)/2),S=a((n-e)/2);switch(r){case"XYX":i.set(l*f,u*m,u*g,l*h);break;case"YZY":i.set(u*g,l*f,u*m,l*h);break;case"ZXZ":i.set(u*m,u*g,l*f,l*h);break;case"XZX":i.set(l*f,u*S,u*_,l*h);break;case"YXY":i.set(u*_,l*f,u*S,l*h);break;case"ZYZ":i.set(u*S,u*_,l*f,l*h);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zh(i,e){if(e.constructor===Float32Array)return i;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jh(i,e){if(e.constructor===Float32Array)return i;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jl={DEG2RAD:No,RAD2DEG:qr,generateUUID:Si,clamp:bt,euclideanModulo:Yh,mapLinear:Vy,inverseLerp:Hy,lerp:Do,damp:Wy,pingpong:Xy,smoothstep:$y,smootherstep:qy,randInt:Yy,randFloat:Ky,randFloatSpread:Zy,seededRandom:Jy,degToRad:jy,radToDeg:Qy,isPowerOfTwo:ex,ceilPowerOfTwo:tx,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:nx,normalize:Jh,denormalize:Zh},De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,l){let u=n[r+0],h=n[r+1],f=n[r+2],m=n[r+3],g=s[a+0],_=s[a+1],S=s[a+2],A=s[a+3];if(m!==A||u!==g||h!==_||f!==S){let y=u*g+h*_+f*S+m*A;y<0&&(g=-g,_=-_,S=-S,A=-A,y=-y);let x=1-l;if(y<.9995){let P=Math.acos(y),I=Math.sin(P);x=Math.sin(x*P)/I,l=Math.sin(l*P)/I,u=u*x+g*l,h=h*x+_*l,f=f*x+S*l,m=m*x+A*l}else{u=u*x+g*l,h=h*x+_*l,f=f*x+S*l,m=m*x+A*l;let P=1/Math.sqrt(u*u+h*h+f*f+m*m);u*=P,h*=P,f*=P,m*=P}}e[t]=u,e[t+1]=h,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,r,s,a){let l=n[r],u=n[r+1],h=n[r+2],f=n[r+3],m=s[a],g=s[a+1],_=s[a+2],S=s[a+3];return e[t]=l*S+f*m+u*_-h*g,e[t+1]=u*S+f*g+h*m-l*_,e[t+2]=h*S+f*_+l*g-u*m,e[t+3]=f*S-l*m-u*g-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,u=Math.sin,h=l(n/2),f=l(r/2),m=l(s/2),g=u(n/2),_=u(r/2),S=u(s/2);switch(a){case"XYZ":this._x=g*f*m+h*_*S,this._y=h*_*m-g*f*S,this._z=h*f*S+g*_*m,this._w=h*f*m-g*_*S;break;case"YXZ":this._x=g*f*m+h*_*S,this._y=h*_*m-g*f*S,this._z=h*f*S-g*_*m,this._w=h*f*m+g*_*S;break;case"ZXY":this._x=g*f*m-h*_*S,this._y=h*_*m+g*f*S,this._z=h*f*S+g*_*m,this._w=h*f*m-g*_*S;break;case"ZYX":this._x=g*f*m-h*_*S,this._y=h*_*m+g*f*S,this._z=h*f*S-g*_*m,this._w=h*f*m+g*_*S;break;case"YZX":this._x=g*f*m+h*_*S,this._y=h*_*m+g*f*S,this._z=h*f*S-g*_*m,this._w=h*f*m-g*_*S;break;case"XZY":this._x=g*f*m-h*_*S,this._y=h*_*m-g*f*S,this._z=h*f*S+g*_*m,this._w=h*f*m+g*_*S;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],l=t[5],u=t[9],h=t[2],f=t[6],m=t[10],g=n+l+m;if(g>0){let _=.5/Math.sqrt(g+1);this._w=.25/_,this._x=(f-u)*_,this._y=(s-h)*_,this._z=(a-r)*_}else if(n>l&&n>m){let _=2*Math.sqrt(1+n-l-m);this._w=(f-u)/_,this._x=.25*_,this._y=(r+a)/_,this._z=(s+h)/_}else if(l>m){let _=2*Math.sqrt(1+l-n-m);this._w=(s-h)/_,this._x=(r+a)/_,this._y=.25*_,this._z=(u+f)/_}else{let _=2*Math.sqrt(1+m-n-l);this._w=(a-r)/_,this._x=(s+h)/_,this._y=(u+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,l=t._x,u=t._y,h=t._z,f=t._w;return this._x=n*f+a*l+r*h-s*u,this._y=r*f+a*u+s*l-n*h,this._z=s*f+a*h+n*u-r*l,this._w=a*f-n*l-r*u-s*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,s=-s,a=-a,l=-l);let u=1-t;if(l<.9995){let h=Math.acos(l),f=Math.sin(h);u=Math.sin(u*h)/f,t=Math.sin(t*h)/f,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,l=e.z,u=e.w,h=2*(a*r-l*n),f=2*(l*t-s*r),m=2*(s*n-a*t);return this.x=t+u*h+a*m-l*f,this.y=n+u*f+l*h-s*m,this.z=r+u*m+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,l=t.y,u=t.z;return this.x=r*u-s*l,this.y=s*a-n*u,this.z=n*l-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Du.copy(this).projectOnVector(e),this.sub(Du)}reflect(e){return this.sub(Du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Du=new W,Wf=new Rn,yt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,u,h)}set(e,t,n,r,s,a,l,u,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=l,f[3]=t,f[4]=s,f[5]=u,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[3],u=n[6],h=n[1],f=n[4],m=n[7],g=n[2],_=n[5],S=n[8],A=r[0],y=r[3],x=r[6],P=r[1],I=r[4],T=r[7],F=r[2],D=r[5],M=r[8];return s[0]=a*A+l*P+u*F,s[3]=a*y+l*I+u*D,s[6]=a*x+l*T+u*M,s[1]=h*A+f*P+m*F,s[4]=h*y+f*I+m*D,s[7]=h*x+f*T+m*M,s[2]=g*A+_*P+S*F,s[5]=g*y+_*I+S*D,s[8]=g*x+_*T+S*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],u=e[6],h=e[7],f=e[8];return t*a*f-t*l*h-n*s*f+n*l*u+r*s*h-r*a*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],u=e[6],h=e[7],f=e[8],m=f*a-l*h,g=l*u-f*s,_=h*s-a*u,S=t*m+n*g+r*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=m*A,e[1]=(r*h-f*n)*A,e[2]=(l*n-r*a)*A,e[3]=g*A,e[4]=(f*t-r*u)*A,e[5]=(r*s-l*t)*A,e[6]=_*A,e[7]=(n*u-h*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,l){let u=Math.cos(s),h=Math.sin(s);return this.set(n*u,n*h,-n*(u*a+h*l)+a+e,-r*h,r*u,-r*(-h*a+u*l)+l+t,0,0,1),this}scale(e,t){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fu.makeScale(e,t)),this}rotate(e){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fu.makeRotation(-e)),this}translate(e,t){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fu=new yt,Xf=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ix(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Vt&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(r.r=Is(r.r),r.g=Is(r.g),r.b=Is(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?Oo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Oo,toXYZ:Xf,fromXYZ:$f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:Xf,fromXYZ:$f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Et=ix();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=Fs("canvas")),_s.width=e.width,_s.height=e.height;let r=_s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ki(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rx=0,Os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(Uu(r[a].image)):s.push(Uu(r[a]))}else s=Uu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Uu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var sx=0,Ou=new W,gn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,r=ai,s=mn,a=ui,l=hi,u=Xn,h=i.DEFAULT_ANISOTROPY,f=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Si(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Ns:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Ns:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Fh;gn.DEFAULT_ANISOTROPY=1;var Wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,h=u[0],f=u[4],m=u[8],g=u[1],_=u[5],S=u[9],A=u[2],y=u[6],x=u[10];if(Math.abs(f-g)<.01&&Math.abs(m-A)<.01&&Math.abs(S-y)<.01){if(Math.abs(f+g)<.1&&Math.abs(m+A)<.1&&Math.abs(S+y)<.1&&Math.abs(h+_+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,T=(_+1)/2,F=(x+1)/2,D=(f+g)/4,M=(m+A)/4,w=(S+y)/4;return I>T&&I>F?I<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(I),r=D/n,s=M/n):T>F?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=D/r,s=w/r):F<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(F),n=M/s,r=w/s),this.set(n,r,s,t),this}let P=Math.sqrt((y-S)*(y-S)+(m-A)*(m-A)+(g-f)*(g-f));return Math.abs(P)<.001&&(P=1),this.x=(y-S)/P,this.y=(m-A)/P,this.z=(g-f)/P,this.w=Math.acos((h+_+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new gn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,l,u,h,f,m,g,_,S,A,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,u,h,f,m,g,_,S,A,y)}set(e,t,n,r,s,a,l,u,h,f,m,g,_,S,A,y){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=a,x[9]=l,x[13]=u,x[2]=h,x[6]=f,x[10]=m,x[14]=g,x[3]=_,x[7]=S,x[11]=A,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vs.setFromMatrixColumn(e,0).length(),s=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),u=Math.cos(r),h=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){let g=a*f,_=a*m,S=l*f,A=l*m;t[0]=u*f,t[4]=-u*m,t[8]=h,t[1]=_+S*h,t[5]=g-A*h,t[9]=-l*u,t[2]=A-g*h,t[6]=S+_*h,t[10]=a*u}else if(e.order==="YXZ"){let g=u*f,_=u*m,S=h*f,A=h*m;t[0]=g+A*l,t[4]=S*l-_,t[8]=a*h,t[1]=a*m,t[5]=a*f,t[9]=-l,t[2]=_*l-S,t[6]=A+g*l,t[10]=a*u}else if(e.order==="ZXY"){let g=u*f,_=u*m,S=h*f,A=h*m;t[0]=g-A*l,t[4]=-a*m,t[8]=S+_*l,t[1]=_+S*l,t[5]=a*f,t[9]=A-g*l,t[2]=-a*h,t[6]=l,t[10]=a*u}else if(e.order==="ZYX"){let g=a*f,_=a*m,S=l*f,A=l*m;t[0]=u*f,t[4]=S*h-_,t[8]=g*h+A,t[1]=u*m,t[5]=A*h+g,t[9]=_*h-S,t[2]=-h,t[6]=l*u,t[10]=a*u}else if(e.order==="YZX"){let g=a*u,_=a*h,S=l*u,A=l*h;t[0]=u*f,t[4]=A-g*m,t[8]=S*m+_,t[1]=m,t[5]=a*f,t[9]=-l*f,t[2]=-h*f,t[6]=_*m+S,t[10]=g-A*m}else if(e.order==="XZY"){let g=a*u,_=a*h,S=l*u,A=l*h;t[0]=u*f,t[4]=-m,t[8]=h*f,t[1]=g*m+A,t[5]=a*f,t[9]=_*m-S,t[2]=S*m-_,t[6]=l*f,t[10]=A*m+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ox,e,ax)}lookAt(e,t,n){let r=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),pr.crossVectors(n,qn),pr.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),pr.crossVectors(n,qn)),pr.normalize(),oc.crossVectors(qn,pr),r[0]=pr.x,r[4]=oc.x,r[8]=qn.x,r[1]=pr.y,r[5]=oc.y,r[9]=qn.y,r[2]=pr.z,r[6]=oc.z,r[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[4],u=n[8],h=n[12],f=n[1],m=n[5],g=n[9],_=n[13],S=n[2],A=n[6],y=n[10],x=n[14],P=n[3],I=n[7],T=n[11],F=n[15],D=r[0],M=r[4],w=r[8],V=r[12],z=r[1],X=r[5],B=r[9],ie=r[13],G=r[2],Q=r[6],ne=r[10],J=r[14],Me=r[3],oe=r[7],me=r[11],ye=r[15];return s[0]=a*D+l*z+u*G+h*Me,s[4]=a*M+l*X+u*Q+h*oe,s[8]=a*w+l*B+u*ne+h*me,s[12]=a*V+l*ie+u*J+h*ye,s[1]=f*D+m*z+g*G+_*Me,s[5]=f*M+m*X+g*Q+_*oe,s[9]=f*w+m*B+g*ne+_*me,s[13]=f*V+m*ie+g*J+_*ye,s[2]=S*D+A*z+y*G+x*Me,s[6]=S*M+A*X+y*Q+x*oe,s[10]=S*w+A*B+y*ne+x*me,s[14]=S*V+A*ie+y*J+x*ye,s[3]=P*D+I*z+T*G+F*Me,s[7]=P*M+I*X+T*Q+F*oe,s[11]=P*w+I*B+T*ne+F*me,s[15]=P*V+I*ie+T*J+F*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],l=e[5],u=e[9],h=e[13],f=e[2],m=e[6],g=e[10],_=e[14],S=e[3],A=e[7],y=e[11],x=e[15],P=u*_-h*g,I=l*_-h*m,T=l*g-u*m,F=a*_-h*f,D=a*g-u*f,M=a*m-l*f;return t*(A*P-y*I+x*T)-n*(S*P-y*F+x*D)+r*(S*I-A*F+x*M)-s*(S*T-A*D+y*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],l=e[9],u=e[2],h=e[6],f=e[10];return t*(a*f-l*h)-n*(s*f-l*u)+r*(s*h-a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],u=e[6],h=e[7],f=e[8],m=e[9],g=e[10],_=e[11],S=e[12],A=e[13],y=e[14],x=e[15],P=t*l-n*a,I=t*u-r*a,T=t*h-s*a,F=n*u-r*l,D=n*h-s*l,M=r*h-s*u,w=f*A-m*S,V=f*y-g*S,z=f*x-_*S,X=m*y-g*A,B=m*x-_*A,ie=g*x-_*y,G=P*ie-I*B+T*X+F*z-D*V+M*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/G;return e[0]=(l*ie-u*B+h*X)*Q,e[1]=(r*B-n*ie-s*X)*Q,e[2]=(A*M-y*D+x*F)*Q,e[3]=(g*D-m*M-_*F)*Q,e[4]=(u*z-a*ie-h*V)*Q,e[5]=(t*ie-r*z+s*V)*Q,e[6]=(y*T-S*M-x*I)*Q,e[7]=(f*M-g*T+_*I)*Q,e[8]=(a*B-l*z+h*w)*Q,e[9]=(n*z-t*B-s*w)*Q,e[10]=(S*D-A*T+x*P)*Q,e[11]=(m*T-f*D-_*P)*Q,e[12]=(l*V-a*X-u*w)*Q,e[13]=(t*X-n*V+r*w)*Q,e[14]=(A*I-S*F-y*P)*Q,e[15]=(f*F-m*I+g*P)*Q,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,l=e.y,u=e.z,h=s*a,f=s*l;return this.set(h*a+n,h*l-r*u,h*u+r*l,0,h*l+r*u,f*l+n,f*u-r*a,0,h*u-r*l,f*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,l=t._z,u=t._w,h=s+s,f=a+a,m=l+l,g=s*h,_=s*f,S=s*m,A=a*f,y=a*m,x=l*m,P=u*h,I=u*f,T=u*m,F=n.x,D=n.y,M=n.z;return r[0]=(1-(A+x))*F,r[1]=(_+T)*F,r[2]=(S-I)*F,r[3]=0,r[4]=(_-T)*D,r[5]=(1-(g+x))*D,r[6]=(y+P)*D,r[7]=0,r[8]=(S+I)*M,r[9]=(y-P)*M,r[10]=(1-(g+A))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=vs.set(r[0],r[1],r[2]).length(),l=vs.set(r[4],r[5],r[6]).length(),u=vs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),mi.copy(this);let h=1/a,f=1/l,m=1/u;return mi.elements[0]*=h,mi.elements[1]*=h,mi.elements[2]*=h,mi.elements[4]*=f,mi.elements[5]*=f,mi.elements[6]*=f,mi.elements[8]*=m,mi.elements[9]*=m,mi.elements[10]*=m,t.setFromRotationMatrix(mi),n.x=a,n.y=l,n.z=u,this}makePerspective(e,t,n,r,s,a,l=ci,u=!1){let h=this.elements,f=2*s/(t-e),m=2*s/(n-r),g=(t+e)/(t-e),_=(n+r)/(n-r),S,A;if(u)S=s/(a-s),A=a*s/(a-s);else if(l===ci)S=-(a+s)/(a-s),A=-2*a*s/(a-s);else if(l===Ds)S=-a/(a-s),A=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=m,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=A,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,r,s,a,l=ci,u=!1){let h=this.elements,f=2/(t-e),m=2/(n-r),g=-(t+e)/(t-e),_=-(n+r)/(n-r),S,A;if(u)S=1/(a-s),A=a/(a-s);else if(l===ci)S=-2/(a-s),A=-(a+s)/(a-s);else if(l===Ds)S=-1/(a-s),A=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=m,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=S,h[14]=A,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new W,mi=new mt,ox=new W(0,0,0),ax=new W(1,1,1),pr=new W,oc=new W,qn=new W,qf=new mt,Yf=new Rn,Zn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],l=r[8],u=r[1],h=r[5],f=r[9],m=r[2],g=r[6],_=r[10];switch(t){case"XYZ":this._y=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,_),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(bt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-bt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,_));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,_),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cx=0,Kf=new W,ys=new Rn,Hi=new mt,ac=new W,bo=new W,lx=new W,ux=new Rn,Zf=new W(1,0,0),Jf=new W(0,1,0),jf=new W(0,0,1),Qf={type:"added"},hx={type:"removed"},xs={type:"childadded",child:null},Bu={type:"childremoved",child:null},Zt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Zn,n=new Rn,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new yt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Zf,e)}rotateY(e){return this.rotateOnAxis(Jf,e)}rotateZ(e){return this.rotateOnAxis(jf,e)}translateOnAxis(e,t){return Kf.copy(e).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zf,e)}translateY(e){return this.translateOnAxis(Jf,e)}translateZ(e){return this.translateOnAxis(jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ac.copy(e):ac.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(bo,ac,this.up):Hi.lookAt(ac,bo,this.up),this.quaternion.setFromRotationMatrix(Hi),r&&(Hi.extractRotation(r.matrixWorld),ys.setFromRotationMatrix(Hi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qf),xs.child=e,this.dispatchEvent(xs),xs.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hx),Bu.child=e,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qf),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,lx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,f=u.length;h<f;h++){let m=u[h];s(e.shapes,m)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(s(e.materials,this.material[u]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];r.animations.push(s(e.animations,u))}}if(t){let l=a(e.geometries),u=a(e.materials),h=a(e.textures),f=a(e.images),m=a(e.shapes),g=a(e.skeletons),_=a(e.animations),S=a(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),g.length>0&&(n.skeletons=g),_.length>0&&(n.animations=_),S.length>0&&(n.nodes=S)}return n.object=r,n;function a(l){let u=[];for(let h in l){let f=l[h];delete f.metadata,u.push(f)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new W(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let A of e.hand.values()){let y=t.getJointPose(A,n),x=this._getHandJoint(h,A);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}let f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],g=f.position.distanceTo(m.position),_=.02,S=.005;h.inputState.pinching&&g>_+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=_-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return l!==null&&(l.visible=r!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},cc={h:0,s:0,l:0};function ku(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Et.workingColorSpace){if(e=Yh(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ku(a,s,e+1/3),this.g=ku(a,s,e),this.b=ku(a,s,e-1/3)}return Et.colorSpaceToWorking(this,r),this}setStyle(e,t=en){function n(s){s!==void 0&&parseFloat(s)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=ym[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Et.workingToColorSpace(Nn.copy(this),e),Math.round(bt(Nn.r*255,0,255))*65536+Math.round(bt(Nn.g*255,0,255))*256+Math.round(bt(Nn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,s=Nn.b,a=Math.max(n,r,s),l=Math.min(n,r,s),u,h,f=(l+a)/2;if(l===a)u=0,h=0;else{let m=a-l;switch(h=f<=.5?m/(a+l):m/(2-a-l),a){case n:u=(r-s)/m+(r<s?6:0);break;case r:u=(s-n)/m+2;break;case s:u=(n-r)/m+4;break}u/=6}return e.h=u,e.s=h,e.l=f,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=en){Et.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(cc);let n=Do(mr.h,cc.h,t),r=Do(mr.s,cc.s,t),s=Do(mr.l,cc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new ht;ht.NAMES=ym;var zo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new W,Wi=new W,zu=new W,Xi=new W,Ss=new W,Ms=new W,ep=new W,Gu=new W,Vu=new W,Hu=new W,Wu=new Wt,Xu=new Wt,$u=new Wt,xr=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gi.subVectors(e,t),r.cross(gi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){gi.subVectors(r,t),Wi.subVectors(n,t),zu.subVectors(e,t);let a=gi.dot(gi),l=gi.dot(Wi),u=gi.dot(zu),h=Wi.dot(Wi),f=Wi.dot(zu),m=a*h-l*l;if(m===0)return s.set(0,0,0),null;let g=1/m,_=(h*u-l*f)*g,S=(a*f-l*u)*g;return s.set(1-_-S,S,_)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,r,s,a,l,u){return this.getBarycoord(e,t,n,r,Xi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Xi.x),u.addScaledVector(a,Xi.y),u.addScaledVector(l,Xi.z),u)}static getInterpolatedAttribute(e,t,n,r,s,a){return Wu.setScalar(0),Xu.setScalar(0),$u.setScalar(0),Wu.fromBufferAttribute(e,t),Xu.fromBufferAttribute(e,n),$u.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wu,s.x),a.addScaledVector(Xu,s.y),a.addScaledVector($u,s.z),a}static isFrontFacing(e,t,n,r){return gi.subVectors(n,t),Wi.subVectors(e,t),gi.cross(Wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),gi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,l;Ss.subVectors(r,n),Ms.subVectors(s,n),Gu.subVectors(e,n);let u=Ss.dot(Gu),h=Ms.dot(Gu);if(u<=0&&h<=0)return t.copy(n);Vu.subVectors(e,r);let f=Ss.dot(Vu),m=Ms.dot(Vu);if(f>=0&&m<=f)return t.copy(r);let g=u*m-f*h;if(g<=0&&u>=0&&f<=0&&u-f>0)return a=u/(u-f),t.copy(n).addScaledVector(Ss,a);Hu.subVectors(e,s);let _=Ss.dot(Hu),S=Ms.dot(Hu);if(S>=0&&_<=S)return t.copy(s);let A=_*h-u*S;if(A<=0&&h>=0&&S<=0)return l=h/(h-S),t.copy(n).addScaledVector(Ms,l);let y=f*S-_*m;if(y<=0&&m-f>=0&&_-S>=0)return ep.subVectors(s,r),l=(m-f)/(m-f+(_-S)),t.copy(r).addScaledVector(ep,l);let x=1/(y+A+g);return a=A*x,l=g*x,t.copy(n).addScaledVector(Ss,a).addScaledVector(Ms,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(s,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lc.copy(n.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),uc.subVectors(this.max,wo),bs.subVectors(e.a,wo),ws.subVectors(e.b,wo),Ts.subVectors(e.c,wo),gr.subVectors(ws,bs),_r.subVectors(Ts,ws),kr.subVectors(bs,Ts);let t=[0,-gr.z,gr.y,0,-_r.z,_r.y,0,-kr.z,kr.y,gr.z,0,-gr.x,_r.z,0,-_r.x,kr.z,0,-kr.x,-gr.y,gr.x,0,-_r.y,_r.x,0,-kr.y,kr.x,0];return!qu(t,bs,ws,Ts,uc)||(t=[1,0,0,0,1,0,0,0,1],!qu(t,bs,ws,Ts,uc))?!1:(hc.crossVectors(gr,_r),t=[hc.x,hc.y,hc.z],qu(t,bs,ws,Ts,uc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new W,new W,new W,new W,new W,new W,new W,new W],_i=new W,lc=new Jn,bs=new W,ws=new W,Ts=new W,gr=new W,_r=new W,kr=new W,wo=new W,uc=new W,hc=new W,zr=new W;function qu(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){zr.fromArray(i,s);let l=r.x*Math.abs(zr.x)+r.y*Math.abs(zr.y)+r.z*Math.abs(zr.z),u=e.dot(zr),h=t.dot(zr),f=n.dot(zr);if(Math.max(-Math.max(u,h,f),Math.min(u,h,f))>l)return!1}return!0}var dn=new W,dc=new De,fx=0,cn=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix3(e),this.setXY(t,dc.x,dc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jh(e,this.array)}};var Go=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vo=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},px=new Jn,To=new W,Yu=new W,Vn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):px.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(To,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Yu)),this.expandByPoint(To.copy(e.center).sub(Yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mx=0,oi=new mt,Ku=new Zt,Es=new W,Yn=new Jn,Eo=new Jn,bn=new W,Xt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zy(e)?Vo:Go)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new yt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];Eo.setFromBufferAttribute(l),this.morphTargetsRelative?(bn.addVectors(Yn.min,Eo.min),Yn.expandByPoint(bn),bn.addVectors(Yn.max,Eo.max),Yn.expandByPoint(bn)):(Yn.expandByPoint(Eo.min),Yn.expandByPoint(Eo.max))}Yn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)bn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bn));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],u=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)bn.fromBufferAttribute(l,h),u&&(Es.fromBufferAttribute(e,h),bn.add(Es)),r=Math.max(r,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],u=[],h=new Uint8Array(n.count);for(let V=0;V<n.count;V++)l[V]=new W,u[V]=new W;let f=new W,m=new W,g=new W,_=new De,S=new De,A=new De,y=new W,x=new W;function P(V,z,X){h[V]=h[z]=h[X]=1,f.fromBufferAttribute(n,V),m.fromBufferAttribute(n,z),g.fromBufferAttribute(n,X),_.fromBufferAttribute(s,V),S.fromBufferAttribute(s,z),A.fromBufferAttribute(s,X),m.sub(f),g.sub(f),S.sub(_),A.sub(_);let B=1/(S.x*A.y-A.x*S.y);isFinite(B)&&(y.copy(m).multiplyScalar(A.y).addScaledVector(g,-S.y).multiplyScalar(B),x.copy(g).multiplyScalar(S.x).addScaledVector(m,-A.x).multiplyScalar(B),l[V].add(y),l[z].add(y),l[X].add(y),u[V].add(x),u[z].add(x),u[X].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let V=0,z=I.length;V<z;++V){let X=I[V],B=X.start,ie=X.count;for(let G=B,Q=B+ie;G<Q;G+=3)P(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let T=new W,F=new W,D=new W,M=new W;function w(V){D.fromBufferAttribute(r,V),M.copy(D);let z=l[V];T.copy(z),T.sub(D.multiplyScalar(D.dot(z))).normalize(),F.crossVectors(M,z);let B=F.dot(u[V])<0?-1:1;a.setXYZW(V,T.x,T.y,T.z,B)}for(let V=0,z=n.count;V<z;++V)h[V]&&w(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,_=n.count;g<_;g++)n.setXYZ(g,0,0,0);let r=new W,s=new W,a=new W,l=new W,u=new W,h=new W,f=new W,m=new W;if(e)for(let g=0,_=e.count;g<_;g+=3){let S=e.getX(g+0),A=e.getX(g+1),y=e.getX(g+2);r.fromBufferAttribute(t,S),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,y),f.subVectors(a,s),m.subVectors(r,s),f.cross(m),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),l.add(f),u.add(f),h.add(f),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(A,u.x,u.y,u.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,_=t.count;g<_;g+=3)r.fromBufferAttribute(t,g+0),s.fromBufferAttribute(t,g+1),a.fromBufferAttribute(t,g+2),f.subVectors(a,s),m.subVectors(r,s),f.cross(m),n.setXYZ(g+0,f.x,f.y,f.z),n.setXYZ(g+1,f.x,f.y,f.z),n.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(l,u){let h=l.array,f=l.itemSize,m=l.normalized,g=new h.constructor(u.length*f),_=0,S=0;for(let A=0,y=u.length;A<y;A++){l.isInterleavedBufferAttribute?_=u[A]*l.data.stride+l.offset:_=u[A]*f;for(let x=0;x<f;x++)g[S++]=h[_++]}return new cn(g,f,m)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let u=r[l],h=e(u,n);t.setAttribute(l,h)}let s=this.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,m=h.length;f<m;f++){let g=h[f],_=e(g,n);u.push(_)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],f=[];for(let m=0,g=h.length;m<g;m++){let _=h[m];f.push(_.toJSON(e.data))}f.length>0&&(r[u]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],m=s[h];for(let g=0,_=m.length;g<_;g++)f.push(m[g].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function tp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new W,Gs=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Jl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jh(e,this.data.array)}},Zu=new W,gx=new W,_x=new yt,vi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Zu.subVectors(n,t).cross(gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Zu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_x.getNormalMatrix(e),r=this.coplanarPoint(Zu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vx=0,Bn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Js,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Rh,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dc,this.stencilZFail=Dc,this.stencilZPass=Dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let l in s){let u=s[l];delete u.metadata,a.push(u)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=new W,Ju=new W,fc=new W,pc=new W,Sr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ju.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),pc.copy(this.origin).sub(Ju);let s=e.distanceTo(t)*.5,a=-this.direction.dot(fc),l=pc.dot(this.direction),u=-pc.dot(fc),h=pc.lengthSq(),f=Math.abs(1-a*a),m,g,_,S;if(f>0)if(m=a*u-l,g=a*l-u,S=s*f,m>=0)if(g>=-S)if(g<=S){let A=1/f;m*=A,g*=A,_=m*(m+a*g+2*l)+g*(a*m+g+2*u)+h}else g=s,m=Math.max(0,-(a*g+l)),_=-m*m+g*(g+2*u)+h;else g=-s,m=Math.max(0,-(a*g+l)),_=-m*m+g*(g+2*u)+h;else g<=-S?(m=Math.max(0,-(-a*s+l)),g=m>0?-s:Math.min(Math.max(-s,-u),s),_=-m*m+g*(g+2*u)+h):g<=S?(m=0,g=Math.min(Math.max(-s,-u),s),_=g*(g+2*u)+h):(m=Math.max(0,-(a*s+l)),g=m>0?s:Math.min(Math.max(-s,-u),s),_=-m*m+g*(g+2*u)+h);else g=a>0?-s:s,m=Math.max(0,-(a*g+l)),_=-m*m+g*(g+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Ju).addScaledVector(fc,g),_}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),r=qi.dot(qi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),l=n-a,u=n+a;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,l,u,h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,g=this.origin;return h>=0?(n=(e.min.x-g.x)*h,r=(e.max.x-g.x)*h):(n=(e.max.x-g.x)*h,r=(e.min.x-g.x)*h),f>=0?(s=(e.min.y-g.y)*f,a=(e.max.y-g.y)*f):(s=(e.max.y-g.y)*f,a=(e.min.y-g.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),m>=0?(l=(e.min.z-g.z)*m,u=(e.max.z-g.z)*m):(l=(e.max.z-g.z)*m,u=(e.min.z-g.z)*m),n>u||l>r)||((l>n||n!==n)&&(n=l),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,l=this.direction,u=l.x,h=l.y,f=l.z,m=e.x-a.x,g=e.y-a.y,_=e.z-a.z,S=t.x-a.x,A=t.y-a.y,y=t.z-a.z,x=n.x-a.x,P=n.y-a.y,I=n.z-a.z,T=Math.abs(u),F=Math.abs(h),D=Math.abs(f),M,w,V,z,X,B,ie,G,Q,ne,J,Me;if(T>=F&&T>=D?(V=u,B=m,Q=S,Me=x,u>=0?(M=h,w=f,z=g,X=_,ie=A,G=y,ne=P,J=I):(M=f,w=h,z=_,X=g,ie=y,G=A,ne=I,J=P)):F>=D?(V=h,B=g,Q=A,Me=P,h>=0?(M=f,w=u,z=_,X=m,ie=y,G=S,ne=I,J=x):(M=u,w=f,z=m,X=_,ie=S,G=y,ne=x,J=I)):(V=f,B=_,Q=y,Me=I,f>=0?(M=u,w=h,z=m,X=g,ie=S,G=A,ne=x,J=P):(M=h,w=u,z=g,X=m,ie=A,G=S,ne=P,J=x)),V===0)return null;let oe=M/V,me=w/V,ye=1/V,Ze=z-oe*B,ct=X-me*B,ce=ie-oe*Q,Le=G-me*Q,$e=ne-oe*Me,qe=J-me*Me,Re=$e*Le-qe*ce,rt=Ze*qe-ct*$e,Rt=ce*ct-Le*Ze;if(r){if(Re<0||rt<0||Rt<0)return null}else if((Re<0||rt<0||Rt<0)&&(Re>0||rt>0||Rt>0))return null;let Se=Re+rt+Rt;if(Se===0)return null;let ke=ye*(Re*B+rt*Q+Rt*Me);return(Se>0?ke<0:ke>0)?null:this.at(ke/Se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},np=new mt,Gr=new Sr,mc=new Vn,ip=new W,gc=new W,_c=new W,vc=new W,ju=new W,yc=new W,rp=new W,xc=new W,Ft=class extends Zt{constructor(e=new Xt,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(s&&l){yc.set(0,0,0);for(let u=0,h=s.length;u<h;u++){let f=l[u],m=s[u];f!==0&&(ju.fromBufferAttribute(m,e),a?yc.addScaledVector(ju,f):yc.addScaledVector(ju.sub(t),f))}t.add(yc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(s),Gr.copy(e.ray).recast(e.near),!(mc.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(mc,ip)===null||Gr.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(np.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(np),!(n.boundingBox!==null&&Gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,l=s.index,u=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,g=s.groups,_=s.drawRange;if(l!==null)if(Array.isArray(a))for(let S=0,A=g.length;S<A;S++){let y=g[S],x=a[y.materialIndex],P=Math.max(y.start,_.start),I=Math.min(l.count,Math.min(y.start+y.count,_.start+_.count));for(let T=P,F=I;T<F;T+=3){let D=l.getX(T),M=l.getX(T+1),w=l.getX(T+2);r=Sc(this,x,e,n,h,f,m,D,M,w),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let S=Math.max(0,_.start),A=Math.min(l.count,_.start+_.count);for(let y=S,x=A;y<x;y+=3){let P=l.getX(y),I=l.getX(y+1),T=l.getX(y+2);r=Sc(this,a,e,n,h,f,m,P,I,T),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let S=0,A=g.length;S<A;S++){let y=g[S],x=a[y.materialIndex],P=Math.max(y.start,_.start),I=Math.min(u.count,Math.min(y.start+y.count,_.start+_.count));for(let T=P,F=I;T<F;T+=3){let D=T,M=T+1,w=T+2;r=Sc(this,x,e,n,h,f,m,D,M,w),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let S=Math.max(0,_.start),A=Math.min(u.count,_.start+_.count);for(let y=S,x=A;y<x;y+=3){let P=y,I=y+1,T=y+2;r=Sc(this,a,e,n,h,f,m,P,I,T),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function yx(i,e,t,n,r,s,a,l){let u;if(e.side===vn?u=n.intersectTriangle(a,s,r,!0,l):u=n.intersectTriangle(r,s,a,e.side===Fi,l),u===null)return null;xc.copy(l),xc.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(xc);return h<t.near||h>t.far?null:{distance:h,point:xc.clone(),object:i}}function Sc(i,e,t,n,r,s,a,l,u,h){i.getVertexPosition(l,gc),i.getVertexPosition(u,_c),i.getVertexPosition(h,vc);let f=yx(i,e,t,n,gc,_c,vc,rp);if(f){let m=new W;xr.getBarycoord(rp,gc,_c,vc,m),r&&(f.uv=xr.getInterpolatedAttribute(r,l,u,h,m,new De)),s&&(f.uv1=xr.getInterpolatedAttribute(s,l,u,h,m,new De)),a&&(f.normal=xr.getInterpolatedAttribute(a,l,u,h,m,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let g={a:l,b:u,c:h,normal:new W,materialIndex:0};xr.getNormal(gc,_c,vc,g.normal),f.face=g,f.barycoord=m}return f}var Ao=new Wt,sp=new Wt,op=new Wt,xx=new Wt,ap=new mt,Mc=new W,Qu=new Vn,cp=new mt,eh=new Sr,Ho=class extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mc),this.boundingBox.expandByPoint(Mc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mc),this.boundingSphere.expandByPoint(Mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qu.copy(this.boundingSphere),Qu.applyMatrix4(r),e.ray.intersectsSphere(Qu)!==!1&&(cp.copy(r).invert(),eh.copy(e.ray).applyMatrix4(cp),!(this.boundingBox!==null&&eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;sp.fromBufferAttribute(r.attributes.skinIndex,e),op.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ao.copy(t),t.set(0,0,0,0)):(Ao.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ao.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=op.getComponent(s);if(a!==0){let l=sp.getComponent(s);ap.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(xx.copy(Ao).applyMatrix4(ap),a)}}return t.isVector4&&(t.w=Ao.w),t.applyMatrix4(this.bindMatrixInverse)}},Vs=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hs=class extends gn{constructor(e=null,t=1,n=1,r,s,a,l,u,h=ln,f=ln,m,g){super(null,a,l,u,h,f,r,s,m,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lp=new mt,Sx=new mt,Wo=class i{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let l=e[s]?e[s].matrixWorld:Sx;lp.multiplyMatrices(l,t[s]),lp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hs(t,e,e,hi,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(ut("Skeleton: No bone found with UUID:",s),a=new Vs),this.bones.push(a),this.boneInverses.push(new mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let l=n[r];e.boneInverses.push(l.toArray())}return e}},Ji=class extends cn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new mt,up=new mt,bc=[],hp=new Jn,Mx=new mt,Ro=new Ft,Co=new Vn,Hn=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Mx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),hp.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),Co.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let l=0;l<n.length;l++)n[l]=r[a+l]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),e.ray.intersectsSphere(Co)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,As),up.multiplyMatrices(n,As),Ro.matrixWorld=up,Ro.raycast(e,bc);for(let a=0,l=bc.length;a<l;a++){let u=bc[a];u.instanceId=s,u.object=this,t.push(u)}bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(r*this.count),r,this.count,_l,ti));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,u=r*e;return s[u]=l,s.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vr=new Vn,bx=new De(.5,.5),wc=new W,Mr=class{constructor(e=new vi,t=new vi,n=new vi,r=new vi,s=new vi,a=new vi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let r=this.planes,s=e.elements,a=s[0],l=s[1],u=s[2],h=s[3],f=s[4],m=s[5],g=s[6],_=s[7],S=s[8],A=s[9],y=s[10],x=s[11],P=s[12],I=s[13],T=s[14],F=s[15];if(r[0].setComponents(h-a,_-f,x-S,F-P).normalize(),r[1].setComponents(h+a,_+f,x+S,F+P).normalize(),r[2].setComponents(h+l,_+m,x+A,F+I).normalize(),r[3].setComponents(h-l,_-m,x-A,F-I).normalize(),n)r[4].setComponents(u,g,y,T).normalize(),r[5].setComponents(h-u,_-g,x-y,F-T).normalize();else if(r[4].setComponents(h-u,_-g,x-y,F-T).normalize(),t===ci)r[5].setComponents(h+u,_+g,x+y,F+T).normalize();else if(t===Ds)r[5].setComponents(u,g,y,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=bx.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wc.x=r.normal.x>0?e.max.x:e.min.x,wc.y=r.normal.y>0?e.max.y:e.min.y,wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dp=new mt,Xc=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];dp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Mr),n[r].setFromProjectionMatrix(dp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Mr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var br=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$c=new W,qc=new W,fp=new mt,Po=new Sr,Tc=new Vn,th=new W,pp=new W,Kr=class extends Zt{constructor(e=new Xt,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)$c.fromBufferAttribute(t,r-1),qc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=$c.distanceTo(qc);e.setAttribute("lineDistance",new wt(n,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(r),Tc.radius+=s,e.ray.intersectsSphere(Tc)===!1)return;fp.copy(r).invert(),Po.copy(e.ray).applyMatrix4(fp);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,h=this.isLineSegments?2:1,f=n.index,g=n.attributes.position;if(f!==null){let _=Math.max(0,a.start),S=Math.min(f.count,a.start+a.count);for(let A=_,y=S-1;A<y;A+=h){let x=f.getX(A),P=f.getX(A+1),I=Ec(this,e,Po,u,x,P,A);I&&t.push(I)}if(this.isLineLoop){let A=f.getX(S-1),y=f.getX(_),x=Ec(this,e,Po,u,A,y,S-1);x&&t.push(x)}}else{let _=Math.max(0,a.start),S=Math.min(g.count,a.start+a.count);for(let A=_,y=S-1;A<y;A+=h){let x=Ec(this,e,Po,u,A,A+1,A);x&&t.push(x)}if(this.isLineLoop){let A=Ec(this,e,Po,u,S-1,_,S-1);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Ec(i,e,t,n,r,s,a){let l=i.geometry.attributes.position;if($c.fromBufferAttribute(l,r),qc.fromBufferAttribute(l,s),t.distanceSqToSegment($c,qc,th,pp)>n)return;th.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(th);if(!(h<e.near||h>e.far))return{distance:h,point:pp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var mp=new W,gp=new W,Zr=class extends Kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)mp.fromBufferAttribute(t,r),gp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+mp.distanceTo(gp);e.setAttribute("lineDistance",new wt(n,1))}else ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends Kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},wr=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_p=new mt,dh=new Sr,Ac=new Vn,Rc=new W,Jr=class extends Zt{constructor(e=new Xt,t=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(r),Ac.radius+=s,e.ray.intersectsSphere(Ac)===!1)return;_p.copy(r).invert(),dh.copy(e.ray).applyMatrix4(_p);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,h=n.index,m=n.attributes.position;if(h!==null){let g=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=g,A=_;S<A;S++){let y=h.getX(S);Rc.fromBufferAttribute(m,y),vp(Rc,y,u,r,e,t,this)}}else{let g=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let S=g,A=_;S<A;S++)Rc.fromBufferAttribute(m,S),vp(Rc,S,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function vp(i,e,t,n,r,s,a){let l=dh.distanceSqToPoint(i);if(l<t){let u=new W;dh.closestPointToPoint(i,u),u.applyMatrix4(n);let h=r.ray.origin.distanceTo(u);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(l),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $o=class extends gn{constructor(e=[],t=ss,n,r,s,a,l,u,h,f){super(e,t,n,r,s,a,l,u,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ji=class extends gn{constructor(e,t,n,r,s,a,l,u,h){super(e,t,n,r,s,a,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends gn{constructor(e,t,n=yi,r,s,a,l=ln,u=ln,h,f=Zi,m=1){if(f!==Zi&&f!==or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:m};super(g,r,s,a,l,u,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qo=class extends Qi{constructor(e,t=yi,n=ss,r,s,a=ln,l=ln,u,h=Zi){let f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,n,r,s,a,l,u,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yo=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wn=class i extends Xt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let u=[],h=[],f=[],m=[],g=0,_=0;S("z","y","x",-1,-1,n,t,e,a,s,0),S("z","y","x",1,-1,n,t,-e,a,s,1),S("x","z","y",1,1,e,n,t,r,a,2),S("x","z","y",1,-1,e,n,-t,r,a,3),S("x","y","z",1,-1,e,t,n,r,s,4),S("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(m,2));function S(A,y,x,P,I,T,F,D,M,w,V){let z=T/M,X=F/w,B=T/2,ie=F/2,G=D/2,Q=M+1,ne=w+1,J=0,Me=0,oe=new W;for(let me=0;me<ne;me++){let ye=me*X-ie;for(let Ze=0;Ze<Q;Ze++){let ct=Ze*z-B;oe[A]=ct*P,oe[y]=ye*I,oe[x]=G,h.push(oe.x,oe.y,oe.z),oe[A]=0,oe[y]=0,oe[x]=D>0?1:-1,f.push(oe.x,oe.y,oe.z),m.push(Ze/M),m.push(1-me/w),J+=1}}for(let me=0;me<w;me++)for(let ye=0;ye<M;ye++){let Ze=g+ye+Q*me,ct=g+ye+Q*(me+1),ce=g+(ye+1)+Q*(me+1),Le=g+(ye+1)+Q*me;u.push(Ze,ct,Le),u.push(ct,ce,Le),Me+=6}l.addGroup(_,Me,V),_+=Me,g+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Dn=class i extends Xt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:u};let h=this;r=Math.floor(r),s=Math.floor(s);let f=[],m=[],g=[],_=[],S=0,A=[],y=n/2,x=0;P(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(f),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(_,2));function P(){let T=new W,F=new W,D=0,M=(t-e)/n;for(let w=0;w<=s;w++){let V=[],z=w/s,X=z*(t-e)+e;for(let B=0;B<=r;B++){let ie=B/r,G=ie*u+l,Q=Math.sin(G),ne=Math.cos(G);F.x=X*Q,F.y=-z*n+y,F.z=X*ne,m.push(F.x,F.y,F.z),T.set(Q,M,ne).normalize(),g.push(T.x,T.y,T.z),_.push(ie,1-z),V.push(S++)}A.push(V)}for(let w=0;w<r;w++)for(let V=0;V<s;V++){let z=A[V][w],X=A[V+1][w],B=A[V+1][w+1],ie=A[V][w+1];(e>0||V!==0)&&(f.push(z,X,ie),D+=3),(t>0||V!==s-1)&&(f.push(X,B,ie),D+=3)}h.addGroup(x,D,0),x+=D}function I(T){let F=S,D=new De,M=new W,w=0,V=T===!0?e:t,z=T===!0?1:-1;for(let B=1;B<=r;B++)m.push(0,y*z,0),g.push(0,z,0),_.push(.5,.5),S++;let X=S;for(let B=0;B<=r;B++){let G=B/r*u+l,Q=Math.cos(G),ne=Math.sin(G);M.x=V*ne,M.y=y*z,M.z=V*Q,m.push(M.x,M.y,M.z),g.push(0,z,0),D.x=Q*.5+.5,D.y=ne*.5*z+.5,_.push(D.x,D.y),S++}for(let B=0;B<r;B++){let ie=F+B,G=X+B;T===!0?f.push(G,G+1,ie):f.push(G+1,G,ie),w+=3}h.addGroup(x,w,T===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let l=0,u=s-1,h;for(;l<=u;)if(r=Math.floor(l+(u-l)/2),h=n[r]-a,h<0)l=r+1;else if(h>0)u=r-1;else{u=r;break}if(r=u,n[r]===a)return r/(s-1);let f=n[r],g=n[r+1]-f,_=(a-f)/g;return(r+_)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),l=this.getPoint(s),u=t||(a.isVector2?new De:new W);return u.copy(l).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],s=[],a=[],l=new W,u=new mt;for(let _=0;_<=e;_++){let S=_/e;r[_]=this.getTangentAt(S,new W)}s[0]=new W,a[0]=new W;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),m=Math.abs(r[0].y),g=Math.abs(r[0].z);f<=h&&(h=f,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),g<=h&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],l),a[0].crossVectors(r[0],s[0]);for(let _=1;_<=e;_++){if(s[_]=s[_-1].clone(),a[_]=a[_-1].clone(),l.crossVectors(r[_-1],r[_]),l.length()>Number.EPSILON){l.normalize();let S=Math.acos(bt(r[_-1].dot(r[_]),-1,1));s[_].applyMatrix4(u.makeRotationAxis(l,S))}a[_].crossVectors(r[_],s[_])}if(t===!0){let _=Math.acos(bt(s[0].dot(s[e]),-1,1));_/=e,r[0].dot(l.crossVectors(s[0],s[e]))>0&&(_=-_);for(let S=1;S<=e;S++)s[S].applyMatrix4(u.makeRotationAxis(r[S],_*S)),a[S].crossVectors(r[S],s[S])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends Qn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,l=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=l,this.aRotation=u}getPoint(e,t=new De){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let l=this.aStartAngle+e*s,u=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),g=u-this.aX,_=h-this.aY;u=g*f-_*m+this.aX,h=g*m+_*f+this.aY}return n.set(u,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yc=class extends Ws{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,e=0,t=0,n=0;function r(s,a,l,u){i=s,e=l,t=-3*s+3*a-2*l-u,n=2*s-2*a+l+u}return{initCatmullRom:function(s,a,l,u,h){r(a,l,h*(l-s),h*(u-a))},initNonuniformCatmullRom:function(s,a,l,u,h,f,m){let g=(a-s)/h-(l-s)/(h+f)+(l-a)/f,_=(l-a)/f-(u-a)/(f+m)+(u-l)/m;g*=f,_*=f,r(a,l,g,_)},calc:function(s){let a=s*s,l=a*s;return i+e*s+t*a+n*l}}}var yp=new W,xp=new W,nh=new jh,ih=new jh,rh=new jh,Tr=class extends Qn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,l=Math.floor(a),u=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:u===0&&l===s-1&&(l=s-2,u=1);let h,f;this.closed||l>0?h=r[(l-1)%s]:(xp.subVectors(r[0],r[1]).add(r[0]),h=xp);let m=r[l%s],g=r[(l+1)%s];if(this.closed||l+2<s?f=r[(l+2)%s]:(yp.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=yp),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(m),_),A=Math.pow(m.distanceToSquared(g),_),y=Math.pow(g.distanceToSquared(f),_);A<1e-4&&(A=1),S<1e-4&&(S=A),y<1e-4&&(y=A),nh.initNonuniformCatmullRom(h.x,m.x,g.x,f.x,S,A,y),ih.initNonuniformCatmullRom(h.y,m.y,g.y,f.y,S,A,y),rh.initNonuniformCatmullRom(h.z,m.z,g.z,f.z,S,A,y)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(h.x,m.x,g.x,f.x,this.tension),ih.initCatmullRom(h.y,m.y,g.y,f.y,this.tension),rh.initCatmullRom(h.z,m.z,g.z,f.z,this.tension));return n.set(nh.calc(u),ih.calc(u),rh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sp(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,l=i*i,u=i*l;return(2*t-2*n+s+a)*u+(-3*t+3*n-2*s-a)*l+s*i+t}function wx(i,e){let t=1-i;return t*t*e}function Tx(i,e){return 2*(1-i)*i*e}function Ex(i,e){return i*i*e}function Fo(i,e,t,n){return wx(i,e)+Tx(i,t)+Ex(i,n)}function Ax(i,e){let t=1-i;return t*t*t*e}function Rx(i,e){let t=1-i;return 3*t*t*i*e}function Cx(i,e){return 3*(1-i)*i*i*e}function Px(i,e){return i*i*i*e}function Uo(i,e,t,n,r){return Ax(i,e)+Rx(i,t)+Cx(i,n)+Px(i,r)}var Ko=class extends Qn{constructor(e=new De,t=new De,n=new De,r=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(Uo(e,r.x,s.x,a.x,l.x),Uo(e,r.y,s.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends Qn{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(Uo(e,r.x,s.x,a.x,l.x),Uo(e,r.y,s.y,a.y,l.y),Uo(e,r.z,s.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Qn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends Qn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Qn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Fo(e,r.x,s.x,a.x),Fo(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Qn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Fo(e,r.x,s.x,a.x),Fo(e,r.y,s.y,a.y),Fo(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),l=s-a,u=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],m=r[a>r.length-3?r.length-1:a+2];return n.set(Sp(l,u.x,h.x,f.x,m.x),Sp(l,u.y,h.y,f.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new De().fromArray(r))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Tr,CubicBezierCurve:Ko,CubicBezierCurve3:Kc,EllipseCurve:Ws,LineCurve:Zo,LineCurve3:Zc,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:jo,SplineCurve:Qo}),jc=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,l=this.curves[s],u=l.getLength(),h=u===0?0:1-a/u;return l.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(l);for(let h=0;h<u.length;h++){let f=u[h];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Jc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ea=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zo(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Jo(this.currentPoint.clone(),new De(e,t),new De(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let l=new Ko(this.currentPoint.clone(),new De(e,t),new De(n,r),new De(s,a));return this.curves.push(l),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+l,t+u,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,l,u){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,n,r,s,a,l,u),this}absellipse(e,t,n,r,s,a,l,u){let h=new Ws(e,t,n,r,s,a,l,u);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xs=class extends ea{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ea().fromJSON(r))}return this}};function Ix(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=xm(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let l,u,h;if(n&&(s=Ux(i,e,s,t)),i.length>80*t){l=i[0],u=i[1];let f=l,m=u;for(let g=t;g<r;g+=t){let _=i[g],S=i[g+1];_<l&&(l=_),S<u&&(u=S),_>f&&(f=_),S>m&&(m=S)}h=Math.max(f-l,m-u),h=h!==0?32767/h:0}return ta(s,a,t,l,u,h,0),a}function xm(i,e,t,n,r){let s;if(r===qx(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Mp(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Mp(a/n|0,i[a],i[a+1],s);return s&&$s(s,s.next)&&(ia(s),s=s.next),s}function jr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($s(t,t.next)||tn(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ta(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Gx(i,n,r,s);let l=i;for(;i.prev!==i.next;){let u=i.prev,h=i.next;if(s?Nx(i,n,r,s):Lx(i)){e.push(u.i,i.i,h.i),ia(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=Dx(jr(i),e),ta(i,e,t,n,r,s,2)):a===2&&Fx(i,e,t,n,r,s):ta(jr(i),e,t,n,r,s,1);break}}}function Lx(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,l=e.y,u=t.y,h=n.y,f=Math.min(r,s,a),m=Math.min(l,u,h),g=Math.max(r,s,a),_=Math.max(l,u,h),S=n.next;for(;S!==e;){if(S.x>=f&&S.x<=g&&S.y>=m&&S.y<=_&&Io(r,l,s,u,a,h,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function Nx(i,e,t,n){let r=i.prev,s=i,a=i.next;if(tn(r,s,a)>=0)return!1;let l=r.x,u=s.x,h=a.x,f=r.y,m=s.y,g=a.y,_=Math.min(l,u,h),S=Math.min(f,m,g),A=Math.max(l,u,h),y=Math.max(f,m,g),x=fh(_,S,e,t,n),P=fh(A,y,e,t,n),I=i.prevZ,T=i.nextZ;for(;I&&I.z>=x&&T&&T.z<=P;){if(I.x>=_&&I.x<=A&&I.y>=S&&I.y<=y&&I!==r&&I!==a&&Io(l,f,u,m,h,g,I.x,I.y)&&tn(I.prev,I,I.next)>=0||(I=I.prevZ,T.x>=_&&T.x<=A&&T.y>=S&&T.y<=y&&T!==r&&T!==a&&Io(l,f,u,m,h,g,T.x,T.y)&&tn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;I&&I.z>=x;){if(I.x>=_&&I.x<=A&&I.y>=S&&I.y<=y&&I!==r&&I!==a&&Io(l,f,u,m,h,g,I.x,I.y)&&tn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;T&&T.z<=P;){if(T.x>=_&&T.x<=A&&T.y>=S&&T.y<=y&&T!==r&&T!==a&&Io(l,f,u,m,h,g,T.x,T.y)&&tn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Dx(i,e){let t=i;do{let n=t.prev,r=t.next.next;!$s(n,r)&&Mm(n,t,t.next,r)&&na(n,r)&&na(r,n)&&(e.push(n.i,t.i,r.i),ia(t),ia(t.next),t=i=r),t=t.next}while(t!==i);return jr(t)}function Fx(i,e,t,n,r,s){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Wx(a,l)){let u=bm(a,l);a=jr(a,a.next),u=jr(u,u.next),ta(a,e,t,n,r,s,0),ta(u,e,t,n,r,s,0);return}l=l.next}a=a.next}while(a!==i)}function Ux(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let l=e[s]*n,u=s<a-1?e[s+1]*n:i.length,h=xm(i,l,u,n,!1);h===h.next&&(h.steiner=!0),r.push(Hx(h))}r.sort(Ox);for(let s=0;s<r.length;s++)t=Bx(r[s],t);return t}function Ox(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Bx(i,e){let t=kx(i,e);if(!t)return e;let n=bm(t,i);return jr(n,n.next),jr(t,t.next)}function kx(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if($s(i,t))return t;do{if($s(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let m=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>s&&(s=m,a=t.x<t.next.x?t:t.next,m===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,u=a.x,h=a.y,f=1/0;t=a;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Sm(r<h?n:s,r,u,h,r<h?s:n,r,t.x,t.y)){let m=Math.abs(r-t.y)/(n-t.x);na(t,i)&&(m<f||m===f&&(t.x>a.x||t.x===a.x&&zx(a,t)))&&(a=t,f=m)}t=t.next}while(t!==l);return a}function zx(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function Gx(i,e,t,n){let r=i;do r.z===0&&(r.z=fh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Vx(r)}function Vx(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,l=0;for(let h=0;h<t&&(l++,a=a.nextZ,!!a);h++);let u=t;for(;l>0||u>0&&a;)l!==0&&(u===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,l--):(r=a,a=a.nextZ,u--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function fh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sm(i,e,t,n,r,s,a,l){return(r-a)*(e-l)>=(i-a)*(s-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(s-l)>=(r-a)*(n-l)}function Io(i,e,t,n,r,s,a,l){return!(i===a&&e===l)&&Sm(i,e,t,n,r,s,a,l)}function Wx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xx(i,e)&&(na(i,e)&&na(e,i)&&$x(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||$s(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $s(i,e){return i.x===e.x&&i.y===e.y}function Mm(i,e,t,n){let r=Pc(tn(i,e,t)),s=Pc(tn(i,e,n)),a=Pc(tn(t,n,i)),l=Pc(tn(t,n,e));return!!(r!==s&&a!==l||r===0&&Cc(i,t,e)||s===0&&Cc(i,n,e)||a===0&&Cc(t,i,n)||l===0&&Cc(t,e,n))}function Cc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Pc(i){return i>0?1:i<0?-1:0}function Xx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Mm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function na(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function $x(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bm(i,e){let t=ph(i.i,i.x,i.y),n=ph(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Mp(i,e,t,n){let r=ph(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ph(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qx(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var mh=class{static triangulate(e,t,n=2){return Ix(e,t,n)}},Hr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];bp(e),wp(n,e);let a=e.length;t.forEach(bp);for(let u=0;u<t.length;u++)r.push(a),a+=t[u].length,wp(n,t[u]);let l=mh.triangulate(n,r);for(let u=0;u<l.length;u+=3)s.push(l.slice(u,u+3));return s}};function bp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ra=class i extends Xt{constructor(e=new Xs([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];a(h)}this.setAttribute("position",new wt(r,3)),this.setAttribute("uv",new wt(s,2)),this.computeVertexNormals();function a(l){let u=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,_=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:_-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,P=t.UVGenerator!==void 0?t.UVGenerator:Yx,I,T=!1,F,D,M,w;if(x){I=x.getSpacedPoints(f),T=!0,g=!1;let xe=x.isCatmullRomCurve3?x.closed:!1;F=x.computeFrenetFrames(f,xe),D=new W,M=new W,w=new W}g||(y=0,_=0,S=0,A=0);let V=l.extractPoints(h),z=V.shape,X=V.holes;if(!Hr.isClockWise(z)){z=z.reverse();for(let xe=0,Ce=X.length;xe<Ce;xe++){let Ue=X[xe];Hr.isClockWise(Ue)&&(X[xe]=Ue.reverse())}}function ie(xe){let Ue=10000000000000001e-36,Ye=xe[0];for(let ze=1;ze<=xe.length;ze++){let _t=ze%xe.length,ot=xe[_t],xt=ot.x-Ye.x,re=ot.y-Ye.y,ae=xt*xt+re*re,U=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(Ye.x),Math.abs(Ye.y)),Oe=Ue*U*U;if(ae<=Oe){xe.splice(_t,1),ze--;continue}Ye=ot}}ie(z),X.forEach(ie);let G=X.length,Q=z;for(let xe=0;xe<G;xe++){let Ce=X[xe];z=z.concat(Ce)}function ne(xe,Ce,Ue){return Ce||gt("ExtrudeGeometry: vec does not exist"),xe.clone().addScaledVector(Ce,Ue)}let J=z.length;function Me(xe,Ce,Ue){let Ye,ze,_t,ot=xe.x-Ce.x,xt=xe.y-Ce.y,re=Ue.x-xe.x,ae=Ue.y-xe.y,U=ot*ot+xt*xt,Oe=ot*ae-xt*re;if(Math.abs(Oe)>Number.EPSILON){let be=Math.sqrt(U),Ke=Math.sqrt(re*re+ae*ae),le=Ce.x-xt/be,et=Ce.y+ot/be,He=Ue.x-ae/Ke,tt=Ue.y+re/Ke,O=((He-le)*ae-(tt-et)*re)/(ot*ae-xt*re);Ye=le+ot*O-xe.x,ze=et+xt*O-xe.y;let C=Ye*Ye+ze*ze;if(C<=2)return new De(Ye,ze);_t=Math.sqrt(C/2)}else{let be=!1;ot>Number.EPSILON?re>Number.EPSILON&&(be=!0):ot<-Number.EPSILON?re<-Number.EPSILON&&(be=!0):Math.sign(xt)===Math.sign(ae)&&(be=!0),be?(Ye=-xt,ze=ot,_t=Math.sqrt(U)):(Ye=ot,ze=xt,_t=Math.sqrt(U/2))}return new De(Ye/_t,ze/_t)}let oe=[];for(let xe=0,Ce=Q.length,Ue=Ce-1,Ye=xe+1;xe<Ce;xe++,Ue++,Ye++)Ue===Ce&&(Ue=0),Ye===Ce&&(Ye=0),oe[xe]=Me(Q[xe],Q[Ue],Q[Ye]);let me=[],ye,Ze=oe.concat();for(let xe=0,Ce=G;xe<Ce;xe++){let Ue=X[xe];ye=[];for(let Ye=0,ze=Ue.length,_t=ze-1,ot=Ye+1;Ye<ze;Ye++,_t++,ot++)_t===ze&&(_t=0),ot===ze&&(ot=0),ye[Ye]=Me(Ue[Ye],Ue[_t],Ue[ot]);me.push(ye),Ze=Ze.concat(ye)}let ct;if(y===0)ct=Hr.triangulateShape(Q,X);else{let xe=[],Ce=[];for(let Ue=0;Ue<y;Ue++){let Ye=Ue/y,ze=_*Math.cos(Ye*Math.PI/2),_t=S*Math.sin(Ye*Math.PI/2)+A;for(let ot=0,xt=Q.length;ot<xt;ot++){let re=ne(Q[ot],oe[ot],_t);rt(re.x,re.y,-ze),Ye===0&&xe.push(re)}for(let ot=0,xt=G;ot<xt;ot++){let re=X[ot];ye=me[ot];let ae=[];for(let U=0,Oe=re.length;U<Oe;U++){let be=ne(re[U],ye[U],_t);rt(be.x,be.y,-ze),Ye===0&&ae.push(be)}Ye===0&&Ce.push(ae)}}ct=Hr.triangulateShape(xe,Ce)}let ce=ct.length,Le=S+A;for(let xe=0;xe<J;xe++){let Ce=g?ne(z[xe],Ze[xe],Le):z[xe];T?(M.copy(F.normals[0]).multiplyScalar(Ce.x),D.copy(F.binormals[0]).multiplyScalar(Ce.y),w.copy(I[0]).add(M).add(D),rt(w.x,w.y,w.z)):rt(Ce.x,Ce.y,0)}for(let xe=1;xe<=f;xe++)for(let Ce=0;Ce<J;Ce++){let Ue=g?ne(z[Ce],Ze[Ce],Le):z[Ce];T?(M.copy(F.normals[xe]).multiplyScalar(Ue.x),D.copy(F.binormals[xe]).multiplyScalar(Ue.y),w.copy(I[xe]).add(M).add(D),rt(w.x,w.y,w.z)):rt(Ue.x,Ue.y,m/f*xe)}for(let xe=y-1;xe>=0;xe--){let Ce=xe/y,Ue=_*Math.cos(Ce*Math.PI/2),Ye=S*Math.sin(Ce*Math.PI/2)+A;for(let ze=0,_t=Q.length;ze<_t;ze++){let ot=ne(Q[ze],oe[ze],Ye);rt(ot.x,ot.y,m+Ue)}for(let ze=0,_t=X.length;ze<_t;ze++){let ot=X[ze];ye=me[ze];for(let xt=0,re=ot.length;xt<re;xt++){let ae=ne(ot[xt],ye[xt],Ye);T?rt(ae.x,ae.y+I[f-1].y,I[f-1].x+Ue):rt(ae.x,ae.y,m+Ue)}}}$e(),qe();function $e(){let xe=r.length/3;if(g){let Ce=0,Ue=J*Ce;for(let Ye=0;Ye<ce;Ye++){let ze=ct[Ye];Rt(ze[2]+Ue,ze[1]+Ue,ze[0]+Ue)}Ce=f+y*2,Ue=J*Ce;for(let Ye=0;Ye<ce;Ye++){let ze=ct[Ye];Rt(ze[0]+Ue,ze[1]+Ue,ze[2]+Ue)}}else{for(let Ce=0;Ce<ce;Ce++){let Ue=ct[Ce];Rt(Ue[2],Ue[1],Ue[0])}for(let Ce=0;Ce<ce;Ce++){let Ue=ct[Ce];Rt(Ue[0]+J*f,Ue[1]+J*f,Ue[2]+J*f)}}n.addGroup(xe,r.length/3-xe,0)}function qe(){let xe=r.length/3,Ce=0;Re(Q,Ce),Ce+=Q.length;for(let Ue=0,Ye=X.length;Ue<Ye;Ue++){let ze=X[Ue];Re(ze,Ce),Ce+=ze.length}n.addGroup(xe,r.length/3-xe,1)}function Re(xe,Ce){let Ue=xe.length;for(;--Ue>=0;){let Ye=Ue,ze=Ue-1;ze<0&&(ze=xe.length-1);for(let _t=0,ot=f+y*2;_t<ot;_t++){let xt=J*_t,re=J*(_t+1),ae=Ce+Ye+xt,U=Ce+ze+xt,Oe=Ce+ze+re,be=Ce+Ye+re;Se(ae,U,Oe,be)}}}function rt(xe,Ce,Ue){u.push(xe),u.push(Ce),u.push(Ue)}function Rt(xe,Ce,Ue){ke(xe),ke(Ce),ke(Ue);let Ye=r.length/3,ze=P.generateTopUV(n,r,Ye-3,Ye-2,Ye-1);pt(ze[0]),pt(ze[1]),pt(ze[2])}function Se(xe,Ce,Ue,Ye){ke(xe),ke(Ce),ke(Ye),ke(Ce),ke(Ue),ke(Ye);let ze=r.length/3,_t=P.generateSideWallUV(n,r,ze-6,ze-3,ze-2,ze-1);pt(_t[0]),pt(_t[1]),pt(_t[3]),pt(_t[1]),pt(_t[2]),pt(_t[3])}function ke(xe){r.push(u[xe*3+0]),r.push(u[xe*3+1]),r.push(u[xe*3+2])}function pt(xe){s.push(xe.x),s.push(xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let l=t[e.shapes[s]];n.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Jc[r.type]().fromJSON(r)),new i(n,e.options)}},Yx={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],l=e[n*3],u=e[n*3+1],h=e[r*3],f=e[r*3+1];return[new De(s,a),new De(l,u),new De(h,f)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],l=e[t*3+1],u=e[t*3+2],h=e[n*3],f=e[n*3+1],m=e[n*3+2],g=e[r*3],_=e[r*3+1],S=e[r*3+2],A=e[s*3],y=e[s*3+1],x=e[s*3+2];return Math.abs(l-f)<Math.abs(a-h)?[new De(a,1-u),new De(h,1-m),new De(g,1-S),new De(A,1-x)]:[new De(l,1-u),new De(f,1-m),new De(_,1-S),new De(y,1-x)]}};function Kx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sa=class i extends Xt{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=bt(r,0,Math.PI*2);let s=[],a=[],l=[],u=[],h=[],f=1/t,m=new W,g=new De,_=new W,S=new W,A=new W,y=0,x=0;for(let P=0;P<=e.length-1;P++)switch(P){case 0:y=e[P+1].x-e[P].x,x=e[P+1].y-e[P].y,_.x=x*1,_.y=-y,_.z=x*0,A.copy(_),_.normalize(),u.push(_.x,_.y,_.z);break;case e.length-1:A.normalize(),u.push(A.x,A.y,A.z);break;default:y=e[P+1].x-e[P].x,x=e[P+1].y-e[P].y,_.x=x*1,_.y=-y,_.z=x*0,S.copy(_),_.x+=A.x,_.y+=A.y,_.z+=A.z,_.normalize(),u.push(_.x,_.y,_.z),A.copy(S)}for(let P=0;P<=t;P++){let I=n+P*f*r,T=Math.sin(I),F=Math.cos(I);for(let D=0;D<=e.length-1;D++){m.x=e[D].x*T,m.y=e[D].y,m.z=e[D].x*F,a.push(m.x,m.y,m.z),g.x=P/t,g.y=D/(e.length-1),l.push(g.x,g.y);let M=u[3*D+0]*T,w=u[3*D+1],V=u[3*D+0]*F;h.push(M,w,V)}}for(let P=0;P<t;P++)for(let I=0;I<e.length-1;I++){let T=I+P*e.length,F=T,D=T+e.length,M=T+e.length+1,w=T+1;s.push(F,D,w),s.push(M,w,D)}this.setIndex(s),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(l,2)),this.setAttribute("normal",new wt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Er=class i extends Xt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,l=Math.floor(n),u=Math.floor(r),h=l+1,f=u+1,m=e/l,g=t/u,_=[],S=[],A=[],y=[];for(let x=0;x<f;x++){let P=x*g-a;for(let I=0;I<h;I++){let T=I*m-s;S.push(T,-P,0),A.push(0,0,1),y.push(I/l),y.push(1-x/u)}}for(let x=0;x<u;x++)for(let P=0;P<l;P++){let I=P+h*x,T=P+h*(x+1),F=P+1+h*(x+1),D=P+1+h*x;_.push(I,T,D),_.push(T,F,D)}this.setIndex(_),this.setAttribute("position",new wt(S,3)),this.setAttribute("normal",new wt(A,3)),this.setAttribute("uv",new wt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ei=class i extends Xt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+l,Math.PI),h=0,f=[],m=new W,g=new W,_=[],S=[],A=[],y=[];for(let x=0;x<=n;x++){let P=[],I=x/n,T=a+I*l,F=e*Math.cos(T),D=Math.sqrt(e*e-F*F),M=0;x===0&&a===0?M=.5/t:x===n&&u===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let V=w/t,z=r+V*s;m.x=-D*Math.cos(z),m.y=F,m.z=D*Math.sin(z),S.push(m.x,m.y,m.z),g.copy(m).normalize(),A.push(g.x,g.y,g.z),y.push(V+M,1-I),P.push(h++)}f.push(P)}for(let x=0;x<n;x++)for(let P=0;P<t;P++){let I=f[x][P+1],T=f[x][P],F=f[x+1][P],D=f[x+1][P+1];(x!==0||a>0)&&_.push(I,T,D),(x!==n-1||u<Math.PI)&&_.push(T,F,D)}this.setIndex(_),this.setAttribute("position",new wt(S,3)),this.setAttribute("normal",new wt(A,3)),this.setAttribute("uv",new wt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oa=class i extends Xt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let u=[],h=[],f=[],m=[],g=new W,_=new W,S=new W;for(let A=0;A<=n;A++){let y=a+A/n*l;for(let x=0;x<=r;x++){let P=x/r*s;_.x=(e+t*Math.cos(y))*Math.cos(P),_.y=(e+t*Math.cos(y))*Math.sin(P),_.z=t*Math.sin(y),h.push(_.x,_.y,_.z),g.x=e*Math.cos(P),g.y=e*Math.sin(P),S.subVectors(_,g).normalize(),f.push(S.x,S.y,S.z),m.push(x/r),m.push(A/n)}}for(let A=1;A<=n;A++)for(let y=1;y<=r;y++){let x=(r+1)*A+y-1,P=(r+1)*(A-1)+y-1,I=(r+1)*(A-1)+y,T=(r+1)*A+y;u.push(x,P,T),u.push(P,I,T)}this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Qr=class i extends Xt{constructor(e=new jo(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new W,u=new W,h=new De,f=new W,m=[],g=[],_=[],S=[];A(),this.setIndex(S),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(_,2));function A(){for(let I=0;I<t;I++)y(I);y(s===!1?t:0),P(),x()}function y(I){f=e.getPointAt(I/t,f);let T=a.normals[I],F=a.binormals[I];for(let D=0;D<=r;D++){let M=D/r*Math.PI*2,w=Math.sin(M),V=-Math.cos(M);u.x=V*T.x+w*F.x,u.y=V*T.y+w*F.y,u.z=V*T.z+w*F.z,u.normalize(),g.push(u.x,u.y,u.z),l.x=f.x+n*u.x,l.y=f.y+n*u.y,l.z=f.z+n*u.z,m.push(l.x,l.y,l.z)}}function x(){for(let I=1;I<=t;I++)for(let T=1;T<=r;T++){let F=(r+1)*(I-1)+(T-1),D=(r+1)*I+(T-1),M=(r+1)*I+T,w=(r+1)*(I-1)+T;S.push(F,D,w),S.push(D,M,w)}}function P(){for(let I=0;I<=t;I++)for(let T=0;T<=r;T++)h.x=I/t,h.y=T/r,_.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Tp(r))r.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Tp(r[0])){let s=[];for(let a=0,l=r.length;a<l;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=cs(i[t]);for(let r in n)e[r]=n[r]}return e}function Tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var wm={clone:cs,merge:Fn},Jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jx,this.fragmentShader=jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(r.value);break;case"v2":this.uniforms[n].value=new De().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new yt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qc=class extends li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends Jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var aa=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},el=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Qx(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Ep(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let l=t[s]*e;for(let u=0;u!==e;++u)r[a++]=i[l+u]}return r}function eS(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Ni=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let l=t[1];e<l&&(n=2,s=l);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Ni{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,l=r[s],u=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case uh:s=e,l=2*t-n;break;case hh:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case uh:a=e,u=2*n-t;break;case hh:a=1,u=n+r[1]-r[0];break;default:a=e-1,u=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(u-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,f=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,_=this._weightNext,S=(n-t)/(r-t),A=S*S,y=A*S,x=-g*y+2*g*A-g*S,P=(1+g)*y+(-1.5-2*g)*A+(-.5+g)*S+1,I=(-1-_)*y+(1.5+_)*A+.5*S,T=_*y-_*A;for(let F=0;F!==l;++F)s[F]=x*a[f+F]+P*a[h+F]+I*a[u+F]+T*a[m+F];return s}},il=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,f=(n-t)/(r-t),m=1-f;for(let g=0;g!==l;++g)s[g]=a[h+g]*m+a[u+g]*f;return s}},rl=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends Ni{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,f=this.inTangents,m=this.outTangents;if(!f||!m){let S=(n-t)/(r-t),A=1-S;for(let y=0;y!==l;++y)s[y]=a[h+y]*A+a[u+y]*S;return s}let g=l*2,_=e-1;for(let S=0;S!==l;++S){let A=a[h+S],y=a[u+S],x=_*g+S*2,P=m[x],I=m[x+1],T=e*g+S*2,F=f[T],D=f[T+1],M=nS(n,t,P,F,r);s[S]=Tm(M,A,I,D,y)}return s}};function Tm(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function tS(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function nS(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let l=Tm(s,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;let u=tS(s,e,t,n,r);if(Math.abs(u)<1e-10)break;s=Math.max(0,Math.min(1,s-l/u))}return s}var Wn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Lo(e.settings)&&(n.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case $r:t=this.InterpolantFactoryMethodLinear;break;case Nc:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return Nc;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Lo(this.settings)&&(Ap(this.settings.inTangents,e),Ap(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Lo(this.settings)&&(Rp(this.settings.inTangents,e),Rp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){gt("KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(a!==null&&a>u){gt("KeyframeTrack: Out of order keys.",this,l,u,a),e=!1;break}a=u}if(r!==void 0&&Gy(r))for(let l=0,u=r.length;l!==u;++l){let h=r[l];if(isNaN(h)){gt("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Nc,s=e.length-1,a=1;for(let l=1;l<s;++l){let u=!1,h=e[l],f=e[l+1];if(h!==f&&(l!==1||h!==e[0]))if(r)u=!0;else{let m=l*n,g=m-n,_=m+n;for(let S=0;S!==n;++S){let A=t[m+S];if(A!==t[g+S]||A!==t[_+S]){u=!0;break}}}if(u){if(l!==a){e[a]=e[l];let m=l*n,g=a*n;for(let _=0;_!==n;++_)t[g+_]=t[m+_]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Lo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ap(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Rp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=$r;var er=class extends Wn{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Xr;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends Wn{constructor(e,t,n,r){super(e,t,n,r)}};ca.prototype.ValueTypeName="color";var tr=class extends Wn{constructor(e,t,n,r){super(e,t,n,r)}};tr.prototype.ValueTypeName="number";var ol=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=(n-t)/(r-t),h=e*l;for(let f=h+l;h!==f;h+=4)Rn.slerpFlat(s,0,a,h-l,a,h,u);return s}},nr=class extends Wn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Wn{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Xr;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Wn{constructor(e,t,n,r){super(e,t,n,r)}};Ar.prototype.ValueTypeName="vector";var la=class{constructor(e="",t=-1,n=[],r=om){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(rS(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Wn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let l=0;l<s;l++){let u=[],h=[];u.push((l+s-1)%s,l,(l+1)%s),h.push(0,1,0);let f=Qx(u);u=Ep(u,1,f),h=Ep(h,1,f),!r&&u[0]===0&&(u.push(s),h.push(h[0])),a.push(new tr(".morphTargetInfluences["+t[l].name+"]",u,h).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,u=e.length;l<u;l++){let h=e[l],f=h.name.match(s);if(f&&f.length>1){let m=f[1],g=r[m];g||(r[m]=g=[]),g.push(h)}}let a=[];for(let l in r)a.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function iS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return tr;case"vector":case"vector2":case"vector3":case"vector4":return Ar;case"color":return ca;case"quaternion":return nr;case"bool":case"boolean":return er;case"string":return ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function rS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=iS(i.type);if(i.times===void 0){let n=[],r=[];eS(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Lo(i.settings)&&(t.settings={inTangents:yr(i.settings.inTangents,Float32Array),outTangents:yr(i.settings.outTangents,Float32Array)}),t}var Pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Cp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Cp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var al=class{constructor(e,t,n){let r=this,s=!1,a=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,l),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){let m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,g=h.length;m<g;m+=2){let _=h[m],S=h[m+1];if(_.global&&(_.lastIndex=0),_.test(f))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Em=new al,Di=class{constructor(e){this.manager=e!==void 0?e:Em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi={},gh=class extends Error{constructor(e,t){super(e),this.response=t}},qs=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Pi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Yi[e]!==void 0){Yi[e].push({onLoad:t,onProgress:n,onError:r});return}Yi[e]=[],Yi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,u=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&ut("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let f=Yi[e],m=h.body.getReader(),g=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),_=g?parseInt(g):0,S=_!==0,A=0,y=new ReadableStream({start(x){P();function P(){m.read().then(({done:I,value:T})=>{if(I)x.close();else{A+=T.byteLength;let F=new ProgressEvent("progress",{lengthComputable:S,loaded:A,total:_});for(let D=0,M=f.length;D<M;D++){let w=f[D];w.onProgress&&w.onProgress(F)}x.enqueue(T),P()}},I=>{x.error(I)})}}});return new Response(y)}else throw new gh(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(u){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(f=>new DOMParser().parseFromString(f,l));case"json":return h.json();default:if(l==="")return h.text();{let m=/charset="?([^;"\s]*)"?/i.exec(l),g=m&&m[1]?m[1].toLowerCase():void 0,_=new TextDecoder(g);return h.arrayBuffer().then(S=>_.decode(S))}}}).then(h=>{Pi.add(`file:${e}`,h);let f=Yi[e];delete Yi[e];for(let m=0,g=f.length;m<g;m++){let _=f[m];_.onLoad&&_.onLoad(h)}}).catch(h=>{let f=Yi[e];if(f===void 0)throw this.manager.itemError(e),h;delete Yi[e];for(let m=0,g=f.length;m<g;m++){let _=f[m];_.onError&&_.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rs=new WeakMap,cl=class extends Di{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let m=Rs.get(a);m===void 0&&(m=[],Rs.set(a,m)),m.push({onLoad:t,onError:r})}return a}let l=Fs("img");function u(){f(),t&&t(this);let m=Rs.get(this)||[];for(let g=0;g<m.length;g++){let _=m[g];_.onLoad&&_.onLoad(this)}Rs.delete(this),s.manager.itemEnd(e)}function h(m){f(),r&&r(m),Pi.remove(`image:${e}`);let g=Rs.get(this)||[];for(let _=0;_<g.length;_++){let S=g[_];S.onError&&S.onError(m)}Rs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){l.removeEventListener("load",u,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",u,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,l),s.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var ua=class extends Di{constructor(e){super(e)}load(e,t,n,r){let s=new gn,a=new cl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},es=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ha=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sh=new mt,Pp=new W,Ip=new W,Ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pp),Ip.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ip),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,l=r?r.w/s.y:1,u=r?r.x/s.x:0,h=r?r.y/s.y:0;e.coordinateSystem===Ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+u,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+u,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ic=new W,Lc=new Rn,Ci=new W,da=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ic,Lc,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ic,Lc,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ic,Lc,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ic,Lc,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vr=new W,Lp=new De,Np=new De,pn=class extends da{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,Lp,Np),t.subVectors(Np,Lp)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*n/h,r*=a.width/u,n*=a.height/h}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_h=class extends Ys{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fa=class extends es{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new _h}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vh=class extends Ys{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},rr=class extends es{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ts=class extends da{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,l=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,l-=f*this.view.offsetY,u=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends Ys{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var sr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var oh=new WeakMap,pa=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ut("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ut("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Pi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(h=>{oh.has(a)===!0?(r&&r(oh.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(h),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let u=fetch(e,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(h){return Pi.add(`image-bitmap:${e}`,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){r&&r(h),oh.set(u,h),Pi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,u),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cs=-90,Ps=1,Ks=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(Cs,Ps,e,t);r.layers=this.layers,this.add(r);let s=new pn(Cs,Ps,e,t);s.layers=this.layers,this.add(s);let a=new pn(Cs,Ps,e,t);a.layers=this.layers,this.add(a);let l=new pn(Cs,Ps,e,t);l.layers=this.layers,this.add(l);let u=new pn(Cs,Ps,e,t);u.layers=this.layers,this.add(u);let h=new pn(Cs,Ps,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,l,u]=t;for(let h of t)this.remove(h);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,u,h,f]=this.children,m=e.getRenderTarget(),g=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,g,_),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},ll=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ed="\\[\\]\\.:\\/",sS=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",oS="[^"+ed.replace("\\.","")+"]",aS=/((?:WC+[\/:])*)/.source.replace("WC",td),cS=/(WCOD+)?/.source.replace("WCOD",oS),lS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),uS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),hS=new RegExp("^"+aS+cS+lS+uS+"$"),dS=["material","materials","bones","map"],xh=class{constructor(e,t,n){let r=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sS,"")}static parseTrackName(e){let t=hS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);dS.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let u=n(l.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=xh;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);var Dp=new mt,ma=class{constructor(e,t,n=0,r=1/0){this.ray=new Sr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dp),this}intersectObject(e,t=!0,n=[]){return Sh(e,this,n,t),n.sort(Fp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Sh(e[r],this,n,t);return n.sort(Fp),n}};function Fp(i,e){return i.distance-e.distance}function Sh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,l=s.length;a<l;a++)Sh(s[a],e,t,!0)}}var Mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function nd(i,e,t,n){let r=fS(n);switch(t){case zh:return i*e;case _l:return i*e/r.components*r.byteLength;case vl:return i*e/r.components*r.byteLength;case Cr:return i*e*2/r.components*r.byteLength;case yl:return i*e*2/r.components*r.byteLength;case Gh:return i*e*3/r.components*r.byteLength;case hi:return i*e*4/r.components*r.byteLength;case xl:return i*e*4/r.components*r.byteLength;case _a:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ya:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case wl:return Math.max(i,16)*Math.max(e,8)/4;case Sl:case bl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case El:case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case Sa:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case $l:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fS(i){switch(i){case Xn:case Uh:return{byteLength:1,components:1};case eo:case Oh:case xi:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case yi:case pl:case ti:return{byteLength:4,components:1};case Bh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ym(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function mS(i){let e=new WeakMap;function t(l,u){let h=l.array,f=l.usage,m=h.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:m}}function n(l,u,h){let f=u.array,m=u.updateRanges;if(i.bindBuffer(h,l),m.length===0)i.bufferSubData(h,0,f);else{m.sort((_,S)=>_.start-S.start);let g=0;for(let _=1;_<m.length;_++){let S=m[g],A=m[_];A.start<=S.start+S.count+1?S.count=Math.max(S.count,A.start+A.count-S.start):(++g,m[g]=A)}m.length=g+1;for(let _=0,S=m.length;_<S;_++){let A=m[_];i.bufferSubData(h,A.start*f.BYTES_PER_ELEMENT,f,A.start,A.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function a(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,u),h.version=l.version}}return{get:r,remove:s,update:a}}var gS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_S=`#ifdef USE_ALPHAHASH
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
#endif`,vS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,SS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,MS=`#ifdef USE_AOMAP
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
#endif`,bS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wS=`#ifdef USE_BATCHING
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
#endif`,TS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ES=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,AS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,CS=`#ifdef USE_IRIDESCENCE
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
#endif`,PS=`#ifdef USE_BUMPMAP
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
#endif`,IS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,LS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,FS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,US=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,OS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kS=`#define PI 3.141592653589793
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
} // validated`,zS=`vec3 transformedNormal = objectNormal;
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
#endif`,GS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,WS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XS="gl_FragColor = linearToOutputTexel( gl_FragColor );",$S=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qS=`#ifdef USE_ENVMAP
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
#endif`,YS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,KS=`#ifdef USE_ENVMAP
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
#endif`,ZS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JS=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nM=`#ifdef USE_GRADIENTMAP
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
}`,iM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,aM=`#ifdef USE_ENVMAP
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
#endif`,cM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dM=`PhysicalMaterial material;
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
#endif`,fM=`uniform sampler2D dfgLUT;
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
}`,pM=`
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
#endif`,mM=`#if defined( RE_IndirectDiffuse )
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
#endif`,gM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_M=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TM=`#if defined( USE_POINTS_UV )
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
#endif`,EM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,AM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CM=`#if defined( USE_MORPHCOLORS )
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
#endif`,PM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IM=`#ifdef USE_MORPHTARGETS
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
#endif`,LM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,DM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BM=`#ifdef USE_NORMALMAP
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
#endif`,kM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,XM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$M=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,KM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ZM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,JM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eb=`float getShadowMask() {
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
}`,tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rb=`#ifdef USE_SKINNING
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
#endif`,sb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ob=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ab=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lb=`#ifdef USE_TRANSMISSION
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
#endif`,ub=`#ifdef USE_TRANSMISSION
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gb=`uniform sampler2D t2D;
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
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vb=`uniform float backgroundBlurriness;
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
}`,yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`#include <common>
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
}`,Mb=`#if DEPTH_PACKING == 3200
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
}`,bb=`#define DISTANCE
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
}`,wb=`#define DISTANCE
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
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`uniform float scale;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Ib=`#define LAMBERT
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
}`,Lb=`#define LAMBERT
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
}`,Nb=`#define MATCAP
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
}`,Db=`#define MATCAP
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
}`,Fb=`#define NORMAL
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
}`,Ub=`#define NORMAL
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
}`,Ob=`#define PHONG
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
}`,Bb=`#define PHONG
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
}`,kb=`#define STANDARD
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
}`,zb=`#define STANDARD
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
}`,Gb=`#define TOON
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
}`,Vb=`#define TOON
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
}`,Hb=`uniform float size;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,Xb=`#include <common>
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
}`,$b=`uniform vec3 color;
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
}`,qb=`uniform float rotation;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:gS,alphahash_pars_fragment:_S,alphamap_fragment:vS,alphamap_pars_fragment:yS,alphatest_fragment:xS,alphatest_pars_fragment:SS,aomap_fragment:MS,aomap_pars_fragment:bS,batching_pars_vertex:wS,batching_vertex:TS,begin_vertex:ES,beginnormal_vertex:AS,bsdfs:RS,iridescence_fragment:CS,bumpmap_pars_fragment:PS,clipping_planes_fragment:IS,clipping_planes_pars_fragment:LS,clipping_planes_pars_vertex:NS,clipping_planes_vertex:DS,color_fragment:FS,color_pars_fragment:US,color_pars_vertex:OS,color_vertex:BS,common:kS,defaultnormal_vertex:zS,displacementmap_pars_vertex:GS,displacementmap_vertex:VS,emissivemap_fragment:HS,emissivemap_pars_fragment:WS,colorspace_fragment:XS,colorspace_pars_fragment:$S,envmap_fragment:qS,envmap_common_pars_fragment:YS,envmap_pars_fragment:KS,envmap_pars_vertex:ZS,envmap_physical_pars_fragment:aM,envmap_vertex:JS,fog_vertex:jS,fog_pars_vertex:QS,fog_fragment:eM,fog_pars_fragment:tM,gradientmap_pars_fragment:nM,lightmap_pars_fragment:iM,lights_lambert_fragment:rM,lights_lambert_pars_fragment:sM,lights_pars_begin:oM,lights_toon_fragment:cM,lights_toon_pars_fragment:lM,lights_phong_fragment:uM,lights_phong_pars_fragment:hM,lights_physical_fragment:dM,lights_physical_pars_fragment:fM,lights_fragment_begin:pM,lights_fragment_maps:mM,lights_fragment_end:gM,lightprobes_pars_fragment:_M,logdepthbuf_fragment:vM,logdepthbuf_pars_fragment:yM,logdepthbuf_pars_vertex:xM,logdepthbuf_vertex:SM,map_fragment:MM,map_pars_fragment:bM,map_particle_fragment:wM,map_particle_pars_fragment:TM,metalnessmap_fragment:EM,metalnessmap_pars_fragment:AM,morphinstance_vertex:RM,morphcolor_vertex:CM,morphnormal_vertex:PM,morphtarget_pars_vertex:IM,morphtarget_vertex:LM,normal_fragment_begin:NM,normal_fragment_maps:DM,normal_pars_fragment:FM,normal_pars_vertex:UM,normal_vertex:OM,normalmap_pars_fragment:BM,clearcoat_normal_fragment_begin:kM,clearcoat_normal_fragment_maps:zM,clearcoat_pars_fragment:GM,iridescence_pars_fragment:VM,opaque_fragment:HM,packing:WM,premultiplied_alpha_fragment:XM,project_vertex:$M,dithering_fragment:qM,dithering_pars_fragment:YM,roughnessmap_fragment:KM,roughnessmap_pars_fragment:ZM,shadowmap_pars_fragment:JM,shadowmap_pars_vertex:jM,shadowmap_vertex:QM,shadowmask_pars_fragment:eb,skinbase_vertex:tb,skinning_pars_vertex:nb,skinning_vertex:ib,skinnormal_vertex:rb,specularmap_fragment:sb,specularmap_pars_fragment:ob,tonemapping_fragment:ab,tonemapping_pars_fragment:cb,transmission_fragment:lb,transmission_pars_fragment:ub,uv_pars_fragment:hb,uv_pars_vertex:db,uv_vertex:fb,worldpos_vertex:pb,background_vert:mb,background_frag:gb,backgroundCube_vert:_b,backgroundCube_frag:vb,cube_vert:yb,cube_frag:xb,depth_vert:Sb,depth_frag:Mb,distance_vert:bb,distance_frag:wb,equirect_vert:Tb,equirect_frag:Eb,linedashed_vert:Ab,linedashed_frag:Rb,meshbasic_vert:Cb,meshbasic_frag:Pb,meshlambert_vert:Ib,meshlambert_frag:Lb,meshmatcap_vert:Nb,meshmatcap_frag:Db,meshnormal_vert:Fb,meshnormal_frag:Ub,meshphong_vert:Ob,meshphong_frag:Bb,meshphysical_vert:kb,meshphysical_frag:zb,meshtoon_vert:Gb,meshtoon_frag:Vb,points_vert:Hb,points_frag:Wb,shadow_vert:Xb,shadow_frag:$b,sprite_vert:qb,sprite_frag:Yb},je={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Bi={basic:{uniforms:Fn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Fn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Fn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Fn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Fn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new ht(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Fn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Fn([je.points,je.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Fn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Fn([je.common,je.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Fn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Fn([je.sprite,je.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Fn([je.common,je.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Fn([je.lights,je.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Bi.physical={uniforms:Fn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Ql={r:0,b:0,g:0},Kb=new mt,Km=new yt;Km.set(-1,0,0,0,1,0,0,0,1);function Zb(i,e,t,n,r,s){let a=new ht(0),l=r===!0?0:1,u,h,f=null,m=0,g=null;function _(P){let I=P.isScene===!0?P.background:null;if(I&&I.isTexture){let T=P.backgroundBlurriness>0;I=e.get(I,T)}return I}function S(P){let I=!1,T=_(P);T===null?y(a,l):T&&T.isColor&&(y(T,1),I=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,s):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(P,I){let T=_(I);T&&T.isCubeTexture?(h===void 0&&(h=new Ft(new wn(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:cs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,D,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=T,h.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(I.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Km),h.material.toneMapped=Et.getTransfer(T.colorSpace)!==Vt,(f!==T||m!==T.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,m=T.version,g=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(u===void 0&&(u=new Ft(new Er(2,2),new li({name:"BackgroundMaterial",uniforms:cs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=T,u.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,u.material.toneMapped=Et.getTransfer(T.colorSpace)!==Vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),u.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||m!==T.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,f=T,m=T.version,g=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null))}function y(P,I){P.getRGB(Ql,Qh(i)),t.buffers.color.setClear(Ql.r,Ql.g,Ql.b,I,s)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(P,I=1){a.set(P),l=I,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,y(a,l)},render:S,addToRenderList:A,dispose:x}}function Jb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),s=r,a=!1;function l(X,B,ie,G,Q){let ne=!1,J=m(X,G,ie,B);s!==J&&(s=J,h(s.object)),ne=_(X,G,ie,Q),ne&&S(X,G,ie,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,T(X,B,ie,G),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function u(){return i.createVertexArray()}function h(X){return i.bindVertexArray(X)}function f(X){return i.deleteVertexArray(X)}function m(X,B,ie,G){let Q=G.wireframe===!0,ne=n[B.id];ne===void 0&&(ne={},n[B.id]=ne);let J=X.isInstancedMesh===!0?X.id:0,Me=ne[J];Me===void 0&&(Me={},ne[J]=Me);let oe=Me[ie.id];oe===void 0&&(oe={},Me[ie.id]=oe);let me=oe[Q];return me===void 0&&(me=g(u()),oe[Q]=me),me}function g(X){let B=[],ie=[],G=[];for(let Q=0;Q<t;Q++)B[Q]=0,ie[Q]=0,G[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:ie,attributeDivisors:G,object:X,attributes:{},index:null}}function _(X,B,ie,G){let Q=s.attributes,ne=B.attributes,J=0,Me=ie.getAttributes();for(let oe in Me)if(Me[oe].location>=0){let ye=Q[oe],Ze=ne[oe];if(Ze===void 0&&(oe==="instanceMatrix"&&X.instanceMatrix&&(Ze=X.instanceMatrix),oe==="instanceColor"&&X.instanceColor&&(Ze=X.instanceColor)),ye===void 0||ye.attribute!==Ze||Ze&&ye.data!==Ze.data)return!0;J++}return s.attributesNum!==J||s.index!==G}function S(X,B,ie,G){let Q={},ne=B.attributes,J=0,Me=ie.getAttributes();for(let oe in Me)if(Me[oe].location>=0){let ye=ne[oe];ye===void 0&&(oe==="instanceMatrix"&&X.instanceMatrix&&(ye=X.instanceMatrix),oe==="instanceColor"&&X.instanceColor&&(ye=X.instanceColor));let Ze={};Ze.attribute=ye,ye&&ye.data&&(Ze.data=ye.data),Q[oe]=Ze,J++}s.attributes=Q,s.attributesNum=J,s.index=G}function A(){let X=s.newAttributes;for(let B=0,ie=X.length;B<ie;B++)X[B]=0}function y(X){x(X,0)}function x(X,B){let ie=s.newAttributes,G=s.enabledAttributes,Q=s.attributeDivisors;ie[X]=1,G[X]===0&&(i.enableVertexAttribArray(X),G[X]=1),Q[X]!==B&&(i.vertexAttribDivisor(X,B),Q[X]=B)}function P(){let X=s.newAttributes,B=s.enabledAttributes;for(let ie=0,G=B.length;ie<G;ie++)B[ie]!==X[ie]&&(i.disableVertexAttribArray(ie),B[ie]=0)}function I(X,B,ie,G,Q,ne,J){J===!0?i.vertexAttribIPointer(X,B,ie,Q,ne):i.vertexAttribPointer(X,B,ie,G,Q,ne)}function T(X,B,ie,G){A();let Q=G.attributes,ne=ie.getAttributes(),J=B.defaultAttributeValues;for(let Me in ne){let oe=ne[Me];if(oe.location>=0){let me=Q[Me];if(me===void 0&&(Me==="instanceMatrix"&&X.instanceMatrix&&(me=X.instanceMatrix),Me==="instanceColor"&&X.instanceColor&&(me=X.instanceColor)),me!==void 0){let ye=me.normalized,Ze=me.itemSize,ct=e.get(me);if(ct===void 0)continue;let ce=ct.buffer,Le=ct.type,$e=ct.bytesPerElement,qe=Le===i.INT||Le===i.UNSIGNED_INT||me.gpuType===pl;if(me.isInterleavedBufferAttribute){let Re=me.data,rt=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Rt=me.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Se=0;Se<oe.locationSize;Se++)x(oe.location+Se,Re.meshPerAttribute);X.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Se=0;Se<oe.locationSize;Se++)y(oe.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Se=0;Se<oe.locationSize;Se++)I(oe.location+Se,Ze/oe.locationSize,Le,ye,rt*$e,(Rt+Ze/oe.locationSize*Se)*$e,qe)}else{if(me.isInstancedBufferAttribute){for(let Re=0;Re<oe.locationSize;Re++)x(oe.location+Re,me.meshPerAttribute);X.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Re=0;Re<oe.locationSize;Re++)y(oe.location+Re);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Re=0;Re<oe.locationSize;Re++)I(oe.location+Re,Ze/oe.locationSize,Le,ye,Ze*$e,Ze/oe.locationSize*Re*$e,qe)}}else if(J!==void 0){let ye=J[Me];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(oe.location,ye);break;case 3:i.vertexAttrib3fv(oe.location,ye);break;case 4:i.vertexAttrib4fv(oe.location,ye);break;default:i.vertexAttrib1fv(oe.location,ye)}}}}P()}function F(){V();for(let X in n){let B=n[X];for(let ie in B){let G=B[ie];for(let Q in G){let ne=G[Q];for(let J in ne)f(ne[J].object),delete ne[J];delete G[Q]}}delete n[X]}}function D(X){if(n[X.id]===void 0)return;let B=n[X.id];for(let ie in B){let G=B[ie];for(let Q in G){let ne=G[Q];for(let J in ne)f(ne[J].object),delete ne[J];delete G[Q]}}delete n[X.id]}function M(X){for(let B in n){let ie=n[B];for(let G in ie){let Q=ie[G];if(Q[X.id]===void 0)continue;let ne=Q[X.id];for(let J in ne)f(ne[J].object),delete ne[J];delete Q[X.id]}}}function w(X){for(let B in n){let ie=n[B],G=X.isInstancedMesh===!0?X.id:0,Q=ie[G];if(Q!==void 0){for(let ne in Q){let J=Q[ne];for(let Me in J)f(J[Me].object),delete J[Me];delete Q[ne]}delete ie[G],Object.keys(ie).length===0&&delete n[B]}}}function V(){z(),a=!0,s!==r&&(s=r,h(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:V,resetDefaultState:z,dispose:F,releaseStatesOfGeometry:D,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:A,enableAttribute:y,disableUnusedAttributes:P}}function jb(i,e,t){let n;function r(u){n=u}function s(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,f){f!==0&&(i.drawArraysInstanced(n,u,h,f),t.update(h,n,f))}function l(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_];t.update(g,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function Qb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(M){return!(M!==hi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){let w=M===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Xn&&M!==ti&&!w&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=u(h);f!==h&&(ut("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:m,maxTextures:_,maxVertexTextures:S,maxTextureSize:A,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:P,maxVaryings:I,maxFragmentUniforms:T,maxSamples:F,samples:D}}function ew(i){let e=this,t=null,n=0,r=!1,s=!1,a=new vi,l=new yt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let _=m.length!==0||g||n!==0||r;return r=g,n=m.length,_},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,g){t=f(m,g,0)},this.setState=function(m,g,_){let S=m.clippingPlanes,A=m.clipIntersection,y=m.clipShadows,x=i.get(m);if(!r||S===null||S.length===0||s&&!y)s?f(null):h();else{let P=s?0:n,I=P*4,T=x.clippingState||null;u.value=T,T=f(S,g,I,_);for(let F=0;F!==I;++F)T[F]=t[F];x.clippingState=T,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,g,_,S){let A=m!==null?m.length:0,y=null;if(A!==0){if(y=u.value,S!==!0||y===null){let x=_+A*4,P=g.matrixWorldInverse;l.getNormalMatrix(P),(y===null||y.length<x)&&(y=new Float32Array(x));for(let I=0,T=_;I!==A;++I,T+=4)a.copy(m[I]).applyMatrix4(P,l),a.normal.toArray(y,T),y[T+3]=a.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}var Aa=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $o(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wn(5,5,5),s=new li({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:is});s.uniforms.tEquirect.value=t;let a=new Ft(r,s),l=t.minFilter;return t.minFilter===ui&&(t.minFilter=mn),new Ks(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Am=256,tw=3,nw=20,Zm=256,Jm=16,iw=3,rw=new W,sw=new ht,io=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Ft(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:l=rw}=s,u=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let m=u.autoClear,g=u.autoClearColor,_=u.autoClearDepth,S=u.autoClearStencil,A=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,A===null&&(e.background=u.getClearColor(sw));let y=new Ks(n,r,f);return y.position.copy(l),y.update(u,e),u.autoClear=m,u.autoClearColor=g,u.autoClearDepth=_,u.autoClearStencil=S,e.background=A,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Am,Kh(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===js?this._setSize(e.image.length===0?Am:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rm(e,!1,!1),n=Math.log2(e)-tw;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ss||e.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ow(),this._integrationMaterial=aw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Jm);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-iw)s.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{let u=l>0?Math.log2(t)+.5*Math.log2(6/(Zm*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=u,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cw());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Rm(i,e,t){return new Aa(i,{minFilter:ui,generateMipmaps:e,type:xi,colorSpace:On,depthBuffer:t})}function Ra(i,e,t){return new li({name:i,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:vn,blending:is,depthTest:!1,depthWrite:!1})}function ow(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zm}u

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
	`)}function aw(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jm}},`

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
	`)}function cw(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nw}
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
	`)}function Cm(){return Ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pm(){return Ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lw(i){let e=new WeakMap,t=new WeakMap,n=null;function r(g,_=!1){return g==null?null:_?a(g):s(g)}function s(g){if(g&&g.isTexture){let _=g.mapping;if(_===hl||_===dl)if(e.has(g)){let S=e.get(g).texture;return l(S,g.mapping)}else{let S=g.image;if(S&&S.height>0){let A=new Aa(S.height);return A.fromEquirectangularTexture(i,g),e.set(g,A),g.addEventListener("dispose",h),l(A.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let _=g.mapping,S=_===hl||_===dl,A=_===ss||_===js;if(S||A){let y=t.get(g),x=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==x)return n===null&&(n=new io(i)),y=S?n.fromEquirectangular(g,y):n.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),y.texture;if(y!==void 0)return y.texture;{let P=g.image;return S&&P&&P.height>0||A&&P&&u(P)?(n===null&&(n=new io(i)),y=S?n.fromEquirectangular(g):n.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),g.addEventListener("dispose",f),y.texture):null}}}return g}function l(g,_){return _===hl?g.mapping=ss:_===dl&&(g.mapping=js),g}function u(g){let _=0,S=6;for(let A=0;A<S;A++)g[A]!==void 0&&_++;return _===S}function h(g){let _=g.target;_.removeEventListener("dispose",h);let S=e.get(_);S!==void 0&&(e.delete(_),S.dispose())}function f(g){let _=g.target;_.removeEventListener("dispose",f);let S=t.get(_);S!==void 0&&(t.delete(_),S.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function uw(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Wr("WebGLRenderer: "+n+" extension not supported."),r}}}function hw(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(S=>delete r[S]);function l(S){u(S.target)}function u(S){S.index!==null&&e.remove(S.index);for(let y in S.attributes)e.remove(S.attributes[y]);S.removeEventListener("dispose",l),delete r[S.id],a.unregister(S);let A=s.get(S);A&&(e.remove(A),s.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function h(S,A){return r[A.id]!==void 0||(A.addEventListener("dispose",l),r[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function f(S){let A=S.attributes;for(let y in A)e.update(A[y],i.ARRAY_BUFFER)}function m(S){let A=S.index,y=S.attributes.position,x=0;if(y===void 0)return;let P=A!==null?A.array.length:y.array.length/3-1,I=y.count>=65535?Vo:Go,T=new I(Math.ceil(P/3)*6,1),F=T.array;if(A!==null){let M=A.array;x=A.version;for(let w=0,V=0;w<P;w+=3){let z=M[w+0],X=M[w+1],B=M[w+2];F[V++]=z,F[V++]=X,F[V++]=X,F[V++]=B,F[V++]=B,F[V++]=z}}else{x=y.version;for(let M=0,w=0;M<P;M+=3){let V=M+0,z=M+1,X=M+2;F[w++]=V,F[w++]=z,F[w++]=z,F[w++]=X,F[w++]=X,F[w++]=V}}T.version=x;let D=s.get(S);D&&e.remove(D),s.set(S,T)}function g(S){let A=s.get(S);if(A){let y=S.index;y!==null&&A.version<y.version&&m(S)}else m(S);return s.get(S)}function _(){for(let S in r){let A=r[S].deref();A!==void 0&&u(A)}}return{get:h,update:f,getWireframeAttribute:g,dispose:_}}function dw(i,e,t){let n;function r(m){n=m}let s,a;function l(m){s=m.type,a=m.bytesPerElement}function u(m,g){i.drawElements(n,g,s,m*a),t.update(g,n,1)}function h(m,g,_){_!==0&&(i.drawElementsInstanced(n,g,s,m*a,_),t.update(g,n,_))}function f(m,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,m,0,_);let A=0;for(let y=0;y<_;y++)A+=g[y];t.update(A,n,1)}this.setMode=r,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function fw(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function pw(i,e,t){let n=new WeakMap,r=new Wt;function s(a,l,u){let h=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=f!==void 0?f.length:0,g=n.get(l);if(g===void 0||g.count!==m){let V=function(){M.dispose(),n.delete(l),l.removeEventListener("dispose",V)};g!==void 0&&g.texture.dispose();let _=l.morphAttributes.position!==void 0,S=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,y=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],P=l.morphAttributes.color||[],I=0;_===!0&&(I=1),S===!0&&(I=2),A===!0&&(I=3);let T=l.attributes.position.count*I,F=1;T>e.maxTextureSize&&(F=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let D=new Float32Array(T*F*4*m),M=new ko(D,T,F,m);M.type=ti,M.needsUpdate=!0;let w=I*4;for(let z=0;z<m;z++){let X=y[z],B=x[z],ie=P[z],G=T*F*4*z;for(let Q=0;Q<X.count;Q++){let ne=Q*w;_===!0&&(r.fromBufferAttribute(X,Q),D[G+ne+0]=r.x,D[G+ne+1]=r.y,D[G+ne+2]=r.z,D[G+ne+3]=0),S===!0&&(r.fromBufferAttribute(B,Q),D[G+ne+4]=r.x,D[G+ne+5]=r.y,D[G+ne+6]=r.z,D[G+ne+7]=0),A===!0&&(r.fromBufferAttribute(ie,Q),D[G+ne+8]=r.x,D[G+ne+9]=r.y,D[G+ne+10]=r.z,D[G+ne+11]=ie.itemSize===4?r.w:1)}}g={count:m,texture:M,size:new De(T,F)},n.set(l,g),l.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let A=0;A<h.length;A++)_+=h[A];let S=l.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:s}}function mw(i,e,t,n,r){let s=new WeakMap;function a(h){let f=r.render.frame,m=h.geometry,g=e.get(h,m);if(s.get(g)!==f&&(e.update(g),s.set(g,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),s.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,f))),h.isSkinnedMesh){let _=h.skeleton;s.get(_)!==f&&(_.update(),s.set(_,f))}return g}function l(){s=new WeakMap}function u(h){let f=h.target;f.removeEventListener("dispose",u),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:l}}var gw={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Dh]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};function _w(i,e,t,n,r,s){let a=new Kn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,f=new Xt;f.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new wt([0,2,0,0,2,0],2));let m=new Qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ft(f,m),_=new ts(-1,1,1,-1,0,1),S=null,A=null,y=!1,x,P=null,I=[],T=!1;this.setSize=function(F,D){a.setSize(F,D),l!==null&&l.setSize(F,D),u!==null&&u.setSize(F,D);for(let M=0;M<I.length;M++){let w=I[M];w.setSize&&w.setSize(F,D)}},this.setEffects=function(F){I=F,T=I.length>0&&I[0].isRenderPass===!0;let D=a.width,M=a.height;I.length>0&&l===null&&(l=new Kn(D,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}),u=new Kn(D,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let w=r===!0&&I.some(V=>V.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&h===null&&(h=new Qi(D,M),s===!0&&(h.format=or,h.type=as)),a.dispose(),a.depthTexture=w?h:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let V=0;V<I.length;V++){let z=I[V];z.setSize&&z.setSize(D,M),w&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(h)}},this.begin=function(F,D){if(y||F.toneMapping===Ui&&I.length===0)return!1;if(P=D,D!==null){let M=D.width,w=D.height;(a.width!==M||a.height!==w)&&this.setSize(M,w)}return T===!1&&F.setRenderTarget(a),x=F.toneMapping,F.toneMapping=Ui,!0},this.hasRenderPass=function(){return T},this.end=function(F,D){F.toneMapping=x,y=!0;let M=a,w=l;for(let V=0;V<I.length;V++){let z=I[V];z.enabled!==!1&&(z.render(F,w,M,D),z.needsSwap!==!1&&(M=w,w=w===l?u:l))}if(S!==F.outputColorSpace||A!==F.toneMapping){S=F.outputColorSpace,A=F.toneMapping,m.defines={},Et.getTransfer(S)===Vt&&(m.defines.SRGB_TRANSFER="");let V=gw[A];V&&(m.defines[V]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=M.texture,F.setRenderTarget(P),F.render(g,_),P=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),f.dispose(),m.dispose()}}var jm=new gn,Qm=new Qi(1,1),eg=new qo(1),tg=new ko,ng=new Wc,ig=new $o,Im=[],Lm=[],Nm=new Float32Array(16),Dm=new Float32Array(9),Fm=new Float32Array(4);function ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Im[r];if(s===void 0&&(s=new Float32Array(r),Im[r]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(s,l)}return s}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nu(i,e){let t=Lm[e];t===void 0&&(t=new Int32Array(e),Lm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function xw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Sw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function Mw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(yn(t,n))return;Fm.set(n),i.uniformMatrix2fv(this.addr,!1,Fm),xn(t,n)}}function bw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(yn(t,n))return;Dm.set(n),i.uniformMatrix3fv(this.addr,!1,Dm),xn(t,n)}}function ww(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(yn(t,n))return;Nm.set(n),i.uniformMatrix4fv(this.addr,!1,Nm),xn(t,n)}}function Tw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ew(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Aw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Rw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Cw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function Iw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function Lw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function iu(i){return i.version===0&&(i.compareFunction=Xh,i.needsUpdate=!0),i}function Nw(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=iu(Qm):s=jm,t.setTexture2D(e||s,r)}function Dw(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ng,r)}function Fw(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=iu(eg):s=ig,t.setTextureCube(e||s,r)}function Uw(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||tg,r)}function Ow(i){switch(i){case 5126:return vw;case 35664:return yw;case 35665:return xw;case 35666:return Sw;case 35674:return Mw;case 35675:return bw;case 35676:return ww;case 5124:case 35670:return Tw;case 35667:case 35671:return Ew;case 35668:case 35672:return Aw;case 35669:case 35673:return Rw;case 5125:return Cw;case 36294:return Pw;case 36295:return Iw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Nw;case 35679:case 36299:case 36307:return Dw;case 35680:case 36300:case 36308:case 36293:return Fw;case 36289:case 36303:case 36311:case 36292:return Uw}}function Bw(i,e){i.uniform1fv(this.addr,e)}function kw(i,e){let t=ro(e,this.size,2);i.uniform2fv(this.addr,t)}function zw(i,e){let t=ro(e,this.size,3);i.uniform3fv(this.addr,t)}function Gw(i,e){let t=ro(e,this.size,4);i.uniform4fv(this.addr,t)}function Vw(i,e){let t=ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hw(i,e){let t=ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ww(i,e){let t=ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xw(i,e){i.uniform1iv(this.addr,e)}function $w(i,e){i.uniform2iv(this.addr,e)}function qw(i,e){i.uniform3iv(this.addr,e)}function Yw(i,e){i.uniform4iv(this.addr,e)}function Kw(i,e){i.uniform1uiv(this.addr,e)}function Zw(i,e){i.uniform2uiv(this.addr,e)}function Jw(i,e){i.uniform3uiv(this.addr,e)}function jw(i,e){i.uniform4uiv(this.addr,e)}function Qw(i,e,t){let n=this.cache,r=e.length,s=nu(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=iu(Qm):a=jm;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||a,s[l])}function eT(i,e,t){let n=this.cache,r=e.length,s=nu(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ng,s[a])}function tT(i,e,t){let n=this.cache,r=e.length,s=nu(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=iu(eg):a=ig;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||a,s[l])}function nT(i,e,t){let n=this.cache,r=e.length,s=nu(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||tg,s[a])}function iT(i){switch(i){case 5126:return Bw;case 35664:return kw;case 35665:return zw;case 35666:return Gw;case 35674:return Vw;case 35675:return Hw;case 35676:return Ww;case 5124:case 35670:return Xw;case 35667:case 35671:return $w;case 35668:case 35672:return qw;case 35669:case 35673:return Yw;case 5125:return Kw;case 36294:return Zw;case 36295:return Jw;case 36296:return jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Qw;case 35679:case 36299:case 36307:return eT;case 35680:case 36300:case 36308:case 36293:return tT;case 36289:case 36303:case 36311:case 36292:return nT}}var sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ow(t.type)}},od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iT(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let l=r[s];l.setValue(e,t[l.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function Um(i,e){i.seq.push(e),i.map[e.id]=e}function rT(i,e,t){let n=i.name,r=n.length;for(id.lastIndex=0;;){let s=id.exec(n),a=id.lastIndex,l=s[1],u=s[2]==="]",h=s[3];if(u&&(l=l|0),h===void 0||h==="["&&a+2===r){Um(t,h===void 0?new sd(l,i,e):new od(l,i,e));break}else{let m=t.map[l];m===void 0&&(m=new ad(l),Um(t,m)),t=m}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);rT(l,u,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let l=t[s],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Om(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sT=37297,oT=0;function aT(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Bm=new yt;function cT(i){Et._getMatrix(Bm,Et.workingColorSpace,i);let e=`mat3( ${Bm.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Oo:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function km(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+aT(i.getShaderSource(e),l)}else return s}function lT(i,e){let t=cT(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uT={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[ga]:"ACESFilmic",[Nh]:"AgX",[Dh]:"Neutral",[Lh]:"Custom"};function hT(i,e){let t=uT[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eu=new W;function dT(){Et.getLuminanceCoefficients(eu);let i=eu.x.toFixed(4),e=eu.y.toFixed(4),t=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function pT(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mT(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Ea(i){return i!==""}function zm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gT=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(gT,_T)}function _T(i,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}var vT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(i){return i.replace(vT,yT)}function yT(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var xT={[ns]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function ST(i){return xT[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MT={[js]:"ENVMAP_MODE_REFRACTION"};function bT(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":MT[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wT={[ul]:"ENVMAP_BLENDING_MULTIPLY",[im]:"ENVMAP_BLENDING_MIX",[rm]:"ENVMAP_BLENDING_ADD"};function TT(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wT[i.combine]||"ENVMAP_BLENDING_NONE"}function ET(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,u=ST(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=bT(t),m=TT(t),g=fT(t),_=pT(s),S=r.createProgram(),A,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ea).join(`
`),A.length>0&&(A+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ea).join(`
`),y.length>0&&(y+=`
`)):(A=[Hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),y=[Hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?hT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,lT("linearToOutputTexel",t.outputColorSpace),dT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=cd(a),a=zm(a,t),a=Gm(a,t),l=cd(l),l=zm(l,t),l=Gm(l,t),a=Vm(a),l=Vm(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,A=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,y=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let P=x+A+a,I=x+y+l,T=Om(r,r.VERTEX_SHADER,P),F=Om(r,r.FRAGMENT_SHADER,I);r.attachShader(S,T),r.attachShader(S,F),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function D(z){if(i.debug.checkShaderErrors){let X=r.getProgramInfoLog(S)||"",B=r.getShaderInfoLog(T)||"",ie=r.getShaderInfoLog(F)||"",G=X.trim(),Q=B.trim(),ne=ie.trim(),J=!0,Me=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,T,F);else{let oe=km(r,T,"vertex"),me=km(r,F,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+oe+`
`+me)}else G!==""?ut("WebGLProgram: Program Info Log:",G):(Q===""||ne==="")&&(Me=!1);Me&&(z.diagnostics={runnable:J,programLog:G,vertexShader:{log:Q,prefix:A},fragmentShader:{log:ne,prefix:y}})}r.deleteShader(T),r.deleteShader(F),M=new no(r,S),w=mT(r,S)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let w;this.getAttributes=function(){return w===void 0&&D(this),w};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=r.getProgramParameter(S,sT)),V},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oT++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=T,this.fragmentShader=F,this}var AT=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ud(e),t.set(e,n)),n}},ud=class{constructor(e){this.id=AT++,this.code=e,this.usedTimes=0}};function RT(i){return i===Cr||i===Sa||i===Ma}function CT(i,e,t,n,r,s){let a=new Bs,l=new ld,u=new Set,h=[],f=new Map,m=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return u.add(M),M===0?"uv":`uv${M}`}function S(M,w,V,z,X,B){let ie=z.fog,G=X.geometry,Q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,J=e.get(M.envMap||Q,ne),Me=g[M.type],oe=n.precision;M.precision!==null&&(oe=n.getMaxPrecision(M.precision),oe!==M.precision&&ut("WebGLProgram.getParameters:",M.precision,"not supported, using",oe,"instead."));let me=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=me!==void 0?me.length:0,Ze=0;G.morphAttributes.position!==void 0&&(Ze=1),G.morphAttributes.normal!==void 0&&(Ze=2),G.morphAttributes.color!==void 0&&(Ze=3);let ct,ce,Le,$e;if(Me){let Ve=Bi[Me];ct=Ve.vertexShader,ce=Ve.fragmentShader}else{ct=M.vertexShader,ce=M.fragmentShader;let Ve=l.getVertexShaderStage(M),Ut=l.getFragmentShaderStage(M);l.update(M,Ve,Ut),Le=Ve.id,$e=Ut.id}let qe=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),rt=X.isInstancedMesh===!0,Rt=X.isBatchedMesh===!0,Se=!!M.map,ke=!!M.matcap,pt=!!J,xe=pt&&J.isPMREMTexture===!0,Ce=!!M.aoMap,Ue=!!M.lightMap,Ye=!!M.bumpMap&&M.wireframe===!1,ze=!!M.normalMap,_t=!!M.displacementMap,ot=!!M.emissiveMap,xt=!!M.metalnessMap,re=!!M.roughnessMap,ae=M.anisotropy>0,U=M.clearcoat>0,Oe=M.diffuseRoughness>0,be=M.dispersion>0,Ke=M.retroreflectivity>0,le=M.iridescence>0,et=M.sheen>0,He=M.transmission>0,tt=ae&&!!M.anisotropyMap,O=U&&!!M.clearcoatMap,C=U&&!!M.clearcoatNormalMap,j=U&&!!M.clearcoatRoughnessMap,Te=Oe&&!!M.diffuseRoughnessMap,pe=le&&!!M.iridescenceMap,Ie=le&&!!M.iridescenceThicknessMap,Fe=et&&!!M.sheenColorMap,ue=et&&!!M.sheenRoughnessMap,he=!!M.specularMap,Ne=!!M.specularColorMap,H=!!M.specularIntensityMap,ge=He&&!!M.transmissionMap,de=He&&!!M.thicknessMap,Be=!!M.gradientMap,K=!!M.alphaMap,Z=M.alphaTest>0,st=!!M.alphaHash,St=!!M.extensions,Ee=Ui;M.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let at=xe?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Mt={shaderID:Me,shaderType:M.type,shaderName:M.name,vertexShader:ct,fragmentShader:ce,defines:M.defines,customVertexShaderID:Le,customFragmentShaderID:$e,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:oe,batching:Rt,batchingColor:Rt&&X._colorsTexture!==null,instancing:rt,instancingColor:rt&&X.instanceColor!==null,instancingMorph:rt&&X.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Se,matcap:ke,envMap:pt,envMapMode:pt&&J.mapping,envMapPMREM:xe,envMapMaxLod:xe?at.length-1:null,envMapSize:xe?at[0].width:null,aoMap:Ce,lightMap:Ue,bumpMap:Ye,normalMap:ze,displacementMap:_t,emissiveMap:ot,normalMapObjectSpace:ze&&M.normalMapType===cm,normalMapTangentSpace:ze&&M.normalMapType===wa,packedNormalMap:ze&&M.normalMapType===wa&&RT(M.normalMap.format),metalnessMap:xt,roughnessMap:re,anisotropy:ae,anisotropyMap:tt,clearcoat:U,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:Oe,diffuseRoughnessMap:Te,dispersion:be,retroreflection:Ke,iridescence:le,iridescenceMap:pe,iridescenceThicknessMap:Ie,sheen:et,sheenColorMap:Fe,sheenRoughnessMap:ue,specularMap:he,specularColorMap:Ne,specularIntensityMap:H,transmission:He,transmissionMap:ge,thicknessMap:de,gradientMap:Be,opaque:M.transparent===!1&&M.blending===Js&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:Z,alphaHash:st,combine:M.combine,mapUv:Se&&_(M.map.channel),aoMapUv:Ce&&_(M.aoMap.channel),lightMapUv:Ue&&_(M.lightMap.channel),bumpMapUv:Ye&&_(M.bumpMap.channel),normalMapUv:ze&&_(M.normalMap.channel),displacementMapUv:_t&&_(M.displacementMap.channel),emissiveMapUv:ot&&_(M.emissiveMap.channel),metalnessMapUv:xt&&_(M.metalnessMap.channel),roughnessMapUv:re&&_(M.roughnessMap.channel),anisotropyMapUv:tt&&_(M.anisotropyMap.channel),clearcoatMapUv:O&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:C&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&_(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&_(M.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ue&&_(M.sheenRoughnessMap.channel),specularMapUv:he&&_(M.specularMap.channel),specularColorMapUv:Ne&&_(M.specularColorMap.channel),specularIntensityMapUv:H&&_(M.specularIntensityMap.channel),transmissionMapUv:ge&&_(M.transmissionMap.channel),thicknessMapUv:de&&_(M.thicknessMap.channel),alphaMapUv:K&&_(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ze||ae),vertexNormals:!!G.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!G.attributes.uv&&(Se||K),fog:!!ie,useFog:M.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||G.attributes.normal===void 0&&ze===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Re,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ze,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&Et.getTransfer(M.map.colorSpace)===Vt,decodeVideoTextureEmissive:ot&&M.emissiveMap.isVideoTexture===!0&&Et.getTransfer(M.emissiveMap.colorSpace)===Vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===kn,flipSided:M.side===vn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:St&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&M.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Mt.vertexUv1s=u.has(1),Mt.vertexUv2s=u.has(2),Mt.vertexUv3s=u.has(3),u.clear(),Mt}function A(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let V in M.defines)w.push(V),w.push(M.defines[V]);return M.isRawShaderMaterial===!1&&(y(w,M),x(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function P(M){let w=g[M.type],V;if(w){let z=Bi[w];V=wm.clone(z.uniforms)}else V=M.uniforms;return V}function I(M,w){let V=f.get(w);return V!==void 0?++V.usedTimes:(V=new ET(i,w,M,r),h.push(V),f.set(w,V)),V}function T(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),f.delete(M.cacheKey),M.destroy()}}function F(M){l.remove(M)}function D(){l.dispose()}return{getParameters:S,getProgramCacheKey:A,getUniforms:P,acquireProgram:I,releaseProgram:T,releaseShaderCache:F,programs:h,dispose:D}}function PT(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,u){i.get(a)[l]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function IT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xm(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(g){let _=0;return g.isInstancedMesh&&(_+=2),g.isSkinnedMesh&&(_+=1),_}function l(g,_,S,A,y,x){let P=i[e];return P===void 0?(P={id:g.id,object:g,geometry:_,material:S,materialVariant:a(g),groupOrder:A,renderOrder:g.renderOrder,z:y,group:x},i[e]=P):(P.id=g.id,P.object=g,P.geometry=_,P.material=S,P.materialVariant=a(g),P.groupOrder=A,P.renderOrder=g.renderOrder,P.z=y,P.group=x),e++,P}function u(g,_,S,A,y,x,P){P.reversedDepth===!0&&(y=-y);let I=l(g,_,S,A,y,x);S.transmission>0?n.push(I):S.transparent===!0?r.push(I):t.push(I)}function h(g,_,S,A,y,x){let P=l(g,_,S,A,y,x);S.transmission>0?n.unshift(P):S.transparent===!0?r.unshift(P):t.unshift(P)}function f(g,_){t.length>1&&t.sort(g||IT),n.length>1&&n.sort(_||Wm),r.length>1&&r.sort(_||Wm)}function m(){for(let g=e,_=i.length;g<_;g++){let S=i[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:u,unshift:h,finish:m,sort:f}}function LT(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Xm,i.set(n,[a])):r>=s.length?(a=new Xm,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function NT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new ht};break;case"SpotLight":t={position:new W,direction:new W,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function DT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var FT=0;function UT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function OT(i){let e=new NT,t=DT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new W);let r=new W,s=new mt,a=new mt;function l(h){let f=0,m=0,g=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let _=0,S=0,A=0,y=0,x=0,P=0,I=0,T=0,F=0,D=0,M=0,w=0,V=0,z=0;h.sort(UT);for(let B=0,ie=h.length;B<ie;B++){let G=h[B],Q=G.color,ne=G.intensity,J=G.distance,Me=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Cr?Me=G.shadow.map.texture:Me=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)f+=Q.r*ne,m+=Q.g*ne,g+=Q.b*ne;else if(G.isLightProbe){for(let oe=0;oe<9;oe++)n.probe[oe].addScaledVector(G.sh.coefficients[oe],ne);z++}else if(G.isSunLight){let oe=e.get(G);if(oe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let me=G.shadow,ye=t.get(G);ye.shadowIntensity=me.intensity,ye.shadowBias=me.bias,ye.shadowNormalBias=me.normalBias,ye.shadowRadius=me.radius,ye.shadowMapSize.copy(me.mapSize).multiply(me.getFrameExtents()),n.sunShadow[S]=ye,n.sunShadowMap[S]=Me;let Ze=me.getViewportCount();for(let ct=0;ct<Ze;ct++)n.sunShadowMatrix[A+ct]=me.getMatrix(ct),n.sunShadowCascade[A+ct]=me._cascadeData[ct];A+=Ze,S++}n.sun[_]=oe,_++}else if(G.isDirectionalLight){let oe=e.get(G);if(oe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let me=G.shadow,ye=t.get(G);ye.shadowIntensity=me.intensity,ye.shadowBias=me.bias,ye.shadowNormalBias=me.normalBias,ye.shadowRadius=me.radius,ye.shadowMapSize=me.mapSize,n.directionalShadow[y]=ye,n.directionalShadowMap[y]=Me,n.directionalShadowMatrix[y]=G.shadow.matrix,F++}n.directional[y]=oe,y++}else if(G.isSpotLight){let oe=e.get(G);oe.position.setFromMatrixPosition(G.matrixWorld),oe.color.copy(Q).multiplyScalar(ne),oe.distance=J,oe.coneCos=Math.cos(G.angle),oe.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),oe.decay=G.decay,n.spot[P]=oe;let me=G.shadow;if(G.map&&(n.spotLightMap[w]=G.map,w++,me.updateMatrices(G),G.castShadow&&V++),n.spotLightMatrix[P]=me.matrix,G.castShadow){let ye=t.get(G);ye.shadowIntensity=me.intensity,ye.shadowBias=me.bias,ye.shadowNormalBias=me.normalBias,ye.shadowRadius=me.radius,ye.shadowMapSize=me.mapSize,n.spotShadow[P]=ye,n.spotShadowMap[P]=Me,M++}P++}else if(G.isRectAreaLight){let oe=e.get(G);oe.color.copy(Q).multiplyScalar(ne),oe.halfWidth.set(G.width*.5,0,0),oe.halfHeight.set(0,G.height*.5,0),n.rectArea[I]=oe,I++}else if(G.isPointLight){let oe=e.get(G);if(oe.color.copy(G.color).multiplyScalar(G.intensity),oe.distance=G.distance,oe.decay=G.decay,G.castShadow){let me=G.shadow,ye=t.get(G);ye.shadowIntensity=me.intensity,ye.shadowBias=me.bias,ye.shadowNormalBias=me.normalBias,ye.shadowRadius=me.radius,ye.shadowMapSize=me.mapSize,ye.shadowCameraNear=me.camera.near,ye.shadowCameraFar=me.camera.far,n.pointShadow[x]=ye,n.pointShadowMap[x]=Me,n.pointShadowMatrix[x]=G.shadow.matrix,D++}n.point[x]=oe,x++}else if(G.isHemisphereLight){let oe=e.get(G);oe.skyColor.copy(G.color).multiplyScalar(ne),oe.groundColor.copy(G.groundColor).multiplyScalar(ne),n.hemi[T]=oe,T++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=g;let X=n.hash;(X.sunLength!==_||X.directionalLength!==y||X.pointLength!==x||X.spotLength!==P||X.rectAreaLength!==I||X.hemiLength!==T||X.numSunShadows!==S||X.numDirectionalShadows!==F||X.numPointShadows!==D||X.numSpotShadows!==M||X.numSpotMaps!==w||X.numLightProbes!==z)&&(n.sun.length=_,n.directional.length=y,n.spot.length=P,n.rectArea.length=I,n.point.length=x,n.hemi.length=T,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-V,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=z,X.sunLength=_,X.directionalLength=y,X.pointLength=x,X.spotLength=P,X.rectAreaLength=I,X.hemiLength=T,X.numSunShadows=S,X.numDirectionalShadows=F,X.numPointShadows=D,X.numSpotShadows=M,X.numSpotMaps=w,X.numLightProbes=z,n.version=FT++)}function u(h,f){let m=0,g=0,_=0,S=0,A=0,y=0,x=f.matrixWorldInverse;for(let P=0,I=h.length;P<I;P++){let T=h[P];if(T.isSunLight){let F=n.sun[m];F.direction.setFromMatrixPosition(T.matrixWorld),F.direction.transformDirection(x),m++}else if(T.isDirectionalLight){let F=n.directional[g];F.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(x),g++}else if(T.isSpotLight){let F=n.spot[S];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(x),F.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(x),S++}else if(T.isRectAreaLight){let F=n.rectArea[A];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(x),a.identity(),s.copy(T.matrixWorld),s.premultiply(x),a.extractRotation(s),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),F.halfWidth.applyMatrix4(a),F.halfHeight.applyMatrix4(a),A++}else if(T.isPointLight){let F=n.point[_];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(x),_++}else if(T.isHemisphereLight){let F=n.hemi[y];F.direction.setFromMatrixPosition(T.matrixWorld),F.direction.transformDirection(x),y++}}}return{setup:l,setupView:u,state:n}}function $m(i){let e=new OT(i),t=[],n=[],r=[];function s(m){f.camera=m,t.length=0,n.length=0,r.length=0}function a(m){m.isLightProbeGrid?r.push(m):t.push(m)}function l(m){n.push(m)}function u(){e.setup(t),r.sort((m,g)=>m.priority-g.priority||m.id-g.id)}function h(m){e.setupView(t,m)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:l}}function BT(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),l;return a===void 0?(l=new $m(i),e.set(r,[l])):s>=a.length?(l=new $m(i),a.push(l)):l=a[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var kT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zT=`uniform sampler2D shadow_pass;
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
}`,GT=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],VT=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],qm=new mt,Ta=new W,rd=new W;function HT(i,e,t){let n=new Mr,r=new De,s=new De,a=new Wt,l=new el,u=new tl,h={},f=t.maxTextureSize,m={[Fi]:vn,[vn]:Fi,[kn]:kn},g=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:kT,fragmentShader:zT}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let S=new Xt;S.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ft(S,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ns;let x=this.type;this.render=function(D,M,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||D.length===0)return;this.type===Bp&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ns);let V=i.getRenderTarget(),z=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),B=i.state;B.setBlending(is),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let ie=x!==this.type;ie&&M.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(Q=>Q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,Q=D.length;G<Q;G++){let ne=D[G],J=ne.shadow;if(J===void 0){ut("WebGLShadowMap:",ne,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let Me=J.getFrameExtents();r.multiply(Me),s.copy(J.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Me.x),r.x=s.x*Me.x,J.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Me.y),r.y=s.y*Me.y,J.mapSize.y=s.y));let oe=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=oe,J.map===null||ie===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Zs){if(ne.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Kn(r.x,r.y,{format:Cr,type:xi,minFilter:mn,magFilter:mn,generateMipmaps:!1}),J.map.texture.name=ne.name+".shadowMap",J.map.depthTexture=new Qi(r.x,r.y,ti),J.map.depthTexture.name=ne.name+".shadowMapDepth",J.map.depthTexture.format=Zi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ln,J.map.depthTexture.magFilter=ln}else ne.isPointLight?(J.map=new Aa(r.x),J.map.depthTexture=new qo(r.x,yi)):(J.map=new Kn(r.x,r.y),J.map.depthTexture=new Qi(r.x,r.y,yi)),J.map.depthTexture.name=ne.name+".shadowMap",J.map.depthTexture.format=Zi,this.type===ns?(J.map.depthTexture.compareFunction=oe?Wh:Hh,J.map.depthTexture.minFilter=mn,J.map.depthTexture.magFilter=mn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ln,J.map.depthTexture.magFilter=ln);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==r.x||J.map.height!==r.y)&&J.map.setSize(r.x,r.y);let me=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();ne.isPointLight!==!0&&J.updateMatrices(ne,w);let ye=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let Ze=0;Ze<me;Ze++){let ct=J.getCamera(Ze);if(ne.isPointLight){let ce=J.camera,Le=J.matrix,$e=ne.distance||ce.far;$e!==ce.far&&(ce.far=$e,ce.updateProjectionMatrix()),Ta.setFromMatrixPosition(ne.matrixWorld),ce.position.copy(Ta),rd.copy(ce.position),rd.add(GT[Ze]),ce.up.copy(VT[Ze]),ce.lookAt(rd),ce.updateMatrixWorld(),Le.makeTranslation(-Ta.x,-Ta.y,-Ta.z),qm.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),J._frustum.setFromProjectionMatrix(qm,ce.coordinateSystem,ce.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ze),i.clear();else{Ze===0&&(i.setRenderTarget(J.map),i.clear());let ce=J.getViewport(Ze);a.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),B.viewport(a)}n=J.getFrustum(Ze),T(M,w,ct,ne,ye,this.type)}J.isPointLightShadow!==!0&&this.type===Zs&&P(J,w),J.needsUpdate=!1}x=this.type,y.needsUpdate=!1,i.setRenderTarget(V,z,X)};function P(D,M){let w=e.update(A);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,_.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),D.mapPass===null?D.mapPass=new Kn(r.x,r.y,{format:Cr,type:xi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(M,null,w,g,A,null),_.uniforms.shadow_pass.value=D.mapPass.texture,_.uniforms.resolution.value.set(D.map.width,D.map.height),_.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(M,null,w,_,A,null)}function I(D,M,w,V){let z=null,X=w.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(X!==void 0)z=X;else if(z=w.isPointLight===!0?u:l,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let B=z.uuid,ie=M.uuid,G=h[B];G===void 0&&(G={},h[B]=G);let Q=G[ie];Q===void 0&&(Q=z.clone(),G[ie]=Q,M.addEventListener("dispose",F)),z=Q}if(z.visible=M.visible,z.wireframe=M.wireframe,V===Zs?z.side=M.shadowSide!==null?M.shadowSide:M.side:z.side=M.shadowSide!==null?M.shadowSide:m[M.side],z.alphaMap=M.alphaMap,z.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,z.map=M.map,z.clipShadows=M.clipShadows,z.clippingPlanes=M.clippingPlanes,z.clipIntersection=M.clipIntersection,z.displacementMap=M.displacementMap,z.displacementScale=M.displacementScale,z.displacementBias=M.displacementBias,z.wireframeLinewidth=M.wireframeLinewidth,z.linewidth=M.linewidth,w.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let B=i.properties.get(z);B.light=w}return z}function T(D,M,w,V,z,X){if(D.visible===!1)return;if(D.layers.test(z)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&X===Zs)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,D.matrixWorld);let G=e.update(D),Q=D.material;if(Array.isArray(Q)){let ne=G.groups;for(let J=0,Me=ne.length;J<Me;J++){let oe=ne[J],me=Q[oe.materialIndex];if(me&&me.visible){let ye=I(D,me,V,X);D.onBeforeShadow(i,D,M,w,G,ye,oe),i.renderBufferDirect(w,null,G,ye,D,oe),D.onAfterShadow(i,D,M,w,G,ye,oe)}}}else if(Q.visible){let ne=I(D,Q,V,X);D.onBeforeShadow(i,D,M,w,G,ne,null),i.renderBufferDirect(w,null,G,ne,D,null),D.onAfterShadow(i,D,M,w,G,ne,null)}}let ie=D.children;for(let G=0,Q=ie.length;G<Q;G++)T(ie[G],M,w,V,z,X)}function F(D){D.target.removeEventListener("dispose",F);for(let w in h){let V=h[w],z=D.target.uuid;z in V&&(V[z].dispose(),delete V[z])}}}function WT(i,e){function t(){let H=!1,ge=new Wt,de=null,Be=new Wt(0,0,0,0);return{setMask:function(K){de!==K&&!H&&(i.colorMask(K,K,K,K),de=K)},setLocked:function(K){H=K},setClear:function(K,Z,st,St,Ee){Ee===!0&&(K*=St,Z*=St,st*=St),ge.set(K,Z,st,St),Be.equals(ge)===!1&&(i.clearColor(K,Z,st,St),Be.copy(ge))},reset:function(){H=!1,de=null,Be.set(-1,0,0,0)}}}function n(){let H=!1,ge=!1,de=null,Be=null,K=null;return{setReversed:function(Z){if(ge!==Z){let st=e.get("EXT_clip_control");Z?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ge=Z;let St=K;K=null,this.setClear(St)}},getReversed:function(){return ge},setTest:function(Z){Z?Re(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(Z){de!==Z&&!H&&(i.depthMask(Z),de=Z)},setFunc:function(Z){if(ge&&(Z=vm[Z]),Be!==Z){switch(Z){case Fc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Oc:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=Z}},setLocked:function(Z){H=Z},setClear:function(Z){K!==Z&&(K=Z,ge&&(Z=1-Z),i.clearDepth(Z))},reset:function(){H=!1,de=null,Be=null,K=null,ge=!1}}}function r(){let H=!1,ge=null,de=null,Be=null,K=null,Z=null,st=null,St=null,Ee=null;return{setTest:function(at){H||(at?Re(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(at){ge!==at&&!H&&(i.stencilMask(at),ge=at)},setFunc:function(at,Mt,Ve){(de!==at||Be!==Mt||K!==Ve)&&(i.stencilFunc(at,Mt,Ve),de=at,Be=Mt,K=Ve)},setOp:function(at,Mt,Ve){(Z!==at||st!==Mt||St!==Ve)&&(i.stencilOp(at,Mt,Ve),Z=at,st=Mt,St=Ve)},setLocked:function(at){H=at},setClear:function(at){Ee!==at&&(i.clearStencil(at),Ee=at)},reset:function(){H=!1,ge=null,de=null,Be=null,K=null,Z=null,st=null,St=null,Ee=null}}}let s=new t,a=new n,l=new r,u={},h=new WeakMap,f={},m={},g={},_=new WeakMap,S=[],A=null,y=!1,x=null,P=null,I=null,T=null,F=null,D=null,M=null,w=new ht(0,0,0),V=0,z=!1,X=null,B=null,ie=null,G=null,Q=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,Me=0,oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(oe)[1]),J=Me>=1):oe.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),J=Me>=2);let me=null,ye={},Ze=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),ce=new Wt().fromArray(Ze),Le=new Wt().fromArray(ct);function $e(H,ge,de,Be){let K=new Uint8Array(4),Z=i.createTexture();i.bindTexture(H,Z),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<de;st++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(ge+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return Z}let qe={};qe[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Re(i.DEPTH_TEST),a.setFunc(Ls),Ye(!1),ze(bh),Re(i.CULL_FACE),Ce(is);function Re(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function rt(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function Rt(H,ge){return g[H]!==ge?(i.bindFramebuffer(H,ge),g[H]=ge,H===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=ge),H===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Se(H,ge){let de=S,Be=!1;if(H){de=_.get(ge),de===void 0&&(de=[],_.set(ge,de));let K=H.textures;if(de.length!==K.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,st=K.length;Z<st;Z++)de[Z]=i.COLOR_ATTACHMENT0+Z;de.length=K.length,Be=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Be=!0);Be&&i.drawBuffers(de)}function ke(H){return A!==H?(i.useProgram(H),A=H,!0):!1}let pt={[rs]:i.FUNC_ADD,[zp]:i.FUNC_SUBTRACT,[Gp]:i.FUNC_REVERSE_SUBTRACT};pt[Vp]=i.MIN,pt[Hp]=i.MAX;let xe={[Wp]:i.ZERO,[Xp]:i.ONE,[$p]:i.SRC_COLOR,[Ah]:i.SRC_ALPHA,[jp]:i.SRC_ALPHA_SATURATE,[Zp]:i.DST_COLOR,[Yp]:i.DST_ALPHA,[qp]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[Kp]:i.ONE_MINUS_DST_ALPHA,[Qp]:i.CONSTANT_COLOR,[em]:i.ONE_MINUS_CONSTANT_COLOR,[tm]:i.CONSTANT_ALPHA,[nm]:i.ONE_MINUS_CONSTANT_ALPHA};function Ce(H,ge,de,Be,K,Z,st,St,Ee,at){if(H===is){y===!0&&(rt(i.BLEND),y=!1);return}if(y===!1&&(Re(i.BLEND),y=!0),H!==kp){if(H!==x||at!==z){if((P!==rs||F!==rs)&&(i.blendEquation(i.FUNC_ADD),P=rs,F=rs),at)switch(H){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:gt("WebGLState: Invalid blending: ",H);break}else switch(H){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",H);break}I=null,T=null,D=null,M=null,w.set(0,0,0),V=0,x=H,z=at}return}K=K||ge,Z=Z||de,st=st||Be,(ge!==P||K!==F)&&(i.blendEquationSeparate(pt[ge],pt[K]),P=ge,F=K),(de!==I||Be!==T||Z!==D||st!==M)&&(i.blendFuncSeparate(xe[de],xe[Be],xe[Z],xe[st]),I=de,T=Be,D=Z,M=st),(St.equals(w)===!1||Ee!==V)&&(i.blendColor(St.r,St.g,St.b,Ee),w.copy(St),V=Ee),x=H,z=!1}function Ue(H,ge){H.side===kn?rt(i.CULL_FACE):Re(i.CULL_FACE);let de=H.side===vn;ge&&(de=!de),Ye(de),H.blending===Js&&H.transparent===!1?Ce(is):Ce(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);let Be=H.stencilWrite;l.setTest(Be),Be&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ot(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(H){X!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),X=H)}function ze(H){H!==Up?(Re(i.CULL_FACE),H!==B&&(H===bh?i.cullFace(i.BACK):H===Op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),B=H}function _t(H){H!==ie&&(J&&i.lineWidth(H),ie=H)}function ot(H,ge,de){H?(Re(i.POLYGON_OFFSET_FILL),(G!==ge||Q!==de)&&(G=ge,Q=de,a.getReversed()&&(ge=-ge,de=-de),i.polygonOffset(ge,de))):rt(i.POLYGON_OFFSET_FILL)}function xt(H){H?Re(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function re(H){H===void 0&&(H=i.TEXTURE0+ne-1),me!==H&&(i.activeTexture(H),me=H)}function ae(H,ge,de){de===void 0&&(me===null?de=i.TEXTURE0+ne-1:de=me);let Be=ye[de];Be===void 0&&(Be={type:void 0,texture:void 0},ye[de]=Be),(Be.type!==H||Be.texture!==ge)&&(me!==de&&(i.activeTexture(de),me=de),i.bindTexture(H,ge||qe[H]),Be.type=H,Be.texture=ge)}function U(){let H=ye[me];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Oe(){try{i.compressedTexImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function Ke(){try{i.texSubImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function le(){try{i.texSubImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function tt(){try{i.texStorage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function O(){try{i.texStorage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function C(){try{i.texImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function j(){try{i.texImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function Te(H){return m[H]!==void 0?m[H]:i.getParameter(H)}function pe(H,ge){m[H]!==ge&&(i.pixelStorei(H,ge),m[H]=ge)}function Ie(H){ce.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ce.copy(H))}function Fe(H){Le.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Le.copy(H))}function ue(H,ge){let de=h.get(ge);de===void 0&&(de=new WeakMap,h.set(ge,de));let Be=de.get(H);Be===void 0&&(Be=i.getUniformBlockIndex(ge,H.name),i.uniformBlockBinding(ge,Be,Be),de.set(H,Be))}function he(H,ge,de){let K=h.get(ge).get(H);u[K]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,K,de),u[K]=de)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},me=null,ye={},g={},u={},_=new WeakMap,S=[],A=null,y=!1,x=null,P=null,I=null,T=null,F=null,D=null,M=null,w=new ht(0,0,0),V=0,z=!1,X=null,B=null,ie=null,G=null,Q=null,ce.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Re,disable:rt,bindFramebuffer:Rt,drawBuffers:Se,useProgram:ke,setBlending:Ce,setMaterial:Ue,setFlipSided:Ye,setCullFace:ze,setLineWidth:_t,setPolygonOffset:ot,setScissorTest:xt,activeTexture:re,bindTexture:ae,unbindTexture:U,compressedTexImage2D:Oe,compressedTexImage3D:be,texImage2D:C,texImage3D:j,pixelStorei:pe,getParameter:Te,updateUBOMapping:ue,uniformBlockBinding:he,texStorage2D:tt,texStorage3D:O,texSubImage2D:Ke,texSubImage3D:le,compressedTexSubImage2D:et,compressedTexSubImage3D:He,scissor:Ie,viewport:Fe,reset:Ne}}function XT(i,e,t,n,r,s,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new De,f=new WeakMap,m=new Set,g,_=new WeakMap,S=new Set,A=new FinalizationRegistry(O=>S.delete(O)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,C){return y?new OffscreenCanvas(O,C):Fs("canvas")}function P(O,C,j){let Te=1,pe=tt(O);if((pe.width>j||pe.height>j)&&(Te=j/Math.max(pe.width,pe.height)),Te<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Ie=Math.floor(Te*pe.width),Fe=Math.floor(Te*pe.height);g===void 0&&(g=x(Ie,Fe));let ue=C?x(Ie,Fe):g;return ue.width=Ie,ue.height=Fe,ue.getContext("2d").drawImage(O,0,0,Ie,Fe),ut("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ie+"x"+Fe+")."),ue}else return"data"in O&&ut("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),O;return O}function I(O){return O.generateMipmaps}function T(O){i.generateMipmap(O)}function F(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(O,C,j,Te,pe,Ie=!1){if(O!==null){if(i[O]!==void 0)return i[O];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Fe;Te&&(Fe=e.get("EXT_texture_norm16"),Fe||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=C;if(C===i.RED&&(j===i.FLOAT&&(ue=i.R32F),j===i.HALF_FLOAT&&(ue=i.R16F),j===i.UNSIGNED_BYTE&&(ue=i.R8),j===i.UNSIGNED_SHORT&&Fe&&(ue=Fe.R16_EXT),j===i.SHORT&&Fe&&(ue=Fe.R16_SNORM_EXT)),C===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.R8UI),j===i.UNSIGNED_SHORT&&(ue=i.R16UI),j===i.UNSIGNED_INT&&(ue=i.R32UI),j===i.BYTE&&(ue=i.R8I),j===i.SHORT&&(ue=i.R16I),j===i.INT&&(ue=i.R32I)),C===i.RG&&(j===i.FLOAT&&(ue=i.RG32F),j===i.HALF_FLOAT&&(ue=i.RG16F),j===i.UNSIGNED_BYTE&&(ue=i.RG8),j===i.UNSIGNED_SHORT&&Fe&&(ue=Fe.RG16_EXT),j===i.SHORT&&Fe&&(ue=Fe.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.RG8UI),j===i.UNSIGNED_SHORT&&(ue=i.RG16UI),j===i.UNSIGNED_INT&&(ue=i.RG32UI),j===i.BYTE&&(ue=i.RG8I),j===i.SHORT&&(ue=i.RG16I),j===i.INT&&(ue=i.RG32I)),C===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),j===i.UNSIGNED_INT&&(ue=i.RGB32UI),j===i.BYTE&&(ue=i.RGB8I),j===i.SHORT&&(ue=i.RGB16I),j===i.INT&&(ue=i.RGB32I)),C===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),j===i.UNSIGNED_INT&&(ue=i.RGBA32UI),j===i.BYTE&&(ue=i.RGBA8I),j===i.SHORT&&(ue=i.RGBA16I),j===i.INT&&(ue=i.RGBA32I)),C===i.RGB&&(j===i.UNSIGNED_SHORT&&Fe&&(ue=Fe.RGB16_EXT),j===i.SHORT&&Fe&&(ue=Fe.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),C===i.RGBA){let he=Ie?Oo:Et.getTransfer(pe);j===i.FLOAT&&(ue=i.RGBA32F),j===i.HALF_FLOAT&&(ue=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ue=he===Vt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Fe&&(ue=Fe.RGBA16_EXT),j===i.SHORT&&Fe&&(ue=Fe.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function M(O,C){let j;return O?C===null||C===yi||C===as?j=i.DEPTH24_STENCIL8:C===ti?j=i.DEPTH32F_STENCIL8:C===eo&&(j=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===yi||C===as?j=i.DEPTH_COMPONENT24:C===ti?j=i.DEPTH_COMPONENT32F:C===eo&&(j=i.DEPTH_COMPONENT16),j}function w(O,C){return I(O)===!0||O.isFramebufferTexture&&O.minFilter!==ln&&O.minFilter!==mn?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function V(O){let C=new WeakRef(O);n.get(O).__ref=C,S.add(C),A.register(O,C,C)}function z(O){let C=n.get(O).__ref;C!==void 0&&(S.delete(C),A.unregister(C))}function X(O){ie(O.target)}function B(O){G(O.target)}function ie(O){O.removeEventListener("dispose",X),z(O),ne(O),O.isVideoTexture&&f.delete(O),O.isHTMLTexture&&m.delete(O)}function G(O){O.removeEventListener("dispose",B),z(O),Me(O)}function Q(){for(let O of S){let C=O.deref();C!==void 0&&(C.isRenderTarget===!0?G(C):ie(C))}S.clear(),m.clear()}function ne(O){let C=n.get(O);if(C.__webglInit===void 0)return;let j=O.source,Te=_.get(j);if(Te){let pe=Te[C.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&J(O),Object.keys(Te).length===0&&_.delete(j)}n.remove(O)}function J(O){let C=n.get(O);i.deleteTexture(C.__webglTexture);let j=O.source,Te=_.get(j);delete Te[C.__cacheKey],a.memory.textures--}function Me(O){let C=n.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=O.depthTexture;if(j&&j.renderTarget===O&&ie(j),O.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(C.__webglFramebuffer[pe]))for(let Ie=0;Ie<C.__webglFramebuffer[pe].length;Ie++)i.deleteFramebuffer(C.__webglFramebuffer[pe][Ie]);else i.deleteFramebuffer(C.__webglFramebuffer[pe]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[pe])}else{if(Array.isArray(C.__webglFramebuffer))for(let pe=0;pe<C.__webglFramebuffer.length;pe++)i.deleteFramebuffer(C.__webglFramebuffer[pe]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pe=0;pe<C.__webglColorRenderbuffer.length;pe++)C.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[pe]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Te=O.textures;for(let pe=0,Ie=Te.length;pe<Ie;pe++){let Fe=n.get(Te[pe]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),a.memory.textures--),n.remove(Te[pe])}n.remove(O)}let oe=0;function me(){oe=0}function ye(){return oe}function Ze(O){oe=O}function ct(){let O=oe;return O>=r.maxTextures&&ut("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+r.maxTextures),oe+=1,O}function ce(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function Le(O,C){let j=n.get(O);if(O.isVideoTexture&&et(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&j.__version!==O.version){let Te=O.image;if(Te===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(j,O,C);return}}else O.isExternalTexture&&(j.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+C)}function $e(O,C){let j=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){Ue(j,O,C);return}else O.isExternalTexture&&(j.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+C)}function qe(O,C){let j=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){Ue(j,O,C);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+C)}function Re(O,C){let j=n.get(O);if(O.version>0&&j.__version!==O.version){Ye(j,O,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+C)}let rt={[Ii]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Ns]:i.MIRRORED_REPEAT},Rt={[ln]:i.NEAREST,[fl]:i.NEAREST_MIPMAP_NEAREST,[os]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Qs]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Se={[um]:i.NEVER,[Xh]:i.ALWAYS,[hm]:i.LESS,[Hh]:i.LEQUAL,[dm]:i.EQUAL,[Wh]:i.GEQUAL,[fm]:i.GREATER,[pm]:i.NOTEQUAL};function ke(O,C){if(C.type===ti&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===mn||C.magFilter===Qs||C.magFilter===os||C.magFilter===ui||C.minFilter===mn||C.minFilter===Qs||C.minFilter===os||C.minFilter===ui)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,rt[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,rt[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,rt[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Rt[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Rt[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Se[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ln||C.minFilter!==os&&C.minFilter!==ui||C.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function pt(O,C){let j=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",X),V(C));let Te=C.source,pe=_.get(Te);pe===void 0&&(pe={},_.set(Te,pe));let Ie=ce(C);if(Ie!==O.__cacheKey){pe[Ie]===void 0&&(pe[Ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),pe[Ie].usedTimes++;let Fe=pe[O.__cacheKey];Fe!==void 0&&(pe[O.__cacheKey].usedTimes--,Fe.usedTimes===0&&J(C)),O.__cacheKey=Ie,O.__webglTexture=pe[Ie].texture}return j}function xe(O,C,j){return Math.floor(Math.floor(O/j)/C)}function Ce(O,C,j,Te){let Ie=O.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,j,Te,C.data);else{Ie.sort((H,ge)=>H.start-ge.start);let Fe=0;for(let H=1;H<Ie.length;H++){let ge=Ie[Fe],de=Ie[H],Be=ge.start+ge.count,K=xe(de.start,C.width,4),Z=xe(ge.start,C.width,4);de.start<=Be+1&&K===Z&&xe(de.start+de.count-1,C.width,4)===K?ge.count=Math.max(ge.count,de.start+de.count-ge.start):(++Fe,Ie[Fe]=de)}Ie.length=Fe+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let H=0,ge=Ie.length;H<ge;H++){let de=Ie[H],Be=Math.floor(de.start/4),K=Math.ceil(de.count/4),Z=Be%C.width,st=Math.floor(Be/C.width),St=K,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,st),t.texSubImage2D(i.TEXTURE_2D,0,Z,st,St,Ee,j,Te,C.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function Ue(O,C,j){let Te=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Te=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Te=i.TEXTURE_3D);let pe=pt(O,C),Ie=C.source;t.bindTexture(Te,O.__webglTexture,i.TEXTURE0+j);let Fe=n.get(Ie);if(Ie.version!==Fe.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Ee=Et.getPrimaries(Et.workingColorSpace),at=C.colorSpace===ar?null:Et.getPrimaries(C.colorSpace),Mt=C.colorSpace===ar||Ee===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let he=P(C.image,!1,r.maxTextureSize);he=He(C,he);let Ne=s.convert(C.format,C.colorSpace),H=s.convert(C.type),ge=D(C.internalFormat,Ne,H,C.normalized,C.colorSpace,C.isVideoTexture);ke(Te,C);let de,Be=C.mipmaps,K=C.isVideoTexture!==!0,Z=Fe.__version===void 0||pe===!0,st=Ie.dataReady,St=w(C,he);if(C.isDepthTexture)ge=M(C.format===or,C.type),Z&&(K?t.texStorage2D(i.TEXTURE_2D,1,ge,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ge,he.width,he.height,0,Ne,H,null));else if(C.isDataTexture)if(Be.length>0){K&&Z&&t.texStorage2D(i.TEXTURE_2D,St,ge,Be[0].width,Be[0].height);for(let Ee=0,at=Be.length;Ee<at;Ee++)de=Be[Ee],K?st&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ne,H,de.data):t.texImage2D(i.TEXTURE_2D,Ee,ge,de.width,de.height,0,Ne,H,de.data);C.generateMipmaps=!1}else K?(Z&&t.texStorage2D(i.TEXTURE_2D,St,ge,he.width,he.height),st&&Ce(C,he,Ne,H)):t.texImage2D(i.TEXTURE_2D,0,ge,he.width,he.height,0,Ne,H,he.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){K&&Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,St,ge,Be[0].width,Be[0].height,he.depth);for(let Ee=0,at=Be.length;Ee<at;Ee++)if(de=Be[Ee],C.format!==hi)if(Ne!==null)if(K){if(st)if(C.layerUpdates.size>0){let Mt=nd(de.width,de.height,C.format,C.type);for(let Ve of C.layerUpdates){let Ut=de.data.subarray(Ve*Mt/de.data.BYTES_PER_ELEMENT,(Ve+1)*Mt/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Ve,de.width,de.height,1,Ne,Ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,he.depth,Ne,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,ge,de.width,de.height,he.depth,0,de.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?st&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,he.depth,Ne,H,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,ge,de.width,de.height,he.depth,0,Ne,H,de.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{K&&Z&&t.texStorage2D(i.TEXTURE_2D,St,ge,Be[0].width,Be[0].height);for(let Ee=0,at=Be.length;Ee<at;Ee++)de=Be[Ee],C.format!==hi?Ne!==null?K?st&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ne,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,ge,de.width,de.height,0,de.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?st&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ne,H,de.data):t.texImage2D(i.TEXTURE_2D,Ee,ge,de.width,de.height,0,Ne,H,de.data)}else if(C.isDataArrayTexture)if(K){if(Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,St,ge,he.width,he.height,he.depth),st)if(C.layerUpdates.size>0){let Ee=nd(he.width,he.height,C.format,C.type);for(let at of C.layerUpdates){let Mt=he.data.subarray(at*Ee/he.data.BYTES_PER_ELEMENT,(at+1)*Ee/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,he.width,he.height,1,Ne,H,Mt)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ne,H,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,he.width,he.height,he.depth,0,Ne,H,he.data);else if(C.isData3DTexture)K?(Z&&t.texStorage3D(i.TEXTURE_3D,St,ge,he.width,he.height,he.depth),st&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ne,H,he.data)):t.texImage3D(i.TEXTURE_3D,0,ge,he.width,he.height,he.depth,0,Ne,H,he.data);else if(C.isFramebufferTexture){if(Z)if(K)t.texStorage2D(i.TEXTURE_2D,St,ge,he.width,he.height);else{let Ee=he.width,at=he.height;for(let Mt=0;Mt<St;Mt++)t.texImage2D(i.TEXTURE_2D,Mt,ge,Ee,at,0,Ne,H,null),Ee>>=1,at>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let Ee=i.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),he.parentNode!==Ee){Ee.appendChild(he),m.add(C),Ee.onpaint=at=>{let Mt=at.changedElements;for(let Ve of m)Mt.includes(Ve.image)&&(Ve.needsUpdate=!0)},Ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let Mt=i.RGBA,Ve=i.RGBA,Ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Mt,Ve,Ut,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Be.length>0){if(K&&Z){let Ee=tt(Be[0]);t.texStorage2D(i.TEXTURE_2D,St,ge,Ee.width,Ee.height)}for(let Ee=0,at=Be.length;Ee<at;Ee++)de=Be[Ee],K?st&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ne,H,de):t.texImage2D(i.TEXTURE_2D,Ee,ge,Ne,H,de);C.generateMipmaps=!1}else if(K){if(Z){let Ee=tt(he);t.texStorage2D(i.TEXTURE_2D,St,ge,Ee.width,Ee.height)}st&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,H,he)}else t.texImage2D(i.TEXTURE_2D,0,ge,Ne,H,he);I(C)&&C.mipmapsAutoUpdate===!0&&T(Te),Fe.__version=Ie.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Ye(O,C,j){if(C.image.length!==6)return;let Te=pt(O,C),pe=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+j);let Ie=n.get(pe);if(pe.version!==Ie.__version||Te===!0){t.activeTexture(i.TEXTURE0+j);let Fe=Et.getPrimaries(Et.workingColorSpace),ue=C.colorSpace===ar?null:Et.getPrimaries(C.colorSpace),he=C.colorSpace===ar||Fe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ne=C.isCompressedTexture||C.image[0].isCompressedTexture,H=C.image[0]&&C.image[0].isDataTexture,ge=[];for(let Ve=0;Ve<6;Ve++)!Ne&&!H?ge[Ve]=P(C.image[Ve],!0,r.maxCubemapSize):ge[Ve]=H?C.image[Ve].image:C.image[Ve],ge[Ve]=He(C,ge[Ve]);let de=ge[0],Be=s.convert(C.format,C.colorSpace),K=s.convert(C.type),Z=D(C.internalFormat,Be,K,C.normalized,C.colorSpace),st=C.isVideoTexture!==!0,St=Ie.__version===void 0||Te===!0,Ee=pe.dataReady,at=w(C,de);ke(i.TEXTURE_CUBE_MAP,C);let Mt;if(C.isDepthTexture){if(Z=M(C.format===or,C.type),St)if(st)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Z,de.width,de.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Z,de.width,de.height,0,Be,K,null)}else if(Ne){st&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Z,de.width,de.height);for(let Ve=0;Ve<6;Ve++){Mt=ge[Ve].mipmaps;for(let Ut=0;Ut<Mt.length;Ut++){let un=Mt[Ut];C.format!==hi?Be!==null?st?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ut,0,0,un.width,un.height,Be,un.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ut,Z,un.width,un.height,0,un.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ut,0,0,un.width,un.height,Be,K,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ut,Z,un.width,un.height,0,Be,K,un.data)}}}else{if(Mt=C.mipmaps,st&&St){Mt.length>0&&at++;let Ve=tt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Z,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(H){st?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ge[Ve].width,ge[Ve].height,Be,K,ge[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Z,ge[Ve].width,ge[Ve].height,0,Be,K,ge[Ve].data);for(let Ut=0;Ut<Mt.length;Ut++){let wi=Mt[Ut].image[Ve].image;st?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ut+1,0,0,wi.width,wi.height,Be,K,wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ut+1,Z,wi.width,wi.height,0,Be,K,wi.data)}}else{st?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Be,K,ge[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Z,Be,K,ge[Ve]);for(let Ut=0;Ut<Mt.length;Ut++){let un=Mt[Ut];st?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ut+1,0,0,Be,K,un.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ut+1,Z,Be,K,un.image[Ve])}}}I(C)&&C.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Ie.__version=pe.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function ze(O,C,j,Te,pe,Ie){let Fe=s.convert(j.format,j.colorSpace),ue=s.convert(j.type),he=D(j.internalFormat,Fe,ue,j.normalized,j.colorSpace),Ne=n.get(C),H=n.get(j);if(H.__renderTarget=C,!Ne.__hasExternalTextures){let ge=Math.max(1,C.width>>Ie),de=Math.max(1,C.height>>Ie);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ie,he,ge,de,C.depth,0,Fe,ue,null):t.texImage2D(pe,Ie,he,ge,de,0,Fe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),le(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,pe,H.__webglTexture,0,Ke(C)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Te,pe,H.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(O,C,j){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){let Te=C.depthTexture,pe=Te&&Te.isDepthTexture?Te.type:null,Ie=M(C.stencilBuffer,pe),Fe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(C),Ie,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(C),Ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,O)}else{let Te=C.textures;for(let pe=0;pe<Te.length;pe++){let Ie=Te[pe],Fe=s.convert(Ie.format,Ie.colorSpace),ue=s.convert(Ie.type),he=D(Ie.internalFormat,Fe,ue,Ie.normalized,Ie.colorSpace);le(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(C),he,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(C),he,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,he,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(O,C,j){let Te=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(C.depthTexture);pe.__renderTarget=C;let Ie=Te?C.depthTexture.image[0]:C.depthTexture.image;(!pe.__webglTexture||Ie.width!==C.width||Ie.height!==C.height)&&(Ie.width=C.width,Ie.height=C.height,C.depthTexture.needsUpdate=!0),Te?Re(C.depthTexture,0):Le(C.depthTexture,0);let Fe=pe.__webglTexture,ue=Ke(C),he=Te?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Ne=C.depthTexture.format===or?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Zi)le(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,he,Fe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,he,Fe,0);else if(C.depthTexture.format===or)le(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,he,Fe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,he,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(O){let C=n.get(O),j=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let Te=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Te){let pe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Te.removeEventListener("dispose",pe)};Te.addEventListener("dispose",pe),C.__depthDisposeCallback=pe}C.__boundDepthTexture=Te}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let Te=0;Te<6;Te++)ot(C.__webglFramebuffer[Te],O,Te);else O.texture.mipmaps.length>0?ot(C.__webglFramebuffer[0],O,0):ot(C.__webglFramebuffer,O,0);else if(j){C.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Te]),C.__webglDepthbuffer[Te]===void 0)C.__webglDepthbuffer[Te]=i.createRenderbuffer(),_t(C.__webglDepthbuffer[Te],O,!1);else{let pe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer[Te];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ie)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),_t(C.__webglDepthbuffer,O,!1);else{let pe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(O,C,j){let Te=n.get(O);C!==void 0&&ze(Te.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&xt(O)}function ae(O){let C=O.texture,j=n.get(O),Te=n.get(C);O.addEventListener("dispose",B),V(O);let pe=O.textures,Ie=O.isWebGLCubeRenderTarget===!0,Fe=pe.length>1;if(Fe||(Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture()),Te.__version=C.version,a.memory.textures++),Ie){j.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(C.mipmaps.length>0){j.__webglFramebuffer[ue]=[];for(let he=0;he<C.mipmaps.length;he++)j.__webglFramebuffer[ue][he]=i.createFramebuffer()}else j.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let ue=0;ue<C.mipmaps.length;ue++)j.__webglFramebuffer[ue]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let ue=0,he=pe.length;ue<he;ue++){let Ne=n.get(pe[ue]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&le(O)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ue=0;ue<pe.length;ue++){let he=pe[ue];j.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ue]);let Ne=s.convert(he.format,he.colorSpace),H=s.convert(he.type),ge=D(he.internalFormat,Ne,H,he.normalized,he.colorSpace,O.isXRRenderTarget===!0),de=Ke(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ge,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,j.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(j.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Te.__webglTexture),ke(i.TEXTURE_CUBE_MAP,C);for(let ue=0;ue<6;ue++)if(C.mipmaps.length>0)for(let he=0;he<C.mipmaps.length;he++)ze(j.__webglFramebuffer[ue][he],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,he);else ze(j.__webglFramebuffer[ue],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);I(C)?T(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let ue=0,he=pe.length;ue<he;ue++){let Ne=pe[ue],H=n.get(Ne),ge=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ge=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,H.__webglTexture),ke(ge,Ne),ze(j.__webglFramebuffer,O,Ne,i.COLOR_ATTACHMENT0+ue,ge,0),I(Ne)&&T(ge)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ue=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Te.__webglTexture),ke(ue,C),C.mipmaps.length>0)for(let he=0;he<C.mipmaps.length;he++)ze(j.__webglFramebuffer[he],O,C,i.COLOR_ATTACHMENT0,ue,he);else ze(j.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,ue,0);I(C)?T(ue):C.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&xt(O)}function U(O){let C=O.textures;for(let j=0,Te=C.length;j<Te;j++){let pe=C[j];if(I(pe)&&pe.mipmapsAutoUpdate===!0){let Ie=F(O),Fe=n.get(pe).__webglTexture;t.bindTexture(Ie,Fe),T(Ie),t.unbindTexture()}}}let Oe=[];function be(O){if(O.samples>0){if(le(O)===!1){let C=O.textures,j=O.width,Te=O.height,pe=i.COLOR_BUFFER_BIT,Ie=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(O),ue=C.length>1;if(ue)for(let Ne=0;Ne<C.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ne=0;Ne<C.length;Ne++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let H=n.get(C[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,j,Te,0,0,j,Te,pe,i.NEAREST),u===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+Ne),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Oe.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ne=0;Ne<C.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let H=n.get(C[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&u){let C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ke(O){return Math.min(r.maxSamples,O.samples)}function le(O){let C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function et(O){let C=a.render.frame;f.get(O)!==C&&(f.set(O,C),O.update())}function He(O,C){let j=O.colorSpace,Te=O.format,pe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||j!==On&&j!==ar&&(Et.getTransfer(j)===Vt?(Te!==hi||pe!==Xn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",j)),C}function tt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=ct,this.resetTextureUnits=me,this.getTextureUnits=ye,this.setTextureUnits=Ze,this.setTexture2D=Le,this.setTexture2DArray=$e,this.setTexture3D=qe,this.setTextureCube=Re,this.rebindTextures=re,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=le,this.dispose=Q}function $T(i,e){function t(n,r=ar){let s,a=Et.getTransfer(r);if(n===Xn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===zh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===hi)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Cr)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===_a||n===va||n===ya||n===xa)if(a===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===Ml||n===bl||n===wl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Sa||n===Pl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Tl||n===El)return a===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Al)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return s.COMPRESSED_R11_EAC;if(n===Cl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return s.COMPRESSED_RG11_EAC;if(n===Pl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Ll||n===Nl||n===Dl||n===Fl||n===Ul||n===Ol||n===Bl||n===kl||n===zl||n===Gl||n===Vl||n===Hl||n===Wl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Il)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===$l||n===ql)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Xl)return a===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Kl||n===Ma||n===Zl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YT=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new li({vertexShader:qT,fragmentShader:YT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends Li{constructor(e,t){super();let n=this,r=null,s=1,a=null,l="local-floor",u=1,h=null,f=null,m=null,g=null,_=null,S=null,A=typeof XRWebGLBinding<"u",y=new hd,x={},P=t.getContextAttributes(),I=null,T=null,F=[],D=[],M=new De,w=null,V=null,z=new pn;z.viewport=new Wt;let X=new pn;X.viewport=new Wt;let B=[z,X],ie=new ll,G=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Le=F[ce];return Le===void 0&&(Le=new ks,F[ce]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(ce){let Le=F[ce];return Le===void 0&&(Le=new ks,F[ce]=Le),Le.getGripSpace()},this.getHand=function(ce){let Le=F[ce];return Le===void 0&&(Le=new ks,F[ce]=Le),Le.getHandSpace()};function ne(ce){let Le=D.indexOf(ce.inputSource);if(Le===-1)return;let $e=F[Le];$e!==void 0&&($e.update(ce.inputSource,ce.frame,h||a),$e.dispatchEvent({type:ce.type,data:ce.inputSource}))}function J(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",Me);for(let ce=0;ce<F.length;ce++){let Le=D[ce];Le!==null&&(D[ce]=null,F[ce].disconnect(Le))}G=null,Q=null,y.reset();for(let ce in x)delete x[ce];if(e.setRenderTarget(I),_=null,g=null,m=null,r=null,T=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),V!==null){let ce=V.camera;ce.fov=V.fov,ce.zoom=V.zoom,ce.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){s=ce,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){l=ce,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ce){h=ce},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(ce){if(r=ce,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",J),r.addEventListener("inputsourceschange",Me),P.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let $e=null,qe=null,Re=null;P.depth&&(Re=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$e=P.stencil?or:Zi,qe=P.stencil?as:yi);let rt={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};m=this.getBinding(),g=m.createProjectionLayer(rt),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new Kn(g.textureWidth,g.textureHeight,{format:hi,type:Xn,depthTexture:new Qi(g.textureWidth,g.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,$e),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let $e={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,t,$e),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new Kn(_.framebufferWidth,_.framebufferHeight,{format:hi,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await r.requestReferenceSpace(l),ct.setContext(r),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Me(ce){for(let Le=0;Le<ce.removed.length;Le++){let $e=ce.removed[Le],qe=D.indexOf($e);qe>=0&&(D[qe]=null,F[qe].disconnect($e))}for(let Le=0;Le<ce.added.length;Le++){let $e=ce.added[Le],qe=D.indexOf($e);if(qe===-1){for(let rt=0;rt<F.length;rt++)if(rt>=D.length){D.push($e),qe=rt;break}else if(D[rt]===null){D[rt]=$e,qe=rt;break}if(qe===-1)break}let Re=F[qe];Re&&Re.connect($e)}}function oe(ce,Le){Le===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Le.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(r===null)return;let Le=ce.near,$e=ce.far;y.texture!==null&&(y.depthNear>0&&(Le=y.depthNear),y.depthFar>0&&($e=y.depthFar)),ie.near=X.near=z.near=Le,ie.far=X.far=z.far=$e,(G!==ie.near||Q!==ie.far)&&(r.updateRenderState({depthNear:ie.near,depthFar:ie.far}),G=ie.near,Q=ie.far),ie.layers.mask=ce.layers.mask|6,z.layers.mask=ie.layers.mask&-5,X.layers.mask=ie.layers.mask&-3;let qe=ce.parent,Re=ie.cameras;oe(ie,qe);for(let rt=0;rt<Re.length;rt++)oe(Re[rt],qe);ie.projectionMatrix.copy(z.projectionMatrix),ie.projectionMatrixInverse.copy(z.projectionMatrixInverse),V===null&&ce.isPerspectiveCamera&&(V={camera:ce,fov:ce.fov,zoom:ce.zoom}),me(ce,ie,qe)};function me(ce,Le,$e){$e===null?ce.matrix.copy(Le.matrixWorld):(ce.matrix.copy($e.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Le.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Le.projectionMatrix),ce.projectionMatrixInverse.copy(Le.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=qr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(g===null&&_===null))return u},this.setFoveation=function(ce){u=ce,g!==null&&(g.fixedFoveation=ce),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=ce)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ie)},this.getCameraTexture=function(ce){return x[ce]};let ye=null;function Ze(ce,Le){if(f=Le.getViewerPose(h||a),S=Le,f!==null){let $e=f.views;_!==null&&(e.setRenderTargetFramebuffer(T,_.framebuffer),e.setRenderTarget(T));let qe=!1;$e.length!==ie.cameras.length&&(ie.cameras.length=0,qe=!0);for(let Se=0;Se<$e.length;Se++){let ke=$e[Se],pt=null;if(_!==null)pt=_.getViewport(ke);else{let Ce=m.getViewSubImage(g,ke);pt=Ce.viewport,Se===0&&(e.setRenderTargetTextures(T,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(T))}let xe=B[Se];xe===void 0&&(xe=new pn,xe.layers.enable(Se),xe.viewport=new Wt,B[Se]=xe),xe.matrix.fromArray(ke.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ke.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(pt.x,pt.y,pt.width,pt.height),Se===0&&(ie.matrix.copy(xe.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),qe===!0&&ie.cameras.push(xe)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){m=n.getBinding();let Se=m.getDepthInformation($e[0]);Se&&Se.isValid&&Se.texture&&y.init(Se,r.renderState)}if(Re&&Re.includes("camera-access")&&A){e.state.unbindTexture(),m=n.getBinding();for(let Se=0;Se<$e.length;Se++){let ke=$e[Se].camera;if(ke){let pt=x[ke];pt||(pt=new Yo,x[ke]=pt);let xe=m.getCameraImage(ke);pt.sourceTexture=xe}}}}for(let $e=0;$e<F.length;$e++){let qe=D[$e],Re=F[$e];qe!==null&&Re!==void 0&&Re.update(qe,Le,h||a)}ye&&ye(ce,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),S=null}let ct=new Ym;ct.setAnimationLoop(Ze),this.setAnimationLoop=function(ce){ye=ce},this.dispose=function(){}}},KT=new mt,rg=new yt;rg.set(-1,0,0,0,1,0,0,0,1);function ZT(i,e){function t(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function n(y,x){x.color.getRGB(y.fogColor.value,Qh(i)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function r(y,x,P,I,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(y,x):x.isMeshLambertMaterial?(s(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(y,x),m(y,x)):x.isMeshPhongMaterial?(s(y,x),f(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(y,x),g(y,x),x.isMeshPhysicalMaterial&&_(y,x,T)):x.isMeshMatcapMaterial?(s(y,x),S(y,x)):x.isMeshDepthMaterial?s(y,x):x.isMeshDistanceMaterial?(s(y,x),A(y,x)):x.isMeshNormalMaterial?s(y,x):x.isLineBasicMaterial?(a(y,x),x.isLineDashedMaterial&&l(y,x)):x.isPointsMaterial?u(y,x,P,I):x.isSpriteMaterial?h(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,t(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===vn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,t(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===vn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,t(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,t(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);let P=e.get(x),I=P.envMap,T=P.envMapRotation;I&&(y.envMap.value=I,y.envMapRotation.value.setFromMatrix4(KT.makeRotationFromEuler(T)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(rg),y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,y.aoMapTransform))}function a(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform))}function l(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function u(y,x,P,I){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*P,y.scale.value=I*.5,x.map&&(y.map.value=x.map,t(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function f(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function m(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function g(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function _(y,x,P){y.ior.value=x.ior,x.diffuseRoughness>0&&(y.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===vn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.retroreflectivity>0&&(y.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,x){x.matcap&&(y.matcap.value=x.matcap)}function A(y,x){let P=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function JT(i,e,t,n){let r={},s={};function a(P,I){let T=I.program;n.uniformBlockBinding(P,T,r[P.id])}function l(P,I){let T=r[P.id];T===void 0&&(S(P),T=u(P),r[P.id]=T,P.addEventListener("dispose",y));let F=I.program;n.updateUBOMapping(P,F);let D=e.render.frame;s[P.id]!==D&&(h(P),s[P.id]=D)}function u(P){let I=i.createBuffer(),T=P.__size,F=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,T,F),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function h(P){let I=r[P.id],T=P.uniforms,F=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let D=0,M=T.length;D<M;D++){let w=T[D];if(Array.isArray(w))for(let V=0,z=w.length;V<z;V++)f(w[V],D,V,F);else f(w,D,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(P,I,T,F){if(g(P,I,T,F)===!0){let D=P.__offset,M=P.value;if(Array.isArray(M)){let w=0;for(let V=0;V<M.length;V++){let z=M[V],X=A(z,!0);m(z,P.__data,w),w+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else m(M,P.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}function m(P,I,T){typeof P=="number"||typeof P=="boolean"?I[T]=P:P.isMatrix3?(I[T]=P.elements[0],I[T+1]=P.elements[1],I[T+2]=P.elements[2],I[T+3]=0,I[T+4]=P.elements[3],I[T+5]=P.elements[4],I[T+6]=P.elements[5],I[T+7]=0,I[T+8]=P.elements[6],I[T+9]=P.elements[7],I[T+10]=P.elements[8],I[T+11]=0):ArrayBuffer.isView(P)?I.set(P.subarray(0,I.length-T),T):P.toArray(I,T)}function g(P,I,T,F){let D=P.value,M=I+"_"+T;if(Array.isArray(D)){F[M]===void 0&&(F[M]=[]);let w=F[M],V=!1;for(let z=0;z<D.length;z++)_(D[z],w,z)===!0&&(V=!0);return V}return _(D,F,M)}function _(P,I,T){if(I[T]===void 0)return typeof P=="number"||typeof P=="boolean"?I[T]=P:ArrayBuffer.isView(P)?I[T]=P.slice():I[T]=P.clone(),!0;{let F=I[T];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return I[T]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(F.equals(P)===!1)return F.copy(P),!0}}return!1}function S(P){let I=P.uniforms,T=0,F=16;for(let M=0,w=I.length;M<w;M++){let V=Array.isArray(I[M])?I[M]:[I[M]];for(let z=0,X=V.length;z<X;z++){let B=V[z],ie=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(I[M])||Array.isArray(B.value),Q=T;for(let J=0,Me=ie.length;J<Me;J++){let oe=ie[J],me=A(oe,G),ye=T%F,Ze=ye%me.boundary,ct=ye+Ze;T+=Ze,ct!==0&&F-ct<me.storage&&(T+=F-ct),J===0&&(Q=T),T+=me.storage}let ne=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new ne((T-Q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Q}}let D=T%F;return D>0&&(T+=F-D),P.__size=T,P.__cache={},this}function A(P,I){let T={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(T.boundary=4,T.storage=4):P.isVector2?(T.boundary=8,T.storage=8):P.isVector3||P.isColor?(T.boundary=16,T.storage=12):P.isVector4?(T.boundary=16,T.storage=16):P.isMatrix3?(T.boundary=16,T.storage=48):P.isMatrix4?(T.boundary=16,T.storage=64):P.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(T.boundary=16,T.storage=P.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",P),I===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function y(P){let I=P.target;I.removeEventListener("dispose",y),i.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function x(){for(let P in r)i.deleteBuffer(r[P]);r={},s={}}return{bind:a,update:l,dispose:x}}var jT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function QT(){return Oi===null&&(Oi=new Hs(jT,16,16,Cr,xi),Oi.name="DFG_LUT",Oi.minFilter=mn,Oi.magFilter=mn,Oi.wrapS=ai,Oi.wrapT=ai,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var tu=class{constructor(e={}){let{canvas:t=mm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:_=Xn}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=a;let A=_,y=new Set([xl,yl,vl]),x=new Set([Xn,yi,eo,as,ml,gl]),P=new Uint32Array(4),I=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},F=null,D=null,M=[],w=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,X=!1,B=null,ie=null,G=null,Q=null;this._outputColorSpace=en;let ne=0,J=0,Me=null,oe=-1,me=null,ye=new Wt,Ze=new Wt,ct=null,ce=new ht(0),Le=0,$e=t.width,qe=t.height,Re=1,rt=null,Rt=null,Se=new Wt(0,0,$e,qe),ke=new Wt(0,0,$e,qe),pt=!1,xe=new Mr,Ce=new Xc,Ue=!1,Ye=!1,ze=new mt,_t=new W,ot=new Wt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ae(){return Me===null?Re:1}let U=n;function Oe(N,$){return t.getContext(N,$)}let be,Ke,le,et,He,tt,O,C,j,Te,pe,Ie,Fe,ue,he,Ne,H,ge,de,Be,K,Z,st;try{let N={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Mt,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),U===null){let $="webgl2";if(U=Oe($,N),U===null)throw Oe($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(N){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),gt("WebGLRenderer: "+N.message),N}function St(){be=new uw(U),be.init(),K=new $T(U,be),Ke=new Qb(U,be,e,K),le=new WT(U,be),Ke.reversedDepthBuffer&&g&&le.buffers.depth.setReversed(!0),ie=U.createFramebuffer(),G=U.createFramebuffer(),Q=U.createFramebuffer(),et=new fw(U),He=new PT,tt=new XT(U,be,le,He,Ke,K,et),O=new lw(z),C=new mS(U),Z=new Jb(U,C),j=new hw(U,C,et,Z),Te=new mw(U,j,C,Z,et),ge=new pw(U,Ke,tt),he=new ew(He),pe=new CT(z,O,be,Ke,Z,he),Ie=new ZT(z,He),Fe=new LT,ue=new BT(be),H=new Zb(z,O,le,Te,S,u),Ne=new HT(z,Te,Ke),st=new JT(U,et,Ke,le),de=new jb(U,be,et),Be=new dw(U,be,et),et.programs=pe.programs,z.capabilities=Ke,z.extensions=be,z.properties=He,z.renderLists=Fe,z.shadowMap=Ne,z.state=le,z.info=et}A!==Xn&&(V=new _w(A,t.width,t.height,l,r,s));let Ee=new dd(z,U);this.xr=Ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let N=be.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=be.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(N){N!==void 0&&(Re=N,this.setSize($e,qe,!1))},this.getSize=function(N){return N.set($e,qe)},this.setSize=function(N,$,se=!0){if(Ee.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}$e=N,qe=$,t.width=Math.floor(N*Re),t.height=Math.floor($*Re),se===!0&&(t.style.width=N+"px",t.style.height=$+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set($e*Re,qe*Re).floor()},this.setDrawingBufferSize=function(N,$,se){$e=N,qe=$,Re=se,t.width=Math.floor(N*se),t.height=Math.floor($*se),this.setViewport(0,0,N,$)},this.setEffects=function(N){if(A===Xn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let $=0;$<N.length;$++)if(N[$].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(ye)},this.getViewport=function(N){return N.copy(Se)},this.setViewport=function(N,$,se,ee){N.isVector4?Se.set(N.x,N.y,N.z,N.w):Se.set(N,$,se,ee),le.viewport(ye.copy(Se).multiplyScalar(ae()).round())},this.getScissor=function(N){return N.copy(ke)},this.setScissor=function(N,$,se,ee){N.isVector4?ke.set(N.x,N.y,N.z,N.w):ke.set(N,$,se,ee),le.scissor(Ze.copy(ke).multiplyScalar(ae()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(N){le.setScissorTest(pt=N)},this.setOpaqueSort=function(N){rt=N},this.setTransparentSort=function(N){Rt=N},this.getClearColor=function(N){return N.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(N=!0,$=!0,se=!0){let ee=0;if(N){let q=!1;if(Me!==null){let Xe=Me.texture.format;q=y.has(Xe)}if(q){let Xe=Me.texture.type,nt=x.has(Xe),We=H.getClearColor(),Je=H.getClearAlpha(),lt=We.r,vt=We.g,Ct=We.b;nt?(P[0]=lt,P[1]=vt,P[2]=Ct,P[3]=Je,U.clearBufferuiv(U.COLOR,0,P)):(I[0]=lt,I[1]=vt,I[2]=Ct,I[3]=Je,U.clearBufferiv(U.COLOR,0,I))}else ee|=U.COLOR_BUFFER_BIT}$&&(ee|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&U.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),B=N},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),H.dispose(),Fe.dispose(),ue.dispose(),tt.dispose(),He.dispose(),O.dispose(),Te.dispose(),j.dispose(),Z.dispose(),st.dispose(),pe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Nr),Ee.removeEventListener("sessionend",ps),zi.stop()};function at(N){N.preventDefault(),Bo("WebGLRenderer: Context Lost."),X=!0}function Mt(){Bo("WebGLRenderer: Context Restored."),X=!1;let N=et.autoReset,$=Ne.enabled,se=Ne.autoUpdate,ee=Ne.needsUpdate,q=Ne.type;St(),et.autoReset=N,Ne.enabled=$,Ne.autoUpdate=se,Ne.needsUpdate=ee,Ne.type=q}function Ve(N){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ut(N){let $=N.target;$.removeEventListener("dispose",Ut),un($)}function un(N){wi(N),He.remove(N)}function wi(N){let $=He.get(N).programs;$!==void 0&&($.forEach(function(se){pe.releaseProgram(se)}),N.isShaderMaterial&&pe.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,se,ee,q,Xe){$===null&&($=xt);let nt=q.isMesh&&q.matrixWorld.determinantAffine()<0,We=hr(N,$,se,ee,q);le.setMaterial(ee,nt);let Je=se.index,lt=1;if(ee.wireframe===!0){if(Je=j.getWireframeAttribute(se),Je===void 0)return;lt=2}let vt=se.drawRange,Ct=se.attributes.position,it=vt.start*lt,Pt=(vt.start+vt.count)*lt;Xe!==null&&(it=Math.max(it,Xe.start*lt),Pt=Math.min(Pt,(Xe.start+Xe.count)*lt)),Je!==null?(it=Math.max(it,0),Pt=Math.min(Pt,Je.count)):Ct!=null&&(it=Math.max(it,0),Pt=Math.min(Pt,Ct.count));let Qt=Pt-it;if(Qt<0||Qt===1/0)return;Z.setup(q,ee,We,se,Je);let E,ft=de;if(Je!==null&&(E=C.get(Je),ft=Be,ft.setIndex(E)),q.isMesh)ee.wireframe===!0?(le.setLineWidth(ee.wireframeLinewidth*ae()),ft.setMode(U.LINES)):ft.setMode(U.TRIANGLES);else if(q.isLine){let Sn=ee.linewidth;Sn===void 0&&(Sn=1),le.setLineWidth(Sn*ae()),q.isLineSegments?ft.setMode(U.LINES):q.isLineLoop?ft.setMode(U.LINE_LOOP):ft.setMode(U.LINE_STRIP)}else q.isPoints?ft.setMode(U.POINTS):q.isSprite&&ft.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(be.get("WEBGL_multi_draw"))ft.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Sn=q._multiDrawStarts,Qe=q._multiDrawCounts,an=q._multiDrawCount,Ot=Je?C.get(Je).bytesPerElement:1,Gi=He.get(ee).currentProgram.getUniforms();for(let Mn=0;Mn<an;Mn++)Gi.setValue(U,"_gl_DrawID",Mn),ft.render(Sn[Mn]/Ot,Qe[Mn])}else if(q.isInstancedMesh)ft.renderInstances(it,Qt,q.count);else if(se.isInstancedBufferGeometry){let Sn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Qe=Math.min(se.instanceCount,Sn);ft.renderInstances(it,Qt,Qe)}else ft.render(it,Qt)};function ri(N,$,se,ee){B!==null&&N.isNodeMaterial&&B.setObject(ee,N),Ue===!0&&he.setState(N,se,!1),N.transparent===!0&&N.side===kn&&N.forceSinglePass===!1?(N.side=vn,N.needsUpdate=!0,Dr(N,$,ee),N.side=Fi,N.needsUpdate=!0,Dr(N,$,ee),N.side=kn):Dr(N,$,ee)}this.compile=function(N,$,se=null){se===null&&(se=N),B!==null&&B.renderStart(N,$,se),D=ue.get(se),D.init($),w.push(D),se.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(D.pushLight(q),q.castShadow&&D.pushShadow(q))}),N!==se&&N.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(D.pushLight(q),q.castShadow&&D.pushShadow(q))}),D.setupLights(),B!==null&&B.updateLights(D.state.lightsArray),Ye=this.localClippingEnabled,Ue=he.init(this.clippingPlanes,Ye),Ue===!0&&he.setGlobalState(this.clippingPlanes,$),B!==null&&Ne.render(D.state.shadowsArray,se,$);let ee=new Set;return N.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Xe=q.material;if(Xe)if(Array.isArray(Xe))for(let nt=0;nt<Xe.length;nt++){let We=Xe[nt];ri(We,se,$,q),ee.add(We)}else ri(Xe,se,$,q),ee.add(Xe)}),D=w.pop(),B!==null&&B.renderEnd(),ee},this.compileAsync=function(N,$,se=null){let ee=this.compile(N,$,se);return new Promise(q=>{function Xe(){if(ee.forEach(function(nt){let Je=He.get(nt).currentProgram;(Je===void 0||Je.isReady())&&ee.delete(nt)}),ee.size===0){q(N);return}setTimeout(Xe,10)}be.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let fo=null;function fs(N){fo&&fo(N)}function Nr(){zi.stop()}function ps(){zi.start()}let zi=new Ym;zi.setAnimationLoop(fs),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(N){fo=N,Ee.setAnimationLoop(N),N===null?zi.stop():zi.start()},Ee.addEventListener("sessionstart",Nr),Ee.addEventListener("sessionend",ps),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;B!==null&&B.renderStart(N,$);let se=Ee.enabled===!0&&Ee.isPresenting===!0,ee=V!==null&&(Me===null||se)&&V.begin(z,Me);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera($),$=Ee.getCamera()),N.isScene===!0&&N.onBeforeRender(z,N,$,Me),D=ue.get(N,w.length),D.init($),D.state.textureUnits=tt.getTextureUnits(),w.push(D),ze.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Ce.setFromArrayCamera($):xe.setFromProjectionMatrix(ze,ci,$.reversedDepth),Ye=this.localClippingEnabled,Ue=he.init(this.clippingPlanes,Ye),F=Fe.get(N,M.length),F.init(),M.push(F),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let nt=z.xr.getDepthSensingMesh();nt!==null&&po(nt,$,-1/0,z.sortObjects)}po(N,$,0,z.sortObjects),F.finish(),B!==null&&B.updateLights(D.state.lightsArray),z.sortObjects===!0&&F.sort(rt,Rt),re=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,re&&H.addToRenderList(F,N),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&he.beginShadows();let q=D.state.shadowsArray;if(Ne.render(q,N,$),Ue===!0&&he.endShadows(),(ee&&V.hasRenderPass())===!1){let nt=F.opaque,We=F.transmissive;if(D.setupLights(),$.isArrayCamera){let Je=$.cameras;if(We.length>0)for(let lt=0,vt=Je.length;lt<vt;lt++){let Ct=Je[lt];mo(nt,We,N,Ct)}re&&H.render(N);for(let lt=0,vt=Je.length;lt<vt;lt++){let Ct=Je[lt];Ga(F,N,Ct,Ct.viewport)}}else We.length>0&&mo(nt,We,N,$),re&&H.render(N),Ga(F,N,$)}Me!==null&&J===0&&(tt.updateMultisampleRenderTarget(Me),tt.updateRenderTargetMipmap(Me)),ee&&V.end(z),N.isScene===!0&&N.onAfterRender(z,N,$),Z.resetDefaultState(),oe=-1,me=null,w.pop(),w.length>0?(D=w[w.length-1],tt.setTextureUnits(D.state.textureUnits),Ue===!0&&he.setGlobalState(z.clippingPlanes,D.state.camera)):D=null,M.pop(),M.length>0?F=M[M.length-1]:F=null,B!==null&&B.renderEnd()};function po(N,$,se,ee){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)se=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)D.pushLight(N),N.castShadow&&D.pushShadow(N);else if(N.isSprite){let nt=$.isArrayCamera?Ce:xe;if(!N.frustumCulled||N.intersectsFrustum(nt)){ee&&ot.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ze);let We=Te.update(N),Je=N.material;Je.visible&&F.push(N,We,Je,se,ot.z,null,$)}}else if(N.isMesh||N.isLine||N.isPoints){let nt=$.isArrayCamera?Ce:xe;if(!N.frustumCulled||N.intersectsFrustum(nt)){let We=Te.update(N),Je=N.material;if(ee&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ot.copy(N.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),ot.copy(We.boundingSphere.center)),ot.applyMatrix4(N.matrixWorld).applyMatrix4(ze)),Array.isArray(Je)){let lt=We.groups;for(let vt=0,Ct=lt.length;vt<Ct;vt++){let it=lt[vt],Pt=Je[it.materialIndex];Pt&&Pt.visible&&F.push(N,We,Pt,se,ot.z,it,$)}}else Je.visible&&F.push(N,We,Je,se,ot.z,null,$)}}}let Xe=N.children;for(let nt=0,We=Xe.length;nt<We;nt++)po(Xe[nt],$,se,ee)}function Ga(N,$,se,ee){let{opaque:q,transmissive:Xe,transparent:nt}=N;D.setupLightsView(se),Ue===!0&&he.setGlobalState(z.clippingPlanes,se),ee&&le.viewport(ye.copy(ee)),q.length>0&&ms(q,$,se),Xe.length>0&&ms(Xe,$,se),nt.length>0&&ms(nt,$,se),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function mo(N,$,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[ee.id]===void 0){let it=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[ee.id]=new Kn(1,1,{generateMipmaps:!0,type:it?xi:Xn,minFilter:ui,samples:Math.max(4,Ke.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Xe=D.state.transmissionRenderTarget[ee.id],nt=ee.viewport||ye;Xe.setSize(nt.z*z.transmissionResolutionScale,nt.w*z.transmissionResolutionScale);let We=z.getRenderTarget(),Je=z.getActiveCubeFace(),lt=z.getActiveMipmapLevel();z.setRenderTarget(Xe),z.getClearColor(ce),Le=z.getClearAlpha(),Le<1&&z.setClearColor(16777215,.5),z.clear(),re&&H.render(se);let vt=z.toneMapping;z.toneMapping=Ui;let Ct=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),D.setupLightsView(ee),Ue===!0&&he.setGlobalState(z.clippingPlanes,ee),ms(N,se,ee),tt.updateMultisampleRenderTarget(Xe),tt.updateRenderTargetMipmap(Xe),be.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Pt=0,Qt=$.length;Pt<Qt;Pt++){let E=$[Pt],{object:ft,geometry:Sn,material:Qe,group:an}=E;if(Qe.side===kn&&ft.layers.test(ee.layers)){let Ot=Qe.side;Qe.side=vn,Qe.needsUpdate=!0,Va(ft,se,ee,Sn,Qe,an),Qe.side=Ot,Qe.needsUpdate=!0,it=!0}}it===!0&&(tt.updateMultisampleRenderTarget(Xe),tt.updateRenderTargetMipmap(Xe))}z.setRenderTarget(We,Je,lt),z.setClearColor(ce,Le),Ct!==void 0&&(ee.viewport=Ct),z.toneMapping=vt}function ms(N,$,se){let ee=$.isScene===!0?$.overrideMaterial:null;for(let q=0,Xe=N.length;q<Xe;q++){let nt=N[q],{object:We,geometry:Je,group:lt}=nt,vt=nt.material;vt.allowOverride===!0&&ee!==null&&(vt=ee),We.layers.test(se.layers)&&Va(We,$,se,Je,vt,lt)}}function Va(N,$,se,ee,q,Xe){B!==null&&q.isNodeMaterial&&B.setObject(N,q),N.onBeforeRender(z,$,se,ee,q,Xe),N.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),q.onBeforeRender(z,$,se,ee,N,Xe),q.transparent===!0&&q.side===kn&&q.forceSinglePass===!1?(q.side=vn,q.needsUpdate=!0,z.renderBufferDirect(se,$,ee,q,N,Xe),q.side=Fi,q.needsUpdate=!0,z.renderBufferDirect(se,$,ee,q,N,Xe),q.side=kn):z.renderBufferDirect(se,$,ee,q,N,Xe),N.onAfterRender(z,$,se,ee,q,Xe)}function Ha(N){let $=0;for(let se of N)se.texture!==null&&$++;return $}function Dr(N,$,se){$.isScene!==!0&&($=xt);let ee=He.get(N),q=D.state.lights,Xe=D.state.shadowsArray,nt=q.state.version,We=pe.getParameters(N,q.state,Xe,$,se,D.state.lightProbeGridArray),Je=pe.getProgramCacheKey(We),lt=ee.programs;ee.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?$.environment:null,ee.fog=$.fog;let vt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ee.envMap=O.get(N.envMap||ee.environment,vt),ee.envMapRotation=ee.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,lt===void 0&&(N.addEventListener("dispose",Ut),lt=new Map,ee.programs=lt,ee.programVariants=new Map);let Ct=lt.get(Je);if(Ct!==void 0){if(ee.currentProgram===Ct&&ee.lightsStateVersion===nt)return go(N,We),Ct}else We.uniforms=pe.getUniforms(N),B!==null&&N.isNodeMaterial&&B.build(N,se,We),N.onBeforeCompile(We,z),Ct=pe.acquireProgram(We,Je),lt.set(Je,Ct),ee.uniforms=We.uniforms;let it=ee.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(it.clippingPlanes=he.uniform),go(N,We),ee.needsLights=dr(N),ee.lightsStateVersion=nt,ee.needsLights&&(it.ambientLightColor.value=q.state.ambient,it.lightProbe.value=q.state.probe,it.sunLights.value=q.state.sun,it.sunLightShadows.value=q.state.sunShadow,it.directionalLights.value=q.state.directional,it.directionalLightShadows.value=q.state.directionalShadow,it.spotLights.value=q.state.spot,it.spotLightShadows.value=q.state.spotShadow,it.rectAreaLights.value=q.state.rectArea,it.ltc_1.value=q.state.rectAreaLTC1,it.ltc_2.value=q.state.rectAreaLTC2,it.pointLights.value=q.state.point,it.pointLightShadows.value=q.state.pointShadow,it.hemisphereLights.value=q.state.hemi,it.sunShadowMatrix.value=q.state.sunShadowMatrix,it.sunShadowCascade.value=q.state.sunShadowCascade,it.directionalShadowMatrix.value=q.state.directionalShadowMatrix,it.spotLightMatrix.value=q.state.spotLightMatrix,it.spotLightMap.value=q.state.spotLightMap,it.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.numLightProbeGrids=Ha(D.state.lightProbeGridArray),ee.currentProgram=Ct,ee.uniformsList=null,Ct}function zt(N,$,se,ee,q){let Xe=He.get(N),nt=Xe.currentProgram.id+","+ee+","+q,We=Xe.programVariants.get(nt);return We===void 0?(We=Dr(N,$,se),Xe.programVariants.set(nt,We)):(Xe.currentProgram=We,Xe.uniformsList=null,Xe.outputColorSpace=ee,Xe.toneMapping=q),We}function Wa(N){if(N.uniformsList===null){let $=N.currentProgram.getUniforms();N.uniformsList=no.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function go(N,$){let se=He.get(N);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function hr(N,$,se,ee,q){$.isScene!==!0&&($=xt),tt.resetTextureUnits();let Xe=$.fog,nt=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?$.environment:null,We=Me===null?z.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Et.workingColorSpace,Je=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,lt=O.get(ee.envMap||nt,Je),vt=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ct=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),it=!!se.morphAttributes.position,Pt=!!se.morphAttributes.normal,Qt=!!se.morphAttributes.color,E=Ui;ee.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(E=z.toneMapping);let ft=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Sn=ft!==void 0?ft.length:0,Qe=He.get(ee),an=D.state.lights;if(Ue===!0&&(Ye===!0||N!==me)){let Gt=N===me&&ee.id===oe;he.setState(ee,N,Gt)}let Ot=!1,Gi=!1;ee.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==an.state.version||q.isBatchedMesh&&Qe.batching===!1||!q.isBatchedMesh&&Qe.batching===!0||q.isBatchedMesh&&Qe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Qe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Qe.instancing===!1||!q.isInstancedMesh&&Qe.instancing===!0||q.isSkinnedMesh&&Qe.skinning===!1||!q.isSkinnedMesh&&Qe.skinning===!0||q.isInstancedMesh&&Qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Qe.instancingMorph===!1&&q.morphTexture!==null||Qe.envMap!==lt||ee.fog===!0&&Qe.fog!==Xe||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==he.numPlanes||Qe.numIntersection!==he.numIntersection)||Qe.vertexAlphas!==vt||Qe.vertexTangents!==Ct||Qe.morphTargets!==it||Qe.morphNormals!==Pt||Qe.morphColors!==Qt||Qe.morphTargetsCount!==Sn||Qe.numLightProbeGrids!==Ha(D.state.lightProbeGridArray)?Ot=!0:(Qe.outputColorSpace!==We||Qe.toneMapping!==E)&&(Gi=!0):(Ot=!0,Qe.__version=ee.version);let Mn=Qe.currentProgram;(Ot===!0||Gi===!0)&&(Mn=Gi===!0?zt(ee,$,q,We,E):Dr(ee,$,q),B&&ee.isNodeMaterial&&B.onUpdateProgram(ee,Mn,Qe));let gs=!1,Ti=!1,Vi=!1,Dt=Mn.getUniforms(),fn=Qe.uniforms;if(le.useProgram(Mn.program)&&(gs=!0,Ti=!0,Vi=!0),ee.id!==oe&&(oe=ee.id,Ti=!0),gs||me!==N){le.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Dt.setValue(U,"projectionMatrix",N.projectionMatrix),Dt.setValue(U,"viewMatrix",N.matrixWorldInverse);let Yt=Dt.map.cameraPosition;Yt!==void 0&&Yt.setValue(U,_t.setFromMatrixPosition(N.matrixWorld)),Ke.logarithmicDepthBuffer&&Dt.setValue(U,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Dt.setValue(U,"isOrthographic",N.isOrthographicCamera===!0),me!==N&&(me=N,Ti=!0,Vi=!0)}if(Qe.needsLights&&(an.state.sunShadowMap.length>0&&Dt.setValue(U,"sunShadowMap",an.state.sunShadowMap,tt),an.state.directionalShadowMap.length>0&&Dt.setValue(U,"directionalShadowMap",an.state.directionalShadowMap,tt),an.state.spotShadowMap.length>0&&Dt.setValue(U,"spotShadowMap",an.state.spotShadowMap,tt),an.state.pointShadowMap.length>0&&Dt.setValue(U,"pointShadowMap",an.state.pointShadowMap,tt)),q.isSkinnedMesh){Dt.setOptional(U,q,"bindMatrix"),Dt.setOptional(U,q,"bindMatrixInverse");let Gt=q.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Dt.setValue(U,"boneTexture",Gt.boneTexture,tt))}q.isBatchedMesh&&(Dt.setOptional(U,q,"batchingTexture"),Dt.setValue(U,"batchingTexture",q._matricesTexture,tt),Dt.setOptional(U,q,"batchingIdTexture"),Dt.setValue(U,"batchingIdTexture",q._indirectTexture,tt),Dt.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Dt.setValue(U,"batchingColorTexture",q._colorsTexture,tt));let Bt=se.morphAttributes;if((Bt.position!==void 0||Bt.normal!==void 0||Bt.color!==void 0)&&ge.update(q,se,Mn),(Ti||Qe.receiveShadow!==q.receiveShadow)&&(Qe.receiveShadow=q.receiveShadow,Dt.setValue(U,"receiveShadow",q.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&$.environment!==null&&(fn.envMapIntensity.value=$.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=QT()),Ti){if(Dt.setValue(U,"toneMappingExposure",z.toneMappingExposure),Qe.needsLights&&_o(fn,Vi),Xe&&ee.fog===!0&&Ie.refreshFogUniforms(fn,Xe),Ie.refreshMaterialUniforms(fn,ee,Re,qe,D.state.transmissionRenderTarget[N.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let Gt=T,Yt=0;for(let zn of D.state.lightProbeGridArray)zn.texture!==null&&(Gt.textures[Yt]=zn.texture,Gt.min[Yt]=zn.boundingBox.min,Gt.max[Yt]=zn.boundingBox.max,Gt.resolution[Yt]=zn.resolution,Yt++);for(let zn in Gt)Gt[zn].length=Yt;fn.probesSH.value=Gt.textures,fn.probesMin.value=Gt.min,fn.probesMax.value=Gt.max,fn.probesResolution.value=Gt.resolution}no.upload(U,Wa(Qe),fn,tt)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(no.upload(U,Wa(Qe),fn,tt),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Dt.setValue(U,"center",q.center),Dt.setValue(U,"modelViewMatrix",q.modelViewMatrix),Dt.setValue(U,"normalMatrix",q.normalMatrix),Dt.setValue(U,"modelMatrix",q.matrixWorld),ee.uniformsGroups!==void 0){let Gt=ee.uniformsGroups;for(let Yt=0,zn=Gt.length;Yt<zn;Yt++){let fr=Gt[Yt];st.update(fr,Mn),st.bind(fr,Mn)}}return Mn}function _o(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.sunLights.needsUpdate=$,N.sunLightShadows.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function dr(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return Me},this.setRenderTargetTextures=function(N,$,se){let ee=He.get(N);ee.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),He.get(N.texture).__webglTexture=$,He.get(N.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,$){let se=He.get(N);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(N,$=0,se=0){Me=N,ne=$,J=se;let ee=null,q=!1,Xe=!1;if(N){let We=He.get(N);if(We.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(U.FRAMEBUFFER,We.__webglFramebuffer),ye.copy(N.viewport),Ze.copy(N.scissor),ct=N.scissorTest,le.viewport(ye),le.scissor(Ze),le.setScissorTest(ct),oe=-1;return}else if(We.__webglFramebuffer===void 0)tt.setupRenderTarget(N);else if(We.__hasExternalTextures)tt.rebindTextures(N,He.get(N.texture).__webglTexture,He.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let vt=N.depthTexture;if(We.__boundDepthTexture!==vt){if(vt!==null&&He.has(vt)&&(N.width!==vt.image.width||N.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(N)}}let Je=N.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Xe=!0);let lt=He.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(lt[$])?ee=lt[$][se]:ee=lt[$],q=!0):N.samples>0&&tt.useMultisampledRTT(N)===!1?ee=He.get(N).__webglMultisampledFramebuffer:Array.isArray(lt)?ee=lt[se]:ee=lt,ye.copy(N.viewport),Ze.copy(N.scissor),ct=N.scissorTest}else ye.copy(Se).multiplyScalar(Re).floor(),Ze.copy(ke).multiplyScalar(Re).floor(),ct=pt;if(se!==0&&(ee=ie),le.bindFramebuffer(U.FRAMEBUFFER,ee)&&le.drawBuffers(N,ee),le.viewport(ye),le.scissor(Ze),le.setScissorTest(ct),q){let We=He.get(N.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+$,We.__webglTexture,se)}else if(Xe){let We=$;for(let Je=0;Je<N.textures.length;Je++){let lt=He.get(N.textures[Je]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Je,lt.__webglTexture,se,We)}}else if(N!==null&&se!==0){let We=He.get(N.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,We.__webglTexture,se)}oe=-1};function vo(N){let $=He.get(N);return($.__readFormat!==N.format||$.__readType!==N.type)&&($.__readFormat=N.format,$.__readType=N.type,$.__formatReadable=Ke.textureFormatReadable(N.format),$.__typeReadable=Ke.textureTypeReadable(N.type)),$}this.readRenderTargetPixels=function(N,$,se,ee,q,Xe,nt,We=0){if(!(N&&N.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=He.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&nt!==void 0&&(Je=Je[nt],Array.isArray(Je)&&(Je=Je[0])),Je){le.bindFramebuffer(U.FRAMEBUFFER,Je);try{let lt=N.textures[We],vt=lt.format,Ct=lt.type;N.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+We);let it=vo(lt);if(it.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-ee&&se>=0&&se<=N.height-q&&U.readPixels($,se,ee,q,K.convert(vt),K.convert(Ct),Xe)}finally{let lt=Me!==null?He.get(Me).__webglFramebuffer:null;le.bindFramebuffer(U.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(N,$,se,ee,q,Xe,nt,We=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=He.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&nt!==void 0&&(Je=Je[nt],Array.isArray(Je)&&(Je=Je[0])),Je)if($>=0&&$<=N.width-ee&&se>=0&&se<=N.height-q){le.bindFramebuffer(U.FRAMEBUFFER,Je);let lt=N.textures[We],vt=lt.format,Ct=lt.type;N.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+We);let it=vo(lt);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.bufferData(U.PIXEL_PACK_BUFFER,Xe.byteLength,U.STREAM_READ),U.readPixels($,se,ee,q,K.convert(vt),K.convert(Ct),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Qt=Me!==null?He.get(Me).__webglFramebuffer:null;le.bindFramebuffer(U.FRAMEBUFFER,Qt);let E=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await _m(U,E,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Xe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Pt),U.deleteSync(E),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,$=null,se=0){let ee=Math.pow(2,-se),q=Math.floor(N.image.width*ee),Xe=Math.floor(N.image.height*ee),nt=$!==null?$.x:0,We=$!==null?$.y:0;tt.setTexture2D(N,0),U.copyTexSubImage2D(U.TEXTURE_2D,se,0,0,nt,We,q,Xe),le.unbindTexture()},this.copyTextureToTexture=function(N,$,se=null,ee=null,q=0,Xe=0){let nt,We,Je,lt,vt,Ct,it,Pt,Qt,E=N.isCompressedTexture?N.mipmaps[Xe]:N.image;if(se!==null)nt=se.max.x-se.min.x,We=se.max.y-se.min.y,Je=se.isBox3?se.max.z-se.min.z:1,lt=se.min.x,vt=se.min.y,Ct=se.isBox3?se.min.z:0;else{let Dt=Math.pow(2,-q);nt=Math.floor(E.width*Dt),We=Math.floor(E.height*Dt),N.isDataArrayTexture?Je=E.depth:N.isData3DTexture?Je=Math.floor(E.depth*Dt):Je=1,lt=0,vt=0,Ct=0}ee!==null?(it=ee.x,Pt=ee.y,Qt=ee.z):(it=0,Pt=0,Qt=0);let ft=K.convert($.format),Sn=K.convert($.type),Qe;$.isData3DTexture?(tt.setTexture3D($,0),Qe=U.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(tt.setTexture2DArray($,0),Qe=U.TEXTURE_2D_ARRAY):(tt.setTexture2D($,0),Qe=U.TEXTURE_2D),le.activeTexture(U.TEXTURE0),le.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,$.flipY),le.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),le.pixelStorei(U.UNPACK_ALIGNMENT,$.unpackAlignment);let an=le.getParameter(U.UNPACK_ROW_LENGTH),Ot=le.getParameter(U.UNPACK_IMAGE_HEIGHT),Gi=le.getParameter(U.UNPACK_SKIP_PIXELS),Mn=le.getParameter(U.UNPACK_SKIP_ROWS),gs=le.getParameter(U.UNPACK_SKIP_IMAGES);le.pixelStorei(U.UNPACK_ROW_LENGTH,E.width),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,E.height),le.pixelStorei(U.UNPACK_SKIP_PIXELS,lt),le.pixelStorei(U.UNPACK_SKIP_ROWS,vt),le.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct);let Ti=N.isDataArrayTexture||N.isData3DTexture,Vi=$.isDataArrayTexture||$.isData3DTexture;if(N.isDepthTexture){let Dt=He.get(N),fn=He.get($),Bt=He.get(Dt.__renderTarget),Gt=He.get(fn.__renderTarget);le.bindFramebuffer(U.READ_FRAMEBUFFER,Bt.__webglFramebuffer),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Yt=0;Yt<Je;Yt++)Ti&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(N).__webglTexture,q,Ct+Yt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get($).__webglTexture,Xe,Qt+Yt)),U.blitFramebuffer(lt,vt,lt+nt,vt+We,it,Pt,it+nt,Pt+We,U.DEPTH_BUFFER_BIT,U.NEAREST);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||N.isRenderTargetTexture||He.has(N)){let Dt=He.get(N),fn=He.get($);le.bindFramebuffer(U.READ_FRAMEBUFFER,G),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,Q);for(let Bt=0;Bt<Je;Bt++)Ti?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.__webglTexture,q,Ct+Bt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dt.__webglTexture,q),Vi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,Xe,Qt+Bt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,Xe),q!==0?U.blitFramebuffer(lt,vt,lt+nt,vt+We,it,Pt,it+nt,Pt+We,U.COLOR_BUFFER_BIT,U.NEAREST):Vi?U.copyTexSubImage3D(Qe,Xe,it,Pt,Qt+Bt,lt,vt,nt,We):U.copyTexSubImage2D(Qe,Xe,it,Pt,lt,vt,nt,We);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Vi?N.isDataTexture||N.isData3DTexture?U.texSubImage3D(Qe,Xe,it,Pt,Qt,nt,We,Je,ft,Sn,E.data):$.isCompressedArrayTexture?U.compressedTexSubImage3D(Qe,Xe,it,Pt,Qt,nt,We,Je,ft,E.data):U.texSubImage3D(Qe,Xe,it,Pt,Qt,nt,We,Je,ft,Sn,E):N.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Xe,it,Pt,nt,We,ft,Sn,E.data):N.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Xe,it,Pt,E.width,E.height,ft,E.data):U.texSubImage2D(U.TEXTURE_2D,Xe,it,Pt,nt,We,ft,Sn,E);le.pixelStorei(U.UNPACK_ROW_LENGTH,an),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ot),le.pixelStorei(U.UNPACK_SKIP_PIXELS,Gi),le.pixelStorei(U.UNPACK_SKIP_ROWS,Mn),le.pixelStorei(U.UNPACK_SKIP_IMAGES,gs),Xe===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&U.generateMipmap(Qe),le.unbindTexture()},this.initRenderTarget=function(N){He.get(N).__webglFramebuffer===void 0&&tt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?tt.setTextureCube(N,0):N.isData3DTexture?tt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?tt.setTexture2DArray(N,0):tt.setTexture2D(N,0),le.unbindTexture()},this.resetState=function(){ne=0,J=0,Me=null,le.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Ht={body:[.29,.115,.035],mass:2.6,battery:2.8,hipX:[.24,0,-.24],hipY:[.15,.178,.15],legR:.1,legW:.014,legMass:.14,legSegs:6,torque:11,kp:34,kv:1.1},cr=["LF","LM","LB","RF","RM","RB"],sg=[0,1,0,1,0,1];function e1(i){let e=i>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Cn=i=>(+i).toFixed(4);function t1(i=Ht.legSegs){let e=[];for(let t=0;t<=i;t++){let n=Math.PI*t/i;e.push([-Ht.legR*Math.sin(n),-Ht.legR+Ht.legR*Math.cos(n)])}return e}function n1({x:i=0,y:e=0,z:t=.24,yaw:n=0,pitch:r=0,load:s=0,tail:a=!0}={}){let l=Math.cos(n/2),u=Math.sin(n/2),h=Math.cos(r/2),f=Math.sin(r/2),m=[l*h,-u*f,l*f,u*h].map(Cn).join(" "),g=t1(),_="";cr.forEach((A,y)=>{let x=y<3?1:-1,P=y%3,I="";for(let T=0;T<g.length-1;T++)I+=`<geom class="leg" fromto="${Cn(g[T][0])} 0 ${Cn(g[T][1])} ${Cn(g[T+1][0])} 0 ${Cn(g[T+1][1])}"/>`;_+=`<body name="leg${A}" pos="${Cn(Ht.hipX[P])} ${Cn(x*Ht.hipY[P])} 0"><joint name="j${A}" class="hip"/>${I}</body>`});let S=`<body name="arm" pos="0.03 0 0.07"><joint name="jArm" axis="0 1 0" damping="1.2" armature="0.02"/>
   <geom class="rod" fromto="0 0.113 0 0.33 0.113 0"/><geom class="rod" fromto="0 -0.113 0 0.33 -0.113 0"/>
   <body name="pan" pos="0.33 0 0"><joint name="jPan" axis="0 1 0" damping="0.35" armature="0.006"/>
    <geom class="pan" type="box" pos="0.055 0 -0.062" size="0.085 0.12 0.004" mass="${Cn(.07+s)}"/>
    <geom class="pan" type="box" pos="-0.034 0 -0.012" size="0.004 0.12 0.054"/>
    <geom class="pan" type="box" pos="0.04 0.12 -0.014" size="0.074 0.004 0.052"/>
    <geom class="pan" type="box" pos="0.04 -0.12 -0.014" size="0.074 0.004 0.052"/>
   </body></body>`;return`<body name="robot" pos="${Cn(i)} ${Cn(e)} ${Cn(t)}" quat="${m}"><freejoint name="root"/>
   <geom name="shell" type="box" size="${Ht.body.join(" ")}" mass="${Ht.mass}" friction="0.35 0.01 0.001"/>
   <geom name="battery" type="box" pos="0.07 0 -0.03" size="0.11 0.07 0.022" mass="${Ht.battery}" contype="0" conaffinity="0"/>
   <body name="tail" pos="-0.28 0 0"><joint name="jTail" axis="0 1 0" stiffness="9" damping="0.5" springref="-0.12" range="-0.9 0.7" limited="true" armature="0.004"/>
    <geom name="tail" type="capsule" fromto="0 0 0 -0.34 0 -0.03" size="0.012" mass="${a?.12:.004}" contype="${a?2:0}" conaffinity="${a?1:0}" friction="0.25 0.01 0.0005"/></body>
   ${_}${S}</body>`}function og(i,e,t,n,r=7,s=.1){let a=e1(r),l="";for(let u=0;u<i;u++){let h=.023+a()*.01;l+=`<body name="clod${u}" pos="${Cn(e+(a()-.5)*2*s)} ${Cn(t+(a()-.5)*2*s)} ${Cn(n+u*.014)}"><freejoint/>
     <geom class="clod" type="ellipsoid" size="${Cn(h*1.15)} ${Cn(h)} ${Cn(h*.85)}"/></body>`}return l}function ag({world:i,robot:e={},clods:t="",mu:n=.9,dt:r=.004}){let s=cr.map(a=>`<position name="a${a}" joint="j${a}" kp="${Ht.kp}" kv="${Ht.kv}" forcerange="-${Ht.torque} ${Ht.torque}"/>`).join("")+'<position name="aArm" joint="jArm" kp="42" kv="4" forcerange="-16 16"/><position name="aPan" joint="jPan" kp="12" kv="0.8" forcerange="-5 5"/>';return`<mujoco model="mitti"><compiler angle="radian" autolimits="true"/>
  <option timestep="${r}" integrator="implicitfast" cone="pyramidal" iterations="12" ls_iterations="8"/>
  <size memory="24M"/>
  <default>
    <geom friction="${n} 0.01 0.0005" solref="0.012 1" condim="3"/>
    <default class="stone"><geom contype="1" conaffinity="6"/></default>
    <default class="hip"><joint axis="0 1 0" damping="0.12" armature="0.012"/></default>
    <default class="leg"><geom type="capsule" size="${Ht.legW}" mass="${Ht.legMass/Ht.legSegs}" contype="2" conaffinity="1" friction="${n*1.15} 0.01 0.0005"/></default>
    <default class="rod"><geom type="capsule" size="0.007" mass="0.06" contype="0" conaffinity="0"/></default>
    <default class="pan"><geom mass="0.07" contype="4" conaffinity="5" friction="0.5 0.01 0.0005"/></default>
    <default class="clod"><geom density="1100" contype="12" conaffinity="7" friction="0.9 0.02 0.004" solref="0.016 1"/></default>
  </default>
  <worldbody>${i}${n1(e)}${t}</worldbody>
  <actuator>${s}</actuator></mujoco>`}var rn=i=>(+i).toFixed(4),Ge={n:26,rise:.14,run:.3,width:1.7,top:4.2,bottom:3.4,seed:11};Ge.depth=Ge.n*Ge.rise;Ge.xb=(Ge.n-1)*Ge.run;Ge.pile=Ge.xb+2.15;Ge.dump=-2.35;Ge.clods=30;var i1=i=>{let e=Math.sin(i*127.1+Ge.seed*311.7)*43758.5453;return e-Math.floor(e)},Ca=i=>i<0?0:-(i+1)*Ge.rise+(i<Ge.n-1?(i1(i)-.5)*.014:0),fd=i=>i<0?0:Ca(Math.min(Ge.n-1,Math.floor(i/Ge.run)));function cg(){let i=`<geom class="stone" type="box" pos="${rn(-Ge.top/2)} 0 ${rn(-Ge.depth/2-.3)}" size="${rn(Ge.top/2)} ${rn(Ge.width/2)} ${rn(Ge.depth/2+.3)}"/>`,e=-Ge.depth-.6;for(let s=0;s<Ge.n;s++){let a=Ca(s),l=s===Ge.n-1?Ge.bottom:Ge.run,u=s*Ge.run+l/2;i+=`<geom class="stone" type="box" pos="${rn(u)} 0 ${rn((a+e)/2)}" size="${rn(l/2)} ${rn(Ge.width/2)} ${rn((a-e)/2)}"/>`}let t=Ge.top+Ge.xb+Ge.bottom,n=Ge.depth+1.4;for(let s of[-1,1])i+=`<geom class="stone" type="box" pos="${rn(-Ge.top+t/2)} ${rn(s*(Ge.width/2+.1))} ${rn(.8-n/2)}" size="${rn(t/2)} .1 ${rn(n/2)}"/>`;let r=-Ge.depth;i+=`<geom class="stone" type="box" pos="${rn(Ge.pile+.8)} 0 ${rn(r+.2)}" size=".5 ${rn(Ge.width/2)} .2"/>`;for(let s of[-1,1])i+=`<geom class="stone" type="box" contype="0" conaffinity="8" pos="${rn(Ge.pile+.02)} ${rn(s*.5)} ${rn(r+.06)}" size=".30 .35 .09"/>`;return i+=`<geom class="stone" type="box" pos="${rn(-Ge.top-.05)} 0 .2" size=".05 ${rn(Ge.width/2)} .25"/>`,i}var lg=(i=Ge.clods)=>og(i,Ge.pile+.05,0,-Ge.depth+.05,3,.1);var ug=[["period",.5,2.2],["duty",.35,.8],["sweep",.5,2.6],["centre",-.9,.9],["mid",-.6,.6],["rear",-.6,.6],["split",-.1,1.1],["rearCentre",-.8,.8],["midCentre",-.8,.8],["tilt",-2,2],["wait",0,3],["steer",0,2.5],["level",-1,1],["carry",-2.75,-.35],["curl",.4,1.3]],wR=ug.length,ou=i=>{let e={};return ug.forEach(([t,n,r],s)=>{e[t]=n+(r-n)/(1+Math.exp(-i[s]))}),e};var ls={period:.7,duty:.55,sweep:1.1,centre:0,mid:0,rear:0,split:.5,rearCentre:0,midCentre:0,tilt:0,wait:.5,steer:.8,level:0,carry:-1.5,curl:.85},Pa=Math.PI*2,ru=(i,e,t)=>i<e?e:i>t?t:i,su=class{constructor(){this.t=0,this.out=new Float64Array(6),this.q0=null}reset(e){this.t=0,this.base=Array.from(e,t=>Math.round(t/Pa)*Pa),this.out.set(e)}tick(e,t,n,r){let s=Math.max(...this.out.map((u,h)=>Math.abs(u-t.q[h]))),a=1/(1+n.wait*Math.max(0,s-.25));this.t+=e/n.period*a;let l=ru(n.steer*t.yawErr,-.8,.8);for(let u=0;u<6;u++){let h=u<3,f=u%3,m=r.go+(h?-1:1)*(r.turn+(r.go?l*Math.sign(r.go):0));m=ru(m,-1,1);let g=(sg[u]?n.split:0)+(f===1?n.mid:f===2?n.rear:0),_=this.t+g,S=Math.floor(_);_-=S;let A=n.centre+(f===1?n.midCentre:f===2?n.rearCentre:0)+n.tilt*t.pitch+(h?1:-1)*n.level*t.roll,y=n.sweep*Math.max(.15,Math.abs(m)),x=_<n.duty?A-y/2+y*(_/n.duty):A+y/2+(Pa-y)*((_-n.duty)/(1-n.duty));m<0&&(x=2*A-x),x+=Math.round((t.q[u]+ru(this.out[u]-t.q[u],-3,3)-x)/Pa)*Pa;let P=ru(x-this.out[u],-22*e,22*e);this.out[u]+=P}return this.out}};var au=class{constructor(e,t){this.mj=e,this.model=e.MjModel.from_xml_string(t),this.data=new e.MjData(this.model);let n=this.model,r=(s,a)=>e.mj_name2id(n,s.value??s,a);this.qLeg=cr.map(s=>n.jnt_qposadr[r(e.mjtObj.mjOBJ_JOINT,"j"+s)]),this.qArm=n.jnt_qposadr[r(e.mjtObj.mjOBJ_JOINT,"jArm")],this.qPan=n.jnt_qposadr[r(e.mjtObj.mjOBJ_JOINT,"jPan")],this.qTail=n.jnt_qposadr[r(e.mjtObj.mjOBJ_JOINT,"jTail")],this.brain=new su,this.arm=-2.2,this.pan=0,this.curl=0,this.energy=0,this.s={q:new Float64Array(6)},this.data.qpos[this.qArm]=this.arm,e.mj_forward(n,this.data),this.sense(0),this.brain.reset(this.s.q)}sense(e){let t=this.data.qpos,n=t[3],r=t[4],s=t[5],a=t[6],l=this.s;l.x=t[0],l.y=t[1],l.z=t[2],l.up=1-2*(r*r+s*s),l.pitch=Math.asin(Math.max(-1,Math.min(1,2*(n*s-a*r)))),l.roll=Math.atan2(2*(n*r+s*a),l.up),l.yaw=Math.atan2(2*(n*a+r*s),1-2*(s*s+a*a));let u=e-l.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),l.yawErr=u;for(let h=0;h<6;h++)l.q[h]=t[this.qLeg[h]];return l}step(e,t,n=0,r=4){let s=this.data,a=this.model,l=a.opt.timestep*r,u=this.sense(n),h=this.brain.tick(l,u,e,t),f=s.ctrl;for(let S=0;S<6;S++)f[S]=h[S];f[6]=this.arm,f[7]=this.stiff?-this.arm:this.pan-this.curl-s.qpos[this.qArm]-u.pitch;for(let S=0;S<r;S++)this.mj.mj_step(a,s);let m=s.qvel,g=s.actuator_force,_=0;for(let S=0;S<6;S++)_+=Math.abs(g[S]*m[6+S]);return this.energy+=_*l,u}free(){this.data.delete(),this.model.delete()}};var r1=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ia=(i,e,t)=>i<e?e:i>t?t:i,pd=.64;var oo={period:1,sweep:.9,cap:.6,curl:1.05,arm:-1.1},cu=class{constructor(e,t){this.sim=e,this.genes=t,this.state="down",this.t=0,this.loads=0,this.carried=0,this.trip=0,this.log=[],e.arm=-1.2,e.curl=0}to(e){this.log.push([this.state,+this.t.toFixed(1)]),this.state=e,this.t=0}aboard(){let e=this.sim.data.qpos,t=Ge.clods,n=e.length-7*t,r=this.sim.s,s=0;for(let a=0;a<t;a++){let l=e[n+7*a]-r.x,u=e[n+7*a+1]-r.y;l*l+u*u<.36&&e[n+7*a+2]>r.z+.05&&s++}return s}slump(){let e=this.sim.data,t=e.qpos,n=e.qvel,r=Ge.clods,s=t.length-7*r,a=n.length-6*r,l=this.sim.s,u=0,h=[];for(let f=0;f<r;f++){let m=t[s+7*f];Math.abs(m-l.x)<.7||h.push([m>Ge.xb-.5?0:m>-.3?1:2,f])}h.sort((f,m)=>f[0]-m[0]);for(let[,f]of h.slice(0,22)){let m=Math.sin(f*91.7+this.loads)*.5;t[s+7*f]=Ge.pile+.16+m*.1,t[s+7*f+1]=Math.sin(f*37.1)*.08,t[s+7*f+2]=-Ge.depth+.05+.035*(u/3|0);for(let g=0;g<6;g++)n[a+6*f+g]=0;u++}}tick(e){let t=this.sim,n=t.s,r=this.genes;this.t+=e,this.trip+=e;let s=this.t,a=ls,l={go:0,turn:0},u=n.yaw,h=(g,_,S)=>g+Ia(_-g,-S*e,S*e),f=g=>g-Math.cos(g)*Ia(n.y*1.1,-.5,.5),m=g=>{let _=r1(g-n.yaw),S=this.state==="turnUp",A=S?oo.cap:.9;return S&&(a={...ls,period:oo.period,sweep:oo.sweep}),l.turn=Ia(_*1.6,-A,A),Math.abs(l.turn)<.3&&(l.turn=.3*Math.sign(_||1)),Math.abs(_)};if(this.state==="down"){let g=n.x>-.45&&n.x<Ge.xb+.25;a=g?r.down:ls,u=f(0),l.go=g?1:.8,t.arm=h(t.arm,n.x>Ge.xb+.3?pd:r.down.carry,1.6),t.curl=h(t.curl,0,2),n.x>Ge.xb+.72&&this.to("aim")}else if(this.state==="aim")t.arm=h(t.arm,-.5,1.6),(m(Math.atan2(-n.y,Ge.pile-.75-n.x))<.06&&s>.3||s>6)&&this.to("line");else if(this.state==="line")u=Math.atan2(-n.y,Math.max(.12,Ge.pile-.75-n.x)),l.go=.6,t.arm=h(t.arm,-.5,1.6),(n.x>Ge.pile-.98||s>5)&&this.to("square");else if(this.state==="square")(m(-Ia(n.y*1.4,-.35,.35))<.05||s>5)&&this.to("lower");else if(this.state==="lower")t.arm=h(t.arm,pd,1.2),t.curl=h(t.curl,-.03,1.5),s>1.2&&this.to("scoop");else if(this.state==="scoop")u=-Ia(n.y*2.2,-.4,.4),l.go=.6,t.arm=pd,(s>6.5||n.x>Ge.pile-.19)&&this.to("lift");else if(this.state==="lift")t.curl=h(t.curl,oo.curl,1.6),l.go=s<.5?.25:0,s>.7&&(t.arm=h(t.arm,r.up.carry,.9)),s>2.4&&(this.carried=this.aboard(),this.slumped=!1,this.to("turnUp"));else if(this.state==="back")u=n.yaw,l.go=-.6,(n.x<Ge.xb+1.15||s>5)&&this.to("turnUp");else if(this.state==="turnUp")t.curl=h(t.curl,oo.curl,1),t.arm=h(t.arm,oo.arm,.8),(m(Math.PI)<.1||s>14)&&this.to("up");else if(this.state==="up"){let g=n.x<Ge.xb+.75&&n.x>-.35;a=g?r.up:ls,u=f(Math.PI),l.go=g?1:.7,t.arm=h(t.arm,r.up.carry,1),t.curl=h(t.curl,r.up.curl,1),!this.slumped&&n.x<Ge.xb-2.5&&(this.slump(),this.slumped=!0),n.x<Ge.dump+.55&&this.to("tip")}else if(this.state==="tip"){if(t.arm=h(t.arm,.1,1.2),s>.6&&(t.curl=h(t.curl,-1.35,2.6)),s===e&&(this.atTop=this.aboard()),s>2.4){let g=this.aboard();this.loads+=Math.max(0,this.atTop-g),this.to("turnDown"),this.lastTrip=this.trip,this.trip=0}}else this.state==="turnDown"&&(t.arm=h(t.arm,-1.2,1.5),t.curl=h(t.curl,0,2),(m(0)<.1||s>14)&&this.to("down"));return t.step(a,l,u),t.s}};function md(i,e){if(e===Vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===to||e===ba){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)s.push(l);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===to)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function hg(i){let e=new Map,t=new Map,n=i.clone();return dg(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),l=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=l.map(function(u){return t.get(u)}),s.bind(s.skeleton,s.bindMatrix)}),n}function dg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)dg(i.children[n],e.children[n],t)}var lu=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Md(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new uu(t,At.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new uu(t,At.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ud(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let h=sr.extractUrlBase(e);a=sr.resolveURL(h,this.path)}else a=sr.extractUrlBase(e);this.manager.itemStart(e);let l=function(h){r?r(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},u=new qs(this.manager);u.setPriority(this.priority),u.setCache(this.cache),u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(h){try{s.parse(h,a,function(f){t(f),s.manager.itemEnd(e)},l)}catch(f){l(f)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},l={},u=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(u.decode(new Uint8Array(e,0,4))===_g){try{a[At.KHR_BINARY_GLTF]=new Od(e)}catch(m){r&&r(m);return}s=JSON.parse(a[At.KHR_BINARY_GLTF].content)}else s=JSON.parse(u.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new Wd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let m=this.pluginCallbacks[f](h);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[m.name]=m,a[m.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let m=s.extensionsUsed[f],g=s.extensionsRequired||[];switch(m){case At.KHR_MATERIALS_UNLIT:a[m]=new xd;break;case At.KHR_DRACO_MESH_COMPRESSION:a[m]=new Bd(s,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:a[m]=new kd;break;case At.KHR_MESH_QUANTIZATION:a[m]=new zd;break;default:g.indexOf(m)>=0&&l[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}h.setExtensions(a),h.setPlugins(l),h.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function s1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function sn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yd=class{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,u=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],h,f=new ht(16777215);u.color!==void 0&&f.setRGB(u.color[0],u.color[1],u.color[2],On);let m=u.range!==void 0?u.range:0;switch(u.type){case"directional":h=new Rr(f),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new rr(f),h.distance=m;break;case"spot":h=new fa(f),h.distance=m,u.spot=u.spot||{},u.spot.innerConeAngle=u.spot.innerConeAngle!==void 0?u.spot.innerConeAngle:0,u.spot.outerConeAngle=u.spot.outerConeAngle!==void 0?u.spot.outerConeAngle:Math.PI/4,h.angle=u.spot.outerConeAngle,h.penumbra=1-u.spot.innerConeAngle/u.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+u.type)}return h.position.set(0,0,0),ki(h,u),u.intensity!==void 0&&(h.intensity=u.intensity),h.name=t.createUniqueName(u.name||"light_"+e),r=Promise.resolve(h),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(u){return n._getNodeRef(t.cache,l,u)})}},xd=class{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return jn}extendParams(e,t,n){let r=[];e.color=new ht(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,en))}return Promise.all(r)}},Sd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(s,s)}return Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},wd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Ed=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new ht(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,en)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Ad=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},Rd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ht().setRGB(s[0],s[1],s[2],On),Promise.all(r)}},Cd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new ht().setRGB(s[0],s[1],s[2],On),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,en)),Promise.all(r)}},Id=class{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Ld=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return sn(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Dd=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=r.images[a.source],u=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(u=h)}return n.loadTextureImage(e,a.source,u)}},Fd=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=r.images[a.source],u=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(u=h)}return n.loadTextureImage(e,a.source,u)}},uu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){let u=r.byteOffset||0,h=r.byteLength||0,f=r.count,m=r.byteStride,g=new Uint8Array(l,u,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,m,g,r.mode,r.filter).then(function(_){return _.buffer}):a.ready.then(function(){let _=new ArrayBuffer(f*m);return a.decodeGltfBuffer(new Uint8Array(_),f,m,g,r.mode,r.filter),_})})}else return null}},Ud=class{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let h of r.primitives)if(h.mode!==di.TRIANGLES&&h.mode!==di.TRIANGLE_STRIP&&h.mode!==di.TRIANGLE_FAN&&h.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],u={};for(let h in a)l.push(this.parser.getDependency("accessor",a[h]).then(f=>(u[h]=f,u[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(h=>{let f=h.pop(),m=f.isGroup?f.children:[f],g=h[0].count,_=[];for(let S of m){let A=new mt,y=new W,x=new Rn,P=new W(1,1,1),I=new Hn(S.geometry,S.material,g);for(let F=0;F<g;F++)u.TRANSLATION&&y.fromBufferAttribute(u.TRANSLATION,F),u.ROTATION&&x.fromBufferAttribute(u.ROTATION,F),u.SCALE&&P.fromBufferAttribute(u.SCALE,F),I.setMatrixAt(F,A.compose(y,x,P));let T=null;for(let F in u)if(F==="_COLOR_0"){let D=u[F];I.instanceColor=new Ji(D.array,D.itemSize,D.normalized)}else if(F!=="TRANSLATION"&&F!=="ROTATION"&&F!=="SCALE"){if(T===null){let M=I.geometry;T=new Xt,T.name=M.name;for(let w in M.attributes)T.setAttribute(w,M.attributes[w]);for(let w in M.morphAttributes)T.morphAttributes[w]=M.morphAttributes[w];M.index!==null&&T.setIndex(M.index),T.morphTargetsRelative=M.morphTargetsRelative;for(let w of M.groups)T.addGroup(w.start,w.count,w.materialIndex);M.boundingBox!==null&&(T.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(T.boundingSphere=M.boundingSphere.clone()),T.drawRange.start=M.drawRange.start,T.drawRange.count=M.drawRange.count,T.userData=Object.assign({},M.userData),I.geometry=T}let D=u[F];T.setAttribute(F,new Ji(D.array,D.itemSize,D.normalized))}Zt.prototype.copy.call(I,S),this.parser.assignFinalMaterial(I),_.push(I)}return f.isGroup?(f.clear(),f.add(..._),f):_[0]}))}},_g="glTF",La=12,fg={JSON:1313821514,BIN:5130562},Od=class{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,La),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_g)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-La,s=new DataView(e,La),a=0;for(;a<r;){let l=s.getUint32(a,!0);a+=4;let u=s.getUint32(a,!0);if(a+=4,u===fg.JSON){let h=new Uint8Array(e,La+a,l);this.content=n.decode(h)}else if(u===fg.BIN){let h=La+a;this.body=e.slice(h,h+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},u={},h={};for(let f in a){let m=Vd[f]||f.toLowerCase();l[m]=a[f]}for(let f in e.attributes){let m=Vd[f]||f.toLowerCase();if(a[f]!==void 0){let g=n.accessors[e.attributes[f]],_=ao[g.componentType];h[m]=_.name,u[m]=g.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(m,g){r.decodeDracoFile(f,function(_){for(let S in _.attributes){let A=_.attributes[S],y=u[S];y!==void 0&&(A.normalized=y)}m(_)},l,h,On,g)})})}},kd=class{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zd=class{constructor(){this.name=At.KHR_MESH_QUANTIZATION}},hu=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=l*2,h=l*3,f=r-t,m=(n-t)/f,g=m*m,_=g*m,S=e*h,A=S-h,y=-2*_+3*g,x=_-g,P=1-y,I=x-g+m;for(let T=0;T!==l;T++){let F=a[A+T+l],D=a[A+T+u]*f,M=a[S+T+l],w=a[S+T]*f;s[T]=P*F+I*D+y*M+x*w}return s}},o1=new Rn,Gd=class extends hu{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return o1.fromArray(s).normalize().toArray(s),s}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pg={9728:ln,9729:mn,9984:fl,9985:Qs,9986:os,9987:ui},mg={33071:ai,33648:Ns,10497:Ii},gd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},a1={CUBICSPLINE:void 0,LINEAR:$r,STEP:Xr},_d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function c1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Jt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fi})),i.DefaultMaterial}function us(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function l1(i,e,t){let n=!1,r=!1,s=!1;for(let h=0,f=e.length;h<f;h++){let m=e[h];if(m.POSITION!==void 0&&(n=!0),m.NORMAL!==void 0&&(r=!0),m.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],l=[],u=[];for(let h=0,f=e.length;h<f;h++){let m=e[h];if(n){let g=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):i.attributes.position;a.push(g)}if(r){let g=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):i.attributes.normal;l.push(g)}if(s){let g=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):i.attributes.color;u.push(g)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],m=h[1],g=h[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=m),s&&(i.morphAttributes.color=g),i.morphTargetsRelative=!0,i})}function u1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function h1(i){let e,t=i.extensions&&i.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vd(t.attributes):e=i.indices+":"+vd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+vd(i.targets[n]);return e}function vd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Hd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function d1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var f1=new mt,Wd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new s1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let u=l.match(/Version\/(\d+)/);r=n&&u?parseInt(u[1],10):-1,s=l.indexOf("Firefox")>-1,a=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?(this.textureLoader=new ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new pa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return us(s,l,r),ki(l,r),Promise.all(n._invokeAll(function(u){return u.afterRoot&&u.afterRoot(l)})).then(function(){for(let u of l.scenes)u.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let l=0,u=a.length;l<u;l++)e[a[l]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,l)=>{let u=this.associations.get(a);u!=null&&this.associations.set(l,u);for(let[h,f]of a.children.entries())s(f,l.children[h])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(sr.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=gd[r.type],l=ao[r.componentType],u=r.normalized===!0,h=new l(r.count*a);return Promise.resolve(new cn(h,a,u))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let l=a[0],u=gd[r.type],h=ao[r.componentType],f=h.BYTES_PER_ELEMENT,m=f*u,g=r.byteOffset||0,_=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,S=r.normalized===!0,A,y;if(_&&_!==m){let x=Math.floor(g/_),P="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+x+":"+r.count,I=t.cache.get(P);I||(A=new h(l,x*_,r.count*_/f),I=new zs(A,_/f),t.cache.add(P,I)),y=new Gs(I,u,g%_/f,S)}else l===null?A=new h(r.count*u):A=new h(l,g,r.count*u),y=new cn(A,u,S);if(r.sparse!==void 0){let x=gd.SCALAR,P=ao[r.sparse.indices.componentType],I=r.sparse.indices.byteOffset||0,T=r.sparse.values.byteOffset||0,F=new P(a[1],I,r.sparse.count*x),D=new h(a[2],T,r.sparse.count*u);l!==null&&(y=new cn(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let M=0,w=F.length;M<w;M++){let V=F[M];if(y.setX(V,D[M*u]),u>=2&&y.setY(V,D[M*u+1]),u>=3&&y.setZ(V,D[M*u+2]),u>=4&&y.setW(V,D[M*u+3]),u>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=S}return y})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],l=this.textureLoader;if(a.uri){let u=n.manager.getHandler(a.uri);u!==null&&(l=u)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],l=s.images[t],u=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[u])return this.textureCache[u];let h=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||l.name||"",f.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(f.name=l.uri);let g=(s.samplers||{})[a.sampler]||{};return f.magFilter=pg[g.magFilter]||mn,f.minFilter=pg[g.minFilter]||ui,f.wrapS=mg[g.wrapS]||Ii,f.wrapT=mg[g.wrapT]||Ii,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==ln&&f.minFilter!==mn,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[u]=h,h}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(g=>g.clone());let a=r.images[e],l=self.URL||self.webkitURL,u=a.uri||"",h=!1,f;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)f=n.getDependency("bufferView",a.bufferView).then(function(g){return new Promise(function(_,S){t.parse(g,_,S)})});else{if(a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(g){h=!0;let _=new Blob([g],{type:a.mimeType});return u=l.createObjectURL(_),u});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(u).then(function(g){return new Promise(function(_,S){let A=_;t.isImageBitmapLoader===!0&&(A=function(y){let x=new gn(y);x.needsUpdate=!0,_(x)}),t.load(sr.resolveURL(g,s.path),A,void 0,S)})})}let m=f.then(function(g){return h===!0&&l.revokeObjectURL(u),ki(g,a),g.userData.mimeType=a.mimeType||d1(a.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",u),g});return this.sourceCache[e]=m,m}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[At.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let u=s.associations.get(a);a=s.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),s.associations.set(a,u)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,u=this.cache.get(l);u||(u=new wr,Bn.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,u.sizeAttenuation=!1,this.cache.add(l,u)),n=u}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,u=this.cache.get(l);u||(u=new br,Bn.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,this.cache.add(l,u)),n=u}if(r||s||a){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let u=this.cache.get(l);u||(u=n.clone(),s&&(u.vertexColors=!0),a&&(u.flatShading=!0),r&&(u.normalScale&&(u.normalScale.y*=-1),u.clearcoatNormalScale&&(u.clearcoatNormalScale.y*=-1)),this.cache.add(l,u),this.associations.set(u,this.associations.get(n))),n=u}e.material=n}getMaterialType(){return Jt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,l={},u=s.extensions||{},h=[];if(u[At.KHR_MATERIALS_UNLIT]){let m=r[At.KHR_MATERIALS_UNLIT];a=m.getMaterialType(),h.push(m.extendParams(l,s,t))}else{let m=s.pbrMetallicRoughness||{};if(l.color=new ht(1,1,1),l.opacity=1,Array.isArray(m.baseColorFactor)){let g=m.baseColorFactor;l.color.setRGB(g[0],g[1],g[2],On),l.opacity=g[3]}m.baseColorTexture!==void 0&&h.push(t.assignTexture(l,"map",m.baseColorTexture,en)),l.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,l.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(l,"metalnessMap",m.metallicRoughnessTexture)),h.push(t.assignTexture(l,"roughnessMap",m.metallicRoughnessTexture))),a=this._invokeOne(function(g){return g.getMaterialType&&g.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(g){return g.extendMaterialParams&&g.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=kn);let f=s.alphaMode||_d.OPAQUE;if(f===_d.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,f===_d.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==jn&&(h.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new De(1,1),s.normalTexture.scale!==void 0)){let m=s.normalTexture.scale;l.normalScale.set(m,m)}if(s.occlusionTexture!==void 0&&a!==jn&&(h.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==jn){let m=s.emissiveFactor;l.emissive=new ht().setRGB(m[0],m[1],m[2],On)}return s.emissiveTexture!==void 0&&a!==jn&&h.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,en)),Promise.all(h).then(function(){let m=new a(l);return s.name&&(m.name=s.name),ki(m,s),t.associations.set(m,{materials:e}),s.extensions&&us(r,m,s),m})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(l){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(u){return gg(u,l,t)})}let a=[];for(let l=0,u=e.length;l<u;l++){let h=e[l],f=h1(h),m=r[f];if(m)a.push(m.promise);else{let g;h.extensions&&h.extensions[At.KHR_DRACO_MESH_COMPRESSION]?g=s(h):g=gg(new Xt,h,t),h.mode===di.TRIANGLE_STRIP?g=g.then(_=>md(_,ba)):h.mode===di.TRIANGLE_FAN&&(g=g.then(_=>md(_,to))),r[f]={primitive:h,promise:g},a.push(g)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,l=[];for(let u=0,h=a.length;u<h;u++){let f=a[u].material===void 0?c1(this.cache):this.getDependency("material",a[u].material);l.push(f)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(u){let h=u.slice(0,u.length-1),f=u[u.length-1],m=[];for(let _=0,S=f.length;_<S;_++){let A=f[_],y=a[_],x,P=h[_];if(y.mode===di.TRIANGLES||y.mode===di.TRIANGLE_STRIP||y.mode===di.TRIANGLE_FAN||y.mode===void 0){let I=s.isSkinnedMesh===!0,T=A.hasAttribute("skinIndex")&&A.hasAttribute("skinWeight");I&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=I&&T?new Ho(A,P):new Ft(A,P),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(y.mode===di.LINES)x=new Zr(A,P);else if(y.mode===di.LINE_STRIP)x=new Kr(A,P);else if(y.mode===di.LINE_LOOP)x=new Xo(A,P);else if(y.mode===di.POINTS)x=new Jr(A,P);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(x.geometry.morphAttributes).length>0&&u1(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),ki(x,s),y.extensions&&us(r,x,y),t.assignFinalMaterial(x),m.push(x)}for(let _=0,S=m.length;_<S;_++)t.associations.set(m[_],{meshes:e,primitives:_});if(m.length===1)return s.extensions&&us(r,m[0],s),m[0];let g=new nn;s.extensions&&us(r,g,s),t.associations.set(g,{meshes:e});for(let _=0,S=m.length;_<S;_++)g.add(m[_]);return g})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(jl.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new ts(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,l=[],u=[];for(let h=0,f=a.length;h<f;h++){let m=a[h];if(m){l.push(m);let g=new mt;s!==null&&g.fromArray(s.array,h*16),u.push(g)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Wo(l,u)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],l=[],u=[],h=[],f=[];for(let m=0,g=r.channels.length;m<g;m++){let _=r.channels[m],S=r.samplers[_.sampler],A=_.target,y=A.node,x=r.parameters!==void 0?r.parameters[S.input]:S.input,P=r.parameters!==void 0?r.parameters[S.output]:S.output;A.node!==void 0&&(a.push(this.getDependency("node",y)),l.push(this.getDependency("accessor",x)),u.push(this.getDependency("accessor",P)),h.push(S),f.push(A))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(u),Promise.all(h),Promise.all(f)]).then(function(m){let g=m[0],_=m[1],S=m[2],A=m[3],y=m[4],x=[];for(let I=0,T=g.length;I<T;I++){let F=g[I],D=_[I],M=S[I],w=A[I],V=y[I];if(F===void 0)continue;F.updateMatrix&&F.updateMatrix();let z=n._createAnimationTracks(F,D,M,w,V);if(z)for(let X=0;X<z.length;X++)x.push(z[X])}let P=new la(s,void 0,x);return ki(P,r),P})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let u=0,h=r.weights.length;u<h;u++)l.morphTargetInfluences[u]=r.weights[u]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],l=r.children||[];for(let h=0,f=l.length;h<f;h++)a.push(n.getDependency("node",l[h]));let u=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),u]).then(function(h){let f=h[0],m=h[1],g=h[2];g!==null&&f.traverse(function(_){_.isSkinnedMesh&&_.bind(g,f1)});for(let _=0,S=m.length;_<S;_++)f.add(m[_]);if(f.userData.pivot!==void 0&&m.length>0){let _=f.userData.pivot,S=m[0];f.pivot=new W().fromArray(_),f.position.x-=_[0],f.position.y-=_[1],f.position.z-=_[2],S.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",l=[],u=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return u&&l.push(u),s.camera!==void 0&&l.push(r.getDependency("camera",s.camera).then(function(h){return r._getNodeRef(r.cameraCache,s.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){l.push(h)}),this.nodeCache[e]=Promise.all(l).then(function(h){let f;if(s.isBone===!0?f=new Vs:h.length>1?f=new nn:h.length===1?f=h[0]:f=new Zt,f!==h[0])for(let m=0,g=h.length;m<g;m++)f.add(h[m]);if(s.name&&(f.userData.name=s.name,f.name=a),ki(f,s),s.extensions&&us(n,f,s),s.matrix!==void 0){let m=new mt;m.fromArray(s.matrix),f.applyMatrix4(m)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!r.associations.has(f))r.associations.set(f,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let m=r.associations.get(f);r.associations.set(f,{...m})}return r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new nn;n.name&&(s.name=r.createUniqueName(n.name)),ki(s,n),n.extensions&&us(t,s,n);let a=n.nodes||[],l=[];for(let u=0,h=a.length;u<h;u++)l.push(r.getDependency("node",a[u]));return Promise.all(l).then(function(u){for(let f=0,m=u.length;f<m;f++){let g=u[f];g.parent!==null?s.add(hg(g)):s.add(g)}let h=f=>{let m=new Map;for(let[g,_]of r.associations)(g instanceof Bn||g instanceof gn)&&m.set(g,_);return f.traverse(g=>{let _=r.associations.get(g);_!=null&&m.set(g,_)}),m};return r.associations=h(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],l=e.name?e.name:e.uuid,u=[];function h(_){_.morphTargetInfluences&&u.push(_.name?_.name:_.uuid)}Pr[s.path]===Pr.weights?(h(e),e.isGroup&&e.children.forEach(h)):u.push(l);let f;switch(Pr[s.path]){case Pr.weights:f=tr;break;case Pr.rotation:f=nr;break;case Pr.translation:case Pr.scale:f=Ar;break;default:n.itemSize===1?f=tr:f=Ar;break}let m=r.interpolation!==void 0?a1[r.interpolation]:$r,g=this._getArrayFromAccessor(n);for(let _=0,S=u.length;_<S;_++){let A=new f(u[_]+"."+Pr[s.path],t.array,g,m);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(A),a.push(A)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hd(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof nr?Gd:hu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function p1(i,e,t){let n=e.attributes,r=new Jn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],u=l.min,h=l.max;if(u!==void 0&&h!==void 0){if(r.set(new W(u[0],u[1],u[2]),new W(h[0],h[1],h[2])),l.normalized){let f=Hd(ao[l.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let l=new W,u=new W;for(let h=0,f=s.length;h<f;h++){let m=s[h];if(m.POSITION!==void 0){let g=t.json.accessors[m.POSITION],_=g.min,S=g.max;if(_!==void 0&&S!==void 0){if(u.setX(Math.max(Math.abs(_[0]),Math.abs(S[0]))),u.setY(Math.max(Math.abs(_[1]),Math.abs(S[1]))),u.setZ(Math.max(Math.abs(_[2]),Math.abs(S[2]))),g.normalized){let A=Hd(ao[g.componentType]);u.multiplyScalar(A)}l.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;let a=new Vn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function gg(i,e,t){let n=e.attributes,r=[];function s(a,l){return t.getDependency("accessor",a).then(function(u){i.setAttribute(l,u)})}for(let a in n){let l=Vd[a]||a.toLowerCase();l in i.attributes||r.push(s(n[a],l))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(a)}return Et.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),ki(i,e),p1(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?l1(i,e.targets,t):i})}var m1=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*n3(p)+.25*n3(p*2.03+7.)+.125*n3(p*4.1+3.)+.0625*n3(p*8.3+1.);}`;function lr({color:i=13213802,dark:e=9069112,rough:t=.92,metal:n=0,scale:r=1,strata:s=1,bump:a=1,wet:l=0,depthDark:u=1}={}){let h=new Jt({color:16777215,roughness:t,metalness:n});return h.onBeforeCompile=f=>{Object.assign(f.uniforms,{uA:{value:new ht(i)},uB:{value:new ht(e)},uS:{value:r},uSt:{value:s},uBp:{value:a},uW:{value:l},uD:{value:u}}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wp_=instanceMatrix*wp_;
      #endif
      vWp=(modelMatrix*wp_).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;uniform vec3 uA,uB;uniform float uS,uSt,uBp,uW,uD;`+m1).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 q=vWp*uS; float n=fbm(q*2.2), fine=n3(q*34.), st=n3(vec3(q.x*.5,q.y*7.+n*1.6,q.z*.5));
        float k=clamp(n*1.15+st*.32*uSt-.28,0.,1.);
        vec3 c=mix(uB,uA,k); c*=.88+.2*fine; 
        float stain=smoothstep(.52,.78,fbm(vec3(q.x*1.7,q.y*.35,q.z*1.7)+11.)); c*=1.-.34*stain*uSt;
        diffuseColor.rgb*=c*mix(1.,mix(.50,1.,smoothstep(-4.2,-.2,vWp.y)),uD);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness; float pud=uW*smoothstep(.50,.60,fbm(vWp*uS*1.3+5.)); roughnessFactor=mix(roughnessFactor,.24,pud);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {float far_=1./(1.+length(vViewPosition)*.35); float hh=(fbm(vWp*uS*7.)+.3*n3(vWp*uS*46.)*far_)*.011*uBp*(1.-.8*uW*smoothstep(.48,.58,fbm(vWp*uS*1.3+5.))); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
         vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 g=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);
         normal=normalize(abs(dt)*normal-g);}`)},h}var Na=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},vg=i=>()=>(i=i*16807%2147483647,i/2147483647);function yg(i=2048){let e=i,t=i/2,[n,r]=Na(e,t),[s,a]=Na(e,t),[l,u]=Na(e,t),h=vg(9);r.fillStyle="#4a1f17",r.fillRect(0,0,e,t),a.fillStyle="#808080",a.fillRect(0,0,e,t),u.fillStyle="rgb(0,120,0)",u.fillRect(0,0,e,t),r.globalAlpha=.16;for(let I=0;I<900;I++){let T=h()*t,F=h()*9;r.strokeStyle=h()<.5?"#2a0d0a":"#7d3a26",r.lineWidth=1+h()*2.5,r.beginPath(),r.moveTo(0,T),r.bezierCurveTo(e*.3,T+F*3,e*.6,T-F*3,e,T+F),r.stroke()}r.globalAlpha=1;let f=I=>e/2+I*e/2,m=I=>t/2-I*t/2,g=[],_=[];for(let I=0;I<5;I++)_.push([-.72+I*.36,0,.9]);for(let I of[-1,1])for(let T=0;T<4;T++)_.push([-.54+T*.36,I*.47,1]);let S=22;for(let I=0;I<S;I++){let T=(I+.5)/S*Math.PI*2;_.push([Math.cos(T)*1,Math.sin(T)*1.02,0])}let A=I=>{let T=[[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]],[F,D]=_[I],M=2;return _.forEach(([w,V],z)=>{if(z===I)return;let X=(w-F)*M*M,B=V-D,ie=X*(F+w)/2+B*(D+V)/2,G=[];for(let Q=0;Q<T.length;Q++){let ne=T[Q],J=T[(Q+1)%T.length],Me=X*ne[0]+B*ne[1]-ie,oe=X*J[0]+B*J[1]-ie;if(Me<=0&&G.push(ne),Me*oe<0){let me=Me/(Me-oe);G.push([ne[0]+(J[0]-ne[0])*me,ne[1]+(J[1]-ne[1])*me])}}T=G}),T},y=(I,T,F,D,M)=>{I.beginPath(),T.forEach(([w,V],z)=>{let X=f(D+(w-D)*F),B=m(M+(V-M)*F);z?I.lineTo(X,B):I.moveTo(X,B)}),I.closePath()};_.forEach(([I,T,F],D)=>{let M=A(D);g.push(M);let w=8+h()*26;y(r,M,1,I,T),r.fillStyle=`rgba(${92+w},${38+w*.5},${26+w*.3},.45)`,r.fill();for(let V=0;V<7;V++){let z=.93-V*.075;y(a,M,z,I,T),a.strokeStyle=V%2?"#8e8e8e":"#5c5c5c",a.lineWidth=e/420,a.stroke(),y(r,M,z,I,T),r.strokeStyle="rgba(24,6,4,.5)",r.lineWidth=e/700,r.stroke()}y(a,M,.42,I,T),a.fillStyle="#a8a8a8",a.fill()});let x=(I,T)=>{for(let[F,D]of[[r,"#d9ab55"],[a,"#e6e6e6"],[u,"rgb(0,62,255)"]])F.strokeStyle=D,F.lineWidth=T,F.lineJoin="round",I(F)};g.forEach((I,T)=>{let[F,D]=_[T];x(M=>{y(M,I,1,F,D),M.stroke()},e/260)}),_.forEach(([I,T,F])=>{if(!F)return;let D=t*.085,M=f(I),w=m(T);x(V=>{for(let z=-3;z<=3;z++){V.save(),V.translate(M,w),V.rotate(Math.PI/2+z*.42);let X=D*(1.15-Math.abs(z)*.1);V.beginPath(),V.moveTo(0,D*.35),V.bezierCurveTo(D*.34,0,D*.26,-X*.6,0,-X),V.bezierCurveTo(-D*.26,-X*.6,-D*.34,0,0,D*.35),V.stroke(),V.restore()}},e/900)});let P=(I,T)=>{let F=new ji(I);return F.anisotropy=8,T&&(F.colorSpace=en),F};return{map:P(n,!0),bumpMap:P(s),metalnessMap:P(l),roughnessMap:P(l)}}function xg(i=.34,e=.172,t=.115){let s=[],a=[],l=[];for(let h=0;h<=40;h++)for(let f=0;f<=96;f++){let m=f/96*Math.PI*2,g=h/40,_=Math.sin(g*Math.PI/2),S=Math.pow(1-Math.pow(_,2.5),.62),A=Math.cos(m),y=Math.sin(m),x=1/Math.pow(Math.pow(Math.abs(A),2.5)+Math.pow(Math.abs(y),2.5),1/2.5),P=A*x*_,I=y*x*_;s.push(P*i,I*e,S*t),a.push(.5+P*.5,.5+I*.5)}for(let h=0;h<40;h++)for(let f=0;f<96;f++){let m=h*97+f,g=m+96+1;l.push(m,g,m+1,g,g+1,m+1)}let u=new Xt;return u.setAttribute("position",new wt(s,3)),u.setAttribute("uv",new wt(a,2)),u.setIndex(l),u.computeVertexNormals(),u}var Da=(i={})=>new Jt({color:13210943,metalness:.95,roughness:.32,...i});function Sg(){let[i,e]=Na(1024,64),t=vg(4),n=e.createLinearGradient(0,0,0,64);n.addColorStop(0,"#8f6a2c"),n.addColorStop(.45,"#dcb866"),n.addColorStop(1,"#7c5a24"),e.fillStyle=n,e.fillRect(0,0,1024,64);for(let s=0;s<260;s++){e.strokeStyle=`rgba(${t()<.5?"80,50,16":"250,220,140"},${t()*.22})`;let a=t()*64;e.beginPath(),e.moveTo(t()*1024,a),e.lineTo(t()*1024,a),e.stroke()}for(let s of[150,470,800])e.fillStyle="rgba(60,36,10,.65)",e.fillRect(s,0,9,64),e.fillStyle="rgba(255,235,170,.5)",e.fillRect(s+9,0,5,64);let r=new ji(i);return r.colorSpace=en,r}function du(i=4){let[t,n]=Na(512,512),r=512/i;n.fillStyle="#16284f",n.fillRect(0,0,512,512);for(let a=0;a<i;a++)for(let l=0;l<i;l++){let u=(a+.5)*r,h=(l+.5)*r;n.save(),n.translate(u,h),n.fillStyle=(a+l)%2?"#8c231c":"#16284f",n.beginPath(),n.arc(0,0,r*.44,0,7),n.fill(),n.strokeStyle="#eadfc4",n.lineWidth=r*.035,n.stroke();for(let f=0;f<8;f++)n.rotate(Math.PI/4),n.beginPath(),n.ellipse(0,-r*.22,r*.07,r*.15,0,0,7),n.fillStyle=f%2?"#eadfc4":"#c9472f",n.fill();n.fillStyle="#eadfc4",n.beginPath(),n.arc(0,0,r*.07,0,7),n.fill(),n.restore(),n.fillStyle="#eadfc4";for(let[f,m]of[[-.5,-.5],[.5,.5]])n.beginPath(),n.arc(u+f*r,h+m*r,r*.06,0,7),n.fill()}let s=new ji(t);return s.wrapS=s.wrapT=Ii,s.colorSpace=en,s}var on=(i,e,t=0,n=0,r=0)=>{let s=new Ft(i,e);return s.position.set(t,n,r),s.castShadow=s.receiveShadow=!0,s};function Mg(){let i={},e=Da(),t=new Jt({color:1906450,roughness:.6,metalness:.3}),n=new Jt({color:7237486,roughness:.46,metalness:.85}),r=Sg(),s=new Jt({map:r,roughness:.5}),a=new Jt({color:2761760,roughness:.95}),l=new Jt({map:du(3),roughness:.95}),u=i.robot=new nn,h=on(xg(),new _n({...yg(),bumpScale:3.2,roughness:1,metalness:1,clearcoat:.55,clearcoatRoughness:.28}),0,0,.012);h.name="shell",u.add(h),i.ready=typeof location<"u"&&new URLSearchParams(location.search).get("shell")==="code"?Promise.resolve():new lu().loadAsync("data/shell.glb").then(D=>{let M=D.scene.getObjectByProperty("isMesh",!0),{map:w,normalMap:V,metalnessMap:z,roughnessMap:X}=M.material;for(let B of[w,V,z])B.anisotropy=8;h.geometry=M.geometry,h.material=new _n({map:w,normalMap:V,metalnessMap:z,roughnessMap:X,color:16769194,metalness:1,roughness:1,normalScale:new De(1.25,1.25),clearcoat:.5,clearcoatRoughness:.3})}).catch(()=>{});let f=[];for(let D=0;D<=90;D++){let M=D/90*Math.PI*2,w=Math.cos(M),V=Math.sin(M),z=1/Math.pow(Math.abs(w)**2.5+Math.abs(V)**2.5,1/2.5);f.push(new W(w*z*.342,V*z*.174,.01))}let m=new Tr(f.slice(0,-1),!0);u.add(on(new Qr(m,140,.0085,8,!0),e));let g=new Hn(new ei(.0046,8,6),e,44),_=new mt;for(let D=0;D<44;D++){let M=m.getPointAt(D/44);_.setPosition(M.x*1.02,M.y*1.03,M.z+.001),g.setMatrixAt(D,_)}u.add(g),u.add(on(new wn(.52,.2,.045),t,0,0,-.018)),u.add(on(new wn(.24,.15,.03),e,.07,0,-.045)),Ht.hipX.forEach((D,M)=>[-1,1].forEach(w=>{let V=on(new Dn(.033,.036,.05,24),e,D,w*(Ht.hipY[M]-.036),0);u.add(V);let z=on(new Dn(.014,.014,.02,12),t,D,w*(Ht.hipY[M]-.006),0);u.add(z)}));let S=i.face=new nn;S.position.set(.325,0,.03),u.add(S),i.eyes=[];for(let D of[-1,1]){let M=new nn;M.position.set(.018,D*.052,.03);let w=on(new oa(.022,.006,10,28),e);w.rotation.y=Math.PI/2,M.add(w);let V=on(new ei(.021,24,16),new _n({color:660512,roughness:.05,clearcoat:1}));M.add(V);let z=on(new ei(.0075,12,8),new jn({color:16767370}),.0165,0,.003);M.add(z),S.add(M),i.eyes.push(M)}S.add(on(new Dn(.012,.02,.016,18).rotateX(Math.PI/2),e,.02,0,-.006));let A=i.flame=on(new ei(.0085,10,8).scale(1,1,1.7),new jn({color:16761438}),.02,0,.014);A.castShadow=!1,S.add(A);let y=i.lamp=new rr(16754253,.55,2.6,1.8);y.position.set(.07,0,.05),S.add(y),cr.forEach((D,M)=>{let w=i["leg"+D]=new nn,V=[];for(let B=0;B<=26;B++){let ie=Math.PI*B/26;V.push([-Ht.legR*Math.sin(ie),-Ht.legR+Ht.legR*Math.cos(ie),ie])}let z=(B,ie,G,Q,ne,J)=>{let Me=[],oe=[],me=[];for(let ce=ne;ce<=J;ce++){let Le=Math.PI*ce/26,$e=-Math.sin(Le),qe=Math.cos(Le),Re=Ht.legR;for(let[rt,Rt]of[[B,-G],[B,G],[B+ie,G],[B+ie,-G]])Me.push($e*(Re+rt),Rt,-Re+qe*(Re+rt)),oe.push(ce/26,Rt>0?.85:.15)}for(let ce=0;ce<J-ne;ce++)for(let Le=0;Le<4;Le++){let $e=ce*4+Le,qe=ce*4+(Le+1)%4;me.push($e,$e+4,qe,qe,$e+4,qe+4)}let ye=(J-ne)*4;me.push(0,1,2,0,2,3,ye,ye+2,ye+1,ye,ye+3,ye+2);let Ze=new Xt;Ze.setAttribute("position",new wt(Me,3)),Ze.setAttribute("uv",new wt(oe,2)),Ze.setIndex(me);let ct=Ze.toNonIndexed();return ct.computeVertexNormals(),on(ct,Q)};w.add(z(-.011,.009,.015,s,0,26)),w.add(z(-.002,.009,.013,s,0,26)),w.add(z(.007,.006,.015,a,7,26));for(let B of[4,12,20]){let ie=Math.PI*B/26,G=on(new wn(.024,.034,.012),l,-Ht.legR*Math.sin(ie),0,-Ht.legR+Ht.legR*Math.cos(ie));G.rotation.y=-(Math.PI/2-ie),w.add(G)}let X=on(new Dn(.019,.019,.034,20),e);w.add(X)});let x=i.tail=new nn,P=on(new Dn(.008,.011,.34,12),s,-.17,0,-.015);P.rotation.z=Math.PI/2,P.rotation.y=-.088,x.add(P),x.add(on(new ei(.0135,14,10),e,-.335,0,-.03));let I=i.arm=new nn;for(let D of[-1,1]){let M=on(new Dn(.0075,.0075,.33,12),s,.165,D*.113,0);M.rotation.z=Math.PI/2,I.add(M);for(let w of[.06,.13,.2]){let V=on(new Dn(.0105,.0105,.034,12),l,w,D*.113,0);V.rotation.z=Math.PI/2,I.add(V)}}{let D=on(new Dn(.011,.011,.25,14),e);I.add(D)}for(let D of[-1,1])u.add(on(new wn(.03,.014,.085),e,.03,D*.128,.035));let T=i.pan=new nn,F=(D,M,w,V,z,X,B=n)=>T.add(on(new wn(V,z,X),B,D,M,w));F(.055,0,-.062,.17,.24,.006),F(-.034,0,-.012,.006,.246,.108);for(let D of[-1,1]){let M=new Xs([[-.036,-.065],[.115,-.065],[.135,-.05],[.06,.04],[-.036,.042]].map(V=>new De(...V))),w=on(new ra(M,{depth:.006,bevelEnabled:!1}).rotateX(Math.PI/2),n,0,D*.12+.003,0);T.add(w)}F(.137,0,-.0635,.016,.24,.004,e);{let D=on(new Dn(.006,.006,.25,10),e,-.034,0,.043);T.add(D)}return i}var Xd=16,fu=class{constructor(e){this.well=e;let t=this.B=Mg(),n=t.robot;e.P.add(n),cr.forEach((r,s)=>{let a=t["leg"+r];a.position.set(Ht.hipX[s%3],(s<3?1:-1)*Ht.hipY[s%3],0),n.add(a)}),t.tail.position.set(-.28,0,0),n.add(t.tail),t.arm.position.set(.03,0,.07),n.add(t.arm),t.pan.position.set(.33,0,0),t.arm.add(t.pan),this.M=new mt,this.q=new Rn,this.p=new W,this.s=new W,this.size=null}show(e,t=0){let n=this.B,r=n.robot;r.position.set(e[0],e[1],e[2]),r.quaternion.set(e[4],e[5],e[6],e[3]),cr.forEach((l,u)=>{n["leg"+l].rotation.y=e[7+u]}),n.tail.rotation.y=e[13],n.arm.rotation.y=e[14],n.pan.rotation.y=e[15];let s=(e.length-Xd)/7,a=this.well.clods;for(let l=0;l<s;l++){let u=Xd+7*l,h=.028+.006*Math.sin(l*12.9);this.p.set(e[u],e[u+1],e[u+2]),this.q.set(e[u+4],e[u+5],e[u+6],e[u+3]),this.s.set(h*1.18,h*1.04,h*.92),a.setMatrixAt(l,this.M.compose(this.p,this.q,this.s))}a.count=s,a.instanceMatrix.needsUpdate=!0,n.flame.scale.set(1,1,1+.18*Math.sin(t*17)*Math.sin(t*7.3)),n.lamp.intensity=.5+.08*Math.sin(t*13)*Math.sin(t*5.1),n.eyes.forEach(l=>{let u=t%4.3<.13?.12:1;l.scale.z=u})}},bg=i=>{let e=i.data.qpos,t=new Float64Array(Xd+e.length-7-9);for(let n=0;n<7;n++)t[n]=e[n];for(let n=0;n<6;n++)t[7+n]=e[i.qLeg[n]];t[13]=e[i.qTail],t[14]=e[i.qArm],t[15]=e[i.qPan];for(let n=16;n<e.length;n++)t[n]=e[n];return t};var pu=class extends Yr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new wn;e.deleteAttribute("uv");let t=new Jt({side:vn}),n=new Jt,r=new rr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ft(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Hn(e,n,6),l=new Zt;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let u=new Ft(e,co(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let h=new Ft(e,co(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let f=new Ft(e,co(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new Ft(e,co(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let g=new Ft(e,co(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let _=new Ft(e,co(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function co(i){return new aa({color:0,emissive:16777215,emissiveIntensity:i})}var wg=i=>()=>(i=i*16807%2147483647,i/2147483647),Ir=Ge.depth,Fa=Ge.xb,Pn=Ge.width/2;function Tg({shadows:i=2048}={}){let e=new Yr,t=new nn;t.rotation.x=-Math.PI/2,e.add(t),e.fog=new zo(15257510,13,60);{let re=new Ft(new ei(90,32,20),new li({side:vn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){float h=normalize(v).y;vec3 a=vec3(.98,.80,.55),b=vec3(.66,.76,.80),c=vec3(.25,.46,.66);vec3 k=mix(a,b,smoothstep(-.02,.22,h));k=mix(k,c,smoothstep(.18,.8,h));float s=max(0.,dot(normalize(v),normalize(vec3(-7.,9.,6.5))));k+=vec3(1.,.75,.4)*(pow(s,18.)*.25+pow(s,600.)*3.);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));e.add(re)}let n=lr({color:13608305,dark:9264954,bump:.55}),r=lr({color:14203271,dark:10254409,bump:.45}),s=lr({color:6176551,dark:2890770,bump:.4}),a=lr({color:5914662,dark:2891024,rough:.88,strata:0,bump:1.5,wet:1,scale:1.1,depthDark:0}),l=lr({color:14267002,dark:11831892,strata:0,depthDark:0,bump:1.6}),u=lr({color:4994594,dark:2365197,rough:.7,strata:0,bump:1.2,scale:2.2,depthDark:0}),h=wg(5),f=new mt,m=new Rn,g=new W,_=new W,S=new ht,A=new Map,y=(re,ae,U,Oe,be,Ke,le=n,et=0,He=.12)=>{A.has(le)||A.set(le,[]),A.get(le).push([re,ae,U,Oe,be,Ke,et,1-He/2+h()*He])};for(let re=0;re<Ge.n-1;re++){let ae=Ca(re),U=-Pn;for(;U<Pn-.01;){let Oe=.28+h()*.22;Pn-U-Oe<.2&&(Oe=Pn-U),y(re*Ge.run+Ge.run/2+.012,U+Oe/2,ae-.085,Ge.run+.02,Oe-.006,.17,n,0,.2),U+=Oe}y(re*Ge.run+.004,0,ae-.03,.018,Ge.width,.022,r,0,.05)}for(let re=-Pn;re<Pn;re+=.425)for(let ae=-Ge.top;ae<0;ae+=.52)y(ae+.26,re+.2125,-.05,.51,.418,.1,r,0,.16);for(let re of[-1,1])for(let ae=-7;ae<Ge.n;ae+=2){let U=ae<0?0:Ca(Math.min(Ge.n-1,ae)),Oe=ae*Ge.run+Ge.run;y(Oe,re*(Pn+.11),U-.28,Ge.run*2+.004,.22,1,n,0,.12),y(Oe,re*(Pn+.11),U+.24,Ge.run*2+.02,.27,.05,r,0,.08)}let x=4,P=Ir/x,I=7,T=P/I,F=.2,D=I*F+.16,M=.46,w=(re,ae,U,Oe,be,Ke,le,et,He=n)=>{let tt=Math.atan2(Oe,U),O=(pe,Ie,Fe,ue,he,Ne,H,ge)=>y(re+U*pe+be*Ie,ae+Oe*pe+Ke*Ie,Fe,ue,he,Ne,H,tt,ge);O(le/2,-.15,et+P/2,le,.3,P,He,.03),O(le/2,.01,et+P-.05,le,.1,.07,r,.03);let C=D*2+.12,j=Math.max(1,Math.floor(le/C)),Te=(le-j*C)/2;for(let pe=0;pe<j;pe++){let Ie=Te+(pe+.5)*C;for(let Fe of[-1,1])for(let ue=0;ue<I;ue++){let he=Ie+Fe*(.16+(I-1-ue+.5)*F),Ne=(ue+1)*T;O(he,M/2,et+Ne/2,F-.004,M,Ne,n,.16),O(he,M+.004,et+Ne-.014,F,.014,.024,r,.04)}O(Ie,M/2,et+P/2,.32,M,P,n,.06),O(Ie,M+.006,et+P*.4,.17,.02,P*.56,s,0),O(Ie,M+.012,et+P*.7,.23,.03,.03,r,0)}},V=Fa/x,z=1,X=2.5,B=Fa+5.2;for(let re=0;re<x;re++){let ae=-Ir+re*P,U=Fa-re*V-.3,Oe=X+re*z;for(let be of[-1,1]){let Ke=Pn+.22,le=Oe-Ke;le>.6&&w(U,be>0?Ke:-Oe,0,1,1,0,le,ae),w(U,be*Oe,1,0,0,-be,B-U,ae),y((U-.32-4.3)/2,be*(Ke-.05+(Oe+z+.9-Ke)/2),ae+P/2-.06,U-.32+4.3,Oe+z+.9-Ke,P,n,0,.02),y((B+4+U)/2,be*(Oe+.32+1.2),ae+P/2-.06,B+4-U,2.4,P,n,0,.02),y(U+(B-U)/2,be*(Oe+z/2+.1),ae+P-.05,B-U,z+.2,.1,r,0,.03),y(U-V/2+.1,be*(Ke+(Oe+z-Ke)/2),ae+P-.05,V+.3,Oe+z-Ke+.1,.1,r,0,.03)}}let ie=(re,ae,U,Oe,be=.2)=>{y(re,ae,U+.06,be*1.5,be*1.5,.12,r),y(re,ae,U+Oe*.5,be,be,Oe-.2,n,0,.08);for(let Ke of[.2,.5,.72])y(re,ae,U+Oe*Ke,be*1.16,be*1.16,.045,r,0,.05);y(re,ae,U+Oe-.14,be*1.5,be*1.5,.07,r),y(re,ae,U+Oe-.07,be*2,be*1.5,.07,n)},G=1.62,Q=B+.2;for(let re=0;re<3;re++){let ae=-Ir-.75+re*G,U=3+re*.8,Oe=4+re;for(let be=0;be<=Oe;be++){let Ke=-U+be*U*2/Oe;if(ie(Q,Ke,ae,G-.16),ie(Q+1.5,Ke,ae,G-.16,.18),be<Oe){let le=Ke+U/Oe,et=U/Oe;for(let He=-5;He<=5;He++){let tt=He/5,O=ae+G-.2-.26*Math.abs(tt)**2.2;y(Q,le+tt*(et-.14),O,.14,et*.2,.09,r,0,.05)}}}y(Q+.75,0,ae+G-.08,2,U*2+.7,.16,n,0,.03),y(Q-.28,0,ae+G-.02,.12,U*2+.8,.07,r,0,.03);for(let be=-U-.2;be<U+.2;be+=.17)y(Q-.27,be,ae+G-.1,.09,.07,.09,r,0,.1);y(Q+2.6,0,ae+G/2,.3,U*2+3,G,s,0,.02)}y(Q+1.6,0,.55,4.6,9.2,.18,r,0,.02);for(let re=-4.4;re<=4.4;re+=.3)y(Q-.6,re,.72,.09,.17,.22,r,0,.1);for(let re of[-1,1])y(-3.9,re*(Pn+.2+3.6),-.16,7.6,7.2,.2,l,0,0);y(-4.4,0,-.14,5.6,2.8,.2,l,0,0);let ne=X+x*z;for(let re of[-1,1]){y(B/2-1.5,re*(ne+.1),.13,B+5,.24,.3,r,0,.03);for(let ae=-3.6;ae<B+.4;ae+=.42)y(ae,re*(ne+.1),.36,.17,.2,.2,n,0,.12)}for(let[re,ae]of A){let U=new Hn(new wn(1,1,1),re,ae.length);ae.forEach(([Oe,be,Ke,le,et,He,tt,O],C)=>{m.setFromAxisAngle(g.set(0,0,1),tt),f.compose(new W(Oe,be,Ke),m,_.set(le,et,He)),U.setMatrixAt(C,f),U.setColorAt(C,S.setRGB(O,O*.99,O*.97))}),U.castShadow=U.receiveShadow=!0,U.frustumCulled=!1,t.add(U)}let J=(re,ae,U,Oe,be,Ke)=>{let le=new Er(re,ae,U,Oe),et=le.attributes.position;for(let tt=0;tt<et.count;tt++)et.setZ(tt,be(et.getX(tt),et.getY(tt)));le.computeVertexNormals();let He=new Ft(le,Ke);return He.receiveShadow=!0,He};for(let[re,ae,U,Oe]of[[-19.6,0,31,80],[10,30+ne+.2,60,60],[10,-30-ne-.2,60,60],[Q+34,0,60,80]]){let be=J(U,Oe,60,60,(Ke,le)=>.03*Math.sin(Ke*1.3+le)+.04*Math.sin(le*.9-Ke*.4)-.035,l);be.position.set(re,ae,-.01),t.add(be)}let Me=(re,ae)=>Math.sin(re*3.1+ae*1.7)*Math.cos(ae*2.7-re*1.1)*.5+Math.sin(re*7.3-ae*5.1)*.25,oe=Fa-.02,me=B+4,ye=J(me-oe,(X+1)*2,260,190,(re,ae)=>{let U=re+(oe+me)/2,Oe=ae,be=Math.abs(Oe)<Pn+.05,Ke=.012*Me(U*1.6,Oe*1.6);if(be&&U<Ge.pile+.3)return Math.abs(Oe)>.155&&U>Ge.pile-.28?.145+.02*Me(U*5,Oe*5):-.006+Math.max(-.012,Ke*.4);let le=Ge.pile+.3,et=Math.min(1,Math.max(0,(U-le)/.05));return be?et*.4+Ke*2:.06+.34*Math.min(1,Math.max(0,(U-Fa-.9)/1.8))+Ke*2.6},a);ye.position.set((oe+me)/2,0,-Ir),ye.castShadow=!0,t.add(ye);for(let re=0;re<5;re++){let ae=new Ft(new wn(.3,1.5+re%2*.5,.2),n);ae.position.set(Ge.pile+.9+re*.34,re%2?.5:-.4,-Ir+.37-re*.012),ae.castShadow=ae.receiveShadow=!0,ae.rotation.z=.03*(re-2),t.add(ae)}let Ze=[],ct=(re,ae,U,Oe)=>{let be=wg(Oe),Ke=lr({color:7033144,dark:3811868,strata:.3,depthDark:0}),le=(et,He,tt,O,C)=>{let j=et.clone().addScaledVector(He,tt),Te=new Dn(O*.66,O,tt,8),pe=new Ft(Te,Ke);if(pe.position.copy(et).addScaledVector(He,tt/2),pe.quaternion.setFromUnitVectors(new W(0,1,0),He),pe.castShadow=!0,t.add(pe),C<=0){for(let Fe=0;Fe<150;Fe++){let ue=be()*6.283,he=Math.acos(2*be()-1),Ne=.95*Math.cbrt(be());Ze.push([j.x+Ne*Math.sin(he)*Math.cos(ue),j.y+Ne*Math.sin(he)*Math.sin(ue),j.z+Ne*.62*Math.cos(he),be(),be()])}return}let Ie=C>2?4:3;for(let Fe=0;Fe<Ie;Fe++){let ue=He.clone().add(new W((be()-.5)*1.5,(be()-.5)*1.5,.15+be()*.35)).normalize();le(j,ue,tt*(.62+be()*.2),O*.62,C-1)}};le(new W(re,ae,-.1),new W(.08,-.05,1).normalize(),U,.24,3)};ct(-5.6,3.4,1.7,21),ct(B-1,-8.9,1.9,77),ct(1.5,9.6,1.7,41);{let re=new Xt;re.setAttribute("position",new wt([0,0,0,.06,.11,0,0,.26,0,-.06,.11,0],3)),re.setIndex([0,1,2,0,2,3]),re.computeVertexNormals();let ae=new Hn(re,new Jt({color:16777215,side:kn,roughness:.7}),Ze.length),U=new Zn;Ze.forEach(([Oe,be,Ke,le,et],He)=>{m.setFromEuler(U.set(le*6,et*6,le*9)),f.compose(new W(Oe,be,Ke),m,_.setScalar(.8+et*.7)),ae.setMatrixAt(He,f),ae.setColorAt(He,S.setHSL(.24+le*.05,.46,.22+et*.16))}),ae.castShadow=ae.receiveShadow=!0,ae.frustumCulled=!1,t.add(ae)}let ce=(re,ae,U,Oe,be=0,Ke=1)=>{let le=new Ft(new sa(re.map(([et,He])=>new De(et,He)),36),ae);return le.rotation.x=Math.PI/2,le.position.set(U,Oe,be),le.scale.setScalar(Ke),le.castShadow=le.receiveShadow=!0,t.add(le),le},Le=[[0,0],[.07,.005],[.125,.05],[.15,.11],[.13,.17],[.07,.205],[.055,.225],[.075,.25],[.085,.255],[.06,.24]],$e=lr({color:12083770,dark:8206880,strata:.2,depthDark:0});ce(Le,Da(),-.75,Pn+.52),ce(Le,Da({color:12088115}),-.75,Pn+.52,.235,.72),ce(Le,$e,-1.2,Pn+.6,0,1.1),ce(Le,$e,-.6,-Pn-.6,0,1.2),ce(Le,$e,-1.05,-Pn-.7,0,.8);let qe=new Hn(new Er(.4,.5,5,5),new Jt({map:du(2),side:kn,roughness:.95}),22);for(let re=0;re<22;re++){let ae=(re+.5)/22,U=-ne+ae*ne*2;m.setFromEuler(new Zn(Math.PI/2,-Math.PI/2+(h()-.5)*.5,0,"XYZ")),f.compose(new W(B+0,U,2.46-6*ae*(1-ae)*.62),m,_.setScalar(1)),qe.setMatrixAt(re,f)}qe.castShadow=!0,t.add(qe);{let re=[];for(let ae=0;ae<=60;ae++){let U=ae/60;re.push(new W(B,-ne+U*ne*2,2.72-6*U*(1-U)*.62))}t.add(new Ft(new Qr(new Tr(re),80,.008,5),new Jt({color:3811868})));for(let ae of[-1,1]){let U=new Ft(new Dn(.04,.06,2.9,10),new Jt({color:5914920,roughness:.9}));U.rotation.x=Math.PI/2,U.position.set(B,ae*ne,1.4),U.castShadow=!0,t.add(U)}}let Re=[],rt=new nn;for(let re of[-1,1])for(let ae=0;ae<4;ae++){let U=new Ft(new wn(.52,.9,.12),a);U.position.set(-1.75-ae*.62,re*(Pn+1.35),.02),U.receiveShadow=!0,t.add(U),Re.push(U)}let Rt=new ei(1,8,6).scale(.028,.012,.05),Se=new Jt({color:6262586,roughness:.6}),ke=[];for(let re of Re)for(let ae=0;ae<8;ae++){let U=new nn;for(let Oe=0;Oe<5;Oe++){let be=new Ft(Rt,Se),Ke=Oe*2.4;be.position.set(Math.cos(Ke)*.025,Math.sin(Ke)*.025,.03+Oe*.022),be.rotation.set(Math.sin(Ke)*.9,Math.cos(Ke)*.9,0),be.castShadow=!0,U.add(be)}U.position.set(re.position.x-.13+ae%2*.26,re.position.y-.33+Math.floor(ae/2)*.22,.08),U.scale.setScalar(.001),t.add(U),ke.push(U)}let pt=new Rr(16765082,3.7);pt.position.set(-9,13,8),pt.target.position.set(5,-2,0),pt.castShadow=!0,pt.shadow.mapSize.set(i,i),Object.assign(pt.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:40}),pt.shadow.bias=-6e-4,pt.shadow.normalBias=.02,e.add(pt,pt.target),e.add(new ha(11127014,8014374,.72));let xe=new Rr(9417948,.42);xe.position.set(8,6,-8),e.add(xe);let Ce=420,Ue=new Float32Array(Ce*3);for(let re=0;re<Ce;re++)Ue[3*re]=-3+h()*15,Ue[3*re+1]=(h()-.5)*6,Ue[3*re+2]=-Ir+h()*(Ir+1.6);let Ye=new Xt;Ye.setAttribute("position",new cn(Ue,3));let ze=document.createElement("canvas");ze.width=ze.height=32;{let re=ze.getContext("2d"),ae=re.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"rgba(255,255,255,1)"),ae.addColorStop(1,"rgba(255,255,255,0)"),re.fillStyle=ae,re.fillRect(0,0,32,32)}let _t=new Jr(Ye,new wr({size:.022,map:new ji(ze),color:16771520,transparent:!0,opacity:.5,depthWrite:!1}));t.add(_t);let ot=new ei(1,20,14);{let re=ot.attributes.position;for(let ae=0;ae<re.count;ae++){let U=re.getX(ae),Oe=re.getY(ae),be=re.getZ(ae),Ke=1+.1*Math.sin(U*4.1+1)*Math.cos(Oe*3.7)+.07*Math.sin(be*7+U*5);re.setXYZ(ae,U*Ke,Oe*Ke,be*Ke)}ot.computeVertexNormals()}let xt=new Hn(ot,u,Ge.clods);return xt.castShadow=xt.receiveShadow=!0,xt.frustumCulled=!1,t.add(xt),{scene:e,P:t,sun:pt,clods:xt,plants:ke,dust:_t,mud:a,stone:n,count:[...A.values()].reduce((re,ae)=>re+ae.length,0),grow(re){ke.forEach((ae,U)=>{let Oe=Math.min(1,Math.max(0,re-U));ae.scale.setScalar(Math.max(.001,Oe*(1.3+.5*Math.sin(U*7.1))))})},air(re){let ae=Ye.attributes.position;for(let U=0;U<Ce;U++)ae.array[3*U+2]+=9e-4*Math.sin(U+re*.3)+4e-4,ae.array[3*U]+=7e-4*Math.cos(U*2.1+re*.2),ae.array[3*U+2]>1.6&&(ae.array[3*U+2]=-Ir);ae.needsUpdate=!0}}}function Eg(i,e,{shadows:t=2048,keep:n=!1,ratio:r=1}={}){let s=new tu({antialias:!0,preserveDrawingBuffer:n,powerPreference:"high-performance"});s.setPixelRatio(r),s.setSize(i,e),s.shadowMap.enabled=!0,s.shadowMap.type=ns,s.toneMapping=ga,s.toneMappingExposure=1;let a=Tg({shadows:t}),l=new fu(a),u=new io(s);a.scene.environment=u.fromScene(new pu,.04).texture,a.scene.environmentIntensity=.32;let h=new pn(42,i/e,.03,160);return{rd:s,well:a,view:l,cam:h,look(f,m){h.position.set(f[0],f[2],-f[1]),h.lookAt(m[0],m[2],-m[1])},draw(){s.render(a.scene,h)}}}var $t=i=>document.querySelector(i),ho=(i,e,t)=>Math.min(t,Math.max(e,i)),Ag=(i,e,t)=>i+(e-i)*t,g1={down:"Going down. 26 steps.",aim:"Finding the cut in the mud",line:"Walking to the cut",square:"Squaring up",lower:"Lowering the pan",scoop:"Pushing into the mud",lift:"Tipping the pan back so nothing falls out",back:"Backing off",turnUp:"Turning round",up:"Climbing with a full pan",tip:"Tipping it out on the garden",turnDown:"Turning round"},In=Eg(innerWidth,innerHeight,{ratio:Math.min(devicePixelRatio,1.5)});$t("#view").append(In.rd.domElement);addEventListener("resize",()=>{In.rd.setSize(innerWidth,innerHeight),In.cam.aspect=innerWidth/innerHeight,In.cam.updateProjectionMatrix()});var[_1,qd]=await Promise.all([Gf({locateFile:i=>i.endsWith(".wasm")?"mujoco.wasm":i}),fetch("data/brains.json").then(i=>i.json())]),Lr=qd.gens,v1={up:ou(qd.up),down:ou(qd.down)},Lg=.85,En,Tn,_u="work",ds=Lr.length-1,Ua=1,lo="follow",Yd=0,y1=0,Oa=0,Zd=null,ur=0,Ng=i=>{let e=En;En=new au(_1,ag({world:cg(),robot:i,clods:lg(),mu:Lg})),e&&e.free()};function Ba(){_u="work",Ng({x:-1.2,z:.23}),Tn=new cu(En,v1),Tn.slump(),document.body.dataset.mode="work"}function za(i){_u="learn",ds=i;let e=x1(i);Ng({x:Ge.xb+1,z:.23-Ge.depth,yaw:Math.PI,load:.75}),En.arm=e.carry,En.curl=e.curl,Zd={G:e,t:0,best:0},ur=0,Tn=null,document.body.dataset.mode="learn",S1()}var x1=i=>{let e=Lr[i].x.slice();return ou(e.length<15?e.concat(0):e)};function S1(){let i=Lr[ds];$t("#gnum").textContent=i.name,$t("#gnote").textContent=i.note||"",$t("#gen").value=ds,$t("#chart").querySelectorAll("i").forEach((e,t)=>e.classList.toggle("on",t===ds))}$t("#gen").max=Lr.length-1;$t("#chart").innerHTML=Lr.map((i,e)=>`<i style="height:${6+94*i.steps/26}%" title="${i.name}: ${i.steps} steps" data-i="${e}"></i>`).join("");$t("#chart").onclick=i=>i.target.dataset.i&&za(+i.target.dataset.i);$t("#gen").oninput=i=>za(+i.target.value);$t("#bWork").onclick=Ba;$t("#bLearn").onclick=()=>za(0);$t("#speed").onclick=()=>{Ua=Ua===1?2:Ua===2?4:1,$t("#speed").textContent=Ua+"\xD7 speed"};for(let i of document.querySelectorAll("[data-cam]"))i.onclick=()=>{lo=i.dataset.cam,document.querySelectorAll("[data-cam]").forEach(e=>e.setAttribute("aria-pressed",e===i)),ii=null};var hs=!1;$t("#rain").onclick=()=>{hs=!hs,$t("#rain").setAttribute("aria-pressed",hs);let i=En.model.geom_friction,e=hs?.5:2;for(let t=0;t<i.length;t+=3)i[t]*=e;Lg=hs?.425:.85,vu.visible=hs};$t("#push").onclick=()=>Jd((Math.random()<.5?-1:1)*1.5,.5);$t("#about").onclick=()=>$t("#info").showModal();$t("#info").onclick=i=>{(i.target.id==="info"||i.target.dataset.x!==void 0)&&$t("#info").close()};function Jd(i,e=.4){let t=En.data.qvel;t[1]+=i,t[2]+=e,t[3]+=-i*1.6,Fg(.3,180)}var jd=700,Dg=new Float32Array(jd*6),Qd=new Xt;Qd.setAttribute("position",new cn(Dg,3));var vu=new Zr(Qd,new br({color:13623530,transparent:!0,opacity:.35}));vu.visible=!1;vu.frustumCulled=!1;In.well.P.add(vu);var M1=Array.from({length:jd},()=>[Math.random()*16-4,Math.random()*9-4.5,Math.random()*7-4]),ni=null,b1=()=>{ni||(ni=new AudioContext),ni.resume()};addEventListener("pointerdown",b1,{once:!0});function Fg(i,e=900){if(!ni||uo)return;let t=ni.currentTime,n=ni.createOscillator(),r=ni.createGain();n.type="triangle",n.frequency.setValueAtTime(e*(.85+Math.random()*.3),t),n.frequency.exponentialRampToValueAtTime(e*.35,t+.05),r.gain.setValueAtTime(i*.12,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.07),n.connect(r).connect(ni.destination),n.start(t),n.stop(t+.08)}function w1(){if(!ni||uo)return;let i=ni.currentTime;[1180,1770,2960].forEach((e,t)=>{let n=ni.createOscillator(),r=ni.createGain();n.frequency.value=e,r.gain.setValueAtTime(.05/(t+1),i),r.gain.exponentialRampToValueAtTime(1e-4,i+1.6),n.connect(r).connect(ni.destination),n.start(i),n.stop(i+1.7)})}var uo=!1;$t("#mute").onclick=()=>{uo=!uo,$t("#mute").setAttribute("aria-pressed",uo),$t("#mute").textContent=uo?"Sound off":"Sound on"};var ii=null,Mi=null,Kd=1,ka=In.rd.domElement,bi=[3,-2,1],$d=[0,0,0],Rg=new ma;ka.onpointerdown=i=>{Mi=[i.clientX,i.clientY,0],ka.setPointerCapture(i.pointerId)};ka.onpointermove=i=>{if(!Mi)return;let e=i.clientX-Mi[0],t=i.clientY-Mi[1];if(Mi[2]+=Math.abs(e)+Math.abs(t),Mi[2]>6){if(!ii){let n=En.s;ii=[Math.atan2(bi[1]-n.y,bi[0]-n.x),.45,Math.hypot(bi[0]-n.x,bi[1]-n.y,bi[2]-n.z)]}ii[0]-=e*.006,ii[1]=ho(ii[1]+t*.005,-.1,1.4)}Mi[0]=i.clientX,Mi[1]=i.clientY};ka.onpointerup=i=>{Mi&&Mi[2]<6&&(Rg.setFromCamera(new De(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),In.cam),Rg.intersectObject(In.view.B.robot,!0).length&&Jd((Math.random()<.5?-1:1)*1.7,.6)),Mi=null};ka.addEventListener("wheel",i=>{i.preventDefault(),Kd=ho(Kd*(1+i.deltaY*.001),.45,2.6),ii&&(ii[2]=ho(ii[2]*(1+i.deltaY*.001),.6,12))},{passive:!1});function T1(i){let e=En.s,t=Math.cos(e.yaw),n=Math.sin(e.yaw),r,s,a=2.4;if(ii){let[u,h,f]=ii;s=[e.x,e.y,e.z+.05],r=[e.x+Math.cos(u)*Math.cos(h)*f,e.y+Math.sin(u)*Math.cos(h)*f,e.z+Math.sin(h)*f],a=9}else if(lo==="eye"){r=[e.x+t*.4,e.y+n*.4,e.z+.17];let u=Math.sin(e.pitch);s=[e.x+t*2,e.y+n*2,e.z+.06-u*1.6],a=14}else if(lo==="wide")r=[12.2,-2.1,-1.5],s=[e.x*.55+1.6,e.y*.3,e.z*.7-.4],a=2;else{let u=Math.cos(e.yaw)<0,h=1.75*Kd*(innerWidth<innerHeight?1.5:1);r=[e.x+(u?-.55:.95)*h,e.y-.82*h,e.z+(u?.55:.42)*h],r[1]=ho(r[1],-1.5,1.5),s=[e.x+(u?-.1:.12),e.y*.6,e.z+.02]}let l=1-Math.exp(-a*i);for(let u=0;u<3;u++)bi[u]=Ag(bi[u],r[u],l),$d[u]=Ag($d[u],s[u],Math.min(1,l*2));lo!=="wide"&&(bi[2]=Math.max(bi[2],fd(bi[0])+.12)),In.cam.fov=lo==="eye"&&!ii?74:lo==="wide"&&!ii?46:40,In.cam.updateProjectionMatrix(),In.look(bi,$d)}var E1=i=>ho(Math.round((Ge.xb+.3-i)/Ge.run),0,26),Cg=0,Pg="";function Ug(){if(Yd+=.016,_u==="work")if(Tn.tick(.016),Tn.state!==Pg&&(Tn.state==="turnDown"&&(y1+=Tn.atTop||0,w1()),Pg=Tn.state),En.s.up<.1){if(Oa+=.016,Oa>2.2){Oa=0;let t=Tn.loads;Ba(),Tn.loads=t}}else Oa=0;else{let t=Zd;if(t.t+=.016,ur)En.step(ls,{go:0,turn:0},En.s.yaw),t.after=(t.after||0)+.016,t.after>2.4&&(ds<Lr.length-1&&ur!==2||ds<Lr.length-1&&A1?za(Math.min(Lr.length-1,ds+1)):t.after>4&&Ba());else{let n=En.step(t.G,{go:t.t>.5?1:0,turn:0},Math.PI-Math.cos(Math.PI)*0+ho(En.s.y*1.1,-.5,.5));t.best=Math.max(t.best,E1(n.x)),n.up<.1?ur=1:n.x<-.9?ur=2:t.t>45&&(ur=3)}}let e=Math.floor(En.s.x/Ge.run);e!==Cg&&(Cg=e,Fg(.8))}var A1=!0;function R1(){let i=En.s;if(_u==="work")$t("#state").textContent=Oa?"On its back. Setting it upright\u2026":g1[Tn.state],$t("#count").textContent=Math.max(0,Tn.aboard())&&Tn.state!=="scoop"?`${Tn.aboard()} lumps in the pan`:"",$t("#mudkg").textContent=(Tn.loads*.1).toFixed(1);else{let e=Zd;$t("#state").textContent=ur===1?`Toppled after ${e.best} step${e.best===1?"":"s"}`:ur===2?"Reached the top":ur===3?`Stuck on step ${e.best}`:`Step ${e.best} of 26`,$t("#count").textContent=""}}Ba();document.body.classList.add("ready");var Ig=performance.now(),mu=0,gu=0,C1=0;function Og(i){requestAnimationFrame(Og);let e=Math.min(.1,(i-Ig)/1e3);Ig=i,mu+=e*Ua;let t=0;for(;mu>.016&&t<10;)Ug(),mu-=.016,t++;if(t===10&&(mu=0),In.view.show(bg(En),Yd),In.well.grow(6+(Tn?Tn.loads*.9:0)),In.well.air(Yd),hs){for(let n=0;n<jd;n++){let r=M1[n];r[2]-=e*7,r[2]<fd(r[0])-.1&&(r[2]=3),Dg.set([r[0],r[1],r[2],r[0]+.01,r[1],r[2]+.14],n*6)}Qd.attributes.position.needsUpdate=!0}T1(e),In.draw(),++C1%6===0&&R1(),e>.04?++gu===60&&(In.rd.setPixelRatio(Math.max(.75,In.rd.getPixelRatio()*.75)),gu=0):gu=Math.max(0,gu-1)}requestAnimationFrame(Og);window.__m={get sim(){return En},get job(){return Tn},work:Ba,learn:za,push:Jd,phys:Ug};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
