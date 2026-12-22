import ProductTemplate from '../../components/ProductTemplate';
import FAQ from '../../components/FAQ';

export default function PiMor() {
  return (
    <>
      <ProductTemplate 
        category="Liivro" 
        name="PiMor"
        image="/pimor.jpg"
        description="A maioria das pessoas toca apenas a pele. Poucas têm a chave para tocar a alma. PiMor." 
        price="R$ 200" 
        link="https://pay.kiwify.com.br/yfcSxNI" 
        previa={['/exemplo-1.jpg', '/exemplo-2.jpg', '/exemplo-3.jpg', '/exemplo-4.jpg', '/exemplo-5.jpg']}
        previaLegenda="Por dentro de alguns liivros"
      />
      <div className="pb-20">
        <FAQ />
      </div>
    </>
  );
}
