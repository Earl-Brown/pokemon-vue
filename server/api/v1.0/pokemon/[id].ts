const POKE_API_ROOT = process.env.POKE_API_ROOT || '';
console.debug('POKE_API_ROOT:', POKE_API_ROOT);


const fetchAPokemon = async (id: number) => {
  const response = await fetch(`${POKE_API_ROOT}pokemon/${id}`);
  if (response.status === 200) {
    const data = await response.json();
    return data;
  }
  if (response.status === 404) {
    throw createError({
      statusCode: 404,
      message: `Pokemon not found: ${id}`
    });
  }

  throw createError({
    statusCode: response.status,
    message: `Failed to fetch pokemon: ${response.statusText}`
  });
}

const handleGet = defineEventHandler(async (event) => {
  const { id } = event.context.params || {};
  return fetchAPokemon(Number(id));
})

export default handleGet