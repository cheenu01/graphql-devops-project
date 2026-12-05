const { ApolloServer, gql } = require('apollo-server');

const typeDefs = gql`
  type Project {
    id: ID!
    name: String!
    environment: String!
    status: String!
  }

  type Query {
    health: String!
    projects: [Project!]!
  }

  type Mutation {
    addProject(name: String!, environment: String!): Project!
  }
`;

const projects = [
  {
    id: '1',
    name: 'graphql-devops-infra',
    environment: 'staging',
    status: 'READY'
  }
];

const resolvers = {
  Query: {
    health: () => 'GraphQL DevOps API is healthy',
    projects: () => projects
  },
  Mutation: {
    addProject: (_, { name, environment }) => {
      const newProject = {
        id: String(projects.length + 1),
        name,
        environment,
        status: 'DEPLOYED'
      };
      projects.push(newProject);
      return newProject;
    }
  }
};

const server = new ApolloServer({ typeDefs, resolvers });
const port = process.env.PORT || 4000;

server.listen({ port }).then(({ url }) => {
  console.log(Server ready at ${url});
});
