import React from 'react';
import ContactBar from '../globalLayouts/contactbar';
import '../styles/homepage/home.css';
//import '../styles/homepage/home_tablet.css'
import '../styles/homepage/home_mobile.css';
import mainPic from '../media/profile-picture-main.svg';
import honeywell from '../media/honeywell-main.png'
import nextdoor from '../media/nextdoor-main.png'
import { Footer } from '../globalLayouts/footer';
import NavBar from '../routes/navbar';
interface NavItem {
    id: number;
    location: string; 
    name: string;
    linkStatus: boolean; 
    icon?: string; 
    
  }
interface InternTiles{
  id: number, 
  company: string;
  role: string; 
  summary: string; 
  nda: boolean; 
  color: string; 
  textColor: string; 
  picture: string; 
}
  

 

  const internTiles: InternTiles[] = [

   {
    id: 1,
    company: 'Nextdoor',
    role: 'software engineering Intern (Summer ‘23) ',
    summary: 'Backend-engineer working on the Activation/Notification Team',
    nda: true, 
    color: '#8ED500',
    textColor: 'white',
    picture: nextdoor
   }, 

   {
    id: 2,
    company: 'Honeywell',
    role: 'software engineering Intern (Fall ‘22)',
    summary: 'Created a web app from scratch with the help of the UI/UX Team  implementing  front-end and back-end design',
    nda: true, 
    color: '#303030',
    textColor: 'white', 
    picture: honeywell
 }, 

  ]; 

//removing profile pic if its the mobile version


function Homepage() {

  console.log(window.innerWidth)
  
    return (
  
        <div className='homepage'>
        <NavBar />
          <div className='home'>
          <div className='content'>

            <section className='body-content-area' id='move-content'>

              <div className="Pageheading">
                <h1 className="Pageheading">Kanachi Weli </h1>
              </div>


              <div className='PageSubheading'>
                <h3 className='PageSubheading'>Aspiring UI/UX Designer & Web Developer</h3>
              </div>
              <ContactBar/>

              <div className='bio-text' id='bt1'>
                <p className='bio-text'>Hi! I am a senior at Northeastern studying Computer Engineering with a minor in Data Analytics. My hobbies include sewing, knitting, crocheting, running and listening to music. Some of my career interests include UI Design, cloud computing, full-stack web & mobile development, machine learning, robotics and firmware.</p>
              </div >
              <div className='bio-text' id='bt2'>
                <p className='bio-text'>📍 Catch me in: Boston, MA (Spring 2021) San Francisco, CA (Summer 2023)</p>
              </div>
            </section>
              <img className='profile-pic' src={mainPic} alt='picture of me in an orange dress sitting on a cartoon cloud'/>
            
          </div>
          <React.Fragment >
              {internTiles.map((item)=>(
              <section key={item.id}  style={{backgroundColor: item.color, color: item.textColor}}className='internship'> 
              <div className='intern-content'>
              <div  className='company'> 
              <h2 className ='company'>
                  {item.company}
              </h2>
              </div>
            
            <div className='role'>
                <h4 className= 'role'>
                  {item.role}
                </h4>
            </div>
            <div className='summary'> 
              <p className='summary'>
                {item.summary}
              </p>
            </div>
            <React.Fragment>
            {item.nda &&
            <div className= 'nda'>
              <p className= 'nda'>
                NDA protectded work 

              </p>
            </div>}
              </React.Fragment> 

            </div>
            <div className='company-logo'>
              <img className= 'company-image' src={item.picture} alt='picture of company logo'/>
            </div>
            

              </section>
              
            
              ))}
            </React.Fragment>
        
          </div>
          {window.innerWidth > 450 && <Footer/>}
        </div>
      
    );
  }

  export default Homepage; 
