import { ProfileImage } from "../hero/ProfileImage";

export const ProfileSection = () => {
  return (
    <section className="flex flex-col items-center justify-center py-1 px-4 text-center w-full">
      <ProfileImage 
        src="/lovable-uploads/126b5734-9f0a-4a0b-9a9f-6a9b3dedd1ca.png"
        alt="Amr Hewala"
      />
      <h1 className="text-5xl md:text-7xl font-bold mt-4 mb-2 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-fade-in">
        Amr Hewala
      </h1>
      <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-4 animate-fade-in delay-100 max-w-full">
        Senior Data Analytics Team Leader
      </p>
      <p className="text-base sm:text-xl text-gray-800 mb-4 animate-fade-in delay-100 max-w-md sm:max-w-2xl leading-relaxed">
        Bridging Data and Business to Drive Economic Success
      </p>
    </section>
  );
};
