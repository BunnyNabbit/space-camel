import * as assert from "node:assert/strict"
import { regularExpression } from "../regex"

const replacer = (match: string) => `~${match}` // `~` for inspection
const decorate = (str: string) => str.replace(regularExpression, replacer)

suite("regex for matching", () => {
	test("supports normal input: camelCase & PascalCase", () => {
		assert.equal(decorate("camelCase"), "camel~Case")
		assert.equal(decorate("PascalCase"), "Pascal~Case")
	})

	test("should skip ALLCAPS", () => {
		assert.equal(decorate("ALLCAPS"), "ALLCAPS")
	})

	test("should skip CONSTANT_CASE", () => {
		assert.equal(decorate("CONSTANT_CASE"), "CONSTANT_CASE")
	})

	test("supports abbreviation", () => {
		// lowerUpper -> lower~Upper
		assert.equal(decorate("NodeJS.Timeout"), "Node~JS.Timeout")
		assert.equal(decorate("NodeJS"), "Node~JS")
		assert.equal(decorate("const userID = 1"), "const user~ID = 1")

		// UUl -> U~Ul
		assert.equal(decorate("const XMLHttpRequest = 1"), "const XML~Http~Request = 1")
		assert.equal(decorate("const HTTPServer = 1"), "const HTTP~Server = 1")
		assert.equal(decorate("const ACollection = 1"), "const A~Collection = 1")
		assert.equal(decorate("const version2API = 1"), "const version2~API = 1")
		assert.equal(decorate("const ApiV2Endpoint = 1"), "const Api~V2~Endpoint = 1")
	})

	test("should skip unicode prefix: \\u200A", () => {
		assert.equal(decorate("u200A"), "u200~A")
		assert.equal(decorate("\\u200A"), "\\u200A")
	})

	test("should skip hex prefix: 0x200A", () => {
		assert.equal(decorate("x200A"), "x200~A")
		assert.equal(decorate("0x200A"), "0x200A")
	})

	test("should skip number only prefix: 1080P or 4K", () => {
		assert.equal(decorate("1080P"), "1080P")
		assert.equal(decorate("4K"), "4K")
	})

	test("should skip base64 data url", () => {
		assert.equal(decorate("aBc"), "a~Bc")
		assert.equal(decorate("data:image/gif;base64,aBc"), "data:image/gif;base64,aBc")
		assert.equal(decorate("data:image/svg+xml;base64,aBc"), "data:image/svg+xml;base64,aBc")
		assert.equal(decorate("data:video/mp4;base64,aBc"), "data:video/mp4;base64,aBc")
		assert.equal(decorate("data:application/vnd.ms-excel;base64,aBc"), "data:application/vnd.ms-excel;base64,aBc")
	})

	test("should skip sha hash prefix", () => {
		const ahash = 'sha512-cjQ7ZlQ0Mv3b47hABuTevyTuYN4i+loJKGeV9flcCgIK37cCXRh+L1bd3iBHlynerhQ7BhCkn2BPbQUL+rGqFg=='
		assert.equal(decorate(ahash), ahash)
	})
})
