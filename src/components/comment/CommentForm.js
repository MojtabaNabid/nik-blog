import { useMutation } from "@apollo/client/react";
import { Button, Grid, Typography } from "@mui/material";
import TextField from "@mui/material/TextField";

import { ToastContainer, toast } from "react-toastify";

import React from "react";
import { useState } from "react";
import { SENT_COMMENT } from "../../graphql/mutation";

function CommentForm({ slug }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");

  const [sendComment, { loading, data, error }] = useMutation(SENT_COMMENT);

  // console.log(data);
  

  const sendHandler = () => {
    if (name && email && text) {
      sendComment({
        variables: { name, email, text, slug },
        
      });
      setName("")
      setEmail("")
      setText("")
    } else {
      toast.warn("Please complete all required fields to continue.", {
        style: { width: "max-content" },
        position: "top-center",
      });
    }
  };

  if(data) {
    toast.success("Your comment has been successfully submitted and is awaiting approval.", {
        style: { width: "max-content" },
        position: "top-center",
      });
  }

    if (error) return <h3>Error...</h3>;


  return (
    <Grid
      container
      sx={{
        boxShadow: "rgba(0,0,0,0.1) 0px 4px 12px",
        borderRadius: 4,
        py: 1,
        mt: 5,
      }}
    >
      <Grid size={12} sx={{ margin: 2 }}>
        <Typography
          component="p"
          variant="h6"
          sx={{ fontWeight: 700 }}
          color="primary"
        >
          Comment Form
        </Typography>
      </Grid>
      <Grid size={12} sx={{ margin: 2 }}>
        <TextField
          label="Name"
          variant="outlined"
          sx={{ width: "100%" }}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </Grid>
      <Grid size={12} sx={{ margin: 2 }}>
        <TextField
          label="Email"
          variant="outlined"
          sx={{ width: "100%" }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </Grid>
      <Grid size={12} sx={{ margin: 2 }}>
        <TextField
          label="Comment"
          variant="outlined"
          sx={{ width: "100%" }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          multiline
          minRows={4}
          required
        />
      </Grid>
      <Grid size={12} sx={{ margin: 2 }}>
        {loading ? (
          <Button variant="contained" disabled>
            Sending...
          </Button>
        ) : (
          <Button variant="contained" onClick={sendHandler}>
            Submit
          </Button>
        )}
      </Grid>
      <ToastContainer />
    </Grid>
  );
}

export default CommentForm;
