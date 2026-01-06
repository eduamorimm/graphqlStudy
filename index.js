const { gql, ApolloServer } = require('apollo-server');

const typeDefs = gql`

    type Usuario {
        idade: Int
        salario: Float
        nome: String
        ativo: Boolean
        id: ID
    }
    
    type Query {
        usuario: Usuario
    }
` 

const resolvers = {
	Query: {
		usuario: () => ({
			idade: 25,
			salario: 2800.00,
			nome: "Eduardo",
			ativo: true,
			id: 1
	})
}
}

const server = new ApolloServer({
    typeDefs,
    resolvers
})

server.listen().then(({ url }) => {
    console.log(`Server running at ${url}`);
});