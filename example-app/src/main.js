import './style.css';

import { Capacitor } from '@capacitor/core';
import { AndroidSettings, IOSSettings, NativeSettings } from '@capgo/capacitor-native-settings';
// @capgo/capacitor-updater has no Capacitor 9 release yet. No-op stand-in for the example app until it does.
const CapacitorUpdater = {
  notifyAppReady: async () => undefined,
};

const output = document.getElementById('plugin-output');
const androidSelect = document.getElementById('android-setting');
const iosSelect = document.getElementById('ios-setting');
const openButton = document.getElementById('open-settings');
const openAndroidButton = document.getElementById('open-android');
const openIOSButton = document.getElementById('open-ios');
const versionButton = document.getElementById('get-version');

const setOutput = (value) => {
  output.textContent = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
};

for (const [label, value] of Object.entries(AndroidSettings)) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = `${label} (${value})`;
  if (value === AndroidSettings.ApplicationDetails) {
    option.selected = true;
  }
  androidSelect.appendChild(option);
}

for (const [label, value] of Object.entries(IOSSettings)) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = `${label} (${value})`;
  if (value === IOSSettings.App) {
    option.selected = true;
  }
  iosSelect.appendChild(option);
}

if (Capacitor.isNativePlatform()) {
  void CapacitorUpdater.notifyAppReady().catch((error) => {
    console.error('CapacitorUpdater.notifyAppReady failed', error);
  });
}

openButton.addEventListener('click', async () => {
  try {
    const result = await NativeSettings.open({
      optionAndroid: androidSelect.value,
      optionIOS: iosSelect.value,
    });
    setOutput(result);
  } catch (error) {
    setOutput(`Error: ${error?.message ?? error}`);
  }
});

openAndroidButton.addEventListener('click', async () => {
  try {
    const result = await NativeSettings.openAndroid({
      option: androidSelect.value,
    });
    setOutput(result);
  } catch (error) {
    setOutput(`Error: ${error?.message ?? error}`);
  }
});

openIOSButton.addEventListener('click', async () => {
  try {
    const result = await NativeSettings.openIOS({
      option: iosSelect.value,
    });
    setOutput(result);
  } catch (error) {
    setOutput(`Error: ${error?.message ?? error}`);
  }
});

versionButton.addEventListener('click', async () => {
  try {
    const result = await NativeSettings.getPluginVersion();
    setOutput(result);
  } catch (error) {
    setOutput(`Error: ${error?.message ?? error}`);
  }
});
