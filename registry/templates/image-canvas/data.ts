export type CanvasImage = {
  id: string
  /** Full size, for Lightbox and for zooming in. */
  src: string
  width: number
  height: number
  /** Small enough to load many at once. */
  thumb: string
  thumbWidth: number
  /** A few pixels, blurred until the thumbnail loads. */
  lowSrc?: string
  alt: string
  caption: string
}

/** Where the sample paintings are hosted. All of them are in the public domain. */
export const SAMPLE_HOST = "https://mercury-ui-rust.vercel.app"

const SEEDS: [
  id: string,
  title: string,
  artist: string,
  year: string,
  width: number,
  height: number,
  shows: string,
][] = [
  ["the-great-wave", "The Great Wave", "Katsushika Hokusai", "around 1831", 1400, 932, "a huge wave curling over three boats, with Mount Fuji small in the distance"],
  ["madame-x", "Madame X", "John Singer Sargent", "1884", 727, 1400, "a woman in a black gown, standing in profile beside a table"],
  ["the-harvesters", "The Harvesters", "Pieter Bruegel the Elder", "1565", 1400, 1032, "people cutting golden wheat and resting under a pear tree"],
  ["bouquet-of-chrysanthemums", "Bouquet of Chrysanthemums", "Auguste Renoir", "1881", 1175, 1400, "a full bunch of red, orange, and white flowers in a dark vase"],
  ["the-gulf-stream", "The Gulf Stream", "Winslow Homer", "1899", 1400, 849, "a man on a broken boat in rough water, with sharks around it"],
  ["mada-primavesi", "Mäda Primavesi", "Gustav Klimt", "1913", 1031, 1400, "a girl in a white dress against a purple wall"],
  ["birth-of-venus", "The Birth of Venus", "Sandro Botticelli", "around 1485", 1400, 879, "Venus arriving at the shore on a giant shell"],
  ["juan-de-pareja", "Juan de Pareja", "Diego Velázquez", "1650", 1205, 1400, "a man with dark curls and a wide lace collar"],
  ["wheat-field-with-cypresses", "Wheat Field with Cypresses", "Vincent van Gogh", "1889", 1400, 1092, "tall dark trees over yellow wheat, under a swirling sky"],
  ["the-dance-class", "The Dance Class", "Edgar Degas", "1874", 1287, 1400, "young dancers in white practicing in front of their teacher"],
  ["the-horse-fair", "The Horse Fair", "Rosa Bonheur", "1855", 1400, 692, "handlers leading strong horses around a dusty market"],
  ["ia-orana-maria", "Ia Orana Maria", "Paul Gauguin", "1891", 1095, 1400, "a woman in red with a child on her shoulder, in a green landscape"],
  ["hunters-in-the-snow", "The Hunters in the Snow", "Pieter Bruegel the Elder", "1565", 1400, 996, "hunters and dogs coming down a hill above frozen ponds"],
  ["young-woman-with-a-water-pitcher", "Young Woman with a Water Pitcher", "Johannes Vermeer", "around 1662", 1236, 1400, "a woman in a white cap opening a window beside a table"],
  ["the-oxbow", "The Oxbow", "Thomas Cole", "1836", 1400, 948, "a storm leaving a green valley where a river bends"],
  ["self-portrait-with-a-straw-hat", "Self-Portrait with a Straw Hat", "Vincent van Gogh", "1887", 1119, 1400, "the painter in a yellow hat, in short bright strokes"],
  ["the-ambassadors", "The Ambassadors", "Hans Holbein the Younger", "1533", 1300, 1281, "two men beside shelves of globes and instruments"],
  ["lady-with-an-ermine", "Lady with an Ermine", "Leonardo da Vinci", "around 1490", 1041, 1400, "a young woman holding a white ermine"],
  ["heart-of-the-andes", "Heart of the Andes", "Frederic Edwin Church", "1859", 1400, 761, "a waterfall below green hills and a snowy mountain"],
  ["the-card-players", "The Card Players", "Paul Cézanne", "1892", 1400, 1105, "three men playing cards at a table while another watches"],
  ["view-of-toledo", "View of Toledo", "El Greco", "around 1600", 1240, 1400, "a hilltop city under a dark and stormy sky"],
  ["circus-sideshow", "Circus Sideshow", "Georges Seurat", "1888", 1400, 928, "musicians playing at night in front of a crowd"],
  ["school-of-athens", "The School of Athens", "Raphael", "1511", 1400, 1086, "philosophers talking under high painted arches"],
  ["the-death-of-socrates", "The Death of Socrates", "Jacques Louis David", "1787", 1400, 923, "Socrates reaching for a cup while his friends grieve"],
]

export const IMAGES: CanvasImage[] = SEEDS.map(
  ([id, title, artist, year, width, height, shows]) => ({
    id,
    src: `${SAMPLE_HOST}/paintings/${id}.webp`,
    width,
    height,
    thumb: `${SAMPLE_HOST}/paintings/${id}-thumb.webp`,
    thumbWidth: Math.round(width * Math.min(1, 480 / Math.max(width, height))),
    lowSrc: `${SAMPLE_HOST}/paintings/${id}-lqip.webp`,
    alt: `${title} by ${artist}: ${shows}`,
    caption: `${title}, ${artist}, ${year}`,
  })
)
