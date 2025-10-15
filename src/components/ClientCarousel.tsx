export default function ClientCarousel() {
  const clients = [
    { id: 1, name: 'Skinlab Aesthetics', image: '/Untitled+design+(8).webp' },
    { id: 2, name: 'Dr Ahmad Clinic', image: '/Designer-40.webp' },
    { id: 3, name: 'TAD London Aesthetics', image: '/Designer-39.webp' },
    { id: 4, name: 'Harley Street Medics', image: '/Designer-31.webp' },
    { id: 5, name: 'Skin Med Spa & Laser', image: '/Designer-42.webp' },
  ];

  return (
    <section className="py-24 bg-black border-y border-white/10">
      <div className="max-w-[90%] mx-auto">
        <h2 className="text-center text-white/50 text-sm tracking-[0.3em] mb-16 uppercase">
          Trusted By Industry Leaders
        </h2>

        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {[...clients, ...clients].map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className="flex-shrink-0 mx-8 flex items-center justify-center"
                style={{ width: '280px', height: '140px' }}
              >
                <div className="w-full h-full bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-all duration-300">
                  <img
                    src={client.image}
                    alt={client.name}
                    className="w-full h-full object-contain p-4 opacity-70 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
