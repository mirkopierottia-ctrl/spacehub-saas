import Link from "next/link";
import { MapPin, Users, Zap, Star } from "lucide-react";

// Mock data since we are bypassing Prisma for the rapid UI prototype
const MOCK_SPACES = [
  {
    id: "sp_1",
    name: "Sala de Juntas Ejecutiva",
    tenant: "WeWork Downtown",
    price: 150,
    capacity: 8,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    rating: 4.9,
  },
  {
    id: "sp_2",
    name: "Escritorio Dedicado (Quiet Zone)",
    tenant: "WeWork Downtown",
    price: 35,
    capacity: 1,
    image: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
  },
  {
    id: "sp_3",
    name: "Estudio de Podcast / Grabación",
    tenant: "Creator Hub Labs",
    price: 80,
    capacity: 3,
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop",
    rating: 5.0,
  }
];

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-24 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-300 text-sm font-medium mb-8">
          <Zap className="w-4 h-4" /> La nueva era del Coworking
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl mb-6">
          Encuentra tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400 drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">espacio ideal</span>
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
          Reserva oficinas, escritorios y salas de reuniones premium con acceso instantáneo en los mejores ecosistemas de la ciudad.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {MOCK_SPACES.map((space) => (
          <div key={space.id} className="group bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] flex flex-col relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10 pointer-events-none"></div>
            <div className="h-56 w-full relative">
              <img src={space.image} alt={space.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold text-white border border-white/10 flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                {space.rating}
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col relative z-20 -mt-16">
              <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full w-max mb-4 shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                ${space.price} <span className="font-normal opacity-80">/ día</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">{space.name}</h3>
              <div className="flex items-center text-gray-400 text-sm mb-6">
                <MapPin className="w-4 h-4 mr-1.5 text-blue-400" />
                {space.tenant}
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center text-gray-300 text-sm bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                  <Users className="w-4 h-4 mr-2 text-gray-400" />
                  Cap: {space.capacity}
                </div>
                <div className="flex items-center text-gray-300 text-sm bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                  <Zap className="w-4 h-4 mr-2 text-yellow-400" />
                  Al Instante
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-white/10">
                <Link 
                  href={`/checkout?spaceId=${space.id}&price=${space.price}&name=${encodeURIComponent(space.name)}`}
                  className="block w-full text-center bg-white text-black font-bold py-3.5 rounded-xl hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
                >
                  Reservar Ahora
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
