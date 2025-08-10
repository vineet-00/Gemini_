import { useContext, useEffect, useRef } from "react";
import { Context } from "../../context/Context";
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  IconButton, 
  CircularProgress, 
  Avatar, 
  Fade, 
  TextField, 
  InputAdornment,
  Chip
} from "@mui/material";
import { MdSend, MdPhotoLibrary, MdMic, MdOutlineMessage, MdCode, MdLightbulb, MdExplore, MdStop } from "react-icons/md";
import { FaRobot } from "react-icons/fa";

export const Main = () => {
  const { 
    onSent, 
    recentPrompt, 
    showResult, 
    loading, 
    resultData, 
    setInput, 
    input,
    isStreaming,
    newChat
  } = useContext(Context);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current && isStreaming) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [resultData, isStreaming]);

  const quickPrompts = [
    {
      text: "Suggest beautiful places to see on an upcoming road trip",
      Icon: MdExplore
    },
    {
      text: "Briefly summarize this concept: urban planning",
      Icon: MdLightbulb
    },
    {
      text: "Brainstorm team bonding activities for our work retreat",
      Icon: MdOutlineMessage
    },
    {
      text: "Improve the readability of the following code",
      Icon: MdCode
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSent();
    }
  };

  return (
    <Box sx={{ 
      flex: 1, 
      display: "flex", 
      flexDirection: "column",
      height: "100vh", 
      ml: { xs: 0, sm: "280px" },
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      overflow: "hidden" 
    }}>
    
      <Box sx={{ 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between", 
        p: 2,  
        height: "70px",  
        borderBottom: "1px solid rgba(0,0,0,0.1)",
        bgcolor: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(10px)",
        flexShrink: 0  
      }}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: "#4b90ff" }}>
          Gemini Clone
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {isStreaming && (
            <Chip 
              label="Streaming..." 
              color="primary" 
              size="small"
              icon={<CircularProgress size={12} color="inherit" />}
            />
          )}
          <Avatar sx={{ bgcolor: "#4b90ff", width: 36, height: 36 }}>
            <FaRobot size={18} />
          </Avatar>
        </Box>
      </Box>

      <Box sx={{ 
        flex: 1,
        display: "flex",
        flexDirection: "column",
        maxWidth: "1000px",
        mx: "auto",
        width: "100%",
        px: 3,
        py: 1,  
        overflow: "hidden",
        minHeight: 0  
      }}>
        {!showResult ? (
          <>
            
            <Box sx={{ 
              textAlign: "center", 
              py: 3, 
              flexShrink: 0 
            }}>
              <Typography 
                variant="h3" 
                className="gradient-text"
                sx={{ 
                  fontWeight: 700, 
                  mb: 1, 
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" } 
                }}
              >
                Hello, Dev.
              </Typography>
              <Typography variant="h6" sx={{ color: "#666", fontWeight: 400 }}>
                How can I help you today?
              </Typography>
            </Box>

            <Box sx={{ 
              flex: 1, 
              display: "flex", 
              alignItems: "center",
              justifyContent: "center", 
              minHeight: 0,
              px: 2
            }}>
              <Box sx={{ 
                width: "100%", 
                maxWidth: "900px", 
                display: "flex",
                justifyContent: "center" 
              }}>
                <Grid 
                  container 
                  spacing={2} 
                  sx={{ 
                    justifyContent: "center", 
                    alignItems: "center"
                  }}
                >
                  {quickPrompts.map((item, i) => (
                    <Grid 
                      item 
                      xs={12} 
                      sm={6} 
                      md={3} 
                      key={i}
                      sx={{ 
                        display: "flex", 
                        justifyContent: "center" 
                      }}
                    >
                      <Card
                        elevation={2}
                        sx={{
                          height: 140, 
                          width: "100%", 
                          maxWidth: 220, 
                          cursor: "pointer",
                          bgcolor: "rgba(255,255,255,0.9)",
                          borderRadius: 3,
                          transition: "all 0.3s ease",
                          position: "relative",
                          "&:hover": {
                            transform: "translateY(-2px)", 
                            boxShadow: 4
                          }
                        }}
                        onClick={() => onSent(item.text)}
                      >
                        <CardContent sx={{ 
                          height: "100%", 
                          p: 2,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          "&:last-child": { pb: 2 } 
                        }}>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              color: "#555",
                              lineHeight: 1.3, 
                              fontSize: "0.85rem", 
                              textAlign: "left"
                            }}
                          >
                            {item.text}
                          </Typography>
                          <Box sx={{ 
                            display: "flex",
                            justifyContent: "flex-end",
                            mt: 1
                          }}>
                            <Box sx={{ 
                              bgcolor: "rgba(75,144,255,0.1)",
                              borderRadius: "50%",
                              p: 0.5
                            }}>
                              <item.Icon size={20} color="#4b90ff" /> 
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Box>
          </>
        ) : (
          <Fade in={showResult} timeout={300}>
            <Box sx={{ 
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              minHeight: 0
            }}>

              <Box sx={{ 
                flex: 1,
                overflow: "auto",
                scrollBehavior: "smooth",
                pr: 1
              }} 
              className="hide-scrollbar"
              >

                <Box className="user-query" sx={{ mb: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                    <Avatar sx={{ bgcolor: "#ff5546", width: 28, height: 28 }}>
                      <Typography sx={{ fontSize: "0.7rem", fontWeight: 600 }}>
                        U
                      </Typography>
                    </Avatar>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      You
                    </Typography>
                  </Box>
                  <Typography variant="body2">
                    {recentPrompt}
                  </Typography>
                </Box>

                <Box className="bot-response">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                    <Avatar sx={{ bgcolor: "#4b90ff", width: 28, height: 28 }}>
                      <FaRobot size={14} />
                    </Avatar>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Gemini
                    </Typography>
                    {isStreaming && (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <CircularProgress size={14} />
                        <Typography variant="caption" color="primary">
                          Streaming...
                        </Typography>
                      </Box>
                    )}
                  </Box>
                  
                  {loading ? (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, py: 2 }}>
                      <CircularProgress size={20} />
                      <Typography variant="body2">Starting response...</Typography>
                    </Box>
                  ) : (
                    <Box
                      sx={{
                        "& h1, & h2, & h3": { 
                          color: "#333", 
                          fontWeight: 600, 
                          mt: 1.5, 
                          mb: 1 
                        },
                        "& h1": { fontSize: "1.5rem" },
                        "& h2": { fontSize: "1.3rem" },
                        "& h3": { fontSize: "1.1rem" },
                        "& p": { 
                          mb: 1.5, 
                          lineHeight: 1.6,
                          color: "#444",
                          fontSize: "0.9rem"
                        },
                        "& ul, & ol": { 
                          pl: 2.5, 
                          mb: 1.5,
                          "& li": { 
                            mb: 0.3,
                            color: "#444",
                            fontSize: "0.9rem"
                          }
                        },
                        "& strong": { 
                          fontWeight: 600, 
                          color: "#333" 
                        },
                        "& em": { 
                          fontStyle: "italic",
                          color: "#555"
                        },
                        "& code": {
                          bgcolor: "rgba(0,0,0,0.1)",
                          px: 0.5,
                          py: 0.25,
                          borderRadius: 1,
                          fontSize: "0.8rem",
                          fontFamily: "'Courier New', monospace"
                        },
                        "& pre": {
                          bgcolor: "rgba(0,0,0,0.05)",
                          p: 1.5,
                          borderRadius: 2,
                          overflow: "auto",
                          fontSize: "0.8rem",
                          "& code": {
                            bgcolor: "transparent",
                            px: 0,
                            py: 0
                          }
                        },
                        "& table": {
                          width: "100%",
                          borderCollapse: "collapse",
                          mb: 1.5,
                          fontSize: "0.85rem",
                          "& th, & td": {
                            border: "1px solid #ddd",
                            p: 0.75,
                            textAlign: "left"
                          },
                          "& th": {
                            bgcolor: "#f5f5f5",
                            fontWeight: 600
                          }
                        }
                      }}
                      dangerouslySetInnerHTML={{ __html: resultData }}
                    />
                  )}
                  
                  {isStreaming && (
                    <Box 
                      sx={{ 
                        display: "inline-block",
                        width: 2,
                        height: 16,
                        bgcolor: "#4b90ff",
                        animation: "blink 1s infinite",
                        ml: 0.5
                      }}
                    />
                  )}
                </Box>
                
                <div ref={messagesEndRef} />
              </Box>
            </Box>
          </Fade>
        )}

        <Box sx={{ 
          flexShrink: 0,
          bgcolor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
          borderRadius: 3,
          p: 1.5, 
          mt: 1,
          boxShadow: 2,
          border: "1px solid rgba(0,0,0,0.1)"
        }}>
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder={isStreaming ? "Gemini is responding..." : "Enter a prompt here..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isStreaming}
                size="small" 
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    bgcolor: "#f8f9fa",
                    fontSize: "0.9rem"
                  }
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Box sx={{ display: "flex", gap: 0.5 }}>
                        <IconButton size="small" className="icon-btn" disabled={isStreaming}>
                          <MdPhotoLibrary size={18} color={isStreaming ? "#999" : "#4b90ff"} />
                        </IconButton>
                        <IconButton size="small" className="icon-btn" disabled={isStreaming}>
                          <MdMic size={18} color={isStreaming ? "#999" : "#4b90ff"} />
                        </IconButton>
                        {isStreaming ? (
                          <IconButton 
                            size="small" 
                            onClick={newChat}
                            sx={{ bgcolor: "#ff5546", color: "white", "&:hover": { bgcolor: "#e04435" } }}
                          >
                            <MdStop size={18} />
                          </IconButton>
                        ) : (
                          <IconButton 
                            size="small" 
                            type="submit"
                            className="icon-btn"
                            disabled={!input.trim()}
                            sx={{ 
                              bgcolor: input.trim() ? "#4b90ff" : "#ccc", 
                              color: "white", 
                              "&:hover": { bgcolor: input.trim() ? "#3d7ce0" : "#ccc" } 
                            }}
                          >
                            <MdSend size={18} />
                          </IconButton>
                        )}
                      </Box>
                    </InputAdornment>
                  )
                }}
              />
            </Box>
          </form>
          <Typography 
            variant="caption" 
            sx={{ 
              display: "block", 
              textAlign: "center", 
              color: "#999", 
              mt: 0.5,
              fontSize: "0.7rem"
            }}
          >
            Gemini may display inaccurate info. Double-check responses.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Main;
