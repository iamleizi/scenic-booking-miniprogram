const app = getApp()
const { cities } = require('../../data/spots')
Page({ data:{ cities, current:'北京' }, onShow(){ this.setData({ current: app.globalData.currentCity || '北京' }) }, pick(e){ app.globalData.currentCity = e.currentTarget.dataset.city; wx.showToast({ title:'已切换到'+app.globalData.currentCity, icon:'none' }); setTimeout(()=>wx.navigateBack(), 400) } })
