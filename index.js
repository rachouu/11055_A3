// folders
const folders = [
  {
    title: "Pop Culture Influence",
    icon: "assets/folder.png",
    content: "Celebrity visibility increased through paparazzi photography and reality television. Figures such as Paris Hilton, Britney Spears, and Lindsay Lohan became icons whose daily outfits were widely circulated. Fashion was no longer limited to runway shows or magazines. Instead, it was shaped by constant public exposure and imitation. Consumers sought to copy the glamorous lifestyles portrayed in the media, which intensified demand for accessible yet aspirational clothing."
  },
  {
    title: "Social Media Power",
    icon: "assets/folder.png",
    content: "Platforms such as TikTok, Instagram, and YouTube have made it easy to share and recreate visual trends. Short videos and outfit challenges enable users to spread particular aesthetics globally in days. Algorithms amplify nostalgic content, frequently resurfacing old celebrity photos or archival advertisements. This constant circulation has created collective familiarity with early 2000s visuals even for users who never experienced that period. Social media also fosters community engagement. Online spaces such as “Y2Kcore” or “Blokette” aesthetics on TikTok allow participants to remix styles collaboratively. Through digital culture, nostalgia becomes a form of creative expression rather than a passive longing for the past."
  },
  {
    title: "Sustainability",
    icon: "assets/folder.png",
    content: "Environmental awareness has influenced how consumers approach fashion. Many Gen Z consumers prefer thrifting or buying secondhand rather than purchasing fast fashion. Online platforms like Depop, Poshmark, and eBay have created thriving resale markets where authentic early 2000s clothing is in high demand. Vintage pieces carry both nostalgic and sustainable value. Wearing original Y2K items allows consumers to participate in a trend without contributing to wasteful production."
  },
  {
    title: "Cultural Cycles",
    icon: "assets/folder.png",
    content: "Fashion operates in cycles. Trends often reappear about twenty years after their first popularity as new generations rediscover older aesthetics. The current revival fits this pattern. Those who grew up in the early 2000s now occupy positions in media and creative industries, while Generation Z experiences Y2K as a retro style rather than a lived memory. The distance in time allows for reinterpretation and playfulness."
  }
];

// create folders dynamically on screen
function loadDesktop() {
  const screen = document.getElementById("screen");

  // loop through folders
  for (let i = 0; i < folders.length; i++) {
    const folder = folders[i];

    // create folder element
    const folderDiv = document.createElement("div");
    folderDiv.classList.add("folder");

    // add folder image
    const img = document.createElement("img");
    img.src = folder.icon;
    img.alt = folder.title + " icon";

    // add folder title
    const name = document.createElement("p");
    name.textContent = folder.title;

    folderDiv.appendChild(img);
    folderDiv.appendChild(name);
    screen.appendChild(folderDiv);

    // event listener: open popup
    folderDiv.addEventListener("click", function() {
      openPopup(folder.title);
    });
  }
}

// open folder popup window
function openPopup(title) {
  const popup = document.getElementById("popup");
  const popupTitle = document.getElementById("popup-title");
  const popupContent = document.getElementById("popup-content");

  // check condition
  const found = folders.find(f => f.title === title);

  if (found) {
    popupTitle.textContent = found.title.toUpperCase();
    popupContent.textContent = found.content;
    popup.classList.remove("hidden");
  } else {
    popupTitle.textContent = "ERROR";
    popupContent.textContent = "This folder could not be found.";
  }
}

// close popup
function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}

// print folder list 
function logFolders() {
  let folderList = "";
  for (let i = 0; i < folders.length; i++) {
    folderList += "[" + folders[i].title.toUpperCase() + "] ";
  }
  console.log("Available folders:", folderList);
}

// run on load
document.addEventListener("DOMContentLoaded", function() {
  loadDesktop();
  logFolders();
  document.getElementById("close-btn").addEventListener("click", closePopup);
});

// array to store each year
const fashionTimeline = [
  {
    year: 1999,
    image: "assets/1999.jpg",
    description: "The dawn of Y2K. Metallics, futuristic textures, and optimism for a new digital age."
  },
  {
    year: 2005,
    image: "assets/2005.png",
    description: "Pop culture explosion. Low-rise jeans, velour tracksuits, and butterfly clips ruled the scene."
  },
  {
    year: 2010,
    image: "assets/2010.jpg",
    description: "A shift to minimalism. Neutral colours and sleek silhouettes replaced early 2000s maximalism."
  },
  {
    year: 2020,
    image: "assets/2020.png",
    description: "TikTok and nostalgia revived the Y2K aesthetic, blending irony with individuality."
  },
  {
    year: 2025,
    image: "assets/2025.jpg",
    description: "Modern Y2K merges sustainability and digital culture with vintage-inspired looks."
  }
];

// generate timeline dynamically
function generateTimeline() {
  const timelineContainer = document.getElementById("timeline");

  // check if timeline not working
  if (!timelineContainer) {
    console.error("Timeline container not found!");
    return;
  }

  timelineContainer.innerHTML = "";

  // loop through array to create cards
  for (let i = 0; i < fashionTimeline.length; i++) {
    const item = fashionTimeline[i];

    const eventDiv = document.createElement("div");
    eventDiv.classList.add("event");

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = `Fashion from ${item.year}`;

    const title = document.createElement("h3");
    title.textContent = item.year;

    // append
    eventDiv.appendChild(img);
    eventDiv.appendChild(title);
    timelineContainer.appendChild(eventDiv);

    // add click event to each card
    eventDiv.addEventListener("click", function() {
      showDetails(item.year);
    });
  }
}

// show popup details
function showDetails(year) {
  const details = document.getElementById("details");
  const yearTitle = document.getElementById("year-title");
  const yearDescription = document.getElementById("year-description");

  const selected = fashionTimeline.find(obj => obj.year === year);

  if (selected) {
    yearTitle.textContent = selected.year;
    yearDescription.textContent = selected.description.toUpperCase();
    details.classList.remove("hidden");
  } else {
    yearTitle.textContent = "No data";
    yearDescription.textContent = "Information unavailable.";
  }
}

// close popup
function closeDetails() {
  document.getElementById("details").classList.add("hidden");
}

function showRecentYears() {
  const recent = [];
  for (let i = 0; i < fashionTimeline.length; i++) {
    if (fashionTimeline[i].year >= 2010) {
      recent.push(fashionTimeline[i].year);
    }
  }
  console.log("Recent Y2K years:", recent.join(", "));
}

// run ofter DOM loads
document.addEventListener("DOMContentLoaded", () => {
  generateTimeline();
  showRecentYears();
  document.getElementById("close-btn").addEventListener("click", closeDetails);
});