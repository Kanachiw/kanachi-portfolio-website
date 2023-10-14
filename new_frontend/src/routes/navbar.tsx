import resumeIcon from '../media/Resume.svg'
import projectsIcon from '../media/Projects.svg'
import designIcon from '../media/Design.svg'
import analyticsIcon from '../media/Analytics.svg'
import homeIcon from '../media/Home.svg'
import homeIconHover from '../media/Home_hover.svg'
import analyticsIconHover from '../media/Analytics_hover.svg'
import designIconHover from '../media/Graphics_hover.svg'
import projectsIconHover from'../media/projects_hover.svg'
import resumeIconHover from '../media/Resume_hover.svg'
import '../styles/nav/nav_mobile.css'
import {Link} from 'react-router-dom';



interface NavItem {
    id: number;
    location: string; 
    name: string;
    linkStatus: boolean; 
    icon?: string; 
    hover?: string; 
    
  }

const isViewportGreaterThan480= window.innerWidth > 480;

console.log(window.location.href)
const navItems: NavItem [] =[
    {id:1, location:"/", name:"Home",linkStatus:false, icon: homeIcon, hover:homeIconHover}, 
    { id: 2, location: "/webDev", name: "Gaphic & Web Design", linkStatus:false, icon: designIcon, hover: designIconHover},
    { id: 3, location: "/dataAnalytics", name: "Data Analytics", linkStatus:false, icon: analyticsIcon, hover: analyticsIconHover},
    { id: 4, location: "/computerHard",name:"Firmware", linkStatus:false, icon:projectsIcon, hover: projectsIconHover},
    { id: 5, location: "/MyResume", name:"Resume", linkStatus:true, icon:resumeIcon, hover: resumeIconHover},
    { id: 6, location: "/Blog", name:"Blog", linkStatus: true, icon:resumeIcon, hover:resumeIconHover },
    
  ]
  

  function NavBar(){
  return (
     <nav className='nav-bar'>
        <div className='link-bar'>
          {navItems.map((item) => (
            <div key={item.id} className="nav-links">

              <Link className='links' to={item.linkStatus ? item.location : '/'}>{isViewportGreaterThan480? (item.name): 
                 <img 
                 className="nav-image"
                 src={ window.location.pathname === item.location ? item.hover : item.icon}
                 alt={`${item.name} icon`}
                 /> }</Link>
                
                 
            </div>
          ))}
        </div>
     </nav>
    )
 } 
 export default NavBar