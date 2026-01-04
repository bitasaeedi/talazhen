import React from "react";
import MobilePreviewFluent from "./component/MobilePreviewFluent";
import { SignUpMobileWithTriangles } from "./component/SignUpMobileWithTriangles";


function App() {
  return (
    <MobilePreviewFluent width={375} height={812}>
     <SignUpMobileWithTriangles />
    </MobilePreviewFluent>
  );
}

export default App;