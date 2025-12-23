import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Disc3, Music } from "lucide-react";

const fullDiscography = [
  {
    year: "2023",
    title: "Lições de Amor (1ª Parte)",
    type: "Album",
    cover: "/images/anselmo_4.jpg",
    tracks: ["Nzambi é Que Manda Mesmo", "Cofres do Céu", "Tudo Bem", "Lições de Amor", "Minha Vida"]
  },
  {
    year: "2020",
    title: "Momentos",
    type: "Album",
    cover: "/images/anselmo_2.jpg",
    tracks: ["Momentos", "Perigosa", "Último Poeta", "Se Eu Soubesse", "Nossas Coisas", "Dona"]
  },
  {
    year: "2016",
    title: "Amor é Cego",
    type: "Album",
    cover: "/images/album_amor_cego.jpg",
    tracks: ["Única Mulher", "Amor é Cego", "Vamos Ficar Por Aqui", "Tu és a Mulher", "African Beauty"]
  },
  {
    year: "2011",
    title: "A Dor do Cupido",
    type: "Album",
    cover: "/images/album_dor_cupido.jpg",
    tracks: ["A Dor do Cupido", "Atira Água", "Calor e Frio", "Casamento", "Bo Tem Mel"]
  },
  {
    year: "2008",
    title: "Lágrimas",
    type: "Album",
    cover: "/images/anselmo_1.jpg",
    tracks: ["Lágrimas", "Dá-me Mais", "Vou Ter Saudades", "Será Que É Amor", "Adeus"]
  }
];

export default function DiscographyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />
      
      <main className="pt-32 pb-24 overflow-x-hidden">
        <div className="container mx-auto px-6 overflow-x-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-24 text-center"
          >
            <h3 className="text-primary font-bold tracking-[0.2em] text-sm mb-4 uppercase inline-block">
              Música
            </h3>
            <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-6">
              Discografia Completa
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Uma jornada musical através dos anos. De "Lágrimas" a "Lições de Amor", explore a evolução sonora de Anselmo Ralph e seus maiores sucessos.
            </p>
          </motion.div>

          <div className="space-y-32">
            {fullDiscography.map((album, index) => (
              <motion.div
                key={album.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}
              >
                {/* Album Cover */}
                <div className="w-full lg:w-1/2 relative group touch-pan-y">
                  <div className="aspect-square relative z-10 bg-black shadow-2xl overflow-hidden touch-pan-y">
                    <img 
                      src={album.cover} 
                      alt={album.title} 
                      className="w-full h-full object-cover transition-transform duration-700 lg:group-hover:scale-105 touch-pan-y"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                        <Disc3 className="text-white w-10 h-10 animate-spin-slow" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Decorative Vinyl Record behind - Desktop */}
                  <div className={`absolute top-0 ${index % 2 === 0 ? 'right-0 translate-x-1/4' : 'left-0 -translate-x-1/4'} h-full aspect-square rounded-full bg-black border border-white/10 z-0 flex items-center justify-center transition-transform duration-700 ${index % 2 === 0 ? 'group-hover:translate-x-1/2' : 'group-hover:-translate-x-1/2'} group-hover:rotate-180 hidden lg:flex`}>
                    <div className="w-1/3 h-1/3 rounded-full bg-gradient-to-br from-primary to-black border-4 border-black" />
                  </div>

                  {/* Decorative Vinyl Record - Mobile */}
                  <motion.div 
                    className="absolute top-1/2 left-1/2 w-3/4 h-3/4 rounded-full bg-black border border-white/10 z-0 flex items-center justify-center lg:hidden -translate-x-1/2 -translate-y-1/2"
                    initial={{ x: "-50%", y: "-50%", opacity: 0, rotate: 0, scale: 0.8 }}
                    whileInView={{ x: "10%", y: "10%", opacity: 1, rotate: 180, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                  >
                    <div className="w-1/3 h-1/3 rounded-full bg-gradient-to-br from-primary to-black border-4 border-black" />
                  </motion.div>
                </div>

                {/* Album Info */}
                <motion.div 
                  className="w-full lg:w-1/2 relative z-20 touch-pan-y"
                  whileHover={typeof window !== 'undefined' && window.innerWidth >= 1024 && index % 2 !== 0 ? { x: 20 } : {}}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-primary font-bold text-xl">{album.year}</span>
                    <span className="w-12 h-[1px] bg-white/20"></span>
                    <span className="text-white/50 uppercase tracking-widest text-sm">{album.type}</span>
                  </div>
                  
                  <h2 className="font-display font-bold text-4xl md:text-6xl text-white mb-8">
                    {album.title}
                  </h2>
                  
                  <div className="space-y-4 mb-10">
                    {album.tracks.map((track, i) => (
                      <motion.div 
                        key={i} 
                        className="flex items-center gap-4 py-3 border-b border-white/5 group/track cursor-default lg:hover:bg-white/5 lg:hover:px-4 transition-all touch-pan-y"
                        whileHover={typeof window !== 'undefined' && window.innerWidth >= 1024 && index % 2 !== 0 ? { x: 10 } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="text-white/30 text-sm font-mono w-6">0{i + 1}</span>
                        <span className="text-white/70 lg:group-hover/track:text-white transition-colors">{track}</span>
                        <div className="ml-auto opacity-0 lg:group-hover/track:opacity-100 transition-opacity">
                          <Music size={14} className="text-primary" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="px-8 py-3 bg-white text-black font-bold tracking-widest lg:hover:bg-primary lg:hover:text-white transition-colors uppercase text-sm">
                      Ouvir no Spotify
                    </button>
                    <button className="px-8 py-3 border border-white/20 text-white font-bold tracking-widest lg:hover:bg-white lg:hover:text-black transition-colors uppercase text-sm">
                      Apple Music
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
