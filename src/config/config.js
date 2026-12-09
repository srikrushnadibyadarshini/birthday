/**
 * ============================================================================
 *  🎂  BIRTHDAY WEBSITE – MASTER CONFIGURATION
 * ============================================================================
 *  This is the ONLY file you need to edit to personalize the entire site.
 *  Change the name, message, photos, music, colors, and the finale text –
 *  everything else updates automatically across the whole experience.
 *
 *  TIP: Save the file and your dev server (npm run dev) will hot-reload
 *  instantly so you can see changes live.
 * ============================================================================
 */

const config = {
  // --------------------------------------------------------------------
  // 1. PERSON & CORE MESSAGE
  // --------------------------------------------------------------------
  name: "Shubha",             // Universal title (or set a specific name)
  pronoun: "their",                  // "her" | "his" | "their"
  fromName: "With Warmest Wishes",   // Footer / card signature

  heroTitle: "Happy Birthday",
  heroSubtitle: "Another year of sparkle, laughter, and unstoppable you ✨",

  birthdayMessage:
     "On this special day, may your happiness always be above 9 CGPA, " +
     "your attendance never fall below 75%, and your life have absolutely zero backlogs! " +
     "May all your wishes get approved without a deadline, all your problems get solved " +
     "without debugging, and may success find you even before the semester results are announced. " +
     "Keep smiling, keep shining, and remember that age is just a number, " +
     "not another semester to clear! Happy Birthdayyyy! 🎂😂✨👻",

  miniWishes: [
  "May your happiness have infinite loops and no break conditions!🎊🎗️",
  "Zero backlogs, unlimited cake, and endless happiness!🎂",
  "404: Problems not found. Happiness.exe running!😁🤩",
  "May all your dreams compile successfully on the first try!✨",
  "May life give you a 100% attendance in happiness!💖",
  "May your crush reply faster than your Wi-Fi!🌚👻",
  "Wishing you a year full of unexpected bonuses, not surprise tests!🎉🎁",
  "Keep debugging life, but never debug your smile!🥰🌸"
],

  // --------------------------------------------------------------------
  // 2. PHOTOS
  // --------------------------------------------------------------------
  photos: [
    {
      src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
      caption: "Floating into another bright year",
    },
    {
      src: "https://images.unsplash.com/photo-1727877033523-7cd49318bb6e?w=800&q=80",
      caption: "Make a wish under the candlelight",
    },
    {
      src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
      caption: "Ready for a celebration to remember",
    },
    {
      src: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=800&q=80",
      caption: "Colorful wishes held high",
    },
    {
      src: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=800&q=80",
      caption: "Sweet treats and birthday wishes",
    },
    {
      src: "https://images.unsplash.com/photo-1496843916299-590492c751f4?w=800&q=80",
      caption: "Party vibes and good energy",
    },
  ],

  // --------------------------------------------------------------------
  // 3. MUSIC
  // --------------------------------------------------------------------
  // /public/music/birthday-theme.wav is included in this project.
  // You can replace it with any MP3/WAV/OGG file.
  music: {
    src: "/music/birthday-theme.wav",
    title: "Happy Birthday — Music Box",
    autoPlayOnFinale: true,
    startVolume: 0.55,
  },

  // --------------------------------------------------------------------
  // 4. THEME COLORS
  // --------------------------------------------------------------------
  theme: {
    dark: {
      primary: "#a855f7",
      primaryLight: "#c084fc",
      primaryDark: "#7e22ce",
      secondary: "#f472b6",
      secondaryLight: "#fbcfe8",
      accent: "#facc15",
      accentLight: "#fde68a",
      surface: "#150c24",
      surfaceDark: "#0b0014",
    },
    light: {
      primary: "#9333ea",
      primaryLight: "#d8b4fe",
      primaryDark: "#6b21a8",
      secondary: "#ec4899",
      secondaryLight: "#fbcfe8",
      accent: "#eab308",
      accentLight: "#fef08a",
      surface: "#fdf4ff",
      surfaceDark: "#f3e8ff",
    },
    fontDisplay: "'Playfair Display', serif",
    fontBody: "'Poppins', sans-serif",
  },

  // --------------------------------------------------------------------
  // 5. INTERACTIVE ACTIVITIES
  // --------------------------------------------------------------------
  activities: {
    balloonMessage:
      "You just popped your way to a surprise! Keep going — there's more magic ahead 🎈",
    memoryGameEmojis: ["🎂", "🎁", "🎈", "🍰", "🎉", "⭐", "🍭", "🧁"],
  },

  // --------------------------------------------------------------------
  // 6. GRAND FINALE
  // --------------------------------------------------------------------
  finale: {
    title: "Happy Birthday!",
    message:
    "Your charisma remains unparalleled, your eccentricity inexplicable, " +
    "and your maturity... well, that's still under academic evaluation. " +
    "Let CGPA fluctuate, let responsibilities procrastinate, and let happiness " +
    "remain perpetually exponential. Here's to another year of spectacular " +
    "shenanigans and gloriously questionable decisions. " +
    "Happy Birthday, you magnificent catastrophe!.",
    signature: "👻👻👻👻👻👻👻",
  },

  // --------------------------------------------------------------------
  // 7. MISC
  // --------------------------------------------------------------------
  loadingDuration: 2800,
  siteTitle: "Happy Birthday ✨",
};

export default config;
