import Vue from 'vue';
import { Component, Prop, Watch } from 'vue-property-decorator';

@Component
export default class HeaderComponent extends Vue {
  @Prop({ required: true })
  readonly theme!: string;

  mounted() {
    this.updateHeaderStyle();

    window.addEventListener('scroll', this.onScroll);
  }

  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll);
  }

  // 스크롤 이벤트 핸들러
  onScroll = () => {
    this.updateHeaderStyle();
  };

  // theme 또는 scroll 위치에 따라 스타일 업데이트
  updateHeaderStyle() {
    const scrollEl = document.querySelector('.header') as HTMLElement;
    const jkworld = document.querySelector('.logoname') as HTMLElement;

    const scrolly = window.scrollY;

    if (scrolly > 1) {
      if (this.theme === 'light') {
        scrollEl.style.backgroundColor = 'rgba(246,243,239,1)';
        jkworld.style.backgroundColor = 'rgba(246,243,239,1)';
        scrollEl.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.5)';
      } else if (this.theme === 'dark') {
        scrollEl.style.backgroundColor = 'rgba(18,18,18,1)';
        jkworld.style.backgroundColor = 'rgba(18,18,18,1)';
        scrollEl.style.boxShadow = '0 2px 6px rgba(0,255,255,1)';
      }
    } else {
      if (this.theme === 'light') {
        scrollEl.style.backgroundColor = 'rgba(246,243,239,1)';
        jkworld.style.backgroundColor = 'rgba(246,243,239,1)';
        scrollEl.style.boxShadow = 'none';
      } else if (this.theme === 'dark') {
        scrollEl.style.backgroundColor = 'rgba(18,18,18,1)';
        jkworld.style.backgroundColor = 'rgba(18,18,18,1)';
        scrollEl.style.boxShadow = 'none';
      }
    }
  }

  // theme prop이 변경되면 호출됨
  @Watch('theme')
  onThemeChanged(newTheme: string, oldTheme: string) {
    this.updateHeaderStyle();
  }

  changeTheme(newTheme: string) {
    this.$emit('sendchangeTheme', newTheme);
  }
}
