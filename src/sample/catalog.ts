// shortcut: temporary data for the design preview, delete in Phase 4 when pages read the API.
import type { Area, Category } from "@/types/catalog";

export const sampleCategories: Category[] = [
  { id: "1", name: "Paper", description: "Cardboard, newspapers, books and office paper, kept dry and flat.", image: "/images/paper.jpg", acceptedExamples: ["Cartons", "Newspapers", "Notebooks"], pricePerKg: 12, streamColor: "paper" },
  { id: "2", name: "Metal", description: "Drink cans, food tins, foil trays and small household scrap.", image: "/images/metal.jpg", acceptedExamples: ["Cans", "Tins", "Wire"], pricePerKg: 18, streamColor: "metal" },
  { id: "3", name: "Glass", description: "Bottles, jars and broken glass, wrapped so nobody gets cut.", image: "/images/glass.jpg", acceptedExamples: ["Bottles", "Jars"], pricePerKg: 14, streamColor: "glass" },
  { id: "4", name: "Plastic", description: "Water bottles, containers and clean packaging film.", image: "/images/plastic.jpg", acceptedExamples: ["PET bottles", "Tubs", "Film"], pricePerKg: 15, streamColor: "plastic" },
  { id: "5", name: "E-waste", description: "Phones, chargers, circuit boards and small broken appliances.", image: "/images/ewaste.jpg", acceptedExamples: ["Phones", "Cables", "Keyboards"], pricePerKg: 40, streamColor: "ewaste" },
  { id: "6", name: "Organic", description: "Kitchen scraps, vegetable peel and garden cuttings for compost.", image: "/images/organic.jpg", acceptedExamples: ["Peelings", "Leftovers", "Leaves"], pricePerKg: 8, streamColor: "organic" },
];

export const sampleAreas: Area[] = [
  ["Dhanmondi", "Dhaka South"], ["Lalmatia", "Dhaka North"], ["Mohammadpur", "Dhaka North"],
  ["Mirpur", "Dhaka North"], ["Gulshan", "Dhaka North"], ["Banani", "Dhaka North"],
  ["Uttara", "Dhaka North"], ["Bashundhara", "Dhaka North"], ["Motijheel", "Dhaka South"],
  ["Wari", "Dhaka South"],
].map(([name, city], index) => ({ id: String(index), name: name!, city: city!, description: "" }));
