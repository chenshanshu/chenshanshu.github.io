/* global KEEP */

function initLeftSideToggle() {
  KEEP.utils.leftSideToggle = {

    toggleBar: document.querySelector('.page-aside-toggle'),
    pageTopDom: document.querySelector('.page-main-content-top'),
    containerDom: document.querySelector('.page-container'),
    leftAsideDom: document.querySelector('.page-aside'),
    toggleBarIcon: document.querySelector('.page-aside-toggle i'),

    isOpenPageAside: false,

    initToggleBarButton() {
      this.toggleBar && this.toggleBar.addEventListener('click', () => {
        this.isOpenPageAside = !this.isOpenPageAside;
        KEEP.styleStatus.isOpenPageAside = this.isOpenPageAside;
        KEEP.setStyleStatus();
        this.changePageLayoutWhenOpenToggle(this.isOpenPageAside);
      });
    },

    changePageLayoutWhenOpenToggle(isOpen) {
      this.toggleBarIcon && (this.toggleBarIcon.className = isOpen ? 'fas fa-outdent' : 'fas fa-indent');
      const pageAsideWidth = KEEP.theme_config.style.left_side_width || '260px';
      // 平板/手机侧栏是隐藏的，不能再写 padding-left，否则内容会被挤到左侧
      const isNarrow = window.matchMedia('(max-width: 780px)').matches;
      if (isNarrow) {
        this.containerDom.style.paddingLeft = '0';
        this.pageTopDom.style.paddingLeft = '0';
        this.leftAsideDom.style.left = `-${pageAsideWidth}`;
        return;
      }
      this.containerDom.style.paddingLeft = isOpen ? pageAsideWidth : '0';
      this.pageTopDom.style.paddingLeft = isOpen ? pageAsideWidth : '0';
      this.leftAsideDom.style.left = isOpen ? '0' : `-${pageAsideWidth}`;
    },

    pageAsideHandleOfTOC(isOpen) {
      this.toggleBar.style.display = 'flex';
      this.isOpenPageAside = isOpen;
      this.changePageLayoutWhenOpenToggle(isOpen);
    }
  }
  KEEP.utils.leftSideToggle.initToggleBarButton();
  // 窗口跨断点时重算，避免窄屏残留 padding-left
  window.addEventListener('resize', () => {
    const t = KEEP.utils.leftSideToggle;
    if (t && t.toggleBar && t.toggleBar.style.display !== 'none') {
      t.changePageLayoutWhenOpenToggle(t.isOpenPageAside);
    }
  });
}

if (KEEP.theme_config.pjax.enable === true && KEEP.utils) {
  initLeftSideToggle();
} else {
  window.addEventListener('DOMContentLoaded', initLeftSideToggle);
}
