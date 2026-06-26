const app = getApp()
const { spots, districts } = require('../../data/spots')
const { sortByDistance } = require('../../utils/geo')
const { openBooking } = require('../../utils/booking')
Page({
  data:{ city:'北京', banners:[], hotSpots:[], nearSpots:[], areaSpots:[], districts: districts.slice(1,6) },
  onLoad(){ this.init() },
  init(){
    const banners = [
      { title:'紫禁城', image: spots[0].cover },
      { title:'祈年殿', image: spots[1].cover },
      { title:'山河壮美', image: spots[3].cover }
    ]
    this.setData({ city: app.globalData.currentCity || '北京', banners, hotSpots: spots.filter(s=>s.hot).slice(0,10), areaSpots: spots.slice(6,10) })
    this.loadLocation()
  },
  loadLocation(){
    wx.getLocation({ type:'gcj02', success:(res)=>{ app.globalData.location = res; this.updateNear(res) }, fail:()=> this.updateNear(null) })
  },
  updateNear(loc){
    const list = sortByDistance(spots.filter(s=>s.bookable), loc).slice(0,3).map((s,i)=>({ ...s, icon:['🌲','🏛','🎭'][i] || '📍' }))
    this.setData({ nearSpots:list })
  },
  goDetail(e){ wx.navigateTo({ url:`/pages/detail/detail?id=${e.currentTarget.dataset.id}` }) },
  bookNow(e){ const spot = spots.find(s=>s.id===e.currentTarget.dataset.id); openBooking(spot) },
  goSearch(){ wx.navigateTo({ url:'/pages/search/search' }) },
  goCity(){ wx.switchTab({ url:'/pages/city/city' }) },
  goCitySwitch(){ wx.navigateTo({ url:'/pages/city-switch/city-switch' }) }
})
