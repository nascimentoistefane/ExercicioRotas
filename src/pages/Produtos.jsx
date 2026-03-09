import Card from "../components/Card"
import produtos from "../data/produtos.json"

function Produtos(){
  return(
    <div className="container">

      <h1>Nossos Produtos</h1>

      <p>
        A TechSolutions desenvolve soluções tecnológicas modernas que ajudam
        empresas a melhorar sua produtividade, organização e presença digital.
        Nossos produtos são pensados para atender diferentes tipos de negócios,
        desde pequenas empresas até grandes organizações.
      </p>

      <h2>Soluções que oferecemos</h2>

      <ul>
        <li>Sistema de Gestão Empresarial</li>
        <li>Plataformas de E-commerce</li>
        <li>Aplicativos Mobile para empresas</li>
        <li>Sistemas de controle financeiro</li>
        <li>Ferramentas de automação de processos</li>
      </ul>

      <h2>Qualidade e inovação</h2>

      <p>
        Todos os nossos produtos são desenvolvidos com tecnologias modernas
        e seguindo boas práticas de desenvolvimento. Nosso objetivo é entregar
        soluções eficientes, seguras e fáceis de utilizar.
      </p>

      <p>
        Trabalhamos constantemente na melhoria de nossos sistemas para garantir
        que nossos clientes tenham acesso às melhores ferramentas do mercado.
      </p>

      <h2>Lista de Produtos</h2>

      <div className="grid">

        {produtos.map(produto => (
          <Card
            key={produto.id}
            titulo={produto.nome}
            texto={produto.descricao}
            imagem={produto.imagem}
          />
        ))}

      </div>

    </div>
  )
}

export default Produtos