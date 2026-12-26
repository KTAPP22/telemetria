import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const cwd=resolve(dirname(fileURLToPath(import.meta.url)),'..');
if(process.platform!=='darwin')throw Error('La compilación de iOS requiere macOS y Xcode.');
const run=(bin,args)=>execFileSync(bin,args,{cwd,stdio:'inherit'});
run('npm',['run','build']);
if(!existsSync(resolve(cwd,'ios/App/App.xcodeproj')))run('npx',['cap','add','ios']);
const plist=resolve(cwd,'ios/App/App/Info.plist');
const description='TELEMETRIA utiliza Bluetooth para conectarse a tu RaceBox Mini S y leer sus datos de telemetría.';
try{run('/usr/libexec/PlistBuddy',['-c','Set :NSBluetoothAlwaysUsageDescription '+description,plist])}catch{run('/usr/libexec/PlistBuddy',['-c','Add :NSBluetoothAlwaysUsageDescription string '+description,plist])}
run('npx',['cap','sync','ios']);
console.log('Proyecto iOS preparado. Selecciona tu equipo de firma en Xcode para instalar en un iPhone físico.');
