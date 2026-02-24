import { test, expect } from 'vitest';
const APIRoot = 'http://localhost:3000/api/v2.0';

test('poke-service: graphql should accept default parameters', async () => {
	const response = await fetch(`${APIRoot}/pokemon`);
	expect(response.status).toBe(200);
	const {data} = await response.json();
	expect(data.results.length).gt(0);
});

test('poke-service: graphql should return pokemon data', async () => {
	const count = 10, firstrecord = 0, name = "*";
	const response = await fetch(`${APIRoot}/pokemon?count=${count}`);
	expect(response.status).toBe(200);
	const {data} = await response.json();
});

test('poke-service: graphql should return filtered pokemon data', async () => {
	const count = 10, firstrecord = 0, name = "char*";
	const response = await fetch(`${APIRoot}/pokemon?count=${count}&name=${name}`);
	expect(response.status).toBe(200);
	const {data} = await response.json();
	expect(data.results.length).toBeGreaterThan(0);
	expect(data.results[0].name.toLowerCase()).toContain("char");
});

test('poke-service: graphql should return paginated pokemon data', async () => {
	const count = 5, firstrecord = 5, name = "*";
	const response = await fetch(`${APIRoot}/pokemon?count=${count}&firstrecord=${firstrecord}&name=${name}`);
	expect(response.status).toBe(200);
	const {data} = await response.json();
	expect(data.results.length).toBe(count);
});

test('poke-service: graphql should handle invalid pokemon', async () => {
	const response = await fetch(`${APIRoot}/pokemon?name=invalid`);
	expect(response.status).toBe(200);
	const {data} = await response.json();
	expect(data.results.length).toBe(0);
});
