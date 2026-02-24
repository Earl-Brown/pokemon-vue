const POKE_GRAPHQL_ROOT = process.env.POKE_GRAPHQL_ROOT || '';

console.debug('POKE_API_ROOT:', POKE_GRAPHQL_ROOT);

const listPokemonWithGraphql = async (count: number = 10, firstrecord: number = 0, name: string = "*") => {
  const properFilter = name.replace("*", "%");
  const query = `
    query pokemon {
      results: pokemon(
        offset: ${firstrecord}
        limit: ${count}
        where:{
          name: {_like: "${properFilter}"}
        }
      ) {
        name
        id
      }
    }
    `
  const response = await fetch(`${POKE_GRAPHQL_ROOT}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ query }, undefined, 2)
  });
  if (response.status !== 200) {
    throw createError({
      statusCode: response.status,
      message: `Failed to fetch pokemon list: ${response.statusText}`
    });
  }

  const data = await response.json();
  return data;
}

const getHandler = defineEventHandler(async (event) => {
  const { count, firstrecord, name } = getQuery(event) || {};
  return listPokemonWithGraphql(Number(count) || 10, Number(firstrecord) || 0, `${name || "*"}`);
})

export default getHandler;