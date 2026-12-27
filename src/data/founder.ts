import {translate} from '@docusaurus/Translate';

/** Photos on /our-story, in order: the painting photo, then the portrait. Put the files in
 *  static/img/our-story/ (strip the metadata first, phone photos carry a location) and list them
 *  here; the page lays itself out around one, two or none. */
export const FOUNDER_PHOTOS: {src: string; alt: string}[] = [
  {src: '/img/our-story/painting.jpg', alt: translate({id: 'story.photo.painting', message: 'Maria on a ladder, painting the stone front of a house'})},
];
