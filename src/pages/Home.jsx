import CarouselHome from "../components/Carousel"
import Card from "../components/Card"

function Home(){
  return(
  <div className="container">
  
  <CarouselHome/>
  
  {/* TEXTO 1 */}
  
  <div style={{padding:"30px"}}>
  <h1>Bem-vindo à TechSolutions</h1>
  <p>
  Somos uma empresa especializada em soluções tecnológicas para empresas modernas.
  Nosso objetivo é ajudar negócios a crescer através da inovação e da tecnologia.
  </p>
  </div>
  
  {/* IMAGENS 1 */}
  
  <div className="grid">
  
  <Card 
  titulo="Desenvolvimento Web"
  texto="Criamos sites modernos e responsivos utilizando tecnologias atuais."
  imagem="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
  />
  
  <Card 
  titulo="Aplicativos Mobile"
  texto="Desenvolvimento de aplicativos Android e iOS com alta performance."
  imagem="https://images.unsplash.com/photo-1551650975-87deedd944c3"
  />
  
  <Card 
  titulo="Sistemas Empresariais"
  texto="Soluções digitais para melhorar processos e produtividade nas empresas."
  imagem="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
  />
  
  </div>
  
  {/* TEXTO 2 */}
  
  <div style={{padding:"30px"}}>
  <h2>Quem somos</h2>
  <p>
  A TechSolutions é uma empresa focada no desenvolvimento de sistemas,
  aplicativos e soluções digitais que facilitam o dia a dia de empresas
  de diferentes áreas.
  </p>
  </div>
  
  {/* IMAGENS 2 */}
  
  <div className="grid">
  
  <Card 
  titulo="Cloud Computing"
  texto="Armazenamento e gerenciamento de dados em servidores na nuvem."
  imagem="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
  />
  
  <Card 
  titulo="Banco de Dados"
  texto="Estruturação e gerenciamento seguro de grandes volumes de dados."
  imagem="https://images.unsplash.com/photo-1544383835-bda2bc66a55d"
  />
  
  <Card 
  titulo="Segurança Digital"
  texto="Proteção de sistemas e informações contra ameaças virtuais."
  imagem="https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
  />
  
  </div>
  
  {/* TEXTO 3 */}
  
  <div style={{padding:"30px"}}>
  <h2>Compromisso com a inovação</h2>
  <p>
  Nossa equipe está sempre em busca de novas tecnologias e tendências
  do mercado para oferecer soluções modernas e eficientes.
  </p>
  
  <h2>Por que escolher a TechSolutions?</h2>
  
  <ul>
  <li>Equipe especializada em tecnologia</li>
  <li>Soluções modernas e eficientes</li>
  <li>Atendimento personalizado</li>
  <li>Compromisso com qualidade e inovação</li>
  </ul>
  </div>
  
  {/* IMAGENS 3 */}
  
  <div className="grid">
  
  <Card 
  titulo="UX/UI Design"
  texto="Design moderno focado na melhor experiência do usuário."
  imagem="https://images.unsplash.com/photo-1545235617-9465d2a55698"
  />
  
  <Card 
  titulo="E-commerce"
  texto="Criação de lojas virtuais completas para vendas online."
  imagem="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
  />
  
  <Card 
  titulo="Inteligência Artificial"
  texto="Soluções inteligentes que utilizam análise de dados."
  imagem="https://images.unsplash.com/photo-1677442136019-21780ecad995"
  />
  
  </div>
  
  </div>
  )
  }
  
  export default Home