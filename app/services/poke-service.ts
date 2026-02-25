/* this file is currently deprecated.
  It may be resurrected as a "usePokeService" composable in the future,
  but for now the API calls are being made directly in the components.
*/


const loadPokemonList = async (count: number = 60, firstrecord: number = 0, name: string = "*") => {
  const response = await fetch(`./api/v2.0/pokemon?count=${count}&firstrecord=${firstrecord}&name=${name}`)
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