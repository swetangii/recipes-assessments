"use client";
import * as React from "react";
import { Table, TableHead, TableRow, TableCell, TableBody, TableContainer,
  Paper, Rating, TextField, MenuItem, Select, FormControl, InputLabel, Box, Pagination } from "@mui/material";
import RecipeDrawer from "./RecipeDrawer";

const PAGE_SIZES = [15, 20, 30, 50];

export default function RecipesTable(){
  const [rows, setRows] = React.useState<any[]>([]);
  const [page, setPage] = React.useState(1);
  const [limit, setLimit] = React.useState(15);
  const [total, setTotal] = React.useState(0);
  const [filters, setFilters] = React.useState({ title:"", cuisine:"", rating:"", total_time:"", calories:"" });
  const [drawer, setDrawer] = React.useState<{open:boolean, recipe:any|null}>({open:false, recipe:null});

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

  const load = React.useCallback(async ()=>{
    const url = new URL(API_BASE + "/api/recipes");
    url.searchParams.set("page", String(page));
    url.searchParams.set("limit", String(limit));
    const res = await fetch(url.toString());
    if (!res.ok) { setRows([]); setTotal(0); return; }
    const json = await res.json();
    setRows(json.data); setTotal(json.total);
  },[page,limit]);

  const search = React.useCallback(async ()=>{
    const url = new URL(API_BASE + "/api/recipes/search");
    Object.entries(filters).forEach(([k,v])=>{ if(v) url.searchParams.set(k, String(v)); });
    const res = await fetch(url.toString());
    if (res.ok) { const data = await res.json(); setRows(data); setTotal(data.length); }
    else { setRows([]); setTotal(0); }
  },[filters]);

  React.useEffect(()=>{ load(); },[load]);

  return (
    <Box>
      <Box sx={{ display:"grid", gridTemplateColumns:"1fr 180px 160px 160px 160px", gap:1, mb:2 }}>
        <TextField label="Title (partial)" size="small"
          value={filters.title} onChange={e=>setFilters(s=>({...s,title:e.target.value}))}/>
        <TextField label="Cuisine" size="small"
          value={filters.cuisine} onChange={e=>setFilters(s=>({...s,cuisine:e.target.value}))}/>
        <TextField label="Rating (e.g. >=4.5)" size="small"
          value={filters.rating} onChange={e=>setFilters(s=>({...s,rating:e.target.value}))}/>
        <TextField label="Total Time (e.g. <=120)" size="small"
          value={filters.total_time} onChange={e=>setFilters(s=>({...s,total_time:e.target.value}))}/>
        <TextField label="Calories (e.g. <=400)" size="small"
          value={filters.calories} onChange={e=>setFilters(s=>({...s,calories:e.target.value}))}
          onKeyDown={(e)=>{ if(e.key==="Enter") search(); }}/>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell style={{ maxWidth:280 }}>Title</TableCell>
              <TableCell>Cuisine</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Total Time</TableCell>
              <TableCell>No. of People (serves)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow><TableCell colSpan={5}>No data found.</TableCell></TableRow>
            ) : rows.map(r=>(
              <TableRow key={r.id} hover style={{ cursor:"pointer" }}
                onClick={()=>setDrawer({open:true, recipe:r})}>
                <TableCell title={r.title} style={{ maxWidth:280, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  {r.title}
                </TableCell>
                <TableCell>{r.cuisine ?? "—"}</TableCell>
                <TableCell><Rating value={Number(r.rating||0)} precision={0.1} readOnly/></TableCell>
                <TableCell>{r.total_time ?? "—"} min</TableCell>
                <TableCell>{r.serves ?? "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt:2, display:"flex", alignItems:"center", gap:2 }}>
        <Pagination page={page} onChange={(_,p)=>setPage(p)} count={Math.max(1, Math.ceil(total/limit))}/>
      </Box>

      <RecipeDrawer open={drawer.open} onClose={()=>setDrawer({open:false,recipe:null})} recipe={drawer.recipe}/>
    </Box>
  );
}
