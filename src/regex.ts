const raw = String.raw

const letter = "a-zA-Z"
const lower = "a-z"
const upper = "A-Z"

const identifier = raw`[${letter}\d]`
const lowerIdentifier = raw`[${lower}\d]`
const base64AllowedChar = raw`[a-zA-Z0-9+\/=]`

const skipUnicodePrefix = raw`(?<!\\u${identifier}*)`
const skipHexPrefix = raw`(?<!0x${identifier}*)` // 0x200A
const skipNumberOnlyPrefix = raw`(?<!\b\d+)`
const skipBase64Prefix = raw`(?<!data:[${letter}]+\/[${letter}\d\-.+]+;base64,${base64AllowedChar}+)` // data:image/gif;base64,
const skipShaPrefix = raw`(?<!sha(?:1|224|256|384|512)-${base64AllowedChar}+)` // sha512-blabla==, open `pnpm-lock.yaml`

const lU = raw`(?<=\b${identifier}*${lowerIdentifier})[${upper}]`
const UUl = raw`(?<=\b${identifier}*[${upper}])[${upper}][${lower}]`
const suffixGuard = raw`(?=${identifier}*\b)`

/**I'm a regular expression to match capital letters, provided they are placed after any letter.
 *
 * Will match these cases:
 *
 * 1. Lower[U]pper
 * 2. [U][U]per
 */
export const regularExpression = new RegExp(raw`${skipUnicodePrefix}${skipHexPrefix}${skipNumberOnlyPrefix}${skipBase64Prefix}${skipShaPrefix}(?:${lU}|${UUl})${suffixGuard}`, "g")

// Log the resolved regular expression when this file is executed directly.
// @ts-ignore - It does exist in VS Code. I guess it's all of Node which is available? Might want to check tsconfig...
if (process?.argv[1]?.endsWith("regex.ts")) {
	console.log(regularExpression)
}
