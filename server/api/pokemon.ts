const POKE_API_ROOT = process.env.POKE_API_ROOT || '';

console.debug('POKE_API_ROOT:', POKE_API_ROOT);

const listPokemon = async (count: number) => {
  const response = await fetch(`${POKE_API_ROOT}pokemon?limit=${count}`);
  if (response.status !== 200) {
    throw createError({
      statusCode: response.status,
      message: `Failed to fetch pokemon list: ${response.statusText}`
    });
  }

  const data = await response.json();
  return data;
}

const fetchPokemon = async (name: string) => {
  const response = await fetch(`${POKE_API_ROOT}pokemon/${name}`);
  const data = await response.json();
  return data;
}

const getHandler = defineEventHandler(async (event) => {
  const { count } = getQuery(event) || {};
  return listPokemon(Number(count) || 10);
})

export default getHandler;