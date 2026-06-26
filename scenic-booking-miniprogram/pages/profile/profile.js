const { spots } = require('../../data/spots')
Page({ data:{ history:spots.slice(0,4) }, goDetail(e){ wx.navigateTo({ url:`/pages/detail/detail?id=${e.currentTarget.dataset.id}` }) } })
