const POKE_API_ROOT = process.env.POKE_API_ROOT || '';
console.debug('POKE_API_ROOT:', POKE_API_ROOT);


const fetchAPokemon = async (name: string) => {
  const response = await fetch(`${POKE_API_ROOT}pokemon/${name}`);
  if (response.status === 200) {
    const data = await response.json();
    return data;
  }
  if (response.status === 404) {
    throw createError({
      statusCode: 404,
      message: `Pokemon not found: ${name}`
    });
  }

  throw createError({
    statusCode: response.status,
    message: `Failed to fetch pokemon: ${response.statusText}`
  });
}

const handleGet = defineEventHandler(async (event) => {
  const { name } = event.context.params || {};
  return fetchAPokemon(`${name}`);
})

export default handleGet