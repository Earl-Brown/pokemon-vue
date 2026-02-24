import { test, expect } from 'vitest';


test('poke-service: should return pokemon data', async () => {
	const count = 10;
	const response = await fetch(`http://localhost:3000/api/pokemon?count=${count}`);
	expect(response.status).toBe(200);
	const data = await response.json();
	expect(data.results.length).toBe(10);
});

test('poke-service: should handle invalid pokemon', async () => {
	const response = await fetch('http://localhost:3000/api/pokemon/invalid');
	console.log(response)
	expect(response.status).toBe(404);
});

test('poke-service: should return pokemon abilities', async () => {
	const response = await fetch('http://localhost:3000/api/pokemon/charizard');
	expect(response.status).toBe(200);
	const data = await response.json();
	expect(Array.isArray(data.abilities)).toBe(true);
});
