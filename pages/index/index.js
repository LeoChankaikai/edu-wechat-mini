// pages/index/index.js
const { get } = require('../../utils/request')

Page({
    data: {
        categories: [],       // 分类列表
        courses: [],          // 课程列表
        currentCategory: null, // 当前选中的分类 ID（null=全部）
        currentCategoryName: '推荐课程',
        loading: false
    },

    onLoad() {
        this.loadCategories()
        this.loadCourses()
    },

    // 下拉刷新
    onPullDownRefresh() {
        this.loadCourses().then(() => {
            wx.stopPullDownRefresh()
        })
    },

    // 加载分类列表
    async loadCategories() {
        try {
            const categories = await get('/api/categories')
            this.setData({ categories })
        } catch (err) {
            console.error('加载分类失败:', err)
        }
    },

    // 加载课程列表
    async loadCourses() {
        this.setData({ loading: true })
        try {
            const categoryId = this.data.currentCategory
            const url = categoryId
                ? `/api/courses?categoryId=${categoryId}`
                : '/api/courses'
            const courses = await get(url)
            this.setData({ courses, loading: false })
        } catch (err) {
            console.error('加载课程失败:', err)
            this.setData({ loading: false })
        }
    },

    // 点击分类
    onCategoryTap(e) {
        const id = e.currentTarget.dataset.id || null
        const category = this.data.categories.find(c => c.id === id)
        this.setData({
            currentCategory: id,
            currentCategoryName: category ? category.name : '推荐课程'
        })
        this.loadCourses()
    },

    // 点击课程卡片 → 跳转课程详情
    onCourseTap(e) {
        const id = e.currentTarget.dataset.id
        wx.navigateTo({
            url: `/pages/course/detail/detail?id=${id}`
        })
    }
})
