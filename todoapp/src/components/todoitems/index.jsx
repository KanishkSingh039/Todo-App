import { Card, CardActions, CardContent, Typography } from "@mui/material";
export default function Todoitem({todo,fetchdelist}){
    // return <div>
    //     {todo}
    // </div>
    return <Card sx={{
//             One-liner: sx is MUI’s small, theme-aware styling prop — a concise way to apply CSS (and theme values) directly on a component.

// Details & why use it

// Theme-aware: lets you reference theme tokens (spacing, palette, typography, breakpoints) directly — e.g. sx={{ p: 2, bgcolor: 'background.paper' }} uses the theme instead of hard-coded values.
// Shorthand & typed: supports short CSS props (m, p, bgcolor, display, etc.) and full CSS keys; in TypeScript it’s typed to your theme.
// Responsive: supports breakpoint values: sx={{ fontSize: { xs: 14, sm: 16, md: 20 } }}.
// Pseudo/selectors & nesting: supports &:hover, child selectors and nested rules: sx={{ '&:hover': { boxShadow: 6 }, '.title': { mb: 1 } }}.
// Functions: can be a callback to get the theme: sx={(theme) => ({ p: theme.spacing(2) })}.
// Merges with other styles: it merges with className/style; sx has higher specificity than style for overridable defaults.
// Implemented via Emotion/styled under the hood (so it integrates with MUI theming and SSR)



//in simple words sx is to provide styling for card


        maxWidth: 350,
        display:"flex",
        flexDirection:"column",
        justifyContent:"space-between"
    }}>
        <CardContent>
            <Typography variant="h5" color={"text.secondary"}>
                {/* Component from MUI that applies consistent typographic styles (font-size, weight, line-height, spacing) according to the theme — it's about appearance, not data. */}
                {todo.todo}
            </Typography>
        </CardContent>
        {/* CardContent: the recommended inner wrapper for the main body content of a Card. It adds default padding and typographic spacing so text and children align consistently with MUI design. */}
        <CardActions>
            <button onClick={()=>{fetchdelist(todo.id)}}>show Details</button>
        </CardActions>

    </Card>
//     Card: container component from MUI that provides a surfaced, elevated box to group related UI (visual grouping). It controls visual appearance (elevation, borders, background) and acts as a layout parent for CardHeader, CardMedia, CardContent, CardActions, etc.

}