import PageTemplate from '../../components/PageTemplate';

export default function Mim() {
  return (
    <PageTemplate title="Mim">
      <div className="max-w-2xl space-y-10">
        
        {/* Assinatura do Artista */}
        <div className="mb-16">
          <p className="text-white/90 font-light leading-tight">
            <strong className="text-2xl tracking-tighter block">DIN</strong>
            <span className="text-[10px] uppercase tracking-[0.4em] opacity-40">Artista</span>
          </p>
        </div>

        {/* Conteúdo Biográfico */}
        <div className="space-y-8 text-white/50 font-light leading-relaxed">
          <p>
            Eu, Marcos, mais conhecido por “Din”, estou entre o Rio Grande do Sul, Santa Catarina e São Paulo, tenho 24 anos, Solteiro? Só que não, Time? Corinthians, Comida? Pizza, Signo? Áries, Cor? Rosa, Sonho? Empresa que tenho em mente. Sou apaixonado por teatro (Cinéfilo) e uma pessoa que aprecia muito a arte.
          </p>

          <p>
            Quando mais novo eu queria ser Jogador de Futebol, nossa... eu gostava demais, tinha talento, mas não aconteceu, eu acreditava que não conseguiria ser jogador no CT onde treinava, achava que ali não tinha potencial e tal, e acabou meio que de fato eu não me tornei jogador, eu fiquei um longo tempo sem treinar até para de vez logo em seguida. Hoje de vez em quando eu jogo secretamente.
          </p>

          <p>
            Mais tarde comecei a trabalhar em uma empresa aqui na cidade, 1° emprego. Nessa época eu "estudava" também, reprovei de ano duas vezes aliás, e indo pra terceira já; até por isso com o tempo fui parando de ir pra escola, até para de vez no 1° Ano do Médio, sei lá, apesar de não saber o que eu queria da vida direito, sabia que ali não ia me levar pra onde eu achava que queria chegar de uma certa maneira.
          </p>

          <p>
            Eu sempre fui um cara mais esperto, deve ser porque eu era mais tímido quando mais novo, mas mesmo assim isso não me impediu de fazer umas dívidas, não foi uma coisa enorme (Uns R$3.500,00), mais foi o suficiente pra querer saber “Como sair duma situação chata dessas?” E ai em um belíssimo dia buscando... me deu vontade de comprar o livro “Pai Rico, Pai Pobre”, um livro de Robert Kiyosaki e Sharon L. Lechter.
          </p>

          <p>
            Minha vida nunca mais foi a mesma depois do livro (No bom sentido, e no mau também), mas sem entrar em muitos detalhes, eu fui ajustando as finanças até chegar ao ponto de querer mexer com investimentos e sair da empresa onde eu já trabalhava e viver disso. Então comecei a investir, “porém, porém” não demorou muito até eu perceber que investir (que é um termo complexo) é muito mais vantajoso quando você já possui muito capital. Bom, sendo assim, eu sai da empresa, peguei o dinheiro e fui pro plano B apostando no tempo de 3 anos no máximo pra criar um negócio.
          </p>

          <p>
            Era óbvio que conforme eu criava o negócio, mais eu pensava que deveria ter começado a empreender primeiro ao invés de investir. Eu comecei com investimentos por ser mais fácil, mas é uma escada que você sobe aos poucos. Mas aquilo que antes era só pra ganhar mais dinheiro (Negócio), passou a ser uma coisa em que eu estava gostando mesmo sem tem adquirido nada, a não ser conhecimento.
          </p>

          <p className="pb-10">
            Irônico é que eu tinha feito um curso de 'administração' presencialmente lá atrás, e mesmo não gostando tanto no começo (eu odiava), no final achei interessante, era um curso longo e completo, mas que eu deveria ter valorizado mais.
          </p>
        </div>

      </div>
    </PageTemplate>
  );
}
