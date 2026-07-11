const { Scanner } = require('./dist/core/dsl/scanner');

// Define a test DSL input
const dslInput = `
# This is a sample graph description
node A "Project Engine"
node B "Parser Layer"
node C "Serialization Adapters"

edge A -> B
edge B -> C
`;

console.log('--- Input DSL ---');
console.log(dslInput);

console.log('\n--- Scanning Tokens ---');
try {
	const scanner = new Scanner(dslInput);
	const tokens = scanner.scan();
	console.table(
		tokens.map((token) => ({
			Type: token.type,
			Value: token.value,
			Line: token.line,
			Column: token.column,
		})),
	);
} catch (error) {
	console.error('Error during lexical scanning:', error.message);
}
