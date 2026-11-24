// FE 专题区 / 技能模拟器：移动端按桌面宽度渲染并允许缩放。
// 必须在首帧前设置，否则部分浏览器（尤其 iOS）加载后不再应用 viewport 变更。
if (/^\/(feztheme|skill)(\/|$)/.test(location.pathname)) {
  var vp = document.querySelector('meta[name="viewport"]')
  if (vp) vp.setAttribute('content', 'width=1200, viewport-fit=cover')
}
