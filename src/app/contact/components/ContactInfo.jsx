"use client";

import { useState } from "react";

import ContactCard from "./ContactCard";
import SocialProfiles from "./SocialProfiles";

import { contactCards } from "../data/contactData";

export default function ContactInfo() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);

      if (type === "email") {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      }
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  return (
    <div className="lg:col-span-5 space-y-4">

      {contactCards.map((card) => (
        <ContactCard
          key={card.type}
          card={card}
          copied={
            card.type === "email"
              ? copiedEmail
              : copiedPhone
          }
          onCopy={handleCopy}
        />
      ))}

      <SocialProfiles />

    </div>
  );
}