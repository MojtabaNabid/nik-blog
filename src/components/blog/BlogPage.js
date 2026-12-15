import React from "react";
import { useQuery } from "@apollo/client/react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import Loader from "../shared/Loader";
import { GET_POST_INFO } from "../../graphql/queries";
import { Avatar, Box, Container, Grid, Typography } from "@mui/material";
import sanitizeHtml from "sanitize-html"
import CommentForm from "../comment/CommentForm";
import Comments from "../comment/Comments";

function BlogPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  //   console.log(slug);

  const { loading, data, errors } = useQuery(GET_POST_INFO, {
    variables: { slug: slug },
  });

  if (loading) return <Loader />;

  if (errors) return <h3>Error...</h3>;

//   console.log(data);

  const {
    post: { title, author, content, coverPhoto },
  } = data;
// console.log(content)
  return (
    <Container maxWidth="lg">
      <Grid container size={12}>
        <Grid
          size={12}
          sx={{
            marginTop: 9,
            display: "flex",
            alignItems: "center",
          }}
        >
          <ArrowBackRoundedIcon
            color="primary"
            sx={{ marginRight: 5, fontSize: "2rem", cursor: "pointer" }}
            onClick={() => navigate(-1)}
          />
          <Typography
            component="h2"
            variant="h4"
            color="primary"
            sx={{ fontWeight: 700 }}
          >
            {title}
          </Typography>
        </Grid>
        <Grid size={12} sx={{ marginTop: 6 }}>
          <img
            src={coverPhoto.url}
            alt={slug}
            style={{ width: "100%", borderRadius: 15 }}
          />
        </Grid>
        <Grid
          size={12}
          sx={{ marginTop: 7, display: "flex", alignItems: "center" }}
        >
          <Avatar
            src={author.avatar.url}
            sx={{ width: "80px", height: "80px", marginRight: 2 }}
          />
          <Box component="div" >
            <Typography component="p" variant="h5" sx={{ fontWeight: 700 }}>
              {author.name}
            </Typography>
            <Typography component="p" variant="h5" color="textSecondary">
              {author.field}
            </Typography>
          </Box>
        </Grid>
        <Grid size={12} sx={{marginTop: 5}}>
            <div dangerouslySetInnerHTML={{__html: sanitizeHtml(content.html)}}></div>
        </Grid>
          <Grid size={12}>
            <CommentForm slug={slug} />
          </Grid>
          <Grid size={12}>
            <Comments slug={slug} />
          </Grid>
      </Grid>
    </Container>
  );
}

export default BlogPage;
