import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { createGetKcContextMock } from 'keycloakify/login/KcContext';
import Template from '../src/login/Template.vue';
import { i18nBuilder } from '../src/login/i18n/i18nBuilder';
import WebauthnRegister from '../src/login/pages/WebauthnRegister.vue';

describe('WebauthnRegister.vue script', () => {
  it('inserts the script when translations are already loaded on mount', async () => {
    const { getKcContextMock } = createGetKcContextMock({
      kcContextExtension: { themeName: 'keycloakify-vue', properties: {} },
      kcContextExtensionPerPage: {},
      overrides: {},
    });
    const kcContext = getKcContextMock({ pageId: 'webauthn-register.ftl' });

    const { useI18n } = i18nBuilder.build();
    // English is the fallback language, so nothing is fetched
    const { i18n } = useI18n({ kcContext: kcContext as any });
    expect(i18n.value.isFetchingTranslations).toBe(false);

    const wrapper = mount(WebauthnRegister, {
      attachTo: document.body,
      props: {
        kcContext: kcContext as any,
        i18n: i18n.value as any,
        Template: Template as any,
        doUseDefaultCss: false,
        classes: {},
      },
    });

    await vi.waitFor(() => {
      const scripts = [...document.head.querySelectorAll('script')];
      expect(scripts.some((script) => script.textContent?.includes('registerByWebAuthn'))).toBe(true);
    });

    wrapper.unmount();
  });
});
