import App from './App'
import Vue from 'vue'
import './uni.promisify.adaptor'


let jweixin = require('jweixin-module')  
Vue.prototype.$wx = jweixin;


Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
