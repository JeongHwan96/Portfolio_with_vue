import Vue from "vue";

import { Component, Prop } from "vue-property-decorator";

@Component({})
export default class ManagerModalComponent extends Vue {
  SKmodalCheck: boolean = false;

  @Prop({ required: true })
  readonly theme!: string;

  EVW007SKModalOpen() {
    this.$emit("sendSKmodalOpen", this.SKmodalCheck);
  }
}
