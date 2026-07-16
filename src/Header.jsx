import React from 'react'
import './App.css'
import logo from "./assets/creative-logo.svg"
export default function Header({ developer, designer, programmer, trendy, cm, business, small, texttile }) {
    return (
        <div className="header">
            {/* logo */}
            <div className="logo" style={{ display: 'inline-block', padding: '10px' }}>
                <img src={logo} alt="CREATIVE DESIGN & MULTIMEDIA INSTITUTE" style={{ height: '60px' }} />
            </div>

            {/* navbar menu */}
            <ul className="menu">
                <li><a href="/">HOME</a></li>

                <li>
                    <a href="/">COURSES</a>
                    <div className="submenu mega-menu">
                        <div className="mega-column">
                            <h4>DEVELOPMENT</h4>
                            <ul>
                                {developer.map((course, index) => (
                                    <li key={index}>{course}</li>
                                ))}                              
                            </ul>
                                
                            <h4>CIVIL-MECH.</h4>
                            <ul>
                                {cm.map((course,index)=>(
                                    <li key={index}>{course}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="mega-column">
                            <h4>DESIGN</h4>
                            <ul>
                                {designer.map((course, index) => (
                                    <li key={index}>{course}</li>
                                ))}
                            </ul>
                            <h4>BUSINESS</h4>
                            <ul>
                                {business.map((course, index) => (
                                    <li key={index}>{course}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="mega-column">
                            <h4>PROGRAMMING</h4>
                            <ul>
                                {programmer.map((course, index) => (
                                    <li key={index}>{course}</li>
                                ))}
                            </ul>
                            <h4>SHORT TERM</h4>
                            <ul>
                                {small.map((course, index) => (
                                    <li key={index}>{course}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="mega-column">
                            <h4>TRENDY</h4>
                            <ul>
                                {trendy.map((course, index) => (
                                    <li key={index}>{course}</li>
                                ))}
                            </ul>
                            <h4>TEXTILE</h4>
                            <ul>
                                {texttile.map((course, index) => (
                                    <li key={index}>{course}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </li>

                <li>
                    <a href="/">ACTIVITIES</a>
                    <ul className="submenu">
                        <li><a href="/" className="menu-highlight">Gallery</a></li>
                        <li><a href="/">Events</a></li>
                    </ul>
                </li>

                <li><a href="/">BLOG</a></li>

                <li>
                    <a href="/">KNOW US</a>
                    <ul className="submenu">
                        <li><a href="/" className="menu-highlight">About Us</a></li>
                        <li><a href="/">Success Stories</a></li>
                        <li><a href="/">Placement Partners</a></li>
                    </ul>
                </li>

                <li><a href="/">GET IN TOUCH</a></li>

                <li>
                    <a href="/">STUDENT ZONE</a>
                    <ul className="submenu">
                        <li><a href="/">Student Login</a></li>
                        <li><a href="/">Showcase</a></li>
                    </ul>
                </li>
            </ul>
        </div>
    )
}