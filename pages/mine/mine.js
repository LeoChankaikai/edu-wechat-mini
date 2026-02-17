// pages/mine/mine.js
Page({
    data: {},

    onMenuTap(e) {
        const type = e.currentTarget.dataset.type
        wx.showToast({
            title: `${type} 功能开发中`,
            icon: 'none'
        })
    }
})
