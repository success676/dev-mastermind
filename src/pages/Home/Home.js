// Home/index.js
import { useEffect, useRef } from 'react';
import Header from '../../components/header/Header';
import Project from '../../components/project/Project';
import { projects } from '../../helpers/projectsList';
import './style.css';

const Home = () => {
  const projectRefs = useRef([]);
  // Очищаем массив рефов при каждом рендере, чтобы не копить дубликаты
  projectRefs.current = [];

  // Функция для удобного добавления элемента в массив рефов
  const addToRefs = (el) => {
    if (el && !projectRefs.current.includes(el)) {
      projectRefs.current.push(el);
    }
  };

  // Сохраняем оригинальный индекс каждого проекта, чтобы ссылки на страницы работали верно
  const projectsWithIndex = projects.map((project, originalIndex) => ({
    ...project,
    originalIndex,
  }));

  const featuredProjects = projectsWithIndex.filter((p) => p.featuredProjects);
  const otherProjects = projectsWithIndex.filter((p) => !p.featuredProjects);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('project-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      },
    );

    projectRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="title-1">My Projects</h2>
            <p className="section-subtitle">Explore my latest works and case studies</p>
          </div>

          <div className="section-header">
            <h2 className="title-2">Featured Projects</h2>
            <ul className="projects">
              {featuredProjects.map((project, index) => (
                <li
                  key={project.title}
                  ref={addToRefs}
                  className="project-item"
                  style={{ '--delay': `${index * 0.1}s` }}>
                  <Project
                    title={project.title}
                    img={project.img}
                    index={project.originalIndex}
                    skills={project.skills || []}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="section-header">
            <h2 className="title-2">Other Projects</h2>
            <ul className="projects">
              {otherProjects.map((project, index) => (
                <li
                  key={project.title}
                  ref={addToRefs}
                  className="project-item"
                  style={{ '--delay': `${index * 0.1}s` }}>
                  <Project
                    title={project.title}
                    img={project.img}
                    index={project.originalIndex}
                    skills={project.skills || []}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </>
  );
};


export default Home;
