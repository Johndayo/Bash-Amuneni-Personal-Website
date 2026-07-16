export type WorkSection = "Poetry" | "Recordings" | "Performances";

export interface Work {
  id: string;
  title: string;
  subtitle?: string;
  year?: string;
  section: WorkSection;
  coverColor: string; // hex fill for placeholder tile
  textColor?: string;
}

// Palette echoing the reference (blues, reds, purples, yellows, greens, sepia)
const C = {
  navy: "#1D3557",
  red: "#C1272D",
  purple: "#5B3A8C",
  yellow: "#F2C94C",
  teal: "#2D8A9E",
  green: "#1B5E3F",
  cream: "#F5EEDC",
  black: "#111111",
  orange: "#D97742",
  rose: "#E8A5A5",
};

export const WORKS: Work[] = [
  // Poetry (placeholders — replace later)
  { id: "p1", title: "Untitled I", subtitle: "Selected Poems", year: "2024", section: "Poetry", coverColor: C.navy, textColor: "#F5EEDC" },
  { id: "p2", title: "Untitled II", year: "2022", section: "Poetry", coverColor: C.red, textColor: "#FFFFFF" },
  { id: "p3", title: "Untitled III", subtitle: "A Hybrid", year: "2021", section: "Poetry", coverColor: C.yellow, textColor: "#111111" },
  { id: "p4", title: "Untitled IV", year: "2020", section: "Poetry", coverColor: C.purple, textColor: "#F5EEDC" },
  { id: "p5", title: "Untitled V", year: "2019", section: "Poetry", coverColor: C.teal, textColor: "#FFFFFF" },
  { id: "p6", title: "Untitled VI", subtitle: "New Poems", year: "2018", section: "Poetry", coverColor: C.green, textColor: "#F5EEDC" },
  { id: "p7", title: "Untitled VII", year: "2017", section: "Poetry", coverColor: C.cream, textColor: "#1D3557" },
  { id: "p8", title: "Untitled VIII", year: "2016", section: "Poetry", coverColor: C.orange, textColor: "#111111" },
  { id: "p9", title: "Untitled IX", year: "2015", section: "Poetry", coverColor: C.black, textColor: "#F2C94C" },
  { id: "p10", title: "Untitled X", subtitle: "Love Poems", year: "2014", section: "Poetry", coverColor: C.rose, textColor: "#111111" },
  { id: "p11", title: "Untitled XI", year: "2012", section: "Poetry", coverColor: C.red, textColor: "#FFFFFF" },
  { id: "p12", title: "Untitled XII", year: "2010", section: "Poetry", coverColor: C.navy, textColor: "#F5EEDC" },

  // Recordings
  { id: "r1", title: "Recording One", year: "2023", section: "Recordings", coverColor: C.black, textColor: "#F2C94C" },
  { id: "r2", title: "Recording Two", year: "2021", section: "Recordings", coverColor: C.purple, textColor: "#F5EEDC" },
  { id: "r3", title: "Recording Three", year: "2019", section: "Recordings", coverColor: C.teal, textColor: "#FFFFFF" },
  { id: "r4", title: "Recording Four", year: "2017", section: "Recordings", coverColor: C.orange, textColor: "#111111" },

  // Performances
  { id: "s1", title: "Performance One", subtitle: "Portsmouth FC Residency", year: "2025", section: "Performances", coverColor: C.navy, textColor: "#F5EEDC" },
  { id: "s2", title: "Performance Two", year: "2024", section: "Performances", coverColor: C.red, textColor: "#FFFFFF" },
  { id: "s3", title: "Performance Three", year: "2023", section: "Performances", coverColor: C.green, textColor: "#F5EEDC" },
  { id: "s4", title: "Performance Four", year: "2022", section: "Performances", coverColor: C.yellow, textColor: "#111111" },
];
