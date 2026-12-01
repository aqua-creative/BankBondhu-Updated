import {rm,mkdir,cp} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist');await cp('src','dist/src',{recursive:true});await cp('index.html','dist/index.html');console.log('Static production build ready in dist/.');
