import Vue from 'vue';
import { Component, Prop } from 'vue-property-decorator';
import Header from '../../components/Header.vue';
import CareModal from '../Project/careModal/careModal.vue';
import ManagerModal from '../Project/managerModal/ManagerModal.vue';
import EVD007SLModal from '../Project/EVD007SL-NK/EVD007SL-NK_Modal.vue';
import EVW007SLModal from '../Project/EVW007SK/EVW007SK_Modal.vue';
import ProjectCard from './ProjectCard.vue';
import MobileWedding from './MobileWedding/MobileWedding.vue';
import Portfolio from './Portfolio/Portfolio.vue';
@Component({
  components: {
    Header,
    CareModal,
    ManagerModal,
    EVD007SLModal,
    EVW007SLModal,
    ProjectCard,
    MobileWedding,
    Portfolio,
  },
})
export default class ProjectComponent extends Vue {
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
