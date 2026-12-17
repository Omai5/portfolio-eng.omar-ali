export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string; // as shown on the certificate
  duration?: string;
  image: string; // preview image in /public
  file: string; // original certificate (PDF) in /public
  credentialId?: string;
};

// Newest first
const certificates: Certificate[] = [
  {
    id: "routeup-system-design",
    title: "System Design: Building Scalable Systems",
    issuer: "Route Up",
    date: "Dec 2026",
    duration: "88 min",
    image: "/certificates/routeup-system-design.jpg",
    file: "/certificates/routeup-system-design.pdf",
    credentialId: "RU-2026-634FDA",
  },
  {
    id: "datacamp-intro-to-sql",
    title: "Introduction to SQL",
    issuer: "DataCamp",
    date: "Oct 2025",
    duration: "2 hrs",
    image: "/certificates/datacamp-intro-to-sql.jpg",
    file: "/certificates/datacamp-intro-to-sql.pdf",
    credentialId: "#44,026,860",
  },
  {
    id: "learnsimply-data-structures",
    title: "Data Structures (Level 1)",
    issuer: "LearnSimply",
    date: "Sep 2025",
    duration: "15 hrs 11 min",
    image: "/certificates/learnsimply-data-structures.jpg",
    file: "/certificates/learnsimply-data-structures.pdf",
    credentialId: "8324ff91dd1c065c",
  },
];

export default certificates;
