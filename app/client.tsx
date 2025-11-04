"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { useState, useEffect } from "react";
import WhoShouldJoin from "@/components/WhoShouldWin";
import Benefits from "@/components/Benefits";
import CategoryCards from "@/components/CategoryCards";
import About from "@/components/About";
import NewMembers from "@/components/NewMembers";
import MembersSpeak from "@/components/MembersSpeak";
import TrustedBy from "@/components/TrustedBy";
import Footer from "@/components/Footer";
import JoinModal from "@/components/JoinModal";
import { useRouter, useSearchParams } from "next/navigation";
import { authServices } from "@/Services/authServices";
import toast from "react-hot-toast";

const HomeClient = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    // Check if user is coming from LinkedIn callback
    const token = searchParams.get("token");
    const success = searchParams.get("success");

    if (token && success === "true") {
      // Store the token
      authServices.setToken(token);
      
      // Clean up URL params
      const url = new URL(window.location.href);
      url.searchParams.delete("token");
      url.searchParams.delete("success");
      window.history.replaceState({}, "", url.toString());
      
      // Redirect to community
      router.push("/community");
      toast.success("Successfully signed in!");
    }
  }, [searchParams, router]);

  return (
    <div>
      <Header />
      <Hero onJoinClick={openModal} />
      <WhoShouldJoin/>
      <Benefits/>
      <CategoryCards/>


      <About/>
      <NewMembers/>
      <MembersSpeak/>
      <TrustedBy/>
      <Footer/>
      <JoinModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default HomeClient;
