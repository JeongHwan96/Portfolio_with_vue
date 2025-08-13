import Vue from "vue";
import { defineComponent, ref } from "vue";
import { QnaItem } from "./QnaItem";
import { Component, Prop } from "vue-property-decorator";
import Header from "../../components/Header.vue";
@Component({ components: { Header } })
export default class QnAComponent extends Vue {
  // theme Props 받기
  @Prop({ required: true })
  readonly theme!: string;
  qnaList: QnaItem[] = [
    {
      question: "Q. 어떤 계기로 SQA 직종을 선택하게 되었나요?",
      answer:
        "A. 대학 시절, 수강한 테스트 관련 강의에서 Black Box Testing과 White Box Testing을 처음 접했습니다.이를 계기로 테스트에 흥미를 느끼게 되었고, 자연스럽게 SQA 직무에 관심을 가지게 되어 진로를 결정하게 되었습니다.",
    },
    {
      question:
        "Q. 그럼 SQA직종 에서 FrontEnd 개발 직군으로 이직을 한 이유는 무엇인가요?",
      answer:
        "A. 처음부터 Web Page 개발을 꿈꿨기 때문에, 대학 재학 중 S/W 테스트 업체에 입사하게 된 것은 큰 기회였습니다. 개발 경험을 쌓기 전, 테스트 업무를 통해 실무 감각을 기를 수 있다고 생각했고, 이후 운 좋게 개발 직군으로 이직할 수 있는 기회를 얻어 전향하게 되었습니다.",
    },
    {
      question:
        "Q. 현재는 다시 SQA 직무를 하고 있는데 다시 돌아온 이유는 무엇인가요?",
      answer:
        "A. FrontEnd 개발 업무를 하면서 '화면을 구현하는 것'보다는 '구현된 화면을 테스트하고 검증하는 과정'에 더 큰 흥미를 느꼈습니다.또한 다양한 인터랙션을 테스트하고 품질을 높이는 일이 저에게 더 잘 맞는다고 판단했습니다.개발 경험을 가진 테스터로서 더 높은 가치를 발휘할 수 있다고 생각해, 다시 SQA 직무를 선택하게 되었습니다.",
    },
  ];
}
