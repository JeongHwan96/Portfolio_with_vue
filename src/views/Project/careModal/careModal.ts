import Vue from "vue";
import { Component, Prop } from "vue-property-decorator";

@Component({})
export default class careModalComponent extends Vue {
  modalCheck: boolean = false;
  @Prop({ required: true })
  readonly theme!: string;
  modalOpen() {
    this.$emit("sendmodalOpen", this.modalCheck);
  }
}
