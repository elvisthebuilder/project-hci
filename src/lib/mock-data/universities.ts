import { University } from "@/types";

export const MOCK_UNIVERSITIES: University[] = [
  {
    id: "gctu",
    name: "Ghana Communication Technology University",
    shortName: "GCTU",
    location: "Tesano, Accra, Ghana",
    campus: "Main Campus (Tesano)",
    isActive: true,
  },
  {
    id: "knust",
    name: "Kwame Nkrumah University of Science and Technology",
    shortName: "KNUST",
    location: "Kumasi, Ghana",
    campus: "Main Campus",
    isActive: false, // Architectural readiness for multi-university expansion
  },
  {
    id: "ug",
    name: "University of Ghana",
    shortName: "UG",
    location: "Legon, Accra, Ghana",
    campus: "Legon Campus",
    isActive: false,
  },
  {
    id: "ashesi",
    name: "Ashesi University",
    shortName: "Ashesi",
    location: "Berekuso, Eastern Region, Ghana",
    campus: "Berekuso Campus",
    isActive: false,
  },
];
