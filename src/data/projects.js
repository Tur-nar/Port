import heartImage from '../assets/heart-diesase-prediction.jpg'
import cxlImage from '../assets/cxl-delivery.jpg'
import jkanImage from '../assets/jk-interior.jpg'

const projects = [
  {
    title: 'Task Management System',
    category: 'Productivity Platform',
    summary: 'A focused task management product shaped around clearer planning, coordination, and day-to-day execution.',
    placeholderVariant: 'tasks',
    technologies: [],
  },
  {
    title: 'Futuristic Note App',
    category: 'Productivity Experience',
    summary: 'A modern note-taking experience that explores a faster, more intentional way to capture and organise ideas.',
    placeholderVariant: 'notes',
    technologies: [],
  },
  {
    title: 'MSSpace App',
    category: 'Application',
    summary: 'A high-end application project built with a strong focus on a distinct interface and a cohesive product experience.',
    placeholderVariant: 'space',
    technologies: [],
  },
  {
    title: 'Heart Disease Prediction Platform',
    category: 'Health Technology',
    summary: 'A machine-learning platform that analyses patient information to estimate the likelihood of heart disease.',
    image: heartImage,
    technologies: ['Python', 'Flask', 'PostgreSQL', 'Machine Learning'],
    sourceUrl: 'https://github.com/DawnTurn/Heart-disease-prediction',
  },
  {
    title: 'CXL Logistics Solution',
    category: 'Logistics Website',
    summary: 'A responsive logistics experience for exploring delivery services, tracking shipments, and managing customer journeys.',
    image: cxlImage,
    technologies: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://cxl-web.onrender.com',
  },
  {
    title: 'Jkan Interior Decoration',
    category: 'Business Website',
    summary: 'A polished showcase for an interior decoration business, presenting completed work and supporting consultation enquiries.',
    image: jkanImage,
    technologies: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    liveUrl: 'https://jk-interior.onrender.com',
  },
]

export default projects
