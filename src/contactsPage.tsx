import { useState } from "react";
import ContactsData from './data/contacts.json';

function Contacts({name, phone}: {name: string, phone: string}){
    return (
        <div>
            <h2>{name}</h2>
            <p>{phone}</p>
            <hr />
        </div>
    );
}

export default function ContactsApp(){
    const contactDetails = ContactsData as { name:string, phone:string}[];
    return (
        contactDetails.map(contact => 
            <Contacts name = {contact.name} phone = {contact.phone}/>
        )
    )
}