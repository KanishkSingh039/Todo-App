import {Dialog, DialogActions, DialogTitle } from "@mui/material";

function Todomodles({tododetails,opendialog,setopendialog , settododetails})
{
    return <>
      <Dialog onClose={()=>{setopendialog(false)}} open={opendialog}>
        {/* What open Does

Role: open is the boolean prop that controls whether the Dialog is visible. open={true} shows the modal; open={false} hides it.
Mounting behavior: By default, the dialog is mounted when open becomes true and unmounted when false. Use keepMounted to keep the DOM mounted when closed. */}
        <DialogTitle>
            {
                tododetails?.todo
            }
        </DialogTitle>
        <DialogActions>
            <button onClick={()=>{
                settododetails(null);
                setopendialog(false);
            }}>close</button>
        </DialogActions>
      </Dialog>
    </>
}
export default Todomodles;