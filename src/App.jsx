import './App.css'
import Header from './Header'
import Card from "./Card";


function App() {
 const DeveloperCourses = [
    "Master In Flutter Development",
    "Master In Android Development",
    "Master In Game Development",
    "Master In Full Stack Development",
    "Master In Web Development",
    "Master In React Native",
    "Master In Data Science",
    "Master In ASP.net development",
    "Master In Data Analytics",
    "Master In Software Testing"
  ];
  const DesignerCourses = [
    "Master In Web Design",
    "Master In UI/UX Design",
    "Master In 2D/3D Animation",
    "Master In 2D Animation",
    "Master In 3D Animation",
    "Master In VFX",
    "Advance Graphics Design",
    "Video Editing",
    "2D/3D Game Design",
    "Maya Pro | 3Ds Max Pro",
    "Blender 3D Design"
  ];
    const ProgrammingCourses = [
    "C Programming",
    "Node JS",
    "C++ Programming",
    "Java Programming",
    "iOS",
    "Advance PHP",
    "Laravel",
    "Wordpress",
    "CodeIgniter"
  ];
   const TrendingCourses = [
    "Angular JS",
    "React JS",
    "Ethical Hacking",
    "Unity 3D",
    "Python",
    "React Native",
    "Desktop App Development",
    "Java Spring Boot",
    "Cyber Security"
  ];
   const CivilMechenicalCourses = [
    "AutoCAD Civil",
    "3Ds Max",
    "Google SketchUp",
    "Lumion",
    "Revit Architecture",
    "Interior & Exterior Design",
    "AutoCAD Mechanical",
    "SolidWorks",
    "Creo Parametrics 2.0"
  ];
   const BusinessCourses = [
    "Master in Business Management",
    "Digital Marketing",
    "Personality Development",
    "Entrepreneurship Development",
    "Corporate English",
    "Social Media Marketing",
    "Business Marketing",
    "Business Administration"
  ];
   const ShortCourses = [
    "Adobe Illustrator",
    "Master in E-Commerce",
    "Adobe XD",
    "Tally Accounting",
    "CCC- Basic Computer Course",
    "Photoshop",
    "CorelDraw"
  ];
    const TextileCourses = [
    "Digital Print",
    "Hotfix Design"
  ];
  return (
    <>
      <Header 
      developer={DeveloperCourses}
      designer={DesignerCourses}
      programmer={ProgrammingCourses}
      trendy={TrendingCourses}
      cm={CivilMechenicalCourses}
      business={BusinessCourses}
      small={ShortCourses}
      texttile={TextileCourses} />
    
  {/* Another example of props from card */}
    <div style={{display:"flex", gap:"20px"}}>
      <Card
        image="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bHV4dXJ5JTIwY2FyfGVufDB8fDB8fHww"
        title="React"
        description="Frontend Library"
      />

      <Card
        image="https://t4.ftcdn.net/jpg/03/21/22/43/360_F_321224333_47wgLRkL9I8cpepsr5JcbjzNCbzC3pox.jpg"
        title="JavaScript"
        description="Programming Language"
      />
    </div>
    </>
  );
}

export default App