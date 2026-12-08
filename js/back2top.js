KEEP.initBack2Top = () => {

  KEEP.utils = {

    ...KEEP.utils,

    back2BottomButton_dom: document.querySelector('.tool-scroll-to-bottom'),

    // 回到顶部：用原生平滑滚动，避免旧 setInterval 在 top 无法精确到 0 时一直把页面往回拉
    back2top() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    // 滚到底部
    back2Bottom() {
      const scrollHeight = Math.max(
        document.body.scrollHeight || 0,
        document.documentElement.scrollHeight || 0
      );
      window.scrollTo({ top: scrollHeight, behavior: 'smooth' });
    },

    initBack2Top() {
      if (!this.back2TopButton_dom) return;
      this.back2TopButton_dom.addEventListener('click', () => {
        this.back2top();
      });
    },

    initBack2Bottom() {
      if (!this.back2BottomButton_dom) return;
      this.back2BottomButton_dom.addEventListener('click', () => {
        this.back2Bottom();
      });
    },
  }

  KEEP.utils.initBack2Top();
  KEEP.utils.initBack2Bottom();

}
