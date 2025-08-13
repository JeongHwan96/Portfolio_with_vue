import Vue from "vue";

import { Component, Prop } from "vue-property-decorator";

@Component({})
export default class ManagerModalComponent extends Vue {
  NKmodalCheck: boolean = false;

  @Prop({ required: true })
  readonly theme!: string;

  NKmodalOpen() {
    this.$emit("sendNKmodalOpen", this.NKmodalCheck);
  }
}
