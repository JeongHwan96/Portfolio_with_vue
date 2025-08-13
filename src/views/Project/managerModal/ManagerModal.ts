import Vue from 'vue';

import { Component, Prop } from 'vue-property-decorator';

@Component({})
export default class ManagerModalComponent extends Vue {
  managermodalCheck: boolean = false;

  @Prop({ required: true })
  readonly theme!: string;

  closeManagerModal() {
    this.$emit('sendmanagermodalOpen', this.managermodalCheck);
    console.log(this.managermodalCheck);
  }
}
