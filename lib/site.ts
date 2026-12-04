// Verified school details (from the school's previous website, happyheart.edu.gh).
// Footers, contact blocks and JSON-LD must read from here.
export const site = {
  name: "Happy Heart School",
  url: "https://happyheart.edu.gh",
  ageRange: "Ages 18 months – 14 years",
  address: {
    street: "4 Uranus Street",
    area: "Dome Pillar 2",
    district: "Ga East",
    city: "Accra",
    country: "Ghana",
    full: "4 Uranus Street, Dome Pillar 2, Ga East, Accra, Ghana",
  },
  ghanaPostAddress: "GE-324-7377",
  phone: {
    display: "+233 (0) 554 414 948",
    href: "tel:+233554414948",
    // Same number on WhatsApp. wa.me opens a chat in the app (or WhatsApp Web).
    whatsappHref: "https://wa.me/233554414948",
  },
  email: "admin@happyheart.edu.gh",
  giving: {
    bank: {
      bankName: "Ecobank",
      accountName: "HAPPY HEART SCHOOL LTD",
      accountNumber: "1441002327550",
    },
    momo: {
      accountNumber: "0248717606",
      accountName: "Happy Heart School Ltd",
    },
  },
};

export interface TeamMember {
  name: string;
  role: string;
  photo: string | null;
  bio?: string;
}

// Leadership listed on the school website. Only Mr Bluie has a usable photo currently.
export const team: TeamMember[] = [
  {
    name: "Mr Isaac Asante",
    role: "CEO",
    photo: null,
    bio: "Isaac is Chief Executive Officer (CEO) of HHS providing strategic leadership in the management of the school. He provides direction in financial management and strategy, while also holding responsibility for developing frameworks and policies that support programming for our pupils.\n\nFor many years, Isaac worked in the international development space, managing large multi-year grants from donors including USAID, CIDA, DFID, and the Conrad N. Hilton Foundation, and working with organizations such as World Vision, Plan International, FHI 360, Chemonics, and Social Impact.\n\nHe holds an MSc in Strategic Management from the University of Derby, UK, and an Advanced Diploma in Management Accounting from CIMA, UK, with extensive experience across Ghana, East and West Africa, and the Middle East.",
  },
  {
    name: "Mrs Harriet Asante",
    role: "Director, School Operations",
    photo: null,
    bio: "Harriet is Director, School Operations and Head of School, responsible for administration and human resource development. She is the face of HHS, interacting with staff, teachers, parents, and the wider community while overseeing teacher welfare, competence, and performance.\n\nHarriet previously served as Information Manager at The British Council in Ghana. An alumnus of Kwame Nkrumah University of Science and Technology (KNUST), she also holds an MBA in Project Management from GIMPA and has worked in Ghana, the United Kingdom, and Uganda.",
  },
  { name: "Mr Kennedy Bluie", role: "Headteacher", photo: "/images/team/kennedy-bluie-portrait.jpg" },
];
