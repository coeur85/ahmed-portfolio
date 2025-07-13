import './App.css'
import { useState, useEffect } from 'react'
import { Mail, Phone, MapPin, Database, Server, BarChart3, Award, Calendar, ExternalLink, Github, Linkedin, GitBranch, Cloud, Code, Terminal, Settings, Layers, Box, Globe, HardDrive, Zap, Rocket, Moon, Sun } from 'lucide-react'

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [darkMode, setDarkMode] = useState(true) // Dark mode default

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'experience', 'education', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-slate-50 to-blue-50 text-gray-900'}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 ${darkMode ? 'bg-gray-800/90' : 'bg-white/90'} backdrop-blur-md border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className={`font-bold text-xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>Ahmed M Magdi</div>
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'skills', label: 'Skills' },
                { id: 'experience', label: 'Experience' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'text-white bg-gradient-to-r from-blue-600 to-red-600'
                      : `${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button onClick={toggleDarkMode} className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-800'} transition-colors`}>
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-16 min-h-screen flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 bg-clip-text text-transparent">
                Ahmed M Magdi
              </h1>
              <p className={`text-2xl md:text-3xl font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Database Administrator & Software Engineer & DevOps 💻
              </p>
              <p className={`text-lg md:text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Experienced professional with 7+ years in database management, optimization, and software development. 
                Passionate about creating efficient, secure, and scalable database solutions. 🚀
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Get In Touch 📞
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className={`px-8 py-3 border-2 ${darkMode ? 'border-gray-600 text-gray-300 hover:border-blue-400 hover:text-blue-400' : 'border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'} rounded-lg font-semibold transition-all duration-200`}
              >
                Learn More 📋
              </button>
            </div>

            <div className="flex justify-center space-x-6 pt-8">
              <div className={`flex items-center space-x-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <MapPin className="w-5 h-5" />
                <span>Alexandria, Egypt</span>
              </div>
              <div className={`flex items-center space-x-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <Phone className="w-5 h-5" />
                <span>+20 100 364 0808</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`${darkMode ? 'bg-gray-800' : 'bg-white'} py-20`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              About Me 👨‍💻
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Dedicated to excellence in database administration, software engineering, and DevOps
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                I'm an experienced and results-driven Database Administrator with over 7 years of comprehensive expertise 
                in managing and optimizing database structures. My passion lies in creating efficient, reliable, and secure 
                database solutions that drive business success. 🎯
              </p>
              
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Throughout my career, I've specialized in MS SQL Server, T-SQL, LINQ, SSIS, AOAG, and Microsoft Entity Framework, 
                consistently delivering solutions that enhance system performance and reliability. I'm committed to upholding 
                the highest standards of security and compliance, including GDPR and PCI-DSS regulations. 🔒
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className={`text-center p-4 rounded-lg ${darkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-600'}`}>
                  <div className="text-3xl font-bold">7+</div>
                  <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Years Experience</div>
                </div>
                <div className={`text-center p-4 rounded-lg ${darkMode ? 'bg-red-900/30 text-red-300' : 'bg-red-50 text-red-600'}`}>
                  <div className="text-3xl font-bold">2</div>
                  <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Awards Won</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className={`rounded-2xl p-8 h-96 flex items-center justify-center ${darkMode ? 'bg-gradient-to-br from-gray-700 to-gray-600' : 'bg-gradient-to-br from-blue-100 to-red-100'}`}>
                <div className="text-center space-y-4">
                  <Database className={`w-24 h-24 mx-auto ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Database Expert</h3>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Specializing in SQL Server, Performance Tuning, and High Availability Solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-red-50'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Technical Skills 🛠️
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              My comprehensive toolkit for database administration, software engineering, and DevOps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Database Technologies */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow`}>
              <div className="flex items-center mb-4">
                <Database className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'} mr-3`} />
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Database Technologies</h3>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'MS SQL Server', icon: <Server className="w-4 h-4" /> },
                  { name: 'PostgreSQL', icon: <Database className="w-4 h-4" /> },
                  { name: 'Advanced T-SQL', icon: <Code className="w-4 h-4" /> },
                  { name: 'Database Design', icon: <Layers className="w-4 h-4" /> },
                  { name: 'Performance Tuning', icon: <Zap className="w-4 h-4" /> },
                  { name: 'SSIS (Data Integration)', icon: <HardDrive className="w-4 h-4" /> },
                  { name: 'AOAG (High Availability)', icon: <Globe className="w-4 h-4" /> },
                  { name: 'Database Security', icon: <Settings className="w-4 h-4" /> },
                  { name: 'Backup & Recovery', icon: <Box className="w-4 h-4" /> }
                ].map((skill) => (
                  <div key={skill.name} className="flex items-center">
                    <div className={`w-2 h-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-600'} rounded-full mr-3`}></div>
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} flex items-center`}>{skill.icon} <span className="ml-2">{skill.name}</span></span>
                  </div>
                ))}
              </div>
            </div>

            {/* Programming & Frameworks */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow`}>
              <div className="flex items-center mb-4">
                <Code className={`w-8 h-8 ${darkMode ? 'text-red-400' : 'text-red-600'} mr-3`} />
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Programming & Frameworks</h3>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'T-SQL Programming', icon: <Code className="w-4 h-4" /> },
                  { name: 'LINQ', icon: <Code className="w-4 h-4" /> },
                  { name: 'ASP.NET', icon: <Code className="w-4 h-4" /> },
                  { name: '.NET Framework', icon: <Code className="w-4 h-4" /> },
                  { name: 'MVC Architecture', icon: <Layers className="w-4 h-4" /> },
                  { name: 'Entity Framework', icon: <Database className="w-4 h-4" /> },
                  { name: 'C# Development', icon: <Code className="w-4 h-4" /> },
                  { name: 'Web Development', icon: <Globe className="w-4 h-4" /> },
                  { name: 'Blazor', icon: <Code className="w-4 h-4" /> },
                  { name: 'REST APIs', icon: <Zap className="w-4 h-4" /> },
                  { name: 'System Integrations', icon: <Layers className="w-4 h-4" /> }
                ].map((skill) => (
                  <div key={skill.name} className="flex items-center">
                    <div className={`w-2 h-2 ${darkMode ? 'bg-red-400' : 'bg-red-600'} rounded-full mr-3`}></div>
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} flex items-center`}>{skill.icon} <span className="ml-2">{skill.name}</span></span>
                  </div>
                ))}
              </div>
            </div>

            {/* DevOps & Tools */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow`}>
              <div className="flex items-center mb-4">
                <Settings className={`w-8 h-8 ${darkMode ? 'text-purple-400' : 'text-purple-600'} mr-3`} />
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>DevOps & Tools</h3>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'Docker', icon: <Box className="w-4 h-4" /> },
                  { name: 'Kubernetes', icon: <Layers className="w-4 h-4" /> },
                  { name: 'GitHub Actions', icon: <GitBranch className="w-4 h-4" /> },
                  { name: 'Azure', icon: <Cloud className="w-4 h-4" /> },
                  { name: 'AWS', icon: <Cloud className="w-4 h-4" /> },
                  { name: 'Git', icon: <GitBranch className="w-4 h-4" /> },
                  { name: 'Bash', icon: <Terminal className="w-4 h-4" /> },
                  { name: 'PowerShell', icon: <Terminal className="w-4 h-4" /> },
                  { name: 'PowerBI', icon: <BarChart3 className="w-4 h-4" /> },
                  { name: 'SSRS Reporting', icon: <BarChart3 className="w-4 h-4" /> },
                  { name: 'Data Analysis', icon: <BarChart3 className="w-4 h-4" /> },
                  { name: 'Data Mapping', icon: <Layers className="w-4 h-4" /> },
                  { name: 'Data Cleaning', icon: <Zap className="w-4 h-4" /> }
                ].map((skill) => (
                  <div key={skill.name} className="flex items-center">
                    <div className={`w-2 h-2 ${darkMode ? 'bg-purple-400' : 'bg-purple-600'} rounded-full mr-3`}></div>
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} flex items-center`}>{skill.icon} <span className="ml-2">{skill.name}</span></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Work Experience 💼
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              My professional journey in database administration, software engineering, and DevOps
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                title: 'Application Manager',
                company: 'Bait Al-Gomla',
                period: 'Oct 2024 - Present',
                description: 'Responsible for ERP support and R&D department, ensuring smooth operations and driving innovation.',
                achievements: [
                  'Managed ERP system support and optimization',
                  'Led research and development initiatives',
                  'Streamlined departmental workflows'
                ]
              },
              {
                title: 'Project Manager - Data Warehousing Solution',
                company: 'Bait Al-Gomla',
                period: 'Jan 2021 - Aug 2022',
                description: 'Led data warehousing projects, ensuring database quality, integrity, and security standards. Implemented software development lifecycle processes and conducted performance analysis.',
                achievements: [
                  'Maintained PCI compliance and security standards',
                  'Implemented comprehensive backup and recovery strategies',
                  'Led cross-functional teams for database optimization'
                ]
              },
              {
                title: 'Enterprise Resources Planning Consultant/Database Administrator',
                company: 'Bait Al-Gomla',
                period: 'Jan 2020 - Aug 2022',
                description: 'Implemented robust backup and recovery strategies, managed database archiving processes, and collaborated with cross-functional teams.',
                achievements: [
                  'Designed database solutions for new projects',
                  'Enforced database security policies and access controls',
                  'Maintained comprehensive documentation'
                ]
              },
              {
                title: 'Senior Database Administrator',
                company: 'Bait Al-Gomla',
                period: 'Jan 2019 - Aug 2022',
                description: 'Orchestrated implementation of backup and recovery strategies, developed security policies, and collaborated with development teams.',
                achievements: [
                  'Enhanced database performance and reliability',
                  'Implemented high availability solutions',
                  'Conducted regular disaster recovery testing'
                ]
              },
              {
                title: 'Application Tester/Database Implementor',
                company: 'Alarabia Company',
                period: 'Sep 2016 - Feb 2019',
                description: 'Conducted rigorous testing of applications and databases, collaborated with developers for database implementation.',
                achievements: [
                  'Identified and resolved critical database issues',
                  'Implemented new database systems',
                  'Provided technical insights for application improvement'
                ]
              }
            ].map((job, index) => (
              <div key={index} className={`${darkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-blue-50 to-red-50'} rounded-xl p-6 hover:shadow-lg transition-shadow`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{job.title}</h3>
                    <p className={`text-lg font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>{job.company}</p>
                  </div>
                  <div className={`flex items-center mt-2 md:mt-0 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{job.period}</span>
                  </div>
                </div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>{job.description}</p>
                <div className="space-y-2">
                  {job.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-start">
                      <div className={`w-2 h-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-600'} rounded-full mr-3 mt-2`}></div>
                      <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-red-50'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Education & Awards 🎓
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Academic background and professional recognition
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
              <h3 className={`text-2xl font-bold mb-6 flex items-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                <Award className={`w-6 h-6 mr-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                Education
              </h3>
              <div className="space-y-6">
                <div className={`border-l-4 ${darkMode ? 'border-blue-400' : 'border-blue-600'} pl-4`}>
                  <h4 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Certificate of Database Administration and Software Programming</h4>
                  <p className={`${darkMode ? 'text-blue-300' : 'text-blue-600'} font-medium`}>ITI (Information Technology Institute)</p>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>2008</p>
                </div>
                <div className={`border-l-4 ${darkMode ? 'border-red-400' : 'border-red-600'} pl-4`}>
                  <h4 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Bachelor of Arts</h4>
                  <p className={`${darkMode ? 'text-red-300' : 'text-red-600'} font-medium`}>Alexandria University</p>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>2006</p>
                </div>
              </div>
            </div>

            {/* Awards */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
              <h3 className={`text-2xl font-bold mb-6 flex items-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                <Award className={`w-6 h-6 mr-3 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                Awards & Recognition
              </h3>
              <div className="space-y-6">
                <div className={`border-l-4 ${darkMode ? 'border-yellow-300' : 'border-yellow-500'} pl-4`}>
                  <h4 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Employee of the Year 🏆</h4>
                  <p className={`${darkMode ? 'text-yellow-200' : 'text-yellow-600'} font-medium`}>Ingoude Company</p>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>October 2019</p>
                </div>
                <div className={`border-l-4 ${darkMode ? 'border-yellow-300' : 'border-yellow-500'} pl-4`}>
                  <h4 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Employee of the Year 🏆</h4>
                  <p className={`${darkMode ? 'text-yellow-200' : 'text-yellow-600'} font-medium`}>Timmerman Industries</p>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>May 2015</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Get In Touch 📞
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Ready to collaborate? Let's discuss how I can help with your database and software engineering needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${darkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-100 text-blue-600'}`}>
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Email</h3>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>me@amagdi.dv</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${darkMode ? 'bg-red-900/30 text-red-300' : 'bg-red-100 text-red-600'}`}>
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Phone</h3>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>+20 100 364 0808</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${darkMode ? 'bg-purple-900/30 text-purple-300' : 'bg-purple-100 text-purple-600'}`}>
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Location</h3>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Alexandria, Egypt</p>
                </div>
              </div>

              <div className="pt-6">
                <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Connect with me 🌐</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-white hover:bg-gray-900 transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            <div className={`${darkMode ? 'bg-gray-700' : 'bg-gradient-to-br from-blue-50 to-red-50'} rounded-xl p-8`}>
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Let's Work Together! 🤝</h3>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6`}>
                I'm always interested in new opportunities and challenging projects. Whether you need database optimization, 
                system architecture design, or software development expertise, I'd love to hear from you.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className={`w-2 h-2 ${darkMode ? 'bg-green-400' : 'bg-green-500'} rounded-full mr-3`}></div>
                  <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Available for freelance projects</span>
                </div>
                <div className="flex items-center">
                  <div className={`w-2 h-2 ${darkMode ? 'bg-green-400' : 'bg-green-500'} rounded-full mr-3`}></div>
                  <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Consulting and advisory services</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-gray-950' : 'bg-gray-900'} text-white py-8`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2025 Ahmed M Magdi. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

