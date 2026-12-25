/** Single offline HTML catalog; 3D deliberately unavailable without the Vite setup. */
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..'),read=p=>readFileSync(resolve(root,p),'utf8');
const catalog=read('data/catalog.json').replaceAll('<','\\u003c');
const core=read('src/core.mjs').replace(/^export /gm,'');
let main=read('src/main.mjs').replace(/^import .*;\r?\n/gm,'').replace("const {createViewer}=await import('./viewer.ts');","throw new Error('Offline catalog: 3D needs the full player setup'); const createViewer = null;").replace("import.meta.env.BASE_URL+'data'","'data'").replace("Bấm tải để phát clip đã đồng bộ trên thiết bị.","Bản ngoại tuyến: 3D cần cài đặt module Vite và đồng bộ tài nguyên.").replace("Không tải được 3D. Đồng bộ dữ liệu bằng npm run sync:data và kiểm tra WebGL. Danh mục vẫn sử dụng được.","Bản ngoại tuyến không phát 3D. Danh mục, yêu thích và xuất JSON vẫn hoạt động.").replace('<a href="./licenses.html">Giấy phép</a>','<a href="#licenses">Giấy phép MIT</a>');
const license=read('licenses/TALKTOFIT-MIT.txt'),gym=read('licenses/GYM3D-MIT.txt');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const script='const catalog='+catalog+';\n'+core+'\n'+main;
const html='<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TN Fitness · Danh mục ngoại tuyến</title><style>'+read('src/style.css')+'</style><body><div id="app"></div><section id="licenses" style="max-width:900px;margin:auto;padding:24px"><details><summary>Giấy phép của dữ liệu và thiết bị (MIT)</summary><pre style="white-space:pre-wrap">'+esc(license)+'\n\n'+esc(gym)+'</pre></details></section><script>'+script.replaceAll('</script','<\\/script')+'</script></body></html>';
writeFileSync(resolve(root,'TN-Fitness-Exercise-Library-Offline.html'),html);console.log('Offline HTML generated; no npm dependencies needed.');
