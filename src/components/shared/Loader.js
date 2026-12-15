import React from "react";

import { TailSpin } from "react-loader-spinner";

function Loader() {
  return (
    <div style={{
        width: "100%",
        height: "1000px",
        display: "flex",
        justifyContent: "center",
        paddingTop: "100px",
    }}>
      <TailSpin
        height="80"
        width="80"
        color="#4fa94d"
        ariaLabel="audio-loading"
        wrapperStyle={{}}
        wrapperClass="wrapper-class"
        visible={true}
      />
    </div>
  );
}

export default Loader;
