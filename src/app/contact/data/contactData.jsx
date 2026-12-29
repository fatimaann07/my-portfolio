import { Mail, Phone, MapPin } from "lucide-react";

export const contactDetails = {
  email: "fatimaansaf7@gmail.com",
  phone: "+91 7392007497",
  location: "Lucknow, Uttar Pradesh, India",
  linkedin: "https://www.linkedin.com/in/fatimaann07/",
  github: "https://github.com/fatimaann07",
};

export const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
    type: "email",
  },
  {
    icon: Phone,
    label: "Phone",
    value: contactDetails.phone,
    href: "tel:+917392007497",
    type: "phone",
  },
  {
    icon: MapPin,
    label: "Location",
    value: contactDetails.location,
    type: "location",
  },
];