import { useQuery } from "@apollo/client/react";
import React from "react";
import sanitizeHtml from "sanitize-html";
import { useParams } from "react-router-dom";
import { GET_AUTHOR_INFO } from "../../graphql/queries";
import { Avatar, Container, Grid, Typography } from "@mui/material";
import CardEl from "../shared/CardEL";
import Loader from "../shared/Loader";

function AuthorPage() {
  const { slug } = useParams();

  const { loading, data, error } = useQuery(GET_AUTHOR_INFO, {
    variables: { slug: slug },
  });

  if (loading) return <Loader /> ;

  if (error) return <h3>Error...</h3>;

//   console.log(data);
  const { author: {name, avatar, field, description, post } } = data;

  return (
    <Container maxWidth="lg">
      <Grid container sx={{ marginTop: 10 }}>
        <Grid
          size={12}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Avatar
            src={avatar.url}
            sx={{ marginRight: 5, width: 250, height: 250 }}
          />
          <Grid>
            <Typography component="h3" variant="h3" sx={{ fontWeight: 700 }}>
              {name}
            </Typography>
            <Typography component="p" variant="h5" color="textSecondary">
              {field}
            </Typography>
          </Grid>
        </Grid>
        <Grid size={12} sx={{ marginTop: 6 }}>
          <div
            dangerouslySetInnerHTML={{
              __html: sanitizeHtml(description.html),
            }}
          ></div>
        </Grid>
        <Grid size={12} sx={{ marginTop: 6 }}>
          <Typography component="h3" variant="h5" sx={{ fontWeight: 700 }}>
            {name}'s Articles
          </Typography>
          <Grid container spacing={2} sx={{marginTop: 2}}>
            {post.map((post) => (
              <Grid size={{xs: 12, sm: 6, md: 4}} key={post.id} sx={{marginTop: 2}}>
                <CardEl title={post.title} slug={post.slug} coverPhoto={post.coverPhoto} />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}

export default AuthorPage;
