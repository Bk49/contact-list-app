import * as React from "react";
import ContactsData from './data/contacts.json';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

import Typography from "@mui/material/Typography";

// extract data from localStorage if have, if not extract from JSON file directy
type ContactDetails = {
    name: string,
    phone: string,
    address: string,
    description: string
}

function getOriginalContacts() {
    const savedContacts = localStorage.getItem('contacts');
    if (savedContacts){
        return JSON.parse(savedContacts) as ContactDetails[];
    }
    return ContactsData as ContactDetails[];
}

// function Contacts({name, phone}: {name: string, phone: string}){
//     return (
//         <div>
//             <h2>{name}</h2>
//             <p>{phone}</p>
//             <hr />
//         </div>
//     );
// }

// repeated chunk for every contact
function HomePageContacts({name, phone}: {name: string, phone: string}){
    return (
        // original design of each contact card
        <Box
            sx={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "16px",
            marginTop: "12px",
            width: "300px",
        }}>
            <Typography variant="h4">{name}</Typography>
            <Typography variant="body1">{phone}</Typography>
        </Box>
    )
}

// export default function ContactsApp(){
//     const contactDetails = ContactsData as { name:string, phone:string}[];
//     return (
//         contactDetails.map(contact => 
//             <Contacts name = {contact.name} phone = {contact.phone}/>
//         )
//     )
// }

// how the app functions including dialog popup to add and edit contact details
export default function ContactsApp(){
    // open useState for existing contacts to set new details 
    const [contacts, setContacts] = React.useState<ContactDetails[]>(getOriginalContacts);
    const [open, setOpen] = React.useState(false);

    // save contacts to localStorage whenever the contacts changes
    React.useEffect(() => { localStorage.setItem("contacts", JSON.stringify(contacts))}, [contacts]);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // data coming from whatever the user types in the form
        const formData = new FormData(event.currentTarget);
        const formJson = Object.fromEntries((formData as any).entries());

        const newContact: ContactDetails = {
            name: formJson.name,
            phone: formJson.phone,
            address: formJson.address,
            description: formJson.description,
        };

        setContacts((previousContacts) => previousContacts.concat(newContact));

        handleClose();
    }

    return (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Typography variant='h2'>
                My Contact List
            </Typography>

            <Button variant="outlined" onClick={handleClickOpen}>
                Add Contact
            </Button>
                {contacts.map((contact) => (
                <HomePageContacts
                    name={contact.name}
                    phone={contact.phone}
                />
                ))}
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Add Contact</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        please enter the contact details below.
                    </DialogContentText>
                    <form onSubmit={handleSubmit} id="add-contact-form">
                        <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="name"
                        name="name"
                        label="Contact Name"
                        type="text"
                        fullWidth
                        variant="standard"
                        />

                        <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="phone"
                        name="phone"
                        label="Phone Number"
                        type="text"
                        fullWidth
                        variant="standard"
                        />

                        <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="address"
                        name="address"
                        label="Address"
                        type="text"
                        fullWidth
                        variant="standard"
                        />

                        <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="description"
                        name="description"
                        label="Description"
                        type="text"
                        fullWidth
                        variant="standard"
                        />
                    </form>
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>

                    <Button type="submit" form="add-contact-form">
                        Add
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};