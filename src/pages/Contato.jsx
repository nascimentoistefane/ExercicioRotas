import { useState } from "react"

function Contato(){

  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [mensagem, setMensagem] = useState("")

  function enviarFormulario(e){
    e.preventDefault()
    alert("Mensagem enviada com sucesso!")
  }

  return(
    <div className="container">

      <h1>Entre em Contato</h1>

      <p>
        Se você deseja saber mais sobre nossos produtos ou serviços,
        entre em contato conosco. Nossa equipe está pronta para ajudar
        e esclarecer qualquer dúvida.
      </p>

      <h2>Informações de Contato</h2>

      <p>Email: contato@techsolutions.com</p>
      <p>Telefone: (21) 96449-9597</p>
      <p>Endereço: Rio de Janeiro - RJ, Brasil</p>

      <h2>Horário de Atendimento</h2>

      <p>Segunda a Sexta: 09h às 18h</p>
      <p>Sábado: 09h às 13h</p>

      <h2>Envie uma Mensagem</h2>

      <form onSubmit={enviarFormulario} className="form">

        <input
          type="text"
          placeholder="Nome"
          onChange={(e)=>setNome(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Mensagem"
          onChange={(e)=>setMensagem(e.target.value)}
          required
        />

        <button type="submit">
          Enviar
        </button>

      </form>

    </div>
  )
}

export default Contato