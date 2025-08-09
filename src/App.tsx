import { useRef, type FormEvent } from "react"

const App = () => {

  const formRefData = useRef<HTMLFormElement>(null)

  const handleSubmit = (e:FormEvent) =>{
    e.preventDefault()

    if (!formRefData.current) return
    
    const formData = new FormData(formRefData.current);
    

    const nombre = formData.get("nombre")
    const mail = formData.get("mail")
    const color = formData.get("color")
    const aceptar = !!formData.get("aceptar")

    console.log(nombre + " " + mail + " " + color + " " + aceptar)
  }

  return (
    <>
      <h1>Formulario de cliente</h1>
      <form ref={formRefData} onSubmit={handleSubmit}>
        <input type="text" name="nombre" placeholder="Ingrese su nombre completo"/>
        <br />
        <input type="email" name="mail" placeholder="Ingrese un mail válido"/>
        
        <br />

        <select name="color" defaultValue="">
          <option value="">Seleccione un color</option>
          <option value="red">Rojo</option>
          <option value="blue">Azul</option>
          <option value="green">Verde</option>
        </select>
        <br />

        <input type="checkbox" name="aceptar"/>
        <label >Aceptar las condiciones</label>

        <br />
        <button type="submit">Enviar</button>
      </form>
    </>
  )
}
export default App



