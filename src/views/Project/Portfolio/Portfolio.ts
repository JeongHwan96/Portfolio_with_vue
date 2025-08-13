import Vue from 'vue';

import { Component, Prop } from 'vue-property-decorator';

@Component({
  components: {},
})
export default class MobileWedding extends Vue {
  portfoliomodalCheck: boolean = false;

  @Prop({ required: true })
  readonly theme!: string;

  portfolioModalClose() {
    this.$emit('sendportfoliomodalOpen', this.portfoliomodalCheck);
  }
}
