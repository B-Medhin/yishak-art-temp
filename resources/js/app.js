// Import Vue and createApp from Vue 3
import { createApp, h } from 'vue';

// Import Inertia and Inertia Vue 3 adapter
import { createInertiaApp } from '@inertiajs/inertia-vue3';

// Import Bootstrap CSS and JS
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Import Inertia progress indicator (optional)
import { InertiaProgress } from '@inertiajs/progress';

InertiaProgress.init();

// Create the Inertia app
createInertiaApp({
  resolve: name => import(`./Pages/${name}`),
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .use(plugin)
      .mount(el);
  },
});
