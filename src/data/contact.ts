import data from "./portfolio.json";
export const phone = data.contact.phone;
export const digits = phone.replace(/\D/g, "");
export const whatsapp = "https://wa.me/" + digits;
export const social = [
  { name: "GitHub", icon: "github", url: data.socialLinks.github },
  { name: "LinkedIn", icon: "linkedin", url: data.socialLinks.linkedin },
  { name: "WhatsApp", icon: "whatsapp", url: whatsapp },
];
