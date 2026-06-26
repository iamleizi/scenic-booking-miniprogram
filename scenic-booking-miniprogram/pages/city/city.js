const app = getApp()
const { spots, districts } = require('../../data/spots')
Page({
  data:{ city:'北京', districts, activeDistrict:'全部区域', list:spots },
  onShow(){ this.setData({ city: app.globalData.currentCity || '北京' }); this.filter() },
  selectDistrict(e){ this.setData({ activeDistrict:e.currentTarget.dataset.name }, () => this.filter()) },
  filter(){ const d=this.data.activeDistrict; this.setData({ list: d==='全部区域' ? spots : spots.filter(s=>s.district===d) }) },
  goDetail(e){ wx.navigateTo({ url:`/pages/detail/detail?id=${e.currentTarget.dataset.id}` }) },
  goSearch(){ wx.navigateTo({ url:'/pages/search/search' }) },
  goCitySwitch(){ wx.navigateTo({ url:'/pages/city-switch/city-switch' }) }
})
