import {readFileSync, accessSync} from 'node:fs';
const demos = Object.values(JSON.parse(readFileSync('site/demos/manifest.json','utf8')));
if(demos.length !== 9) throw Error('Missing portfolio demo');
for(const path of ['/', ...demos]) accessSync('site'+path+'index.html');
accessSync('site/brand/nord-logo-icon.svg');
