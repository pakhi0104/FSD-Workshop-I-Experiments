import express from "express";
import { buildSchema } from "graphql";
import { graphqlHTTP } from "express-graphql";

// Sample data
const students = [
  { id: "1", name: "Aarav", age: 20, branch: "CSE" },
  { id: "2", name: "Diya", age: 21, branch: "IT" },
];

// Schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`);

// Resolvers
const root = {
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
};

const app = express();

app.use("/graphql", graphqlHTTP({ schema, rootValue: root, graphiql: true }));

app.listen(4000, () => {
  console.log("Server running at http://localhost:4000/graphql");
});