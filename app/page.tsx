import UrlForm from "@/components/ShortenForm";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center bg-[#510909] text-[#f7f3c7] p-6 font-sans text-center min-h-screen">
      <h1 className="text-3xl font-bold mb-2">
        URL Shortener
      </h1>

      <p className="text-lg font-medium">
        Enter a long URL to create a shorter, shareable link
      </p>

      <UrlForm />
    </div>
  );
}
