/**
 * 封装 wx.request 网络请求
 * 统一处理请求/响应/错误
 */
const app = getApp()

const request = (options) => {
    return new Promise((resolve, reject) => {
        const url = app.globalData.baseUrl + options.url

        wx.request({
            url: url,
            method: options.method || 'GET',
            data: options.data || {},
            header: {
                'Content-Type': 'application/json',
                ...options.header
            },
            success(res) {
                if (res.statusCode === 200) {
                    // 后端统一返回 {code, message, data}
                    if (res.data.code === 200) {
                        resolve(res.data.data)
                    } else {
                        wx.showToast({
                            title: res.data.message || '请求失败',
                            icon: 'none'
                        })
                        reject(res.data)
                    }
                } else {
                    wx.showToast({
                        title: '网络请求失败',
                        icon: 'none'
                    })
                    reject(res)
                }
            },
            fail(err) {
                wx.showToast({
                    title: '网络连接失败',
                    icon: 'none'
                })
                reject(err)
            }
        })
    })
}

// 便捷方法
const get = (url, data) => request({ url, method: 'GET', data })
const post = (url, data) => request({ url, method: 'POST', data })
const put = (url, data) => request({ url, method: 'PUT', data })
const del = (url, data) => request({ url, method: 'DELETE', data })

module.exports = {
    request,
    get,
    post,
    put,
    del
}
