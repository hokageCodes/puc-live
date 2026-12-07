/* eslint-disable react/prop-types */
"use client"
import { useState } from "react";
import ContactModal from "../../components/ContactModal";
import ContactLocations from "../../components/contact/ContactLocations";
import ContactHero from "../../components/contact/ContactHero";
import ContactRecruitment from "../../components/contact/ContactRecruitment";

const ContactPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="text-white">
      <ContactHero onContact={openModal} />

      <ContactLocations />

      <ContactRecruitment />

      {isModalOpen && <ContactModal closeModal={closeModal} />}
    </div>
  );
};

export default ContactPage;