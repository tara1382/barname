import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
const assets={};for(const file of ['index.html','login.html','style.css','app.js','auth.js'])assets['/'+file]=readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
const code=readFileSync(new URL('../worker/index.mjs',import.meta.url),'utf8').replace('/* ASSETS */ {}',JSON.stringify(assets));
mkdirSync(new URL('../dist/server/',import.meta.url),{recursive:true});mkdirSync(new URL('../dist/.openai/',import.meta.url),{recursive:true});
writeFileSync(new URL('../dist/server/index.js',import.meta.url),code);
// Hosting configuration belongs to publication; local startup does not require it.
const hosting=new URL('../.openai/hosting.json',import.meta.url);
if(existsSync(hosting))writeFileSync(new URL('../dist/.openai/hosting.json',import.meta.url),readFileSync(hosting));
console.log('Built Worker with embedded application and sign-in assets.');
