export const carData = {
  hero: {
    title: "Lamborghini Huracan",
    price: "₹3.22 Crore",
    cta: "Inquire Now",
  },
  design: {
    title: "Aerodynamic Excellence",
    description: "Experience the carbon fiber body with aggressive Italian styling. Engineered for performance, sculpted for beauty.",
  },
  engine: {
    title: "V10 Performance",
    specs: [
      { label: "Engine", value: "V10 Naturally Aspirated" },
      { label: "Power", value: "630 HP" },
      { label: "0-100 km/h", value: "2.9 s" },
      { label: "Top Speed", value: "325 km/h" },
    ],
  },
};

export const sequenceConfig = {
  totalFrames: 31, // Updated to 31 frames found in your folder
  imageFolderPath: "/images/car-sequence/",
  fileNamePattern: (index: number) => `${index}.jpg`,
};
