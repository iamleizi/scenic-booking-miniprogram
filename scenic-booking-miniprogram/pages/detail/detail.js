const { spots } = require('../../data/spots')
const { openBooking } = require('../../utils/booking')
Page({ data:{ spot:null }, onLoad(q){ this.setData({ spot: spots.find(s=>s.id===q.id) || spots[0] }) }, back(){ wx.navigateBack() }, book(){ openBooking(this.data.spot) } })
