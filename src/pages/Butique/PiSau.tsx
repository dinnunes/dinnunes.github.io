import ProductTemplate from '../../components/ProductTemplate';
import FAQ from '../../components/FAQ';

export default function PiSau() {
  return (
    <>
      <ProductTemplate 
        category="Liivro" 
        name="PiSau"
        image="/pisau.jpg"
        description="Existe um estado de existência que você ainda não acessou. Uma harmonia que se encontra no PiSau." 
        price="R$ 8" 
        link="https://pay.kiwify.com.br/giILQS6" 
        previa={['/exemplo-1.jpg', '/exemplo-2.jpg', '/exemplo-3.jpg', '/exemplo-4.jpg', '/exemplo-5.jpg']}
        previaLegenda="Por dentro de alguns liivros"
      />
      <div className="pb-20">
        <FAQ />
      </div>
    </>
  );
}
