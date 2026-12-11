import { gql } from "@apollo/client";

const GET_BLOGS_INFO = gql`
  query {
    posts {
      id
      slug
      title
      coverPhoto {
        url
      }
      author {
        ... on Author {
          name
          avatar {
            url
          }
        }
      }
    }
  }
`;

const GET_AUTHORS_INFO = gql`
  query {
  authors {
    avatar {
      url
    }
    id
    name
    slug
  }
}
`;

export { GET_BLOGS_INFO, GET_AUTHORS_INFO };
