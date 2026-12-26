import { Capacitor } from '@capacitor/core';
import { BleClient } from '@capacitor-community/bluetooth-le';

// A narrow Web Bluetooth-compatible adapter. Only the RaceBox UART notification
// characteristic is exposed; this implementation never writes commands.
const SERVICE='6e400001-b5a3-f393-e0a9-e50e24dcca9e';
const TX='6e400003-b5a3-f393-e0a9-e50e24dcca9e';
function events(){
 const listeners=new Map();
 return {
  addEventListener(type,fn){if(!listeners.has(type))listeners.set(type,new Set());listeners.get(type).add(fn)},
  removeEventListener(type,fn){listeners.get(type)?.delete(fn)},
  emit(type,event){for(const fn of listeners.get(type)||[])fn(event)}
 };
}
let initialized=false;
async function requestDevice(){
 if(!initialized){await BleClient.initialize();initialized=true}
 const device=await BleClient.requestDevice({namePrefix:'RaceBox',optionalServices:[SERVICE]});
 const deviceId=device.deviceId;
 let subscribing=false;
 const peripheral={name:device.name||'RaceBox',...events(),gatt:null};
 const gatt={connected:false,async connect(){
  await BleClient.connect(deviceId,()=>{gatt.connected=false;subscribing=false;peripheral.emit('gattserverdisconnected',{target:peripheral})});
  gatt.connected=true;
  return {async getPrimaryService(uuid){
   if(uuid.toLowerCase()!==SERVICE)throw new Error('Servicio Bluetooth no permitido.');
   return {async getCharacteristic(uuid){
    if(uuid.toLowerCase()!==TX)throw new Error('Característica Bluetooth no permitida.');
    const characteristic={...events(),async startNotifications(){
     await BleClient.startNotifications(deviceId,SERVICE,TX,value=>{characteristic.emit('characteristicvaluechanged',{target:{value}})});
     subscribing=true;return characteristic;
    }};
    return characteristic;
   }};
  }};
 },disconnect(){
  gatt.connected=false;
  // Disconnect immediately; the device stops delivering notifications on link close.
  subscribing=false;
  void BleClient.disconnect(deviceId).catch(()=>{});
 }};
 peripheral.gatt=gatt;return peripheral;
}
if(Capacitor.isNativePlatform())window.TelemetriaNativeBluetooth=Object.freeze({requestDevice});
