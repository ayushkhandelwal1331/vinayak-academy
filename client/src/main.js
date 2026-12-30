import { createApp, createSSRApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { makeRouter } from './router';
import { pageSeo, organization } from './seo/pages';
import './style.css';

function updateHead(route) {
  const seo = pageSeo(route.path);
  if (!seo) return;
  document.title = seo.title;
  for (const [selector, value] of [
    ['meta[name="description"]', seo.description],
    ['meta[property="og:title"]', seo.title],
    ['meta[property="og:description"]', seo.description],
    ['meta[property="og:url"]', seo.url],
  ]) document.querySelector(selector)?.setAttribute('content', value);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', seo.url);
  const jsonLd = document.querySelector('#academy-jsonld');
  if (jsonLd) jsonLd.textContent = JSON.stringify(organization);
}

const router = makeRouter();
const root = document.querySelector('#app');
const app = (root.hasChildNodes() ? createSSRApp : createApp)(App);
app.use(createPinia());
app.use(router);
router.afterEach(updateHead);
router.isReady().then(() => app.mount(root));
