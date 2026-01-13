/**
 * @format
 */

// --- START FIX ---
try {
    console.log('[Polyfill] Starting initialization...');

    // Use the Core registerCallableModule helper. 
    const registerCallableModule = require('react-native/Libraries/Core/registerCallableModule').default;
    const RCTDeviceEventEmitter = require('react-native/Libraries/EventEmitter/RCTDeviceEventEmitter').default;

    console.log('[Polyfill] Dependencies:', {
        registerCallableModule: !!registerCallableModule,
        RCTDeviceEventEmitter: !!RCTDeviceEventEmitter
    });

    if (registerCallableModule && RCTDeviceEventEmitter) {
        // Define a custom object that matches the Native interface
        const RCTEventEmitter = {
            receiveEvent: function (targetTag, eventName, eventData) {
                console.log(`[Polyfill] receiveEvent called: tag=${targetTag}, name=${eventName}`);
                // The native side calls this to emit events to JS.
                // We forward it to the standard DeviceEventEmitter.
                RCTDeviceEventEmitter.emit(eventName, eventData);
            },
            receiveTouches: function (eventTopLevelType, touches, changedIndices) {
                console.log(`[Polyfill] receiveTouches called`);
                // Touch events are usually handled differently, but mapping them here prevents crashes.
                RCTDeviceEventEmitter.emit(eventTopLevelType, touches);
            }
        };

        // Register our custom object as 'RCTEventEmitter'
        registerCallableModule('RCTEventEmitter', RCTEventEmitter);
        console.log('[Polyfill] Registered custom RCTEventEmitter with receiveEvent method.');
    } else {
        console.error('[Polyfill] Failed: Dependencies missing');
    }
} catch (e) {
    console.error('[Polyfill] Exception:', e);
}
// --- END FIX ---

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
