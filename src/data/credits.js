const CC_BY_SA = { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };

// Roman-mode artwork. Captions are shown under each photo; credits also go in the footer.
export const romanArt = {
  colosseum: {
    src: "images/roman/colosseum.png",
    width: 582,
    height: 407,
    alt: "The Colosseum in Rome, seen from outside under a clear sky",
    caption: "Amphitheatrum Flavium — the Colosseum, completed 80 AD",
    credit: {
      label: "Colosseum",
      author: "FeaturedPics",
      licence: CC_BY_SA,
      source: "https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg",
      edited: true,
    },
  },
  pontDuGard: {
    src: "images/roman/pont-du-gard.png",
    width: 592,
    height: 407,
    alt: "The three-tiered stone arches of the Pont du Gard aqueduct",
    caption: "Pont du Gard aqueduct — Roman engineering, 1st century AD. Built to last, like good code.",
    credit: {
      label: "Pont du Gard",
      author: "Krzysztof Golik",
      licence: CC_BY_SA,
      source: "https://commons.wikimedia.org/wiki/File:Pont_du_Gard_(14).jpg",
      edited: true,
    },
  },
  caesar: {
    src: "images/roman/caesar.png",
    width: 309,
    height: 407,
    alt: "Marble bust of Julius Caesar",
    // Rendered with the title and motto in italics by the About section.
    caption: null,
    credit: {
      label: "Julius Caesar bust",
      author: "The Metropolitan Museum of Art, New York",
      licence: { name: "Open Access, public domain", url: "https://www.metmuseum.org/about-the-met/policies-and-documents/open-access" },
      source: "https://www.metmuseum.org/art/collection/search/192717",
      edited: false,
    },
  },
  trajan: {
    src: "images/roman/trajan.png",
    width: 287,
    height: 407,
    alt: "Trajan's Column, a tall marble column carved with a spiral frieze",
    caption: "Trajan's Column, 113 AD — a story carved as a spiral timeline",
    credit: {
      label: "Trajan's Column",
      author: "Alvesgaspar",
      licence: CC_BY_SA,
      source: "https://commons.wikimedia.org/wiki/File:Trajan_column_(Rome)_September_2015-2.jpg",
      edited: true,
    },
  },
};

export const credits = Object.values(romanArt).map((art) => art.credit);
