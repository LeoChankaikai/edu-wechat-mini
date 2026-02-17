// pages/course/detail/detail.js
const { get } = require('../../../utils/request')

Page({
    data: {
        course: null,
        loading: false
    },

    onLoad(options) {
        const id = options.id
        if (id) {
            this.loadCourseDetail(id)
        }
    },

    // 加载课程详情
    async loadCourseDetail(id) {
        this.setData({ loading: true })
        try {
            const course = await get(`/api/courses/${id}`)
            this.setData({ course, loading: false })

            // 动态设置页面标题
            wx.setNavigationBarTitle({
                title: course.title
            })
        } catch (err) {
            console.error('加载课程详情失败:', err)
            this.setData({ loading: false })
        }
    },

    // 收藏（Demo 阶段仅提示）
    onCollectTap() {
        wx.showToast({
            title: '收藏成功',
            icon: 'success'
        })
    },

    // 购买（Demo 阶段仅提示）
    onBuyTap() {
        wx.showModal({
            title: '购买课程',
            content: `确认购买「${this.data.course.title}」？价格：¥${this.data.course.price}`,
            confirmText: '确认购买',
            success(res) {
                if (res.confirm) {
                    wx.showToast({
                        title: '购买成功！',
                        icon: 'success'
                    })
                }
            }
        })
    }
})
