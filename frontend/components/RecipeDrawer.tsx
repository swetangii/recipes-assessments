"use client";
import * as React from "react";
import { Drawer, Typography, Box, Divider, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function RecipeDrawer({ open, onClose, recipe }:{
  open:boolean; onClose:()=>void; recipe:any | null;
}) {
  if (!recipe) return null;
  const nutrients = recipe.nutrients || {};
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 420, p: 2 }}>
        <Box sx={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <Typography variant="h6">{recipe.title}</Typography>
          <IconButton onClick={onClose}><CloseIcon/></IconButton>
        </Box>
        <Typography variant="subtitle2" color="text.secondary">
          {recipe.cuisine ?? "—"}
        </Typography>
        <Divider sx={{ my: 2 }}/>
        <Typography sx={{ whiteSpace:"pre-wrap" }}>
          <b>Description:</b> {recipe.description ?? "—"}
        </Typography>

        <Divider sx={{ my: 2 }}/>
        <Typography><b>Total Time:</b> {recipe.total_time ?? "—"} mins</Typography>
        <details>
          <summary style={{ cursor: "pointer" }}>expand</summary>
          <Typography>Cook Time: {recipe.cook_time ?? "—"} mins</Typography>
          <Typography>Prep Time: {recipe.prep_time ?? "—"} mins</Typography>
        </details>

        <Divider sx={{ my: 2 }}/>
        <Typography variant="subtitle1">Nutrition</Typography>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <tbody>
            {['calories','carbohydrateContent','cholesterolContent','fiberContent','proteinContent',
              'saturatedFatContent','sodiumContent','sugarContent','fatContent'].map(k=>(
              <tr key={k}>
                <td style={{ padding:4, borderBottom:"1px solid #eee" }}>{k}</td>
                <td style={{ padding:4, borderBottom:"1px solid #eee", textAlign:"right" }}>
                  {nutrients?.[k] ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
    </Drawer>
  );
}
