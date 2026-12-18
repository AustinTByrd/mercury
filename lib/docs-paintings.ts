/**
 * Curated public-domain Renaissance oil paintings used across documentation demos.
 * All assets are locally hosted, pre-optimized WebP plates under `public/paintings/`.
 */

export interface DocsPainting {
  id:
    | "school-of-athens"
    | "birth-of-venus"
    | "lady-with-an-ermine"
    | "hunters-in-the-snow"
    | "the-ambassadors"
    | "the-harvesters"
  label: string
  title: string
  artist: string
  year: string
  collection: string
  caption: string
  alt: string
  src: string
  thumb: string
  lowSrc: string
  width: number
  height: number
  fileSizeLabel: string
}

export const DOCS_PAINTINGS: readonly DocsPainting[] = [
  {
    id: "school-of-athens",
    label: "School of Athens",
    title: "The School of Athens",
    artist: "Raphael",
    year: "1509–1511",
    collection: "Vatican Museums",
    caption: "The School of Athens — Raphael, 1509–1511",
    alt: "The School of Athens by Raphael, showing classical philosophers gathered beneath vaulted Renaissance arches",
    src: "/paintings/school-of-athens.webp",
    thumb: "/paintings/school-of-athens-thumb.webp",
    lowSrc: "/paintings/school-of-athens-lqip.webp",
    width: 1400,
    height: 1086,
    fileSizeLabel: "235 kB",
  },
  {
    id: "birth-of-venus",
    label: "Birth of Venus",
    title: "The Birth of Venus",
    artist: "Sandro Botticelli",
    year: "c. 1484–1486",
    collection: "Uffizi Gallery",
    caption: "The Birth of Venus — Sandro Botticelli, c. 1484–1486",
    alt: "The Birth of Venus by Sandro Botticelli, depicting Venus arriving on a giant scallop shell at the shore",
    src: "/paintings/birth-of-venus.webp",
    thumb: "/paintings/birth-of-venus-thumb.webp",
    lowSrc: "/paintings/birth-of-venus-lqip.webp",
    width: 1400,
    height: 879,
    fileSizeLabel: "206 kB",
  },
  {
    id: "lady-with-an-ermine",
    label: "Lady with an Ermine",
    title: "Lady with an Ermine",
    artist: "Leonardo da Vinci",
    year: "c. 1489–1491",
    collection: "Czartoryski Museum",
    caption: "Lady with an Ermine — Leonardo da Vinci, c. 1489–1491",
    alt: "Lady with an Ermine by Leonardo da Vinci, a portrait of Cecilia Gallerani holding a white ermine",
    src: "/paintings/lady-with-an-ermine.webp",
    thumb: "/paintings/lady-with-an-ermine-thumb.webp",
    lowSrc: "/paintings/lady-with-an-ermine-lqip.webp",
    width: 1041,
    height: 1400,
    fileSizeLabel: "49 kB",
  },
  {
    id: "hunters-in-the-snow",
    label: "Hunters in the Snow",
    title: "The Hunters in the Snow",
    artist: "Pieter Bruegel the Elder",
    year: "1565",
    collection: "Kunsthistorisches Museum",
    caption: "The Hunters in the Snow — Pieter Bruegel the Elder, 1565",
    alt: "The Hunters in the Snow by Pieter Bruegel the Elder, hunters and hounds descending a snowy hill above frozen ponds",
    src: "/paintings/hunters-in-the-snow.webp",
    thumb: "/paintings/hunters-in-the-snow-thumb.webp",
    lowSrc: "/paintings/hunters-in-the-snow-lqip.webp",
    width: 1400,
    height: 996,
    fileSizeLabel: "227 kB",
  },
  {
    id: "the-ambassadors",
    label: "The Ambassadors",
    title: "The Ambassadors",
    artist: "Hans Holbein the Younger",
    year: "1533",
    collection: "National Gallery, London",
    caption: "The Ambassadors — Hans Holbein the Younger, 1533",
    alt: "The Ambassadors by Hans Holbein the Younger, two standing envoys flanking shelves of astronomical instruments",
    src: "/paintings/the-ambassadors.webp",
    thumb: "/paintings/the-ambassadors-thumb.webp",
    lowSrc: "/paintings/the-ambassadors-lqip.webp",
    width: 1300,
    height: 1281,
    fileSizeLabel: "165 kB",
  },
  {
    id: "the-harvesters",
    label: "The Harvesters",
    title: "The Harvesters",
    artist: "Pieter Bruegel the Elder",
    year: "1565",
    collection: "The Metropolitan Museum of Art",
    caption: "The Harvesters — Pieter Bruegel the Elder, 1565",
    alt: "The Harvesters by Pieter Bruegel the Elder, peasants cutting golden wheat and resting beneath a pear tree",
    src: "/paintings/the-harvesters.webp",
    thumb: "/paintings/the-harvesters-thumb.webp",
    lowSrc: "/paintings/the-harvesters-lqip.webp",
    width: 1400,
    height: 1032,
    fileSizeLabel: "205 kB",
  },
] as const

export const PAINTINGS_BY_ID: Record<DocsPainting["id"], DocsPainting> = {
  "school-of-athens": DOCS_PAINTINGS[0],
  "birth-of-venus": DOCS_PAINTINGS[1],
  "lady-with-an-ermine": DOCS_PAINTINGS[2],
  "hunters-in-the-snow": DOCS_PAINTINGS[3],
  "the-ambassadors": DOCS_PAINTINGS[4],
  "the-harvesters": DOCS_PAINTINGS[5],
}

export const BASKET_OF_FRUIT = {
  title: "Basket of Fruit",
  artist: "Caravaggio",
  year: "c. 1599",
  src: "/paintings/basket-of-fruit.webp",
  lowSrc: "/paintings/basket-of-fruit-lqip.webp",
  alt: "Basket of Fruit by Caravaggio, a woven wicker basket of apples, figs, and grapes against a pale cream wall",
  cutoutSrc: "/paintings/basket-of-fruit-cutout.webp",
  cutoutAlt: "Transparent cutout of Caravaggio's woven fruit basket isolated from its background",
} as const

export interface DocsPortraitPerson {
  name: string
  src?: string
}

export const DOCS_AVATAR_PEOPLE: readonly DocsPortraitPerson[] = [
  { name: "Ginevra de' Benci", src: "/paintings/avatars/ginevra-de-benci.webp" },
  { name: "Raphael Sanzio", src: "/paintings/avatars/raphael.webp" },
  { name: "Hermann von Wedigh", src: "/paintings/avatars/hermann-von-wedigh.webp" },
  { name: "Sofonisba Anguissola", src: "/paintings/avatars/sofonisba-anguissola.webp" },
  { name: "Albrecht Dürer", src: "/paintings/avatars/albrecht-durer.webp" },
  { name: "Sandro Botticelli" },
  { name: "Pieter Bruegel" },
] as const
