import Vue from 'vue';

import { Component, Prop } from 'vue-property-decorator';
import WeddingGallery from './Wedding_Gallery.vue';

@Component({
  components: {
    WeddingGallery,
  },
})
export default class MobileWedding extends Vue {
  mobileweddingmodalCheck: boolean = false;

  @Prop({ required: true })
  readonly theme!: string;

  WeddingModalClose() {
    this.$emit('sendmobileweddingmodalOpen', this.mobileweddingmodalCheck);
  }
}
