
function HeroSection() {
  return (
    <section className="bg-customblack flex items-center justify-center space-between min-h-[516px]">
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl px-4">
        <div className="w-full md:w-1/2 mb-10 md:mb-0  mr-16  max-w-[500px]  max-h-[500px]">
          <img src="/src/assets/HeroSectionLogo/Internet_Security_box.jpg" alt="Internet Security Box" className="w-full mr-8 pt-4 h-auto object-contain broder rounded" />
        </div>
        <div className="w-full md:w-1/2 text-center md:text-left -ml-16">
          <h1 className="text-4xl font-bold text-[#FFFFFF] mb-6">Arcabit Internet Security</h1>
          <p className="text-xl text-[#A3A3A3] mb-8">Protection against viruses and online threats</p>
          <div className="space-y-6">
            <a href="#" className="inline-flex items-center justify-center px-14 py-4 bg-gradient-to-b from-[#910d11] to-[#d1191f] text-[#FFFFFF] rounded-full text-sm  font-bold hover:from-[#A10B0B] hover:to-[#C62828] transition-all duration-300">
              Arcabit package specifications <span className="ml-3">→</span>
            </a>
            <a href="#" className="inline-flex items-center justify-center px-14 py-4 bg-gradient-to-b from-[#910d11] to-[#d1191f] text-[#FFFFFF] rounded-full text-sm font-bold hover:from-[#A10B0B] hover:to-[#C62828] transition-all duration-300">
              I'm buying this version <span className="ml-3">→</span>
            </a>
          </div>
          <p className="text-sm text-[#A3A3A3] mt-4">30-day trial version</p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;