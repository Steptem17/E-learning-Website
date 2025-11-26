import React from 'react'
import SeoHead from '../components/SEO/SeoHead'
import { Target, Users, Award, Globe, TrendingUp, Heart, BookOpen, Star, Clock, Shield } from 'lucide-react'

const About = () => {
  const stats = [
    {
      icon: Users,
      number: '50,000+',
      label: 'Students Enrolled',
      color: 'blue'
    },
    {
      icon: BookOpen,
      number: '100+',
      label: 'Expert Courses',
      color: 'green'
    },
    {
      icon: Award,
      number: '25+',
      label: 'Industry Experts',
      color: 'purple'
    },
    {
      icon: Globe,
      number: '120+',
      label: 'Countries Reached',
      color: 'orange'
    }
  ]

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We maintain the highest standards in course quality and learning outcomes.',
      color: 'red'
    },
    {
      icon: Heart,
      title: 'Accessibility',
      description: 'Making quality education available to everyone, regardless of background.',
      color: 'pink'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Continuously evolving our platform with the latest learning technologies.',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a supportive network of learners and instructors worldwide.',
      color: 'green'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Transparent, honest, and ethical in all our operations and partnerships.',
      color: 'purple'
    },
    {
      icon: Globe,
      title: 'Impact',
      description: 'Measuring success by the positive change we create in learners lives.',
      color: 'orange'
    }
  ]

  const team = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Founder',
      bio: 'Former Google Education lead with 15+ years in edtech',
      image: '/team/sarah-chen.jpg'
    },
    {
      name: 'Marcus Johnson',
      role: 'Head of Learning',
      bio: 'Curriculum design expert and former university professor',
      image: '/team/marcus-johnson.jpg'
    },
    {
      name: 'Elena Rodriguez',
      role: 'Product Director',
      bio: 'Product management veteran from Coursera and Khan Academy',
      image: '/team/elena-rodriguez.jpg'
    },
    {
      name: 'David Kim',
      role: 'CTO',
      bio: 'Former AWS architect specializing in scalable learning platforms',
      image: '/team/david-kim.jpg'
    }
  ]

  const milestones = [
    {
      year: '2020',
      title: 'Company Founded',
      description: 'LearnFlek launched with a vision to democratize education'
    },
    {
      year: '2021',
      title: 'First 10,000 Students',
      description: 'Reached our first major milestone in student enrollment'
    },
    {
      year: '2022',
      title: 'Mobile App Launch',
      description: 'Released our award-winning mobile learning application'
    },
    {
      year: '2023',
      title: 'Global Expansion',
      description: 'Expanded course offerings to 50+ new countries'
    },
    {
      year: '2024',
      title: 'AI Learning Assistant',
      description: 'Integrated AI-powered personalized learning paths'
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
      green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800',
      purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800',
      orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800',
      red: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800',
      pink: 'bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-800'
    }
    return colors[color] || colors.blue
  }

  return (
    <>
      <SeoHead 
        title="About LearnFlek - Transforming Education Through Technology"
        description="Discover LearnFlek's mission to make world-class education accessible to everyone. Learn about our expert team, innovative approach, and commitment to student success."
      />
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Transforming Education
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8">
              Empowering millions of learners worldwide with accessible, high-quality education 
              that prepares them for the future of work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
                Join Our Mission
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
                Meet Our Team
              </button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="text-center">
                    <div className={`w-16 h-16 ${getColorClasses(stat.color)} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <Icon size={32} />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-600 dark:text-gray-400 font-medium">
                      {stat.label}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Mission & Story */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  Our Story
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  LearnFlek was born from a simple yet powerful belief: everyone deserves access to 
                  quality education that can transform their lives and careers. Founded in 2020 by a 
                  team of education technology veterans, we set out to bridge the gap between traditional 
                  education and the rapidly evolving demands of the modern workforce.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  Today, we're proud to serve a global community of learners, partnering with industry 
                  experts and leading organizations to deliver cutting-edge courses that drive real 
                  career outcomes.
                </p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-yellow-600">
                    <Star className="fill-current" size={20} />
                    <Star className="fill-current" size={20} />
                    <Star className="fill-current" size={20} />
                    <Star className="fill-current" size={20} />
                    <Star className="fill-current" size={20} />
                  </div>
                  <span className="text-gray-600 dark:text-gray-400 font-medium">
                    4.9/5 from 10,000+ reviews
                  </span>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  To democratize education by making high-quality learning experiences accessible, 
                  affordable, and effective for people everywhere, empowering them to achieve their 
                  personal and professional goals.
                </p>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  What Makes Us Different
                </h4>
                <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                  <li className="flex items-center space-x-3">
                    <Clock className="text-green-500" size={20} />
                    <span>Self-paced learning with lifetime access</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Award className="text-blue-500" size={20} />
                    <span>Industry-recognized certificates</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Users className="text-purple-500" size={20} />
                    <span>1-on-1 mentorship opportunities</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <TrendingUp className="text-orange-500" size={20} />
                    <span>Career-focused curriculum</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Values
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                These core principles guide everything we do at LearnFlek and shape our 
                commitment to transforming education.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div 
                    key={index}
                    className={`${getColorClasses(value.color)} p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                  >
                    <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {value.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Leadership Team
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Meet the passionate educators, technologists, and innovators driving LearnFlek's 
                mission to transform global education.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Journey
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Key milestones in LearnFlek's growth and impact
              </p>
            </div>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-200 dark:bg-blue-800 h-full"></div>
              
              {/* Timeline items */}
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div 
                    key={index}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    <div className="w-1/2 pr-8 pl-8">
                      <div className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-600">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    <div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-white dark:border-gray-800 z-10"></div>
                    <div className="w-1/2 pl-8 pr-8">
                      {/* Empty space for alternating layout */}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Learning Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of learners who have already discovered the power of education with LearnFlek.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                Explore Courses
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default About