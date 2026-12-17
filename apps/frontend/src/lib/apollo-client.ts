import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

function resolveGraphqlUri(): string {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  if (typeof window !== "undefined" && window.location.hostname !== "localhost") {
    return "/api/graphql";
  }
  return "http://localhost:4000/graphql";
}

const httpLink = new HttpLink({
  uri: resolveGraphqlUri,
});

export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});
