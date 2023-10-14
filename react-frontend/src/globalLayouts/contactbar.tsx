import React from 'react';
import mail from '../media/mail.svg'
import git from '../media/git.svg'
import linkedin from '../media/linkedin.svg'
// import gitMobile from '../media/git_mobile.svg'
// import linkedInMobile from '../media/linkedin_mobile.svg'
// import mailMobile from'../media/mail_mobile.svg'
import '../styles/globalLayouts/contactbar.css'

interface ContactItem {
  id: number;
 
  ref:string; 
  location:string 
  text: string;

}
// var w = window.innerWidth; 
// var h= window.innerWidth;





const contactItems: ContactItem[] = [
  { id: 1, ref: "https://github.com/Kanachiw", location:git, text:"github icon" },
  { id: 2, ref: "mailto:weli.k@northeastern.edu", location:mail,text: "email icon"},
  { id: 3, ref: "https://www.linkedin.com/in/kanachi-weli/",location:linkedin,  text: "linkedin icon)"},
  
];




function ContactBar(){
    return(
      <div className='contact-bar'>
      {contactItems.map((item)=>(
          <a key={item.id} className="contact-links" href={item.ref}>
            <img className='contact-items' src={item.location} alt={item.text} />
             </a> ))}
             </div>
    )
    }

    export default ContactBar