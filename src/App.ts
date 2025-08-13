import Vue from "vue";
import { Component } from "vue-property-decorator";
import Header from "./components/Header.vue";
import Footer from "./components/Footer/Footer.vue";

@Component({
  components: { Header, Footer },
})
export default class App extends Vue {
  theme: string = "light"; // 기본 테마

  mounted() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      this.theme = savedTheme;
    }
    this.updateThemeClass();
  }

  handleThemeChange(newTheme: string) {
    this.theme = newTheme;
    localStorage.setItem("theme", newTheme);
    this.updateThemeClass();
  }

  updateThemeClass() {
    document.documentElement.className = this.theme + "Active";
    document.body.className = this.theme + "Active";
  }
}
