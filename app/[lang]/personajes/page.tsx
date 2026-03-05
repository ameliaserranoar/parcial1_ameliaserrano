import CardPersonaje from "./CardPersonaje";

export default async function Page() {
const data = await fetch('https://hp-api.onrender.com/api/characters').then(r=>r.json())
const personajes = await data.json()

return (

<main style={{ padding: "20px" }}>

    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {personajes.map((personaje: any) => (
          <CardPersonaje
            key={personaje.id}
            item={{
            id: personaje.id, 
            name: personaje.name,        
            gender: personaje.gender,
            wand: personaje.wand,
            wood: personaje.wand,
            image: personaje.image,
            length: personaje.wand, 
            }}
          />
        ))}
      </section>

</main>

)
}
