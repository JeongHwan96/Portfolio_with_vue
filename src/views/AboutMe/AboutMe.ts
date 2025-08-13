import Vue from "vue";
import { Component } from "vue-property-decorator";
import Header from "../../components/Header.vue";
import TechStack from "./TechStack.vue";
interface Career {
  title: string;
  period: string;
  tasks: string[];
}
@Component({
  components: { Header, TechStack },
})
export default class AboutComponent extends Vue {

  
  careers: Career[] = [
    {
      title: "QA/QE Tester at 화인폰",
      period: "2023.01 ~ ing",
      tasks: [
        "EV 1 Part 파트장으로 일정관리 및 이슈리뷰",
        "파트 근태관리 및 신규입사자 교육",
        "EV Charger Solution Web Page (e-Centric) 검증",
        "국내/해외 급속•완속 충전기 S/W 검증",
      ],
    },
    {
      title: "Frontend Developer at 필라넷",
      period: "2022.09 ~ 2022.12",
      tasks: [
        "DI 사업부 인턴 - FE/BE 개발 및 기능 검증",
        "Vue, TypeScript, C#, MS SQL 사용",
        "개발 후 이슈 관리 및 문서화",
      ],
    },
    {
      title: "Frontend Developer at 덴탈비서",
      period: "2021.11 ~ 2022.01",
      tasks: [
        "고객사 랜딩페이지 제작 및 관리",
        "고객사 블로그 관리",
        "사무업무 지원",
      ],
    },
    {
      title: "FullStack Developer at 투게더솔루션",
      period: "2020.10 ~ 2020.12",
      tasks: ["삼성생명 사이트 리뉴얼 작업"],
    },
    {
      title: "Software QA Tester at 와이즈스톤",
      period: "2018.11 ~ 2020.10",
      tasks: [
        "유럽향 Smart TV 및 Projector S/W 검증",
        "신규 입사자 멘토링 및 교육 담당",
      ],
    },
  ];
}
