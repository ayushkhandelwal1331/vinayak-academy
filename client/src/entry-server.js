import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { createPinia } from 'pinia';
import App from './App.vue';
import { makeRouter } from './router';

export async function render(path) {
  const router = makeRouter();
  const app = createSSRApp(App);
  app.use(createPinia());
  app.use(router);
  await router.push(path);
  await router.isReady();
  return renderToString(app);
}
