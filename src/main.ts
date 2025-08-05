import { createApp } from "vue"
import App from "./App.vue"
import router from "./router"
import { createPinia } from "pinia"
import "./styles/index.scss"
import "element-plus/dist/index.css"
import "nprogress/nprogress.css"
import { setupDirectives } from "./directives"

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
setupDirectives(app)

app.mount("#app")
