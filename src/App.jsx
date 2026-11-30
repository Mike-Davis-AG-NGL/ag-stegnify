import { Backdrop, Box, Button, Card, CardActions, CardContent, Grid, Typography } from "@mui/material"
import "./App.css"
import heroimg from './assets/stegnify.png'
import { UploadUi } from "./assets/utils/UploadUi"
import { MessageBoxUi } from "./assets/utils/MessageBoxUi"
import { UploadBtn } from "./assets/utils/UploadBtn"
import { useState } from "react"
import axios from "axios"

export const App = () => {
  const [open, setOpen] = useState(false);

  const [encoderFile, setEncoderFile] = useState(null);
  const [decoderFile, setDecoderFile] = useState(null);
  const [secretMessage, setSecretMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [operation, setOperation] = useState("");
  const [resultMessage, setResultMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [encodedImage, setEncodedImage] = useState(null);

  const handleClose = () => {
    if (loading) return;
    setOpen(false);

    setEncoderFile(null);
    setDecoderFile(null);
    setSecretMessage("");

    setResultMessage("");
    setErrorMessage("");
    setEncodedImage(null);
    setOperation("");
  };

  const handleEncode = async () => {
    if (!encoderFile || !secretMessage.trim()) {
      setErrorMessage("Please select an image and enter a message.");
      setOperation("encode");
      setOpen(true);
      return;
    }

    const formData = new FormData();
    formData.append("image", encoderFile);
    formData.append("message", secretMessage);

    setOperation("encode");
    setLoading(true);
    setOpen(true);
    setErrorMessage("");
    setResultMessage("");

    try {
      const response = await axios.post("https://ag-stegnify.onrender.com/api/encoder/", formData, { responseType: "blob" });
      setEncodedImage(response.data);
      setResultMessage("Your message was successfully encoded!");
    } catch (error) {
      setErrorMessage("Encoding failed. Please try again.", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDecode = async () => {
    if (!decoderFile) {
      setErrorMessage("Please select an encoded image.");
      setOperation("decode");
      setOpen(true);
      return;
    }

    const formData = new FormData();
    formData.append("image", decoderFile);

    setOperation("decode");
    setLoading(true);
    setOpen(true);
    setErrorMessage("");
    setResultMessage("");

    try {
      const response = await axios.post("https://ag-stegnify.onrender.com/api/decoder/", formData);
      setResultMessage(response.data.message);
    } catch (error) {
      setErrorMessage("Decoding failed. Please try again.", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!encodedImage) return;

    const url = URL.createObjectURL(encodedImage);
    const link = document.createElement("a");

    link.href = url;
    link.download = "encoded_image.png";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container>
        <Grid size={12}>
          <Box className="hero">
            <Box className="image" component="img" src={heroimg} height="100px" />
          </Box>
        </Grid>
        <Grid size={{ lg: 6, md: 6, sm: 12, xs: 12 }}>
          <Box className="head">
            <Typography className="txt">
              Encoder
            </Typography>
          </Box>
          <Box className="upload-ui">
            <UploadUi
              selectedFile={encoderFile}
              onFileChange={setEncoderFile}
            />
          </Box>
          <Box className="message-box">
            <MessageBoxUi
              value={secretMessage}
              onChange={setSecretMessage}
            />
          </Box>
          <Box className="proceed-btn">
            <UploadBtn txt={"Hide the Message"} onclick={handleEncode} />
          </Box>
        </Grid>
        <Grid size={{ lg: 6, md: 6, sm: 12, xs: 12 }}>
          <Box className="head">
            <Typography className="txt">
              Decoder
            </Typography>
          </Box>
          <Box className="upload-ui">
            <UploadUi
              selectedFile={decoderFile}
              onFileChange={setDecoderFile}
            />
          </Box>
          <Box className="proceed-btn">
            <UploadBtn txt={"Reveal Hidden Message"} onclick={handleDecode} />
          </Box>
        </Grid>
      </Grid>
      <Backdrop
        sx={{
          color: "#F1F5F9", zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "rgba(4, 10, 7, 0.88)", backdropFilter: "blur(6px)",
        }} open={open} onClick={handleClose} >
        <Card className="bd-card" sx={{ minWidth: 300, maxWidth: 460, width: "90%" }} onClick={(event) => event.stopPropagation()} >
          <CardContent className="bd-card-con">
            {loading ? (
              <>
                <Typography variant="h5" className="bd-title">
                  {operation === "encode" ? "Encoding Image..." : "Decoding Image..."}
                </Typography>
                <Typography className="bd-message">
                  Please wait while Stegnify processes your image.
                </Typography>
              </>
            ) : errorMessage ? (
              <>
                <Typography variant="h5" className="bd-title">
                  Operation Failed
                </Typography>
                <Typography className="bd-message">
                  {errorMessage}
                </Typography>
              </>
            ) : operation === "encode" ? (
              <>
                <Typography variant="h5" className="bd-title">
                  Successfully Encoded!
                </Typography>
                <Typography className="bd-message">
                  Your secret message has been hidden in the image.
                </Typography>
              </>
            ) : (
              <>
                <Typography variant="h5" className="bd-title">
                  Decoded Message
                </Typography>
                <Box className="decoded-message">
                  {resultMessage}
                </Box>
              </>
            )}
          </CardContent>
          <CardActions className="bd-card-act">
            {!loading && operation === "encode" && encodedImage && (
              <Button className="bd-card-act-btn1" size="small" onClick={handleDownload} >
                Download Encoded Image
              </Button>
            )}
            <Button className="bd-card-act-btn2" size="small" onClick={handleClose} disabled={loading} >
              Close
            </Button>
          </CardActions>
        </Card>
      </Backdrop>
    </Box>
  )
}
