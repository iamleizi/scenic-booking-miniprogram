const { spots } = require('../../data/spots')
Page({
 data:{
  topics:[{title:'杭州西湖',image:spots[2].cover},{title:'苏州园林',image:spots[9].cover},{title:'雾灵山色',image:spots[3].cover}],
  museums: spots.filter(s=>s.category==='museum'),
  freeList: spots.slice(1,4)
 },
 goDetail(e){ wx.navigateTo({ url:`/pages/detail/detail?id=${e.currentTarget.dataset.id}` }) }
})
