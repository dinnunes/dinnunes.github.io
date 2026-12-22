import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// Imagens que aparecem em todos os liivros
const PREVIA_PADRAO = ['/exemplo-1.jpg', '/exemplo-2.jpg', '/exemplo-3.jpg', '/exemplo-4.jpg', '/exemplo-5.jpg'];

interface ProductTemplateProps {
  name: string;
  description: string;
  category?: string;
  price?: string;
  link?: string;
  image?: string;
  previa?: string[];
  previaLegenda?: string;
}

export default function ProductTemplate({ name, description, category, price, link, image, previa: previaPropria, previaLegenda = 'Por dentro de alguns liivros' }: ProductTemplateProps) {
  const previa = previaPropria ?? (category === 'Liivro' ? PREVIA_PADRAO : undefined);
  const [aberta, setAberta] = useState<string | null>(null);
  const muitas = (previa?.length ?? 0) > 3;

  // Atualiza a aba do navegador com o nome do produto
  useEffect(() => {
    document.title = `${name} | Pitore`;
  }, [name]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="px-8 py-6 md:py-10 max-w-6xl mx-auto w-full"
    >
      <Link to="/butique" className="text-white/40 hover:text-white mb-8 inline-block text-[10px] uppercase tracking-[0.2em]">
        &larr; Voltar para Butique
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div className="w-full mx-auto md:max-w-[calc(45vh+8rem)]">
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0 aspect-[783/1250] bg-white/5 flex items-center justify-center border border-white/5 overflow-hidden">
              {image ? (
                <img src={image} alt={name} onClick={() => setAberta(image)} className="w-full h-full object-cover cursor-zoom-in" />
              ) : (
                <span className="text-white/10 uppercase tracking-[0.3em] text-[10px]">Pitore Studio</span>
              )}
            </div>

            {previa && (
              <div className={`grid gap-2 shrink-0 ${muitas ? 'grid-cols-2 w-[5.5rem] lg:w-[6.5rem] xl:w-[7.5rem]' : 'grid-cols-1 w-12 lg:w-14 xl:w-16'}`}>
                {previa.map((src, i) => (
                  <img key={src} src={src} alt={`Exemplo ${i + 1}`} onClick={() => setAberta(src)} className="w-full aspect-[9/16] object-cover cursor-zoom-in" />
                ))}
              </div>
            )}
          </div>

          {previa && (
            <p className="mt-4 text-right text-white/40 text-[10px] uppercase tracking-[0.3em]">
              {previaLegenda}
            </p>
          )}
        </div>

        <div className="flex flex-col">
          {category && (
            <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] mb-2">
              {category}
            </span>
          )}
          <h1 className="text-6xl md:text-8xl font-light tracking-tighter mb-8">{name}</h1>
          <p className="text-xl text-white/50 font-light leading-relaxed mb-8">{description}</p>

          {price && <p className="text-2xl font-light mb-10">{price}</p>}

          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-center px-10 py-5 bg-white text-black text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white/90 transition-all w-full sm:w-max"
            >
              Adquirir
            </a>
          )}
        </div>
      </div>

      {/* A imagem ampliada vai direto para a tela, onde a pessoa estiver */}
      {aberta && createPortal(
        <div onClick={() => setAberta(null)} className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-6 cursor-zoom-out">
          <img src={aberta} alt="Imagem ampliada" className="max-w-full max-h-full object-contain" />
        </div>,
        document.body
      )}
    </motion.div>
  );
}
