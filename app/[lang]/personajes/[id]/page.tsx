export default async function Page({
}: {
  params: { id: string }}) {

  const data = await fetch('https://hp-api.onrender.com/api/characters').then(r=>r.json())

  const personajes = await data.json()

  return (

    <main >

      

    </main>

  )
}