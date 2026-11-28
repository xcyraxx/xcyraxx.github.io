export type CtfResult = {
  event: string;
  organizer?: string;
  track?: string;
  place: string;
  mode: "Offline" | "Online";
};

/** Recorded CTF results, sourced from ctfwins.txt (best rank kept for multi-team entries). */
export const ctfResults: CtfResult[] = [
  // Offline
  {
    event: "Hogwarts Eternal CTF",
    organizer: "Offenso Hackers Academy, Kochi",
    place: "1st",
    mode: "Offline",
  },
  {
    event: "SJCET CTF",
    organizer: "St. Joseph's College of Engineering and Technology, Palai",
    track: "CTF",
    place: "1st",
    mode: "Offline",
  },
  {
    event: "SJCET CTF",
    organizer: "St. Joseph's College of Engineering and Technology, Palai",
    track: "Forensics",
    place: "1st",
    mode: "Offline",
  },
  {
    event: "SJCET CTF",
    organizer: "St. Joseph's College of Engineering and Technology, Palai",
    track: "Red vs Blue",
    place: "1st",
    mode: "Offline",
  },
  {
    event: "Xploitz CTF",
    organizer: "College of Engineering Kallooppara",
    place: "1st",
    mode: "Offline",
  },
  {
    event: "OverClocked CTF",
    organizer: "Rajagiri School of Engineering & Technology",
    place: "2nd",
    mode: "Offline",
  },
  {
    event: "Count Flagula",
    organizer: "Offenso Hackers Academy, Kozhikode",
    place: "3rd",
    mode: "Offline",
  },
  {
    event: "Pegasus CTF",
    organizer: "Saintgits College of Engineering",
    place: "3rd",
    mode: "Offline",
  },
  {
    event: "JCOE CTF, Pune",
    organizer: "Jaihind College of Engineering, Pune",
    place: "2nd",
    mode: "Offline",
  },
  {
    event: "FrostByte CTF",
    organizer: "Rajagiri School of Engineering & Technology",
    place: "2nd",
    mode: "Offline",
  },
  {
    event: "CET CTF",
    organizer: "College of Engineering Trivandrum",
    place: "2nd",
    mode: "Offline",
  },
  {
    event: "UKF CTF",
    organizer: "UKF College of Engineering & Technology",
    place: "1st",
    mode: "Offline",
  },
  {
    event: "MBCCET CTF",
    organizer: "Mar Baselios Christian College of Engineering and Technology",
    place: "1st",
    mode: "Offline",
  },
  {
    event: "Yukthi CTF",
    organizer: "St. Thomas Institute for Science and Technology (STIST)",
    place: "2nd",
    mode: "Offline",
  },
  {
    event: "UST GenCyS CTF Finals",
    organizer: "UST",
    place: "#36",
    mode: "Offline",
  },
  {
    event: "CaptureX CTF",
    organizer: "College of Engineering Thalassery",
    place: "2nd",
    mode: "Offline",
  },
  {
    event: "UST GenCyS CTF 2.0",
    organizer: "UST",
    place: "#9",
    mode: "Offline",
  },
  {
    event: "The Cyber Gauntlet",
    organizer: "Digital University Kerala",
    place: "3rd",
    mode: "Offline",
  },
  {
    event: "DEFCON Group Coimbatore CTF",
    organizer: "DEF CON Group Coimbatore (DCG91422)",
    place: "#4",
    mode: "Offline",
  },

  // Online
  {
    event: "MEC CyberQuest",
    organizer: "Model Engineering College, Kochi",
    place: "3rd",
    mode: "Online",
  },
  {
    event: "UST GenCyS Qualifiers",
    organizer: "UST",
    place: "#36",
    mode: "Online",
  },
  {
    event: "H4ckC0n CTF",
    organizer: "Indraprastha Institute of Information Technology Delhi",
    place: "#27",
    mode: "Online",
  },
  {
    event: "CyberSecure-X CTF",
    organizer: "KIET Deemed to be University",
    place: "#15",
    mode: "Online",
  },
  {
    event: "CRACCon Qualifiers",
    organizer: "CRAC Learning Foundation",
    place: "#3",
    mode: "Online",
  },
  {
    event: "0bscuri7y CTF",
    organizer: "0bscuri7y",
    place: "#14",
    mode: "Online",
  },
  {
    event: "Indian Army Terrier CyberQuest",
    organizer: "Indian Army / CyberPeace",
    place: "Completed all challenges",
    mode: "Online",
  },
];

/** First-place finishes, grouped for quick scanning. */
export const firstPlaces: CtfResult[] = ctfResults.filter((r) =>
  r.place.startsWith("1")
);

export const offlineResults = ctfResults.filter((r) => r.mode === "Offline");
export const onlineResults = ctfResults.filter((r) => r.mode === "Online");
