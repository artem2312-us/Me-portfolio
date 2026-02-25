import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import './App.css'
import ECommerceDemo from './demos/ECommerceDemo'

const PROJECTS_DATA = [
  {
    id: 'ecommerce',
    title: "E-Commerce Vision",
    desc: "Сучасний онлайн-магазин з інтегрованими платежами та 3D-переглядом товарів.",
    fullDesc: "Це повноцінна платформа для електронної комерції, розроблена для забезпечення найкращого досвіду покупок. Вона включає кошик у реальному часі, інтеграцію з платіжною системою Stripe та унікальну можливість перегляду товарів у 3D за допомогою Three.js.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
    tags: ['React', 'Three.js', 'Stripe', 'Node.js'],
    features: ['Адмін-панель для керування товарами', 'Безпечні платежі', 'Адаптивний дизайн', 'Пошук з фільтрацією'],
    demoUrl: '/demo/ecommerce'
  },
  {
    id: 'skycast',
    title: "SkyCast Pro",
    desc: "Сучасний додаток для прогнозу погоди з детальною аналітикою та погодинним прогнозом.",
    fullDesc: "SkyCast Pro - це потужний інструмент для відстеження погодних умов у реальному часі. Проект пропонує точні прогнози, інтуїтивний інтерфейс та детальну інформацію про погоду на 5 днів вперед. Забезпечує динамічні фони відповідно до погодних умов та автоматичне визначення місцезнаходження користувача.",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80&w=800",
    tags: ['React', 'API Integration', 'CSS3', 'Responsive Design'],
    features: ['Погодинний прогноз погоди', 'Прогноз на 5 днів з деталями', 'Автоматичне визначення локації', 'Динамічні погодні ефекти'],
    demoUrl: 'https://beautiful-lollipop-1db09c.netlify.app/'
  }
];

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo gradient-text">PORTFOLIO</Link>
      <div className="nav-links">
        <Link to="/">Головна</Link>
        <a href="#projects">Проекти</a>
        <a href="#skills">Навички</a>
        <a href="#contact">Контакти</a>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <>
      <section id="home" className="hero">
        <h1 className="hero-title">
          Створюю <span className="gradient-text">цифровий досвід</span>, який вражає
        </h1>
        <p className="hero-subtitle">
          Розробник повного циклу, спеціалізуюсь на сучасних веб-технологіях та вишуканому дизайні.
        </p>
        <div className="hero-btns">
          <a href="#projects" className="btn btn-primary">Мої роботи</a>
          <a href="#contact" className="btn btn-outline">Зв'язатися</a>
        </div>
      </section>

      <section id="projects">
        <h2 className="section-title">Вибрані <span className="gradient-text">Проекти</span></h2>
        <div className="grid">
          {PROJECTS_DATA.map(project => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>

      <section id="skills">
        <h2 className="section-title">Мої <span className="gradient-text">Навички</span></h2>
        <div className="skills-container glass-card">
          <SkillCategory title="Frontend" skills={['React', 'Vue', 'TypeScript', 'Framer Motion']} />
          <SkillCategory title="Backend" skills={['Node.js', 'Go', 'PostgreSQL', 'MongoDB']} />
          <SkillCategory title="Інструменти" skills={['Git', 'Docker', 'AWS', 'Figma']} />
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="glass-card contact-content">
          <h2 className="section-title">Давайте <span className="gradient-text">працювати Разом</span></h2>
          <p>Маєте ідею? Давайте перетворимо її на реальність.</p>
          <div className="contact-info">
            <div className="contact-item">
              <span className="label">Email:</span>
              <a href="mailto:artemoffice1211@gmail.com">artemoffice1211@gmail.com</a>
            </div>
            <div className="contact-item">
              <span className="label">Telegram:</span>
              <a href="https://t.me/btwzerooo" target="_blank" rel="noopener noreferrer">@btwzerooo</a>
            </div>
          </div>
          <form className="contact-form">
            <input type="text" placeholder="Ваше ім'я" className="glass-input" />
            <input type="email" placeholder="Ваш Email" className="glass-input" />
            <textarea placeholder="Ваше повідомлення" className="glass-input"></textarea>
            <button type="button" className="btn btn-primary">Надіслати</button>
          </form>
        </div>
      </section>
    </>
  );
}

function ProjectCard({ id, title, desc, tags, image }) {
  return (
    <div className="glass-card project-card">
      <div className="project-img-container">
        <img src={image} alt={title} className="project-img" />
      </div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="tags">
        {tags.slice(0, 3).map(tag => <span key={tag} className="tag">{tag}</span>)}
      </div>
      <Link to={`/project/${id}`} className="project-link">
        Детальніше про проект
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
      </Link>
    </div>
  )
}

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS_DATA.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) return <div>Проект не знайдено</div>;

  const isExternal = project.demoUrl?.startsWith('http');

  return (
    <section className="project-detail">
      <button onClick={() => navigate(-1)} className="btn-back">
        ← Назад до портфоліо
      </button>
      <div className="detail-header">
        <h1 className="gradient-text">{project.title}</h1>
        <div className="tags">
          {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
      </div>

      <div className="detail-content grid">
        <div className="detail-img glass-card">
          <img src={project.image} alt={project.title} />
        </div>
        <div className="detail-info glass-card">
          <h2>Опис проекту</h2>
          <p>{project.fullDesc}</p>

          <h2 style={{ marginTop: '2rem' }}>Ключові особливості</h2>
          <ul className="features-list">
            {project.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

          <div className="detail-btns" style={{ marginTop: '2rem' }}>
            {project.demoUrl ? (
              isExternal ? (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Живе Демо</a>
              ) : (
                <Link to={project.demoUrl} className="btn btn-primary">Живе Демо</Link>
              )
            ) : (
              <button className="btn btn-primary" disabled title="Демо скоро буде">Живе Демо</button>
            )}
            <a href="#" className="btn btn-outline">Код на GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}


function SkillCategory({ title, skills }) {
  return (
    <div className="skill-cat">
      <h4>{title}</h4>
      <div className="tags">
        {skills.map(skill => <span key={skill} className="tag">{skill}</span>)}
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <div className="glow-bg">
        <div className="glow-circle glow-1"></div>
        <div className="glow-circle glow-2"></div>
      </div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/demo/ecommerce" element={<ECommerceDemo />} />
      </Routes>
      <footer>
        <p>&copy; 2024 Portfolio. Створено з пристрастю до коду.</p>
      </footer>
    </Router>
  )
}

export default App
