import Vue from "vue";
import { Component, Prop } from "vue-property-decorator";
import Header from "../../components/Header.vue";

@Component({
  components: { Header },
})
export default class MainComponent extends Vue {
  @Prop({ required: true }) readonly theme!: string;

  handleThemeChange(newTheme: string) {
    this.$emit("sendchangeTheme", newTheme);
  }
}
