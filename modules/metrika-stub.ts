import { addImports, createResolver, defineNuxtModule } from '@nuxt/kit';

export default defineNuxtModule({
  meta: {
    name: 'metrika-stub',
  },
  setup(_, nuxt) {
    if (nuxt.options.modules.includes('nuxt-yandex-metrika')) return;

    const { resolve } = createResolver(import.meta.url);

    addImports({
      name: 'useYandexMetrika',
      from: resolve('./runtime/metrika-stub'),
    });
  },
});
