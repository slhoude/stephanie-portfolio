import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

const Portfolio = () => {
  const [currentPage, setCurrentPage] = useState('work');
  const [currentCaseStudy, setCurrentCaseStudy] = useState(null);

  const projects = [
    {
      id: 'koala',
      title: 'AI Slack Bot',
      subtitle: 'Group Conversation with AI',
      thumbnail: '/images/projects/Koala-main.png',
      problem: `Conversational AI agents are commonly applied within single-user, turn-taking scenarios where the interaction is simple: when the user enters a message, the AI agent produces a response. However, the interaction dynamics are more complex within group settings. How should an agent behave in these settings?`,
      role: `I led a group of 7 engineers and researchers in a project to investigate this question, coordinating our goals, plans, and schedule. I also acted as UX designer, co-study designer, study facilitator, and co-analyst of results.

We began by building an AI Slackbot (named Koala) that could function as a participant in group conversation.`,
      outcome: `Participants liked having an AI participant because it helped them to get "unstuck" during a lull in brainstorming. Reactive AI was preferred to proactive AI. We developed a taxonomy of behavioral controls that became the basis for a research publication where I was first author.`,
      storyImages: [
        {
          url: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=1200&h=800&fit=crop',
          caption: 'Early prototype: Designing the Slackbot interface for group brainstorming sessions'
        },
        {
          url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=800&fit=crop',
          caption: 'User testing sessions with remote teams to understand group dynamics'
        },
        {
          url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&h=800&fit=crop',
          caption: 'Taxonomy of behavioral controls developed from user feedback'
        }
      ]
    },
    {
      id: 'ai-code',
      title: 'AI for Code',
      subtitle: 'Generative AI Support for Software Engineering',
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
      problem: `A large-scale survey to evaluate an internal IBM AI assistant for programmers revealed that more support for answering repository-wide questions with personalized answers was needed.`,
      role: `I was the lead designer and co-leader of a project to design and build an agentic solution for technical and user evaluation. I interviewed developers to gather stories about times when they encountered new code repositories that they had to quickly come up to speed on.

I collaborated closely with three engineers on my team to define a functional prototype that could be used to browse code in a GitHub repository with AI assistance.`,
      outcome: `Designing and building this prototype enabled us to learn how to build and prompt an agentic AI application with multiple agents and tools. We found that performance lags needed further attention, and that users preferred responses tailored to personal preferences and current work context.`,
      storyImages: [
        {
          url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=800&fit=crop',
          caption: 'Initial wireframes exploring different approaches to repository navigation'
        },
        {
          url: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=1200&h=800&fit=crop',
          caption: 'Testing the prototype with developers learning new codebases'
        }
      ]
    },
    {
      id: 'chemchat',
      title: 'ChemChat',
      subtitle: 'Conversational Support for Chemists',
      thumbnail: 'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?w=600&h=400&fit=crop',
      problem: `Chemists have a set of tools and processes that might benefit from close integration with a conversational LLM. How can we design that integration in a way that works well?`,
      role: `I acted as project lead, lead UX designer, and co-researcher in a project aimed at eliciting requirements from chemists for a conversational AI tool. Using a PFAS chemical replacement scenario to ground our work, we first interviewed chemists to understand how they work with their existing tools.

I designed this tool as a chemistry assistant called ChemChat, integrating molecule diagrams that could be either AI-generated or drawn and input by users.`,
      outcome: `ChemChat was implemented as a working proof of concept that integrating LLMs with current chemistry tools could help streamline chemical research processes by bridging the gap between complex AI models and experimental scientists.`,
      storyImages: [
        {
          url: 'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?w=1200&h=800&fit=crop',
          caption: 'Contextual inquiry sessions with chemists in their lab environments'
        },
        {
          url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop',
          caption: 'Design iterations: Integrating molecule visualization with conversational AI'
        }
      ]
    },
    {
      id: 'wind-turbine',
      title: 'Wind Turbine Tower',
      subtitle: 'Constraint-Based Design Tool',
      thumbnail: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&h=400&fit=crop',
      problem: `While working as a consultant, I designed an application that enables engineers to define optimal towers for wind turbine farms. This was a first-of-a-kind application for Keystone Tower Systems.`,
      role: `I was the sole UX designer of this product. I collaborated closely with the company founder and lead engineer to represent all aspects of their powerful technology, and I used informal interviews with design engineers to drive the design.

Turbine towers have many components, dependencies, and constraints. By talking with engineers who design towers, I learned that they currently develop designs by inputting labeled values in a spreadsheet. This inspired me to move to a visual spreadsheet model, organized vertically like the tower itself.`,
      outcome: `I delivered comprehensive interaction design specifications for all pages in the product, enabling Keystone to build a custom tool that made tower component reuse possible and matched engineers' mental models.`,
      storyImages: [
        {
          url: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1200&h=800&fit=crop',
          caption: 'Understanding the domain: Field research at wind turbine sites'
        },
        {
          url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&h=800&fit=crop',
          caption: 'Early sketches: Translating spreadsheet workflows into visual interfaces'
        }
      ]
    },
    {
      id: 'genarts',
      title: 'GenArts',
      subtitle: 'Special Effects Editors',
      thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=400&fit=crop',
      problem: `I designed applications that allow professional TV and movie video editors to create and modify special effects. This was GenArts' first product with a graphical user interface.`,
      role: `I was responsible for all of the functional, UX, and visual design and user testing for the Lens Flare Editor. I also designed the Sapphire Effect Builder application, which allows professional video editors to combine special effects to create new, compound effects, using a node-based interface.

I conducted field studies at special effects studios to collect requirements, understanding the context of use and learning what kinds of effects users wanted to build.`,
      outcome: `I delivered comprehensive UX specifications including interaction models, validated prototypes, and design rationale that guided engineering implementation through two major product releases.`,
      storyImages: [
        {
          url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&h=800&fit=crop',
          caption: 'Field studies at visual effects studios to understand professional workflows'
        },
        {
          url: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1200&h=800&fit=crop',
          caption: 'Node-based interface design for combining multiple effects'
        }
      ]
    },
    {
      id: 'pageflex',
      title: 'Pageflex',
      subtitle: 'Enterprise Web-to-Print Portal Suite',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      problem: `Earlier in my career I designed an end-to-end suite of web-to-print tools for data-driven publishing users, such as marketers who need to produce large numbers of personalized printed and digital outputs for their customers.`,
      role: `As the director of product design, I was responsible for all aspects of product design from inception to final design specifications for multiple releases. I designed six integrated products spanning template creation, design customization, and back-end administration for marketers and print service providers.

I collaborated closely with software engineering and product management to shape requirements, workflows, and release priorities across sustained product evolution.`,
      outcome: `I delivered 20+ major product releases over 10 years, defining interaction paradigms for novel browser-based content creation and editing, contributing to early innovation in online document customization.`,
      storyImages: [
        {
          url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
          caption: 'Early versions: Pioneering web-based document customization interfaces'
        },
        {
          url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
          caption: 'Evolution across 20+ releases: From simple templates to complex data-driven publishing'
        }
      ]
    }
  ];

  const currentIndex = projects.findIndex(p => p.id === currentCaseStudy);

  const goToNext = () => {
    if (currentIndex < projects.length - 1) {
      setCurrentCaseStudy(projects[currentIndex + 1].id);
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      setCurrentCaseStudy(projects[currentIndex - 1].id);
    }
  };

  const goHome = () => {
    setCurrentPage('work');
    setCurrentCaseStudy(null);
  };

  // Work/Home Page
  if (currentPage === 'work' && !currentCaseStudy) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-light text-gray-900">Stephanie Houde</h1>
              <nav className="flex gap-8">
                <button 
                  onClick={() => setCurrentPage('work')}
                  className="text-gray-900 font-medium border-b-2 border-gray-900 pb-1"
                >
                  Work
                </button>
                <button 
                  onClick={() => setCurrentPage('about')}
                  className="text-gray-600 hover:text-gray-900 transition-colors pb-1"
                >
                  About
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* Project Grid */}
        <main className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
              <button
                key={project.id}
                onClick={() => setCurrentCaseStudy(project.id)}
                className="group text-left"
              >
                <div className="w-full h-64 bg-gray-200 rounded overflow-hidden mb-4">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h2 className="text-xl font-medium text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h2>
                <p className="text-sm text-gray-600">{project.subtitle}</p>
              </button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  // About Page
  if (currentPage === 'about') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-light text-gray-900">Stephanie Houde</h1>
              <nav className="flex gap-8">
                <button 
                  onClick={() => setCurrentPage('work')}
                  className="text-gray-600 hover:text-gray-900 transition-colors pb-1"
                >
                  Work
                </button>
                <button 
                  onClick={() => setCurrentPage('about')}
                  className="text-gray-900 font-medium border-b-2 border-gray-900 pb-1"
                >
                  About
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* About Content */}
        <main className="max-w-4xl mx-auto px-6 py-16">
          {/* Top Section - Bio */}
          <div className="bg-white rounded shadow-sm p-8 sm:p-12 mb-12">
            <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
              {/* Portrait Photo */}
              {/*
              <div className="w-56 h-72 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center text-gray-500">
                Your Photo
              </div>
              */}
              <img 
                src="/images/about/Stephanie-BioPic.png"
                alt="Stephanie Houde"
                className="w-56 h-72 object-cover rounded flex-shrink-0"
              />
              
              <div className="flex-1">
                <h2 className="text-3xl font-light text-gray-900 mb-6">About Me</h2>
                <div className="prose prose-lg text-gray-700 space-y-4">
                  <p>
                    I'm a UX designer specializing in AI-integrated applications, complex enterprise software, and authoring tools for technical users.
                  </p>
                  <p>
                    [Your additional bio content here - add 1-2 more paragraphs about your background, approach, and what drives your work]
                  </p>
                  
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <div className="flex flex-col gap-2">
                      <a href="#" className="text-blue-600 hover:text-blue-700 hover:underline inline-flex items-center gap-2">
                        → View Resume (PDF)
                      </a>
                      <a href="#" className="text-blue-600 hover:text-blue-700 hover:underline inline-flex items-center gap-2">
                        → LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scrollable Sections Below */}
          
          {/* Publications Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-light text-gray-900 mb-4">Selected Publications</h2>
            <p className="text-gray-600 mb-6">
              I've co-authored 40+ publications throughout my career, including work at Apple and IBM Research. Here are some highlights:
            </p>
            <div className="space-y-4">
              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  What do Prototypes Prototype?
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  Handbook of Human-Computer Interaction, Elsevier, 1997
                </p>
                <p className="text-sm font-medium text-blue-600">1,200+ citations</p>
              </div>

              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  The Programmer's Assistant: Conversational Interaction with a Large Language Model for Software Development
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  ACM International Conference on Intelligent User Interfaces (IUI), 2023
                </p>
                <p className="text-sm font-medium text-blue-600">450+ citations</p>
              </div>

              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Controlling AI Agent Participation in Group Conversations: A Human-Centered Approach
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  ACM International Conference on Intelligent User Interfaces (IUI), 2025
                </p>
                <p className="text-sm font-medium text-gray-700">First author</p>
              </div>

              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Which Contributions Deserve Credit? Perceptions of Attribution in Human-AI Co-Creation
                </h3>
                <p className="text-sm text-gray-600">
                  ACM CHI Conference on Human Factors in Computing Systems, 2025
                </p>
              </div>

              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Coaching AI Technology Teams to Drive User-Centered Improvements
                </h3>
                <p className="text-sm text-gray-600">
                  Medium, 2023
                </p>
              </div>
            </div>
          </div>

          {/* Patents Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-light text-gray-900 mb-4">Selected Patents</h2>
            <p className="text-gray-600 mb-6">
              I'm a co-inventor on 13 patents throughout my career, including 2 from Apple, 1 from Pageflex, and 10 from IBM.
            </p>
            <div className="space-y-4">
              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Interactive Editing of a Machine-Generated Document
                </h3>
                <p className="text-sm text-gray-600">
                  IBM, 2025 · U.S. Patent 12,417,079
                </p>
              </div>

              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Determining and Displaying Correspondences Between Source Data and Target Data from a Translation Process
                </h3>
                <p className="text-sm text-gray-600">
                  IBM, 2025 · U.S. Patent 12,417,360
                </p>
              </div>

              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Ontology-Based Organization of a Conversational Agent
                </h3>
                <p className="text-sm text-gray-600">
                  IBM, 2023 · U.S. Patent 11,587,557
                </p>
              </div>

              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Method and Apparatus for Direct Manipulation of 3-D Objects on Computer Displays
                </h3>
                <p className="text-sm text-gray-600">
                  Apple Computer, 1996 · U.S. Patent 5,588,098
                </p>
              </div>
            </div>
          </div>

          {/* Teaching Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-light text-gray-900 mb-4">Teaching & Mentorship</h2>
            <p className="text-gray-600 mb-6">
              I've taught UX design and design thinking in various academic and professional settings.
            </p>
            <div className="space-y-4">
              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Team Lab Instructor
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  MIT 2.00 Introduction to Design Class · 2012-2020
                </p>
                <p className="text-sm text-gray-700">
                  Mentored undergraduate engineering students learning user research and UX design methods in a required course for all mechanical engineering students.
                </p>
              </div>

              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Course Leader
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  Emeritus Institute of Management · 2017
                </p>
                <p className="text-sm text-gray-700">
                  Led two sections of 80-120 international students in the online course "MIT's Approach to Design Thinking," teaching design prototyping and grading projects.
                </p>
              </div>

              <div className="bg-white rounded shadow-sm p-6">
                <h3 className="font-medium text-gray-900 mb-1">
                  Guest Lecturer & Panelist
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  Wellesley College
                </p>
                <p className="text-sm text-gray-700">
                  Invited speaker for Media Studies students, offering insights from real-world UX practice to students considering careers in design.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Case Study Page
  const project = projects.find(p => p.id === currentCaseStudy);
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-light text-gray-900">Stephanie Houde</h1>
            <nav className="flex gap-8">
              <button 
                onClick={() => setCurrentPage('work')}
                className="text-gray-600 hover:text-gray-900 transition-colors pb-1"
              >
                Work
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className="text-gray-600 hover:text-gray-900 transition-colors pb-1"
              >
                About
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Top Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={goToPrev}
              disabled={currentIndex === 0}
              className={`flex items-center gap-2 px-3 py-2 rounded transition-colors ${
                currentIndex === 0 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft size={20} />
              <span className="hidden sm:inline">Previous</span>
            </button>

            <button
              onClick={goHome}
              className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
            >
              <Home size={20} />
              <span className="hidden sm:inline">All Work</span>
            </button>

            <button
              onClick={goToNext}
              disabled={currentIndex === projects.length - 1}
              className={`flex items-center gap-2 px-3 py-2 rounded transition-colors ${
                currentIndex === projects.length - 1
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Case Study Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Hero Image */}
        <div className="w-full h-96 bg-gray-200 rounded overflow-hidden mb-12">
          <img 
            src={project.thumbnail} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title and Overview */}
        <div className="mb-16">
          <h1 className="text-4xl sm:text-5xl font-light text-gray-900 mb-3">{project.title}</h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-12">{project.subtitle}</p>

          {/* Three Column Layout for Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Problem</h2>
              <p className="text-gray-700 leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">My Role</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{project.role}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Outcome</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{project.outcome}</p>
            </div>
          </div>
        </div>

        {/* Design Story - Scrollable Images with Captions */}
        {project.storyImages && project.storyImages.length > 0 && (
          <div className="space-y-16 mb-16">
            <div className="border-t border-gray-200 pt-12">
              <h2 className="text-2xl font-light text-gray-900 mb-8">Design Story</h2>
            </div>
            
            {project.storyImages.map((image, idx) => (
              <div key={idx} className="space-y-4">
                <div className="w-full bg-gray-200 rounded overflow-hidden">
                  <img 
                    src={image.url} 
                    alt={image.caption}
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-600 italic text-center">{image.caption}</p>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between pt-12 border-t border-gray-200">
          <button
            onClick={goToPrev}
            disabled={currentIndex === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded transition-colors ${
              currentIndex === 0 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <ChevronLeft size={20} />
            <span>Previous</span>
          </button>

          <button
            onClick={goHome}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
          >
            <Home size={20} />
            <span>All Work</span>
          </button>

          <button
            onClick={goToNext}
            disabled={currentIndex === projects.length - 1}
            className={`flex items-center gap-2 px-4 py-2 rounded transition-colors ${
              currentIndex === projects.length - 1
                ? 'text-gray-300 cursor-not-allowed' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <span>Next</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default Portfolio;
