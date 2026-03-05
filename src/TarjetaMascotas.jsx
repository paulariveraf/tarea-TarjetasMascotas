import "./TarjetaMascotas.css";

function TarjetaMascotas ({nombre, especie, raza, edad, peso, vacunado, emoji}){
    
    return(
        <div className="ficha">
            <diV className="icono">{emoji}</diV>

            <section className="seccion1">
                <h2> {nombre} </h2>
                <p> {especie} - {raza} </p>
            </section>

            <section className="seccion2">
                <div> 
                    <span>EDAD</span>
                    <span>{edad} años</span>
                </div>
                <div> 
                    <span>PESO</span>
                    <span>{peso} kg</span>
                </div>
            </section>

            <section className="seccion3">
                <p> 💉 {vacunado ? "Vacunado" : "No vacunado"}</p>
            </section>
        </div>
    );
}

export default TarjetaMascotas;