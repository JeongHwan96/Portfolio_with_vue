import Vue from "vue";
import Component from "vue-class-component";

@Component
export default class TechStack extends Vue {
  qaStack: readonly string[] = [
    "Singlex ALM으로 TestCase 생성, 유지관리 경험",
    "Jira 및 LG CNS Singlex ALM으로 이슈 관리",
    "UX 시나리오와 SRS 참고하여 Xmind로 TestCase 작성",
    "Cypress를 사용하여 자동화 검증 진행",
    "고객사와 일정 조율 및 Issue Review",
    "고객사 개발팀과 Issue 공유 및 개선안 전달",
    "파트원에 따른 TestCase 분배 및 일정 관리",
    "파트원과의 협업을 통한 이슈 탐색 및 개선",
  ];

  webStack: readonly string[] = [
    "Vue, TypeScript 기반 웹 개발 경험",
    "MS SQL + Vue 기반 회원가입/로그인 기능 구현 경험",
  ];
}
