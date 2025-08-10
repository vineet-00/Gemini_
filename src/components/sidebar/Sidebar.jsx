import { useState, useContext } from "react";
import { Context } from "../../context/Context";
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, IconButton, Tooltip, Divider, Box, Typography } from "@mui/material";
import { MdMenu, MdHistory, MdSettings, MdHelpOutline, MdAdd, MdOutlineMessage, MdQuestionAnswer } from "react-icons/md";
import { FaRobot } from "react-icons/fa";

export const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(Context);

  const loadPrompts = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  return (
    <Drawer
      variant="permanent"
      open={open}
      PaperProps={{
        sx: { 
          width: open ? 280 : 60, 
          bgcolor: "rgba(240,244,249,0.95)", 
          backdropFilter: "blur(10px)", 
          border: 0,
          transition: "width 0.3s ease"
        },
        elevation: 2,
      }}
    >
      <Box display="flex" flexDirection="column" height="100%" sx={{ py: 1 }}>
        {/* Header */}
        <Box sx={{ px: 2, py: 1, display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton onClick={() => setOpen(!open)} sx={{ p: 1 }}>
            <MdMenu size={24} />
          </IconButton>
          {open && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <FaRobot size={24} color="#4b90ff"/>
              <Typography variant="h6" sx={{ color: "#4b90ff", fontWeight: 600 }}>
                Gemini
              </Typography>
            </Box>
          )}
        </Box>

        <Divider sx={{ mx: 2 }} />

        <Box sx={{ px: 2, py: 2 }}>
          <ListItemButton
            sx={{ 
              borderRadius: 3, 
              bgcolor: "#e6eaf1", 
              "&:hover": { bgcolor: "#d1d9e0" },
              py: 1.5
            }}
            onClick={() => newChat()}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <MdAdd size={24} color="#4b90ff" />
            </ListItemIcon>
            {open && <ListItemText primary="New Chat" />}
          </ListItemButton>
        </Box>

        {/* Recent Chats */}
        <Box sx={{ flexGrow: 1, px: 2 }}>
          {open && (
            <Typography variant="subtitle2" sx={{ px: 2, py: 1, color: "#666", fontWeight: 500 }}>
              Recent
            </Typography>
          )}
          <List dense>
            {prevPrompts.map((item, idx) => (
              <ListItemButton 
                key={idx} 
                onClick={() => loadPrompts(item)} 
                sx={{ borderRadius: 2, mb: 0.5, py: 0.5 }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <MdOutlineMessage size={20} />
                </ListItemIcon>
                {open && <ListItemText 
                  primary={item.slice(0, 25) + "..."} 
                  primaryTypographyProps={{ fontSize: '0.85rem' }}
                />}
              </ListItemButton>
            ))}
          </List>
        </Box>

        {/* Bottom Menu */}
        <Divider sx={{ mx: 2 }} />
        <Box sx={{ px: 2, py: 1 }}>
          <List dense>
            {[
              { icon: MdQuestionAnswer, title: "Activity" },
              { icon: MdHistory, title: "History" },
              { icon: MdSettings, title: "Settings" },
              { icon: MdHelpOutline, title: "Help" }
            ].map((item, idx) => (
              <ListItemButton key={idx} sx={{ borderRadius: 2, py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <item.icon size={20} />
                </ListItemIcon>
                {open && <ListItemText 
                  primary={item.title}
                  primaryTypographyProps={{ fontSize: '0.85rem' }}
                />}
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
