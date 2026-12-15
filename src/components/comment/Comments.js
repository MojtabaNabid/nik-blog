import { useQuery } from "@apollo/client/react";
import { GET_POST_COMMENTS } from "../../graphql/queries";
import { Avatar, Box, Grid, Typography } from "@mui/material";

function Comments({ slug }) {
  const { loading, data, error } = useQuery(GET_POST_COMMENTS, {
    variables: { slug },
  });
  //   console.log(data);

  if (loading) return null;

  if (error) return <h3>Error...</h3>;

  return (
    <Grid
      size={12}
      container
      sx={{
        boxShadow: "rgba(0,0,0,0.1 )0px 4px 12px",
        borderRadius: 4,
        py: 1,
        mt: 8,
      }}
    >
      <Grid size={12} sx={{ margin: 2 }}>
        <Typography
          component="p"
          variant="h6"
          sx={{ fontWeight: 700 }}
          color="primary"
        >
          Comments
        </Typography>
        {data.comments.map((comment) => (
          <Grid
            size={12}
            key={comment.id}
            sx={{
              margin: 2,
              padding: 2,
              border: "1px silver solid",
              borderRadius: 1,
            }}
          >
            <Box
              component="div"
              sx={{ display: "flex", alignItems: "center", mb: 3 }}
            >
              <Avatar>{comment.name[0]}</Avatar>
              <Typography
                component="span"
                variant="p"
                sx={{ fontWeight: 700, marginLeft: 1 }}
              >
                {comment.name}
              </Typography>
            </Box>
            <Typography component="p" variant="p">
              {comment.text}
            </Typography>
          </Grid>
        ))}
      </Grid>
    </Grid>
  );
}

export default Comments;
