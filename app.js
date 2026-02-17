// app.js
App({
  onLaunch() {
    console.log('教育小程序启动')
  },

  globalData: {
    // 后端 API 地址（开发环境使用本地地址）
    baseUrl: 'http://127.0.0.1:8080',
    userInfo: null
  }
})
