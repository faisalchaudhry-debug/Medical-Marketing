export default function TechnologyCarousel() {
  const technologies = [
    { id: 1, name: 'Gemini', image: '/Designer-44.webp' },
    { id: 2, name: 'Google Partner', image: '/Untitled design (11).png' },
    { id: 3, name: 'AdCreative.ai', image: '/Designer-43.webp' },
    { id: 4, name: 'OpenAI', image: '/Designer-46.webp' },
  ];

  return (
    <section className="py-24 bg-black border-y border-white/10">
      <div className="max-w-[90%] mx-auto">
        <h2 className="text-center text-white/50 text-sm tracking-[0.3em] mb-16 uppercase">
          Powered By Leading AI Technologies
        </h2>

        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {[...technologies, ...technologies].map((tech, index) => (
              <div
                key={`${tech.id}-${index}`}
                className="flex-shrink-0 mx-8 flex items-center justify-center"
                style={{ width: '280px', height: '140px' }}
              >
                <div className="w-full h-full bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-all duration-300 group">
                  <img
                    src={tech.image}
                    alt={tech.name}
                    className="w-full h-full object-contain p-4 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-white/40 text-xs tracking-wider">
            Integrating cutting-edge AI to deliver unprecedented results
          </p>
        </div>
      </div>
    </section>
  );
}
