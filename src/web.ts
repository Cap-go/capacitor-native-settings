import { WebPlugin } from '@capacitor/core';

import type { NativeSettingsPlugin, OpenSettingsResult, PluginVersionResult } from './definitions';

export class NativeSettingsWeb extends WebPlugin implements NativeSettingsPlugin {
  async open(): Promise<OpenSettingsResult> {
    return { status: false };
  }

  async openAndroid(): Promise<OpenSettingsResult> {
    return { status: false };
  }

  async openIOS(): Promise<OpenSettingsResult> {
    return { status: false };
  }

  async getPluginVersion(): Promise<PluginVersionResult> {
    return {
      version: 'web',
    };
  }
}
