// 站点固定文案：修改这里后重新构建部署，所有扫码访问者都会看到同一份内容。
// 不需要也不支持在网页里编辑，避免“自己浏览器改了，别人扫出来还是默认”的问题。
export const PERSONALIZATION = {
  // 页面左上方的大标题
  greeting: 'Merry Christmas',
  // 开场结束后逐字出现的祝福信
  blessing: {
    to: '',
    lines: [
      '星光落树，喜乐赴冬。',
      '岁末圣诞，万事温暖。',
    ],
    sender: 'JED',
    // 留空：烟花上不再显示文字
    fireworkText: '',
  },
};
