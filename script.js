const SITE = {
  name: "Karlo Andrei A. Saren",
  firstName: "Karlo Andrei",    
  lastName: "Saren",     
  course: "ADV103 Educational Tour Portfolio",
  tripTitle: "Educational Trip to Jairosoft, Inc. and PLDT VITRO, Inc.",
  destination: "JAIROSOFT, INC/PLDT VITRO, INC.",
  dates: "November 25, 2026",
  intro:
    "On November 25, 2026, I joined the educational trip to Jairosoft, Inc. and PLDT VITRO, Inc. This portfolio shows my certificate, photos, and journal from the day. (Edit this text to say what you hoped to learn.)",
  school: "Holy Cross of Davao College"
};

const CERTIFICATES = [
  { file: "images/certificate-1.jpg", title: "Certificate of Completion" }

];

const PHOTOS = [
  { file: "images/photo-1.jpg", caption: "Preparing for the trip." },
  { file: "images/photo-2.jpg", caption: "Arriving at Jairosoft, Inc." },
  { file: "images/photo-3.jpg", caption: "Arriving at PLDT VITRO, Inc." }
];


const JOURNALS = [
  {
    date: "November 25, 2026",
    title: "A very educational and productive day",
    content: [
      { text: "We started the day by preparing for the trip, making sure we had all our materials and were ready to learn. The bus arrived at around 8:00 AM and we were welcomed with our Tour T-shirts and given necklace trinkets. Upon arriving at Jairosoft, Inc., we were greeted warmly and given a showcase of what they do, how they work on a daily basis, and how they manage their employees." },
      { photo: "images/journal-1.jpg", caption: "Taking Down Notes & Listening." },
      { text: "After the first tour, we were taken to SM Lanang to eat at Buffet101 and we tried alot of foods there and then we then proceeded to PLDT VITRO, Inc., where we were given a similar tour and learned about their operations. And got to see personally the facilities. Then we were given a chance to ask questions and learn more about the company. Overall, it was a very educational and productive day, and I am grateful for the opportunity to have participated in this trip." },
      { photo: "images/journal-2.jpg", caption: "Trying all kinds of different foods." }
    ]
  }
];

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

/* Header, hero, footer */
document.title = SITE.tripTitle + " | " + SITE.name;
setText("brandName", SITE.name);
setText("course", SITE.course);
setText("tripTitle", SITE.tripTitle);
setText("intro", SITE.intro);
setText("stampPlace", SITE.destination);
setText("stampDates", SITE.dates);
setText("footerText", SITE.name + " · " + SITE.school + " · " + SITE.course);

/* Image viewer */
const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewerImg");
const viewerCaption = document.getElementById("viewerCaption");

function openViewer(src, caption) {
  viewerImg.src = src;
  viewerImg.alt = caption;
  viewerCaption.textContent = caption;
  viewer.showModal();
}

document.getElementById("closeViewer").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

/* A clickable image that shows a dashed placeholder if the file is missing */
function imageButton(src, caption) {
  const button = make("button");
  button.type = "button";
  button.setAttribute("aria-label", "Enlarge: " + caption);

  const img = new Image();
  img.alt = caption;
  img.loading = "lazy";
  img.src = src;
  img.addEventListener("error", () => {
    img.replaceWith(make("div", "placeholder", "Add file: " + src));
    button.disabled = true;
    button.style.cursor = "default";
  });

  button.append(img);
  button.addEventListener("click", () => openViewer(src, caption));
  return button;
}

/* Certificates */
const certGrid = document.getElementById("certGrid");
CERTIFICATES.forEach((item) => {
  const figure = make("figure", "cert");
  if (item.file.toLowerCase().endsWith(".pdf")) {
    const link = make("a", "", "Open PDF certificate");
    link.href = item.file;
    link.target = "_blank";
    link.rel = "noopener";
    figure.append(link);
  } else {
    figure.append(imageButton(item.file, item.title));
  }
  figure.append(make("figcaption", "", item.title));
  certGrid.append(figure);
});

/* Photos */
const gallery = document.getElementById("gallery");
PHOTOS.forEach((item) => {
  const figure = make("figure", "shot");
  figure.append(imageButton(item.file, item.caption));
  figure.append(make("figcaption", "", item.caption));
  gallery.append(figure);
});

/* Journal */
const timeline = document.getElementById("timeline");

function journalPhoto(photo, caption) {
  const figure = make("figure", "entry-photo");
  figure.append(imageButton(photo, caption));
  figure.append(make("figcaption", "", caption));
  return figure;
}

JOURNALS.forEach((item) => {
  const entry = make("li", "entry");
  entry.append(make("p", "entry-when", [item.label, item.date].filter(Boolean).join(" | ")));
  entry.append(make("h3", "", item.title));

  (item.content || []).forEach((block) => {
    if (block.text) {
      entry.append(make("p", "", block.text));
    } else if (block.photo) {
      entry.append(journalPhoto(block.photo, block.caption || ""));
    } else if (block.photos) {
      const strip = make("div", "entry-photos");
      block.photos.forEach((p) => strip.append(journalPhoto(p.photo, p.caption || "")));
      entry.append(strip);
    }
  });

  timeline.append(entry);
});

/* Big name and portrait in the hero */
setText("heroFirst", SITE.firstName);
setText("heroLast", SITE.lastName);
document.getElementById("portrait").addEventListener("error", (e) => {
  e.target.replaceWith(make("div", "placeholder", "Add file: images/profile.png"));
});