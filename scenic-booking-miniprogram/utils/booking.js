function openBooking(spot) {
  const booking = spot.booking || {}
  if (booking.type === 'miniapp') {
    if (!booking.appid || booking.appid.indexOf('请替换') >= 0) {
      wx.showModal({ title: '预约入口待配置', content: '请在后台替换为官方小程序 AppID 和路径后再跳转。', showCancel: false })
      return
    }
    wx.navigateToMiniProgram({ appId: booking.appid, path: booking.path || '', fail: () => wx.showToast({ title:'跳转失败', icon:'none' }) })
    return
  }
  if (booking.type === 'h5') {
    wx.setClipboardData({ data: booking.url || '', success: () => wx.showToast({ title:'预约链接已复制', icon:'none' }) })
    return
  }
  wx.showToast({ title:'暂无预约入口', icon:'none' })
}
module.exports = { openBooking }
