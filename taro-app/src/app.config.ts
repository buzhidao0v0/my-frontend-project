export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/add/index',
    'pages/card/index',
    'pages/admin/index'
  ],
  tabBar: {
    color: '#a3a3a3',
    selectedColor: '#ffffff',
    backgroundColor: '#0a0a0a',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '记录'
      },
      {
        pagePath: 'pages/add/index',
        text: '添加'
      },
      {
        pagePath: 'pages/card/index',
        text: '卡片'
      },
      {
        pagePath: 'pages/admin/index',
        text: '我的'
      }
    ]
  },
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#000000',
    navigationBarTitleText: '奖项记录',
    navigationBarTextStyle: 'white',
    backgroundColor: '#000000'
  }
})
