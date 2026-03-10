import React from 'react'
import { motion } from "motion/react";
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BsRobot, BsPeople, BsShieldCheck, BsLightningCharge } from 'react-icons/bs';

function About() {
  return (
    <div className='min-h-screen bg-[#f3f3f3] flex flex-col'>
      <Navbar />

      <div className='flex-1 px-6 py-20'>
        <div className='max-w-6xl mx-auto'>

          {/* Hero Section */}
          <div className='text-center mb-24'>
             <div className='flex justify-center mb-6'>
                <div className='bg-green-100 text-green-600 text-sm px-4 py-2 rounded-full flex items-center gap-2 font-medium'>
                     <BsRobot size={16}/>
                     Our Mission
                </div>
            </div>
            <motion.h1 
              initial={{opacity:0 , y:30}}
              animate={{opacity:1 , y:0}}
              transition={{duration: 0.6}}
              className='text-4xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto text-gray-900'>
              Redefining Interview Preparation with <span className='bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent'>SmartAI</span>
            </motion.h1>

            <motion.p 
              initial={{opacity:0}}
              animate={{opacity:1}}
              transition={{duration: 0.8, delay: 0.2}}
              className='text-gray-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed'>
              We believe everyone deserves the opportunity to land their dream job. SmartAI Interviewer was built to provide realistic, pressure-tested mock interviews tailored to your exact career goals.
            </motion.p>
          </div>

          {/* Core Values Section */}
          <div className='grid md:grid-cols-3 gap-8 mb-32'>
              {[
                  {
                      icon: <BsLightningCharge size={24}/>,
                      title: "Adaptive Intelligence",
                      desc: "Our AI adjusts the difficulty of questions dynamically based on your real-time responses and experience level."
                  },
                  {
                      icon: <BsShieldCheck size={24}/>,
                      title: "Confidence & Insights",
                      desc: "Gain deep insights into your technical accuracy and communication style through detailed post-interview reports."
                  },
                  {
                      icon: <BsPeople size={24}/>,
                      title: "Accessible to All",
                      desc: "Whether you are a fresh graduate or a seasoned executive, our platform scales to meet your specific industry needs."
                  }
              ].map((val, idx)=>(
                  <motion.div 
                    key={idx}
                    initial={{opacity:0, y:40}}
                    whileInView={{opacity:1, y:0}}
                    transition={{duration: 0.5, delay: idx * 0.15}}
                    viewport={{once:true}}
                    className='bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300'>
                      <div className='w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6'>
                          {val.icon}
                      </div>
                      <h3 className='text-xl font-bold text-gray-800 mb-3'>{val.title}</h3>
                      <p className='text-gray-500 leading-relaxed'>{val.desc}</p>
                  </motion.div>
              ))}
          </div>

          {/* Statistics/Impact Section */}
          <motion.div 
             initial={{opacity:0, scale:0.95}}
             whileInView={{opacity:1, scale:1}}
             transition={{duration: 0.7}}
             viewport={{once:true}}
             className='bg-gray-900 rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden'>
              
              {/* Decorative background elements */}
              <div className='absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-emerald-500 rounded-full blur-[100px] opacity-20'></div>
              <div className='absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-500 rounded-full blur-[100px] opacity-20'></div>

              <div className='relative z-10'>
                 <h2 className='text-3xl md:text-5xl font-bold text-white mb-6'>Join Thousands of Successful Candidates</h2>
                 <p className='text-gray-400 max-w-2xl mx-auto text-lg mb-12'>We've helped users crack interviews at top tech companies worldwide through continuous, stress-free practice.</p>

                 <div className='grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto'>
                    {[
                        { num: "50k+", label: "Interviews Conducted" },
                        { num: "98%", label: "Satisfaction Rate" },
                        { num: "120+", label: "Job Roles Covered" },
                        { num: "24/7", label: "AI Availability" },
                    ].map((stat, idx)=>(
                        <div key={idx} className='flex flex-col items-center'>
                            <span className='text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-2'>{stat.num}</span>
                            <span className='text-gray-400 text-sm uppercase tracking-wider font-medium'>{stat.label}</span>
                        </div>
                    ))}
                 </div>
              </div>
          </motion.div>

        </div>
      </div>

      <Footer />
    </div>
  )
}

export default About
