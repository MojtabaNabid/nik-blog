import { gql } from "@apollo/client";

const SENT_COMMENT = gql`
  mutation sendComment(
    $name: String!
    $email: String!
    $text: String!
    $slug: String!
  ) {
    createComment(
      data: {
        name: $name
        email: $email
        text: $text
        post: { connect: { Post: { slug: $slug } } }
      }
    ) {
      id
    }
  }
`;

export { SENT_COMMENT };
