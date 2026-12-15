import { readFile,readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
export const sha=data=>createHash('sha256').update(data).digest('hex');
export async function walk(directory) {
 const files=[];
 for(const entry of await readdir(directory,{withFileTypes:true})){
  const path=directory+'/'+entry.name;
  if(entry.isDirectory())files.push(...await walk(path));else files.push(path);
 }
 return files.sort();
}
export async function gameFingerprint() {
 const hash=createHash('sha256');
 for(const path of [...await walk('game'),'shots.json','scripts/capture.mjs','scripts/verification-utils.mjs'])hash.update(path+'\0').update(await readFile(path)).update('\0');
 return hash.digest('hex');
}
