
const loadPokemonList = async (count: number) => {
  const response = await fetch(`./api/v1.0/pokemon?count=${count}`)
  const data = await response.json()
  return data.results
}

const fetchPokemonDetails = async (name: string) => {
  const response = await fetch(`./api/v1.0/pokemon/${name}?`)
  if (response.ok) {
    const data = await response.json()
    return data
  }
  throw new Error(`Failed to fetch details for ${name}`)
}

export const pokeService = {
  loadPokemonList,
  fetchPokemonDetails,
}