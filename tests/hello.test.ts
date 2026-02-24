import { test, expect } from 'vitest';
const APIRoot = 'http://localhost:3000/api/v1.0';


test('poke-service: should return pokemon data', async () => {
	const count = 10;
	const response = await fetch(`${APIRoot}/pokemon?count=${count}`);
	expect(response.status).toBe(200);
	const data = await response.json();
	expect(data.results.length).toBe(10);
});

test('poke-service: should handle invalid pokemon', async () => {
	const response = await fetch(`${APIRoot}/pokemon/invalid`);
	expect(response.status).toBe(404);
});

test('poke-service: should return pokemon abilities', async () => {
	const response = await fetch(`${APIRoot}/pokemon/charizard`);
	expect(response.status).toBe(200);
	const data = await response.json();
	expect(Array.isArray(data.abilities)).toBe(true);
});
