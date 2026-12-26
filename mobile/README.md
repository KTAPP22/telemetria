# TELEMETRIA para iPhone

Versión híbrida de TELEMETRIA con Capacitor 7 y Bluetooth LE nativo. Comparte exactamente el código de `../index.html`. La versión GitHub Pages continúa usando Web Bluetooth; no requiere Node ni este directorio.

## Preparar el proyecto (Mac)
1. Instala Xcode y sus Command Line Tools, Node.js 20+ y CocoaPods.
2. Descarga/clona el repositorio y ejecuta:
   ```sh
   cd mobile
   npm install
   npm run ios:open
   ```
3. En Xcode selecciona el target App, Signing & Capabilities, activa Automatically manage signing y selecciona tu equipo Apple. Si el identificador de paquete no está disponible, utiliza uno único bajo tu cuenta.
4. Conecta el iPhone por USB, habilita Developer Mode si se solicita, selecciona el iPhone y pulsa Run.
5. En TELEMETRIA abre Inicio → Probar RaceBox Mini S → Buscar y conectar. Autoriza Bluetooth y selecciona tu RaceBox. Cierra la app oficial de RaceBox antes de probar.

La aplicación solo se suscribe a notificaciones UART BLE; no escribe comandos ni modifica el firmware. Los datos del diagnóstico permanecen en memoria del dispositivo, no se envían a servidores. La prueba aún no alimenta los cálculos de vuelta o el historial. No se usan sensores simulados fuera de Demo.

## Compilación sin firma para comprobación
`npm run ios:build` compila para simulador. El simulador no permite verificar el RaceBox físico; el binario de simulador **no se instala en un iPhone**. Para una instalación física necesitas la firma/provisión de Apple.

Para una actualización: `npm run ios:setup`. El script genera el proyecto iOS local, añade la descripción de permiso Bluetooth y sincroniza los archivos web. Se conserva la configuración de firma local.

Referencias: https://capacitorjs.com/docs/v7/ios y https://github.com/capacitor-community/bluetooth-le/tree/v7.2.0.
