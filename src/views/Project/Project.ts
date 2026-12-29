import Vue from 'vue';
import { Component, Prop } from 'vue-property-decorator';
import Swiper, { Mousewheel, Pagination, Keyboard } from 'swiper';
import 'swiper/swiper-bundle.css';
import Header from '../../components/Header.vue';
import CareModal from '../Project/careModal/careModal.vue';
import ManagerModal from '../Project/managerModal/ManagerModal.vue';
import EVD007SLModal from '../Project/EVD007SL-NK/EVD007SL-NK_Modal.vue';
import EVW007SLModal from '../Project/EVW007SK/EVW007SK_Modal.vue';
import MobileWedding from './MobileWedding/MobileWedding.vue';
import Portfolio from './Portfolio/Portfolio.vue';
Swiper.use([Mousewheel, Pagination, Keyboard]);

@Component({
  components: {
    Header,
    CareModal,
    ManagerModal,
    EVD007SLModal,
    EVW007SLModal,
    MobileWedding,
    Portfolio,
  },
})
export default class ProjectComponent extends Vue {
  // 화면 한 장 = 그룹 하나
  groups = [
    {
      title: 'LG e-centric',
      projects: [
        {
          title: 'LG e-centric Care',
          image: require('@/assets/img/ecentriccare.png'),
          script: 'Care',
          desc: 'Web',
          open: 'careModalOpen',
          style: 'screenshot',
        },
        {
          title: 'LG e-centric Manager',
          image: require('@/assets/img/ecentricmanager.png'),
          script: 'Manager',
          desc: 'Web',
          open: 'managerModalOpen',
          style: 'screenshot',
        },
      ],
    },
    {
      title: '개인 프로젝트',
      projects: [
        {
          title: '모바일 청첩장',
          image: require('@/assets/img/weddingMain.png'),
          script: 'Wedding',
          desc: 'Vue, TypeScript, CSS, Firebase',
          open: 'MobileWeddingModalOpen',
          style: 'poster',
        },
        {
          title: '개인 포트폴리오 Cypress 검증',
          image: require('@/assets/img/portfolio.png'),
          script: 'Portfolio',
          desc: 'Vue, TypeScript, Cypress',
          open: 'PortfolioOpen',
          style: 'screenshot',
        },
      ],
    },
    {
      title: 'EV 충전기 S/W 검증',
      projects: [
        {
          title: 'EVW007SL-NK 완속 모델 S/W 검증',
          image: require('@/assets/img/EVW007SL-NK_transparent.png'),
          script: 'SL-NK',
          desc: 'Device S/W · 24.04 ~ 24.05',
          open: 'SLNKModalOpen',
          style: 'device',
        },
        {
          title: 'EVW007SK 완속 모델 S/W 검증',
          image: require('@/assets/img/EVW007SK_transparent.png'),
          script: 'SK',
          desc: 'Device S/W · 24.04 ~ 24.05',
          open: 'EVW007SKModalOpen',
          style: 'device',
        },
      ],
    },
  ];

  swiper: Swiper | null = null;
  headerHeight = 0;
  desktop = window.matchMedia('(min-width: 1024px)');

  mounted() {
    const header = document.querySelector('.header') as HTMLElement | null;
    this.headerHeight = header ? header.offsetHeight : 0;
    this.desktop.addListener(this.setupOnepage);
    this.setupOnepage();
  }

  beforeDestroy() {
    this.desktop.removeListener(this.setupOnepage);
    this.destroyOnepage();
  }

  // PC에서만 한 화면씩 넘어가고, 모바일은 일반 스크롤
  setupOnepage() {
    this.destroyOnepage();
    if (!this.desktop.matches) return;
    this.$nextTick(() => {
      this.swiper = new Swiper(this.$refs.onepage as HTMLElement, {
        direction: 'vertical',
        speed: 800,
        mousewheel: { forceToAxis: true, thresholdDelta: 10 },
        keyboard: { enabled: true },
        pagination: {
          el: this.$refs.pagination as HTMLElement,
          clickable: true,
        },
      });
    });
  }

  destroyOnepage() {
    if (this.swiper) this.swiper.destroy(true, true);
    this.swiper = null;
  }

  openProject(method: string) {
    (this as any)[method]();
  }

  // 모달 상태
  isShow: boolean = false;
  caremodalcheck: boolean = false;

  isManagerShow: boolean = false;
  managermodalcheck: boolean = false;

  isEVD007SLNKShow: boolean = false;
  EVD007SLNKmodalcheck: boolean = false;

  isEVW007SKShow: boolean = false;
  EVW007SKmodalcheck: boolean = false;

  isMobileWeddingSHow: boolean = false;
  MobileWeddingmodalcheck: boolean = false;

  isPortfolioShow: boolean = false;
  Portfoliomodalcheck: boolean = false;

  // 모달 열기
  careModalOpen() {
    this.isShow = true;
    this.caremodalcheck = true;
    console.log('manager', this.isManagerShow);
  }

  managerModalOpen() {
    this.isManagerShow = true;
    this.managermodalcheck = true;
  }

  SLNKModalOpen() {
    this.isEVD007SLNKShow = true;
    this.EVD007SLNKmodalcheck = true;
  }
  EVW007SKModalOpen() {
    this.isEVW007SKShow = true;
    this.EVW007SKmodalcheck = true;
  }
  MobileWeddingModalOpen() {
    this.isMobileWeddingSHow = true;
    this.MobileWeddingmodalcheck = true;
  }
  PortfolioOpen() {
    this.isPortfolioShow = true;
    this.Portfoliomodalcheck = true;
    console.log(this.isPortfolioShow);
  }

  // 모달 닫기 콜백
  getModaldata(caremodalcheck: boolean) {
    this.caremodalcheck = caremodalcheck;
    this.isShow = false;
  }

  getmanagerModaldata(managermodalcheck: boolean) {
    this.managermodalcheck = managermodalcheck;
    this.isManagerShow = false;
  }

  getNKModaldata(NKmodalCheck: boolean) {
    this.EVD007SLNKmodalcheck = NKmodalCheck;
    this.isEVD007SLNKShow = false;
  }
  getSKModaldata(SKmodalCheck: boolean) {
    this.EVW007SKmodalcheck = SKmodalCheck;
    this.isEVW007SKShow = false;
  }
  getWeddingdata(WeddingCheck: boolean) {
    this.MobileWeddingmodalcheck = WeddingCheck;
    this.isMobileWeddingSHow = false;
  }
  getportfoliodata(portfolioCheck: boolean) {
    this.Portfoliomodalcheck = portfolioCheck;
    this.isPortfolioShow = false;
  }

  // theme Props 받기
  @Prop({ required: true })
  readonly theme!: string;
}
