import TarjetaMascotas from "./TarjetaMascotas"

function App() {

  return (
    <div className="tarjetas">
      <TarjetaMascotas 
        nombre = "Micho"
        especie = "Gato"
        raza = "criollo"
        edad = {12}
        peso = {6}
        vacunado = {true}
        emoji = "🐈"
      />

      <TarjetaMascotas 
        nombre = "Mara"
        especie = "Perro"
        raza = "Shnauzer"
        edad = {10}
        peso = {7}
        vacunado = {true}
        emoji = "🐕"
      />

        <TarjetaMascotas 
        nombre = "Eva"
        especie = "Perro"
        raza = "Criolla"
        edad = {15}
        peso = {8}
        vacunado = {true}
        emoji = "🐕"
        />

      <TarjetaMascotas 
        nombre = "Copita"
        especie = "Conejo"
        raza = "Hotot"
        edad = {1}
        peso = {1.5}
        vacunado = {false}
        emoji = "🐇"
      />
    </div>
  );
}

export default App
