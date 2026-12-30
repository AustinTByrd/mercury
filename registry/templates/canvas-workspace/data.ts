import { IMAGES, type CanvasImage } from "@/components/image-canvas/data"

export type Work = {
  id: string
  title: string
  artist: string
  /** As people write it, such as "around 1662". */
  date: string
  /** For sorting and grouping. */
  year: number
  subject: Subject
  /** The real size, in centimeters. */
  height: number
  width: number
  medium: string
  place: string
  about: string
  image: CanvasImage
}

export const SUBJECTS = [
  { value: "portraits", label: "Portraits" },
  { value: "landscapes", label: "Landscapes" },
  { value: "daily-life", label: "Daily life" },
  { value: "stories", label: "Stories" },
  { value: "flowers", label: "Flowers" },
] as const

export type Subject = (typeof SUBJECTS)[number]["value"]

/** The menu in the top left moves between these. */
export const COLLECTIONS: { id: string; name: string; includes: (work: Work) => boolean }[] = [
  { id: "all", name: "All paintings", includes: () => true },
  { id: "old-masters", name: "Old Masters", includes: (work) => work.year < 1800 },
  { id: "after-1800", name: "After 1800", includes: (work) => work.year >= 1800 },
]

const MET = "The Met, New York"

const SEEDS: Omit<Work, "image">[] = [
  {
    id: "the-great-wave",
    title: "The Great Wave",
    artist: "Katsushika Hokusai",
    date: "around 1831",
    year: 1831,
    subject: "landscapes",
    height: 25.7,
    width: 37.9,
    medium: "Woodblock print on paper",
    place: MET,
    about:
      "Three fast boats are about to meet a wave taller than they are. Mount Fuji sits behind them, small enough to pass for another wave. Hokusai was about 70 when he designed it, and it sold as an inexpensive print.",
  },
  {
    id: "madame-x",
    title: "Madame X",
    artist: "John Singer Sargent",
    date: "1884",
    year: 1884,
    subject: "portraits",
    height: 208.6,
    width: 109.9,
    medium: "Oil on canvas",
    place: MET,
    about:
      "Virginie Gautreau was famous in Paris for her looks. When the portrait was first shown, one strap of her gown had slipped off her shoulder, and people were shocked. Sargent painted the strap back up and kept the picture for more than thirty years.",
  },
  {
    id: "the-harvesters",
    title: "The Harvesters",
    artist: "Pieter Bruegel the Elder",
    date: "1565",
    year: 1565,
    subject: "daily-life",
    height: 119.1,
    width: 161.9,
    medium: "Oil on oak",
    place: MET,
    about:
      "Late summer, from a set of paintings that followed the farming year. Some people cut wheat while others eat lunch, and one man is asleep under the tree. Five paintings from the set survive.",
  },
  {
    id: "bouquet-of-chrysanthemums",
    title: "Bouquet of Chrysanthemums",
    artist: "Auguste Renoir",
    date: "1881",
    year: 1881,
    subject: "flowers",
    height: 66,
    width: 55.6,
    medium: "Oil on canvas",
    place: MET,
    about:
      "Renoir said flowers let him try bold colors without worrying about ruining the picture. He was less relaxed with people, who had to look like themselves.",
  },
  {
    id: "the-gulf-stream",
    title: "The Gulf Stream",
    artist: "Winslow Homer",
    date: "1899",
    year: 1899,
    subject: "stories",
    height: 71.4,
    width: 124.8,
    medium: "Oil on canvas",
    place: MET,
    about:
      "A man drifts on a boat with no mast and no rudder. There are sharks in front of him, a storm behind him, and a ship on the horizon. Asked what became of him, Homer wrote back, not very seriously, that he was rescued and lived happily ever after.",
  },
  {
    id: "mada-primavesi",
    title: "Mäda Primavesi",
    artist: "Gustav Klimt",
    date: "1913",
    year: 1913,
    subject: "portraits",
    height: 149.9,
    width: 110.5,
    medium: "Oil on canvas",
    place: MET,
    about:
      "Mäda was nine. Klimt drew her many times, sitting and standing, before he settled on this pose, with her feet apart and her eyes straight ahead.",
  },
  {
    id: "birth-of-venus",
    title: "The Birth of Venus",
    artist: "Sandro Botticelli",
    date: "around 1485",
    year: 1485,
    subject: "stories",
    height: 172.5,
    width: 278.9,
    medium: "Tempera on canvas",
    place: "Uffizi Gallery, Florence",
    about:
      "Venus has already been born. This is the moment she reaches land, blown to shore on a shell while someone waits with a cloak. Botticelli painted it on canvas when most large pictures in Florence were on wood.",
  },
  {
    id: "juan-de-pareja",
    title: "Juan de Pareja",
    artist: "Diego Velázquez",
    date: "1650",
    year: 1650,
    subject: "portraits",
    height: 81.3,
    width: 69.9,
    medium: "Oil on canvas",
    place: MET,
    about:
      "Pareja was enslaved in Velázquez's workshop when he sat for this in Rome. Later that year Velázquez signed the papers to free him, and Pareja went on to work as a painter in Madrid.",
  },
  {
    id: "wheat-field-with-cypresses",
    title: "Wheat Field with Cypresses",
    artist: "Vincent van Gogh",
    date: "1889",
    year: 1889,
    subject: "landscapes",
    height: 73.2,
    width: 93.4,
    medium: "Oil on canvas",
    place: MET,
    about:
      "Van Gogh painted this in the summer he spent at the asylum in Saint-Rémy. He was surprised that nobody had painted cypresses the way he saw them, and compared their shape to an Egyptian obelisk.",
  },
  {
    id: "the-dance-class",
    title: "The Dance Class",
    artist: "Edgar Degas",
    date: "1874",
    year: 1874,
    subject: "daily-life",
    height: 83.5,
    width: 77.2,
    medium: "Oil on canvas",
    place: MET,
    about:
      "The man with the stick is Jules Perrot, one of the best known dancers of his time. The class never happened. Degas put it together in his studio from drawings, and set it in an opera house that had just burned down.",
  },
  {
    id: "the-horse-fair",
    title: "The Horse Fair",
    artist: "Rosa Bonheur",
    date: "1855",
    year: 1855,
    subject: "daily-life",
    height: 244.5,
    width: 506.7,
    medium: "Oil on canvas",
    place: MET,
    about:
      "Bonheur went to the horse market in Paris twice a week for a year and a half to draw. She wore men's clothes so that the dealers would leave her alone. The finished painting is five meters wide.",
  },
  {
    id: "ia-orana-maria",
    title: "Ia Orana Maria",
    artist: "Paul Gauguin",
    date: "1891",
    year: 1891,
    subject: "stories",
    height: 113.7,
    width: 87.6,
    medium: "Oil on canvas",
    place: MET,
    about:
      "The title is Tahitian for a greeting to Mary. Gauguin moved a Christian story to Tahiti in his first year there. He took the poses of the two women from a photograph of a temple in Java.",
  },
  {
    id: "hunters-in-the-snow",
    title: "The Hunters in the Snow",
    artist: "Pieter Bruegel the Elder",
    date: "1565",
    year: 1565,
    subject: "daily-life",
    height: 117,
    width: 162,
    medium: "Oil on oak",
    place: "Kunsthistorisches Museum, Vienna",
    about:
      "The hunters are coming home with a single fox between them. Down in the valley everyone else is out on the ice. It belongs to the same set as The Harvesters, half a year later.",
  },
  {
    id: "young-woman-with-a-water-pitcher",
    title: "Young Woman with a Water Pitcher",
    artist: "Johannes Vermeer",
    date: "around 1662",
    year: 1662,
    subject: "daily-life",
    height: 45.7,
    width: 40.6,
    medium: "Oil on canvas",
    place: MET,
    about:
      "She has one hand on the window and the other on the pitcher, and nothing else happens. Fewer than forty paintings by Vermeer are known. This was the first to join a museum in the United States.",
  },
  {
    id: "the-oxbow",
    title: "The Oxbow",
    artist: "Thomas Cole",
    date: "1836",
    year: 1836,
    subject: "landscapes",
    height: 130.8,
    width: 193,
    medium: "Oil on canvas",
    place: MET,
    about:
      "A storm is leaving the wild side of the river, and the farms on the other side are in sunlight. Look near the bottom, between the rocks, for Cole himself at his easel.",
  },
  {
    id: "self-portrait-with-a-straw-hat",
    title: "Self-Portrait with a Straw Hat",
    artist: "Vincent van Gogh",
    date: "1887",
    year: 1887,
    subject: "portraits",
    height: 40.6,
    width: 31.8,
    medium: "Oil on canvas",
    place: MET,
    about:
      "Models cost money, so in Paris Van Gogh often painted himself. He used the back of a canvas he already had. On the other side is a woman peeling potatoes.",
  },
  {
    id: "the-ambassadors",
    title: "The Ambassadors",
    artist: "Hans Holbein the Younger",
    date: "1533",
    year: 1533,
    subject: "portraits",
    height: 207,
    width: 209.5,
    medium: "Oil on oak",
    place: "National Gallery, London",
    about:
      "The gray smear across the floor is a skull. It only looks like one from the side, close to the wall. The two men are Jean de Dinteville, who paid for the painting, and his friend Georges de Selve.",
  },
  {
    id: "lady-with-an-ermine",
    title: "Lady with an Ermine",
    artist: "Leonardo da Vinci",
    date: "around 1490",
    year: 1490,
    subject: "portraits",
    height: 54.8,
    width: 40.3,
    medium: "Oil on walnut",
    place: "Czartoryski Museum, Kraków",
    about:
      "This is Cecilia Gallerani, a teenager at the court of Milan. She has turned to look at someone we can't see, and so has the ermine. Only a few portraits of women by Leonardo are known.",
  },
  {
    id: "heart-of-the-andes",
    title: "Heart of the Andes",
    artist: "Frederic Edwin Church",
    date: "1859",
    year: 1859,
    subject: "landscapes",
    height: 168,
    width: 302.9,
    medium: "Oil on canvas",
    place: MET,
    about:
      "Church went to South America twice and built this view from his sketches. You could not stand anywhere and see it. In New York, people paid 25 cents to look at it in a dark room, and some of them brought opera glasses.",
  },
  {
    id: "the-card-players",
    title: "The Card Players",
    artist: "Paul Cézanne",
    date: "1892",
    year: 1892,
    subject: "daily-life",
    height: 65.4,
    width: 81.9,
    medium: "Oil on canvas",
    place: MET,
    about:
      "The players were workers from around the Cézanne family's estate near Aix. He painted them one at a time before putting them at the same table. There are five versions, and the largest has a boy watching as well.",
  },
  {
    id: "view-of-toledo",
    title: "View of Toledo",
    artist: "El Greco",
    date: "around 1600",
    year: 1599,
    subject: "landscapes",
    height: 121.3,
    width: 108.6,
    medium: "Oil on canvas",
    place: MET,
    about:
      "El Greco lived in Toledo for almost forty years and knew where everything was. He still moved the cathedral, because the picture was better with it beside the palace. Very few landscapes by him survive.",
  },
  {
    id: "circus-sideshow",
    title: "Circus Sideshow",
    artist: "Georges Seurat",
    date: "1888",
    year: 1888,
    subject: "daily-life",
    height: 99.7,
    width: 149.9,
    medium: "Oil on canvas",
    place: MET,
    about:
      "This is the free show outside the tent, there to sell tickets for the one inside. It was Seurat's first painting of a scene at night, and the gaslight is made of small dots of color.",
  },
  {
    id: "school-of-athens",
    title: "The School of Athens",
    artist: "Raphael",
    date: "1511",
    year: 1511,
    subject: "stories",
    height: 500,
    width: 770,
    medium: "Fresco",
    place: "Apostolic Palace, Vatican City",
    about:
      "Plato and Aristotle walk down the middle, arguing. Raphael was in his twenties when he painted it on a wall in the pope's rooms. He put himself at the far right, looking out at us.",
  },
  {
    id: "the-death-of-socrates",
    title: "The Death of Socrates",
    artist: "Jacques Louis David",
    date: "1787",
    year: 1787,
    subject: "stories",
    height: 129.5,
    width: 196.2,
    medium: "Oil on canvas",
    place: MET,
    about:
      "Socrates has been sentenced to drink poison, and he reaches for the cup without breaking off his argument. The old man at the end of the bed is Plato, who was young at the time and wasn't there.",
  },
]

const images = new Map(IMAGES.map((image) => [image.id, image]))

export const WORKS: Work[] = SEEDS.flatMap((seed) => {
  const image = images.get(seed.id)
  return image ? [{ ...seed, image }] : []
}).sort((a, b) => a.year - b.year)

export const subjectLabel = (subject: Subject) =>
  SUBJECTS.find((option) => option.value === subject)?.label ?? ""

const INCH = 2.54

export const formatSize = ({ height, width }: Work) =>
  `${height} × ${width} cm (${Math.round(height / INCH)} × ${Math.round(width / INCH)} in)`

/** The works closest in time, oldest first. */
export function sameTime(work: Work, works: Work[], count = 6) {
  return works
    .filter((other) => other.id !== work.id)
    .sort((a, b) => Math.abs(a.year - work.year) - Math.abs(b.year - work.year))
    .slice(0, count)
    .sort((a, b) => a.year - b.year)
}
