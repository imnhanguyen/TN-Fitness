/** Explicit local-only sync of upstream MIT data at a pinned commit. No upload or credentials. */
import {mkdtemp, mkdir, cp, rm, access, readFile, writeFile, rename} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {SOURCE} from '../src/core.mjs';
const root=resolve(import.meta.dirname,'..'),target=join(root,'public','data');
try{await access(target);throw Error("public/data already exists. Move or back it up before syncing; refusing to overwrite.")}catch(e){if(e.code!=='ENOENT')throw e}
const work=await mkdtemp(join(tmpdir(),'tn-fitness-3d-'));
const run=(...args)=>execFileSync('git',args,{cwd:work,stdio:'inherit'});
const stage=join(root,'public','.data-staging-'+process.pid);
try{
 run('init','-q');run('remote','add','origin',SOURCE.repo+'.git');
 run('sparse-checkout','init','--cone');run('sparse-checkout','set','data');
 run('fetch','--depth','1','--filter=blob:none','origin',SOURCE.commit);run('checkout','--detach','FETCH_HEAD');
 const originCatalog=JSON.parse(await readFile(join(work,'data','catalog.json'),'utf8'));
 const localCatalog=JSON.parse(await readFile(join(root,'data','catalog.json'),'utf8'));
 if(JSON.stringify(originCatalog)!==JSON.stringify(localCatalog))throw Error('Catalog differs from pinned commit, aborting');
 // Verify both body files for every exercise before installing.
 for(const e of localCatalog)for(const body of ['male','female'])await access(join(work,'data','clips',e.id+'-'+body+'.bin'));
 for(const p of ['rigs','skins','equipment','equipment/gym3d-LICENSE.txt'])await access(join(work,'data',p));
 await mkdir(join(root,'public'),{recursive:true});await cp(join(work,'data'),stage,{recursive:true,errorOnExist:true,force:false});
 await cp(join(root,'licenses','TALKTOFIT-MIT.txt'),join(stage,'TALKTOFIT-MIT.txt'));await writeFile(join(stage,'TN-SOURCE.json'),JSON.stringify(SOURCE,null,2)+'\n');
 await rename(stage,target);console.log('Pinned assets installed locally. No files uploaded.');
}finally{await rm(work,{recursive:true,force:true});await rm(stage,{recursive:true,force:true})}
