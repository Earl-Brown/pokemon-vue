
const loadPokemonList = async (count: number) => {
  const response = await fetch(`./api/pokemon?count=${count}`)
  const data = await response.json()
  return data.results
}