export const routes = {
  home: "/",
  about: "/about",
  academics: "/academics",
  studentLife: "/student-life",
  admissions: "/admissions",
  gallery: "/gallery",
  support: "/support",
  contact: "/contact",
  // "Book a Visit" goes to the Contact page with the Visit reason pre-selected.
  visit: "/contact?reason=visit",
  partner: "/contact?reason=partnership",
};

// Links shown in the header, mobile menu and footer.
export const mainNav = [
  { label: "About", href: routes.about },
  { label: "Academics", href: routes.academics },
  { label: "Student Life", href: routes.studentLife },
  { label: "Admissions", href: routes.admissions },
  { label: "Gallery", href: routes.gallery },
  { label: "Support", href: routes.support },
  { label: "Contact", href: routes.contact },
];
